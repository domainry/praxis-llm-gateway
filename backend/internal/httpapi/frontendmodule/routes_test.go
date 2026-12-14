package frontendmodule

import (
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestDistributionServesOnlyValidatedImmutableAssets(t *testing.T) {
	handler, err := NewRoutes()
	if err != nil {
		t.Fatal(err)
	}
	manifest := httptest.NewRecorder()
	handler.ServeHTTP(manifest, httptest.NewRequest(http.MethodGet, manifestPath, nil))
	if manifest.Code != http.StatusOK || manifest.Header().Get("Cache-Control") != "no-store" ||
		manifest.Header().Get("Content-Security-Policy") == "" || manifest.Header().Get("Access-Control-Allow-Origin") != "" {
		t.Fatalf("status=%d headers=%v", manifest.Code, manifest.Header())
	}
	var value descriptor
	if err := json.Unmarshal(manifest.Body.Bytes(), &value); err != nil {
		t.Fatal(err)
	}
	asset := httptest.NewRecorder()
	handler.ServeHTTP(asset, httptest.NewRequest(http.MethodGet, assetPath, nil))
	if asset.Code != http.StatusOK || !strings.Contains(asset.Header().Get("Cache-Control"), "immutable") ||
		asset.Header().Get("ETag") == "" || !strings.Contains(asset.Body.String(), "mountPraxisModelCatalogModule") {
		t.Fatalf("status=%d headers=%v size=%d", asset.Code, asset.Header(), asset.Body.Len())
	}
	digest := sha256.Sum256(asset.Body.Bytes())
	if value.ContentDigestSHA256 != hex.EncodeToString(digest[:]) || value.Integrity != "sha256-"+base64.StdEncoding.EncodeToString(digest[:]) {
		t.Fatal("descriptor digest does not bind served asset")
	}
	conditional := httptest.NewRequest(http.MethodGet, assetPath, nil)
	conditional.Header.Set("If-None-Match", asset.Header().Get("ETag"))
	conditionalResponse := httptest.NewRecorder()
	handler.ServeHTTP(conditionalResponse, conditional)
	if conditionalResponse.Code != http.StatusNotModified || conditionalResponse.Body.Len() != 0 {
		t.Fatalf("status=%d body=%d", conditionalResponse.Code, conditionalResponse.Body.Len())
	}
}

func TestDistributionRejectsTamperingAndInvalidTargets(t *testing.T) {
	manifest, err := distribution.ReadFile("assets/module.json")
	if err != nil {
		t.Fatal(err)
	}
	asset, err := distribution.ReadFile("assets/" + assetName)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := newRoutes(manifest, append(asset, 'x')); err == nil {
		t.Fatal("tampered asset accepted")
	}
	tampered := strings.Replace(string(manifest), "model.route.manage", "model.catalog.read", 1)
	if _, err := newRoutes([]byte(tampered), asset); err == nil {
		t.Fatal("tampered capability accepted")
	}
	handler, err := NewRoutes()
	if err != nil {
		t.Fatal(err)
	}
	for name, request := range map[string]*http.Request{
		"query":   httptest.NewRequest(http.MethodGet, manifestPath+"?tenant=other", nil),
		"write":   httptest.NewRequest(http.MethodPost, manifestPath, nil),
		"unknown": httptest.NewRequest(http.MethodGet, ModuleBasePath+"/other.js", nil),
	} {
		t.Run(name, func(t *testing.T) {
			response := httptest.NewRecorder()
			handler.ServeHTTP(response, request)
			if response.Code < 400 {
				t.Fatalf("status=%d", response.Code)
			}
		})
	}
}
