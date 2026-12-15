package modelgateway

import (
	"testing"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

func TestM03GoogleGenerateContentMeterUsageAndStream(t *testing.T) {
	meter := Meter{}
	reqBody := []byte(`{"model":"gemini-route","contents":[{"role":"user","parts":[{"text":"hello"}]}],"generationConfig":{"maxOutputTokens":512},"stream":true}`)
	facts, err := meter.Inspect(domain.ProtocolGoogleGenerateContent, "/v1beta/generateContent", reqBody)
	if err != nil {
		t.Fatalf("Inspect google_generate_content failed: %v", err)
	}
	if facts.Model != "gemini-route" || facts.RequestedTokens != 512 || !facts.Streaming {
		t.Fatalf("unexpected facts: %+v", facts)
	}

	// Non-streaming usageMetadata extraction
	respBody := []byte(`{"candidates":[{"content":{"parts":[{"text":"hi"}]}}],"usageMetadata":{"promptTokenCount":42,"candidatesTokenCount":18,"cachedContentTokenCount":10}}`)
	in, out, cacheRead, cacheWrite, ok := inspectProviderUsage(domain.ProtocolGoogleGenerateContent, respBody)
	if !ok || in != 42 || out != 18 || cacheRead != 10 || cacheWrite != 0 {
		t.Fatalf("unexpected google usage: ok=%v in=%d out=%d cacheRead=%d cacheWrite=%d", ok, in, out, cacheRead, cacheWrite)
	}

	// Streaming observation
	insp := streamInspection{protocol: domain.ProtocolGoogleGenerateContent}
	chunk := []byte(`{"candidates":[{"content":{"parts":[{"text":"world"}]},"finishReason":"STOP"}],"usageMetadata":{"promptTokenCount":30,"candidatesTokenCount":12}}`)
	if err := insp.observe("", chunk); err != nil {
		t.Fatalf("observeGoogle failed: %v", err)
	}
	if !insp.completed || insp.inputTokens != 30 || insp.outputTokens != 12 {
		t.Fatalf("unexpected stream inspection state: %+v", insp)
	}
}
