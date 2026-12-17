package observability

import (
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
	"time"
)

func TestChain2LLMGatewayFaultInjectionAndZeroLeak(t *testing.T) {
	var mu sync.Mutex
	var rawPayloads []string

	receiver := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/v1/traces" {
			w.WriteHeader(http.StatusNotFound)
			return
		}
		b, _ := io.ReadAll(r.Body)
		mu.Lock()
		rawPayloads = append(rawPayloads, string(b))
		mu.Unlock()
		w.WriteHeader(http.StatusOK)
	}))
	defer receiver.Close()

	tracer := NewTracer("praxis-llm-gateway", "test", "0.1.4", receiver.URL)

	// Incoming valid W3C traceparent
	traceID := "4bf92f3577b34da6a3ce929d0e0e4736"
	edgeSpanID := "00f067aa0ba902b7"
	sc, ok := ParseTraceparent("00-" + traceID + "-" + edgeSpanID + "-01")
	if !ok || sc.TraceID != traceID || sc.SpanID != edgeSpanID {
		t.Fatalf("failed to parse valid traceparent: %+v ok=%v", sc, ok)
	}
	// Invalid traceparent rejected
	if _, ok := ParseTraceparent("00-00000000000000000000000000000000-00f067aa0ba902b7-01"); ok {
		t.Fatal("all-zero trace ID must be rejected")
	}

	t0 := time.Now().UTC()
	routeSpanID := NewSpanID()
	guardSpanID := NewSpanID()
	upstreamAttempt1ID := NewSpanID()
	upstreamAttempt2ID := NewSpanID()
	usageSpanID := NewSpanID()

	// Chain 2: Route -> Guard -> Upstream 5xx (retry 1) -> Upstream OK (TTFT + stream end) -> Usage settlement
	tracer.Emit(Span{
		TraceID: traceID, SpanID: guardSpanID, ParentSpanID: routeSpanID,
		Name: "llm_gateway.guard", Kind: 3, StartTime: t0.Add(2 * time.Millisecond), EndTime: t0.Add(15 * time.Millisecond),
		Attributes: map[string]string{
			"tenant_id": "tenant-a", "guard.decision": "allow",
			"prompt": "SECRET_USER_PROMPT_MUST_NOT_LEAK", "authorization": "Bearer SUPER_SECRET_TOKEN",
		},
	})
	tracer.Emit(Span{
		TraceID: traceID, SpanID: upstreamAttempt1ID, ParentSpanID: routeSpanID,
		Name: "llm_gateway.upstream", Kind: 3, StartTime: t0.Add(16 * time.Millisecond), EndTime: t0.Add(120 * time.Millisecond),
		IsError: true, ErrorMessage: "upstream_502_bad_gateway",
		Attributes: map[string]string{
			"http.response.status_code": "502", "llm.timeout_stage": "none", "llm.rate_limited": "false",
			"llm.circuit_state": "degraded", "llm.retry_count": "1", "llm.provider": "primary-openai",
			"output": "SECRET_OUTPUT_MUST_NOT_LEAK", "api_key": "sk-secret-12345",
		},
	})
	tracer.Emit(Span{
		TraceID: traceID, SpanID: upstreamAttempt2ID, ParentSpanID: routeSpanID,
		Name: "llm_gateway.upstream", Kind: 3, StartTime: t0.Add(125 * time.Millisecond), EndTime: t0.Add(640 * time.Millisecond),
		Attributes: map[string]string{
			"http.response.status_code": "200", "llm.timeout_stage": "none", "llm.rate_limited": "false",
			"llm.circuit_state": "available", "llm.retry_count": "1", "llm.provider": "backup-openrouter",
			"llm.ttft_ms": "180", "llm.stream_duration_ms": "515",
		},
	})
	tracer.Emit(Span{
		TraceID: traceID, SpanID: usageSpanID, ParentSpanID: routeSpanID,
		Name: "llm_gateway.usage_settlement", Kind: 3, StartTime: t0.Add(642 * time.Millisecond), EndTime: t0.Add(660 * time.Millisecond),
		Attributes: map[string]string{"tenant_id": "tenant-a", "usage.status": "settled"},
	})
	tracer.Emit(Span{
		TraceID: traceID, SpanID: routeSpanID, ParentSpanID: edgeSpanID,
		Name: "llm_gateway.route", Kind: 2, StartTime: t0, EndTime: t0.Add(665 * time.Millisecond),
		Attributes: map[string]string{"tenant_id": "tenant-a", "request.id": "req-chain2-001", "llm.retry_count": "1"},
	})
	tracer.Close()

	if tracer.ExportedCount() != 5 || tracer.DroppedCount() != 0 {
		t.Fatalf("expected 5 exported spans and 0 dropped, got exported=%d dropped=%d", tracer.ExportedCount(), tracer.DroppedCount())
	}

	mu.Lock()
	defer mu.Unlock()
	joined := strings.Join(rawPayloads, "\n")
	for _, secret := range []string{"SECRET_USER_PROMPT_MUST_NOT_LEAK", "SUPER_SECRET_TOKEN", "SECRET_OUTPUT_MUST_NOT_LEAK", "sk-secret-12345"} {
		if strings.Contains(joined, secret) {
			t.Fatalf("forbidden secret/body leaked into OTLP trace payload: %s", secret)
		}
	}

	// Verify unique span IDs, exact parent->child linkage, and 0% broken chain
	seenSpans := map[string]string{}
	for _, raw := range rawPayloads {
		var doc struct {
			ResourceSpans []struct {
				ScopeSpans []struct {
					Spans []struct {
						TraceID      string `json:"traceId"`
						SpanID       string `json:"spanId"`
						ParentSpanID string `json:"parentSpanId"`
						Name         string `json:"name"`
					} `json:"spans"`
				} `json:"scopeSpans"`
			} `json:"resourceSpans"`
		}
		if err := json.Unmarshal([]byte(raw), &doc); err != nil {
			t.Fatalf("invalid OTLP JSON: %v", err)
		}
		for _, rs := range doc.ResourceSpans {
			for _, ss := range rs.ScopeSpans {
				for _, sp := range ss.Spans {
					if sp.TraceID != traceID {
						t.Fatalf("unexpected traceID %q", sp.TraceID)
					}
					if _, dup := seenSpans[sp.SpanID]; dup {
						t.Fatalf("duplicate span ID %q", sp.SpanID)
					}
					seenSpans[sp.SpanID] = sp.ParentSpanID
				}
			}
		}
	}
	if len(seenSpans) != 5 {
		t.Fatalf("expected 5 unique spans, got %d", len(seenSpans))
	}
	if seenSpans[routeSpanID] != edgeSpanID || seenSpans[guardSpanID] != routeSpanID || seenSpans[upstreamAttempt1ID] != routeSpanID || seenSpans[usageSpanID] != routeSpanID {
		t.Fatalf("broken parent->child linkage: %+v", seenSpans)
	}
}
