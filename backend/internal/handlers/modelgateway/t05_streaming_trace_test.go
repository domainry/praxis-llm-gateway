package modelgateway

import (
	"context"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

func TestInvokeStreamingFailoverCancelAndSettlementTraceE2E(t *testing.T) {
	var mu sync.Mutex
	var rawBodies []string
	otlpServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/v1/traces" {
			b, _ := io.ReadAll(r.Body)
			mu.Lock()
			rawBodies = append(rawBodies, string(b))
			mu.Unlock()
		}
		w.WriteHeader(http.StatusOK)
	}))
	defer otlpServer.Close()

	t.Setenv("OTEL_EXPORTER_OTLP_ENDPOINT", otlpServer.URL)
	gatewayTracerOnce = sync.Once{}
	gatewayTracerInst = nil
	t.Cleanup(func() {
		gatewayTracerOnce = sync.Once{}
		gatewayTracerInst = nil
	})

	route := testFailoverRoute()
	route.ResolvedFallbacks[0].OnStatuses = []int{429, 502, 503}

	// Case 1: Primary 502 -> Failover to backup long stream with TTFT + settlement.
	secretPrompt := "TOP_SECRET_USER_PROMPT_DO_NOT_LOG"
	traceID1 := "11112222333344445555666677778888"
	parentSpan1 := "aaaabbbbccccdddd"
	stub1 := &failoverCapabilitiesStub{
		route: route,
		forwardFn: func(_ context.Context, req domain.ProviderRequest, _ ProviderStreamCapabilities) (domain.ProviderResult, error) {
			if req.UpstreamModel == "gpt-5-primary" {
				return domain.ProviderResult{ReachedProvider: true, HTTPStatus: 502, Streaming: true, UsageSource: "unavailable"}, domain.ErrProviderUnavailable
			}
			return domain.ProviderResult{
				ReachedProvider: true, HTTPStatus: 200, Streaming: true,
				StreamStarted: true, StreamCompleted: true, FirstTokenMillis: 42,
				DurationMillis: 185, InputTokens: 120, OutputTokens: 45,
				UsageSource: "provider_response", UsageTrusted: true, ProviderReference: "ref-t05-stream",
			}, nil
		},
	}
	in1 := testInvokeInput()
	if in1.Headers == nil {
		in1.Headers = map[string][]string{}
	}
	in1.Headers["traceparent"] = []string{"00-" + traceID1 + "-" + parentSpan1 + "-01"}
	in1.Body = []byte(`{"model":"` + in1.RouteKey + `","stream":true,"messages":[{"role":"user","content":"` + secretPrompt + `"}]}`)
	res1, err := Invoke(context.Background(), stub1, in1)
	if err != nil || res1.HTTPStatus != 200 {
		t.Fatalf("case 1 expected streaming failover 200, got status=%d err=%v", res1.HTTPStatus, err)
	}

	// Case 2: Mid-stream client cancel (must NOT failover after stream started).
	traceID2 := "99998888777766665555444433332222"
	cancelCtx, cancel := context.WithCancel(context.Background())
	stub2 := &failoverCapabilitiesStub{
		route: route,
		forwardFn: func(_ context.Context, _ domain.ProviderRequest, _ ProviderStreamCapabilities) (domain.ProviderResult, error) {
			cancel()
			return domain.ProviderResult{
				ReachedProvider: true, HTTPStatus: 200, Streaming: true,
				StreamStarted: true, StreamCompleted: false, FirstTokenMillis: 19,
				DurationMillis: 80, UsageSource: "unavailable",
			}, context.Canceled
		},
	}
	in2 := testInvokeInput()
	if in2.Headers == nil {
		in2.Headers = map[string][]string{}
	}
	in2.Headers["traceparent"] = []string{"00-" + traceID2 + "-" + parentSpan1 + "-01"}
	in2.Body = []byte(`{"model":"` + in2.RouteKey + `","stream":true,"messages":[{"role":"user","content":"` + secretPrompt + `"}]}`)
	_, err2 := Invoke(cancelCtx, stub2, in2)
	if err2 == nil {
		t.Fatalf("case 2 expected cancel error")
	}
	if len(stub2.forwardedTo) != 1 {
		t.Fatalf("case 2 expected no failover after stream started, got %v", stub2.forwardedTo)
	}

	// Wait briefly for async OTLP drain.
	deadline := time.Now().Add(2 * time.Second)
	for time.Now().Before(deadline) {
		mu.Lock()
		joined := strings.Join(rawBodies, "\n")
		mu.Unlock()
		if strings.Contains(joined, traceID1) && strings.Contains(joined, traceID2) && strings.Contains(joined, "llm_gateway.usage_settlement") {
			break
		}
		time.Sleep(25 * time.Millisecond)
	}

	mu.Lock()
	defer mu.Unlock()
	joined := strings.Join(rawBodies, "\n")
	if strings.Contains(joined, secretPrompt) {
		t.Fatalf("secret prompt leaked into OTLP trace payload")
	}
	for _, want := range []string{
		traceID1,
		traceID2,
		"llm_gateway.route",
		"llm_gateway.upstream",
		"llm_gateway.usage_settlement",
		`"llm.ttft_ms"`,
		`"42"`,
		`"llm.cancelled"`,
		`"true"`,
		`"llm.usage.output_count"`,
		`"45"`,
	} {
		if !strings.Contains(joined, want) {
			t.Fatalf("expected OTLP payload to contain %s, got: %s", want, joined)
		}
	}
	for i, body := range rawBodies {
		var parsed map[string]any
		if err := json.Unmarshal([]byte(body), &parsed); err != nil {
			t.Fatalf("batch %d invalid JSON: %v", i, err)
		}
	}
}
