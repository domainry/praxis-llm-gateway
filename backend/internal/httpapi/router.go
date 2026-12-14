package httpapi

import (
	"errors"
	"net/http"

	monitoringsdk "github.com/domainry/domainry-monitoring-sdk"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	"github.com/domainry/praxis-llm-gateway/internal/httpapi/browseridentity"
	"github.com/domainry/praxis-llm-gateway/internal/httpapi/frontendmodule"
	"github.com/domainry/praxis-llm-gateway/internal/httpapi/gatewaymonitoring"
)

type RouterDependencies struct {
	Health           http.Handler
	Monitoring       http.Handler
	Management       http.Handler
	BrowserIdentity  http.Handler
	FrontendModule   http.Handler
	ModelDataPlane   http.Handler
	PermissionUsages http.Handler
}

func NewRouter(dependencies RouterDependencies) (http.Handler, error) {
	if dependencies.Health == nil || dependencies.Monitoring == nil || dependencies.Management == nil ||
		dependencies.BrowserIdentity == nil || dependencies.FrontendModule == nil || dependencies.ModelDataPlane == nil {
		return nil, errors.New("gateway HTTP router dependencies are required")
	}
	router := http.NewServeMux()
	router.Handle("/live", dependencies.Health)
	router.Handle("/ready", dependencies.Health)
	router.Handle(gatewaymonitoring.MetricsPath, dependencies.Monitoring)
	router.Handle(monitoringsdk.InternalDescriptorPath, dependencies.Monitoring)
	router.Handle(monitoringsdk.InternalSnapshotPath, dependencies.Monitoring)
	router.Handle("/api/model-management/v1/", dependencies.Management)
	router.Handle(browseridentity.BasePath+"/", dependencies.BrowserIdentity)
	router.Handle(frontendmodule.ModuleBasePath+"/", dependencies.FrontendModule)
	router.Handle("/api/llm/", dependencies.ModelDataPlane)
	if dependencies.PermissionUsages != nil {
		router.Handle(serviceidentity.PermissionUsagePath, dependencies.PermissionUsages)
	}
	return router, nil
}
