package modelgateway

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"time"
)

type InvocationSecurityEventType string

const InvocationSecurityEventRejected InvocationSecurityEventType = "model.invocation_access_rejected"

type InvocationSecurityOutcome string

const InvocationSecurityDenied InvocationSecurityOutcome = "denied"

type InvocationSecurityReason string

const (
	InvocationWorkspaceDenied     InvocationSecurityReason = "workspace_denied"
	InvocationRouteDenied         InvocationSecurityReason = "route_denied"
	InvocationRouteScopeMismatch  InvocationSecurityReason = "route_scope_mismatch"
	InvocationContextDenied       InvocationSecurityReason = "context_denied"
	InvocationUsageDenied         InvocationSecurityReason = "usage_denied"
	InvocationUsageResponseDenied InvocationSecurityReason = "usage_response_denied"
)

type InvocationSecurityEvent struct {
	TenantID                    string
	UserID                      string
	RuntimeID                   string
	Event                       InvocationSecurityEventType
	Outcome                     InvocationSecurityOutcome
	Reason                      InvocationSecurityReason
	AuthorizationRevisionDigest string
	RequestDigest               string
	WorkspaceDigest             string
	RouteDigest                 string
	RouteRevisionDigest         string
	Protocol                    Protocol
	OccurredAt                  time.Time
}

func NewInvocationSecurityEvent(
	principal RuntimePrincipal,
	requestID string,
	workspaceID string,
	routeKey string,
	routeRevision string,
	protocol Protocol,
	reason InvocationSecurityReason,
	occurredAt time.Time,
) (InvocationSecurityEvent, error) {
	event := InvocationSecurityEvent{
		TenantID: principal.TenantID, UserID: principal.UserID, RuntimeID: principal.RuntimeID,
		Event: InvocationSecurityEventRejected, Outcome: InvocationSecurityDenied, Reason: reason,
		AuthorizationRevisionDigest: invocationResourceDigest("authorization-revision", principal.AuthorizationRevision),
		RequestDigest:               invocationResourceDigest("request", requestID),
		WorkspaceDigest:             invocationResourceDigest("workspace", workspaceID),
		RouteDigest:                 invocationResourceDigest("route", routeKey),
		RouteRevisionDigest:         invocationResourceDigest("route-revision", routeRevision),
		Protocol:                    protocol, OccurredAt: occurredAt.UTC(),
	}
	if principal.ValidateInvoke() != nil || event.Validate() != nil {
		return InvocationSecurityEvent{}, ErrInvalidRequest
	}
	return event, nil
}

func (event InvocationSecurityEvent) hasValidSubject() bool {
	return ValidConfigurationIdentifier(event.TenantID) &&
		ValidConfigurationIdentifier(event.UserID) &&
		ValidConfigurationIdentifier(event.RuntimeID)
}

func (event InvocationSecurityEvent) hasValidClassification() bool {
	return event.Event == InvocationSecurityEventRejected &&
		event.Outcome == InvocationSecurityDenied &&
		event.Reason.Valid()
}

func (event InvocationSecurityEvent) Validate() error {
	if !event.hasValidSubject() || !event.hasValidClassification() || !event.Protocol.Valid() || event.OccurredAt.IsZero() {
		return ErrInvalidRequest
	}
	for _, digest := range []string{
		event.AuthorizationRevisionDigest, event.RequestDigest, event.WorkspaceDigest, event.RouteDigest, event.RouteRevisionDigest,
	} {
		if !validHexDigest(digest) {
			return ErrInvalidRequest
		}
	}
	return nil
}

func (reason InvocationSecurityReason) Valid() bool {
	switch reason {
	case InvocationWorkspaceDenied, InvocationRouteDenied, InvocationRouteScopeMismatch, InvocationContextDenied,
		InvocationUsageDenied, InvocationUsageResponseDenied:
		return true
	default:
		return false
	}
}

func (event InvocationSecurityEvent) String() string {
	return fmt.Sprintf(
		"InvocationSecurityEvent{tenant=%q,user=%q,runtime=%q,event=%q,outcome=%q,reason=%q}",
		event.TenantID, event.UserID, event.RuntimeID, event.Event, event.Outcome, event.Reason,
	)
}

func (event InvocationSecurityEvent) GoString() string { return event.String() }

func invocationResourceDigest(kind string, value string) string {
	digest := sha256.Sum256([]byte("praxis-llm-gateway/invocation-security/v1\x00" + kind + "\x00" + value))
	return hex.EncodeToString(digest[:])
}
