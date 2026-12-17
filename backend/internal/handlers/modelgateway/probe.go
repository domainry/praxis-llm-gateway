package modelgateway

import (
	"context"
	"strings"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

type ProbeRouteCapabilities interface {
	LoadRouteForProbe(ctx context.Context, tenantID, routeKey string) (domain.RouteDecision, error)
	ProbeUpstream(ctx context.Context, upstream string) (reachable bool, httpStatus int, latencyMillis int64, errorClass string)
	Now() time.Time
}

// CredentialedRouteProber optionally executes a real credentialed minimal test-invoke for M02.
type CredentialedRouteProber interface {
	ProbeTargetWithCredential(ctx context.Context, tenantID, routeKey string, target domain.ResolvedRouteTarget) (credentialValid bool, status string, latencyMs int64, errClass string)
}

func ProbeRoute(
	ctx context.Context,
	capabilities ProbeRouteCapabilities,
	principal domain.ManagementPrincipal,
	routeKey string,
) (domain.RouteProbeResult, error) {
	routeKey = strings.TrimSpace(routeKey)
	if ctx == nil || capabilities == nil || principal.Validate(domain.CapabilityRouteManage) != nil {
		return domain.RouteProbeResult{}, domain.ErrForbidden
	}
	if !domain.ValidConfigurationIdentifier(routeKey) {
		return domain.RouteProbeResult{}, domain.ErrConfigurationInvalid
	}
	decision, err := capabilities.LoadRouteForProbe(ctx, principal.TenantID, routeKey)
	if err != nil {
		return domain.RouteProbeResult{}, err
	}
	now := capabilities.Now().UTC()
	if now.IsZero() {
		now = time.Now().UTC()
	}

	candidates := make([]domain.ResolvedRouteTarget, 0, 1+len(decision.ResolvedTargets)+len(decision.ResolvedFallbacks))
	seen := make(map[string]struct{}, 4)
	addCandidate := func(target domain.ResolvedRouteTarget) {
		key := target.Role + ":" + target.ConnectionKey + "@" + target.ConnectionRevision + ":" + target.UpstreamModel
		if _, exists := seen[key]; exists {
			return
		}
		seen[key] = struct{}{}
		candidates = append(candidates, target)
	}
	if decision.RoutingPolicy.Strategy == domain.RoutingStrategyWeighted && len(decision.ResolvedTargets) > 0 {
		for _, target := range decision.ResolvedTargets {
			addCandidate(target)
		}
	} else {
		addCandidate(decision.PrimaryTarget())
	}
	for _, fb := range decision.ResolvedFallbacks {
		addCandidate(fb)
	}

	credProber, hasCredProber := capabilities.(CredentialedRouteProber)
	results := make([]domain.RouteProbeTargetResult, 0, len(candidates))
	for _, candidate := range candidates {
		probeCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
		reachable, statusCode, latencyMs, errClass := capabilities.ProbeUpstream(probeCtx, candidate.Upstream)
		cancel()
		item := domain.RouteProbeTargetResult{
			Role:               candidate.Role,
			ConnectionKey:      candidate.ConnectionKey,
			ConnectionRevision: candidate.ConnectionRevision,
			Provider:           candidate.Provider,
			Upstream:           candidate.Upstream,
			UpstreamModel:      candidate.UpstreamModel,
			Reachable:          reachable,
			HTTPStatus:         statusCode,
			LatencyMillis:      latencyMs,
			ErrorClass:         errClass,
		}
		if hasCredProber && reachable {
			testCtx, testCancel := context.WithTimeout(ctx, 8*time.Second)
			credOK, testStatus, testLat, testErr := credProber.ProbeTargetWithCredential(testCtx, principal.TenantID, decision.RouteKey, candidate)
			testCancel()
			item.CredentialValid = &credOK
			item.TestInvokeStatus = testStatus
			item.TestInvokeLatencyMs = testLat
			if testErr != "" {
				item.ErrorClass = testErr
			}
		}
		results = append(results, item)
	}
	if decision.RoutingPolicy.Adaptive() {
		_, scores := historyOf(capabilities).rank(decision, candidates, capabilities.Now())
		for i, t := range candidates {
			results[i].Selection = scores[historyKey(decision, t)]
		}
	}
	return domain.RouteProbeResult{
		RouteKey:      decision.RouteKey,
		RouteRevision: decision.RouteRevision,
		CheckedAt:     now,
		Targets:       results,
	}, nil
}
