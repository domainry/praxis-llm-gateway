package frontendmodule

import (
	"bytes"
	"crypto/sha256"
	"crypto/subtle"
	"embed"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strconv"
	"strings"

	"github.com/domainry/domainry-foundation/httpresponse"
)

const (
	ModuleBasePath = "/praxis/modules/praxis-llm-gateway/0.2.10"
	manifestPath   = ModuleBasePath + "/module.json"
	assetName      = "praxis-llm-gateway-module.v0.2.10.js"
	assetPath      = ModuleBasePath + "/" + assetName
)

//go:embed assets/module.json assets/praxis-llm-gateway-module.v0.2.10.js
var distribution embed.FS

type descriptor struct {
	Schema                string            `json:"schema"`
	ModuleKey             string            `json:"module_key"`
	OwnerService          string            `json:"owner_service"`
	Version               string            `json:"version"`
	ShellContractVersion  string            `json:"shell_contract_version"`
	FrontendEntry         string            `json:"frontend_entry"`
	ContentDigestSHA256   string            `json:"content_digest_sha256"`
	Integrity             string            `json:"integrity"`
	Routes                []descriptorRoute `json:"routes"`
	Navigation            []navigationItem  `json:"navigation"`
	APIBindings           []apiBinding      `json:"api_bindings"`
	Locales               []string          `json:"locales"`
	MinimumConsoleVersion string            `json:"minimum_console_version"`
}

type descriptorRoute struct {
	Path                 string   `json:"path"`
	Export               string   `json:"export"`
	RequiredCapabilities []string `json:"required_capabilities"`
}

type navigationItem struct {
	Group                string            `json:"group"`
	Key                  string            `json:"key"`
	Route                string            `json:"route"`
	Icon                 string            `json:"icon"`
	Labels               map[string]string `json:"labels"`
	RequiredCapabilities []string          `json:"required_capabilities"`
}

type apiBinding struct {
	Audience           string   `json:"audience"`
	PathPrefixes       []string `json:"path_prefixes"`
	Methods            []string `json:"methods"`
	BrowserSessionPath string   `json:"browser_session_path"`
}

type routes struct {
	manifest []byte
	asset    []byte
	etag     string
}

func NewRoutes() (http.Handler, error) {
	manifest, err := distribution.ReadFile("assets/module.json")
	if err != nil {
		return nil, errors.New("read embedded Praxis Model frontend descriptor")
	}
	asset, err := distribution.ReadFile("assets/" + assetName)
	if err != nil {
		return nil, errors.New("read embedded Praxis Model frontend module")
	}
	return newRoutes(manifest, asset)
}

func newRoutes(manifest, asset []byte) (http.Handler, error) {
	if len(manifest) == 0 || len(manifest) > 32<<10 || len(asset) == 0 || len(asset) > 4<<20 {
		return nil, errors.New("Praxis Model frontend distribution size is invalid")
	}
	decoder := json.NewDecoder(bytes.NewReader(manifest))
	decoder.DisallowUnknownFields()
	var value descriptor
	if err := decoder.Decode(&value); err != nil {
		return nil, errors.New("decode Praxis Model frontend descriptor")
	}
	if err := decoder.Decode(&struct{}{}); !errors.Is(err, io.EOF) {
		return nil, errors.New("Praxis Model frontend descriptor has trailing JSON")
	}
	if err := validateDescriptor(value, asset); err != nil {
		return nil, err
	}
	return &routes{manifest: bytes.Clone(manifest), asset: bytes.Clone(asset), etag: `"sha256-` + value.ContentDigestSHA256 + `"`}, nil
}

func validateDescriptor(value descriptor, asset []byte) error {
	definitions := []struct {
		path, export, capability, key, english, chinese, japanese string
	}{
		{"/models/catalog", "mountPraxisModelCatalogModule", "model.catalog.read", "model-catalog", "Models", "模型目录", "モデル"},
		{"/models/connections", "mountPraxisModelConnectionsModule", "model.connection.manage", "model-connections", "Connections", "供应商连接", "接続"},
		{"/models/pricing", "mountPraxisModelPricingModule", "model.pricing.manage", "model-pricing", "Pricing", "模型定价", "料金"},
		{"/models/routes", "mountPraxisModelRoutesModule", "model.route.manage", "model-routes", "Routes", "模型路由", "ルート"},
	}
	if value.Schema != "praxis-console-source-module-v1" || value.ModuleKey != "praxis-llm-gateway" || value.OwnerService != "praxis-llm-gateway" ||
		value.Version != "0.2.10" || value.ShellContractVersion != "praxis-console-shell-v1" || value.FrontendEntry != assetPath ||
		value.MinimumConsoleVersion != "0.1.0" || len(value.Routes) != len(definitions) || len(value.Navigation) != len(definitions) {
		return errors.New("Praxis Model frontend descriptor contract is invalid")
	}
	for index, definition := range definitions {
		capabilities := []string{definition.capability}
		if !exactRoute(value.Routes[index], definition.path, definition.export, capabilities) ||
			!exactNavigation(value.Navigation[index], definition.key, definition.path, capabilities, map[string]string{
				"en-US": definition.english, "zh-CN": definition.chinese, "ja-JP": definition.japanese,
			}) {
			return errors.New("Praxis Model frontend descriptor contract is invalid")
		}
	}
	if len(value.APIBindings) != 1 || value.APIBindings[0].Audience != "praxis-llm-gateway" ||
		!exactStrings(value.APIBindings[0].PathPrefixes, []string{"/api/model-management/v1/"}) ||
		!exactStrings(value.APIBindings[0].Methods, []string{"GET", "POST"}) || value.APIBindings[0].BrowserSessionPath != "/api/model/v1/auth" ||
		!exactStrings(value.Locales, []string{"en-US", "zh-CN", "ja-JP"}) {
		return errors.New("Praxis Model frontend descriptor contract is invalid")
	}
	digest := sha256.Sum256(asset)
	declaredDigest, err := hex.DecodeString(value.ContentDigestSHA256)
	if err != nil || len(declaredDigest) != sha256.Size || subtle.ConstantTimeCompare(declaredDigest, digest[:]) != 1 {
		return errors.New("Praxis Model frontend digest does not match embedded module")
	}
	if !strings.HasPrefix(value.Integrity, "sha256-") {
		return errors.New("Praxis Model frontend integrity is invalid")
	}
	declaredIntegrity, err := base64.StdEncoding.DecodeString(strings.TrimPrefix(value.Integrity, "sha256-"))
	if err != nil || len(declaredIntegrity) != sha256.Size || subtle.ConstantTimeCompare(declaredIntegrity, digest[:]) != 1 {
		return errors.New("Praxis Model frontend integrity does not match embedded module")
	}
	return nil
}

func exactRoute(actual descriptorRoute, path, export string, capabilities []string) bool {
	return actual.Path == path && actual.Export == export && exactStrings(actual.RequiredCapabilities, capabilities)
}

func exactNavigation(actual navigationItem, key, route string, capabilities []string, labels map[string]string) bool {
	if actual.Group != "resources" || actual.Key != key || actual.Route != route || actual.Icon != "bot" ||
		!exactStrings(actual.RequiredCapabilities, capabilities) || len(actual.Labels) != len(labels) {
		return false
	}
	for locale, label := range labels {
		if actual.Labels[locale] != label {
			return false
		}
	}
	return true
}

func exactStrings(actual, expected []string) bool {
	if len(actual) != len(expected) {
		return false
	}
	for index := range expected {
		if actual[index] != expected[index] {
			return false
		}
	}
	return true
}

func (handler *routes) ServeHTTP(response http.ResponseWriter, request *http.Request) {
	setSecurityHeaders(response.Header())
	if request == nil || request.URL == nil || request.URL.RawQuery != "" || request.URL.Fragment != "" {
		httpresponse.WriteError(response, request, httpresponse.Failure{Status: http.StatusBadRequest, Code: "llm_gateway.frontend_request_invalid"})
		return
	}
	if request.Method != http.MethodGet && request.Method != http.MethodHead {
		response.Header().Set("Allow", "GET, HEAD")
		httpresponse.WriteError(response, request, httpresponse.Failure{Status: http.StatusMethodNotAllowed, Code: "llm_gateway.frontend_method_not_allowed"})
		return
	}
	switch request.URL.Path {
	case manifestPath:
		response.Header().Set("Cache-Control", "no-store")
		response.Header().Set("Content-Type", "application/json")
		handler.write(response, request, handler.manifest)
	case assetPath:
		response.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
		response.Header().Set("Content-Type", "text/javascript; charset=utf-8")
		response.Header().Set("ETag", handler.etag)
		if request.Header.Get("If-None-Match") == handler.etag {
			response.WriteHeader(http.StatusNotModified)
			return
		}
		handler.write(response, request, handler.asset)
	default:
		httpresponse.WriteError(response, request, httpresponse.Failure{Status: http.StatusNotFound, Code: "llm_gateway.frontend_not_found"})
	}
}

func (handler *routes) write(response http.ResponseWriter, request *http.Request, content []byte) {
	response.Header().Set("Content-Length", strconv.Itoa(len(content)))
	response.WriteHeader(http.StatusOK)
	if request.Method == http.MethodHead {
		return
	}
	_, _ = response.Write(content)
}

func setSecurityHeaders(header http.Header) {
	header.Set("Content-Security-Policy", "default-src 'none'; base-uri 'none'; frame-ancestors 'none'")
	header.Set("Cross-Origin-Resource-Policy", "same-origin")
	header.Set("Referrer-Policy", "no-referrer")
	header.Set("X-Content-Type-Options", "nosniff")
	header.Set("X-Frame-Options", "DENY")
	header.Set("X-Robots-Tag", "noindex, nofollow")
}
