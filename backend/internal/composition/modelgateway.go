package composition

import (
	"context"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	handlers "github.com/domainry/praxis-llm-gateway/internal/handlers/modelgateway"
	modelgatewayhttp "github.com/domainry/praxis-llm-gateway/internal/httpapi/modelgateway"
)

type configurationWriter interface {
	PublishConnectionRevision(context.Context, domain.ProviderConnectionRevision, domain.ConfigurationMutation, time.Time) (bool, error)
	RevokeConnectionRevision(context.Context, string, string, string, int64, domain.ConfigurationMutation, time.Time) (bool, error)
	PublishPricingRevision(context.Context, domain.PricingRevisionRecord, domain.ConfigurationMutation, time.Time) (bool, error)
	RetirePricingRevision(context.Context, string, string, int64, domain.ConfigurationMutation, time.Time) (bool, error)
	PublishRoute(context.Context, domain.RouteDefinition, int64, domain.ConfigurationMutation, time.Time) (bool, error)
	DisableRoute(context.Context, string, string, string, int64, domain.ConfigurationMutation, time.Time) (bool, error)
}

type configurationReader interface {
	handlers.ListCatalogCapabilities
	handlers.ListConnectionRevisionsCapabilities
	handlers.ListPricingRevisionsCapabilities
	handlers.ListRoutesCapabilities
	LoadRouteForProbe(context.Context, string, string) (domain.RouteDecision, error)
}

type upstreamProber interface {
	ProbeUpstream(context.Context, string) (bool, int, int64, string)
}

type systemClock struct{}

func (systemClock) Now() time.Time { return time.Now().UTC() }

type managementOperations struct {
	history *handlers.RouteHistory
	writer  configurationWriter
	reader  configurationReader
	prober  upstreamProber
	clock   timeSource
}

func (operations managementOperations) ListCatalog(
	ctx context.Context,
	principal domain.CatalogPrincipal,
	request modelgatewayhttp.RoutePageRequest,
) (modelgatewayhttp.CatalogPage, error) {
	page, err := handlers.ListCatalog(ctx, operations.reader, principal, handlerRoutePageRequest(request))
	return modelgatewayhttp.CatalogPage{Items: page.Items, Next: httpRouteCursor(page.Next)}, err
}

func (operations managementOperations) ListConnectionRevisions(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	request modelgatewayhttp.ConnectionRevisionPageRequest,
) (modelgatewayhttp.ConnectionRevisionPage, error) {
	handlerRequest := handlers.ConnectionRevisionPageRequest{Limit: request.Limit}
	if request.After != nil {
		handlerRequest.After = &handlers.ConnectionRevisionCursor{
			ConnectionKey: request.After.ConnectionKey, ConnectionRevision: request.After.ConnectionRevision,
		}
	}
	page, err := handlers.ListConnectionRevisions(ctx, operations.reader, principal, handlerRequest)
	result := modelgatewayhttp.ConnectionRevisionPage{Items: page.Items}
	if page.Next != nil {
		result.Next = &modelgatewayhttp.ConnectionRevisionCursor{
			ConnectionKey: page.Next.ConnectionKey, ConnectionRevision: page.Next.ConnectionRevision,
		}
	}
	return result, err
}

func (operations managementOperations) ListPricingRevisions(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	request modelgatewayhttp.PricingRevisionPageRequest,
) (modelgatewayhttp.PricingRevisionPage, error) {
	handlerRequest := handlers.PricingRevisionPageRequest{Limit: request.Limit}
	if request.After != nil {
		handlerRequest.After = &handlers.PricingRevisionCursor{PricingRevision: request.After.PricingRevision}
	}
	page, err := handlers.ListPricingRevisions(ctx, operations.reader, principal, handlerRequest)
	result := modelgatewayhttp.PricingRevisionPage{Items: page.Items}
	if page.Next != nil {
		result.Next = &modelgatewayhttp.PricingRevisionCursor{PricingRevision: page.Next.PricingRevision}
	}
	return result, err
}

func (operations managementOperations) ListRoutes(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	request modelgatewayhttp.RoutePageRequest,
) (modelgatewayhttp.RoutePage, error) {
	page, err := handlers.ListRoutes(ctx, operations.reader, principal, handlerRoutePageRequest(request))
	return modelgatewayhttp.RoutePage{Items: page.Items, Next: httpRouteCursor(page.Next)}, err
}

func (operations managementOperations) PublishConnection(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command modelgatewayhttp.PublishConnectionCommand,
) (domain.ProviderConnectionRevision, bool, error) {
	return handlers.PublishConnection(ctx, operations, principal, handlers.PublishConnectionCommand{
		MutationID: command.MutationID, ConnectionKey: command.ConnectionKey, ConnectionRevision: command.ConnectionRevision,
		Provider: command.Provider, Upstream: command.Upstream, CredentialSecretID: command.CredentialSecretID,
		CredentialGrantID: command.CredentialGrantID, CredentialPurpose: command.CredentialPurpose,
		AuthScheme: command.AuthScheme, AuthHeaderName: command.AuthHeaderName,
	})
}

func (operations managementOperations) RevokeConnection(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command modelgatewayhttp.RevokeConnectionCommand,
) (int64, bool, error) {
	return handlers.RevokeConnection(ctx, operations, principal, handlers.RevokeConnectionCommand{
		MutationID: command.MutationID, ConnectionKey: command.ConnectionKey,
		ConnectionRevision: command.ConnectionRevision, ExpectedRevision: command.ExpectedRevision,
	})
}

func (operations managementOperations) PublishPricing(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command modelgatewayhttp.PublishPricingCommand,
) (domain.PricingRevisionRecord, bool, error) {
	return handlers.PublishPricing(ctx, operations, principal, handlers.PublishPricingCommand{
		MutationID: command.MutationID, Pricing: command.Pricing,
	})
}

func (operations managementOperations) RetirePricing(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command modelgatewayhttp.RetirePricingCommand,
) (int64, bool, error) {
	return handlers.RetirePricing(ctx, operations, principal, handlers.RetirePricingCommand{
		MutationID: command.MutationID, PricingRevision: command.PricingRevision, ExpectedRevision: command.ExpectedRevision,
	})
}

func (operations managementOperations) PublishRoute(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command modelgatewayhttp.PublishRouteCommand,
) (domain.RouteDefinition, bool, error) {
	return handlers.PublishRoute(ctx, publishRouteCapabilitiesAdapter{writer: operations.writer, clock: operations.clock}, principal, handlers.PublishRouteCommand{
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

func (operations managementOperations) DisableRoute(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	command modelgatewayhttp.DisableRouteCommand,
) (int64, bool, error) {
	return handlers.DisableRoute(ctx, disableRouteCapabilitiesAdapter{writer: operations.writer, clock: operations.clock}, principal, handlers.DisableRouteCommand{
		MutationID: command.MutationID, RouteKey: command.RouteKey,
		DisabledRouteRevision: command.DisabledRouteRevision, ExpectedRevision: command.ExpectedRevision,
	})
}

func (operations managementOperations) ProbeRoute(
	ctx context.Context,
	principal domain.ManagementPrincipal,
	routeKey string,
) (domain.RouteProbeResult, error) {
	return handlers.ProbeRoute(ctx, probeRouteCapabilitiesAdapter{history: operations.history, reader: operations.reader, prober: operations.prober, clock: operations.clock}, principal, routeKey)
}

func (operations managementOperations) PublishConnectionRevision(
	ctx context.Context,
	connection domain.ProviderConnectionRevision,
	mutation domain.ConfigurationMutation,
	occurredAt time.Time,
) (bool, error) {
	return operations.writer.PublishConnectionRevision(ctx, connection, mutation, occurredAt)
}

func (operations managementOperations) RevokeConnectionRevision(
	ctx context.Context,
	tenantID, connectionKey, connectionRevision string,
	expectedRevision int64,
	mutation domain.ConfigurationMutation,
	occurredAt time.Time,
) (bool, error) {
	return operations.writer.RevokeConnectionRevision(
		ctx, tenantID, connectionKey, connectionRevision, expectedRevision, mutation, occurredAt,
	)
}

func (operations managementOperations) PublishPricingRevision(
	ctx context.Context,
	pricing domain.PricingRevisionRecord,
	mutation domain.ConfigurationMutation,
	occurredAt time.Time,
) (bool, error) {
	return operations.writer.PublishPricingRevision(ctx, pricing, mutation, occurredAt)
}

func (operations managementOperations) RetirePricingRevision(
	ctx context.Context,
	tenantID, pricingRevision string,
	expectedRevision int64,
	mutation domain.ConfigurationMutation,
	occurredAt time.Time,
) (bool, error) {
	return operations.writer.RetirePricingRevision(ctx, tenantID, pricingRevision, expectedRevision, mutation, occurredAt)
}

type publishRouteCapabilitiesAdapter struct {
	writer configurationWriter
	clock  timeSource
}

func (adapter publishRouteCapabilitiesAdapter) PublishRoute(
	ctx context.Context,
	route domain.RouteDefinition,
	expectedRevision int64,
	mutation domain.ConfigurationMutation,
	occurredAt time.Time,
) (bool, error) {
	return adapter.writer.PublishRoute(ctx, route, expectedRevision, mutation, occurredAt)
}

func (adapter publishRouteCapabilitiesAdapter) Now() time.Time {
	return adapter.clock.Now()
}

type disableRouteCapabilitiesAdapter struct {
	writer configurationWriter
	clock  timeSource
}

func (adapter disableRouteCapabilitiesAdapter) DisableRoute(
	ctx context.Context,
	tenantID, routeKey, disabledRouteRevision string,
	expectedRevision int64,
	mutation domain.ConfigurationMutation,
	occurredAt time.Time,
) (bool, error) {
	return adapter.writer.DisableRoute(
		ctx, tenantID, routeKey, disabledRouteRevision, expectedRevision, mutation, occurredAt,
	)
}

func (adapter disableRouteCapabilitiesAdapter) Now() time.Time {
	return adapter.clock.Now()
}

type probeRouteCapabilitiesAdapter struct {
	history *handlers.RouteHistory
	reader  configurationReader
	prober  upstreamProber
	clock   timeSource
}

func (adapter probeRouteCapabilitiesAdapter) LoadRouteForProbe(ctx context.Context, tenantID, routeKey string) (domain.RouteDecision, error) {
	if adapter.reader == nil {
		return domain.RouteDecision{}, domain.ErrConfigurationUnavailable
	}
	return adapter.reader.LoadRouteForProbe(ctx, tenantID, routeKey)
}

func (adapter probeRouteCapabilitiesAdapter) ProbeUpstream(ctx context.Context, upstream string) (bool, int, int64, string) {
	if adapter.prober == nil {
		return false, 0, 0, "transport_unavailable"
	}
	return adapter.prober.ProbeUpstream(ctx, upstream)
}

func (adapter probeRouteCapabilitiesAdapter) Now() time.Time {
	return adapter.clock.Now()
}

func (operations managementOperations) Now() time.Time {
	return operations.clock.Now()
}

func handlerRoutePageRequest(request modelgatewayhttp.RoutePageRequest) handlers.RoutePageRequest {
	result := handlers.RoutePageRequest{Limit: request.Limit}
	if request.After != nil {
		result.After = &handlers.RouteCursor{RouteKey: request.After.RouteKey}
	}
	return result
}

func httpRouteCursor(cursor *handlers.RouteCursor) *modelgatewayhttp.RouteCursor {
	if cursor == nil {
		return nil
	}
	return &modelgatewayhttp.RouteCursor{RouteKey: cursor.RouteKey}
}

type invocationOperations struct {
	history    *handlers.RouteHistory
	workspaces workspaceAuthorizer
	routes     routeResolver
	meter      requestMeter
	contexts   contextAdmitter
	usage      usageAdmitter
	ledger     invocationLedger
	limiter    invocationLimiter
	secrets    secretBroker
	transport  providerTransport
	clock      timeSource
}

type workspaceAuthorizer interface {
	Authorize(context.Context, domain.RuntimePrincipal, string) error
}

type routeResolver interface {
	Resolve(context.Context, domain.RuntimePrincipal, string, string) (domain.RouteDecision, error)
}

type requestMeter interface {
	Inspect(domain.Protocol, string, []byte) (domain.RequestFacts, error)
	BindModel(domain.Protocol, string, []byte, string, string) ([]byte, error)
}

type contextAdmitter interface {
	AdmitContext(context.Context, domain.ContextAdmissionRequest) (domain.ContextAdmission, error)
}

type usageAdmitter interface {
	Admit(context.Context, domain.AdmissionRequest) (domain.UsageAdmission, error)
}

type invocationLedger interface {
	Begin(context.Context, domain.InvocationAttempt) error
	Complete(context.Context, domain.InvocationCompletion) error
	RecordInvocationSecurityEvent(context.Context, domain.InvocationSecurityEvent) error
}

type invocationLimiter interface {
	Acquire(context.Context, domain.InvocationLimitRequest) (domain.InvocationPermit, error)
	Release(context.Context, domain.InvocationPermit) error
}

type secretBroker interface {
	Use(context.Context, domain.SecretUseRequest) (*domain.SecretValue, error)
}

type providerTransport interface {
	Forward(context.Context, domain.ProviderRequest, handlers.ProviderStreamCapabilities) (domain.ProviderResult, error)
}

type timeSource interface {
	Now() time.Time
}

func (operations invocationOperations) Invoke(
	ctx context.Context,
	input modelgatewayhttp.InvokeInput,
) (domain.ProviderResult, error) {
	return handlers.Invoke(ctx, operations, handlers.InvokeInput{PlaygroundPrompt: input.PlaygroundPrompt,
		Principal: input.Principal, RequestID: input.RequestID, WorkspaceID: input.WorkspaceID,
		RouteKey: input.RouteKey, RouteRevision: input.RouteRevision, Protocol: input.Protocol,
		Method: input.Method, ProviderPath: input.ProviderPath, RawQuery: input.RawQuery,
		Headers: input.Headers, Body: input.Body, StreamSink: input.StreamSink,
	})
}

func (operations invocationOperations) Authorize(ctx context.Context, principal domain.RuntimePrincipal, workspaceID string) error {
	return operations.workspaces.Authorize(ctx, principal, workspaceID)
}

func (operations invocationOperations) Resolve(ctx context.Context, principal domain.RuntimePrincipal, routeKey, routeRevision string) (domain.RouteDecision, error) {
	return operations.routes.Resolve(ctx, principal, routeKey, routeRevision)
}

func (operations invocationOperations) Inspect(protocol domain.Protocol, path string, body []byte) (domain.RequestFacts, error) {
	return operations.meter.Inspect(protocol, path, body)
}

func (operations invocationOperations) BindModel(protocol domain.Protocol, path string, body []byte, routeKey, upstreamModel string) ([]byte, error) {
	return operations.meter.BindModel(protocol, path, body, routeKey, upstreamModel)
}

func (operations invocationOperations) AdmitContext(ctx context.Context, request domain.ContextAdmissionRequest) (domain.ContextAdmission, error) {
	return operations.contexts.AdmitContext(ctx, request)
}

func (operations invocationOperations) Admit(ctx context.Context, request domain.AdmissionRequest) (domain.UsageAdmission, error) {
	return operations.usage.Admit(ctx, request)
}

func (operations invocationOperations) Begin(ctx context.Context, attempt domain.InvocationAttempt) error {
	return operations.ledger.Begin(ctx, attempt)
}

func (operations invocationOperations) Complete(ctx context.Context, completion domain.InvocationCompletion) error {
	return operations.ledger.Complete(ctx, completion)
}

func (operations invocationOperations) RecordInvocationSecurityEvent(ctx context.Context, event domain.InvocationSecurityEvent) error {
	return operations.ledger.RecordInvocationSecurityEvent(ctx, event)
}

func (operations invocationOperations) Acquire(ctx context.Context, request domain.InvocationLimitRequest) (domain.InvocationPermit, error) {
	return operations.limiter.Acquire(ctx, request)
}

func (operations invocationOperations) Release(ctx context.Context, permit domain.InvocationPermit) error {
	return operations.limiter.Release(ctx, permit)
}

func (operations invocationOperations) Use(ctx context.Context, request domain.SecretUseRequest) (*domain.SecretValue, error) {
	return operations.secrets.Use(ctx, request)
}

func (operations invocationOperations) Forward(ctx context.Context, request domain.ProviderRequest, sink handlers.ProviderStreamCapabilities) (domain.ProviderResult, error) {
	return operations.transport.Forward(ctx, request, sink)
}

func (operations invocationOperations) Now() time.Time {
	return operations.clock.Now()
}
func (a invocationOperations) RoutingHistory() *handlers.RouteHistory          { return a.history }
func (a probeRouteCapabilitiesAdapter) RoutingHistory() *handlers.RouteHistory { return a.history }
