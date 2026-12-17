package modelgateway

import (
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"math"
	"net"
	"net/url"
	"os"
	"strconv"
	"strings"
	"time"
)

const (
	CapabilityConnectionManage = "model.connection.manage"
	CapabilityCatalogRead      = "model.catalog.read"
	CapabilityPricingManage    = "model.pricing.manage"
	CapabilityRouteManage      = "model.route.manage"
)

const (
	OperationConnectionPublish = "model.connection.publish"
	OperationConnectionRevoke  = "model.connection.revoke"
	OperationPricingPublish    = "model.pricing.publish"
	OperationPricingRetire     = "model.pricing.retire"
	OperationRoutePublish      = "model.route.publish"
	OperationRouteDisable      = "model.route.disable"
	GatewayAudience            = "praxis-llm-gateway"
)

var (
	ErrConfigurationInvalid     = errors.New("model configuration is invalid")
	ErrConfigurationConflict    = errors.New("model configuration conflicts with existing state")
	ErrConfigurationUnavailable = errors.New("model configuration is unavailable")
)

type ManagementPrincipal struct {
	TenantID              string
	SubjectID             string
	AuthorizationRevision string
	Capabilities          map[string]struct{}
}

type CatalogPrincipal struct {
	TenantID              string
	SubjectID             string
	AuthorizationRevision string
	OrgIDs                []string
	AncestorOrgIDs        []string
	Roles                 []string
	Capabilities          map[string]struct{}
}

func (principal CatalogPrincipal) Validate() error {
	if !ValidConfigurationIdentifier(principal.TenantID) ||
		!ValidConfigurationIdentifier(principal.SubjectID) ||
		!ValidConfigurationIdentifier(principal.AuthorizationRevision) {
		return ErrForbidden
	}
	if _, allowed := principal.Capabilities[CapabilityCatalogRead]; !allowed {
		return ErrForbidden
	}
	return nil
}

type ConfigurationMutation struct {
	MutationID    string
	Operation     string
	CommandDigest string
	Principal     ManagementPrincipal
}

type ConfigurationIdentifier string

func (value ConfigurationIdentifier) IsValid() bool {
	return ValidConfigurationIdentifier(string(value))
}

type RevisionNumber int64

func (revision RevisionNumber) IsExisting() bool {
	return revision >= 1 && revision < math.MaxInt64
}

func newConfigurationMutation(
	principal ManagementPrincipal,
	capability, operation, mutationID, resourceDigest string,
) (ConfigurationMutation, error) {
	mutationID = strings.TrimSpace(mutationID)
	if !principal.IsAuthorized(capability) || !ValidConfigurationIdentifier(mutationID) ||
		!ValidConfigurationIdentifier(operation) || !validHexDigest(resourceDigest) {
		return ConfigurationMutation{}, ErrForbidden
	}
	return ConfigurationMutation{
		MutationID: mutationID, Operation: operation,
		CommandDigest: ConfigurationMutationFingerprint(principal, resourceDigest),
		Principal:     principal,
	}, nil
}

func NewConnectionConfigurationMutation(
	principal ManagementPrincipal,
	mutationID string,
	connection ProviderConnectionRevision,
) (ConfigurationMutation, error) {
	return newConfigurationMutation(
		principal, CapabilityConnectionManage, OperationConnectionPublish, mutationID,
		ConnectionConfigurationFingerprint(connection),
	)
}

func NewPricingConfigurationMutation(
	principal ManagementPrincipal,
	mutationID string,
	pricing PricingRevisionRecord,
) (ConfigurationMutation, error) {
	return newConfigurationMutation(
		principal, CapabilityPricingManage, OperationPricingPublish, mutationID,
		PricingConfigurationFingerprint(pricing),
	)
}

func NewPricingRetireMutation(
	principal ManagementPrincipal,
	mutationID, pricingRevision string,
	expectedRevision int64,
) (ConfigurationMutation, error) {
	if expectedRevision < 1 || expectedRevision == math.MaxInt64 {
		return ConfigurationMutation{}, ErrConfigurationInvalid
	}
	return newConfigurationMutation(
		principal, CapabilityPricingManage, OperationPricingRetire, mutationID,
		PricingRetireFingerprint(principal.TenantID, pricingRevision, expectedRevision),
	)
}

func NewConnectionRevokeMutation(
	principal ManagementPrincipal,
	mutationID, connectionKey, connectionRevision string,
	expectedRevision int64,
) (ConfigurationMutation, error) {
	if expectedRevision < 1 || expectedRevision == math.MaxInt64 {
		return ConfigurationMutation{}, ErrConfigurationInvalid
	}
	return newConfigurationMutation(
		principal, CapabilityConnectionManage, OperationConnectionRevoke, mutationID,
		ConnectionRevokeFingerprint(principal.TenantID, connectionKey, connectionRevision, expectedRevision),
	)
}

func NewRouteConfigurationMutation(
	principal ManagementPrincipal,
	mutationID string,
	route RouteDefinition,
	expectedRevision int64,
) (ConfigurationMutation, error) {
	if expectedRevision < 0 || expectedRevision == math.MaxInt64 || route.Revision != expectedRevision+1 {
		return ConfigurationMutation{}, ErrConfigurationInvalid
	}
	return newConfigurationMutation(
		principal, CapabilityRouteManage, OperationRoutePublish, mutationID,
		RouteConfigurationFingerprint(route, expectedRevision),
	)
}

func NewRouteDisableMutation(
	principal ManagementPrincipal,
	mutationID, routeKey, disabledRouteRevision string,
	expectedRevision int64,
) (ConfigurationMutation, error) {
	if expectedRevision < 1 || expectedRevision == math.MaxInt64 {
		return ConfigurationMutation{}, ErrConfigurationInvalid
	}
	return newConfigurationMutation(
		principal, CapabilityRouteManage, OperationRouteDisable, mutationID,
		RouteDisableFingerprint(principal.TenantID, routeKey, disabledRouteRevision, expectedRevision),
	)
}

func (mutation ConfigurationMutation) matchesTarget(tenantID, operation string) bool {
	return mutation.Principal.TenantID == tenantID && mutation.Operation == operation
}

func (mutation ConfigurationMutation) hasValidDigests() bool {
	return ValidConfigurationIdentifier(mutation.MutationID) && validHexDigest(mutation.CommandDigest)
}

func (mutation ConfigurationMutation) Validate(tenantID, capability, operation string) error {
	if !mutation.Principal.IsAuthorized(capability) || !mutation.matchesTarget(tenantID, operation) ||
		!mutation.hasValidDigests() {
		return ErrForbidden
	}
	return nil
}

func (mutation ConfigurationMutation) AuditEventID() string {
	if mutation.MutationID == "" || mutation.Operation == "" || mutation.Principal.TenantID == "" {
		return ""
	}
	return ConfigurationFingerprint("audit", mutation.Principal.TenantID, mutation.Operation, mutation.MutationID)
}

func ConfigurationFingerprint(fields ...string) string {
	digest := sha256.New()
	for _, field := range fields {
		_, _ = digest.Write([]byte(strconv.Itoa(len(field))))
		_, _ = digest.Write([]byte{':'})
		_, _ = digest.Write([]byte(field))
		_, _ = digest.Write([]byte{';'})
	}
	return hex.EncodeToString(digest.Sum(nil))
}

type providerOriginURL struct {
	parsed *url.URL
}

func (origin providerOriginURL) hasHTTPSHost() bool {
	return origin.parsed != nil && origin.parsed.Scheme == "https" && origin.parsed.Host != ""
}

func (origin providerOriginURL) hasNoCredentialsOrQuery() bool {
	return origin.parsed.User == nil && origin.parsed.RawQuery == "" && origin.parsed.Fragment == ""
}

func (origin providerOriginURL) hasRootPathOnly() bool {
	return origin.parsed.RawPath == "" && (origin.parsed.Path == "" || origin.parsed.Path == "/")
}

func (origin providerOriginURL) hasDefaultHTTPSPort() bool {
	return origin.parsed.Port() == "" || origin.parsed.Port() == "443"
}

func (origin providerOriginURL) hasValidStructure() bool {
	return origin.hasHTTPSHost() &&
		origin.hasNoCredentialsOrQuery() &&
		origin.hasRootPathOnly() &&
		origin.hasDefaultHTTPSPort()
}

type dnsHost string

func (host dnsHost) isNonLocal() bool {
	return host != "" && host != "localhost"
}

func (host dnsHost) hasDomainSyntax() bool {
	text := string(host)
	return !strings.Contains(text, ":") && strings.Contains(text, ".")
}

func (host dnsHost) isValidCandidate() bool {
	return host.isNonLocal() && host.hasDomainSyntax()
}

type dnsLabel string

func (label dnsLabel) hasValidBounds() bool {
	return label != "" && len(label) <= 63
}

func (label dnsLabel) hasValidEdges() bool {
	return label[0] != '-' && label[len(label)-1] != '-'
}

func (label dnsLabel) hasValidShape() bool {
	return label.hasValidBounds() && label.hasValidEdges()
}

func privateUpstreamsConfigured() bool {
	return strings.EqualFold(strings.TrimSpace(os.Getenv("PRAXIS_MODEL_ALLOW_PRIVATE_UPSTREAMS")), "true") ||
		strings.TrimSpace(os.Getenv("PRAXIS_MODEL_ALLOWED_PRIVATE_HOSTS")) != ""
}

func validPrivateBasePath(p string) bool {
	if p == "" || p == "/" {
		return true
	}
	return strings.HasPrefix(p, "/") && len(p) <= 128 && !strings.Contains(p, "..") && !strings.ContainsAny(p, " \t\r\n?\\#")
}

func ValidProviderOrigin(raw string) bool {
	parsed, err := url.Parse(strings.TrimSpace(raw))
	origin := providerOriginURL{parsed: parsed}
	if err != nil || parsed == nil || parsed.Host == "" || !origin.hasNoCredentialsOrQuery() || parsed.RawPath != "" {
		return false
	}
	if privateUpstreamsConfigured() {
		if parsed.Scheme != "https" && parsed.Scheme != "http" {
			return false
		}
		if !validPrivateBasePath(parsed.Path) {
			return false
		}
		if port := parsed.Port(); port != "" {
			if p, pErr := strconv.Atoi(port); pErr != nil || p < 1 || p > 65535 {
				return false
			}
		}
		host := strings.ToLower(strings.TrimSuffix(parsed.Hostname(), "."))
		if host == "" || len(host) > 253 {
			return false
		}
		if net.ParseIP(host) != nil {
			return true
		}
		for _, segment := range strings.Split(host, ".") {
			if !dnsLabel(segment).hasValidShape() {
				return false
			}
			for _, character := range segment {
				if (character >= 'a' && character <= 'z') || (character >= '0' && character <= '9') || character == '-' {
					continue
				}
				return false
			}
		}
		return true
	}
	if !origin.hasValidStructure() {
		return false
	}
	host := dnsHost(strings.ToLower(strings.TrimSuffix(parsed.Hostname(), ".")))
	if !host.isValidCandidate() {
		return false
	}
	hasLetter := false
	for _, segment := range strings.Split(string(host), ".") {
		label := dnsLabel(segment)
		if !label.hasValidShape() {
			return false
		}
		for _, character := range segment {
			if character >= 'a' && character <= 'z' {
				hasLetter = true
				continue
			}
			if character >= '0' && character <= '9' || character == '-' {
				continue
			}
			return false
		}
	}
	return hasLetter
}

func ConfigurationMutationFingerprint(principal ManagementPrincipal, resourceDigest string) string {
	return ConfigurationFingerprint(
		"mutation", principal.TenantID, principal.SubjectID, principal.AuthorizationRevision, resourceDigest,
	)
}

func ConnectionConfigurationFingerprint(connection ProviderConnectionRevision) string {
	return ConfigurationFingerprint(
		OperationConnectionPublish, connection.TenantID, connection.ConnectionKey,
		connection.ConnectionRevision, connection.Provider, connection.Upstream,
		connection.CredentialSecretID, connection.CredentialGrantID, connection.CredentialPurpose,
		connection.AuthScheme, connection.AuthHeaderName, connection.Status,
		strconv.FormatInt(connection.Revision, 10),
	)
}

func PricingConfigurationFingerprint(pricing PricingRevisionRecord) string {
	value := pricing.Pricing
	return ConfigurationFingerprint(
		OperationPricingPublish, pricing.TenantID, value.PricingRevision, value.Currency,
		strconv.FormatInt(value.InputProviderMicrosPerMillion, 10),
		strconv.FormatInt(value.OutputProviderMicrosPerMillion, 10),
		strconv.FormatInt(value.CacheReadProviderMicrosPerMillion, 10),
		strconv.FormatInt(value.CacheWriteProviderMicrosPerMillion, 10),
		strconv.FormatInt(value.InputCreditUnitsPerMillion, 10),
		strconv.FormatInt(value.OutputCreditUnitsPerMillion, 10),
		strconv.FormatInt(value.CacheReadCreditUnitsPerMillion, 10),
		strconv.FormatInt(value.CacheWriteCreditUnitsPerMillion, 10), pricing.Status,
		strconv.FormatInt(pricing.Revision, 10),
	)
}

func ConnectionRevokeFingerprint(tenantID, connectionKey, connectionRevision string, expectedRevision int64) string {
	return ConfigurationFingerprint(
		OperationConnectionRevoke, tenantID, connectionKey, connectionRevision,
		strconv.FormatInt(expectedRevision, 10),
	)
}

func PricingRetireFingerprint(tenantID, pricingRevision string, expectedRevision int64) string {
	return ConfigurationFingerprint(
		OperationPricingRetire, tenantID, pricingRevision, strconv.FormatInt(expectedRevision, 10),
	)
}

func RouteConfigurationFingerprint(route RouteDefinition, expectedRevision int64) string {
	fields := []string{
		OperationRoutePublish, route.TenantID, route.RouteKey, route.RouteRevision,
		strconv.FormatInt(expectedRevision, 10), strconv.FormatInt(route.Revision, 10),
		route.ConnectionKey, route.ConnectionRevision, route.PricingRevision, string(route.Protocol),
		route.UpstreamModel, strconv.FormatInt(route.MaxRequestBytes, 10),
		strconv.FormatInt(route.MaxOutputTokens, 10), strconv.FormatInt(route.MaxRequestsPerMinute, 10),
		strconv.FormatInt(route.MaxConcurrentInvocations, 10),
		strconv.FormatInt(route.MaxInvocationDurationMillis, 10), route.Status,
	}
	for _, g := range route.Grants {
		fields = append(fields, g.ConnectionKey, g.ConnectionRevision, g.GrantID)
	}
	if !route.RoutingPolicy.IsEmpty() {
		fields = append(fields, route.RoutingPolicy.CanonicalJSON())
	}
	return ConfigurationFingerprint(fields...)
}

func RouteDisableFingerprint(tenantID, routeKey, disabledRouteRevision string, expectedRevision int64) string {
	return ConfigurationFingerprint(
		OperationRouteDisable, tenantID, routeKey, disabledRouteRevision, strconv.FormatInt(expectedRevision, 10),
	)
}

type ModelAuditEvent struct {
	EventID               string
	Event                 string
	PrincipalType         PrincipalType
	TenantID              string
	UserID                string
	RuntimeID             string
	ApplicationKey        string
	Audience              string
	AuthorizationRevision string
	RouteKey              string
	RouteRevision         string
	ConnectionKey         string
	ConnectionRevision    string
	PricingRevision       string
	SecretID              string
	GrantID               string
	Purpose               string
	Result                string
	OccurredAt            time.Time
}

func (event ModelAuditEvent) hasValidHeader() bool {
	return validHexDigest(event.EventID) &&
		ValidConfigurationIdentifier(event.Event) &&
		ValidConfigurationIdentifier(event.TenantID)
}

func (event ModelAuditEvent) hasValidExecutionContext() bool {
	return event.Audience == GatewayAudience &&
		ValidConfigurationIdentifier(event.AuthorizationRevision) &&
		event.Result == "succeeded"
}

func (event ModelAuditEvent) Validate() error {
	if !event.hasValidHeader() || !event.hasValidExecutionContext() || event.OccurredAt.IsZero() {
		return ErrConfigurationInvalid
	}
	switch event.PrincipalType {
	case PrincipalHuman:
		if !ValidConfigurationIdentifier(event.UserID) || event.RuntimeID != "" || event.ApplicationKey != "" {
			return ErrConfigurationInvalid
		}
	case PrincipalRuntime:
		if !ValidConfigurationIdentifier(event.UserID) || !ValidConfigurationIdentifier(event.RuntimeID) ||
			event.ApplicationKey != "" {
			return ErrConfigurationInvalid
		}
	default:
		return ErrConfigurationInvalid
	}
	for _, value := range []string{
		event.RouteKey, event.RouteRevision, event.ConnectionKey, event.ConnectionRevision,
		event.PricingRevision, event.SecretID, event.GrantID,
	} {
		if value != "" && !ValidConfigurationIdentifier(value) {
			return ErrConfigurationInvalid
		}
	}
	if event.Purpose != "" && event.Purpose != "native_model_provider" {
		return ErrConfigurationInvalid
	}
	return nil
}

func (principal ManagementPrincipal) Allows(capability string) bool {
	_, ok := principal.Capabilities[capability]
	return ok
}

func (principal ManagementPrincipal) Validate(capability string) error {
	if !ValidConfigurationIdentifier(principal.TenantID) || !ValidConfigurationIdentifier(principal.SubjectID) ||
		!ValidConfigurationIdentifier(principal.AuthorizationRevision) || !principal.Allows(capability) {
		return ErrForbidden
	}
	return nil
}

func (principal ManagementPrincipal) IsAuthorized(capability string) bool {
	return principal.Validate(capability) == nil
}

type ProviderConnectionRevision struct {
	TenantID           string
	ConnectionKey      string
	ConnectionRevision string
	Provider           string
	Upstream           string
	CredentialSecretID string
	CredentialGrantID  string
	CredentialPurpose  string
	AuthScheme         string
	AuthHeaderName     string
	Status             string
	Revision           int64
}

func (connection ProviderConnectionRevision) hasSupportedStatus() bool {
	return connection.Status == providerConnectionActiveStatus || connection.Status == providerConnectionRevokedStatus
}

func (connection ProviderConnectionRevision) hasValidUpstreamTarget() bool {
	return safeValue(connection.Upstream, 2048) && connection.CredentialPurpose == "native_model_provider"
}

func (connection ProviderConnectionRevision) hasValidRevisionState() bool {
	return connection.Revision >= 1 && connection.hasSupportedStatus()
}

func (connection ProviderConnectionRevision) Validate() error {
	for _, value := range []string{
		connection.TenantID, connection.ConnectionKey, connection.ConnectionRevision,
		connection.Provider, connection.CredentialSecretID,
		connection.CredentialGrantID,
	} {
		if !ValidConfigurationIdentifier(value) {
			return ErrConfigurationInvalid
		}
	}
	if !connection.hasValidUpstreamTarget() || !connection.hasValidRevisionState() {
		return ErrConfigurationInvalid
	}
	switch connection.AuthScheme {
	case "bearer", "x_api_key":
		if connection.AuthHeaderName != "" {
			return ErrConfigurationInvalid
		}
	case "custom_header":
		if !validAuthenticationHeader(connection.AuthHeaderName) {
			return ErrConfigurationInvalid
		}
	default:
		return ErrConfigurationInvalid
	}
	return nil
}

type PricingRevisionRecord struct {
	TenantID string
	Pricing  PricingSnapshot
	Status   string
	Revision int64
}

func (pricing PricingRevisionRecord) hasValidIdentity() bool {
	return ValidConfigurationIdentifier(pricing.TenantID) &&
		ValidConfigurationIdentifier(pricing.Pricing.PricingRevision) &&
		pricing.Revision >= 1
}

func (pricing PricingRevisionRecord) hasSupportedStatus() bool {
	return pricing.Status == pricingRevisionPublishedStatus || pricing.Status == pricingRevisionRetiredStatus
}

func (pricing PricingRevisionRecord) Validate() error {
	if !pricing.hasValidIdentity() || !pricing.hasSupportedStatus() || !pricing.Pricing.IsValid() {
		return ErrConfigurationInvalid
	}
	return nil
}

type RouteDefinition struct {
	Grants                      []RouteGrant
	TenantID                    string
	RouteKey                    string
	RouteRevision               string
	ConnectionKey               string
	ConnectionRevision          string
	PricingRevision             string
	Protocol                    Protocol
	UpstreamModel               string
	MaxRequestBytes             int64
	MaxOutputTokens             int64
	MaxRequestsPerMinute        int64
	MaxConcurrentInvocations    int64
	MaxInvocationDurationMillis int64
	RoutingPolicy               RoutingPolicy
	Status                      string
	Revision                    int64
}

type CatalogRoute struct {
	TenantID        string
	RouteKey        string
	RouteRevision   string
	Protocol        Protocol
	Model           string
	MaxOutputTokens int64
	AccessRules     []ModelAccessRule
}

func (route CatalogRoute) hasValidIdentity() bool {
	return ValidConfigurationIdentifier(route.TenantID) &&
		ValidConfigurationIdentifier(route.RouteKey) &&
		ValidConfigurationIdentifier(route.RouteRevision)
}

func (route CatalogRoute) hasValidTarget() bool {
	return route.Protocol.Valid() && ValidProviderModelIdentifier(route.Model) && route.MaxOutputTokens >= 1
}

func (route CatalogRoute) Validate() error {
	if !route.hasValidIdentity() || !route.hasValidTarget() {
		return ErrConfigurationInvalid
	}
	return nil
}

func (route RouteDefinition) hasValidUpstreamTarget() bool {
	return ValidProviderModelIdentifier(route.UpstreamModel) && route.Revision >= 1 && route.Protocol.Valid()
}

func (route RouteDefinition) hasSupportedStatus() bool {
	return route.Status == modelRoutePublishedStatus || route.Status == modelRouteDisabledStatus
}

func (route RouteDefinition) hasValidPayloadBounds() bool {
	return route.MaxRequestBytes >= 1 && route.MaxRequestBytes <= MaximumRequestBytes && route.MaxOutputTokens >= 1
}

func (route RouteDefinition) hasValidInvocationLimits() bool {
	return (InvocationLimits{
		MaxRequestsPerMinute:        route.MaxRequestsPerMinute,
		MaxConcurrentInvocations:    route.MaxConcurrentInvocations,
		MaxInvocationDurationMillis: route.MaxInvocationDurationMillis,
	}).IsValid()
}

func (route RouteDefinition) Validate() error {
	for _, value := range []string{
		route.TenantID, route.RouteKey, route.RouteRevision, route.ConnectionKey,
		route.ConnectionRevision, route.PricingRevision,
	} {
		if !ValidConfigurationIdentifier(value) {
			return ErrConfigurationInvalid
		}
	}
	if !route.hasValidUpstreamTarget() || !route.hasSupportedStatus() ||
		!route.hasValidPayloadBounds() || !route.hasValidInvocationLimits() {
		return ErrConfigurationInvalid
	}
	if len(route.RoutingPolicy.Targets) == 0 {
		for _, fb := range route.RoutingPolicy.Fallbacks {
			if fb.ConnectionKey == route.ConnectionKey && fb.UpstreamModel == route.UpstreamModel {
				return ErrConfigurationInvalid
			}
		}
	}
	if err := route.RoutingPolicy.Validate(route.Protocol); err != nil {
		return err
	}
	return nil
}

type asciiRune rune

func (character asciiRune) isLowerASCII() bool {
	return character >= 'a' && character <= 'z'
}

func (character asciiRune) isUpperASCII() bool {
	return character >= 'A' && character <= 'Z'
}

func (character asciiRune) isDigitASCII() bool {
	return character >= '0' && character <= '9'
}

func (character asciiRune) isAlphaNumeric() bool {
	return character.isLowerASCII() || character.isUpperASCII() || character.isDigitASCII()
}

func ValidProviderModelIdentifier(value string) bool {
	if value == "" || len(value) > 256 || !asciiRune(value[0]).isAlphaNumeric() {
		return false
	}
	for _, character := range value[1:] {
		if asciiRune(character).isAlphaNumeric() || strings.ContainsRune("._:/-@+", character) {
			continue
		}
		return false
	}
	return true
}

func ValidConfigurationIdentifier(value string) bool {
	if value == "" || len(value) > 191 || !asciiRune(value[0]).isAlphaNumeric() {
		return false
	}
	for _, character := range value[1:] {
		if asciiRune(character).isAlphaNumeric() || strings.ContainsRune("._:-", character) {
			continue
		}
		return false
	}
	return true
}

func isASCIIAlphaNumeric(character rune) bool {
	return asciiRune(character).isAlphaNumeric()
}

const (
	providerConnectionActiveStatus  = "active"
	providerConnectionRevokedStatus = "revoked"
	pricingRevisionPublishedStatus  = "published"
	pricingRevisionRetiredStatus    = "retired"
	modelRoutePublishedStatus       = "published"
	modelRouteDisabledStatus        = "disabled"
)
