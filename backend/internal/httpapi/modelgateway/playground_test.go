package modelgateway

import (
	"context"
	"encoding/json"
	"strings"
	"testing"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

type playgroundAuth struct{ *managementAuthorizationStub }

func (s playgroundAuth) Reauthorize(_ context.Context, r identitysdk.DecisionRequest) (identitysdk.AccessDecision, error) {
	s.calls++
	decision := s.decision
	if r.Access.ObjectKey == "model" && r.Access.Action == "invoke" && r.Facts["owner_user_id"] != r.Identity.Principal.UserID {
		decision.Allowed = false
	}
	decision.ObjectKey = r.Access.ObjectKey
	decision.Action = r.Access.Action
	return decision, nil
}

func TestPlaygroundRequiresBothPermissionsAndRedacts(t *testing.T) {
	const path = managementBasePath + "/routes/primary/playground"
	const body = `{"route_revision":"v1","workspace_id":"ws","runtime_id":"run","protocol":"openai_chat","prompt":"My private prompt!","max_output_tokens":128}`
	app := newManagementTestApplication(t, domain.CapabilityRouteManage)
	h := app.handler.(*managementHandler)
	h.authorization = playgroundAuth{app.authorization}
	called := 0
	h.playground = func(ctx context.Context, in InvokeInput) (domain.ProviderResult, error) {
		called++
		if in.Principal.Type != domain.PrincipalPlayground || in.Principal.UserID != "user-a" || in.Principal.TenantID != "tenant-a" || in.Principal.RuntimeID != "run" || in.Principal.ValidateInvoke() != nil || in.WorkspaceID != "ws" || in.RouteKey != "primary" || in.PlaygroundPrompt != "My private prompt!" || !strings.Contains(string(in.Body), in.PlaygroundPrompt) {
			t.Fatal("bad scope")
		}
		return domain.ProviderResult{HTTPStatus: 200, UsageTrusted: true, InputTokens: 5, OutputTokens: 3, Body: []byte(`{"choices":[{"message":{"content":"real reply","reasoning":"private"}}],"secret":"private"}`)}, nil
	}
	res := app.serve(managementRequest("POST", path, body))
	if res.Code != 403 || called != 0 {
		t.Fatal(res.Code, res.Body.String())
	}
	bundle := app.authenticator.principal.AccessBundle
	access := managementPrincipalFixture(domain.CapabilityInvoke).AccessBundle
	bundle.FunctionGrants = append(bundle.FunctionGrants, access.FunctionGrants...)
	bundle.DataPolicies = append(bundle.DataPolicies, access.DataPolicies...)
	app.authorization.calls = 0
	res = app.serve(managementRequest("POST", path, body))
	if res.Code != 200 || called != 1 || app.authorization.calls != 2 || strings.Contains(res.Body.String(), "private") || !strings.Contains(res.Body.String(), `"input_tokens":5`) || !strings.Contains(res.Body.String(), "real reply") {
		t.Fatal(res.Code, res.Body.String(), app.authorization.calls)
	}
	for _, bad := range []string{strings.Replace(body, "128", "5000", 1), strings.Replace(body, "My private prompt!", " ", 1), strings.Replace(body, "{", `{"user_id":"other",`, 1)} {
		res = app.serve(managementRequest("POST", path, bad))
		if res.Code != 400 || called != 1 {
			t.Fatal(res.Code, res.Body.String())
		}
	}
}

func TestPlaygroundProtocolText(t *testing.T) {
	for protocol, reply := range map[domain.Protocol]string{
		domain.ProtocolOpenAIResponses:       `{"output":[{"type":"message","content":[{"type":"output_text","text":"ok"}]}]}`,
		domain.ProtocolOpenAIChat:            `{"choices":[{"message":{"content":"ok"}}]}`,
		domain.ProtocolAnthropic:             `{"content":[{"type":"thinking","text":"secret"},{"type":"text","text":"ok"}]}`,
		domain.ProtocolGoogleGenerateContent: `{"candidates":[{"content":{"parts":[{"text":"secret","thought":true},{"text":"ok"}]}}]}`,
	} {
		input := playgroundRequest{Prompt: "example", Protocol: protocol, MaxOutput: 64}
		body, err := input.body("primary")
		if err != nil || !json.Valid(body) || !strings.Contains(string(body), "example") || playgroundReply(protocol, []byte(reply)) != "ok" {
			t.Fatal(protocol, err)
		}
	}
}
