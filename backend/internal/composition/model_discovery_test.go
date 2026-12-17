package composition

import (
	"context"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	"testing"
)

type modelSyncFixture struct {
	conn  domain.ProviderConnectionRevision
	value *domain.SecretValue
	calls int
}

func (f *modelSyncFixture) DiscoveryConnection(context.Context, string, string, string) (domain.ProviderConnectionRevision, error) {
	return f.conn, nil
}
func (f *modelSyncFixture) Use(_ context.Context, r domain.SecretUseRequest) (*domain.SecretValue, error) {
	f.calls++
	if r.Validate() != nil || r.TenantID != "tenant-a" || r.UserID != "user-a" || r.GrantID != "managed" || r.SecretID != "stored" || r.Purpose != "model_discovery" || r.ConnectionRevision != "sha256:f0fcb8045f01dcb214cc33f334f0698deeb5dfd0d97ba29a6a6400a73651eabc" {
		return nil, domain.ErrCredentialUnavailable
	}
	return f.value, nil
}
func (f *modelSyncFixture) DiscoverModels(_ context.Context, in domain.ModelDiscovery) (domain.ModelPage, error) {
	if in.Key != "private-key" || in.Upstream != "https://api.openai.com" || in.Cursor != "cursor-a" {
		return domain.ModelPage{}, domain.ErrInvalidRequest
	}
	return domain.ModelPage{Models: []string{"model"}}, nil
}
func TestManagedModelDiscovery(t *testing.T) {
	f := &modelSyncFixture{conn: domain.ProviderConnectionRevision{TenantID: "tenant-a", ConnectionKey: "openai-main", ConnectionRevision: "v1", Provider: "openai", Upstream: "https://api.openai.com", CredentialSecretID: "stored", CredentialGrantID: "managed", AuthScheme: "bearer", CredentialPurpose: "native_model_provider", Status: "active", Revision: 1}}
	f.value, _ = domain.NewSecretValue([]byte("private-key"))
	d := savedModelDiscovery{f, f, f}
	p := domain.ManagementPrincipal{TenantID: "tenant-a", SubjectID: "user-a", AuthorizationRevision: "auth-a", Capabilities: map[string]struct{}{domain.CapabilityConnectionManage: {}}}
	run := func(want bool) {
		page, err := d.Discover(t.Context(), p, "openai-main", "v1", "cursor-a")
		if (err == nil) != want || want && len(page.Models) != 1 {
			t.Fatal(err)
		}
	}
	run(true)
	if !f.value.Destroyed() {
		t.Fatal("retained provider credential")
	}
	f.conn.Status = "revoked"
	run(false)
	f.conn.Status = "active"
	f.conn.TenantID = "other"
	run(false)
	f.conn.TenantID = "tenant-a"
	f.conn.ConnectionRevision = "v2"
	run(false)
	if f.calls != 1 {
		t.Fatal(f.calls)
	}
	f.conn.ConnectionRevision = "v1"
	f.conn.Upstream = "https://example.org"
	run(false)
}
