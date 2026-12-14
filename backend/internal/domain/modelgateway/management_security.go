package modelgateway

import "time"

const ManagementSecurityEventRejected = "model.management.request_rejected"

type ManagementMethod string

const (
	ManagementMethodGet     ManagementMethod = "GET"
	ManagementMethodPost    ManagementMethod = "POST"
	ManagementMethodHead    ManagementMethod = "HEAD"
	ManagementMethodOptions ManagementMethod = "OPTIONS"
)

func ParseManagementMethod(value string) (ManagementMethod, error) {
	method := ManagementMethod(value)
	if method.Validate() != nil {
		return "", ErrConfigurationInvalid
	}
	return method, nil
}

func (method ManagementMethod) Validate() error {
	switch method {
	case ManagementMethodGet, ManagementMethodPost, ManagementMethodHead, ManagementMethodOptions:
		return nil
	default:
		return ErrConfigurationInvalid
	}
}

type ManagementSecurityEvent struct {
	EventID               string
	Event                 string
	TenantID              string
	UserID                string
	AuthorizationRevision string
	EndpointPolicy        string
	Method                ManagementMethod
	Reason                string
	OriginDigest          string
	OccurredAt            time.Time
}

func (event ManagementSecurityEvent) hasValidIdentity() bool {
	return validHexDigest(event.EventID) &&
		event.Event == ManagementSecurityEventRejected &&
		ValidConfigurationIdentifier(event.EndpointPolicy)
}

func (event ManagementSecurityEvent) hasValidRejectionContext() bool {
	return ValidConfigurationIdentifier(event.Reason) && event.Method.Validate() == nil && !event.OccurredAt.IsZero()
}

func (event ManagementSecurityEvent) hasValidOriginDigest() bool {
	return event.OriginDigest == "" || validHexDigest(event.OriginDigest)
}

func (event ManagementSecurityEvent) hasValidPrincipalBinding() bool {
	if event.TenantID == "" {
		return event.UserID == "" && event.AuthorizationRevision == ""
	}
	return ValidConfigurationIdentifier(event.TenantID) &&
		ValidConfigurationIdentifier(event.UserID) &&
		ValidConfigurationIdentifier(event.AuthorizationRevision)
}

func (event ManagementSecurityEvent) Validate() error {
	if !event.hasValidIdentity() || !event.hasValidRejectionContext() ||
		!event.hasValidOriginDigest() || !event.hasValidPrincipalBinding() {
		return ErrConfigurationInvalid
	}
	return nil
}
