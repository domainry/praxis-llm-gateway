package modelgateway

import (
	"context"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	handlers "github.com/domainry/praxis-llm-gateway/internal/handlers/modelgateway"
)

type managementOperationsTestAdapter struct {
	store *managementStoreStub
	clock managementClock
}

func (adapter managementOperationsTestAdapter) ListCatalog(
	ctx context.Context,
	principal domain.CatalogPrincipal,
	request RoutePageRequest,
) (CatalogPage, error) {
	page, err := handlers.ListCatalog(ctx, adapter.store, principal, testHandlerRoutePageRequest(request))
	return CatalogPage{Items: page.Items, Next: testHTTPRouteCursor(page.Next)}, err
}

func (adapter managementOperationsTestAdapter) ListConnectionRevisions(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	request ConnectionRevisionPageRequest,
) (ConnectionRevisionPage, error) {
	handlerRequest := handlers.ConnectionRevisionPageRequest{Limit: request.Limit}
	if request.After != nil {
		handlerRequest.After = &handlers.ConnectionRevisionCursor{
			ConnectionKey: request.After.ConnectionKey, ConnectionRevision: request.After.ConnectionRevision,
		}
	}
	page, err := handlers.ListConnectionRevisions(ctx, adapter.store, principal, handlerRequest)
	result := ConnectionRevisionPage{Items: page.Items}
	if page.Next != nil {
		result.Next = &ConnectionRevisionCursor{
			ConnectionKey: page.Next.ConnectionKey, ConnectionRevision: page.Next.ConnectionRevision,
		}
	}
	return result, err
}

func (adapter managementOperationsTestAdapter) ListPricingRevisions(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	request PricingRevisionPageRequest,
) (PricingRevisionPage, error) {
	handlerRequest := handlers.PricingRevisionPageRequest{Limit: request.Limit}
	if request.After != nil {
		handlerRequest.After = &handlers.PricingRevisionCursor{PricingRevision: request.After.PricingRevision}
	}
	page, err := handlers.ListPricingRevisions(ctx, adapter.store, principal, handlerRequest)
	result := PricingRevisionPage{Items: page.Items}
	if page.Next != nil {
		result.Next = &PricingRevisionCursor{PricingRevision: page.Next.PricingRevision}
	}
	return result, err
}

func (adapter managementOperationsTestAdapter) ListRoutes(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	request RoutePageRequest,
) (RoutePage, error) {
	page, err := handlers.ListRoutes(ctx, adapter.store, principal, testHandlerRoutePageRequest(request))
	return RoutePage{Items: page.Items, Next: testHTTPRouteCursor(page.Next)}, err
}

func (adapter managementOperationsTestAdapter) PublishConnection(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command PublishConnectionCommand,
) (domain.ProviderConnectionRevision, bool, error) {
	return handlers.PublishConnection(ctx, adapter, principal, handlers.PublishConnectionCommand{
		MutationID: command.MutationID, ConnectionKey: command.ConnectionKey, ConnectionRevision: command.ConnectionRevision,
		Provider: command.Provider, Upstream: command.Upstream, CredentialSecretID: command.CredentialSecretID,
		CredentialGrantID: command.CredentialGrantID, CredentialPurpose: command.CredentialPurpose,
		AuthScheme: command.AuthScheme, AuthHeaderName: command.AuthHeaderName,
	})
}

func (adapter managementOperationsTestAdapter) RevokeConnection(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command RevokeConnectionCommand,
) (int64, bool, error) {
	return handlers.RevokeConnection(ctx, adapter, principal, handlers.RevokeConnectionCommand{
		MutationID: command.MutationID, ConnectionKey: command.ConnectionKey,
		ConnectionRevision: command.ConnectionRevision, ExpectedRevision: command.ExpectedRevision,
	})
}

func (adapter managementOperationsTestAdapter) PublishPricing(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command PublishPricingCommand,
) (domain.PricingRevisionRecord, bool, error) {
	return handlers.PublishPricing(ctx, adapter, principal, handlers.PublishPricingCommand{
		MutationID: command.MutationID, Pricing: command.Pricing,
	})
}

func (adapter managementOperationsTestAdapter) RetirePricing(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command RetirePricingCommand,
) (int64, bool, error) {
	return handlers.RetirePricing(ctx, adapter, principal, handlers.RetirePricingCommand{
		MutationID: command.MutationID, PricingRevision: command.PricingRevision, ExpectedRevision: command.ExpectedRevision,
	})
}

func (adapter managementOperationsTestAdapter) PublishRoute(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command PublishRouteCommand,
) (domain.RouteDefinition, bool, error) {
	return handlers.PublishRoute(ctx, managementPublishRouteTestAdapter(adapter), principal, handlers.PublishRouteCommand{
		MutationID: command.MutationID, RouteKey: command.RouteKey, RouteRevision: command.RouteRevision,
		ExpectedRevision: command.ExpectedRevision, ConnectionKey: command.ConnectionKey,
		ConnectionRevision: command.ConnectionRevision, PricingRevision: command.PricingRevision,
		Protocol: command.Protocol, UpstreamModel: command.UpstreamModel, MaxRequestBytes: command.MaxRequestBytes,
		MaxOutputTokens: command.MaxOutputTokens, MaxRequestsPerMinute: command.MaxRequestsPerMinute,
		MaxConcurrentInvocations:    command.MaxConcurrentInvocations,
		MaxInvocationDurationMillis: command.MaxInvocationDurationMillis,
		Grants:                      command.Grants, RoutingPolicy: command.RoutingPolicy,
	})
}

func (adapter managementOperationsTestAdapter) DisableRoute(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command DisableRouteCommand,
) (int64, bool, error) {
	return handlers.DisableRoute(ctx, managementDisableRouteTestAdapter(adapter), principal, handlers.DisableRouteCommand{
		MutationID: command.MutationID, RouteKey: command.RouteKey,
		DisabledRouteRevision: command.DisabledRouteRevision, ExpectedRevision: command.ExpectedRevision,
	})
}

func (adapter managementOperationsTestAdapter) ProbeRoute(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	routeKey string,
) (domain.RouteProbeResult, error) {
	return handlers.ProbeRoute(ctx, managementProbeRouteTestAdapter(adapter), principal, routeKey)
}

func (adapter managementOperationsTestAdapter) PublishConnectionRevision(ctx context.Context, connection domain.ProviderConnectionRevision, mutation domain.ConfigurationMutation, now time.Time) (bool, error) {
	return adapter.store.PublishConnectionRevision(ctx, connection, mutation, now)
}

func (adapter managementOperationsTestAdapter) RevokeConnectionRevision(ctx context.Context, tenantID, connectionKey, connectionRevision string, expectedRevision int64, mutation domain.ConfigurationMutation, now time.Time) (bool, error) {
	return adapter.store.RevokeConnectionRevision(ctx, tenantID, connectionKey, connectionRevision, expectedRevision, mutation, now)
}

func (adapter managementOperationsTestAdapter) PublishPricingRevision(ctx context.Context, pricing domain.PricingRevisionRecord, mutation domain.ConfigurationMutation, now time.Time) (bool, error) {
	return adapter.store.PublishPricingRevision(ctx, pricing, mutation, now)
}

func (adapter managementOperationsTestAdapter) RetirePricingRevision(ctx context.Context, tenantID, pricingRevision string, expectedRevision int64, mutation domain.ConfigurationMutation, now time.Time) (bool, error) {
	return adapter.store.RetirePricingRevision(ctx, tenantID, pricingRevision, expectedRevision, mutation, now)
}

func (adapter managementOperationsTestAdapter) Now() time.Time { return adapter.clock.Now() }

type managementPublishRouteTestAdapter managementOperationsTestAdapter

func (adapter managementPublishRouteTestAdapter) PublishRoute(ctx context.Context, route domain.RouteDefinition, expectedRevision int64, mutation domain.ConfigurationMutation, now time.Time) (bool, error) {
	return adapter.store.PublishRoute(ctx, route, expectedRevision, mutation, now)
}

func (adapter managementPublishRouteTestAdapter) Now() time.Time { return adapter.clock.Now() }

type managementDisableRouteTestAdapter managementOperationsTestAdapter

func (adapter managementDisableRouteTestAdapter) DisableRoute(ctx context.Context, tenantID, routeKey, disabledRouteRevision string, expectedRevision int64, mutation domain.ConfigurationMutation, now time.Time) (bool, error) {
	return adapter.store.DisableRoute(ctx, tenantID, routeKey, disabledRouteRevision, expectedRevision, mutation, now)
}

func (adapter managementDisableRouteTestAdapter) Now() time.Time { return adapter.clock.Now() }

type managementProbeRouteTestAdapter managementOperationsTestAdapter

func (adapter managementProbeRouteTestAdapter) LoadRouteForProbe(ctx context.Context, tenantID, routeKey string) (domain.RouteDecision, error) {
	return domain.RouteDecision{
		TenantID:           tenantID,
		RouteKey:           routeKey,
		RouteRevision:      "rev-1",
		ConnectionKey:      "conn-1",
		ConnectionRevision: "conn-rev-1",
		Provider:           "openai",
		Upstream:           "https://api.openai.com",
		UpstreamModel:      "gpt-5",
		Status:             "published",
	}, nil
}

func (adapter managementProbeRouteTestAdapter) ProbeUpstream(ctx context.Context, upstream string) (bool, int, int64, string) {
	return true, 200, 12, ""
}

func (adapter managementProbeRouteTestAdapter) Now() time.Time { return adapter.clock.Now() }

func testHandlerRoutePageRequest(request RoutePageRequest) handlers.RoutePageRequest {
	result := handlers.RoutePageRequest{Limit: request.Limit}
	if request.After != nil {
		result.After = &handlers.RouteCursor{RouteKey: request.After.RouteKey}
	}
	return result
}

func testHTTPRouteCursor(cursor *handlers.RouteCursor) *RouteCursor {
	if cursor == nil {
		return nil
	}
	return &RouteCursor{RouteKey: cursor.RouteKey}
}
