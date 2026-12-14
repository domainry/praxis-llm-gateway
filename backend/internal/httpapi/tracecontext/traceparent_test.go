package tracecontext

import (
	"context"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/domainry/domainry-foundation/requestcontext"
	"github.com/domainry/domainry-foundation/telemetry"
)

func TestWithTraceparentMiddlewarePreservesValidTraceparentAndIgnoresSpoofedRequestID(t *testing.T) {
	shutdown, err := telemetry.Initialize(t.Context(), telemetry.Config{
		ServiceName:    "praxis-llm-gateway-test",
		ServiceVersion: "0.2.0",
		Exporter:       telemetry.ExporterDisabled,
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = shutdown(context.Background()) })

	const validTraceID = "4bf92f3577b34da6a3ce929d0e0e4736"
	const parentSpanID = "00f067aa0ba902b7"
	const spoofedRequestID = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"

	var observedContextTraceID string
	var observedContextSpanID string
	var observedRequestID string
	handler := WithTraceparentMiddleware(http.HandlerFunc(func(writer http.ResponseWriter, request *http.Request) {
		observedContextTraceID = requestcontext.TraceID(request.Context())
		observedContextSpanID = requestcontext.SpanID(request.Context())
		observedRequestID = ActiveTraceID(request.Context())
		writer.Header().Set("Content-Type", "application/json")
		writer.WriteHeader(http.StatusUnauthorized)
		_, _ = writer.Write([]byte(`{"code":"llm_gateway.unauthorized"}`))
	}))

	request := httptest.NewRequest(http.MethodGet, "/api/model-management/v1/routes", nil)
	request.Header.Set("traceparent", "00-"+validTraceID+"-"+parentSpanID+"-01")
	request.Header.Set("X-Request-ID", spoofedRequestID)
	recorder := httptest.NewRecorder()
	handler.ServeHTTP(recorder, request)

	if recorder.Code != http.StatusUnauthorized || recorder.Body.String() != `{"code":"llm_gateway.unauthorized"}` {
		t.Fatalf("status=%d body=%q", recorder.Code, recorder.Body.String())
	}
	if observedContextTraceID != validTraceID || observedRequestID != validTraceID {
		t.Fatalf("trace_id=%q request_id=%q want %q", observedContextTraceID, observedRequestID, validTraceID)
	}
	if observedContextSpanID == "" || observedContextSpanID == parentSpanID {
		t.Fatalf("expected fresh local span_id distinct from remote parent, got %q", observedContextSpanID)
	}
	if got := recorder.Header().Get("X-Request-ID"); got != validTraceID {
		t.Fatalf("response X-Request-ID=%q want %q", got, validTraceID)
	}
}

func TestWithTraceparentMiddlewareGeneratesRandomTraceIDWhenAbsentOrMalformed(t *testing.T) {
	shutdown, err := telemetry.Initialize(t.Context(), telemetry.Config{
		ServiceName:    "praxis-llm-gateway-test",
		ServiceVersion: "0.2.0",
		Exporter:       telemetry.ExporterDisabled,
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = shutdown(context.Background()) })

	const spoofedRequestID = "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
	cases := []struct {
		name    string
		headers []string
	}{
		{name: "absent", headers: nil},
		{name: "all-zero trace id", headers: []string{"00-00000000000000000000000000000000-00f067aa0ba902b7-01"}},
		{name: "all-zero parent id", headers: []string{"00-4bf92f3577b34da6a3ce929d0e0e4736-0000000000000000-01"}},
		{name: "invalid version ff", headers: []string{"ff-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"}},
		{name: "uppercase hex", headers: []string{"00-4BF92F3577B34DA6A3CE929D0E0E4736-00F067AA0BA902B7-01"}},
		{name: "duplicate traceparent", headers: []string{
			"00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01",
			"00-11111111111111111111111111111111-2222222222222222-01",
		}},
		{name: "garbage", headers: []string{"not-a-traceparent"}},
	}

	seen := map[string]struct{}{}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			var observed string
			handler := WithTraceparentMiddleware(http.HandlerFunc(func(writer http.ResponseWriter, request *http.Request) {
				observed = ActiveTraceID(request.Context())
				writer.WriteHeader(http.StatusNoContent)
			}))
			request := httptest.NewRequest(http.MethodGet, "/live", nil)
			request.Header.Set("X-Request-ID", spoofedRequestID)
			for _, value := range tc.headers {
				request.Header.Add("traceparent", value)
			}
			recorder := httptest.NewRecorder()
			handler.ServeHTTP(recorder, request)

			responseID := recorder.Header().Get("X-Request-ID")
			if observed == "" || responseID != observed || !isLowerHex(observed, 32) || isAllZeroHex(observed) {
				t.Fatalf("invalid generated trace_id=%q response_header=%q", observed, responseID)
			}
			if observed == spoofedRequestID {
				t.Fatalf("trace_id derived from spoofed X-Request-ID: %q", observed)
			}
			if _, duplicate := seen[observed]; duplicate {
				t.Fatalf("generated trace_id collided: %q", observed)
			}
			seen[observed] = struct{}{}
		})
	}
}

func TestWithTraceparentMiddlewarePreservesResponseControllerFlush(t *testing.T) {
	handler := WithTraceparentMiddleware(http.HandlerFunc(func(writer http.ResponseWriter, _ *http.Request) {
		writer.Header().Set("Content-Type", "text/event-stream")
		writer.WriteHeader(http.StatusOK)
		_, _ = writer.Write([]byte("data: ok\n\n"))
		if err := http.NewResponseController(writer).Flush(); err != nil {
			t.Errorf("Flush() error = %v", err)
		}
	}))
	recorder := httptest.NewRecorder()
	handler.ServeHTTP(recorder, httptest.NewRequest(http.MethodPost, "/api/llm/routes/primary/v1/responses", nil))
	if !recorder.Flushed || recorder.Header().Get("X-Request-ID") == "" {
		t.Fatalf("flushed=%t x_request_id=%q", recorder.Flushed, recorder.Header().Get("X-Request-ID"))
	}
}
