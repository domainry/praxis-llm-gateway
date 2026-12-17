package composition

import (
	"context"
	"crypto/sha256"
	"fmt"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	"strings"
)

type savedModelDiscovery struct {
	reader interface {
		DiscoveryConnection(context.Context, string, string, string) (domain.ProviderConnectionRevision, error)
	}
	secrets   secretBroker
	transport interface {
		DiscoverModels(context.Context, domain.ModelDiscovery) (domain.ModelPage, error)
	}
}

func (d savedModelDiscovery) Discover(ctx context.Context, principal domain.ManagementPrincipal, key, revision, cursor string) (domain.ModelPage, error) {
	var page domain.ModelPage
	if principal.Validate(domain.CapabilityConnectionManage) != nil || !domain.ValidConfigurationIdentifier(key) || !domain.ValidConfigurationIdentifier(revision) {
		return page, domain.ErrInvalidRequest
	}
	conn, err := d.reader.DiscoveryConnection(ctx, principal.TenantID, key, revision)
	if err != nil {
		return page, err
	}
	if conn.TenantID != principal.TenantID || conn.ConnectionKey != key || conn.ConnectionRevision != revision || conn.Status != "active" || conn.Validate() != nil {
		return page, domain.ErrCredentialUnavailable
	}
	fingerprint := strings.Join([]string{"model_discovery", key, revision, conn.Provider, conn.Upstream, conn.AuthScheme, conn.AuthHeaderName}, "\x00")
	digest := fmt.Sprintf("sha256:%x", sha256.Sum256([]byte(fingerprint)))
	value, err := d.secrets.Use(ctx, domain.SecretUseRequest{TenantID: conn.TenantID, UserID: principal.SubjectID, SecretID: conn.CredentialSecretID, GrantID: conn.CredentialGrantID, RouteKey: key, RouteRevision: digest, ConnectionKey: key, ConnectionRevision: digest, Purpose: "model_discovery"})
	if err != nil || value == nil {
		return page, domain.ErrCredentialUnavailable
	}
	defer value.Destroy()
	err = value.WithBytes(func(data []byte) error {
		var e error
		page, e = d.transport.DiscoverModels(ctx, domain.ModelDiscovery{Provider: conn.Provider, Upstream: conn.Upstream, AuthScheme: conn.AuthScheme, AuthHeaderName: conn.AuthHeaderName, Cursor: cursor, Key: string(data)})
		return e
	})
	return page, err
}
