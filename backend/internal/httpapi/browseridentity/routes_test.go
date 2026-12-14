package browseridentity

import (
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestAuthorizationCallbackAcceptsOnlyExactSafeCodeAndState(t *testing.T) {
	valid := httptest.NewRecorder()
	authorizationCallback(valid, httptest.NewRequest(http.MethodGet, BasePath+"/callback?code=code-a&state=state-a", nil))
	if valid.Code != http.StatusNoContent {
		t.Fatalf("status=%d body=%s", valid.Code, valid.Body.String())
	}
	for _, target := range []string{
		BasePath + "/callback?code=code-a",
		BasePath + "/callback?code=code-a&state=state-a&tenant_id=tenant-b",
		BasePath + "/callback?code=code-a%0Aheader&state=state-a",
	} {
		response := httptest.NewRecorder()
		authorizationCallback(response, httptest.NewRequest(http.MethodGet, target, nil))
		if response.Code != http.StatusBadRequest {
			t.Fatalf("target=%q status=%d", target, response.Code)
		}
	}
}
