package systemhealth

import (
	"context"
	"net/http"

	"github.com/domainry/domainry-foundation/httpresponse"
)

const healthContractVersion = "praxis-llm-gateway-v1"

func NewRoutes(ready func(context.Context) error) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /live", func(response http.ResponseWriter, _ *http.Request) {
		writeHealth(response, http.StatusOK, map[string]string{"status": "live", "contract": healthContractVersion})
	})
	mux.HandleFunc("GET /ready", func(response http.ResponseWriter, request *http.Request) {
		if ready == nil || ready(request.Context()) != nil {
			httpresponse.WriteError(response, request, httpresponse.Failure{
				Status: http.StatusServiceUnavailable, Code: "llm_gateway.not_ready", Message: "not_ready",
			})
			return
		}
		writeHealth(response, http.StatusOK, map[string]string{"status": "ready", "contract": healthContractVersion})
	})
	return http.HandlerFunc(func(response http.ResponseWriter, request *http.Request) {
		response.Header().Set("Cache-Control", "no-store")
		response.Header().Set("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'; base-uri 'none'")
		response.Header().Set("Referrer-Policy", "no-referrer")
		response.Header().Set("X-Content-Type-Options", "nosniff")
		mux.ServeHTTP(response, request)
	})
}

func writeHealth(response http.ResponseWriter, status int, value any) {
	httpresponse.WriteJSON(response, status, value)
}
