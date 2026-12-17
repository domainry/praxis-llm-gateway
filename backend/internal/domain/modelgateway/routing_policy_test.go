package modelgateway

import (
	"fmt"
	"testing"
)

func TestRoutingPolicyWeightedSelectionDistribution(t *testing.T) {
	decision := RouteDecision{
		RouteKey:      "gpt-5-router",
		RouteRevision: "rev-1",
		RoutingPolicy: RoutingPolicy{
			Strategy: RoutingStrategyWeighted,
		},
		ResolvedTargets: []ResolvedRouteTarget{
			{Role: "weighted", ConnectionKey: "conn-a", ConnectionRevision: "v1", UpstreamModel: "gpt-5", Weight: 80},
			{Role: "weighted", ConnectionKey: "conn-b", ConnectionRevision: "v1", UpstreamModel: "gpt-5-mini", Weight: 20},
		},
		ResolvedFallbacks: []ResolvedRouteTarget{
			{Role: "fallback", ConnectionKey: "conn-c", ConnectionRevision: "v1", UpstreamModel: "gpt-5-backup", OnStatuses: []int{429, 503}, OnTimeout: true},
		},
	}

	hits := map[string]int{}
	for i := 0; i < 1000; i++ {
		plan := decision.ExecutionPlan(fmt.Sprintf("req-%d", i), "user-1")
		if len(plan) != 2 {
			t.Fatalf("expected 2 targets in plan (selected + fallback), got %d", len(plan))
		}
		if plan[1].ConnectionKey != "conn-c" {
			t.Fatalf("expected fallback conn-c second, got %s", plan[1].ConnectionKey)
		}
		hits[plan[0].ConnectionKey]++
	}
	if hits["conn-a"] < 700 || hits["conn-a"] > 900 {
		t.Fatalf("expected conn-a around 800/1000, got %d", hits["conn-a"])
	}
	if hits["conn-b"] < 100 || hits["conn-b"] > 300 {
		t.Fatalf("expected conn-b around 200/1000, got %d", hits["conn-b"])
	}
}

func TestRoutingPolicyUserOverrideTakesPrecedence(t *testing.T) {
	decision := RouteDecision{
		ConnectionKey:      "conn-default",
		ConnectionRevision: "v1",
		UpstreamModel:      "gpt-5",
		ResolvedOverrides: []ResolvedRouteOverride{
			{
				ScopeType: OverrideScopeUser,
				ScopeID:   "user-vip",
				Target: ResolvedRouteTarget{
					Role:               "override",
					ConnectionKey:      "conn-vip",
					ConnectionRevision: "v2",
					UpstreamModel:      "gpt-5-pro",
				},
			},
		},
		ResolvedFallbacks: []ResolvedRouteTarget{
			{Role: "fallback", ConnectionKey: "conn-backup", ConnectionRevision: "v1", UpstreamModel: "gpt-5-mini"},
		},
	}

	vipPlan := decision.ExecutionPlan("req-1", "user-vip")
	if len(vipPlan) != 2 || vipPlan[0].ConnectionKey != "conn-vip" || vipPlan[1].ConnectionKey != "conn-backup" {
		t.Fatalf("unexpected VIP execution plan: %+v", vipPlan)
	}

	normalPlan := decision.ExecutionPlan("req-1", "user-normal")
	if len(normalPlan) != 2 || normalPlan[0].ConnectionKey != "conn-default" || normalPlan[1].ConnectionKey != "conn-backup" {
		t.Fatalf("unexpected normal execution plan: %+v", normalPlan)
	}
}

func TestRoutingPolicyValidationRejectsProtocolMismatch(t *testing.T) {
	policy := RoutingPolicy{
		Strategy: RoutingStrategyPrimary,
		Fallbacks: []RouteFallback{
			{
				ConnectionKey:      "conn-backup",
				ConnectionRevision: "v1",
				PricingRevision:    "price-1",
				Protocol:           ProtocolAnthropic,
				UpstreamModel:      "claude-4",
			},
		},
	}
	if err := policy.Validate(ProtocolOpenAIChat); err == nil {
		t.Fatalf("expected protocol mismatch error")
	}
	policy.Fallbacks[0].Protocol = ProtocolOpenAIChat
	if err := policy.Validate(ProtocolOpenAIChat); err != nil {
		t.Fatalf("expected valid policy, got %v", err)
	}
}

func TestExecutionPlanDoesNotRevisitProviderTargets(t *testing.T) {
	decision := RouteDecision{
		RouteKey: "model-a", ConnectionKey: "primary", ConnectionRevision: "v1", UpstreamModel: "model-b",
	}
	primary := decision.PrimaryTarget()
	backup := ResolvedRouteTarget{ConnectionKey: "backup", ConnectionRevision: "v1", UpstreamModel: "model-a"}
	decision.ResolvedFallbacks = []ResolvedRouteTarget{backup, primary, backup}
	plan := decision.ExecutionPlan("req-1", "user-1")
	if len(plan) != 2 || plan[0].ConnectionKey != "primary" || plan[1].ConnectionKey != "backup" {
		t.Fatalf("expected exactly one attempt per connection, got %d targets", len(plan))
	}
}
