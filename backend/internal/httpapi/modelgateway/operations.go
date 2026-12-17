package modelgateway

import (
	"context"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

const maximumConfigurationPageSize = 200

type TimeSource interface {
	Now() time.Time
}

type ConnectionRevisionCursor struct {
	ConnectionKey      string
	ConnectionRevision string
}

type PricingRevisionCursor struct {
	PricingRevision string
}

type RouteCursor struct {
	RouteKey string
}

type ConnectionRevisionPageRequest struct {
	After *ConnectionRevisionCursor
	Limit int
}

type PricingRevisionPageRequest struct {
	After *PricingRevisionCursor
	Limit int
}

type RoutePageRequest struct {
	After *RouteCursor
	Limit int
}

type ConnectionRevisionPage struct {
	Items []domain.ProviderConnectionRevision
	Next  *ConnectionRevisionCursor
}

type PricingRevisionPage struct {
	Items []domain.PricingRevisionRecord
	Next  *PricingRevisionCursor
}

type RoutePage struct {
	Items []domain.RouteDefinition
	Next  *RouteCursor
}

type CatalogPage struct {
	Items []domain.CatalogRoute
	Next  *RouteCursor
}

type PublishConnectionCommand struct {
	MutationID         string
	ConnectionKey      string
	ConnectionRevision string
	Provider           string
	Upstream           string
	CredentialSecretID string
	CredentialGrantID  string
	CredentialPurpose  string
	AuthScheme         string
	AuthHeaderName     string
}

type PublishPricingCommand struct {
	MutationID string
	Pricing    domain.PricingSnapshot
}

type RetirePricingCommand struct {
	MutationID       string
	PricingRevision  string
	ExpectedRevision int64
}

type PublishRouteCommand struct {
	Grants                      []domain.RouteGrant
	MutationID                  string
	RouteKey                    string
	RouteRevision               string
	ExpectedRevision            int64
	ConnectionKey               string
	ConnectionRevision          string
	PricingRevision             string
	Protocol                    domain.Protocol
	UpstreamModel               string
	MaxRequestBytes             int64
	MaxOutputTokens             int64
	MaxRequestsPerMinute        int64
	MaxConcurrentInvocations    int64
	MaxInvocationDurationMillis int64
	RoutingPolicy               domain.RoutingPolicy
}

type RevokeConnectionCommand struct {
	MutationID         string
	ConnectionKey      string
	ConnectionRevision string
	ExpectedRevision   int64
}

type DisableRouteCommand struct {
	MutationID            string
	RouteKey              string
	DisabledRouteRevision string
	ExpectedRevision      int64
}

type ManagementOperations interface {
	ListCatalog(context.Context, domain.CatalogPrincipal, RoutePageRequest) (CatalogPage, error)
	ListConnectionRevisions(context.Context, domain.ManagementPrincipal, ConnectionRevisionPageRequest) (ConnectionRevisionPage, error)
	ListPricingRevisions(context.Context, domain.ManagementPrincipal, PricingRevisionPageRequest) (PricingRevisionPage, error)
	ListRoutes(context.Context, domain.ManagementPrincipal, RoutePageRequest) (RoutePage, error)
	PublishConnection(context.Context, domain.ManagementPrincipal, PublishConnectionCommand) (domain.ProviderConnectionRevision, bool, error)
	RevokeConnection(context.Context, domain.ManagementPrincipal, RevokeConnectionCommand) (int64, bool, error)
	PublishPricing(context.Context, domain.ManagementPrincipal, PublishPricingCommand) (domain.PricingRevisionRecord, bool, error)
	RetirePricing(context.Context, domain.ManagementPrincipal, RetirePricingCommand) (int64, bool, error)
	PublishRoute(context.Context, domain.ManagementPrincipal, PublishRouteCommand) (domain.RouteDefinition, bool, error)
	DisableRoute(context.Context, domain.ManagementPrincipal, DisableRouteCommand) (int64, bool, error)
	ProbeRoute(context.Context, domain.ManagementPrincipal, string) (domain.RouteProbeResult, error)
}
