package gatewaymonitoring

import "time"

const ObservationWindow = 5 * time.Minute

type CapacityFacts struct {
	Current int64
	Limit   int64
}

type QueueFacts struct {
	Depth       int64
	OldestAt    time.Time
	Arrivals    int64
	Completions int64
	Succeeded   int64
	Failed      int64
}

type OutcomeFacts struct {
	Total int64
	Good  int64
	Bad   int64
}

type Snapshot struct {
	ObservedAt                      time.Time
	ActiveRoutes                    int64
	RouteConcurrency                CapacityFacts
	RouteRate                       CapacityFacts
	DispatchSettlementsCapabilities QueueFacts
	ProviderAttempts                OutcomeFacts
	ModelCalls                      OutcomeFacts
	Settlements                     OutcomeFacts
}

func (snapshot Snapshot) Validate() bool {
	if snapshot.ObservedAt.IsZero() || snapshot.ActiveRoutes < 0 ||
		!snapshot.RouteConcurrency.valid() || !snapshot.RouteRate.valid() ||
		!snapshot.DispatchSettlementsCapabilities.valid() || !snapshot.ProviderAttempts.valid() ||
		!snapshot.ModelCalls.valid() || !snapshot.Settlements.valid() {
		return false
	}
	return true
}

func (facts CapacityFacts) valid() bool {
	return facts.Current >= 0 && facts.Limit >= 0
}

func (facts QueueFacts) hasNonNegativeCounters() bool {
	return facts.Depth >= 0 && facts.Arrivals >= 0 && facts.Completions >= 0
}

func (facts QueueFacts) hasBalancedOutcomes() bool {
	return facts.Succeeded >= 0 && facts.Failed >= 0 && facts.Completions == facts.Succeeded+facts.Failed
}

func (facts QueueFacts) hasTimestampWhenNonEmpty() bool {
	return facts.Depth == 0 || !facts.OldestAt.IsZero()
}

func (facts QueueFacts) valid() bool {
	return facts.hasNonNegativeCounters() && facts.hasBalancedOutcomes() && facts.hasTimestampWhenNonEmpty()
}

func (facts OutcomeFacts) hasNonNegativeCounts() bool {
	return facts.Total >= 0 && facts.Good >= 0 && facts.Bad >= 0
}

func (facts OutcomeFacts) countsBalance() bool {
	return facts.Total == facts.Good+facts.Bad
}

func (facts OutcomeFacts) valid() bool {
	return facts.hasNonNegativeCounts() && facts.countsBalance()
}

type Dependency uint8

const (
	DependencyUsage Dependency = iota + 1
	DependencySecret
)

func (dependency Dependency) Valid() bool {
	return dependency == DependencyUsage || dependency == DependencySecret
}

type DependencyOutcomes struct {
	Usage  OutcomeFacts
	Secret OutcomeFacts
}
