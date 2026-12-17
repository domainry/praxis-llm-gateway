package modelgateway

import (
	"context"
	"strings"
	"testing"
	"time"
)

func TestClassifyUpstreamFailureIsolatesTenant429FromGlobalCircuit(t *testing.T) {
	if got := ClassifyUpstreamFailure(502, false); got != FailureScopeProviderGlobal {
		t.Fatalf("502 = %q, want provider_global", got)
	}
	if got := ClassifyUpstreamFailure(0, true); got != FailureScopeProviderGlobal {
		t.Fatalf("timeout = %q, want provider_global", got)
	}
	if got := ClassifyUpstreamFailure(429, false); got != FailureScopeTenantOnly {
		t.Fatalf("429 = %q, want tenant_only (must not trip shared provider circuit)", got)
	}
	if got := ClassifyUpstreamFailure(401, false); got != FailureScopeTenantOnly {
		t.Fatalf("401 = %q, want tenant_only", got)
	}
	if got := ClassifyUpstreamFailure(200, false); got != FailureScopeNone {
		t.Fatalf("200 = %q, want none", got)
	}
}

func TestTenantRateLimiterAndConcurrencyIsolation(t *testing.T) {
	limiter := NewLocalSlidingWindowLimiter()
	now := time.Date(2026, time.December, 17, 14, 0, 0, 0, time.UTC)

	// Tenant A hits its RPM limit (2/min)
	ok1, rem1 := limiter.Allow(context.Background(), "tenant-a", 2, time.Minute, now)
	ok2, rem2 := limiter.Allow(context.Background(), "tenant-a", 2, time.Minute, now.Add(5*time.Second))
	ok3, rem3 := limiter.Allow(context.Background(), "tenant-a", 2, time.Minute, now.Add(10*time.Second))
	if !ok1 || rem1 != 1 || !ok2 || rem2 != 0 || ok3 || rem3 != 0 {
		t.Fatalf("unexpected rate limit sequence: (%v,%d) (%v,%d) (%v,%d)", ok1, rem1, ok2, rem2, ok3, rem3)
	}

	// Tenant B is completely unaffected by Tenant A
	okB, remB := limiter.Allow(context.Background(), "tenant-b", 2, time.Minute, now.Add(10*time.Second))
	if !okB || remB != 1 {
		t.Fatalf("tenant-b must remain unaffected, got ok=%v rem=%d", okB, remB)
	}

	// After window slides, Tenant A recovers
	okAfter, _ := limiter.Allow(context.Background(), "tenant-a", 2, time.Minute, now.Add(65*time.Second))
	if !okAfter {
		t.Fatal("expected tenant-a to recover after sliding window")
	}

	// Concurrency cap (max 1) + idempotent release
	rel1, acq1 := limiter.AcquireConcurrency("tenant-a", 1)
	if !acq1 {
		t.Fatal("expected first concurrency slot")
	}
	if _, acq2 := limiter.AcquireConcurrency("tenant-a", 1); acq2 {
		t.Fatal("expected second concurrent request to be rejected")
	}
	rel1()
	rel1() // idempotent double release
	rel3, acq3 := limiter.AcquireConcurrency("tenant-a", 1)
	if !acq3 {
		t.Fatal("expected slot after release")
	}
	rel3()

	if !strings.Contains(RedisSlidingWindowLuaScript, "ZREMRANGEBYSCORE") {
		t.Fatal("missing Redis Lua sliding window script")
	}
}
