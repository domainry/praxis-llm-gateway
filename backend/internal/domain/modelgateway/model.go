package modelgateway

import (
	"errors"
	"fmt"
	"math"
	"strings"
	"time"
)

const CapabilityInvoke = "model.invoke"

const MaximumRequestBytes int64 = 16 * 1024 * 1024

var (
	ErrInvalidRequest        = errors.New("invalid model invocation")
	ErrForbidden             = errors.New("model invocation is forbidden")
	ErrRouteUnavailable      = errors.New("model route is unavailable")
	ErrCredentialUnavailable = errors.New("model credential is unavailable")
	ErrProviderUnavailable   = errors.New("model provider is unavailable")
	ErrProviderRejected      = errors.New("model provider rejected the request")
	ErrProviderResponse      = errors.New("model provider response is invalid")
	ErrProviderStream        = errors.New("model provider stream was interrupted")
	ErrSettlementPending     = errors.New("model settlement remains pending")
	ErrInvocationConflict    = errors.New("model invocation request conflicts with existing state")
	ErrInvocationInProgress  = errors.New("model invocation is already in progress")
	ErrInvocationCompleted   = errors.New("model invocation is already completed")
	ErrInvocationRateLimited = errors.New("model invocation rate limit exceeded")
	ErrInvocationConcurrency = errors.New("model invocation concurrency limit exceeded")
	ErrInvocationLimitState  = errors.New("model invocation limit state is unavailable")
	ErrContextRejected       = errors.New("model context admission rejected the request")
)

type PrincipalType string

const (
	PrincipalPlayground PrincipalType = "playground"
	PrincipalHuman      PrincipalType = "human"
	PrincipalRuntime    PrincipalType = "runtime"
)

type RuntimePrincipal struct {
	Type                  PrincipalType
	TenantID              string
	UserID                string
	RuntimeID             string
	AuthorizationRevision string
	OrgIDs                []string
	AncestorOrgIDs        []string
	Roles                 []string
	Capabilities          map[string]struct{}
}

func (principal RuntimePrincipal) Allows(capability string) bool {
	_, ok := principal.Capabilities[capability]
	return ok
}

func (principal RuntimePrincipal) hasValidIdentity() bool {
	return ValidConfigurationIdentifier(principal.TenantID) &&
		ValidConfigurationIdentifier(principal.UserID) &&
		ValidConfigurationIdentifier(principal.RuntimeID)
}

func (principal RuntimePrincipal) hasRuntimeAuthorization() bool {
	return (principal.Type == PrincipalRuntime || (principal.Type == PrincipalPlayground && principal.Allows(CapabilityRouteManage))) &&
		ValidConfigurationIdentifier(principal.AuthorizationRevision) &&
		principal.Allows(CapabilityInvoke)
}

func (principal RuntimePrincipal) ValidateInvoke() error {
	if !principal.hasValidIdentity() || !principal.hasRuntimeAuthorization() {
		return ErrForbidden
	}
	return nil
}

type Protocol string

const (
	ProtocolOpenAIResponses       Protocol = "openai_responses"
	ProtocolOpenAIChat            Protocol = "openai_chat"
	ProtocolAnthropic             Protocol = "anthropic_messages"
	ProtocolGoogleGenerateContent Protocol = "google_generate_content"
)

type RouteDecision struct {
	TenantID                    string
	RouteKey                    string
	RouteRevision               string
	ConnectionKey               string
	ConnectionRevision          string
	Provider                    string
	Pricing                     PricingSnapshot
	Protocol                    Protocol
	Upstream                    string
	UpstreamModel               string
	CredentialSecretID          string
	CredentialGrantID           string
	CredentialPurpose           string
	AuthScheme                  string
	AuthHeaderName              string
	AllowedMethods              []string
	AllowedPathPrefixes         []string
	MaxRequestBytes             int64
	MaxOutputTokens             int64
	MaxRequestsPerMinute        int64
	MaxConcurrentInvocations    int64
	MaxInvocationDurationMillis int64
	RoutingPolicy               RoutingPolicy
	ResolvedTargets             []ResolvedRouteTarget
	ResolvedFallbacks           []ResolvedRouteTarget
	ResolvedOverrides           []ResolvedRouteOverride
	Status                      string
}

func (route RouteDecision) hasPublishedProtocol() bool {
	return route.Status == "published" && route.Protocol.Valid() && route.Pricing.IsValid()
}

func (route RouteDecision) hasValidPayloadLimits() bool {
	return route.MaxRequestBytes >= 1 && route.MaxRequestBytes <= MaximumRequestBytes && route.MaxOutputTokens >= 1
}

func (route RouteDecision) hasValidInvocationLimits() bool {
	return (InvocationLimits{
		MaxRequestsPerMinute:        route.MaxRequestsPerMinute,
		MaxConcurrentInvocations:    route.MaxConcurrentInvocations,
		MaxInvocationDurationMillis: route.MaxInvocationDurationMillis,
	}).IsValid()
}

func (route RouteDecision) hasSingleProtocolPath() bool {
	return len(route.AllowedPathPrefixes) == 1 && route.AllowedPathPrefixes[0] == route.Protocol.ProviderPath()
}

func (route RouteDecision) hasValidAllowedEndpoint() bool {
	return len(route.AllowedMethods) == 1 && route.AllowedMethods[0] == "POST" && route.hasSingleProtocolPath()
}

func (route RouteDecision) Validate() error {
	for _, value := range []string{
		route.TenantID, route.RouteKey, route.RouteRevision, route.ConnectionKey,
		route.ConnectionRevision, route.Provider,
		route.CredentialSecretID, route.CredentialGrantID,
	} {
		if !ValidConfigurationIdentifier(value) {
			return ErrRouteUnavailable
		}
	}
	if !ValidConfigurationIdentifier(route.Pricing.PricingRevision) || !safeValue(route.UpstreamModel, 256) {
		return ErrRouteUnavailable
	}
	if !route.hasPublishedProtocol() || route.CredentialPurpose != "native_model_provider" ||
		!route.hasValidPayloadLimits() || !route.hasValidInvocationLimits() || !route.hasValidAllowedEndpoint() {
		return ErrRouteUnavailable
	}
	switch route.AuthScheme {
	case "bearer", "x_api_key":
		if route.AuthHeaderName != "" {
			return ErrRouteUnavailable
		}
	case "custom_header":
		if !validAuthenticationHeader(route.AuthHeaderName) {
			return ErrRouteUnavailable
		}
	default:
		return ErrRouteUnavailable
	}
	return nil
}

func (route RouteDecision) IsValid() bool {
	return route.Validate() == nil
}

func (route RouteDecision) matchesTargetIdentity(tenantID, routeKey, routeRevision string) bool {
	return route.TenantID == tenantID && route.RouteKey == routeKey && route.RouteRevision == routeRevision
}

func (route RouteDecision) MatchesTarget(tenantID, routeKey, routeRevision string, protocol Protocol) bool {
	return route.IsValid() &&
		route.matchesTargetIdentity(tenantID, routeKey, routeRevision) &&
		route.Protocol == protocol
}

func (route RouteDecision) MaxInFlightOutputTokens() int64 {
	if route.MaxConcurrentInvocations < 1 || route.MaxOutputTokens < 1 {
		return 0
	}
	if route.MaxConcurrentInvocations > math.MaxInt64/route.MaxOutputTokens {
		return math.MaxInt64
	}
	return route.MaxConcurrentInvocations * route.MaxOutputTokens
}

func (route RouteDecision) MaxWindowOutputTokens(maxOutputTokensPerMinute int64) int64 {
	if route.MaxRequestsPerMinute < 1 || route.MaxOutputTokens < 1 {
		return 0
	}
	var requestBound int64
	if route.MaxRequestsPerMinute > math.MaxInt64/route.MaxOutputTokens {
		requestBound = math.MaxInt64
	} else {
		requestBound = route.MaxRequestsPerMinute * route.MaxOutputTokens
	}
	if maxOutputTokensPerMinute > 0 && maxOutputTokensPerMinute < requestBound {
		return maxOutputTokensPerMinute
	}
	return requestBound
}

type RequestFacts struct {
	Model           string
	RequestedTokens int64
	Streaming       bool
	Contexts        []ContextCandidate
}

func (facts RequestFacts) hasValidRequestedTokens(maxOutputTokens int64) bool {
	return facts.RequestedTokens > 0 && facts.RequestedTokens <= maxOutputTokens
}

func (facts RequestFacts) MatchesRoute(route RouteDecision) bool {
	return strings.TrimSpace(facts.Model) == route.RouteKey && facts.hasValidRequestedTokens(route.MaxOutputTokens)
}

type ContextSource string

const (
	ContextPlayground    ContextSource = "playground"
	ContextToolResult    ContextSource = "tool_result"
	ContextWeb           ContextSource = "web"
	ContextKnowledgeBase ContextSource = "knowledge_base"
	ContextRepository    ContextSource = "repository"
	ContextAttachment    ContextSource = "attachment"
)

type ContextCandidate struct {
	ContextID string
	Source    ContextSource
	MediaType string
	Content   string
	Digest    string
}

func (candidate ContextCandidate) hasSupportedMetadata() bool {
	return ValidConfigurationIdentifier(candidate.ContextID) &&
		(candidate.Source == ContextToolResult || candidate.Source == ContextPlayground) &&
		candidate.MediaType == "text/plain"
}

func (candidate ContextCandidate) hasValidContent() bool {
	return strings.TrimSpace(candidate.Content) != "" &&
		len(candidate.Content) <= 1<<20 &&
		validHexDigest(candidate.Digest)
}

func (candidate ContextCandidate) Validate() error {
	if !candidate.hasSupportedMetadata() || !candidate.hasValidContent() {
		return ErrInvalidRequest
	}
	return nil
}

type PlaygroundActor struct {
	UserID         string `json:"user_id"`
	OrganizationID string `json:"organization_id,omitempty"`
	RoleKey        string `json:"role_key,omitempty"`
}
type ContextAdmissionRequest struct {
	Actor         *PlaygroundActor
	TenantID      string
	RuntimeID     string
	WorkspaceID   string
	RequestID     string
	RouteKey      string
	RouteRevision string
	Candidate     ContextCandidate
}

func (request ContextAdmissionRequest) Validate() error {
	for _, value := range []string{request.TenantID, request.RuntimeID, request.WorkspaceID, request.RequestID, request.RouteKey, request.RouteRevision} {
		if !ValidConfigurationIdentifier(value) {
			return ErrInvalidRequest
		}
	}
	if (request.Candidate.Source == ContextPlayground) != (request.Actor != nil) || request.Actor != nil && !ValidConfigurationIdentifier(request.Actor.UserID) {
		return ErrInvalidRequest
	}
	return request.Candidate.Validate()
}

type ContextAdmission struct {
	ContextID     string
	Source        ContextSource
	ContextDigest string
	Allowed       bool
	Verdict       string
}

func (admission ContextAdmission) matchesCandidate(candidate ContextCandidate) bool {
	return admission.ContextID == candidate.ContextID &&
		admission.Source == candidate.Source &&
		admission.ContextDigest == candidate.Digest
}

func (admission ContextAdmission) isApproved() bool {
	return admission.Allowed && admission.Verdict == "allow"
}

func (admission ContextAdmission) Validate(candidate ContextCandidate) error {
	if !admission.matchesCandidate(candidate) || !admission.isApproved() {
		return ErrContextRejected
	}
	return nil
}

type InvocationLimits struct {
	MaxRequestsPerMinute        int64
	MaxConcurrentInvocations    int64
	MaxInvocationDurationMillis int64
	MaxOutputTokensPerMinute    int64
}

func (limits InvocationLimits) hasValidRateLimit() bool {
	return limits.MaxRequestsPerMinute >= 1 && limits.MaxRequestsPerMinute <= 100_000
}

func (limits InvocationLimits) hasValidConcurrencyLimit() bool {
	return limits.MaxConcurrentInvocations >= 1 && limits.MaxConcurrentInvocations <= 1_000
}

func (limits InvocationLimits) hasValidDurationLimit() bool {
	return limits.MaxInvocationDurationMillis >= 1_000 && limits.MaxInvocationDurationMillis <= int64((5*time.Minute)/time.Millisecond)
}

func (limits InvocationLimits) hasValidTokenRateLimit() bool {
	return limits.MaxOutputTokensPerMinute >= 0 && limits.MaxOutputTokensPerMinute <= 100_000_000
}

func (limits InvocationLimits) Validate() error {
	if !limits.hasValidRateLimit() || !limits.hasValidConcurrencyLimit() ||
		!limits.hasValidDurationLimit() || !limits.hasValidTokenRateLimit() {
		return ErrInvalidRequest
	}
	return nil
}

func (limits InvocationLimits) IsValid() bool {
	return limits.Validate() == nil
}

func (limits InvocationLimits) LeaseDuration() time.Duration {
	if limits.Validate() != nil {
		return 0
	}
	return time.Duration(limits.MaxInvocationDurationMillis)*time.Millisecond + 30*time.Second
}

type InvocationLimitRequest struct {
	TenantID              string
	RequestID             string
	RouteKey              string
	RouteRevision         string
	RequestedOutputTokens int64
	Limits                InvocationLimits
}

func (request InvocationLimitRequest) Validate() error {
	for _, value := range []string{request.TenantID, request.RequestID, request.RouteKey, request.RouteRevision} {
		if !safeValue(value, 256) {
			return ErrInvalidRequest
		}
	}
	if request.RequestedOutputTokens < 0 {
		return ErrInvalidRequest
	}
	if err := request.Limits.Validate(); err != nil {
		return err
	}
	if request.Limits.MaxOutputTokensPerMinute > 0 && request.RequestedOutputTokens <= 0 {
		return ErrInvalidRequest
	}
	return nil
}

type InvocationLimitWindowState struct {
	TenantID        string
	RouteKey        string
	WindowStartedAt time.Time
	RequestCount    int64
	TokenCount      int64
	ActivePermits   int64
}

type InvocationPermit struct {
	TenantID      string
	RequestID     string
	RouteKey      string
	RouteRevision string
	AcquiredAt    time.Time
	ExpiresAt     time.Time
}

func (permit InvocationPermit) Validate() error {
	for _, value := range []string{permit.TenantID, permit.RequestID, permit.RouteKey, permit.RouteRevision} {
		if !safeValue(value, 256) {
			return ErrInvalidRequest
		}
	}
	if permit.AcquiredAt.IsZero() || !permit.ExpiresAt.After(permit.AcquiredAt) || permit.ExpiresAt.Sub(permit.AcquiredAt) > 6*time.Minute {
		return ErrInvalidRequest
	}
	return nil
}

type UsageAdmission struct {
	RequestID       string
	Allowed         bool
	Reason          string
	AdmissionDigest string
}

func (admission UsageAdmission) isApprovedFor(requestID string) bool {
	return admission.RequestID == requestID && admission.Allowed && admission.Reason == "allowed"
}

func (admission UsageAdmission) Validate(requestID string) error {
	if !admission.isApprovedFor(requestID) || !validHexDigest(admission.AdmissionDigest) {
		return ErrForbidden
	}
	return nil
}

type PricingSnapshot struct {
	PricingRevision                    string
	Currency                           string
	InputProviderMicrosPerMillion      int64
	OutputProviderMicrosPerMillion     int64
	CacheReadProviderMicrosPerMillion  int64
	CacheWriteProviderMicrosPerMillion int64
	InputCreditUnitsPerMillion         int64
	OutputCreditUnitsPerMillion        int64
	CacheReadCreditUnitsPerMillion     int64
	CacheWriteCreditUnitsPerMillion    int64
}

func (pricing PricingSnapshot) hasSupportedCurrency() bool {
	return pricing.Currency == "USD" || pricing.Currency == "CNY"
}

func (pricing PricingSnapshot) Validate() error {
	if !safeValue(pricing.PricingRevision, 200) || !pricing.hasSupportedCurrency() {
		return ErrInvalidRequest
	}
	for _, value := range []int64{
		pricing.InputProviderMicrosPerMillion, pricing.OutputProviderMicrosPerMillion,
		pricing.CacheReadProviderMicrosPerMillion, pricing.CacheWriteProviderMicrosPerMillion,
		pricing.InputCreditUnitsPerMillion, pricing.OutputCreditUnitsPerMillion,
		pricing.CacheReadCreditUnitsPerMillion, pricing.CacheWriteCreditUnitsPerMillion,
	} {
		if value < 0 {
			return ErrInvalidRequest
		}
	}
	if pricing.OutputCreditUnitsPerMillion == 0 {
		return ErrInvalidRequest
	}
	return nil
}

func (pricing PricingSnapshot) IsValid() bool {
	return pricing.Validate() == nil
}

type AdmissionRequest struct {
	RequestID             string
	TenantID              string
	UserID                string
	OrgIDs                []string
	RoleIDs               []string
	RuntimeID             string
	RouteKey              string
	RouteRevision         string
	ConnectionKey         string
	ConnectionRevision    string
	Protocol              Protocol
	Provider              string
	ProviderModel         string
	RequestedOutputTokens int64
	Pricing               PricingSnapshot
}

func (request AdmissionRequest) Validate() error {
	for _, value := range []string{
		request.RequestID, request.TenantID, request.UserID, request.RuntimeID,
		request.RouteKey, request.RouteRevision, request.ConnectionKey, request.ConnectionRevision,
		request.Provider, request.ProviderModel,
	} {
		if !safeValue(value, 256) {
			return ErrInvalidRequest
		}
	}
	if !request.Protocol.Valid() || request.RequestedOutputTokens <= 0 || request.Pricing.Validate() != nil {
		return ErrInvalidRequest
	}
	return nil
}

type InvocationAttempt struct {
	RequestID             string
	TenantID              string
	UserID                string
	RuntimeID             string
	AuthorizationRevision string
	RouteKey              string
	RouteRevision         string
	ConnectionKey         string
	ConnectionRevision    string
	PricingRevision       string
	Protocol              Protocol
	Provider              string
	Model                 string
	RequestedOutputTokens int64
	Streaming             bool
	AdmissionDigest       string
}

type InvocationCompletion struct {
	TenantID            string
	RequestID           string
	ReachedProvider     bool
	HTTPStatus          int
	InputTokens         int64
	OutputTokens        int64
	CacheReadTokens     int64
	CacheCreationTokens int64
	UsageSource         string
	UsageTrusted        bool
	ProviderReference   string
	Outcome             string
	ErrorClass          string
	FirstTokenMillis    int64
	DurationMillis      int64
	Streaming           bool
	StreamStarted       bool
	StreamCompleted     bool
	OccurredAt          time.Time
}

type SettlementEnvelope struct {
	Attempt         InvocationAttempt
	Completion      InvocationCompletion
	DeliveryAttempt int64
	Traceparent     string
	QueueWaitMillis int64
}

type SettlementEvidence struct {
	TenantID           string
	RequestID          string
	RouteKey           string
	RouteRevision      string
	ConnectionKey      string
	ConnectionRevision string
	PricingRevision    string
	Protocol           Protocol
	Provider           string
	ProviderModel      string
	Outcome            string
	ReachedProvider    bool
	UsageSource        string
	UsageTrusted       bool
	InputTokens        int64
	OutputTokens       int64
	CacheReadTokens    int64
	CacheWriteTokens   int64
	HTTPStatus         int
	ErrorClass         string
	ProviderReference  string
	FirstTokenMillis   int64
	DurationMillis     int64
	Streaming          bool
	StreamStarted      bool
	StreamCompleted    bool
	OccurredAt         time.Time
	Traceparent        string
	DeliveryAttempt    int64
	QueueWaitMillis    int64
}

func (evidence SettlementEvidence) hasNonNegativeCacheTokens() bool {
	return evidence.CacheReadTokens >= 0 && evidence.CacheWriteTokens >= 0
}

func (evidence SettlementEvidence) hasNonNegativeTokens() bool {
	return evidence.InputTokens >= 0 && evidence.OutputTokens >= 0 && evidence.hasNonNegativeCacheTokens()
}

func (evidence SettlementEvidence) hasValidHTTPStatus() bool {
	return evidence.HTTPStatus >= 0 && evidence.HTTPStatus <= 599
}

func (evidence SettlementEvidence) hasValidOptionalMetadata() bool {
	return safeOptionalValue(evidence.ErrorClass, 128) && safeOptionalValue(evidence.ProviderReference, 256)
}

func (evidence SettlementEvidence) hasValidTiming() bool {
	return evidence.FirstTokenMillis >= 0 && evidence.DurationMillis >= 0 && evidence.FirstTokenMillis <= evidence.DurationMillis
}

func (evidence SettlementEvidence) hasValidReachedUsage() bool {
	return (evidence.UsageSource == "provider_response" || evidence.UsageSource == "unavailable") &&
		evidence.UsageTrusted == (evidence.UsageSource == "provider_response")
}

func (evidence SettlementEvidence) hasZeroCacheTokens() bool {
	return evidence.CacheReadTokens == 0 && evidence.CacheWriteTokens == 0
}

func (evidence SettlementEvidence) hasZeroTokens() bool {
	return evidence.InputTokens == 0 && evidence.OutputTokens == 0 && evidence.hasZeroCacheTokens()
}

func (evidence SettlementEvidence) hasEmptyUnreachedUsage() bool {
	return !evidence.UsageTrusted && evidence.UsageSource == "not_reached"
}

func (evidence SettlementEvidence) hasEmptyUnreachedProviderResponse() bool {
	return evidence.ProviderReference == "" && evidence.FirstTokenMillis == 0
}

func (evidence SettlementEvidence) hasStreamActivity() bool {
	return evidence.StreamStarted || evidence.StreamCompleted
}

func (evidence SettlementEvidence) hasValidUnreachedState() bool {
	return evidence.HTTPStatus == 0 &&
		evidence.hasZeroTokens() &&
		evidence.hasEmptyUnreachedUsage() &&
		evidence.hasEmptyUnreachedProviderResponse() &&
		!evidence.hasStreamActivity()
}

func (evidence SettlementEvidence) hasValidStreamLifecycle() bool {
	return (evidence.Streaming || !evidence.hasStreamActivity()) && (!evidence.StreamCompleted || evidence.StreamStarted)
}

func (evidence SettlementEvidence) Validate() error {
	for _, value := range []string{
		evidence.TenantID, evidence.RequestID, evidence.RouteKey, evidence.RouteRevision,
		evidence.ConnectionKey, evidence.ConnectionRevision, evidence.PricingRevision,
		evidence.Provider, evidence.ProviderModel, evidence.Outcome,
	} {
		if !safeValue(value, 256) {
			return ErrInvalidRequest
		}
	}
	if !evidence.Protocol.Valid() || !evidence.hasNonNegativeTokens() || !evidence.hasValidHTTPStatus() ||
		!evidence.hasValidOptionalMetadata() || !evidence.hasValidTiming() || evidence.OccurredAt.IsZero() {
		return ErrInvalidRequest
	}
	if evidence.ReachedProvider {
		if !evidence.hasValidReachedUsage() {
			return ErrInvalidRequest
		}
	} else if !evidence.hasValidUnreachedState() {
		return ErrInvalidRequest
	}
	if !evidence.hasValidStreamLifecycle() {
		return ErrInvalidRequest
	}
	return nil
}

func (envelope SettlementEnvelope) matchesAttemptAndCompletion() bool {
	return envelope.Attempt.Streaming == envelope.Completion.Streaming &&
		envelope.Attempt.TenantID == envelope.Completion.TenantID &&
		envelope.Attempt.RequestID == envelope.Completion.RequestID
}

func (envelope SettlementEnvelope) Evidence() (SettlementEvidence, error) {
	if !envelope.Attempt.IsValid() || !envelope.Completion.IsValid() || !envelope.matchesAttemptAndCompletion() {
		return SettlementEvidence{}, ErrInvalidRequest
	}
	return SettlementEvidence{
		TenantID: envelope.Attempt.TenantID, RequestID: envelope.Attempt.RequestID,
		RouteKey: envelope.Attempt.RouteKey, RouteRevision: envelope.Attempt.RouteRevision,
		ConnectionKey: envelope.Attempt.ConnectionKey, ConnectionRevision: envelope.Attempt.ConnectionRevision,
		PricingRevision: envelope.Attempt.PricingRevision, Protocol: envelope.Attempt.Protocol,
		Provider: envelope.Attempt.Provider, ProviderModel: envelope.Attempt.Model, Outcome: envelope.Completion.Outcome,
		ReachedProvider: envelope.Completion.ReachedProvider, UsageSource: envelope.Completion.UsageSource,
		UsageTrusted: envelope.Completion.UsageTrusted, InputTokens: envelope.Completion.InputTokens,
		OutputTokens: envelope.Completion.OutputTokens, CacheReadTokens: envelope.Completion.CacheReadTokens,
		CacheWriteTokens: envelope.Completion.CacheCreationTokens, HTTPStatus: envelope.Completion.HTTPStatus,
		ErrorClass: envelope.Completion.ErrorClass, ProviderReference: envelope.Completion.ProviderReference,
		FirstTokenMillis: envelope.Completion.FirstTokenMillis, DurationMillis: envelope.Completion.DurationMillis,
		Streaming: envelope.Completion.Streaming, StreamStarted: envelope.Completion.StreamStarted,
		StreamCompleted: envelope.Completion.StreamCompleted,
		OccurredAt:      envelope.Completion.OccurredAt,
		Traceparent:     envelope.Traceparent,
		DeliveryAttempt: envelope.DeliveryAttempt,
		QueueWaitMillis: envelope.QueueWaitMillis,
	}, nil
}

type SecretUseRequest struct {
	TenantID           string
	UserID             string
	RuntimeID          string
	WorkspaceID        string
	SecretID           string
	GrantID            string
	RouteKey           string
	RouteRevision      string
	ConnectionKey      string
	ConnectionRevision string
	Purpose            string
}

func (request SecretUseRequest) Validate() error {
	for _, value := range []string{
		request.TenantID, request.UserID,
		request.SecretID, request.GrantID, request.RouteKey,
		request.RouteRevision, request.ConnectionKey, request.ConnectionRevision,
	} {
		if !ValidConfigurationIdentifier(value) {
			return ErrCredentialUnavailable
		}
	}
	if request.Purpose == "model_discovery" && request.WorkspaceID == "" && request.RuntimeID == "" && request.RouteKey == request.ConnectionKey && request.RouteRevision == request.ConnectionRevision && strings.HasPrefix(request.ConnectionRevision, "sha256:") && len(request.ConnectionRevision) == 71 {
		return nil
	}
	if request.Purpose != "native_model_provider" || !ValidConfigurationIdentifier(request.RuntimeID) || !ValidConfigurationIdentifier(request.WorkspaceID) {
		return ErrCredentialUnavailable
	}
	return nil
}

type ProviderRequest struct {
	RequestID      string
	Protocol       Protocol
	Method         string
	ProviderPath   string
	RawQuery       string
	Headers        map[string][]string
	Body           []byte
	Upstream       string
	UpstreamModel  string
	AuthScheme     string
	AuthHeaderName string
	Credential     *SecretValue
	Streaming      bool
}

type ProviderStreamMetadata struct {
	HTTPStatus        int
	Headers           map[string][]string
	ProviderReference string
}

type ProviderResult struct {
	ReachedProvider     bool
	HTTPStatus          int
	Headers             map[string][]string
	Body                []byte
	InputTokens         int64
	OutputTokens        int64
	CacheReadTokens     int64
	CacheCreationTokens int64
	UsageSource         string
	UsageTrusted        bool
	ProviderReference   string
	FirstTokenMillis    int64
	DurationMillis      int64
	Streaming           bool
	StreamStarted       bool
	StreamCompleted     bool
}

func (result ProviderResult) hasNonNegativePrimaryTokens() bool {
	return result.InputTokens >= 0 && result.OutputTokens >= 0
}

func (result ProviderResult) hasNonNegativeCacheTokens() bool {
	return result.CacheReadTokens >= 0 && result.CacheCreationTokens >= 0
}

func (result ProviderResult) HasTrustedUsage() bool {
	return result.UsageTrusted && result.hasNonNegativePrimaryTokens() && result.hasNonNegativeCacheTokens()
}

type InvocationIdentifier string

func (value InvocationIdentifier) IsValid() bool {
	if value == "" || len(value) > 200 {
		return false
	}
	for _, character := range value {
		if asciiRune(character).isAlphaNumeric() || character == '-' || character == '_' || character == '.' {
			continue
		}
		return false
	}
	return true
}

type InvocationPayload []byte

func (payload InvocationPayload) HasValidSize() bool {
	return len(payload) > 0 && int64(len(payload)) <= MaximumRequestBytes
}

type SettlementErrorClass string

func (character asciiRune) isErrorClassSeparator() bool {
	return character == '_' || character == '-'
}

func (character asciiRune) isErrorClassRune() bool {
	return character.isLowerASCII() || character.isDigitASCII() || character.isErrorClassSeparator()
}

func (value SettlementErrorClass) normalized() string {
	return strings.TrimSpace(string(value))
}

func (value SettlementErrorClass) IsValid() bool {
	trimmed := value.normalized()
	if trimmed == "" || len(trimmed) > 128 {
		return false
	}
	for _, character := range trimmed {
		if asciiRune(character).isErrorClassRune() {
			continue
		}
		return false
	}
	return true
}

type SettlementDispatchConfig struct {
	WorkerID      string
	Lease         time.Duration
	Limit         int
	RetryBase     time.Duration
	MaxRetryDelay time.Duration
}

func (config SettlementDispatchConfig) hasValidLease() bool {
	return config.Lease > 0 && config.Lease <= 5*time.Minute
}

func (config SettlementDispatchConfig) hasValidLimit() bool {
	return config.Limit > 0 && config.Limit <= 100
}

func (config SettlementDispatchConfig) hasValidRetrySchedule() bool {
	return config.RetryBase > 0 && config.MaxRetryDelay >= config.RetryBase && config.MaxRetryDelay <= 24*time.Hour
}

func (config SettlementDispatchConfig) Validate() error {
	if !SettlementErrorClass(config.WorkerID).IsValid() || !config.hasValidLease() ||
		!config.hasValidLimit() || !config.hasValidRetrySchedule() {
		return ErrInvalidRequest
	}
	return nil
}

type SecretValue struct {
	value     []byte
	destroyed bool
}

func NewSecretValue(value []byte) (*SecretValue, error) {
	if len(value) == 0 {
		return nil, ErrCredentialUnavailable
	}
	return &SecretValue{value: append([]byte(nil), value...)}, nil
}

func (secret *SecretValue) WithBytes(use func([]byte) error) error {
	if secret == nil || use == nil {
		return ErrCredentialUnavailable
	}
	if secret.destroyed {
		return ErrCredentialUnavailable
	}
	value := append([]byte(nil), secret.value...)
	defer clear(value)
	return use(value)
}

func (secret *SecretValue) Destroy() {
	if secret == nil {
		return
	}
	for index := range secret.value {
		secret.value[index] = 0
	}
	secret.value = nil
	secret.destroyed = true
}

func (secret *SecretValue) Destroyed() bool {
	if secret == nil {
		return true
	}
	return secret.destroyed
}

func (*SecretValue) String() string { return "[redacted]" }

func (*SecretValue) GoString() string { return "[redacted]" }

func Normalize(value string) string { return strings.TrimSpace(value) }

func (protocol Protocol) String() string { return string(protocol) }

func (protocol Protocol) Valid() bool {
	switch protocol {
	case ProtocolOpenAIResponses, ProtocolOpenAIChat, ProtocolAnthropic, ProtocolGoogleGenerateContent:
		return true
	default:
		return false
	}
}

func (protocol Protocol) ProviderPath() string {
	switch protocol {
	case ProtocolOpenAIResponses:
		return "/v1/responses"
	case ProtocolOpenAIChat:
		return "/v1/chat/completions"
	case ProtocolAnthropic:
		return "/v1/messages"
	case ProtocolGoogleGenerateContent:
		return "/v1beta/generateContent"
	default:
		return ""
	}
}

func (principal RuntimePrincipal) String() string {
	return fmt.Sprintf("RuntimePrincipal{tenant=%q,user=%q,runtime=%q}", principal.TenantID, principal.UserID, principal.RuntimeID)
}

func (attempt InvocationAttempt) Validate() error {
	values := []string{
		attempt.RequestID, attempt.TenantID, attempt.UserID, attempt.RuntimeID, attempt.AuthorizationRevision,
		attempt.RouteKey, attempt.RouteRevision, attempt.ConnectionKey, attempt.ConnectionRevision,
		attempt.PricingRevision, attempt.Provider, attempt.Model,
	}
	for _, value := range values {
		if !safeValue(value, 256) {
			return ErrInvalidRequest
		}
	}
	if !attempt.Protocol.Valid() || attempt.RequestedOutputTokens <= 0 || !validHexDigest(attempt.AdmissionDigest) {
		return ErrInvalidRequest
	}
	return nil
}

func (attempt InvocationAttempt) IsValid() bool {
	return attempt.Validate() == nil
}

type hexRune rune

func (character hexRune) isDecimalDigit() bool {
	return character >= '0' && character <= '9'
}

func (character hexRune) isLowerHexLetter() bool {
	return character >= 'a' && character <= 'f'
}

func (character hexRune) isLowerHex() bool {
	return character.isDecimalDigit() || character.isLowerHexLetter()
}

func validHexDigest(value string) bool {
	if len(value) != 64 {
		return false
	}
	for _, character := range value {
		if !hexRune(character).isLowerHex() {
			return false
		}
	}
	return true
}

func (completion InvocationCompletion) hasValidIdentity() bool {
	return safeValue(completion.TenantID, 256) && safeValue(completion.RequestID, 256)
}

func (completion InvocationCompletion) hasValidHTTPStatus() bool {
	return completion.HTTPStatus >= 0 && completion.HTTPStatus <= 599
}

func (completion InvocationCompletion) hasNonNegativePrimaryTokens() bool {
	return completion.InputTokens >= 0 && completion.OutputTokens >= 0
}

func (completion InvocationCompletion) hasNonNegativeCacheTokens() bool {
	return completion.CacheReadTokens >= 0 && completion.CacheCreationTokens >= 0
}

func (completion InvocationCompletion) hasValidOptionalMetadata() bool {
	return safeOptionalValue(completion.ProviderReference, 256) && safeOptionalValue(completion.ErrorClass, 128)
}

func (completion InvocationCompletion) hasValidTiming() bool {
	return completion.FirstTokenMillis >= 0 && completion.DurationMillis >= 0 && completion.FirstTokenMillis <= completion.DurationMillis
}

func (completion InvocationCompletion) hasValidReachedUsage() bool {
	return (completion.UsageSource == "provider_response" || completion.UsageSource == "unavailable") &&
		completion.UsageTrusted == (completion.UsageSource == "provider_response")
}

func (completion InvocationCompletion) hasZeroPrimaryTokens() bool {
	return completion.InputTokens == 0 && completion.OutputTokens == 0
}

func (completion InvocationCompletion) hasZeroCacheTokens() bool {
	return completion.CacheReadTokens == 0 && completion.CacheCreationTokens == 0
}

func (completion InvocationCompletion) hasEmptyUnreachedUsage() bool {
	return !completion.UsageTrusted && completion.UsageSource == "not_reached"
}

func (completion InvocationCompletion) hasEmptyUnreachedProviderResponse() bool {
	return completion.ProviderReference == "" && completion.FirstTokenMillis == 0
}

func (completion InvocationCompletion) hasStreamActivity() bool {
	return completion.StreamStarted || completion.StreamCompleted
}

func (completion InvocationCompletion) hasValidUnreachedState() bool {
	return completion.HTTPStatus == 0 &&
		completion.hasZeroPrimaryTokens() &&
		completion.hasZeroCacheTokens() &&
		completion.hasEmptyUnreachedUsage() &&
		completion.hasEmptyUnreachedProviderResponse() &&
		!completion.hasStreamActivity()
}

func (completion InvocationCompletion) hasValidStreamLifecycle() bool {
	return (completion.Streaming || !completion.hasStreamActivity()) && (!completion.StreamCompleted || completion.StreamStarted)
}

func (completion InvocationCompletion) hasSuccessHTTPStatus() bool {
	return completion.ReachedProvider && completion.HTTPStatus >= 200 && completion.HTTPStatus < 300
}

func (completion InvocationCompletion) hasCompletedRequiredStream() bool {
	return !completion.Streaming || completion.StreamCompleted
}

func (completion InvocationCompletion) Validate() error {
	if !completion.hasValidIdentity() || !completion.hasValidHTTPStatus() ||
		!completion.hasNonNegativePrimaryTokens() || !completion.hasNonNegativeCacheTokens() ||
		!completion.hasValidOptionalMetadata() || !completion.hasValidTiming() || completion.OccurredAt.IsZero() {
		return ErrInvalidRequest
	}
	if completion.ReachedProvider {
		if !completion.hasValidReachedUsage() {
			return ErrInvalidRequest
		}
	} else if !completion.hasValidUnreachedState() {
		return ErrInvalidRequest
	}
	if !completion.hasValidStreamLifecycle() {
		return ErrInvalidRequest
	}
	switch completion.Outcome {
	case "success":
		if !completion.hasSuccessHTTPStatus() || !completion.UsageTrusted || completion.ErrorClass != "" ||
			!completion.hasCompletedRequiredStream() {
			return ErrInvalidRequest
		}
	case "failed":
		if completion.ErrorClass == "" {
			return ErrInvalidRequest
		}
	case "settlement_pending":
		if !completion.hasSuccessHTTPStatus() || completion.UsageTrusted || completion.ErrorClass != "usage_untrusted" ||
			!completion.hasCompletedRequiredStream() {
			return ErrInvalidRequest
		}
	default:
		return ErrInvalidRequest
	}
	return nil
}

func (completion InvocationCompletion) IsValid() bool {
	return completion.Validate() == nil
}

type safeText string

func (value safeText) isNonEmpty(maximum int) bool {
	return value != "" && safeOptionalValue(string(value), maximum)
}

func safeValue(value string, maximum int) bool {
	return safeText(value).isNonEmpty(maximum)
}

func safeOptionalValue(value string, maximum int) bool {
	if len(value) > maximum {
		return false
	}
	for _, character := range value {
		if character < 0x20 || character == 0x7f {
			return false
		}
	}
	return true
}

type headerTokenRune rune

func (character headerTokenRune) isAllowedPunctuation() bool {
	return strings.ContainsRune("!#$%&'*+-.^_`|~", rune(character))
}

func (character headerTokenRune) isAllowed() bool {
	return asciiRune(character).isAlphaNumeric() || character.isAllowedPunctuation()
}

func validAuthenticationHeader(value string) bool {
	if value == "" || len(value) > 200 {
		return false
	}
	for _, character := range value {
		if headerTokenRune(character).isAllowed() {
			continue
		}
		return false
	}
	switch strings.ToLower(value) {
	case "authorization", "x-api-key", "x-goog-api-key", "host", "cookie", "set-cookie", "connection",
		"proxy-authorization", "proxy-authenticate", "transfer-encoding", "upgrade", "forwarded",
		"x-forwarded-for", "x-forwarded-host", "x-forwarded-proto":
		return false
	default:
		return true
	}
}
