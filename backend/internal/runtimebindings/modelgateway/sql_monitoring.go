package modelgateway

import (
	"context"
	"database/sql"
	"errors"
	"strings"
	"time"

	"github.com/domainry/domainry-orm/query"
	monitoringdomain "github.com/domainry/praxis-llm-gateway/internal/domain/gatewaymonitoring"
)

type SQLMonitoringSource struct {
	database *sql.DB
	renderer query.Renderer
}

func NewSQLMonitoringSource(database *sql.DB, renderer query.Renderer) (*SQLMonitoringSource, error) {
	if database == nil || renderer == nil {
		return nil, errors.New("Gateway monitoring SQL dependencies are required")
	}
	return &SQLMonitoringSource{database: database, renderer: renderer}, nil
}

func (source *SQLMonitoringSource) ReadGatewayMonitoring(ctx context.Context, tenantID string, observedAt time.Time) (monitoringdomain.Snapshot, error) {
	tenantID = strings.TrimSpace(tenantID)
	observedAt = observedAt.UTC()
	if source == nil || source.database == nil || source.renderer == nil || ctx == nil || tenantID == "" || observedAt.IsZero() {
		return monitoringdomain.Snapshot{}, errors.New("Gateway monitoring request is invalid")
	}
	return source.readGatewayMonitoring(ctx, tenantID, observedAt)
}

func (source *SQLMonitoringSource) ReadGatewayInstallationMonitoring(ctx context.Context, observedAt time.Time) (monitoringdomain.Snapshot, error) {
	observedAt = observedAt.UTC()
	if source == nil || source.database == nil || source.renderer == nil || ctx == nil || observedAt.IsZero() {
		return monitoringdomain.Snapshot{}, errors.New("Gateway monitoring request is invalid")
	}
	return source.readGatewayMonitoring(ctx, "", observedAt)
}

func (source *SQLMonitoringSource) readGatewayMonitoring(ctx context.Context, tenantID string, observedAt time.Time) (monitoringdomain.Snapshot, error) {
	snapshot := monitoringdomain.Snapshot{ObservedAt: observedAt}
	var err error
	if snapshot.ActiveRoutes, snapshot.RouteConcurrency.Limit, snapshot.RouteRate.Limit, err = source.routeLimits(ctx, tenantID); err != nil {
		return monitoringdomain.Snapshot{}, err
	}
	if snapshot.RouteConcurrency.Current, err = source.activePermits(ctx, tenantID, observedAt); err != nil {
		return monitoringdomain.Snapshot{}, err
	}
	if snapshot.RouteRate.Current, err = source.currentRate(ctx, tenantID, observedAt); err != nil {
		return monitoringdomain.Snapshot{}, err
	}
	if snapshot.DispatchSettlementsCapabilities, err = source.settlementQueue(ctx, tenantID, observedAt); err != nil {
		return monitoringdomain.Snapshot{}, err
	}
	if snapshot.ProviderAttempts, snapshot.ModelCalls, err = source.invocationOutcomes(ctx, tenantID, observedAt); err != nil {
		return monitoringdomain.Snapshot{}, err
	}
	snapshot.Settlements = monitoringdomain.OutcomeFacts{
		Total: snapshot.DispatchSettlementsCapabilities.Completions, Good: snapshot.DispatchSettlementsCapabilities.Succeeded, Bad: snapshot.DispatchSettlementsCapabilities.Failed,
	}
	if !snapshot.Validate() {
		return monitoringdomain.Snapshot{}, errors.New("Gateway monitoring snapshot is invalid")
	}
	return snapshot, nil
}

func (source *SQLMonitoringSource) routeLimits(ctx context.Context, tenantID string) (int64, int64, int64, error) {
	builder := query.NewSelectBuilder(source.renderer, modelRouteTable).
		Projections(
			query.ProjectAs(query.CountAll(), "route_count"),
			query.ProjectAs(query.Coalesce(query.Sum(query.Column("max_concurrent_invocations")), query.Value(0)), "concurrency_limit"),
			query.ProjectAs(query.Coalesce(query.Sum(query.Column("max_requests_per_minute")), query.Value(0)), "rate_limit"),
		).
		Where(monitoringScope(tenantID, query.Equal("status", "active")))
	statement, arguments, err := builder.Build()
	if err != nil {
		return 0, 0, 0, err
	}
	var routes, concurrency, rate int64
	if err := source.database.QueryRowContext(ctx, statement, arguments...).Scan(&routes, &concurrency, &rate); err != nil {
		return 0, 0, 0, err
	}
	return routes, concurrency, rate, nil
}

func (source *SQLMonitoringSource) activePermits(ctx context.Context, tenantID string, observedAt time.Time) (int64, error) {
	return source.count(ctx, invocationPermitTable, monitoringScope(tenantID, query.GreaterThan("expires_at_ms", observedAt.UnixMilli())))
}

func (source *SQLMonitoringSource) currentRate(ctx context.Context, tenantID string, observedAt time.Time) (int64, error) {
	builder := query.NewSelectBuilder(source.renderer, invocationLimitBucketTable).
		Projections(query.ProjectAs(query.Coalesce(query.Sum(query.Column("request_count")), query.Value(0)), "request_count")).
		Where(monitoringScope(tenantID, query.Equal("window_started_at_ms", observedAt.Truncate(time.Minute).UnixMilli())))
	statement, arguments, err := builder.Build()
	if err != nil {
		return 0, err
	}
	var current int64
	if err := source.database.QueryRowContext(ctx, statement, arguments...).Scan(&current); err != nil {
		return 0, err
	}
	return current, nil
}

func (source *SQLMonitoringSource) settlementQueue(ctx context.Context, tenantID string, observedAt time.Time) (monitoringdomain.QueueFacts, error) {
	activeStates := []any{outboxStateAwaiting, outboxStatePending, outboxStateDelivering, outboxStateRetry}
	current := query.NewSelectBuilder(source.renderer, settlementOutboxTable).
		Projections(
			query.ProjectAs(query.CountAll(), "depth"),
			query.ProjectAs(query.Coalesce(query.Min(query.Column("created_at_ms")), query.Value(0)), "oldest_at_ms"),
		).
		Where(monitoringScope(tenantID, query.In("state", activeStates...), query.LessThanOrEqual("created_at_ms", observedAt.UnixMilli())))
	statement, arguments, err := current.Build()
	if err != nil {
		return monitoringdomain.QueueFacts{}, err
	}
	var facts monitoringdomain.QueueFacts
	var oldestAt int64
	if err := source.database.QueryRowContext(ctx, statement, arguments...).Scan(&facts.Depth, &oldestAt); err != nil {
		return monitoringdomain.QueueFacts{}, err
	}
	if oldestAt > 0 {
		facts.OldestAt = time.UnixMilli(oldestAt).UTC()
	}
	cutoff := observedAt.Add(-monitoringdomain.ObservationWindow).UnixMilli()
	window := query.NewSelectBuilder(source.renderer, settlementOutboxTable).
		Projections(
			query.ProjectAs(query.Coalesce(query.Sum(query.CaseWhen(query.And(query.GreaterThanOrEqual("created_at_ms", cutoff), query.LessThanOrEqual("created_at_ms", observedAt.UnixMilli())), 1).Else(0)), query.Value(0)), "arrivals"),
			query.ProjectAs(query.Coalesce(query.Sum(query.CaseWhen(query.And(query.Equal("state", outboxStateSettled), query.GreaterThanOrEqual("updated_at_ms", cutoff), query.LessThanOrEqual("updated_at_ms", observedAt.UnixMilli())), 1).Else(0)), query.Value(0)), "settled"),
			query.ProjectAs(query.Coalesce(query.Sum(query.CaseWhen(query.And(query.Equal("state", outboxStateFailed), query.GreaterThanOrEqual("updated_at_ms", cutoff), query.LessThanOrEqual("updated_at_ms", observedAt.UnixMilli())), 1).Else(0)), query.Value(0)), "failed"),
		)
	if tenantID != "" {
		window.Where(query.Equal("tenant_id", tenantID))
	}
	statement, arguments, err = window.Build()
	if err != nil {
		return monitoringdomain.QueueFacts{}, err
	}
	if err := source.database.QueryRowContext(ctx, statement, arguments...).Scan(&facts.Arrivals, &facts.Succeeded, &facts.Failed); err != nil {
		return monitoringdomain.QueueFacts{}, err
	}
	facts.Completions = facts.Succeeded + facts.Failed
	return facts, nil
}

func (source *SQLMonitoringSource) invocationOutcomes(ctx context.Context, tenantID string, observedAt time.Time) (monitoringdomain.OutcomeFacts, monitoringdomain.OutcomeFacts, error) {
	cutoff := observedAt.Add(-monitoringdomain.ObservationWindow).UnixMilli()
	providerReached := query.Equal("reached_provider", true)
	providerGood := query.And(providerReached, query.GreaterThanOrEqual("http_status", 200), query.LessThan("http_status", 300))
	builder := query.NewSelectBuilder(source.renderer, invocationCompletionTable).
		Projections(
			query.ProjectAs(query.Coalesce(query.Sum(query.CaseWhen(providerReached, 1).Else(0)), query.Value(0)), "provider_total"),
			query.ProjectAs(query.Coalesce(query.Sum(query.CaseWhen(providerGood, 1).Else(0)), query.Value(0)), "provider_good"),
			query.ProjectAs(query.CountAll(), "model_total"),
			query.ProjectAs(query.Coalesce(query.Sum(query.CaseWhen(query.Equal("outcome", "success"), 1).Else(0)), query.Value(0)), "model_good"),
		).
		Where(monitoringScope(tenantID, query.GreaterThanOrEqual("occurred_at_ms", cutoff), query.LessThanOrEqual("occurred_at_ms", observedAt.UnixMilli())))
	statement, arguments, err := builder.Build()
	if err != nil {
		return monitoringdomain.OutcomeFacts{}, monitoringdomain.OutcomeFacts{}, err
	}
	var provider, model monitoringdomain.OutcomeFacts
	if err := source.database.QueryRowContext(ctx, statement, arguments...).Scan(&provider.Total, &provider.Good, &model.Total, &model.Good); err != nil {
		return monitoringdomain.OutcomeFacts{}, monitoringdomain.OutcomeFacts{}, err
	}
	provider.Bad = provider.Total - provider.Good
	model.Bad = model.Total - model.Good
	return provider, model, nil
}

func monitoringScope(tenantID string, predicates ...query.Predicate) query.Predicate {
	if tenantID != "" {
		predicates = append([]query.Predicate{query.Equal("tenant_id", tenantID)}, predicates...)
	}
	return query.And(predicates...)
}

func (source *SQLMonitoringSource) count(ctx context.Context, table string, predicate query.Predicate) (int64, error) {
	builder := query.NewSelectBuilder(source.renderer, table).
		Projections(query.ProjectAs(query.CountAll(), "row_count")).Where(predicate)
	statement, arguments, err := builder.Build()
	if err != nil {
		return 0, err
	}
	var count int64
	if err := source.database.QueryRowContext(ctx, statement, arguments...).Scan(&count); err != nil {
		return 0, err
	}
	return count, nil
}
