package modelgateway

import (
	"net/http"
	"net/http/httptest"
	"net/url"
	"testing"
)

func TestServiceProbeValidatesPeerAndPayload(t *testing.T) {
	for _, tc := range []struct {
		status int
		body   string
		ok     bool
	}{
		{200, `{"status":"ready","contract":"expected"}`, true},
		{200, `{"status":"ready","contract":"other"}`, false},
		{200, `{"status":"live","contract":"expected"}`, false},
		{200, "", false},
		{503, `{"status":"ready","contract":"expected"}`, false},
	} {
		server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			if r.URL.Path != "/ready" || r.Method != "GET" || r.Header.Get("Authorization") != "" {
				t.Error("unexpected probe request")
			}
			w.WriteHeader(tc.status)
			_, _ = w.Write([]byte(tc.body))
		}))
		base, err := url.Parse(server.URL)
		if err != nil {
			t.Fatal(err)
		}
		got := probeService(t.Context(), server.Client(), base, "expected")
		server.Close()
		if got != tc.ok {
			t.Fatalf("unexpected readiness for %d %s", tc.status, tc.body)
		}
	}
}
