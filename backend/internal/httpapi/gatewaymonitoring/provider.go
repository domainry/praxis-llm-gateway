package gatewaymonitoring

import (
	"context"
	"errors"
	"strings"
	"time"

	"github.com/domainry/domainry-monitoring-sdk/contract"
	monitoringdomain "github.com/domainry/praxis-llm-gateway/internal/domain/gatewaymonitoring"
)

const (
	ownerKey      = "llm_gateway"
	windowSeconds = int64(monitoringdomain.ObservationWindow / time.Second)
)

var descriptor = contract.SealOwnerDescriptor(contract.OwnerDescriptor{
	Owner: ownerKey, Module: "praxis_llm_gateway", Service: "praxis_llm_gateway", Topology: "saas", FreshnessSeconds: 30,
	CapacityKeys: []string{
		"llm_gateway.global_concurrency", "llm_gateway.provider_concurrency", "llm_gateway.route_concurrency", "llm_gateway.route_rate",
	},
	QueueKeys: []string{"llm_gateway.settlement_outbox"},
	DependencyKeys: []string{
		"llm_gateway.provider", "llm_gateway.provider_circuit", "llm_gateway.secret", "llm_gateway.usage",
	},
	SLOKeys: []string{"llm_gateway.model_call", "llm_gateway.provider_attempt", "llm_gateway.settlement"},
})

type TenantSnapshotSource interface {
	ReadGatewayMonitoring(context.Context, string, time.Time) (monitoringdomain.Snapshot, error)
}

type InstallationSnapshotSource interface {
	ReadGatewayInstallationMonitoring(context.Context, time.Time) (monitoringdomain.Snapshot, error)
}

type DependencySnapshotSource interface {
	Snapshot(string, time.Time) monitoringdomain.DependencyOutcomes
	InstallationSnapshot(time.Time) monitoringdomain.DependencyOutcomes
}

type readFacts func(context.Context, time.Time) (monitoringdomain.Snapshot, error)
type readDependencies func(time.Time) monitoringdomain.DependencyOutcomes

type CircuitSnapshotSource interface {
	CircuitSummary(time.Time) (total, open, halfOpen int, ejections, recoveries int64)
}

type Provider struct {
	probes           DependencyProbes
	readFacts        readFacts
	readDependencies readDependencies
	circuits         CircuitSnapshotSource
	now              func() time.Time
}

func NewTenantProvider(source TenantSnapshotSource, recorder DependencySnapshotSource, tenantID string) (*Provider, error) {
	tenantID = strings.TrimSpace(tenantID)
	if source == nil || recorder == nil || tenantID == "" {
		return nil, errors.New("Gateway monitoring provider configuration is invalid")
	}
	return newProvider(
		func(ctx context.Context, observedAt time.Time) (monitoringdomain.Snapshot, error) {
			return source.ReadGatewayMonitoring(ctx, tenantID, observedAt)
		},
		func(observedAt time.Time) monitoringdomain.DependencyOutcomes {
			return recorder.Snapshot(tenantID, observedAt)
		},
	)
}

func NewInstallationProvider(source InstallationSnapshotSource, recorder DependencySnapshotSource) (*Provider, error) {
	if source == nil || recorder == nil {
		return nil, errors.New("Gateway monitoring provider configuration is invalid")
	}
	return newProvider(
		source.ReadGatewayInstallationMonitoring,
		recorder.InstallationSnapshot,
	)
}

func newProvider(facts readFacts, dependencies readDependencies) (*Provider, error) {
	if facts == nil || dependencies == nil {
		return nil, errors.New("Gateway monitoring provider configuration is invalid")
	}
	return &Provider{readFacts: facts, readDependencies: dependencies, now: func() time.Time { return time.Now().UTC() }}, nil
}

func (provider *Provider) SetCircuitSource(source CircuitSnapshotSource) {
	if provider != nil {
		provider.circuits = source
	}
}

func (*Provider) Descriptor() contract.OwnerDescriptor {
	return descriptor
}

func (provider *Provider) Observe(ctx context.Context) (contract.OwnerObservation, error) {
	if provider == nil || provider.readFacts == nil || provider.readDependencies == nil || provider.now == nil {
		return contract.OwnerObservation{}, errors.New("Gateway monitoring provider is unavailable")
	}
	now := provider.now().UTC()
	facts, err := provider.readFacts(ctx, now)
	if err != nil || !facts.Validate() {
		return contract.OwnerObservation{}, errors.New("Gateway monitoring snapshot is unavailable")
	}
	dependencies := provider.readDependencies(now)
	observation := contract.OwnerObservation{
		Descriptor: descriptor, ObservedAt: now,
		Capacities: []contract.CapacityObservation{
			notConfiguredCapacity("llm_gateway.global_concurrency", "global_concurrency"),
			notConfiguredCapacity("llm_gateway.provider_concurrency", "provider_concurrency"),
			routeCapacity("llm_gateway.route_concurrency", "invocations", facts.ActiveRoutes, facts.RouteConcurrency, now),
			routeCapacity("llm_gateway.route_rate", "requests_per_minute", facts.ActiveRoutes, facts.RouteRate, now),
		},
		Queues: []contract.QueueObservation{settlementQueue(facts.DispatchSettlementsCapabilities, now)},
		Dependencies: []contract.DependencyObservation{
			providerDependency(facts.ActiveRoutes, facts.ProviderAttempts, now),
			circuitDependency(provider.circuits, now),
			probeIfIdle(ctx, observedDependency("llm_gateway.secret", "secret_service", dependencies.Secret, now), provider.probes.Secret, now),
			probeIfIdle(ctx, observedDependency("llm_gateway.usage", "usage_service", dependencies.Usage, now), provider.probes.Usage, now),
		},
		SLOInputs: []contract.SLOInput{
			slo("llm_gateway.model_call", facts.ModelCalls, now),
			slo("llm_gateway.provider_attempt", facts.ProviderAttempts, now),
			slo("llm_gateway.settlement", facts.Settlements, now),
		},
		Controls: []contract.ControlDescriptor{},
	}
	observation.Status = ownerStatus(observation)
	observation = observation.Normalize()
	if err := observation.Validate(); err != nil {
		return contract.OwnerObservation{}, err
	}
	return observation, nil
}

func notConfiguredCapacity(key, kind string) contract.CapacityObservation {
	return contract.CapacityObservation{
		Key: key, Owner: ownerKey, ResourceKind: kind,
		Meta: contract.NotConfiguredMeta("gateway_configuration", "invocations"), State: contract.CapacityStateUnknown,
		ThresholdProfile: "not_configured",
	}
}

func routeCapacity(key, unit string, activeRoutes int64, facts monitoringdomain.CapacityFacts, observedAt time.Time) contract.CapacityObservation {
	if activeRoutes == 0 {
		return contract.CapacityObservation{
			Key: key, Owner: ownerKey, ResourceKind: "route_capacity",
			Meta: contract.NotConfiguredMeta("gateway_database", unit), State: contract.CapacityStateUnknown,
			ThresholdProfile: "active_route_limits",
		}
	}
	return contract.CapacityObservation{
		Key: key, Owner: ownerKey, ResourceKind: "route_capacity",
		Meta:    contract.AvailableMeta(observedAt, "gateway_database", unit, 0),
		Current: contract.Number(float64(facts.Current)), ConfiguredLimit: contract.Number(float64(facts.Limit)),
		State: contract.CapacityStateNormal, ThresholdProfile: "active_route_limits",
	}
}

func settlementQueue(facts monitoringdomain.QueueFacts, observedAt time.Time) contract.QueueObservation {
	arrivalRate := float64(facts.Arrivals) / float64(windowSeconds)
	completionRate := float64(facts.Completions) / float64(windowSeconds)
	oldestAge := 0.0
	if !facts.OldestAt.IsZero() {
		oldestAge = observedAt.Sub(facts.OldestAt).Seconds()
		if oldestAge < 0 {
			oldestAge = 0
		}
	}
	state := contract.QueueStateStable
	if facts.Depth > 0 && completionRate > arrivalRate {
		state = contract.QueueStateConverging
	} else if facts.Depth > 0 && completionRate == 0 && oldestAge > 60 {
		state = contract.QueueStateNotConverging
	} else if facts.Depth > 0 {
		state = contract.QueueStateGrowing
	}
	return contract.QueueObservation{
		Key: "llm_gateway.settlement_outbox", Owner: ownerKey,
		Meta:  contract.AvailableMeta(observedAt, "gateway_database", "settlements", windowSeconds),
		Depth: contract.Number(float64(facts.Depth)), OldestAgeSeconds: contract.Number(oldestAge),
		ArrivalRate: contract.Number(arrivalRate), CompletionRate: contract.Number(completionRate), State: state,
	}
}

func providerDependency(activeRoutes int64, facts monitoringdomain.OutcomeFacts, observedAt time.Time) contract.DependencyObservation {
	value := contract.DependencyObservation{Key: "llm_gateway.provider", Owner: ownerKey, Kind: "model_provider"}
	if activeRoutes == 0 {
		value.Meta = contract.NotConfiguredMeta("gateway_database", "availability")
		value.State = contract.DependencyNotConfigured
		return value
	}
	value.Required = true
	if facts.Total == 0 {
		value.Meta = contract.UnknownMeta("gateway_database", "availability", "provider_not_observed")
		value.State = contract.DependencyUnknown
		return value
	}
	value.Meta = contract.AvailableMeta(observedAt, "gateway_database", "availability", windowSeconds)
	value.ErrorRatio = contract.Number(float64(facts.Bad) / float64(facts.Total))
	value.State = dependencyState(facts)
	return value
}

func observedDependency(key, kind string, facts monitoringdomain.OutcomeFacts, observedAt time.Time) contract.DependencyObservation {
	value := contract.DependencyObservation{Key: key, Owner: ownerKey, Kind: kind, Required: true}
	if facts.Total == 0 {
		value.Meta = contract.UnknownMeta("gateway_dependency_outcomes", "availability", "dependency_not_observed")
		value.State = contract.DependencyUnknown
		return value
	}
	value.Meta = contract.AvailableMeta(observedAt, "gateway_dependency_outcomes", "availability", windowSeconds)
	value.ErrorRatio = contract.Number(float64(facts.Bad) / float64(facts.Total))
	value.State = dependencyState(facts)
	return value
}

func circuitDependency(circuits CircuitSnapshotSource, observedAt time.Time) contract.DependencyObservation {
	if circuits == nil {
		return notConfiguredDependency("llm_gateway.provider_circuit", "circuit_breaker")
	}
	total, open, halfOpen, _, _ := circuits.CircuitSummary(observedAt)
	value := contract.DependencyObservation{
		Key: "llm_gateway.provider_circuit", Owner: ownerKey, Kind: "circuit_breaker", Required: false,
		Meta: contract.AvailableMeta(observedAt, "gateway_circuit_breaker", "availability", windowSeconds),
	}
	switch {
	case total == 0 || (open == 0 && halfOpen == 0):
		value.ErrorRatio = contract.Number(0)
		value.State = contract.DependencyAvailable
	case open >= total:
		value.ErrorRatio = contract.Number(1)
		value.State = contract.DependencyUnavailable
	default:
		value.ErrorRatio = contract.Number(float64(open+halfOpen) / float64(total))
		value.State = contract.DependencyDegraded
	}
	return value
}

func notConfiguredDependency(key, kind string) contract.DependencyObservation {
	return contract.DependencyObservation{
		Key: key, Owner: ownerKey, Kind: kind,
		Meta: contract.NotConfiguredMeta("gateway_configuration", "availability"), State: contract.DependencyNotConfigured,
	}
}

func dependencyState(facts monitoringdomain.OutcomeFacts) contract.DependencyState {
	switch {
	case facts.Bad == 0:
		return contract.DependencyAvailable
	case facts.Good == 0:
		return contract.DependencyUnavailable
	default:
		return contract.DependencyDegraded
	}
}

func slo(key string, facts monitoringdomain.OutcomeFacts, observedAt time.Time) contract.SLOInput {
	return contract.SLOInput{
		Key: key, Owner: ownerKey, Meta: contract.AvailableMeta(observedAt, "gateway_database", "events", windowSeconds),
		Objective: contract.Number(.99), Total: contract.Number(float64(facts.Total)),
		Good: contract.Number(float64(facts.Good)), Bad: contract.Number(float64(facts.Bad)),
	}
}

func ownerStatus(observation contract.OwnerObservation) contract.OwnerStatus {
	status := contract.OwnerStatusHealthy
	for _, dependency := range observation.Dependencies {
		if dependency.Required && dependency.State == contract.DependencyUnavailable {
			return contract.OwnerStatusUnavailable
		}
		if dependency.State == contract.DependencyDegraded || dependency.Required && dependency.State == contract.DependencyUnknown {
			status = contract.OwnerStatusDegraded
		}
	}
	for _, queue := range observation.Queues {
		if queue.State == contract.QueueStateGrowing || queue.State == contract.QueueStateNotConverging {
			status = contract.OwnerStatusDegraded
		}
	}
	for _, capacity := range observation.Capacities {
		if capacity.State == contract.CapacityStateCritical || capacity.State == contract.CapacityStateExhausted {
			status = contract.OwnerStatusDegraded
		}
	}
	return status
}

type DependencyProbes struct {
	Secret, Usage func(context.Context) bool
}

func probeIfIdle(ctx context.Context, value contract.DependencyObservation, probe func(context.Context) bool, now time.Time) contract.DependencyObservation {
	if value.State != contract.DependencyUnknown || probe == nil {
		return value
	}
	ctx, cancel := context.WithTimeout(ctx, time.Second)
	defer cancel()
	ok := probe(ctx)
	value.Meta = contract.AvailableMeta(now, "gateway_readiness_probe", "availability", 0)
	value.State = contract.DependencyUnavailable
	if ok {
		value.State = contract.DependencyAvailable
	}
	return value
}
