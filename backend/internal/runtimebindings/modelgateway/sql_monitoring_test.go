package modelgateway

import (
	"context"
	"path/filepath"
	"testing"
	"time"

	"github.com/domainry/domainry-orm/sqlhost"
	"github.com/domainry/praxis-llm-gateway/internal/composition/databasehost"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

func TestSQLMonitoringSourceScopesEveryFactToPrincipalTenant(t *testing.T) {
	host, err := databasehost.Open(t.Context(), databasehost.Config{Driver: "sqlite", SQLitePath: filepath.Join(t.TempDir(), "gateway.db")})
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { _ = host.Close() })
	coordinator, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		t.Fatal(err)
	}
	if err := ApplyMigrations(t.Context(), coordinator, host.Database(), host.Profile(), host.Renderer()); err != nil {
		t.Fatal(err)
	}
	now := time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)
	for _, tenantID := range []string{"tenant-a", "tenant-b"} {
		insertMonitoringRoute(t, host, tenantID)
	}
	ledger, err := NewSQLLedger(host.Database(), host.Profile(), host.Renderer())
	if err != nil {
		t.Fatal(err)
	}
	ledger.clock = func() time.Time { return now }
	limiter, err := NewSQLInvocationLimiter(host.Database(), host.Profile(), host.Renderer(), host.Driver())
	if err != nil {
		t.Fatal(err)
	}
	limiter.now = func(context.Context, sqlhost.DBTX) (time.Time, error) { return now, nil }
	for _, tenantID := range []string{"tenant-a", "tenant-b"} {
		attempt := validAttempt()
		attempt.TenantID = tenantID
		attempt.RequestID = "request-" + tenantID
		attempt.UserID = "user-" + tenantID
		attempt.RuntimeID = "runtime-" + tenantID
		if err := ledger.Begin(t.Context(), attempt); err != nil {
			t.Fatal(err)
		}
		completion := validCompletion()
		completion.TenantID = tenantID
		completion.RequestID = attempt.RequestID
		completion.OccurredAt = now
		if err := ledger.Complete(t.Context(), completion); err != nil {
			t.Fatal(err)
		}
		limit := validLimitRequest(tenantID, "permit-"+tenantID)
		limit.Limits.MaxRequestsPerMinute = 60
		limit.Limits.MaxConcurrentInvocations = 4
		if _, err := limiter.Acquire(t.Context(), limit); err != nil {
			t.Fatal(err)
		}
	}
	source, err := NewSQLMonitoringSource(host.Database(), host.Renderer())
	if err != nil {
		t.Fatal(err)
	}
	snapshot, err := source.ReadGatewayMonitoring(t.Context(), "tenant-a", now)
	if err != nil {
		t.Fatal(err)
	}
	if snapshot.ActiveRoutes != 1 || snapshot.RouteConcurrency.Current != 1 || snapshot.RouteConcurrency.Limit != 4 ||
		snapshot.RouteRate.Current != 1 || snapshot.RouteRate.Limit != 60 || snapshot.DispatchSettlementsCapabilities.Depth != 1 ||
		snapshot.ProviderAttempts.Total != 1 || snapshot.ModelCalls.Total != 1 {
		t.Fatalf("tenant-a snapshot contains missing or cross-tenant facts: %#v", snapshot)
	}
	installation, err := source.ReadGatewayInstallationMonitoring(t.Context(), now)
	if err != nil {
		t.Fatal(err)
	}
	if installation.ActiveRoutes != 2 || installation.RouteConcurrency.Current != 2 || installation.RouteConcurrency.Limit != 8 ||
		installation.RouteRate.Current != 2 || installation.RouteRate.Limit != 120 || installation.DispatchSettlementsCapabilities.Depth != 2 ||
		installation.ProviderAttempts.Total != 2 || installation.ModelCalls.Total != 2 {
		t.Fatalf("installation snapshot did not aggregate both tenants: %#v", installation)
	}
}

func insertMonitoringRoute(t *testing.T, host *databasehost.Host, tenantID string) {
	t.Helper()
	_, err := host.Database().ExecContext(t.Context(), `
		INSERT INTO model_routes (
			tenant_id, route_key, route_revision, connection_key, connection_revision, pricing_revision,
			protocol, upstream_model, max_request_bytes, max_output_tokens, max_requests_per_minute,
			max_concurrent_invocations, max_invocation_duration_ms, status, revision, updated_at_ms
		) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		tenantID, "primary", "route-revision-1", "connection", "connection-revision-1", "pricing-revision-1",
		string(domain.ProtocolOpenAIResponses), "provider-model", 1<<20, 4096, 60, 4, 60_000, "active", 1, time.Now().UTC().UnixMilli(),
	)
	if err != nil {
		t.Fatal(err)
	}
}
