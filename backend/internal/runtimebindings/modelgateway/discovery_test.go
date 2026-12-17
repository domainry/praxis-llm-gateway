package modelgateway

import (
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	"io"
	"net/http"
	"strings"
	"testing"
)

func TestModelDiscoveryProviders(t *testing.T) {
	const key = "provider-key-example"
	for _, tc := range []struct{ provider, host, path, header, scheme, param, body string }{
		{"openai", "api.openai.com", "/v1/models", "Authorization", "bearer", "after", `{"data":[{"id":"first"}],"has_more":true,"last_id":"second"}`},
		{"anthropic", "api.anthropic.com", "/v1/models", "X-API-Key", "x_api_key", "after_id", `{"data":[{"id":"first"}],"has_more":true,"last_id":"second"}`},
		{"google", "generativelanguage.googleapis.com", "/v1beta/models", "X-Goog-Api-Key", "bearer", "pageToken", `{"models":[{"name":"models/first"},{"name":"models/other","supportedGenerationMethods":["embedContent"]}],"nextPageToken":"second"}`},
		{"compatible", "provider.example.com", "/v1/models", "X-Provider-Key", "custom_header", "after", `{"data":[{"id":"first"}],"has_more":true,"last_id":"second"}`},
		{"qwen", "dashscope.aliyuncs.com", "/compatible-mode/v1/models", "Authorization", "bearer", "after", `{"data":[{"id":"first"}],"has_more":true,"last_id":"second"}`},
		{"openrouter", "openrouter.ai", "/api/v1/models", "Authorization", "bearer", "after", `{"data":[{"id":"first"}],"has_more":true,"last_id":"second"}`},
	} {
		t.Run(tc.provider, func(t *testing.T) {
			input := domain.ModelDiscovery{Provider: tc.provider, Upstream: "https://" + tc.host, AuthScheme: tc.scheme, Key: key, AuthHeaderName: "X-Provider-Key"}
			tr := NewTransport()
			tr.client.Transport = roundTripFunc(func(r *http.Request) (*http.Response, error) {
				expected := key
				if tc.header == "Authorization" {
					expected = "Bearer " + key
				}
				if r.Method != "GET" || r.URL.Hostname() != tc.host || r.URL.Path != tc.path || r.Header.Get(tc.header) != expected || r.URL.Query().Get(tc.param) != input.Cursor || strings.Contains(r.URL.String(), key) {
					t.Fatal("unexpected request")
				}
				if tc.provider == "anthropic" && r.Header.Get("Anthropic-Version") == "" {
					t.Fatal("missing version")
				}
				body := tc.body
				if input.Cursor != "" {
					body = `{"data":[],"models":[]}`
				}
				return &http.Response{StatusCode: 200, Body: io.NopCloser(strings.NewReader(body))}, nil
			})
			page, err := tr.DiscoverModels(t.Context(), input)
			if err != nil || len(page.Models) != 1 || page.Models[0] != "first" || page.Next != "second" {
				t.Fatal(page, err)
			}
			input.Cursor = page.Next
			page, err = tr.DiscoverModels(t.Context(), input)
			if err != nil || len(page.Models) != 0 || page.Next != "" {
				t.Fatal(page, err)
			}
		})
	}
}
func TestModelDiscoveryFailure(t *testing.T) {
	for _, tc := range []struct {
		status int
		body   string
		want   error
	}{
		{401, "private", domain.ErrCredentialUnavailable},
		{400, `{"error":{"details":[{"reason":"API_KEY_INVALID"}]}}`, domain.ErrCredentialUnavailable},
		{503, "private", domain.ErrProviderUnavailable},
		{200, `{"models":[{"name":"provider-key-example"}]}`, domain.ErrProviderUnavailable},
		{200, `{}`, domain.ErrProviderUnavailable},
	} {
		tr := NewTransport()
		tr.client.Transport = roundTripFunc(func(r *http.Request) (*http.Response, error) {
			return &http.Response{StatusCode: tc.status, Body: io.NopCloser(strings.NewReader(tc.body))}, nil
		})
		_, err := tr.DiscoverModels(t.Context(), domain.ModelDiscovery{Provider: "google", Upstream: "https://generativelanguage.googleapis.com", AuthScheme: "bearer", Key: "provider-key-example"})
		if err != tc.want {
			t.Fatal(tc.status, err)
		}
	}
}
