package modelgateway

import (
	"context"
	"errors"
	"fmt"
	"os"
	"strings"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/domainry/domainry-orm/sqlhost"
	"github.com/domainry/praxis-llm-gateway/internal/composition/databasehost"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	handlers "github.com/domainry/praxis-llm-gateway/internal/handlers/modelgateway"
)

func TestPostgresMultiReplicaDistributedLimiterAndOutputCap(t *testing.T) {
	dsn := strings.TrimSpace(os.Getenv("PRAXIS_LLM_GATEWAY_TEST_POSTGRES_DSN"))
	if dsn == "" {
		t.Skip("PRAXIS_LLM_GATEWAY_TEST_POSTGRES_DSN is not configured")
	}
	schema := strings.TrimSpace(os.Getenv("PRAXIS_LLM_GATEWAY_TEST_POSTGRES_SCHEMA"))
	if schema == "" {
		schema = "public"
	}

	openReplicaHost := func(t *testing.T) *databasehost.Host {
		t.Helper()
		host, err := databasehost.Open(t.Context(), databasehost.Config{
			Driver: "postgres",
			DSN:    dsn,
			Schema: schema,
		})
		if err != nil {
			t.Fatal(err)
		}
		return host
	}

	hostA := openReplicaHost(t)
	defer hostA.Close()
	hostB := openReplicaHost(t)
	defer hostB.Close()

	coordA, err := databasehost.NewMigrationCoordinator(hostA)
	if err != nil {
		t.Fatal(err)
	}
	if err := ApplyMigrations(t.Context(), coordA, hostA.Database(), hostA.Profile(), hostA.Renderer()); err != nil {
		t.Fatal(err)
	}
	coordB, err := databasehost.NewMigrationCoordinator(hostB)
	if err != nil {
		t.Fatal(err)
	}
	if err := ApplyMigrations(t.Context(), coordB, hostB.Database(), hostB.Profile(), hostB.Renderer()); err != nil {
		t.Fatal(err)
	}

	var clockMu sync.RWMutex
	sharedNow := time.Date(2026, time.December, 14, 6, 0, 0, 0, time.UTC)
	readClock := func(context.Context, sqlhost.DBTX) (time.Time, error) {
		clockMu.RLock()
		defer clockMu.RUnlock()
		return sharedNow, nil
	}
	advanceClock := func(delta time.Duration) {
		clockMu.Lock()
		defer clockMu.Unlock()
		sharedNow = sharedNow.Add(delta)
	}

	replicaA, err := NewSQLInvocationLimiter(hostA.Database(), hostA.Profile(), hostA.Renderer(), hostA.Driver())
	if err != nil {
		t.Fatal(err)
	}
	replicaB, err := NewSQLInvocationLimiter(hostB.Database(), hostB.Profile(), hostB.Renderer(), hostB.Driver())
	if err != nil {
		t.Fatal(err)
	}
	replicaA.now = readClock
	replicaB.now = readClock

	t.Run("global_concurrency_release_and_crash_reclamation", func(t *testing.T) {
		const (
			maxConcurrent = 5
			perReplica    = 20
			totalContend  = perReplica * 2
		)
		type outcome struct {
			replica string
			permit  domain.InvocationPermit
			err     error
		}
		results := make(chan outcome, totalContend)
		start := make(chan struct{})
		var wait sync.WaitGroup
		for index := range totalContend {
			wait.Add(1)
			go func(index int) {
				defer wait.Done()
				<-start
				limiter := replicaA
				name := "replicaA"
				if index%2 == 1 {
					limiter = replicaB
					name = "replicaB"
				}
				request := validLimitRequest("tenant-multi-conc", fmt.Sprintf("conc-req-%02d", index))
				request.Limits.MaxRequestsPerMinute = 200
				request.Limits.MaxConcurrentInvocations = maxConcurrent
				permit, acquireErr := limiter.Acquire(context.Background(), request)
				results <- outcome{replica: name, permit: permit, err: acquireErr}
			}(index)
		}
		close(start)
		wait.Wait()
		close(results)

		var acquired []outcome
		concurrencyRejected := 0
		for result := range results {
			switch {
			case result.err == nil:
				acquired = append(acquired, result)
			case errors.Is(result.err, domain.ErrInvocationConcurrency):
				concurrencyRejected++
			default:
				t.Fatalf("replica=%s unexpected error=%v", result.replica, result.err)
			}
		}
		if len(acquired) != maxConcurrent || concurrencyRejected != totalContend-maxConcurrent {
			t.Fatalf("allowed=%d rejected=%d want %d/%d", len(acquired), concurrencyRejected, maxConcurrent, totalContend-maxConcurrent)
		}

		windowState, err := replicaB.CheckRateWindow(t.Context(), "tenant-multi-conc", "primary")
		if err != nil || windowState.ActivePermits != maxConcurrent || windowState.RequestCount != maxConcurrent {
			t.Fatalf("window state=%+v err=%v", windowState, err)
		}

		for _, item := range acquired {
			limiter := replicaA
			if item.replica == "replicaB" {
				limiter = replicaB
			}
			if err := limiter.Release(t.Context(), item.permit); err != nil {
				t.Fatalf("release failed: %v", err)
			}
		}
		windowState, err = replicaA.CheckRateWindow(t.Context(), "tenant-multi-conc", "primary")
		if err != nil || windowState.ActivePermits != 0 {
			t.Fatalf("post-release active permits=%+v err=%v", windowState, err)
		}

		var crashedPermits []domain.InvocationPermit
		for index := range maxConcurrent {
			req := validLimitRequest("tenant-multi-conc", fmt.Sprintf("crashed-a-%02d", index))
			req.Limits.MaxRequestsPerMinute = 200
			req.Limits.MaxConcurrentInvocations = maxConcurrent
			permit, err := replicaA.Acquire(t.Context(), req)
			if err != nil {
				t.Fatalf("crashed acquire %d err=%v", index, err)
			}
			crashedPermits = append(crashedPermits, permit)
		}
		blockedReq := validLimitRequest("tenant-multi-conc", "replica-b-blocked")
		blockedReq.Limits.MaxRequestsPerMinute = 200
		blockedReq.Limits.MaxConcurrentInvocations = maxConcurrent
		if _, err := replicaB.Acquire(t.Context(), blockedReq); !errors.Is(err, domain.ErrInvocationConcurrency) {
			t.Fatalf("expected replicaB blocked while replicaA leases active, got %v", err)
		}

		advanceClock(crashedPermits[0].ExpiresAt.Sub(sharedNow) + time.Millisecond)

		reclaimed, err := replicaB.Acquire(t.Context(), blockedReq)
		if err != nil {
			t.Fatalf("expected replicaB to reclaim expired leases after crash, got %v", err)
		}
		windowState, err = replicaB.CheckRateWindow(t.Context(), "tenant-multi-conc", "primary")
		if err != nil || windowState.ActivePermits != 1 {
			t.Fatalf("post-reclamation active permits=%+v err=%v", windowState, err)
		}
		var totalRows int64
		if err := hostB.Database().QueryRowContext(
			t.Context(),
			"SELECT COUNT(*) FROM model_invocation_permits WHERE tenant_id = $1 AND route_key = $2",
			"tenant-multi-conc", "primary",
		).Scan(&totalRows); err != nil {
			t.Fatal(err)
		}
		if totalRows != 1 {
			t.Fatalf("expected expired permit rows purged, totalRows=%d", totalRows)
		}
		if err := replicaB.Release(t.Context(), reclaimed); err != nil {
			t.Fatal(err)
		}
	})

	t.Run("global_rpm_burst_no_2x_bypass", func(t *testing.T) {
		const (
			maxRPM       = 10
			perReplica   = 15
			totalContend = perReplica * 2
		)
		results := make(chan error, totalContend)
		start := make(chan struct{})
		var wait sync.WaitGroup
		for index := range totalContend {
			wait.Add(1)
			go func(index int) {
				defer wait.Done()
				<-start
				limiter := replicaA
				if index%2 == 1 {
					limiter = replicaB
				}
				request := validLimitRequest("tenant-multi-rpm", fmt.Sprintf("rpm-req-%02d", index))
				request.Limits.MaxRequestsPerMinute = maxRPM
				request.Limits.MaxConcurrentInvocations = totalContend
				permit, acquireErr := limiter.Acquire(context.Background(), request)
				if acquireErr == nil {
					_ = limiter.Release(context.Background(), permit)
				}
				results <- acquireErr
			}(index)
		}
		close(start)
		wait.Wait()
		close(results)

		allowed, rateLimited := 0, 0
		for acquireErr := range results {
			switch {
			case acquireErr == nil:
				allowed++
			case errors.Is(acquireErr, domain.ErrInvocationRateLimited):
				rateLimited++
			default:
				t.Fatalf("unexpected RPM error=%v", acquireErr)
			}
		}
		if allowed != maxRPM || rateLimited != totalContend-maxRPM {
			t.Fatalf("allowed=%d rateLimited=%d want %d/%d", allowed, rateLimited, maxRPM, totalContend-maxRPM)
		}

		advanceClock(time.Minute)
		nextReq := validLimitRequest("tenant-multi-rpm", "rpm-next-window")
		nextReq.Limits.MaxRequestsPerMinute = maxRPM
		nextReq.Limits.MaxConcurrentInvocations = totalContend
		permit, err := replicaB.Acquire(t.Context(), nextReq)
		if err != nil {
			t.Fatalf("next window acquire err=%v", err)
		}
		_ = replicaB.Release(t.Context(), permit)
	})

	t.Run("global_token_budget_tpm_across_replicas", func(t *testing.T) {
		const (
			maxTPM       = 1000
			tokensPerReq = 250
			totalContend = 12
			wantAllowed  = maxTPM / tokensPerReq
		)
		results := make(chan error, totalContend)
		start := make(chan struct{})
		var wait sync.WaitGroup
		for index := range totalContend {
			wait.Add(1)
			go func(index int) {
				defer wait.Done()
				<-start
				limiter := replicaA
				if index%2 == 1 {
					limiter = replicaB
				}
				request := validLimitRequest("tenant-multi-tpm", fmt.Sprintf("tpm-req-%02d", index))
				request.RequestedOutputTokens = tokensPerReq
				request.Limits.MaxRequestsPerMinute = 100
				request.Limits.MaxConcurrentInvocations = totalContend
				request.Limits.MaxOutputTokensPerMinute = maxTPM
				permit, acquireErr := limiter.Acquire(context.Background(), request)
				if acquireErr == nil {
					_ = limiter.Release(context.Background(), permit)
				}
				results <- acquireErr
			}(index)
		}
		close(start)
		wait.Wait()
		close(results)

		allowed, rateLimited := 0, 0
		for acquireErr := range results {
			switch {
			case acquireErr == nil:
				allowed++
			case errors.Is(acquireErr, domain.ErrInvocationRateLimited):
				rateLimited++
			default:
				t.Fatalf("unexpected TPM error=%v", acquireErr)
			}
		}
		if allowed != wantAllowed || rateLimited != totalContend-wantAllowed {
			t.Fatalf("allowed=%d rateLimited=%d want %d/%d", allowed, rateLimited, wantAllowed, totalContend-wantAllowed)
		}
		state, err := replicaA.CheckRateWindow(t.Context(), "tenant-multi-tpm", "primary")
		if err != nil || state.TokenCount != maxTPM || state.RequestCount != wantAllowed {
			t.Fatalf("token window state=%+v err=%v", state, err)
		}
	})

	t.Run("single_output_cap_and_two_replica_invoke_overshoot_bound", func(t *testing.T) {
		const (
			maxOutputTokens = int64(512)
			maxConcurrent   = int64(3)
			totalCalls      = 10
		)
		route := domain.RouteDecision{
			RoutingPolicy: domain.RoutingPolicy{
				AccessRules: []domain.ModelAccessRule{{Effect: "allow", ScopeType: "user", ScopeID: "user-a", Status: "active"}},
			},
			TenantID:                    "tenant-e2e-cap",
			RouteKey:                    "primary",
			RouteRevision:               "route-rev-1",
			ConnectionKey:               "conn-1",
			ConnectionRevision:          "conn-rev-1",
			Provider:                    "openai",
			Pricing:                     configurationPricing("pricing-1"),
			Protocol:                    domain.ProtocolOpenAIResponses,
			Upstream:                    "https://api.openai.com",
			UpstreamModel:               "gpt-5",
			CredentialSecretID:          "secret-1",
			CredentialGrantID:           "grant-1",
			CredentialPurpose:           "native_model_provider",
			AuthScheme:                  "bearer",
			AllowedMethods:              []string{"POST"},
			AllowedPathPrefixes:         []string{"/v1/responses"},
			MaxRequestBytes:             1024 * 1024,
			MaxOutputTokens:             maxOutputTokens,
			MaxRequestsPerMinute:        100,
			MaxConcurrentInvocations:    maxConcurrent,
			MaxInvocationDurationMillis: int64(time.Minute / time.Millisecond),
			Status:                      "published",
		}
		if got := route.MaxInFlightOutputTokens(); got != maxConcurrent*maxOutputTokens {
			t.Fatalf("MaxInFlightOutputTokens=%d want %d", got, maxConcurrent*maxOutputTokens)
		}

		ledgerA, err := NewSQLLedger(hostA.Database(), hostA.Profile(), hostA.Renderer())
		if err != nil {
			t.Fatal(err)
		}
		ledgerB, err := NewSQLLedger(hostB.Database(), hostB.Profile(), hostB.Renderer())
		if err != nil {
			t.Fatal(err)
		}

		var inFlightCount atomic.Int64
		var peakInFlightCount atomic.Int64
		var inFlightTokens atomic.Int64
		var peakInFlightTokens atomic.Int64

		releaseGate := make(chan struct{})
		reachedLimit := make(chan struct{}, maxConcurrent)

		forwardFn := func(_ context.Context, _ domain.ProviderRequest, _ handlers.ProviderStreamCapabilities) (domain.ProviderResult, error) {
			cur := inFlightCount.Add(1)
			for {
				peak := peakInFlightCount.Load()
				if cur <= peak || peakInFlightCount.CompareAndSwap(peak, cur) {
					break
				}
			}
			curTok := inFlightTokens.Add(maxOutputTokens)
			for {
				peak := peakInFlightTokens.Load()
				if curTok <= peak || peakInFlightTokens.CompareAndSwap(peak, curTok) {
					break
				}
			}
			select {
			case reachedLimit <- struct{}{}:
			default:
			}
			<-releaseGate
			inFlightTokens.Add(-maxOutputTokens)
			inFlightCount.Add(-1)
			return domain.ProviderResult{
				ReachedProvider: true, HTTPStatus: 200, Body: []byte(`{"id":"ok"}`),
				InputTokens: 10, OutputTokens: 50, UsageSource: "provider_response", UsageTrusted: true,
				ProviderReference: "prov-ref", DurationMillis: 5,
			}, nil
		}

		capA := &multiReplicaInvokeCaps{route: route, ledger: ledgerA, limiter: replicaA, forward: forwardFn, now: func() time.Time { clockMu.RLock(); defer clockMu.RUnlock(); return sharedNow }}
		capB := &multiReplicaInvokeCaps{route: route, ledger: ledgerB, limiter: replicaB, forward: forwardFn, now: func() time.Time { clockMu.RLock(); defer clockMu.RUnlock(); return sharedNow }}

		oversizedInput := multiReplicaInvokeInput(route.TenantID, "oversized-1", maxOutputTokens+1)
		if _, err := handlers.Invoke(t.Context(), capA, oversizedInput); !errors.Is(err, domain.ErrInvalidRequest) {
			t.Fatalf("oversized max_output_tokens error=%v want ErrInvalidRequest", err)
		}

		results := make(chan error, totalCalls)
		var wait sync.WaitGroup
		for index := range totalCalls {
			wait.Add(1)
			go func(index int) {
				defer wait.Done()
				caps := capA
				if index%2 == 1 {
					caps = capB
				}
				_, invokeErr := handlers.Invoke(context.Background(), caps, multiReplicaInvokeInput(route.TenantID, fmt.Sprintf("invoke-%02d", index), maxOutputTokens))
				results <- invokeErr
			}(index)
		}

		for range maxConcurrent {
			select {
			case <-reachedLimit:
			case <-time.After(5 * time.Second):
				close(releaseGate)
				t.Fatal("timed out waiting for concurrent in-flight slots to fill")
			}
		}
		time.Sleep(50 * time.Millisecond)
		close(releaseGate)
		wait.Wait()
		close(results)

		succeeded, concLimited := 0, 0
		for invokeErr := range results {
			switch {
			case invokeErr == nil:
				succeeded++
			case errors.Is(invokeErr, domain.ErrInvocationConcurrency):
				concLimited++
			default:
				t.Fatalf("unexpected invoke error=%v", invokeErr)
			}
		}
		if peakInFlightCount.Load() > maxConcurrent {
			t.Fatalf("peak in-flight count=%d exceeded global cap %d", peakInFlightCount.Load(), maxConcurrent)
		}
		if peakInFlightTokens.Load() > route.MaxInFlightOutputTokens() {
			t.Fatalf("peak in-flight tokens=%d exceeded overshoot bound %d", peakInFlightTokens.Load(), route.MaxInFlightOutputTokens())
		}
		if succeeded < int(maxConcurrent) || concLimited == 0 {
			t.Fatalf("expected >=%d succeeded and >0 concurrency-limited, got succeeded=%d limited=%d", maxConcurrent, succeeded, concLimited)
		}
	})

	t.Run("global_management_rate_limit_across_replicas", func(t *testing.T) {
		mgmtA, err := NewSQLManagementRateLimiter(hostA.Database(), hostA.Profile(), hostA.Renderer(), hostA.Driver())
		if err != nil {
			t.Fatal(err)
		}
		mgmtB, err := NewSQLManagementRateLimiter(hostB.Database(), hostB.Profile(), hostB.Renderer(), hostB.Driver())
		if err != nil {
			t.Fatal(err)
		}
		mgmtA.now = readClock
		mgmtB.now = readClock

		const (
			maxMgmt      = 12
			totalContend = 30
		)
		type res struct {
			allowed bool
			err     error
		}
		results := make(chan res, totalContend)
		start := make(chan struct{})
		var wait sync.WaitGroup
		for index := range totalContend {
			wait.Add(1)
			go func(index int) {
				defer wait.Done()
				<-start
				limiter := mgmtA
				if index%2 == 1 {
					limiter = mgmtB
				}
				req := validManagementRateLimitRequest("tenant-multi-mgmt", "user-1", "route.publish")
				req.MaximumRequests = maxMgmt
				decision, allowErr := limiter.AllowManagementRequest(context.Background(), req)
				results <- res{allowed: decision.Allowed, err: allowErr}
			}(index)
		}
		close(start)
		wait.Wait()
		close(results)

		allowed, denied := 0, 0
		for r := range results {
			if r.err != nil {
				t.Fatalf("management rate limit error=%v", r.err)
			}
			if r.allowed {
				allowed++
			} else {
				denied++
			}
		}
		if allowed != maxMgmt || denied != totalContend-maxMgmt {
			t.Fatalf("management allowed=%d denied=%d want %d/%d", allowed, denied, maxMgmt, totalContend-maxMgmt)
		}
	})

	t.Run("fail_closed_when_postgres_unreachable", func(t *testing.T) {
		if err := hostB.Close(); err != nil {
			t.Fatal(err)
		}
		req := validLimitRequest("tenant-fail-closed", "req-fail-1")
		if _, err := replicaB.Acquire(t.Context(), req); !errors.Is(err, domain.ErrInvocationLimitState) {
			t.Fatalf("expected fail-closed ErrInvocationLimitState on Acquire, got %v", err)
		}
		permit := domain.InvocationPermit{
			TenantID: "tenant-fail-closed", RequestID: "req-fail-1",
			RouteKey: "primary", RouteRevision: "route-revision-1",
			AcquiredAt: sharedNow, ExpiresAt: sharedNow.Add(time.Minute),
		}
		if err := replicaB.Release(t.Context(), permit); !errors.Is(err, domain.ErrInvocationLimitState) {
			t.Fatalf("expected fail-closed ErrInvocationLimitState on Release, got %v", err)
		}
		if _, err := replicaB.CheckRateWindow(t.Context(), "tenant-fail-closed", "primary"); !errors.Is(err, domain.ErrInvocationLimitState) {
			t.Fatalf("expected fail-closed ErrInvocationLimitState on CheckRateWindow, got %v", err)
		}
	})
}

type multiReplicaInvokeCaps struct {
	route   domain.RouteDecision
	ledger  *SQLLedger
	limiter *SQLInvocationLimiter
	forward func(context.Context, domain.ProviderRequest, handlers.ProviderStreamCapabilities) (domain.ProviderResult, error)
	now     func() time.Time
}

func (c *multiReplicaInvokeCaps) Resolve(_ context.Context, _ domain.RuntimePrincipal, _, _ string) (domain.RouteDecision, error) {
	return c.route, nil
}
func (c *multiReplicaInvokeCaps) Authorize(_ context.Context, _ domain.RuntimePrincipal, _ string) error {
	return nil
}
func (c *multiReplicaInvokeCaps) Inspect(protocol domain.Protocol, path string, body []byte) (domain.RequestFacts, error) {
	return Meter{}.Inspect(protocol, path, body)
}
func (c *multiReplicaInvokeCaps) BindModel(protocol domain.Protocol, path string, body []byte, routeKey, upstreamModel string) ([]byte, error) {
	return Meter{}.BindModel(protocol, path, body, routeKey, upstreamModel)
}
func (c *multiReplicaInvokeCaps) Admit(_ context.Context, req domain.AdmissionRequest) (domain.UsageAdmission, error) {
	return domain.UsageAdmission{
		RequestID: req.RequestID, Allowed: true, Reason: "allowed",
		AdmissionDigest: strings.Repeat("a", 64),
	}, nil
}
func (c *multiReplicaInvokeCaps) AdmitContext(_ context.Context, req domain.ContextAdmissionRequest) (domain.ContextAdmission, error) {
	return domain.ContextAdmission{
		ContextID: req.Candidate.ContextID, Source: req.Candidate.Source,
		ContextDigest: req.Candidate.Digest, Allowed: true, Verdict: "allow",
	}, nil
}
func (c *multiReplicaInvokeCaps) Begin(ctx context.Context, attempt domain.InvocationAttempt) error {
	return c.ledger.Begin(ctx, attempt)
}
func (c *multiReplicaInvokeCaps) Complete(ctx context.Context, completion domain.InvocationCompletion) error {
	return c.ledger.Complete(ctx, completion)
}
func (c *multiReplicaInvokeCaps) RecordInvocationSecurityEvent(ctx context.Context, event domain.InvocationSecurityEvent) error {
	return c.ledger.RecordInvocationSecurityEvent(ctx, event)
}
func (c *multiReplicaInvokeCaps) Acquire(ctx context.Context, req domain.InvocationLimitRequest) (domain.InvocationPermit, error) {
	return c.limiter.Acquire(ctx, req)
}
func (c *multiReplicaInvokeCaps) Release(ctx context.Context, permit domain.InvocationPermit) error {
	return c.limiter.Release(ctx, permit)
}
func (c *multiReplicaInvokeCaps) Use(_ context.Context, _ domain.SecretUseRequest) (*domain.SecretValue, error) {
	return domain.NewSecretValue([]byte("test-provider-credential"))
}
func (c *multiReplicaInvokeCaps) Forward(ctx context.Context, req domain.ProviderRequest, sink handlers.ProviderStreamCapabilities) (domain.ProviderResult, error) {
	return c.forward(ctx, req, sink)
}
func (c *multiReplicaInvokeCaps) Now() time.Time { return c.now() }

func multiReplicaInvokeInput(tenantID, requestID string, maxOutputTokens int64) handlers.InvokeInput {
	return handlers.InvokeInput{
		Principal: domain.RuntimePrincipal{
			Type: domain.PrincipalRuntime, TenantID: tenantID, UserID: "user-a", RuntimeID: "runtime-a",
			AuthorizationRevision: "auth-rev-1",
			Capabilities:          map[string]struct{}{domain.CapabilityInvoke: {}},
		},
		RequestID:     requestID,
		WorkspaceID:   "workspace-a",
		RouteKey:      "primary",
		RouteRevision: "route-rev-1",
		Protocol:      domain.ProtocolOpenAIResponses,
		Method:        "POST",
		ProviderPath:  "/v1/responses",
		Headers:       map[string][]string{"Content-Type": {"application/json"}},
		Body:          []byte(fmt.Sprintf(`{"model":"primary","max_output_tokens":%d,"input":"hello"}`, maxOutputTokens)),
	}
}
