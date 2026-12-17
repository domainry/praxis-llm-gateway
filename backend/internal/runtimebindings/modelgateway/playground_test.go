package modelgateway

import (
	"bytes"
	"context"
	"errors"
	"github.com/domainry/praxis-llm-gateway/internal/composition/databasehost"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	handlers "github.com/domainry/praxis-llm-gateway/internal/handlers/modelgateway"
	"slices"
	"strings"
	"testing"
	"time"
)

type playgroundFixture struct {
	*multiReplicaInvokeCaps
	resolver *SQLRouteResolver
}

func (f playgroundFixture) Resolve(ctx context.Context, p domain.RuntimePrincipal, key, revision string) (domain.RouteDecision, error) {
	return f.resolver.Resolve(ctx, p, key, revision)
}

func exercisePlaygroundSettlement(t *testing.T, host *databasehost.Host, resolver *SQLRouteResolver) {
	t.Helper()
	seedRouteFixture(t, host, validRouteFixture("tenant-playground"))
	ledger, err := NewSQLLedger(host.Database(), host.Profile(), host.Renderer())
	if err != nil {
		t.Fatal(err)
	}
	limiter, err := NewSQLInvocationLimiter(host.Database(), host.Profile(), host.Renderer(), host.Driver())
	if err != nil {
		t.Fatal(err)
	}
	calls := 0
	app := playgroundFixture{resolver: resolver, multiReplicaInvokeCaps: &multiReplicaInvokeCaps{ledger: ledger, limiter: limiter, now: time.Now, forward: func(ctx context.Context, in domain.ProviderRequest, sink handlers.ProviderStreamCapabilities) (domain.ProviderResult, error) {
		calls++
		if !bytes.Contains(in.Body, []byte(`"model":"gpt-5"`)) {
			t.Fatal("upstream model not bound")
		}
		return domain.ProviderResult{ReachedProvider: true, HTTPStatus: 200, InputTokens: 12, OutputTokens: 5, CacheReadTokens: 2, UsageSource: "provider_response", UsageTrusted: true, ProviderReference: "test-response", DurationMillis: 12}, nil
	}}}
	principal := validRoutePrincipal("tenant-playground")
	principal.Type = domain.PrincipalPlayground
	principal.Capabilities[domain.CapabilityRouteManage] = struct{}{}
	input := handlers.InvokeInput{Principal: principal, RequestID: "play-" + strings.Repeat("a", 64), WorkspaceID: "workspace-a", RouteKey: "primary", RouteRevision: "route-tenant-playground", Protocol: domain.ProtocolOpenAIResponses, Method: "POST", ProviderPath: "/v1/responses", Headers: map[string][]string{"Content-Type": {"application/json"}}, Body: []byte(`{"model":"primary","input":"hello","max_output_tokens":32}`), PlaygroundPrompt: "hello"}
	if _, err := handlers.Invoke(t.Context(), app, input); !errors.Is(err, domain.ErrForbidden) {
		t.Fatal("missing rules should deny", err)
	}
	route := domain.RouteDefinition{TenantID: principal.TenantID, RouteKey: input.RouteKey, RouteRevision: input.RouteRevision, RoutingPolicy: domain.RoutingPolicy{Strategy: "primary", AccessRules: []domain.ModelAccessRule{{Effect: "allow", ScopeType: "user", ScopeID: principal.UserID, Status: "active"}}}}
	if err := upsertRoutePolicy(t.Context(), host.Database(), host.Renderer(), route, time.Now()); err != nil {
		t.Fatal(err)
	}
	other := input
	other.Principal.UserID = "other"
	other.RequestID = "play-other"
	if _, err := handlers.Invoke(t.Context(), app, other); !errors.Is(err, domain.ErrForbidden) {
		t.Fatal("unauthorized member", err)
	}
	if _, err := handlers.Invoke(t.Context(), app, input); err != nil {
		t.Fatal(err)
	}
	if _, err := handlers.Invoke(t.Context(), app, input); !errors.Is(err, domain.ErrInvocationCompleted) {
		t.Fatal(err)
	}
	envelopes, err := ledger.ClaimSettlements(t.Context(), "worker-a", time.Now().Add(time.Second), time.Minute, 100)
	// The distributed limiter contract can leave unrelated settlements in this schema.
	envelopes = slices.DeleteFunc(envelopes, func(e domain.SettlementEnvelope) bool {
		return e.Attempt.RequestID != input.RequestID
	})
	if err != nil || len(envelopes) != 1 || calls != 1 {
		t.Fatal(err, len(envelopes), calls)
	}
	e := envelopes[0]
	if e.Attempt.RequestID != input.RequestID || e.Attempt.PricingRevision != "pricing-tenant-playground" || e.Attempt.UserID != "user-a" || e.Completion.InputTokens != 12 || e.Completion.OutputTokens != 5 || e.Completion.CacheReadTokens != 2 || !e.Completion.UsageTrusted {
		t.Fatal("wrong usage settlement")
	}
}
