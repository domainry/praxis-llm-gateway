package gatewaymonitoring

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	monitoringsdk "github.com/domainry/domainry-monitoring-sdk"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	monitoringdomain "github.com/domainry/praxis-llm-gateway/internal/domain/gatewaymonitoring"
	monitoringruntime "github.com/domainry/praxis-llm-gateway/internal/runtimebindings/gatewaymonitoring"
)

var monitoringTestNow = time.Date(2026, time.December, 11, 12, 0, 0, 0, time.UTC)

type verifierStub struct {
	principal serviceidentity.Principal
	err       error
}

func (stub verifierStub) Verify(string, string, serviceidentity.Grant, time.Time) (serviceidentity.Principal, error) {
	return stub.principal, stub.err
}

type snapshotSourceStub struct {
	tenantIDs         []string
	installationReads int
}

func (stub *snapshotSourceStub) ReadGatewayMonitoring(_ context.Context, tenantID string, observedAt time.Time) (monitoringdomain.Snapshot, error) {
	stub.tenantIDs = append(stub.tenantIDs, tenantID)
	return monitoringdomain.Snapshot{ObservedAt: observedAt}, nil
}

func (stub *snapshotSourceStub) ReadGatewayInstallationMonitoring(_ context.Context, observedAt time.Time) (monitoringdomain.Snapshot, error) {
	stub.installationReads++
	return monitoringdomain.Snapshot{ObservedAt: observedAt}, nil
}

func monitoringPrincipal(caller string, grant serviceidentity.Grant) serviceidentity.Principal {
	return serviceidentity.Principal{
		Subject: "service:" + caller, Audience: audience, TenantID: "tenant-from-token", ApplicationKey: caller,
		WorkloadKeyID: "workload-key", AuthorizationRevision: "revision-a", Grants: []serviceidentity.Grant{grant},
		Assurance: serviceidentity.WorkloadKeyAssurance, IssuedAt: monitoringTestNow.Add(-time.Minute), ExpiresAt: monitoringTestNow.Add(time.Minute),
	}
}

func monitoringRoutes(t *testing.T, source *snapshotSourceStub, principal serviceidentity.Principal) *Routes {
	t.Helper()
	routes, err := NewRoutes(verifierStub{principal: principal}, source, monitoringruntime.NewDependencyRecorder())
	if err != nil {
		t.Fatal(err)
	}
	routes.now = func() time.Time { return monitoringTestNow }
	return routes
}

func monitoringRequest(path, accept string) *http.Request {
	request := httptest.NewRequest(http.MethodGet, path, nil)
	request.Header.Set("Authorization", "Bearer service-token")
	if accept != "" {
		request.Header.Set("Accept", accept)
	}
	return request
}

func TestSnapshotUsesOnlyVerifiedServicePrincipalTenant(t *testing.T) {
	source := &snapshotSourceStub{}
	routes := monitoringRoutes(t, source, monitoringPrincipal(snapshotCaller, snapshotGrant))
	response := httptest.NewRecorder()
	routes.ServeHTTP(response, monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json"))
	if response.Code != http.StatusOK || len(source.tenantIDs) != 1 || source.tenantIDs[0] != "tenant-from-token" {
		t.Fatalf("status=%d tenants=%v body=%s", response.Code, source.tenantIDs, response.Body.String())
	}
	for _, forbidden := range []string{"tenant-from-token", "provider-model", "endpoint", "prompt", "credential", "access_token"} {
		if strings.Contains(strings.ToLower(response.Body.String()), forbidden) {
			t.Fatalf("snapshot leaked %q: %s", forbidden, response.Body.String())
		}
	}
}

func TestRoutesRejectCallerScopeBrowserContextAndBody(t *testing.T) {
	for _, mutate := range []func(*http.Request){
		func(request *http.Request) { request.Header.Set("X-Praxis-Tenant-ID", "tenant-attacker") },
		func(request *http.Request) { request.Header.Set("Origin", "https://attacker.example") },
		func(request *http.Request) { request.Header.Set("Cookie", "session=ambient") },
		func(request *http.Request) { request.Header.Set("Forwarded", "for=attacker") },
		func(request *http.Request) { request.Header.Set("DPoP", "proof") },
		func(request *http.Request) { request.URL.RawQuery = "tenant=attacker" },
	} {
		source := &snapshotSourceStub{}
		request := monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json")
		mutate(request)
		response := httptest.NewRecorder()
		monitoringRoutes(t, source, monitoringPrincipal(snapshotCaller, snapshotGrant)).ServeHTTP(response, request)
		if response.Code != http.StatusBadRequest || len(source.tenantIDs) != 0 {
			t.Fatalf("status=%d tenants=%v body=%s", response.Code, source.tenantIDs, response.Body.String())
		}
	}
}

func TestRoutesRejectWrongCallerGrantLifetimeAndAmbiguousBearer(t *testing.T) {
	tests := map[string]func(*serviceidentity.Principal){
		"caller": func(principal *serviceidentity.Principal) { principal.ApplicationKey = "attacker" },
		"grant":  func(principal *serviceidentity.Principal) { principal.Grants = []serviceidentity.Grant{metricsGrant} },
		"lifetime": func(principal *serviceidentity.Principal) {
			principal.ExpiresAt = monitoringTestNow.Add(6 * time.Minute)
		},
	}
	for name, mutate := range tests {
		t.Run(name, func(t *testing.T) {
			principal := monitoringPrincipal(snapshotCaller, snapshotGrant)
			mutate(&principal)
			response := httptest.NewRecorder()
			monitoringRoutes(t, &snapshotSourceStub{}, principal).ServeHTTP(response, monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json"))
			if response.Code != http.StatusForbidden {
				t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
			}
		})
	}
	request := monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json")
	request.Header.Add("Authorization", "Bearer second")
	response := httptest.NewRecorder()
	monitoringRoutes(t, &snapshotSourceStub{}, monitoringPrincipal(snapshotCaller, snapshotGrant)).ServeHTTP(response, request)
	if response.Code != http.StatusUnauthorized {
		t.Fatalf("duplicate bearer status=%d body=%s", response.Code, response.Body.String())
	}
}

func TestMetricsUseInstallationAggregationAndSeparateCaller(t *testing.T) {
	source := &snapshotSourceStub{}
	response := httptest.NewRecorder()
	monitoringRoutes(t, source, monitoringPrincipal(metricsCaller, metricsGrant)).ServeHTTP(response, monitoringRequest(MetricsPath, "application/openmetrics-text"))
	if response.Code != http.StatusOK || source.installationReads != 1 || len(source.tenantIDs) != 0 {
		t.Fatalf("status=%d installation=%d tenants=%v body=%s", response.Code, source.installationReads, source.tenantIDs, response.Body.String())
	}

	for _, test := range []struct {
		name      string
		principal serviceidentity.Principal
		path      string
		accept    string
	}{
		{name: "scraper cannot read snapshot", principal: monitoringPrincipal(metricsCaller, snapshotGrant), path: monitoringsdk.InternalSnapshotPath, accept: "application/json"},
		{name: "monitor cannot scrape metrics", principal: monitoringPrincipal(snapshotCaller, metricsGrant), path: MetricsPath, accept: "application/openmetrics-text"},
	} {
		t.Run(test.name, func(t *testing.T) {
			response := httptest.NewRecorder()
			monitoringRoutes(t, &snapshotSourceStub{}, test.principal).ServeHTTP(response, monitoringRequest(test.path, test.accept))
			if response.Code != http.StatusForbidden {
				t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
			}
		})
	}
}

func TestRoutesRedactVerifierFailure(t *testing.T) {
	routes, err := NewRoutes(verifierStub{err: errors.New("raw token and key parser detail")}, &snapshotSourceStub{}, monitoringruntime.NewDependencyRecorder())
	if err != nil {
		t.Fatal(err)
	}
	routes.now = func() time.Time { return monitoringTestNow }
	response := httptest.NewRecorder()
	routes.ServeHTTP(response, monitoringRequest(monitoringsdk.InternalSnapshotPath, "application/json"))
	if response.Code != http.StatusForbidden || strings.Contains(response.Body.String(), "raw token") {
		t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
	}
}
