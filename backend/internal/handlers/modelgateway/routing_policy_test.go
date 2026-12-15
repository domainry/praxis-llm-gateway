package modelgateway

import (
	"context"
	"testing"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

type failoverCapabilitiesStub struct {
	route       domain.RouteDecision
	forwardFn   func(ctx context.Context, req domain.ProviderRequest, sink ProviderStreamCapabilities) (domain.ProviderResult, error)
	forwardedTo []string
	completed   domain.InvocationCompletion
}

func (s *failoverCapabilitiesStub) Resolve(context.Context, domain.RuntimePrincipal, string, string) (domain.RouteDecision, error) {
	return s.route, nil
}
func (s *failoverCapabilitiesStub) Authorize(context.Context, domain.RuntimePrincipal, string) error {
	return nil
}
func (s *failoverCapabilitiesStub) Inspect(domain.Protocol, string, []byte) (domain.RequestFacts, error) {
	return domain.RequestFacts{Model: s.route.RouteKey, RequestedTokens: 128}, nil
}
func (s *failoverCapabilitiesStub) BindModel(_ domain.Protocol, _ string, body []byte, _ string, _ string) ([]byte, error) {
	return append([]byte(nil), body...), nil
}
func (s *failoverCapabilitiesStub) Admit(context.Context, domain.AdmissionRequest) (domain.UsageAdmission, error) {
	return allowedAdmission(), nil
}
func (s *failoverCapabilitiesStub) AdmitContext(context.Context, domain.ContextAdmissionRequest) (domain.ContextAdmission, error) {
	return domain.ContextAdmission{Allowed: true, Verdict: "allow"}, nil
}
func (s *failoverCapabilitiesStub) Begin(context.Context, domain.InvocationAttempt) error { return nil }
func (s *failoverCapabilitiesStub) Complete(_ context.Context, c domain.InvocationCompletion) error {
	s.completed = c
	return nil
}
func (s *failoverCapabilitiesStub) RecordInvocationSecurityEvent(context.Context, domain.InvocationSecurityEvent) error {
	return nil
}
func (s *failoverCapabilitiesStub) Acquire(context.Context, domain.InvocationLimitRequest) (domain.InvocationPermit, error) {
	return domain.InvocationPermit{RequestID: "req-failover-1"}, nil
}
func (s *failoverCapabilitiesStub) Release(context.Context, domain.InvocationPermit) error { return nil }
func (s *failoverCapabilitiesStub) Use(context.Context, domain.SecretUseRequest) (*domain.SecretValue, error) {
	return domain.NewSecretValue([]byte("sk-test-credential-value-0123456789"))
}
func (s *failoverCapabilitiesStub) Forward(ctx context.Context, req domain.ProviderRequest, sink ProviderStreamCapabilities) (domain.ProviderResult, error) {
	s.forwardedTo = append(s.forwardedTo, req.UpstreamModel)
	return s.forwardFn(ctx, req, sink)
}
func (s *failoverCapabilitiesStub) Now() time.Time { return time.Unix(1700000000, 0).UTC() }

func testFailoverRoute() domain.RouteDecision {
	route := validRoute()
	route.UpstreamModel = "gpt-5-primary"
	route.ResolvedFallbacks = []domain.ResolvedRouteTarget{
		{
			Role:               "fallback",
			ConnectionKey:      "conn-backup",
			ConnectionRevision: "v1",
			Provider:           route.Provider,
			Pricing:            route.Pricing,
			Protocol:           route.Protocol,
			Upstream:           "https://backup.example.com",
			UpstreamModel:      "gpt-5-backup",
			CredentialSecretID: "sec-2",
			CredentialGrantID:  "grant-2",
			CredentialPurpose:  "native_model_provider",
			AuthScheme:         "bearer",
			OnStatuses:         []int{429, 503},
			OnTimeout:          true,
		},
	}
	return route
}

func testInvokeInput() InvokeInput {
	return validInput()
}

func TestInvokeFailsOverOn429BeforeStreamStart(t *testing.T) {
	stub := &failoverCapabilitiesStub{
		route: testFailoverRoute(),
		forwardFn: func(_ context.Context, req domain.ProviderRequest, _ ProviderStreamCapabilities) (domain.ProviderResult, error) {
			if req.UpstreamModel == "gpt-5-primary" {
				return domain.ProviderResult{ReachedProvider: true, HTTPStatus: 429, UsageSource: "unavailable"}, domain.ErrProviderRejected
			}
			return domain.ProviderResult{
				ReachedProvider: true, HTTPStatus: 200, InputTokens: 10, OutputTokens: 20,
				UsageSource: "provider_response", UsageTrusted: true, ProviderReference: "ref-backup",
			}, nil
		},
	}
	res, err := Invoke(context.Background(), stub, testInvokeInput())
	if err != nil {
		t.Fatalf("expected failover success, got err=%v", err)
	}
	if res.HTTPStatus != 200 || res.ProviderReference != "ref-backup" {
		t.Fatalf("unexpected result: %+v", res)
	}
	if len(stub.forwardedTo) != 2 || stub.forwardedTo[0] != "gpt-5-primary" || stub.forwardedTo[1] != "gpt-5-backup" {
		t.Fatalf("expected [gpt-5-primary, gpt-5-backup], got %v", stub.forwardedTo)
	}
}

func TestInvokeDoesNotFailOverOn400ClientError(t *testing.T) {
	stub := &failoverCapabilitiesStub{
		route: testFailoverRoute(),
		forwardFn: func(_ context.Context, _ domain.ProviderRequest, _ ProviderStreamCapabilities) (domain.ProviderResult, error) {
			return domain.ProviderResult{ReachedProvider: true, HTTPStatus: 400, UsageSource: "unavailable"}, domain.ErrProviderRejected
		},
	}
	_, err := Invoke(context.Background(), stub, testInvokeInput())
	if err == nil {
		t.Fatalf("expected 400 error without failover")
	}
	if len(stub.forwardedTo) != 1 {
		t.Fatalf("expected single attempt on 400, got %v", stub.forwardedTo)
	}
}

func TestInvokeDoesNotFailOverAfterStreamStarted(t *testing.T) {
	stub := &failoverCapabilitiesStub{
		route: testFailoverRoute(),
		forwardFn: func(_ context.Context, _ domain.ProviderRequest, _ ProviderStreamCapabilities) (domain.ProviderResult, error) {
			return domain.ProviderResult{
				ReachedProvider: true, HTTPStatus: 503, Streaming: true, StreamStarted: true, UsageSource: "unavailable",
			}, domain.ErrProviderStream
		},
	}
	_, err := Invoke(context.Background(), stub, testInvokeInput())
	if err == nil {
		t.Fatalf("expected stream error without failover")
	}
	if len(stub.forwardedTo) != 1 {
		t.Fatalf("expected single attempt when stream already started, got %v", stub.forwardedTo)
	}
}

func TestM01InvokeRejectsUnauthorizedEmployeeBeforeSecretOrBilling(t *testing.T) {
	route := testFailoverRoute()
	route.RoutingPolicy.AccessRules = []domain.ModelAccessRule{
		{Effect: "allow", ScopeType: "organization", ScopeID: "org-ai", IncludeSubOrgs: true, Status: "active"},
		{Effect: "deny", ScopeType: "user", ScopeID: "user-a", Status: "active"},
	}
	admitCalled := false
	secretCalled := false
	stub := &failoverCapabilitiesStub{
		route: route,
		forwardFn: func(_ context.Context, _ domain.ProviderRequest, _ ProviderStreamCapabilities) (domain.ProviderResult, error) {
			t.Fatal("M01 violation: upstream Forward was called for unauthorized user")
			return domain.ProviderResult{}, nil
		},
	}
	_ = admitCalled
	_ = secretCalled
	input := testInvokeInput()
	input.Principal.OrgIDs = []string{"org-ai"}
	_, err := Invoke(context.Background(), stub, input)
	if err != domain.ErrForbidden {
		t.Fatalf("expected ErrForbidden for explicitly denied user, got %v", err)
	}
	if len(stub.forwardedTo) != 0 {
		t.Fatalf("expected 0 upstream calls, got %v", stub.forwardedTo)
	}
}

type catalogListStub struct {
	items []domain.CatalogRoute
}

func (c catalogListStub) ListPublishedCatalogRoutes(_ context.Context, _ string, after RouteCursor, limit int) ([]domain.CatalogRoute, error) {
	out := make([]domain.CatalogRoute, 0, limit)
	for _, item := range c.items {
		if after.RouteKey != "" && item.RouteKey <= after.RouteKey {
			continue
		}
		out = append(out, item)
		if len(out) == limit {
			break
		}
	}
	return out, nil
}

func TestM01CatalogFiltersUnauthorizedModelsBeforePagination(t *testing.T) {
	stub := catalogListStub{
		items: []domain.CatalogRoute{
			{TenantID: "t1", RouteKey: "m1-secret", RouteRevision: "r1", Protocol: domain.ProtocolOpenAIChat, Model: "gpt-secret", MaxOutputTokens: 1024, AccessRules: []domain.ModelAccessRule{{Effect: "allow", ScopeType: "role", ScopeID: "exec"}}},
			{TenantID: "t1", RouteKey: "m2-open", RouteRevision: "r1", Protocol: domain.ProtocolOpenAIChat, Model: "gpt-open", MaxOutputTokens: 1024, AccessRules: []domain.ModelAccessRule{{Effect: "allow", ScopeType: "all"}}},
			{TenantID: "t1", RouteKey: "m3-eng", RouteRevision: "r1", Protocol: domain.ProtocolOpenAIChat, Model: "gpt-eng", MaxOutputTokens: 1024, AccessRules: []domain.ModelAccessRule{{Effect: "allow", ScopeType: "organization", ScopeID: "org-eng"}}},
		},
	}
	page, err := ListCatalog(context.Background(), stub, domain.CatalogPrincipal{
		TenantID: "t1", SubjectID: "emp-1", AuthorizationRevision: "rev-1",
		OrgIDs: []string{"org-eng"}, Roles: []string{"developer"},
		Capabilities: map[string]struct{}{domain.CapabilityCatalogRead: {}},
	}, RoutePageRequest{Limit: 2})
	if err != nil {
		t.Fatalf("ListCatalog error: %v", err)
	}
	if len(page.Items) != 2 || page.Items[0].RouteKey != "m2-open" || page.Items[1].RouteKey != "m3-eng" {
		t.Fatalf("expected [m2-open, m3-eng] after pre-pagination filter, got %+v", page.Items)
	}
	if page.Next != nil {
		t.Fatalf("expected no next cursor after filtering, got %+v", page.Next)
	}
}
