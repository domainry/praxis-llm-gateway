package composition

import (
	"context"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/domainry/domainry-foundation/telemetry"
	"github.com/domainry/praxis-llm-gateway/internal/httpapi/tracecontext"
)

func TestStandaloneHTTPServerWrapsTraceparentMiddleware(t *testing.T) {
	shutdown, err := telemetry.Initialize(t.Context(), telemetry.Config{
		ServiceName:    serviceName,
		ServiceVersion: serviceVersion,
		Exporter:       telemetry.ExporterDisabled,
	})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = shutdown(context.Background()) })

	var capturedTraceID string
	server := newStandaloneHTTPServer("127.0.0.1:0", http.HandlerFunc(func(writer http.ResponseWriter, request *http.Request) {
		capturedTraceID = tracecontext.ActiveTraceID(request.Context())
		writer.WriteHeader(http.StatusNoContent)
	}))

	const incomingTraceID = "4bf92f3577b34da6a3ce929d0e0e4736"
	const spoofedRequestID = "cccccccccccccccccccccccccccccccc"

	req := httptest.NewRequest(http.MethodGet, "/api/model-management/v1/routes", nil)
	req.Header.Set("traceparent", "00-"+incomingTraceID+"-00f067aa0ba902b7-01")
	req.Header.Set("X-Request-ID", spoofedRequestID)
	rec := httptest.NewRecorder()
	server.Handler.ServeHTTP(rec, req)
	if capturedTraceID != incomingTraceID || rec.Header().Get("X-Request-ID") != incomingTraceID {
		t.Fatalf("captured=%q header=%q want %q", capturedTraceID, rec.Header().Get("X-Request-ID"), incomingTraceID)
	}

	req2 := httptest.NewRequest(http.MethodGet, "/api/model-management/v1/routes", nil)
	req2.Header.Set("X-Request-ID", spoofedRequestID)
	rec2 := httptest.NewRecorder()
	server.Handler.ServeHTTP(rec2, req2)
	if capturedTraceID == "" || capturedTraceID == spoofedRequestID || rec2.Header().Get("X-Request-ID") != capturedTraceID {
		t.Fatalf("expected fresh random trace_id != spoofed, got captured=%q header=%q", capturedTraceID, rec2.Header().Get("X-Request-ID"))
	}
}
