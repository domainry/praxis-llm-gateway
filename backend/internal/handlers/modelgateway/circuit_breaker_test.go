package modelgateway

import (
	"testing"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

func TestRouteHistoryCircuitBreakerEjectionAndAutoRecovery(t *testing.T) {
	history := &RouteHistory{}
	history.ConfigureCircuit(2, 10*time.Second)

	route := domain.RouteDecision{
		TenantID:      "tenant-1",
		RouteKey:      "coding-pro",
		RouteRevision: "rev-1",
		RoutingPolicy: domain.RoutingPolicy{Strategy: domain.RoutingStrategyPrimary},
	}
	primary := domain.ResolvedRouteTarget{
		Role:               "primary",
		ConnectionKey:      "primary-conn",
		ConnectionRevision: "c-1",
		UpstreamModel:      "gpt-5",
	}
	backup := domain.ResolvedRouteTarget{
		Role:               "fallback",
		ConnectionKey:      "backup-conn",
		ConnectionRevision: "c-2",
		UpstreamModel:      "gpt-5-backup",
	}
	plan := []domain.ResolvedRouteTarget{primary, backup}
	now := time.Date(2026, 12, 17, 12, 0, 0, 0, time.UTC)

	// 1. Healthy initially: primary comes first.
	got := history.filterHealthy(route, plan, now)
	if len(got) != 2 || got[0].ConnectionKey != "primary-conn" {
		t.Fatalf("expected primary first when healthy, got %+v", got)
	}

	// 2. Two consecutive failures on primary -> circuit opens & ejects primary.
	history.record(route, primary, now, 120*time.Millisecond, true)
	history.record(route, primary, now.Add(time.Second), 150*time.Millisecond, true)
	total, open, halfOpen, ejections, recoveries := history.CircuitSummary(now.Add(2 * time.Second))
	if total != 1 || open != 1 || halfOpen != 0 || ejections != 1 || recoveries != 0 {
		t.Fatalf("unexpected circuit summary after ejection: total=%d open=%d halfOpen=%d ejections=%d recoveries=%d", total, open, halfOpen, ejections, recoveries)
	}

	// 3. During cooldown, primary is skipped (0 hits to primary), backup serves immediately.
	got = history.filterHealthy(route, plan, now.Add(3*time.Second))
	if len(got) != 1 || got[0].ConnectionKey != "backup-conn" {
		t.Fatalf("expected primary ejected during cooldown, got %+v", got)
	}

	// 4. After cooldown (10s), first request transitions primary to half-open probe;
	// concurrent second request does not stampede primary.
	probeAt := now.Add(12 * time.Second)
	gotProbe := history.filterHealthy(route, plan, probeAt)
	if len(gotProbe) != 2 || gotProbe[0].ConnectionKey != "primary-conn" {
		t.Fatalf("expected half-open probe on primary after cooldown, got %+v", gotProbe)
	}
	gotConcurrent := history.filterHealthy(route, plan, probeAt.Add(100*time.Millisecond))
	if len(gotConcurrent) != 1 || gotConcurrent[0].ConnectionKey != "backup-conn" {
		t.Fatalf("expected concurrent request to skip in-flight half-open probe, got %+v", gotConcurrent)
	}

	// 5. Probe succeeds -> primary auto-recovers to closed state.
	history.record(route, primary, probeAt.Add(200*time.Millisecond), 45*time.Millisecond, false)
	total, open, halfOpen, ejections, recoveries = history.CircuitSummary(probeAt.Add(300 * time.Millisecond))
	if total != 1 || open != 0 || halfOpen != 0 || ejections != 1 || recoveries != 1 {
		t.Fatalf("unexpected circuit summary after recovery: total=%d open=%d halfOpen=%d ejections=%d recoveries=%d", total, open, halfOpen, ejections, recoveries)
	}
	gotAfterRecovery := history.filterHealthy(route, plan, probeAt.Add(time.Second))
	if len(gotAfterRecovery) != 2 || gotAfterRecovery[0].ConnectionKey != "primary-conn" {
		t.Fatalf("expected primary restored after recovery, got %+v", gotAfterRecovery)
	}
}
