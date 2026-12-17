package modelgateway

import (
	"encoding/json"
	"hash/fnv"
	"slices"
	"strings"
	"time"
)

const (
	RoutingStrategyPrimary  = "primary"
	RoutingStrategyWeighted = "weighted"
	RoutingStrategyCost     = "low_cost"
	RoutingStrategyLatency  = "low_latency"

	OverrideScopeOrganization = "organization"
	OverrideScopeRole         = "role"
	OverrideScopeUser         = "user"

	maxRouteTargets   = 10
	maxRouteFallbacks = 5
	maxRouteOverrides = 20
)

var defaultRetryStatuses = []int{429, 500, 502, 503, 504}

type RouteTarget struct {
	ConnectionKey      string   `json:"connection_key"`
	ConnectionRevision string   `json:"connection_revision"`
	PricingRevision    string   `json:"pricing_revision"`
	Protocol           Protocol `json:"protocol"`
	UpstreamModel      string   `json:"upstream_model"`
	Weight             int      `json:"weight"`
}

type RouteFallback struct {
	ConnectionKey      string   `json:"connection_key"`
	ConnectionRevision string   `json:"connection_revision"`
	PricingRevision    string   `json:"pricing_revision"`
	Protocol           Protocol `json:"protocol"`
	UpstreamModel      string   `json:"upstream_model"`
	OnStatuses         []int    `json:"on_statuses,omitempty"`
	OnTimeout          *bool    `json:"on_timeout,omitempty"`
}

type RouteOverride struct {
	ScopeType          string   `json:"scope_type"`
	ScopeID            string   `json:"scope_id"`
	ConnectionKey      string   `json:"connection_key"`
	ConnectionRevision string   `json:"connection_revision"`
	PricingRevision    string   `json:"pricing_revision"`
	Protocol           Protocol `json:"protocol"`
	UpstreamModel      string   `json:"upstream_model"`
}

type ModelAccessRule struct {
	Effect         string `json:"effect"`     // allow | deny
	ScopeType      string `json:"scope_type"` // all | organization | role | user
	ScopeID        string `json:"scope_id,omitempty"`
	IncludeSubOrgs bool   `json:"include_sub_orgs,omitempty"`
	ValidFromMs    int64  `json:"valid_from_ms,omitempty"`
	ValidUntilMs   int64  `json:"valid_until_ms,omitempty"`
	Status         string `json:"status,omitempty"` // active (default) | disabled
}

type ModelSubjectContext struct {
	TenantID       string
	UserID         string
	OrgIDs         []string
	AncestorOrgIDs []string
	Roles          []string
}

type RoutingPolicy struct {
	Strategy    string            `json:"strategy,omitempty"`
	Targets     []RouteTarget     `json:"targets,omitempty"`
	Fallbacks   []RouteFallback   `json:"fallbacks,omitempty"`
	Overrides   []RouteOverride   `json:"overrides,omitempty"`
	AccessRules []ModelAccessRule `json:"access_rules,omitempty"`
}

type ResolvedRouteTarget struct {
	Role               string
	ConnectionKey      string
	ConnectionRevision string
	Provider           string
	Pricing            PricingSnapshot
	Protocol           Protocol
	Upstream           string
	UpstreamModel      string
	CredentialSecretID string
	CredentialGrantID  string
	CredentialPurpose  string
	AuthScheme         string
	AuthHeaderName     string
	Weight             int
	OnStatuses         []int
	OnTimeout          bool
}

type ResolvedRouteOverride struct {
	ScopeType string
	ScopeID   string
	Target    ResolvedRouteTarget
}

func (p RoutingPolicy) Adaptive() bool {
	return p.Strategy == RoutingStrategyCost || p.Strategy == RoutingStrategyLatency
}

type Selection struct {
	Rank     int     `json:"rank"`
	Excluded bool    `json:"excluded"`
	Mixed    bool    `json:"incomparable"`
	Currency string  `json:"currency"`
	Cost     float64 `json:"cost"`
	Samples  int     `json:"samples"`
	Failures int     `json:"failures"`
	MeanMs   float64 `json:"mean_ms"`
}
type RouteProbeTargetResult struct {
	Selection           *Selection `json:"selection,omitempty"`
	Role                string     `json:"role"`
	ConnectionKey       string     `json:"connection_key"`
	ConnectionRevision  string     `json:"connection_revision"`
	Provider            string     `json:"provider"`
	Upstream            string     `json:"upstream"`
	UpstreamModel       string     `json:"upstream_model"`
	Reachable           bool       `json:"reachable"`
	HTTPStatus          int        `json:"http_status"`
	LatencyMillis       int64      `json:"latency_ms"`
	ErrorClass          string     `json:"error_class,omitempty"`
	CredentialValid     *bool      `json:"credential_valid,omitempty"`
	TestInvokeStatus    string     `json:"test_invoke_status,omitempty"`
	TestInvokeLatencyMs int64      `json:"test_invoke_latency_ms,omitempty"`
}

type RouteProbeResult struct {
	RouteKey      string                   `json:"route_key"`
	RouteRevision string                   `json:"route_revision"`
	CheckedAt     time.Time                `json:"checked_at"`
	Targets       []RouteProbeTargetResult `json:"targets"`
}

func (policy RoutingPolicy) IsEmpty() bool {
	strategy := strings.TrimSpace(policy.Strategy)
	return (strategy == "" || strategy == RoutingStrategyPrimary) &&
		len(policy.Targets) == 0 &&
		len(policy.Fallbacks) == 0 &&
		len(policy.Overrides) == 0 &&
		len(policy.AccessRules) == 0
}

func (policy RoutingPolicy) Normalize(defaultProtocol Protocol) RoutingPolicy {
	normalized := RoutingPolicy{
		Strategy: strings.TrimSpace(policy.Strategy),
	}
	if normalized.Strategy == "" {
		if len(policy.Targets) > 0 {
			normalized.Strategy = RoutingStrategyWeighted
		} else {
			normalized.Strategy = RoutingStrategyPrimary
		}
	}
	if len(policy.Targets) > 0 {
		normalized.Targets = make([]RouteTarget, 0, len(policy.Targets))
		for _, target := range policy.Targets {
			proto := target.Protocol
			if proto == "" {
				proto = defaultProtocol
			}
			normalized.Targets = append(normalized.Targets, RouteTarget{
				ConnectionKey:      strings.TrimSpace(target.ConnectionKey),
				ConnectionRevision: strings.TrimSpace(target.ConnectionRevision),
				PricingRevision:    strings.TrimSpace(target.PricingRevision),
				Protocol:           proto,
				UpstreamModel:      strings.TrimSpace(target.UpstreamModel),
				Weight:             target.Weight,
			})
		}
	}
	if len(policy.Fallbacks) > 0 {
		normalized.Fallbacks = make([]RouteFallback, 0, len(policy.Fallbacks))
		for _, fb := range policy.Fallbacks {
			proto := fb.Protocol
			if proto == "" {
				proto = defaultProtocol
			}
			statuses := fb.OnStatuses
			if len(statuses) > 0 {
				statuses = append([]int(nil), statuses...)
			}
			var onTimeout *bool
			if fb.OnTimeout != nil {
				val := *fb.OnTimeout
				onTimeout = &val
			}
			normalized.Fallbacks = append(normalized.Fallbacks, RouteFallback{
				ConnectionKey:      strings.TrimSpace(fb.ConnectionKey),
				ConnectionRevision: strings.TrimSpace(fb.ConnectionRevision),
				PricingRevision:    strings.TrimSpace(fb.PricingRevision),
				Protocol:           proto,
				UpstreamModel:      strings.TrimSpace(fb.UpstreamModel),
				OnStatuses:         statuses,
				OnTimeout:          onTimeout,
			})
		}
	}
	if len(policy.Overrides) > 0 {
		normalized.Overrides = make([]RouteOverride, 0, len(policy.Overrides))
		for _, ov := range policy.Overrides {
			proto := ov.Protocol
			if proto == "" {
				proto = defaultProtocol
			}
			normalized.Overrides = append(normalized.Overrides, RouteOverride{
				ScopeType:          strings.TrimSpace(ov.ScopeType),
				ScopeID:            strings.TrimSpace(ov.ScopeID),
				ConnectionKey:      strings.TrimSpace(ov.ConnectionKey),
				ConnectionRevision: strings.TrimSpace(ov.ConnectionRevision),
				PricingRevision:    strings.TrimSpace(ov.PricingRevision),
				Protocol:           proto,
				UpstreamModel:      strings.TrimSpace(ov.UpstreamModel),
			})
		}
	}
	if len(policy.AccessRules) > 0 {
		normalized.AccessRules = make([]ModelAccessRule, 0, len(policy.AccessRules))
		for _, rule := range policy.AccessRules {
			status := strings.TrimSpace(rule.Status)
			if status == "" {
				status = "active"
			}
			normalized.AccessRules = append(normalized.AccessRules, ModelAccessRule{
				Effect:         strings.TrimSpace(rule.Effect),
				ScopeType:      strings.TrimSpace(rule.ScopeType),
				ScopeID:        strings.TrimSpace(rule.ScopeID),
				IncludeSubOrgs: rule.IncludeSubOrgs,
				ValidFromMs:    rule.ValidFromMs,
				ValidUntilMs:   rule.ValidUntilMs,
				Status:         status,
			})
		}
	}
	return normalized
}

func (policy RoutingPolicy) Validate(routeProtocol Protocol) error {
	if policy.IsEmpty() {
		return nil
	}
	strategy := strings.TrimSpace(policy.Strategy)
	switch strategy {
	case "", RoutingStrategyPrimary:
		if len(policy.Targets) > maxRouteTargets {
			return ErrConfigurationInvalid
		}
	case RoutingStrategyCost, RoutingStrategyLatency:
		if len(policy.Targets) != 0 || len(policy.Fallbacks) == 0 {
			return ErrConfigurationInvalid
		}
	case RoutingStrategyWeighted:
		if len(policy.Targets) == 0 || len(policy.Targets) > maxRouteTargets {
			return ErrConfigurationInvalid
		}
	default:
		return ErrConfigurationInvalid
	}
	seen := map[[2]string]bool{}
	totalWeight := 0
	for _, target := range policy.Targets {
		key := [2]string{target.ConnectionKey, target.UpstreamModel}
		if seen[key] {
			return ErrConfigurationInvalid
		}
		seen[key] = true
		if err := validateTargetBinding(target.ConnectionKey, target.ConnectionRevision, target.PricingRevision, target.Protocol, target.UpstreamModel, routeProtocol); err != nil {
			return err
		}
		if target.Weight < 1 || target.Weight > 100 {
			return ErrConfigurationInvalid
		}
		totalWeight += target.Weight
	}
	if strategy == RoutingStrategyWeighted && totalWeight <= 0 {
		return ErrConfigurationInvalid
	}
	if len(policy.Fallbacks) > maxRouteFallbacks {
		return ErrConfigurationInvalid
	}
	for _, fb := range policy.Fallbacks {
		key := [2]string{fb.ConnectionKey, fb.UpstreamModel}
		if seen[key] {
			return ErrConfigurationInvalid
		}
		seen[key] = true
		if err := validateTargetBinding(fb.ConnectionKey, fb.ConnectionRevision, fb.PricingRevision, fb.Protocol, fb.UpstreamModel, routeProtocol); err != nil {
			return err
		}
		for _, status := range fb.OnStatuses {
			if status < 400 || status > 599 {
				return ErrConfigurationInvalid
			}
		}
	}
	if len(policy.Overrides) > maxRouteOverrides {
		return ErrConfigurationInvalid
	}
	for _, ov := range policy.Overrides {
		switch ov.ScopeType {
		case OverrideScopeOrganization, OverrideScopeRole, OverrideScopeUser:
		default:
			return ErrConfigurationInvalid
		}
		if !ValidConfigurationIdentifier(ov.ScopeID) {
			return ErrConfigurationInvalid
		}
		if err := validateTargetBinding(ov.ConnectionKey, ov.ConnectionRevision, ov.PricingRevision, ov.Protocol, ov.UpstreamModel, routeProtocol); err != nil {
			return err
		}
	}
	for _, rule := range policy.AccessRules {
		if rule.Effect != "allow" && rule.Effect != "deny" {
			return ErrConfigurationInvalid
		}
		switch rule.ScopeType {
		case "all", OverrideScopeOrganization, OverrideScopeRole, OverrideScopeUser:
		default:
			return ErrConfigurationInvalid
		}
		if rule.ScopeType != "all" && !ValidConfigurationIdentifier(rule.ScopeID) {
			return ErrConfigurationInvalid
		}
	}
	return nil
}

// EvaluateModelAccess enforces M01 + A02 per-model authorization rules.
// Strict default-deny: explicit deny always overrides allow; empty rules or all-disabled rules deny access.
func EvaluateModelAccessRules(rules []ModelAccessRule, subject ModelSubjectContext, nowMs int64) (bool, string) {
	if len(rules) == 0 {
		return false, "default_deny_no_access_rules"
	}
	matchedAllow := false
	for _, rule := range rules {
		status := strings.TrimSpace(rule.Status)
		if status != "" && status != "active" {
			continue
		}
		if rule.ValidFromMs > 0 && nowMs < rule.ValidFromMs {
			continue
		}
		if rule.ValidUntilMs > 0 && nowMs > rule.ValidUntilMs {
			continue
		}
		applies := false
		switch rule.ScopeType {
		case "all":
			applies = true
		case OverrideScopeUser:
			applies = subject.UserID != "" && rule.ScopeID == subject.UserID
		case OverrideScopeRole:
			applies = rule.ScopeID != "" && slices.Contains(subject.Roles, rule.ScopeID)
		case OverrideScopeOrganization:
			if rule.ScopeID != "" {
				applies = slices.Contains(subject.OrgIDs, rule.ScopeID) ||
					(rule.IncludeSubOrgs && slices.Contains(subject.AncestorOrgIDs, rule.ScopeID))
			}
		}
		if !applies {
			continue
		}
		if rule.Effect == "deny" {
			return false, "explicit_model_deny_rule"
		}
		if rule.Effect == "allow" {
			matchedAllow = true
		}
	}
	if matchedAllow {
		return true, "model_allow_rule_matched"
	}
	return false, "default_deny_no_matching_model_rule"
}

func (policy RoutingPolicy) EvaluateModelAccess(subject ModelSubjectContext, nowMs int64) (bool, string) {
	return EvaluateModelAccessRules(policy.AccessRules, subject, nowMs)
}

func validateTargetBinding(connectionKey, connectionRevision, pricingRevision string, protocol Protocol, upstreamModel string, routeProtocol Protocol) error {
	if !ValidConfigurationIdentifier(connectionKey) ||
		!ValidConfigurationIdentifier(connectionRevision) ||
		!ValidConfigurationIdentifier(pricingRevision) ||
		!ValidProviderModelIdentifier(upstreamModel) ||
		!protocol.Valid() {
		return ErrConfigurationInvalid
	}
	if routeProtocol.Valid() && protocol != routeProtocol {
		return ErrConfigurationInvalid
	}
	return nil
}

func (policy RoutingPolicy) CanonicalJSON() string {
	if policy.IsEmpty() {
		return ""
	}
	raw, err := json.Marshal(policy)
	if err != nil {
		return ""
	}
	return string(raw)
}

func ParseRoutingPolicyJSON(raw string) (RoutingPolicy, error) {
	trimmed := strings.TrimSpace(raw)
	if trimmed == "" {
		return RoutingPolicy{}, nil
	}
	var policy RoutingPolicy
	if err := json.Unmarshal([]byte(trimmed), &policy); err != nil {
		return RoutingPolicy{}, ErrConfigurationInvalid
	}
	return policy, nil
}

func (fallback RouteFallback) EffectiveStatuses() []int {
	if len(fallback.OnStatuses) == 0 {
		return append([]int(nil), defaultRetryStatuses...)
	}
	return append([]int(nil), fallback.OnStatuses...)
}

func (fallback RouteFallback) EffectiveOnTimeout() bool {
	if fallback.OnTimeout == nil {
		return true
	}
	return *fallback.OnTimeout
}

func (route RouteDecision) PrimaryTarget() ResolvedRouteTarget {
	return ResolvedRouteTarget{
		Role:               "primary",
		ConnectionKey:      route.ConnectionKey,
		ConnectionRevision: route.ConnectionRevision,
		Provider:           route.Provider,
		Pricing:            route.Pricing,
		Protocol:           route.Protocol,
		Upstream:           route.Upstream,
		UpstreamModel:      route.UpstreamModel,
		CredentialSecretID: route.CredentialSecretID,
		CredentialGrantID:  route.CredentialGrantID,
		CredentialPurpose:  route.CredentialPurpose,
		AuthScheme:         route.AuthScheme,
		AuthHeaderName:     route.AuthHeaderName,
		Weight:             100,
		OnStatuses:         append([]int(nil), defaultRetryStatuses...),
		OnTimeout:          true,
	}
}

func (route RouteDecision) ExecutionPlan(requestID, userID string) []ResolvedRouteTarget {
	plan := make([]ResolvedRouteTarget, 0, 1+len(route.ResolvedFallbacks))
	seen := make(map[string]struct{}, 4)
	appendUnique := func(candidate ResolvedRouteTarget) {
		key := candidate.ConnectionKey + "@" + candidate.ConnectionRevision + ":" + candidate.UpstreamModel
		if _, exists := seen[key]; exists {
			return
		}
		seen[key] = struct{}{}
		plan = append(plan, candidate)
	}

	// 1. Check user-level override (if resolved).
	matchedOverride := false
	if userID != "" {
		for _, ov := range route.ResolvedOverrides {
			if ov.ScopeType == OverrideScopeUser && ov.ScopeID == userID {
				appendUnique(ov.Target)
				matchedOverride = true
				break
			}
		}
	}

	// 2. Otherwise weighted selection or primary target.
	if !matchedOverride {
		if route.RoutingPolicy.Strategy == RoutingStrategyWeighted && len(route.ResolvedTargets) > 0 {
			selectedIndex := selectWeightedIndex(requestID, route.ResolvedTargets)
			appendUnique(route.ResolvedTargets[selectedIndex])
		} else {
			appendUnique(route.PrimaryTarget())
		}
	}

	// 3. Append ordered fallbacks.
	for _, fb := range route.ResolvedFallbacks {
		appendUnique(fb)
	}
	return plan
}

func selectWeightedIndex(seed string, targets []ResolvedRouteTarget) int {
	if len(targets) <= 1 {
		return 0
	}
	total := 0
	for _, target := range targets {
		if target.Weight > 0 {
			total += target.Weight
		}
	}
	if total <= 0 {
		return 0
	}
	hasher := fnv.New64a()
	_, _ = hasher.Write([]byte(seed))
	bucket := int(hasher.Sum64() % uint64(total))
	cumulative := 0
	for index, target := range targets {
		w := target.Weight
		if w <= 0 {
			continue
		}
		cumulative += w
		if bucket < cumulative {
			return index
		}
	}
	return 0
}

func ShouldFailoverTo(next ResolvedRouteTarget, httpStatus int, timedOut bool, unavailable bool) bool {
	if timedOut || unavailable {
		return next.OnTimeout
	}
	statuses := next.OnStatuses
	if len(statuses) == 0 {
		statuses = defaultRetryStatuses
	}
	return slices.Contains(statuses, httpStatus)
}
