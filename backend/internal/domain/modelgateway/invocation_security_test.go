package modelgateway

import (
	"fmt"
	"strings"
	"testing"
	"time"
)

func TestInvocationSecurityEventUsesClosedReasonsAndRedactedResourceDigests(t *testing.T) {
	principal := RuntimePrincipal{
		Type: PrincipalRuntime, TenantID: "tenant-a", UserID: "user-a", RuntimeID: "runtime-a",
		AuthorizationRevision: "authorization-private", Capabilities: map[string]struct{}{CapabilityInvoke: {}},
	}
	event, err := NewInvocationSecurityEvent(
		principal, "request-private", "workspace-private", "route-private", "revision-private",
		ProtocolOpenAIResponses, InvocationRouteScopeMismatch, time.Date(2026, 12, 12, 12, 0, 0, 0, time.UTC),
	)
	if err != nil || event.Validate() != nil {
		t.Fatalf("event=%#v error=%v", event, err)
	}
	rendered := fmt.Sprintf("%v %#v", event, event)
	for _, forbidden := range []string{"authorization-private", "request-private", "workspace-private", "route-private", "revision-private"} {
		if strings.Contains(rendered, forbidden) {
			t.Fatalf("security event leaked %q: %s", forbidden, rendered)
		}
	}
	invalid := event
	invalid.Reason = InvocationSecurityReason("attacker_defined")
	if invalid.Validate() == nil {
		t.Fatal("open security reason was accepted")
	}
}
