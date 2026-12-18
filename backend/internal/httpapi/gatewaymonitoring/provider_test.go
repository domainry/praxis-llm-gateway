package gatewaymonitoring

import (
	"context"
	"encoding/json"
	"strings"
	"testing"
	"time"

	"github.com/domainry/domainry-monitoring-sdk/contract"
	monitoringdomain "github.com/domainry/praxis-llm-gateway/internal/domain/gatewaymonitoring"
	monitoringruntime "github.com/domainry/praxis-llm-gateway/internal/runtimebindings/gatewaymonitoring"
)

var providerTestNow = time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)

type sourceStub struct {
	snapshot monitoringdomain.Snapshot
}

func (stub sourceStub) ReadGatewayMonitoring(context.Context, string, time.Time) (monitoringdomain.Snapshot, error) {
	return stub.snapshot, nil
}

func (stub sourceStub) ReadGatewayInstallationMonitoring(context.Context, time.Time) (monitoringdomain.Snapshot, error) {
	return stub.snapshot, nil
}

func validSnapshot() monitoringdomain.Snapshot {
	return monitoringdomain.Snapshot{
		ObservedAt: providerTestNow, ActiveRoutes: 1,
		RouteConcurrency:                monitoringdomain.CapacityFacts{Current: 1, Limit: 4},
		RouteRate:                       monitoringdomain.CapacityFacts{Current: 3, Limit: 60},
		DispatchSettlementsCapabilities: monitoringdomain.QueueFacts{},
		ProviderAttempts:                monitoringdomain.OutcomeFacts{Total: 2, Good: 1, Bad: 1},
		ModelCalls:                      monitoringdomain.OutcomeFacts{Total: 2, Good: 1, Bad: 1},
		Settlements:                     monitoringdomain.OutcomeFacts{},
	}
}

func TestProviderPublishesNotConfiguredMissingEnforcementAndUnknownUnobservedDependencies(t *testing.T) {
	provider, err := NewTenantProvider(sourceStub{snapshot: validSnapshot()}, monitoringruntime.NewDependencyRecorder(), "tenant-a")
	if err != nil {
		t.Fatal(err)
	}
	provider.now = func() time.Time { return providerTestNow }
	observation, err := provider.Observe(t.Context())
	if err != nil {
		t.Fatal(err)
	}
	if observation.Status != contract.OwnerStatusDegraded {
		t.Fatalf("owner status = %q, want degraded while required dependencies are unknown", observation.Status)
	}
	for _, key := range []string{"llm_gateway.global_concurrency", "llm_gateway.provider_concurrency"} {
		found := false
		for _, capacity := range observation.Capacities {
			if capacity.Key == key {
				found = capacity.Meta.Availability == contract.AvailabilityNotConfigured && capacity.State == contract.CapacityStateUnknown
			}
		}
		if !found {
			t.Fatalf("capacity %q did not remain not_configured", key)
		}
	}
}

func TestProviderObservationContainsNoProviderOrCredentialDimensions(t *testing.T) {
	recorder := monitoringruntime.NewDependencyRecorder()
	recorder.Record(monitoringdomain.DependencyUsage, "tenant-a", false, providerTestNow)
	recorder.Record(monitoringdomain.DependencySecret, "tenant-a", true, providerTestNow)
	provider, err := NewTenantProvider(sourceStub{snapshot: validSnapshot()}, recorder, "tenant-a")
	if err != nil {
		t.Fatal(err)
	}
	provider.now = func() time.Time { return providerTestNow }
	observation, err := provider.Observe(t.Context())
	if err != nil {
		t.Fatal(err)
	}
	encoded, _ := json.Marshal(observation)
	text := strings.ToLower(string(encoded))
	for _, forbidden := range []string{"tenant_id", "user_id", "request_id", "route_key", "model_name", "endpoint", "prompt", "response_body", "credential", "access_token", "secret_id"} {
		if strings.Contains(text, forbidden) {
			t.Fatalf("observation contains forbidden field %q", forbidden)
		}
	}
}

func TestInstallationProviderAggregatesDependencyBucketsWithoutIdentifiers(t *testing.T) {
	recorder := monitoringruntime.NewDependencyRecorder()
	recorder.Record(monitoringdomain.DependencyUsage, "tenant-a", true, providerTestNow)
	recorder.Record(monitoringdomain.DependencyUsage, "tenant-b", false, providerTestNow)
	provider, err := NewInstallationProvider(sourceStub{snapshot: validSnapshot()}, recorder)
	if err != nil {
		t.Fatal(err)
	}
	provider.now = func() time.Time { return providerTestNow }
	observation, err := provider.Observe(t.Context())
	if err != nil {
		t.Fatal(err)
	}
	encoded, _ := json.Marshal(observation)
	text := strings.ToLower(string(encoded))
	for _, forbidden := range []string{"tenant-a", "tenant-b", "tenant_id", "user_id", "route_key", "provider-model"} {
		if strings.Contains(text, forbidden) {
			t.Fatalf("installation observation leaked %q", forbidden)
		}
	}
}

func TestIdleDependencyProbePreservesFailure(t *testing.T) {
	for _, ok := range []bool{false, true} {
		probe := func(context.Context) bool { return ok }
		value := observedDependency("llm_gateway.usage", "usage_service", monitoringdomain.OutcomeFacts{}, providerTestNow)
		got := probeIfIdle(t.Context(), value, probe, providerTestNow)
		want := contract.DependencyUnavailable
		if ok {
			want = contract.DependencyAvailable
		}
		if got.State != want {
			t.Fatal(got)
		}
		value = observedDependency("llm_gateway.usage", "usage_service", monitoringdomain.OutcomeFacts{Total: 1, Bad: 1}, providerTestNow)
		if probeIfIdle(t.Context(), value, probe, providerTestNow).State != contract.DependencyUnavailable {
			t.Fatal("masked failed request")
		}
	}
}
