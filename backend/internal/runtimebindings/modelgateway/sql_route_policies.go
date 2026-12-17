package modelgateway

import (
	"context"
	"database/sql"
	"errors"
	"time"

	"github.com/domainry/domainry-orm/query"
	"github.com/domainry/domainry-orm/sqlhost"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	"github.com/domainry/praxis-llm-gateway/internal/runtimebindings/modelgateway/netpolicy"
)

func verifyPolicyDependenciesAvailable(
	ctx context.Context,
	database sqlhost.DBTX,
	renderer query.Renderer,
	route domain.RouteDefinition,
) error {
	if route.RoutingPolicy.IsEmpty() {
		return nil
	}
	checkPair := func(connectionKey, connectionRevision, pricingRevision string) error {
		statement, arguments, err := query.NewSelectBuilder(renderer, modelProviderConnectionTable).
			Alias("c").
			Projections(
				qualifiedProjection("c", "connection_key"),
				qualifiedProjection("p", "pricing_revision"),
			).
			Join(query.InnerJoin(modelPricingRevisionTable, "p", query.EqualExpressions(
				query.QualifiedColumn("p", "tenant_id"), query.QualifiedColumn("c", "tenant_id"),
			))).
			Where(query.And(
				query.EqualValue(query.QualifiedColumn("c", "tenant_id"), route.TenantID),
				query.EqualValue(query.QualifiedColumn("c", "connection_key"), connectionKey),
				query.EqualValue(query.QualifiedColumn("c", "connection_revision"), connectionRevision),
				query.EqualValue(query.QualifiedColumn("c", "status"), providerConnectionActive),
				query.EqualValue(query.QualifiedColumn("p", "tenant_id"), route.TenantID),
				query.EqualValue(query.QualifiedColumn("p", "pricing_revision"), pricingRevision),
				query.EqualValue(query.QualifiedColumn("p", "status"), pricingRevisionPublished),
			)).
			Build()
		if err != nil {
			return domain.ErrConfigurationUnavailable
		}
		var gotConn, gotPricing string
		err = database.QueryRowContext(ctx, statement, arguments...).Scan(&gotConn, &gotPricing)
		if errors.Is(err, sql.ErrNoRows) {
			return domain.ErrConfigurationConflict
		}
		if err != nil {
			return domain.ErrConfigurationUnavailable
		}
		if gotConn != connectionKey || gotPricing != pricingRevision {
			return domain.ErrConfigurationConflict
		}
		return nil
	}
	for _, target := range route.RoutingPolicy.Targets {
		if err := checkPair(target.ConnectionKey, target.ConnectionRevision, target.PricingRevision); err != nil {
			return err
		}
	}
	for _, fb := range route.RoutingPolicy.Fallbacks {
		if err := checkPair(fb.ConnectionKey, fb.ConnectionRevision, fb.PricingRevision); err != nil {
			return err
		}
	}
	for _, ov := range route.RoutingPolicy.Overrides {
		if err := checkPair(ov.ConnectionKey, ov.ConnectionRevision, ov.PricingRevision); err != nil {
			return err
		}
	}
	return nil
}

func upsertRoutePolicy(
	ctx context.Context,
	database sqlhost.DBTX,
	renderer query.Renderer,
	route domain.RouteDefinition,
	now time.Time,
) error {
	deleteStmt, deleteArgs, err := query.NewDeleteBuilder(renderer, modelRoutePolicyTable).
		Where(query.And(
			query.Equal("tenant_id", route.TenantID),
			query.Equal("route_key", route.RouteKey),
		)).
		Build()
	if err != nil {
		return domain.ErrConfigurationUnavailable
	}
	if _, err := database.ExecContext(ctx, deleteStmt, deleteArgs...); err != nil {
		return domain.ErrConfigurationUnavailable
	}
	if route.RoutingPolicy.IsEmpty() {
		return nil
	}
	policyJSON := route.RoutingPolicy.CanonicalJSON()
	if policyJSON == "" {
		return domain.ErrConfigurationInvalid
	}
	insertStmt, insertArgs, err := query.NewInsertBuilder(renderer, modelRoutePolicyTable).
		Columns("tenant_id", "route_key", "route_revision", "policy_json", "updated_at_ms").
		Values(route.TenantID, route.RouteKey, route.RouteRevision, policyJSON, now.UTC().UnixMilli()).
		Build()
	if err != nil {
		return domain.ErrConfigurationUnavailable
	}
	if _, err := database.ExecContext(ctx, insertStmt, insertArgs...); err != nil {
		return domain.ErrConfigurationUnavailable
	}
	return nil
}

func loadRoutePolicy(
	ctx context.Context,
	database sqlhost.DBTX,
	renderer query.Renderer,
	tenantID, routeKey, routeRevision string,
) (domain.RoutingPolicy, error) {
	statement, arguments, err := query.NewSelectBuilder(renderer, modelRoutePolicyTable).
		Columns("policy_json").
		Where(query.And(
			query.Equal("tenant_id", tenantID),
			query.Equal("route_key", routeKey),
			query.Equal("route_revision", routeRevision),
		)).
		Build()
	if err != nil {
		return domain.RoutingPolicy{}, domain.ErrConfigurationUnavailable
	}
	var raw string
	err = database.QueryRowContext(ctx, statement, arguments...).Scan(&raw)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.RoutingPolicy{}, nil
	}
	if err != nil {
		return domain.RoutingPolicy{}, domain.ErrConfigurationUnavailable
	}
	return domain.ParseRoutingPolicyJSON(raw)
}

func resolveBindingTarget(
	ctx context.Context,
	database *sql.DB,
	renderer query.Renderer,
	tenantID, routeKey, routeRevision, role, connectionKey, connectionRevision, pricingRevision string,
	protocol domain.Protocol,
	upstreamModel string,
	weight int,
	onStatuses []int,
	onTimeout bool,
) (domain.ResolvedRouteTarget, error) {
	statement, arguments, err := query.NewSelectBuilder(renderer, modelProviderConnectionTable).
		Alias("c").
		Projections(
			qualifiedProjection("c", "connection_key"),
			qualifiedProjection("c", "connection_revision"),
			qualifiedProjection("c", "provider"),
			qualifiedProjection("c", "upstream_origin"),
			qualifiedProjection("c", "credential_secret_id"),
			qualifiedProjection("g", "credential_grant_id"),
			qualifiedProjection("c", "credential_purpose"),
			qualifiedProjection("c", "auth_scheme"),
			qualifiedProjection("c", "auth_header_name"),
			qualifiedProjection("p", "pricing_revision"),
			qualifiedProjection("p", "currency"),
			qualifiedProjection("p", "input_provider_micros_per_million"),
			qualifiedProjection("p", "output_provider_micros_per_million"),
			qualifiedProjection("p", "cache_read_provider_micros_per_million"),
			qualifiedProjection("p", "cache_write_provider_micros_per_million"),
			qualifiedProjection("p", "input_credit_units_per_million"),
			qualifiedProjection("p", "output_credit_units_per_million"),
			qualifiedProjection("p", "cache_read_credit_units_per_million"),
			qualifiedProjection("p", "cache_write_credit_units_per_million"),
		).
		Join(query.InnerJoin(modelRouteGrantTable, "g", query.And(
			query.EqualExpressions(query.QualifiedColumn("g", "tenant_id"), query.QualifiedColumn("c", "tenant_id")),
			query.EqualExpressions(query.QualifiedColumn("g", "connection_key"), query.QualifiedColumn("c", "connection_key")),
			query.EqualExpressions(query.QualifiedColumn("g", "connection_revision"), query.QualifiedColumn("c", "connection_revision")),
			query.EqualValue(query.QualifiedColumn("g", "route_key"), routeKey),
			query.EqualValue(query.QualifiedColumn("g", "route_revision"), routeRevision),
		)), query.InnerJoin(modelPricingRevisionTable, "p", query.EqualExpressions(
			query.QualifiedColumn("p", "tenant_id"), query.QualifiedColumn("c", "tenant_id"),
		))).
		Where(query.And(
			query.EqualValue(query.QualifiedColumn("c", "tenant_id"), tenantID),
			query.EqualValue(query.QualifiedColumn("c", "connection_key"), connectionKey),
			query.EqualValue(query.QualifiedColumn("c", "connection_revision"), connectionRevision),
			query.EqualValue(query.QualifiedColumn("c", "status"), providerConnectionActive),
			query.EqualValue(query.QualifiedColumn("p", "tenant_id"), tenantID),
			query.EqualValue(query.QualifiedColumn("p", "pricing_revision"), pricingRevision),
			query.EqualValue(query.QualifiedColumn("p", "status"), pricingRevisionPublished),
		)).
		Build()
	if err != nil {
		return domain.ResolvedRouteTarget{}, domain.ErrRouteUnavailable
	}
	target := domain.ResolvedRouteTarget{
		Role:          role,
		Protocol:      protocol,
		UpstreamModel: upstreamModel,
		Weight:        weight,
		OnStatuses:    onStatuses,
		OnTimeout:     onTimeout,
	}
	err = database.QueryRowContext(ctx, statement, arguments...).Scan(
		&target.ConnectionKey,
		&target.ConnectionRevision,
		&target.Provider,
		&target.Upstream,
		&target.CredentialSecretID,
		&target.CredentialGrantID,
		&target.CredentialPurpose,
		&target.AuthScheme,
		&target.AuthHeaderName,
		&target.Pricing.PricingRevision,
		&target.Pricing.Currency,
		&target.Pricing.InputProviderMicrosPerMillion,
		&target.Pricing.OutputProviderMicrosPerMillion,
		&target.Pricing.CacheReadProviderMicrosPerMillion,
		&target.Pricing.CacheWriteProviderMicrosPerMillion,
		&target.Pricing.InputCreditUnitsPerMillion,
		&target.Pricing.OutputCreditUnitsPerMillion,
		&target.Pricing.CacheReadCreditUnitsPerMillion,
		&target.Pricing.CacheWriteCreditUnitsPerMillion,
	)
	if err != nil {
		return domain.ResolvedRouteTarget{}, domain.ErrRouteUnavailable
	}
	if _, err := netpolicy.ParseHTTPSOrigin(target.Upstream); err != nil {
		return domain.ResolvedRouteTarget{}, domain.ErrRouteUnavailable
	}
	return target, nil
}

func attachResolvedPolicy(
	ctx context.Context,
	database *sql.DB,
	renderer query.Renderer,
	route *domain.RouteDecision,
) error {
	policy, err := loadRoutePolicy(ctx, database, renderer, route.TenantID, route.RouteKey, route.RouteRevision)
	if err != nil {
		return err
	}
	if policy.IsEmpty() {
		return nil
	}
	route.RoutingPolicy = policy
	for _, target := range policy.Targets {
		resolved, resolveErr := resolveBindingTarget(
			ctx, database, renderer, route.TenantID, route.RouteKey, route.RouteRevision, "weighted",
			target.ConnectionKey, target.ConnectionRevision, target.PricingRevision,
			target.Protocol, target.UpstreamModel, target.Weight, nil, true,
		)
		if resolveErr == nil {
			route.ResolvedTargets = append(route.ResolvedTargets, resolved)
		}
	}
	for _, fb := range policy.Fallbacks {
		resolved, resolveErr := resolveBindingTarget(
			ctx, database, renderer, route.TenantID, route.RouteKey, route.RouteRevision, "fallback",
			fb.ConnectionKey, fb.ConnectionRevision, fb.PricingRevision,
			fb.Protocol, fb.UpstreamModel, 0, fb.EffectiveStatuses(), fb.EffectiveOnTimeout(),
		)
		if resolveErr == nil {
			route.ResolvedFallbacks = append(route.ResolvedFallbacks, resolved)
		}
	}
	for _, ov := range policy.Overrides {
		resolved, resolveErr := resolveBindingTarget(
			ctx, database, renderer, route.TenantID, route.RouteKey, route.RouteRevision, "override",
			ov.ConnectionKey, ov.ConnectionRevision, ov.PricingRevision,
			ov.Protocol, ov.UpstreamModel, 100, nil, true,
		)
		if resolveErr == nil {
			route.ResolvedOverrides = append(route.ResolvedOverrides, domain.ResolvedRouteOverride{
				ScopeType: ov.ScopeType,
				ScopeID:   ov.ScopeID,
				Target:    resolved,
			})
		}
	}
	return nil
}

// LoadRouteForProbe returns the route definition and resolved primary + policy targets for connectivity probing.
func (reader *SQLConfigurationReader) LoadRouteForProbe(
	ctx context.Context,
	tenantID, routeKey string,
) (domain.RouteDecision, error) {
	if reader == nil || reader.database == nil || reader.renderer == nil || ctx == nil ||
		!domain.ValidConfigurationIdentifier(tenantID) || !domain.ValidConfigurationIdentifier(routeKey) {
		return domain.RouteDecision{}, domain.ErrConfigurationInvalid
	}
	statement, arguments, err := query.NewSelectBuilder(reader.renderer, modelRouteTable).
		Columns("route_revision", "connection_key", "connection_revision", "pricing_revision", "protocol", "upstream_model", "status").
		Where(query.And(
			query.Equal("tenant_id", tenantID),
			query.Equal("route_key", routeKey),
		)).
		Build()
	if err != nil {
		return domain.RouteDecision{}, domain.ErrConfigurationUnavailable
	}
	var routeRevision, connKey, connRev, pricingRev, proto, upstreamModel, status string
	err = reader.database.QueryRowContext(ctx, statement, arguments...).Scan(
		&routeRevision, &connKey, &connRev, &pricingRev, &proto, &upstreamModel, &status,
	)
	if errors.Is(err, sql.ErrNoRows) {
		return domain.RouteDecision{}, domain.ErrConfigurationConflict
	}
	if err != nil {
		return domain.RouteDecision{}, domain.ErrConfigurationUnavailable
	}
	primary, err := resolveBindingTarget(
		ctx, reader.database, reader.renderer, tenantID, routeKey, routeRevision, "primary",
		connKey, connRev, pricingRev, domain.Protocol(proto), upstreamModel, 100, nil, true,
	)
	if err != nil {
		return domain.RouteDecision{}, domain.ErrConfigurationConflict
	}
	decision := domain.RouteDecision{
		TenantID:           tenantID,
		RouteKey:           routeKey,
		RouteRevision:      routeRevision,
		ConnectionKey:      primary.ConnectionKey,
		ConnectionRevision: primary.ConnectionRevision,
		Provider:           primary.Provider,
		Pricing:            primary.Pricing,
		Protocol:           primary.Protocol,
		Upstream:           primary.Upstream,
		UpstreamModel:      primary.UpstreamModel,
		CredentialSecretID: primary.CredentialSecretID,
		CredentialGrantID:  primary.CredentialGrantID,
		CredentialPurpose:  primary.CredentialPurpose,
		AuthScheme:         primary.AuthScheme,
		AuthHeaderName:     primary.AuthHeaderName,
		Status:             status,
	}
	if err := attachResolvedPolicy(ctx, reader.database, reader.renderer, &decision); err != nil {
		return domain.RouteDecision{}, domain.ErrConfigurationUnavailable
	}
	return decision, nil
}
