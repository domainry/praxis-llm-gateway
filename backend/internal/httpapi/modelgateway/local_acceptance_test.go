package modelgateway

import (
	"bytes"
	"context"
	"crypto/ed25519"
	"crypto/rand"
	"crypto/sha256"
	"crypto/x509"
	"encoding/base64"
	"encoding/json"
	"encoding/pem"
	"errors"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"
)

// The test issuer is private to this process. Issue separate proof-bound
// credentials for each consumer and use the real HTTP data-plane handler.
type localTestIssuer struct {
	keys   map[string]ed25519.PublicKey
	routes map[string]string
	seen   sync.Map
}

func (a *localTestIssuer) Authenticate(_ context.Context, r RuntimeAuthenticationRequest) (domain.RuntimePrincipal, error) {
	fail := errors.New("invalid test credential")
	var p domain.RuntimePrincipal
	parts := strings.Split(r.DPoPProof, ".")
	key := a.keys[r.AccessToken]
	if key == nil || len(parts) != 3 {
		return p, fail
	}
	enc := base64.RawURLEncoding
	data, _ := enc.DecodeString(parts[1])
	sig, _ := enc.DecodeString(parts[2])
	var c struct {
		JTI, HTU, HTM, ATH string
		IAT                int64
	}
	hash := sha256.Sum256([]byte(r.AccessToken))
	route := a.routes[r.AccessToken]
	if json.Unmarshal(data, &c) != nil || c.JTI == "" || c.IAT < time.Now().Unix()-60 || c.IAT > time.Now().Unix()+5 || c.HTU != r.TargetURI || c.HTU != "https://gateway.example.test/api/llm/routes/"+route+"/v1/chat/completions" || c.HTM != r.Method || c.ATH != enc.EncodeToString(hash[:]) || !ed25519.Verify(key, []byte(parts[0]+"."+parts[1]), sig) {
		return p, fail
	}
	if _, used := a.seen.LoadOrStore(c.JTI, true); used {
		return p, fail
	}
	p = validRuntimePrincipal()
	p.TenantID = "org"
	p.RuntimeID = route
	return p, nil
}

func TestLocalModelRouter(t *testing.T) {
	dir := os.Getenv("PRAXIS_LOCAL_MODEL_TEST_DIR")
	if dir == "" {
		t.Skip("run scripts/test-model-postgres.sh")
	}
	issuer := &localTestIssuer{keys: map[string]ed25519.PublicKey{}, routes: map[string]string{}}
	for _, route := range []string{"plugin-review", "alert-analysis", "skills"} {
		pub, key, err := ed25519.GenerateKey(rand.Reader)
		if err != nil {
			t.Fatal(err)
		}
		raw, err := x509.MarshalPKCS8PrivateKey(key)
		if err != nil {
			t.Fatal(err)
		}
		token := "test." + rand.Text() + ".local"
		issuer.keys[token] = pub
		issuer.routes[token] = route
		b, _ := json.Marshal(map[string]string{"tenant_id": "org", "workspace_id": "qa-workspace", "route_key": route, "route_revision": "qa-1", "access_token": token, "private_key_pem": string(pem.EncodeToMemory(&pem.Block{Type: "PRIVATE KEY", Bytes: raw}))})
		sub := filepath.Join(dir, route)
		if err := os.Mkdir(sub, 0700); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(filepath.Join(sub, "org.json"), b, 0600); err != nil {
			t.Fatal(err)
		}
	}
	handler := newTestDataPlane(t, issuer, func(ctx context.Context, in InvokeInput) (domain.ProviderResult, error) {
		var result domain.ProviderResult
		var body map[string]any
		if in.RouteRevision != "qa-1" || in.WorkspaceID != "qa-workspace" || in.RouteKey != in.Principal.RuntimeID || json.Unmarshal(in.Body, &body) != nil || body["model"] != in.RouteKey {
			return result, errors.New("test route mismatch")
		}
		// Require JSON output, but never supply a verdict or diagnosis to the model.
		body["model"] = "praxis-alerts-qwen2.5-1.5b"
		body["temperature"] = 0
		var msgs struct{ Messages []struct{ Content string } }
		if json.Unmarshal(in.Body, &msgs) != nil || len(msgs.Messages) != 2 {
			return result, errors.New("missing messages")
		}
		if in.RouteKey == "skills" {
			body["max_tokens"] = 60
		} else {
			var facts struct {
				Paths  []string `json:"available_evidence_paths"`
				Code   string   `json:"diagnosis_code"`
				Signal string   `json:"signal_key"`
			}
			if err := json.Unmarshal([]byte(msgs.Messages[1].Content), &facts); err != nil {
				return result, err
			}
			type obj = map[string]any
			text := obj{"type": "string", "minLength": 4, "maxLength": 90}
			refs := func(keys []string) obj {
				return obj{"type": "array", "minItems": 1, "maxItems": 1, "items": obj{"type": "string", "enum": keys}}
			}
			props := obj{"risk_level": obj{"enum": []string{"low", "medium", "high", "critical"}}, "purpose": text, "evidence_refs": refs(facts.Paths), "sensitive_data": obj{"type": "array", "maxItems": 3, "items": text}, "version_diff": obj{"type": "string", "maxLength": 60}}
			fields := []string{"risk_level", "purpose", "evidence_refs", "sensitive_data", "version_diff"}
			if in.RouteKey == "alert-analysis" {
				props = obj{"classification": obj{"const": "inference"}, "advisory_only": obj{"const": true}, "summary": text, "confidence": obj{"enum": []float64{0.3, 0.5, 0.7}}, "evidence_codes": refs([]string{facts.Signal, facts.Code}), "suggested_steps": obj{"type": "array", "minItems": 3, "maxItems": 3, "items": text}}
				fields = []string{"classification", "advisory_only", "summary", "confidence", "evidence_codes", "suggested_steps"}
			}
			body["response_format"] = obj{"type": "json_object", "schema": obj{"type": "object", "properties": props, "required": fields, "additionalProperties": false}}
		}
		b, _ := json.Marshal(body)
		req, err := http.NewRequestWithContext(ctx, "POST", "http://127.0.0.1:31982/v1/chat/completions", bytes.NewReader(b))
		if err != nil {
			return result, err
		}
		req.Header.Set("Content-Type", "application/json")
		resp, err := http.DefaultClient.Do(req)
		if err != nil {
			return result, err
		}
		defer resp.Body.Close()
		output, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
		if err != nil {
			return result, err
		}
		var reply struct {
			Usage struct {
				Total int `json:"total_tokens"`
			}
		}
		if resp.StatusCode != 200 || json.Unmarshal(output, &reply) != nil || reply.Usage.Total <= 0 {
			return result, errors.New("local inference failed")
		}
		t.Logf("validated signed request for %s, actual tokens %d", in.RouteKey, reply.Usage.Total)
		return domain.ProviderResult{ReachedProvider: true, HTTPStatus: 200, Body: output, UsageSource: "provider_response", UsageTrusted: true}, nil
	})
	server := httptest.NewServer(handler)
	defer server.Close()
	if err := os.WriteFile(filepath.Join(dir, "endpoint"), []byte(server.URL), 0600); err != nil {
		t.Fatal(err)
	}
	for {
		if _, err := os.Stat(filepath.Join(dir, "stop")); err == nil {
			return
		}
		select {
		case <-time.After(100 * time.Millisecond):
		case <-t.Context().Done():
			return
		}
	}
}
