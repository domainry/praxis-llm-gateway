package modelgateway

import (
	"crypto/sha256"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"strings"
	"time"

	identitysdk "github.com/domainry/domainry-identity-sdk"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	"github.com/domainry/praxis-protocol/go/v9/managementhttp"
)

type playgroundRequest struct {
	Revision  string          `json:"route_revision"`
	Protocol  domain.Protocol `json:"protocol"`
	Workspace string          `json:"workspace_id"`
	Runtime   string          `json:"runtime_id"`
	Prompt    string          `json:"prompt"`
	MaxOutput int             `json:"max_output_tokens"`
}

func (input playgroundRequest) body(route string) ([]byte, error) {
	message := map[string]string{"role": "user", "content": input.Prompt}
	fields := map[string]any{"model": route}
	switch input.Protocol {
	case domain.ProtocolOpenAIChat:
		fields["messages"] = []any{message}
		fields["max_completion_tokens"] = input.MaxOutput
	case domain.ProtocolOpenAIResponses:
		fields["input"] = input.Prompt
		fields["max_output_tokens"] = input.MaxOutput
	case domain.ProtocolAnthropic:
		fields["messages"] = []any{message}
		fields["max_tokens"] = input.MaxOutput
	case domain.ProtocolGoogleGenerateContent:
		fields["contents"] = []any{map[string]any{"role": "user", "parts": []any{map[string]string{"text": input.Prompt}}}}
		fields["generationConfig"] = map[string]int{"maxOutputTokens": input.MaxOutput}
	default:
		return nil, domain.ErrInvalidRequest
	}
	return json.Marshal(fields)
}

type textPart struct {
	Text    string `json:"text"`
	Type    string `json:"type"`
	Thought bool   `json:"thought"`
}

// Only return assistant text. Reasoning, tool calls and upstream error bodies
// must not become part of the management API response.
func playgroundReply(protocol domain.Protocol, body []byte) string {
	var result struct {
		Choices []struct {
			Message struct {
				Content string `json:"content"`
			} `json:"message"`
		} `json:"choices"`
		Output []struct {
			Type    string     `json:"type"`
			Content []textPart `json:"content"`
		} `json:"output"`
		Content    []textPart `json:"content"`
		Candidates []struct {
			Content struct {
				Parts []textPart `json:"parts"`
			} `json:"content"`
		} `json:"candidates"`
	}
	if json.Unmarshal(body, &result) != nil {
		return ""
	}
	var text strings.Builder
	switch protocol {
	case domain.ProtocolOpenAIChat:
		if len(result.Choices) > 0 {
			text.WriteString(result.Choices[0].Message.Content)
		}
	case domain.ProtocolOpenAIResponses:
		for _, item := range result.Output {
			if item.Type == "message" {
				for _, p := range item.Content {
					if p.Type == "output_text" {
						text.WriteString(p.Text)
					}
				}
			}
		}
	case domain.ProtocolAnthropic:
		for _, p := range result.Content {
			if p.Type == "text" {
				text.WriteString(p.Text)
			}
		}
	case domain.ProtocolGoogleGenerateContent:
		if len(result.Candidates) > 0 {
			for _, p := range result.Candidates[0].Content.Parts {
				if !p.Thought {
					text.WriteString(p.Text)
				}
			}
		}
	}
	return text.String()
}

func (h *managementHandler) runPlayground(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	policy := endpointPolicyFromContext(r.Context())
	principal, ok := identitysdk.PrincipalFromContext(r.Context())
	if !ok || !principal.Known || !principal.HasPermission(domain.CapabilityInvoke) || !principal.HasPermission(domain.CapabilityRouteManage) {
		h.reject(w, r, 403, "forbidden", "permission_denied")
		return
	}
	route := r.PathValue("routeKey")
	var input playgroundRequest
	if managementhttp.DecodeStrictJSON(r, policy.ManagementEndpointSecurityPolicy, &input) != nil || input.MaxOutput < 1 || input.MaxOutput > 4096 || strings.TrimSpace(input.Prompt) == "" || !domain.ValidConfigurationIdentifier(route) {
		h.reject(w, r, 400, "invalid_request", "content_contract_invalid")
		return
	}
	if h.playground == nil {
		writeError(w, 503, "gateway_unavailable")
		return
	}
	body, err := input.body(route)
	if err != nil {
		writeInvocationError(w, err)
		return
	}
	defer clear(body)
	orgs, ancestors, roles := modelSubjects(principal)
	actor := domain.RuntimePrincipal{Type: domain.PrincipalPlayground, TenantID: principal.TenantID, UserID: principal.UserID, RuntimeID: input.Runtime, AuthorizationRevision: principal.AuthorizationRevision,
		OrgIDs: orgs, AncestorOrgIDs: ancestors, Roles: roles, Capabilities: map[string]struct{}{domain.CapabilityInvoke: {}, domain.CapabilityRouteManage: {}}}
	requestID := fmt.Sprintf("play-%x", sha256.Sum256([]byte(strings.Join([]string{principal.TenantID, principal.UserID, r.Header.Get("Idempotency-Key")}, "\x00"))))
	w.Header().Set("X-Praxis-Request-ID", requestID)
	start := time.Now()
	result, err := h.playground(r.Context(), InvokeInput{Principal: actor, RequestID: requestID, WorkspaceID: input.Workspace, RouteKey: route, RouteRevision: input.Revision, Protocol: input.Protocol, Method: "POST", ProviderPath: input.Protocol.ProviderPath(), Headers: map[string][]string{"Content-Type": {"application/json"}}, Body: body, PlaygroundPrompt: input.Prompt})
	defer clear(result.Body)
	if errors.Is(err, domain.ErrCredentialUnavailable) {
		writeError(w, http.StatusServiceUnavailable, "credential_unavailable")
		return
	}
	if err != nil {
		writeInvocationError(w, err)
		return
	}
	reply := playgroundReply(input.Protocol, result.Body)
	if strings.TrimSpace(reply) == "" || !result.UsageTrusted || result.HTTPStatus < 200 || result.HTTPStatus >= 300 {
		writeInvocationError(w, domain.ErrProviderResponse)
		return
	}
	writeJSON(w, 200, map[string]any{"request_id": requestID, "reply": reply, "elapsed_ms": time.Since(start).Milliseconds(), "input_tokens": result.InputTokens, "output_tokens": result.OutputTokens, "cache_read_tokens": result.CacheReadTokens, "cache_write_tokens": result.CacheCreationTokens})
}
