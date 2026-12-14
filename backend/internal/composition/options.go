package composition

import (
	"os"
	"strings"

	"github.com/domainry/praxis-llm-gateway/internal/composition/databasehost"
	"github.com/domainry/praxis-llm-gateway/internal/composition/identityclient"
	"github.com/domainry/praxis-llm-gateway/internal/composition/serviceprincipal"
)

type Options struct {
	Database                databasehost.Config
	Identity                identityclient.Config
	ServicePrincipal        serviceprincipal.Config
	BindHost                string
	WorkloadKeyID           string
	WorkloadPrivateKeyFile  string
	DevelopmentIdentityHost string
	DevelopmentPublicHost   string
	ManagementOrigins       string
	ControlEndpoint         string
	DevelopmentControlHost  string
	SecretEndpoint          string
	DevelopmentSecretHost   string
	UsageEndpoint           string
	DevelopmentUsageHost    string
	GuardEndpoint           string
	DevelopmentGuardHost    string
	RuntimeIssuer           string
	RuntimeTrustBundleFile  string
	PublicOrigin            string
	SettlementWorkerID      string
}

func LoadOptions() (Options, error) {
	database, err := databasehost.ConfigFromEnvironment()
	if err != nil {
		return Options{}, err
	}
	servicePrincipal, err := serviceprincipal.ConfigFromEnvironment()
	if err != nil {
		return Options{}, err
	}
	identity, err := identityclient.ConfigFromEnvironment()
	if err != nil {
		return Options{}, err
	}
	return Options{
		Database: database, Identity: identity, ServicePrincipal: servicePrincipal,
		BindHost:                environment("PRAXIS_LLM_GATEWAY_BIND_HOST", "0.0.0.0"),
		WorkloadKeyID:           environment("PRAXIS_LLM_GATEWAY_WORKLOAD_KEY_ID", ""),
		WorkloadPrivateKeyFile:  environment("PRAXIS_LLM_GATEWAY_WORKLOAD_PRIVATE_KEY_FILE", ""),
		DevelopmentIdentityHost: environment("PRAXIS_LLM_GATEWAY_DEVELOPMENT_IDENTITY_HOST", ""),
		DevelopmentPublicHost:   environment("PRAXIS_LLM_GATEWAY_DEVELOPMENT_PUBLIC_HOST", ""),
		ManagementOrigins:       environment("PRAXIS_LLM_GATEWAY_MANAGEMENT_ORIGINS", ""),
		ControlEndpoint:         environment("PRAXIS_CONTROL_SERVICE_ENDPOINT", ""),
		DevelopmentControlHost:  environment("PRAXIS_LLM_GATEWAY_DEVELOPMENT_CONTROL_HOST", ""),
		SecretEndpoint:          environment("PRAXIS_SECRET_ENDPOINT", ""),
		DevelopmentSecretHost:   environment("PRAXIS_LLM_GATEWAY_DEVELOPMENT_SECRET_HOST", ""),
		UsageEndpoint:           environment("PRAXIS_LLM_USAGE_ENDPOINT", ""),
		DevelopmentUsageHost:    environment("PRAXIS_LLM_GATEWAY_DEVELOPMENT_USAGE_HOST", ""),
		GuardEndpoint:           environment("PRAXIS_LLM_GUARD_ENDPOINT", ""),
		DevelopmentGuardHost:    environment("PRAXIS_LLM_GATEWAY_DEVELOPMENT_GUARD_HOST", ""),
		RuntimeIssuer:           environment("PRAXIS_IDENTITY_RUNTIME_ISSUER", ""),
		RuntimeTrustBundleFile:  environment("PRAXIS_IDENTITY_TRUST_BUNDLE_FILE", ""),
		PublicOrigin:            environment("PRAXIS_LLM_GATEWAY_PUBLIC_ORIGIN", ""),
		SettlementWorkerID:      environment("PRAXIS_LLM_GATEWAY_SETTLEMENT_WORKER_ID", ""),
	}, nil
}

func environment(name, fallback string) string {
	value := strings.TrimSpace(os.Getenv(name))
	if value == "" {
		return fallback
	}
	return value
}
