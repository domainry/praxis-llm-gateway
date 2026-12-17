package modelgateway

import (
	"bytes"
	"context"
	"encoding/json"
	"io"
	"net/http"
	"strings"
	"time"

	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	"github.com/domainry/praxis-llm-gateway/internal/runtimebindings/modelgateway/netpolicy"
)

// The connection holds an origin (or controlled private base path). Keep provider base paths consistent for listing and inference.
func upstreamPath(host, basePath, path string) string {
	basePath = strings.TrimRight(strings.TrimSpace(basePath), "/")
	if basePath != "" {
		if strings.HasSuffix(basePath, "/v1") && strings.HasPrefix(path, "/v1/") {
			return basePath + strings.TrimPrefix(path, "/v1")
		}
		return basePath + path
	}
	if strings.HasPrefix(path, "/v1/") {
		switch host {
		case "openrouter.ai":
			return "/api" + path
		case "dashscope.aliyuncs.com":
			return "/compatible-mode" + path
		case "ark.cn-beijing.volces.com":
			return "/api/v3" + strings.TrimPrefix(path, "/v1")
		}
	}
	return path
}

func (transport *Transport) DiscoverModels(ctx context.Context, in domain.ModelDiscovery) (domain.ModelPage, error) {
	var page domain.ModelPage
	target, err := netpolicy.ParseHTTPSOrigin(in.Upstream)
	if err != nil || in.Provider == "" || len(in.Cursor) > 2048 || strings.ContainsAny(in.Cursor, "\r\n") {
		return page, domain.ErrInvalidRequest
	}
	ctx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()
	header, value, err := providerAuthorization(domain.ProviderRequest{AuthScheme: in.AuthScheme, AuthHeaderName: in.AuthHeaderName}, []byte(in.Key))
	if err != nil {
		return page, domain.ErrCredentialUnavailable
	}
	target.Path = upstreamPath(target.Hostname(), target.Path, "/v1/models")
	query := target.Query()
	google := in.Provider == "google" || in.Provider == "gemini"
	switch {
	case google:
		header, value = "X-Goog-Api-Key", in.Key
		target.Path = "/v1beta/models"
		query.Set("pageSize", "100")
		if in.Cursor != "" {
			query.Set("pageToken", in.Cursor)
		}
	case in.Provider == "anthropic":
		header, value = "X-Api-Key", in.Key
		query.Set("limit", "100")
		if in.Cursor != "" {
			query.Set("after_id", in.Cursor)
		}
	default:
		if in.Cursor != "" {
			query.Set("after", in.Cursor)
		}
	}
	target.RawQuery = query.Encode()
	req, err := http.NewRequestWithContext(ctx, "GET", target.String(), nil)
	if err != nil {
		return page, domain.ErrInvalidRequest
	}
	req.Header.Set(header, value)
	req.Header.Set("Accept", "application/json")
	if in.Provider == "anthropic" {
		req.Header.Set("Anthropic-Version", "2023-06-01")
	}
	res, err := transport.client.Do(req)
	if err != nil {
		return page, domain.ErrProviderUnavailable
	}
	defer res.Body.Close()
	if res.StatusCode == 401 || res.StatusCode == 403 {
		return page, domain.ErrCredentialUnavailable
	}
	const maxBytes = 8 << 20
	body, err := io.ReadAll(io.LimitReader(res.Body, maxBytes+1))
	if err != nil || len(body) > maxBytes || bytes.Contains(body, []byte(in.Key)) {
		return page, domain.ErrProviderUnavailable
	}
	var payload struct {
		Data []struct {
			ID string `json:"id"`
		} `json:"data"`
		More   bool   `json:"has_more"`
		Last   string `json:"last_id"`
		Models []struct {
			Name    string   `json:"name"`
			Methods []string `json:"supportedGenerationMethods"`
		} `json:"models"`
		Next  string `json:"nextPageToken"`
		Error struct {
			Details []struct {
				Reason string `json:"reason"`
			} `json:"details"`
		} `json:"error"`
	}
	if json.Unmarshal(body, &payload) != nil {
		return page, domain.ErrProviderUnavailable
	}
	if google && res.StatusCode == 400 {
		for _, detail := range payload.Error.Details {
			if detail.Reason == "API_KEY_INVALID" {
				return page, domain.ErrCredentialUnavailable
			}
		}
	}
	if res.StatusCode != 200 {
		return page, domain.ErrProviderUnavailable
	}
	page.Models = []string{}
	if google {
		if payload.Models == nil {
			return domain.ModelPage{}, domain.ErrProviderUnavailable
		}
		for _, m := range payload.Models {
			if len(m.Methods) > 0 {
				supported := false
				for _, method := range m.Methods {
					if method == "generateContent" {
						supported = true
					}
				}
				if !supported {
					continue
				}
			}
			page.Models = append(page.Models, strings.TrimPrefix(m.Name, "models/"))
		}
		page.Next = payload.Next
	} else {
		if payload.Data == nil {
			return domain.ModelPage{}, domain.ErrProviderUnavailable
		}
		for _, model := range payload.Data {
			page.Models = append(page.Models, model.ID)
		}
		if payload.More {
			page.Next = payload.Last
			if page.Next == "" && len(page.Models) > 0 {
				page.Next = page.Models[len(page.Models)-1]
			}
			if page.Next == "" {
				return domain.ModelPage{}, domain.ErrProviderUnavailable
			}
		}
	}
	for _, id := range page.Models {
		if strings.TrimSpace(id) == "" || len(id) > 512 || strings.ContainsAny(id, "\r\n") || strings.Contains(id, in.Key) {
			return domain.ModelPage{}, domain.ErrProviderUnavailable
		}
	}
	if page.Next != "" && (page.Next == in.Cursor || len(page.Next) > 2048 || strings.Contains(page.Next, in.Key) || strings.ContainsAny(page.Next, "\r\n")) {
		return domain.ModelPage{}, domain.ErrProviderUnavailable
	}
	return page, nil
}
