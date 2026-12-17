package modelgateway

import (
	"context"
	"crypto/sha256"
	"errors"
	"fmt"
	"log/slog"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	"github.com/domainry/praxis-llm-gateway/internal/observability"
)

var (
	gatewayTracerOnce sync.Once
	gatewayTracerInst *observability.Tracer
)

func gatewayTracer() *observability.Tracer {
	gatewayTracerOnce.Do(func() {
		if ep := strings.TrimSpace(os.Getenv("OTEL_EXPORTER_OTLP_ENDPOINT")); ep != "" {
			gatewayTracerInst = observability.NewTracer("praxis-llm-gateway", "", "", ep)
		}
	})
	return gatewayTracerInst
}

func extractIncomingSpanContext(headers map[string][]string) (traceID, parentSpanID string) {
	for k, vals := range headers {
		if strings.EqualFold(k, "traceparent") && len(vals) == 1 {
			if sc, ok := observability.ParseTraceparent(vals[0]); ok {
				return sc.TraceID, sc.SpanID
			}
		}
	}
	return observability.NewTraceID(), ""
}

type InvokeCapabilities interface {
	Resolve(context.Context, domain.RuntimePrincipal, string, string) (domain.RouteDecision, error)
	Authorize(context.Context, domain.RuntimePrincipal, string) error
	Inspect(domain.Protocol, string, []byte) (domain.RequestFacts, error)
	BindModel(domain.Protocol, string, []byte, string, string) ([]byte, error)
	Admit(context.Context, domain.AdmissionRequest) (domain.UsageAdmission, error)
	AdmitContext(context.Context, domain.ContextAdmissionRequest) (domain.ContextAdmission, error)
	Begin(context.Context, domain.InvocationAttempt) error
	Complete(context.Context, domain.InvocationCompletion) error
	RecordInvocationSecurityEvent(context.Context, domain.InvocationSecurityEvent) error
	Acquire(context.Context, domain.InvocationLimitRequest) (domain.InvocationPermit, error)
	Release(context.Context, domain.InvocationPermit) error
	Use(context.Context, domain.SecretUseRequest) (*domain.SecretValue, error)
	Forward(context.Context, domain.ProviderRequest, ProviderStreamCapabilities) (domain.ProviderResult, error)
	Now() time.Time
}

type ProviderStreamCapabilities interface {
	Open(context.Context, domain.ProviderStreamMetadata) error
	Write(context.Context, []byte) error
}

type InvokeInput struct {
	PlaygroundPrompt string
	Principal        domain.RuntimePrincipal
	RequestID        string
	WorkspaceID      string
	RouteKey         string
	RouteRevision    string
	Protocol         domain.Protocol
	Method           string
	ProviderPath     string
	RawQuery         string
	Headers          map[string][]string
	Body             []byte
	StreamSink       ProviderStreamCapabilities
}

func Invoke(
	ctx context.Context,
	capabilities InvokeCapabilities,
	input InvokeInput,
) (domain.ProviderResult, error) {
	input = normalizeInput(input)
	if ctx == nil || capabilities == nil {
		return domain.ProviderResult{}, domain.ErrForbidden
	}
	if err := validateInput(input); err != nil {
		return domain.ProviderResult{}, err
	}
	if err := capabilities.Authorize(ctx, input.Principal, input.WorkspaceID); err != nil {
		return rejectBeforeInvocation(ctx, capabilities, input, domain.InvocationWorkspaceDenied, domain.ErrForbidden)
	}
	route, err := capabilities.Resolve(ctx, input.Principal, input.RouteKey, input.RouteRevision)
	if err != nil {
		return rejectBeforeInvocation(ctx, capabilities, input, domain.InvocationRouteDenied, err)
	}
	if err := validateRoute(input, route); err != nil {
		return rejectBeforeInvocation(ctx, capabilities, input, domain.InvocationRouteScopeMismatch, err)
	}
	// M01: Enforce per-model authorization BEFORE reading secrets, calling upstream, or billing usage.
	if allowed, _ := route.RoutingPolicy.EvaluateModelAccess(domain.ModelSubjectContext{
		TenantID:       input.Principal.TenantID,
		UserID:         input.Principal.UserID,
		OrgIDs:         input.Principal.OrgIDs,
		AncestorOrgIDs: input.Principal.AncestorOrgIDs,
		Roles:          input.Principal.Roles,
	}, capabilities.Now().UTC().UnixMilli()); !allowed {
		return rejectBeforeInvocation(ctx, capabilities, input, domain.InvocationRouteDenied, domain.ErrForbidden)
	}
	facts, err := capabilities.Inspect(input.Protocol, input.ProviderPath, input.Body)
	if err != nil || (facts.Streaming && input.StreamSink == nil) || !facts.MatchesRoute(route) {
		return domain.ProviderResult{}, domain.ErrInvalidRequest
	}
	if input.Principal.Type == domain.PrincipalPlayground {
		digest := fmt.Sprintf("%x", sha256.Sum256([]byte(input.PlaygroundPrompt)))
		facts.Contexts = append(facts.Contexts, domain.ContextCandidate{ContextID: "prompt-" + input.RequestID, Source: domain.ContextPlayground, MediaType: "text/plain", Content: input.PlaygroundPrompt, Digest: digest})
	}
	for _, candidate := range facts.Contexts {
		var actor *domain.PlaygroundActor
		if candidate.Source == domain.ContextPlayground {
			actor = &domain.PlaygroundActor{UserID: input.Principal.UserID}
			if len(input.Principal.OrgIDs) > 0 {
				actor.OrganizationID = input.Principal.OrgIDs[0]
			}
			if len(input.Principal.Roles) > 0 {
				actor.RoleKey = input.Principal.Roles[0]
			}
		}
		admission, admitErr := capabilities.AdmitContext(ctx, domain.ContextAdmissionRequest{
			TenantID: input.Principal.TenantID, RuntimeID: input.Principal.RuntimeID,
			WorkspaceID: input.WorkspaceID, RequestID: input.RequestID,
			RouteKey: route.RouteKey, RouteRevision: route.RouteRevision, Candidate: candidate, Actor: actor,
		})
		if admitErr != nil || admission.Validate(candidate) != nil {
			return rejectBeforeInvocation(ctx, capabilities, input, domain.InvocationContextDenied, domain.ErrContextRejected)
		}
	}
	plan := route.ExecutionPlan(input.RequestID, input.Principal.UserID)
	history := historyOf(capabilities)
	if route.RoutingPolicy.Adaptive() && plan[0].Role == "primary" {
		plan, _ = history.rank(route, plan, capabilities.Now())
		if len(plan) == 0 {
			return domain.ProviderResult{}, domain.ErrRouteUnavailable
		}
	} else {
		plan = history.filterHealthy(route, plan, capabilities.Now())
	}
	primary := plan[0]
	// Admission fixes pricing for this request. A different price requires fresh admission.
	if route.RoutingPolicy.Adaptive() {
		retry := plan[:1]
		for _, candidate := range plan[1:] {
			if candidate.Pricing == primary.Pricing {
				retry = append(retry, candidate)
			}
		}
		plan = retry
	}

	providerBody, err := capabilities.BindModel(input.Protocol, input.ProviderPath, input.Body, route.RouteKey, primary.UpstreamModel)
	if err != nil || len(providerBody) == 0 || int64(len(providerBody)) > route.MaxRequestBytes {
		clear(providerBody)
		return domain.ProviderResult{}, domain.ErrInvalidRequest
	}
	defer clear(providerBody)

	allOrgIDs := make([]string, 0, len(input.Principal.OrgIDs)+len(input.Principal.AncestorOrgIDs))
	allOrgIDs = append(allOrgIDs, input.Principal.OrgIDs...)
	allOrgIDs = append(allOrgIDs, input.Principal.AncestorOrgIDs...)
	admissionRequest := domain.AdmissionRequest{
		RequestID: input.RequestID, TenantID: input.Principal.TenantID, UserID: input.Principal.UserID,
		OrgIDs: allOrgIDs, RoleIDs: input.Principal.Roles,
		RuntimeID: input.Principal.RuntimeID, RouteKey: route.RouteKey, RouteRevision: route.RouteRevision,
		ConnectionKey: primary.ConnectionKey, ConnectionRevision: primary.ConnectionRevision,
		Protocol: primary.Protocol, Provider: primary.Provider, ProviderModel: primary.UpstreamModel,
		RequestedOutputTokens: facts.RequestedTokens, Pricing: primary.Pricing,
	}
	admission, err := capabilities.Admit(ctx, admissionRequest)
	if err != nil {
		return rejectBeforeInvocation(ctx, capabilities, input, domain.InvocationUsageDenied, err)
	}
	if admission.Validate(input.RequestID) != nil {
		return rejectBeforeInvocation(ctx, capabilities, input, domain.InvocationUsageResponseDenied, domain.ErrForbidden)
	}
	attempt := domain.InvocationAttempt{
		RequestID: input.RequestID, TenantID: input.Principal.TenantID, UserID: input.Principal.UserID,
		RuntimeID: input.Principal.RuntimeID, AuthorizationRevision: input.Principal.AuthorizationRevision,
		RouteKey: route.RouteKey, RouteRevision: route.RouteRevision, ConnectionKey: primary.ConnectionKey,
		ConnectionRevision: primary.ConnectionRevision, PricingRevision: primary.Pricing.PricingRevision,
		Protocol: primary.Protocol, Provider: primary.Provider, Model: primary.UpstreamModel, RequestedOutputTokens: facts.RequestedTokens,
		Streaming: facts.Streaming, AdmissionDigest: admission.AdmissionDigest,
	}
	if err := attempt.Validate(); err != nil {
		return domain.ProviderResult{}, err
	}
	if err := capabilities.Begin(ctx, attempt); err != nil {
		return domain.ProviderResult{}, err
	}
	limits := domain.InvocationLimits{
		MaxRequestsPerMinute: route.MaxRequestsPerMinute, MaxConcurrentInvocations: route.MaxConcurrentInvocations,
		MaxInvocationDurationMillis: route.MaxInvocationDurationMillis,
	}
	permit, err := capabilities.Acquire(ctx, domain.InvocationLimitRequest{
		TenantID: input.Principal.TenantID, RequestID: input.RequestID,
		RouteKey: route.RouteKey, RouteRevision: route.RouteRevision,
		RequestedOutputTokens: facts.RequestedTokens, Limits: limits,
	})
	if err != nil {
		return domain.ProviderResult{}, completeFailure(ctx, capabilities, input.Principal.TenantID, input.RequestID, facts.Streaming, invocationLimitErrorClass(err), err)
	}
	defer releaseInvocationPermit(capabilities, permit)

	var (
		result          domain.ProviderResult
		providerErr     error
		providerContext context.Context
		cancelProvider  context.CancelFunc
	)
	tracer := gatewayTracer()
	invokeStarted := time.Now().UTC()
	traceID, edgeParentSpanID := "", ""
	routeSpanID := ""
	if tracer != nil {
		traceID, edgeParentSpanID = extractIncomingSpanContext(input.Headers)
		routeSpanID = observability.NewSpanID()
	}
	attemptsExecuted := 0
	for index, candidate := range plan {
		attemptsExecuted++
		bodyForCandidate := providerBody
		var fallbackBody []byte
		if index > 0 {
			fallbackBody, err = capabilities.BindModel(input.Protocol, input.ProviderPath, input.Body, route.RouteKey, candidate.UpstreamModel)
			if err != nil || len(fallbackBody) == 0 || int64(len(fallbackBody)) > route.MaxRequestBytes {
				clear(fallbackBody)
				providerErr = domain.ErrInvalidRequest
				break
			}
			bodyForCandidate = fallbackBody
		}
		credential, credErr := capabilities.Use(ctx, domain.SecretUseRequest{
			TenantID: input.Principal.TenantID, UserID: input.Principal.UserID,
			RuntimeID: input.Principal.RuntimeID, WorkspaceID: input.WorkspaceID,
			SecretID: candidate.CredentialSecretID, GrantID: candidate.CredentialGrantID,
			RouteKey: route.RouteKey, RouteRevision: route.RouteRevision, ConnectionKey: candidate.ConnectionKey,
			ConnectionRevision: candidate.ConnectionRevision, Purpose: candidate.CredentialPurpose,
		})
		if credErr != nil {
			if ctx.Err() == nil {
				history.record(route, candidate, capabilities.Now(), 0, true)
			}
			clear(fallbackBody)
			if index+1 < len(plan) && ctx.Err() == nil && domain.ShouldFailoverTo(plan[index+1], 0, false, true) {
				continue
			}
			return domain.ProviderResult{}, completeFailure(ctx, capabilities, input.Principal.TenantID, input.RequestID, facts.Streaming, "credential_unavailable", credErr)
		}
		if cancelProvider != nil {
			cancelProvider()
		}
		providerContext, cancelProvider = context.WithTimeout(ctx, time.Duration(route.MaxInvocationDurationMillis)*time.Millisecond)
		started := time.Now()
		result, providerErr = capabilities.Forward(providerContext, domain.ProviderRequest{
			RequestID: input.RequestID, Protocol: candidate.Protocol, Method: input.Method,
			ProviderPath: input.ProviderPath, RawQuery: input.RawQuery, Headers: cloneHeaders(input.Headers),
			Body: bodyForCandidate, Upstream: candidate.Upstream, UpstreamModel: candidate.UpstreamModel,
			AuthScheme: candidate.AuthScheme, AuthHeaderName: candidate.AuthHeaderName, Credential: credential, Streaming: facts.Streaming,
		}, input.StreamSink)
		credential.Destroy()
		timedOut := errors.Is(providerContext.Err(), context.DeadlineExceeded) || errors.Is(providerErr, context.DeadlineExceeded)
		if tracer != nil {
			tracer.Emit(observability.Span{
				TraceID:      traceID,
				SpanID:       observability.NewSpanID(),
				ParentSpanID: routeSpanID,
				Name:         "llm_gateway.upstream",
				Kind:         3,
				StartTime:    started.UTC(),
				EndTime:      time.Now().UTC(),
				IsError:      providerErr != nil,
				ErrorMessage: func() string {
					if providerErr != nil {
						return providerErr.Error()
					}
					return ""
				}(),
				Attributes: map[string]string{
					"praxis.tenant_id":          input.Principal.TenantID,
					"praxis.route_key":          route.RouteKey,
					"praxis.provider":           candidate.Provider,
					"http.response.status_code": strconv.Itoa(result.HTTPStatus),
					"llm.retry_count":           strconv.Itoa(index),
					"llm.rate_limited":          strconv.FormatBool(result.HTTPStatus == 429),
					"llm.streaming":             strconv.FormatBool(facts.Streaming),
					"llm.stream_started":        strconv.FormatBool(result.StreamStarted),
					"llm.stream_completed":      strconv.FormatBool(result.StreamCompleted),
					"llm.ttft_ms":               strconv.FormatInt(result.FirstTokenMillis, 10),
					"llm.cancelled":             strconv.FormatBool(errors.Is(ctx.Err(), context.Canceled) || errors.Is(providerErr, context.Canceled)),
					"llm.timeout_stage": func() string {
						if timedOut {
							return "upstream_call"
						}
						return "none"
					}(),
				},
			})
		}
		if ctx.Err() == nil && (providerErr == nil || ClassifyUpstreamFailure(result.HTTPStatus, timedOut) == FailureScopeProviderGlobal) {
			history.record(route, candidate, capabilities.Now(), time.Since(started), providerErr != nil)
		}
		clear(fallbackBody)
		if providerErr == nil {
			break
		}
		if index+1 < len(plan) && !result.StreamStarted && ctx.Err() == nil {
			unavailable := errors.Is(providerErr, domain.ErrProviderUnavailable)
			if domain.ShouldFailoverTo(plan[index+1], result.HTTPStatus, timedOut, unavailable) {
				observability.LogBizEvent(ctx, nil, slog.LevelWarn, "praxis-llm-gateway", "llm.upstream.failover", map[string]any{
					"tenant_id":   input.Principal.TenantID,
					"request_id":  input.RequestID,
					"route_key":   route.RouteKey,
					"provider":    candidate.Provider,
					"next_provider": plan[index+1].Provider,
					"http_status": result.HTTPStatus,
					"stage":       "upstream_call",
					"attempt":     index + 1,
					"duration_ms": time.Since(started).Milliseconds(),
					"retryable":   true,
				})
				continue
			}
		}
		observability.LogBizEvent(ctx, nil, slog.LevelError, "praxis-llm-gateway", "llm.invoke.failed", map[string]any{
			"tenant_id":   input.Principal.TenantID,
			"request_id":  input.RequestID,
			"route_key":   route.RouteKey,
			"provider":    candidate.Provider,
			"http_status": result.HTTPStatus,
			"stage":       "upstream_call",
			"error_code":  providerErr.Error(),
			"attempt":     index + 1,
			"duration_ms": time.Since(started).Milliseconds(),
			"retryable":   false,
		})
		break
	}
	if cancelProvider != nil {
		defer cancelProvider()
	}
	occurredAt := capabilities.Now().UTC()
	if occurredAt.IsZero() {
		return domain.ProviderResult{}, completeFailure(ctx, capabilities, input.Principal.TenantID, input.RequestID, facts.Streaming, "clock_unavailable", domain.ErrSettlementPending)
	}
	completion := domain.InvocationCompletion{
		TenantID: input.Principal.TenantID, RequestID: input.RequestID, ReachedProvider: result.ReachedProvider,
		HTTPStatus: result.HTTPStatus, InputTokens: result.InputTokens,
		OutputTokens: result.OutputTokens, CacheReadTokens: result.CacheReadTokens,
		CacheCreationTokens: result.CacheCreationTokens, UsageSource: result.UsageSource, UsageTrusted: result.UsageTrusted,
		ProviderReference: result.ProviderReference, Outcome: "success", FirstTokenMillis: result.FirstTokenMillis,
		DurationMillis: result.DurationMillis, Streaming: result.Streaming, StreamStarted: result.StreamStarted,
		StreamCompleted: result.StreamCompleted, OccurredAt: occurredAt,
	}
	if providerErr != nil {
		completion.Outcome = "failed"
		completion.ErrorClass = providerErrorClass(providerContext, providerErr)
	} else if !trustedUsage(result) {
		completion.Outcome = "settlement_pending"
		completion.ErrorClass = "usage_untrusted"
		providerErr = domain.ErrSettlementPending
	}
	if err := completion.Validate(); err != nil {
		usageSource := "not_reached"
		if result.ReachedProvider {
			usageSource = "unavailable"
		}
		completion = domain.InvocationCompletion{
			TenantID: input.Principal.TenantID, RequestID: input.RequestID,
			ReachedProvider: result.ReachedProvider, HTTPStatus: result.HTTPStatus,
			UsageSource: usageSource, Outcome: "failed", ErrorClass: "provider_response_invalid",
			ProviderReference: result.ProviderReference, DurationMillis: result.DurationMillis,
			Streaming: result.Streaming, StreamStarted: result.StreamStarted, StreamCompleted: result.StreamCompleted, OccurredAt: occurredAt,
		}
		providerErr = domain.ErrProviderResponse
	}
	settlementStarted := time.Now().UTC()
	completeErr := completeInvocation(ctx, capabilities, completion)
	if tracer != nil {
		tracer.Emit(observability.Span{
			TraceID:      traceID,
			SpanID:       observability.NewSpanID(),
			ParentSpanID: routeSpanID,
			Name:         "llm_gateway.usage_settlement",
			Kind:         3,
			StartTime:    settlementStarted,
			EndTime:      time.Now().UTC(),
			IsError:      completeErr != nil,
			ErrorMessage: func() string {
				if completeErr != nil {
					return completeErr.Error()
				}
				return ""
			}(),
			Attributes: map[string]string{
				"praxis.tenant_id":  input.Principal.TenantID,
				"request.id":        input.RequestID,
				"llm.outcome":       completion.Outcome,
				"llm.usage_source":  completion.UsageSource,
				"llm.usage.input_count":  strconv.FormatInt(completion.InputTokens, 10),
				"llm.usage.output_count": strconv.FormatInt(completion.OutputTokens, 10),
			},
		})
		tracer.Emit(observability.Span{
			TraceID:      traceID,
			SpanID:       routeSpanID,
			ParentSpanID: edgeParentSpanID,
			Name:         "llm_gateway.route",
			Kind:         2,
			StartTime:    invokeStarted,
			EndTime:      time.Now().UTC(),
			IsError:      providerErr != nil || completeErr != nil,
			Attributes: map[string]string{
				"praxis.tenant_id": input.Principal.TenantID,
				"praxis.route_key": route.RouteKey,
				"request.id":       input.RequestID,
				"llm.retry_count":  strconv.Itoa(max(0, attemptsExecuted-1)),
				"llm.streaming":    strconv.FormatBool(facts.Streaming),
				"llm.outcome":      completion.Outcome,
			},
		})
	}
	if completeErr != nil {
		return result, errors.Join(domain.ErrSettlementPending, completeErr, providerErr)
	}
	if providerErr != nil {
		return result, providerErr
	}
	return result, nil
}

func rejectBeforeInvocation(
	ctx context.Context,
	capabilities InvokeCapabilities,
	input InvokeInput,
	reason domain.InvocationSecurityReason,
	cause error,
) (domain.ProviderResult, error) {
	event, err := domain.NewInvocationSecurityEvent(
		input.Principal, input.RequestID, input.WorkspaceID, input.RouteKey, input.RouteRevision, input.Protocol, reason, capabilities.Now(),
	)
	if err == nil {
		auditContext, cancel := context.WithTimeout(context.WithoutCancel(ctx), 500*time.Millisecond)
		defer cancel()
		_ = capabilities.RecordInvocationSecurityEvent(auditContext, event)
	}
	return domain.ProviderResult{}, cause
}

func completeFailure(ctx context.Context, capabilities InvokeCapabilities, tenantID, requestID string, streaming bool, class string, cause error) error {
	completionErr := completeInvocation(ctx, capabilities, domain.InvocationCompletion{
		TenantID: tenantID, RequestID: requestID, UsageSource: "not_reached", Outcome: "failed", ErrorClass: class,
		Streaming: streaming, OccurredAt: capabilities.Now().UTC(),
	})
	if completionErr != nil {
		return errors.Join(domain.ErrSettlementPending, completionErr, cause)
	}
	return cause
}

func completeInvocation(ctx context.Context, capabilities InvokeCapabilities, completion domain.InvocationCompletion) error {
	persistContext, cancel := context.WithTimeout(context.WithoutCancel(ctx), 5*time.Second)
	defer cancel()
	return capabilities.Complete(persistContext, completion)
}

func releaseInvocationPermit(capabilities InvokeCapabilities, permit domain.InvocationPermit) {
	releaseContext, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()
	// Lease expiry is the enforcement boundary; a failed eager release can only reduce capacity until expiry.
	_ = capabilities.Release(releaseContext, permit)
}

func invocationLimitErrorClass(err error) string {
	if errors.Is(err, domain.ErrInvocationRateLimited) {
		return "gateway_rate_limited"
	}
	if errors.Is(err, domain.ErrInvocationConcurrency) {
		return "gateway_concurrency_limited"
	}
	return "gateway_limit_unavailable"
}

func providerErrorClass(ctx context.Context, err error) string {
	if errors.Is(ctx.Err(), context.Canceled) || errors.Is(err, context.Canceled) {
		return "provider_canceled"
	}
	if errors.Is(ctx.Err(), context.DeadlineExceeded) || errors.Is(err, context.DeadlineExceeded) {
		return "provider_timeout"
	}
	if errors.Is(err, domain.ErrProviderRejected) {
		return "provider_rejected"
	}
	if errors.Is(err, domain.ErrProviderResponse) {
		return "provider_response_invalid"
	}
	if errors.Is(err, domain.ErrProviderStream) {
		return "provider_stream_interrupted"
	}
	if errors.Is(err, domain.ErrProviderUnavailable) {
		return "provider_unavailable"
	}
	return "provider_failure"
}

func normalizeInput(input InvokeInput) InvokeInput {
	input.RequestID = strings.TrimSpace(input.RequestID)
	input.WorkspaceID = strings.TrimSpace(input.WorkspaceID)
	input.RouteKey = strings.TrimSpace(input.RouteKey)
	input.RouteRevision = strings.TrimSpace(input.RouteRevision)
	input.Method = strings.ToUpper(strings.TrimSpace(input.Method))
	input.ProviderPath = strings.TrimSpace(input.ProviderPath)
	input.RawQuery = strings.TrimSpace(input.RawQuery)
	return input
}

func validateInput(input InvokeInput) error {
	principal := input.Principal
	if principal.ValidateInvoke() != nil || (principal.Type == domain.PrincipalPlayground) != (strings.TrimSpace(input.PlaygroundPrompt) != "") {
		return domain.ErrForbidden
	}
	if !domain.InvocationIdentifier(input.RequestID).IsValid() ||
		!domain.InvocationIdentifier(input.WorkspaceID).IsValid() ||
		!domain.InvocationIdentifier(input.RouteKey).IsValid() ||
		!domain.InvocationIdentifier(input.RouteRevision).IsValid() ||
		!input.Protocol.Valid() ||
		!domain.InvocationPayload(input.Body).HasValidSize() {
		return domain.ErrInvalidRequest
	}
	if input.Method != "POST" || !safeProviderPath(input.ProviderPath) || input.RawQuery != "" {
		return domain.ErrInvalidRequest
	}
	if expectedPath(input.Protocol) != input.ProviderPath || hasForbiddenHeader(input.Headers) || !validJSONContentType(input.Headers) {
		return domain.ErrInvalidRequest
	}
	return nil
}

func validateRoute(input InvokeInput, route domain.RouteDecision) error {
	if !route.MatchesTarget(input.Principal.TenantID, input.RouteKey, input.RouteRevision, input.Protocol) {
		return domain.ErrRouteUnavailable
	}
	if !safeIdentifier(route.Provider) {
		return domain.ErrRouteUnavailable
	}
	if int64(len(input.Body)) > route.MaxRequestBytes || !containsFold(route.AllowedMethods, input.Method) || !allowedPath(route.AllowedPathPrefixes, input.ProviderPath) {
		return domain.ErrRouteUnavailable
	}
	if !domain.ValidProviderOrigin(route.Upstream) {
		return domain.ErrRouteUnavailable
	}
	return nil
}

func expectedPath(protocol domain.Protocol) string {
	return protocol.ProviderPath()
}

func safeProviderPath(path string) bool {
	if !strings.HasPrefix(path, "/") || strings.Contains(path, "\\") {
		return false
	}
	for _, segment := range strings.Split(path, "/") {
		if segment == "." || segment == ".." {
			return false
		}
	}
	return true
}

func safeIdentifier(value string) bool {
	return domain.InvocationIdentifier(value).IsValid()
}

func allowedPath(prefixes []string, path string) bool {
	for _, prefix := range prefixes {
		prefix = strings.TrimRight(strings.TrimSpace(prefix), "/")
		if prefix != "" && (path == prefix || strings.HasPrefix(path, prefix+"/")) {
			return true
		}
	}
	return false
}

func containsFold(values []string, expected string) bool {
	for _, value := range values {
		if strings.EqualFold(strings.TrimSpace(value), expected) {
			return true
		}
	}
	return false
}

func hasForbiddenHeader(headers map[string][]string) bool {
	for name := range headers {
		if forbiddenHeader(name) {
			return true
		}
	}
	return false
}

func validJSONContentType(headers map[string][]string) bool {
	var values []string
	for name, candidates := range headers {
		if strings.EqualFold(strings.TrimSpace(name), "content-type") {
			values = append(values, candidates...)
		}
	}
	if len(values) != 1 {
		return false
	}
	return strings.EqualFold(strings.TrimSpace(values[0]), "application/json")
}

func forbiddenHeader(name string) bool {
	switch strings.ToLower(strings.TrimSpace(name)) {
	case "authorization", "proxy-authorization", "cookie", "set-cookie", "host", "connection", "upgrade", "transfer-encoding", "forwarded", "x-forwarded-for", "x-forwarded-host", "x-forwarded-proto", "x-api-key", "x-goog-api-key":
		return true
	default:
		return false
	}
}

func cloneHeaders(headers map[string][]string) map[string][]string {
	cloned := make(map[string][]string, len(headers))
	for name, values := range headers {
		cloned[name] = append([]string(nil), values...)
	}
	return cloned
}

func trustedUsage(result domain.ProviderResult) bool {
	return result.HasTrustedUsage()
}
