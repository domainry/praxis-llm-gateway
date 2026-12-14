package modelgateway

import (
	"context"
	"net/http"
	"strings"
	"testing"

	"github.com/domainry/domainry-foundation/telemetry"
)

func TestSettlementOutboxTraceparentExtractionAndPropagation(t *testing.T) {
	const incomingTraceID = "4bf92f3577b34da6a3ce929d0e0e4736"
	const parentSpanID = "00f067aa0ba902b7"
	incoming := "00-" + incomingTraceID + "-" + parentSpanID + "-01"

	ctx := telemetry.ExtractHTTPContext(context.Background(), http.Header{"Traceparent": []string{incoming}})
	if extracted := contextTraceparent(ctx); extracted != incoming {
		t.Fatalf("expected extracted traceparent %q, got %q", incoming, extracted)
	}

	var receivedTraceparent string
	tokens := &secretTokenSourceStub{token: validUsageServiceToken(usageServiceSettleAction)}
	client := testUsageClient(tokens, roundTripFunc(func(request *http.Request) (*http.Response, error) {
		receivedTraceparent = strings.TrimSpace(request.Header.Get("traceparent"))
		return usageResponse(http.StatusOK, "application/json", "", `{"request_id":"request-a","invocation_id":"invocation-a","replayed":false,"recorded_at":"2026-12-09T02:03:04Z"}`), nil
	}))

	evidence := validUsageSettlementEvidence()
	evidence.Traceparent = incoming
	evidence.DeliveryAttempt = 1
	evidence.QueueWaitMillis = 15
	if err := client.Settle(context.Background(), evidence); err != nil {
		t.Fatalf("settle failed: %v", err)
	}
	if receivedTraceparent != incoming {
		t.Fatalf("expected propagated traceparent %q, got %q", incoming, receivedTraceparent)
	}
}
