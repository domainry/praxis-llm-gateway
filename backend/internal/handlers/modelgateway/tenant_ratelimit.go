package modelgateway

import (
	"context"
	"sync"
	"time"
)

// FailureScope distinguishes global upstream outages from single-tenant throttling/auth errors
// so one tenant's 429 burst never trips a shared provider circuit breaker for the other 999 tenants.
type FailureScope string

const (
	FailureScopeProviderGlobal FailureScope = "provider_global"
	FailureScopeTenantOnly     FailureScope = "tenant_only"
	FailureScopeNone           FailureScope = "none"
)

func ClassifyUpstreamFailure(statusCode int, isTimeout bool) FailureScope {
	if isTimeout || statusCode >= 500 || statusCode == 0 {
		return FailureScopeProviderGlobal
	}
	if statusCode == 429 || statusCode == 401 || statusCode == 403 {
		return FailureScopeTenantOnly
	}
	return FailureScopeNone
}

// RedisSlidingWindowLuaScript is the atomic Lua script used by multi-replica K8s deployments
// backed by Redis so per-tenant RPM/TPM quotas are strictly enforced across all Gateway Pods.
const RedisSlidingWindowLuaScript = `
local key = KEYS[1]
local now_ms = tonumber(ARGV[1])
local window_ms = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])
local cost = tonumber(ARGV[4])
local member = ARGV[5]

redis.call('ZREMRANGEBYSCORE', key, 0, now_ms - window_ms)
local current = redis.call('ZCARD', key)
if current + cost > limit then
  return {0, math.max(0, limit - current)}
end
redis.call('ZADD', key, now_ms, member)
redis.call('PEXPIRE', key, window_ms)
return {1, limit - current - cost}
`

type TenantRateLimiter interface {
	Allow(ctx context.Context, tenantID string, limit int, window time.Duration, now time.Time) (allowed bool, remaining int)
	AcquireConcurrency(tenantID string, maxConcurrent int) (release func(), ok bool)
}

// LocalSlidingWindowLimiter provides a bounded, thread-safe in-memory implementation
// for single-instance development and unit testing (production K8s uses RedisSlidingWindowLuaScript).
type LocalSlidingWindowLimiter struct {
	mu          sync.Mutex
	windows     map[string][]time.Time
	concurrency map[string]int
}

func NewLocalSlidingWindowLimiter() *LocalSlidingWindowLimiter {
	return &LocalSlidingWindowLimiter{
		windows:     make(map[string][]time.Time),
		concurrency: make(map[string]int),
	}
}

func (l *LocalSlidingWindowLimiter) Allow(_ context.Context, tenantID string, limit int, window time.Duration, now time.Time) (bool, int) {
	if limit <= 0 || window <= 0 {
		return true, 0
	}
	l.mu.Lock()
	defer l.mu.Unlock()
	cutoff := now.Add(-window)
	prev := l.windows[tenantID]
	kept := prev[:0]
	for _, ts := range prev {
		if ts.After(cutoff) {
			kept = append(kept, ts)
		}
	}
	if len(kept) >= limit {
		l.windows[tenantID] = kept
		return false, 0
	}
	kept = append(kept, now)
	l.windows[tenantID] = kept
	return true, limit - len(kept)
}

func (l *LocalSlidingWindowLimiter) AcquireConcurrency(tenantID string, maxConcurrent int) (func(), bool) {
	if maxConcurrent <= 0 {
		return func() {}, true
	}
	l.mu.Lock()
	if l.concurrency[tenantID] >= maxConcurrent {
		l.mu.Unlock()
		return nil, false
	}
	l.concurrency[tenantID]++
	l.mu.Unlock()

	var once sync.Once
	return func() {
		once.Do(func() {
			l.mu.Lock()
			if l.concurrency[tenantID] > 0 {
				l.concurrency[tenantID]--
			}
			l.mu.Unlock()
		})
	}, true
}
