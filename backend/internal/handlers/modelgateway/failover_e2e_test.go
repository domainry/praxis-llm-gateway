package modelgateway

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"sync/atomic"
	"testing"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	"github.com/domainry/praxis-llm-gateway/internal/runtimebindings/modelgateway/netpolicy"
)

func TestPrivateDeploymentAndCircuitBreakerFailoverRecoveryE2E(t *testing.T) {
	t.Setenv("PRAXIS_MODEL_ALLOW_PRIVATE_UPSTREAMS", "true")

	var primaryFail atomic.Bool
	var primaryHits atomic.Int32
	var backupHits atomic.Int32

	primarySrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		primaryHits.Add(1)
		if primaryFail.Load() {
			w.WriteHeader(http.StatusServiceUnavailable)
			_, _ = w.Write([]byte(`{"error":"upstream overloaded"}`))
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{
			"id":      "primary-ok",
			"choices": []map[string]any{{"message": map[string]any{"role": "assistant", "content": "from-primary"}}},
			"usage":   map[string]any{"prompt_tokens": 10, "completion_tokens": 5},
		})
	}))
	defer primarySrv.Close()

	backupSrv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		backupHits.Add(1)
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{
			"id":      "backup-ok",
			"choices": []map[string]any{{"message": map[string]any{"role": "assistant", "content": "from-backup"}}},
			"usage":   map[string]any{"prompt_tokens": 10, "completion_tokens": 5},
		})
	}))
	defer backupSrv.Close()

	// Verify private deployment URLs (http://127.0.0.1:<port>/v1) are accepted when enabled.
	if !domain.ValidProviderOrigin(primarySrv.URL + "/v1") {
		t.Fatalf("expected private upstream %s/v1 to pass ValidProviderOrigin", primarySrv.URL)
	}
	if _, err := netpolicy.ParseHTTPSOrigin(primarySrv.URL + "/v1"); err != nil {
		t.Fatalf("expected private upstream %s/v1 to pass netpolicy: %v", primarySrv.URL, err)
	}

	history := &RouteHistory{}
	history.ConfigureCircuit(2, 150*time.Millisecond)

	route := domain.RouteDecision{
		TenantID:      "tenant-qa",
		RouteKey:      "coding-pro",
		RouteRevision: "rev-e2e",
		RoutingPolicy: domain.RoutingPolicy{Strategy: domain.RoutingStrategyPrimary},
	}
	primary := domain.ResolvedRouteTarget{
		Role: "primary", ConnectionKey: "vllm-primary", ConnectionRevision: "c1",
		Upstream: primarySrv.URL, UpstreamModel: "Qwen/Qwen2.5-Coder-32B",
		OnStatuses: []int{500, 502, 503, 504}, OnTimeout: true,
	}
	backup := domain.ResolvedRouteTarget{
		Role: "fallback", ConnectionKey: "openrouter-backup", ConnectionRevision: "c2",
		Upstream: backupSrv.URL, UpstreamModel: "anthropic/claude-3.7-sonnet",
		OnStatuses: []int{500, 502, 503, 504}, OnTimeout: true,
	}
	basePlan := []domain.ResolvedRouteTarget{primary, backup}
	client := &http.Client{Timeout: 2 * time.Second}

	invokeOnce := func() string {
		now := time.Now()
		plan := history.filterHealthy(route, basePlan, now)
		for idx, cand := range plan {
			req, _ := http.NewRequestWithContext(context.Background(), http.MethodPost, cand.Upstream+"/v1/chat/completions", nil)
			resp, err := client.Do(req)
			failed := err != nil || resp.StatusCode >= 500
			status := 0
			var payload map[string]any
			if resp != nil {
				status = resp.StatusCode
				_ = json.NewDecoder(resp.Body).Decode(&payload)
				_ = resp.Body.Close()
			}
			history.record(route, cand, now, 5*time.Millisecond, failed)
			if !failed {
				return payload["id"].(string)
			}
			if idx+1 < len(plan) && domain.ShouldFailoverTo(plan[idx+1], status, false, err != nil) {
				continue
			}
		}
		t.Fatalf("all candidates failed unexpectedly")
		return ""
	}

	// Phase 1: Healthy primary serves traffic.
	if got := invokeOnce(); got != "primary-ok" {
		t.Fatalf("phase 1: expected primary-ok, got %s", got)
	}

	// Phase 2: Inject 503 fault on primary. First 2 requests hit primary -> failover to backup -> trips circuit!
	primaryFail.Store(true)
	if got := invokeOnce(); got != "backup-ok" {
		t.Fatalf("phase 2a: expected backup-ok, got %s", got)
	}
	if got := invokeOnce(); got != "backup-ok" {
		t.Fatalf("phase 2b: expected backup-ok, got %s", got)
	}
	hitsWhenTripped := primaryHits.Load()

	// Phase 3: While circuit is OPEN, 5 consecutive requests go straight to backup with ZERO hits to primary!
	for i := 0; i < 5; i++ {
		if got := invokeOnce(); got != "backup-ok" {
			t.Fatalf("phase 3[%d]: expected backup-ok, got %s", i, got)
		}
	}
	if primaryHits.Load() != hitsWhenTripped {
		t.Fatalf("expected 0 hits to ejected primary during cooldown, got %d extra hits", primaryHits.Load()-hitsWhenTripped)
	}
	_, openCount, _, ejections, recoveries := history.CircuitSummary(time.Now())
	if openCount != 1 || ejections != 1 || recoveries != 0 {
		t.Fatalf("expected open=1 ejections=1 recoveries=0, got open=%d ejections=%d recoveries=%d", openCount, ejections, recoveries)
	}

	// Phase 4: Restore primary & wait past cooldown -> Half-Open probe auto-recovers primary!
	primaryFail.Store(false)
	time.Sleep(180 * time.Millisecond)
	if got := invokeOnce(); got != "primary-ok" {
		t.Fatalf("phase 4: expected auto-recovered primary-ok, got %s", got)
	}
	_, openCount, _, ejections, recoveries = history.CircuitSummary(time.Now())
	if openCount != 0 || ejections != 1 || recoveries != 1 {
		t.Fatalf("expected open=0 ejections=1 recoveries=1 after auto-recovery, got open=%d ejections=%d recoveries=%d", openCount, ejections, recoveries)
	}
	t.Logf("E2E PASS: primaryHits=%d backupHits=%d ejections=%d recoveries=%d", primaryHits.Load(), backupHits.Load(), ejections, recoveries)
}
