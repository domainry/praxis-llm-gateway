package composition

import (
	"context"
	"errors"
	"log/slog"
	"net"
	"net/http"
	"os/signal"
	"syscall"
	"time"

	"github.com/domainry/domainry-foundation/telemetry"
	identitysdk "github.com/domainry/domainry-identity-sdk"
	identitybrowser "github.com/domainry/domainry-identity-sdk/browsergateway"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	"github.com/domainry/praxis-llm-gateway/internal/composition/databasehost"
	"github.com/domainry/praxis-llm-gateway/internal/composition/identityclient"
	"github.com/domainry/praxis-llm-gateway/internal/composition/runtimeprincipal"
	"github.com/domainry/praxis-llm-gateway/internal/composition/serviceprincipal"
	"github.com/domainry/praxis-llm-gateway/internal/composition/settlementworker"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
	handlers "github.com/domainry/praxis-llm-gateway/internal/handlers/modelgateway"
	"github.com/domainry/praxis-llm-gateway/internal/httpapi"
	"github.com/domainry/praxis-llm-gateway/internal/httpapi/browseridentity"
	"github.com/domainry/praxis-llm-gateway/internal/httpapi/frontendmodule"
	monitoringhttp "github.com/domainry/praxis-llm-gateway/internal/httpapi/gatewaymonitoring"
	modelgatewayhttp "github.com/domainry/praxis-llm-gateway/internal/httpapi/modelgateway"
	"github.com/domainry/praxis-llm-gateway/internal/httpapi/systemhealth"
	"github.com/domainry/praxis-llm-gateway/internal/httpapi/tracecontext"
	"github.com/domainry/praxis-llm-gateway/internal/observability"
	monitoringruntime "github.com/domainry/praxis-llm-gateway/internal/runtimebindings/gatewaymonitoring"
	modelgatewayruntime "github.com/domainry/praxis-llm-gateway/internal/runtimebindings/modelgateway"
)

const (
	serviceName    = "praxis-llm-gateway"
	serviceVersion = "0.2.0"
	servicePort    = "31940"
)

func Run(options Options) error {
	startupContext, cancelStartup := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancelStartup()
	telemetryConfig, err := telemetry.ConfigFromEnvironment(serviceName, serviceVersion)
	if err != nil {
		return err
	}
	shutdownTelemetry, err := telemetry.Initialize(startupContext, telemetryConfig)
	if err != nil {
		return err
	}
	defer func() {
		shutdownCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		_ = shutdownTelemetry(shutdownCtx)
	}()
	servicePrincipalVerifier, err := serviceprincipal.Open(options.ServicePrincipal)
	if err != nil {
		return err
	}
	host, err := databasehost.Open(startupContext, options.Database)
	if err != nil {
		return err
	}
	defer host.Close()
	coordinator, err := databasehost.NewMigrationCoordinator(host)
	if err != nil {
		return err
	}
	if err := modelgatewayruntime.ApplyMigrations(startupContext, coordinator, host.Database(), host.Profile(), host.Renderer()); err != nil {
		return err
	}
	identityConfig := options.Identity
	identity, err := identityclient.Open(startupContext, identityConfig)
	if err != nil {
		return err
	}
	defer identity.Close(context.Background())
	browserGateway, err := identity.BrowserGateway(identitybrowser.Config{
		AllowGlobalApplication: true,
		ApplicationKey:         identitysdk.ApplicationKey(domain.GatewayAudience),
		Cookie: identitybrowser.CookieConfig{
			Name:     "praxis_llm_gateway_identity_refresh",
			Path:     browseridentity.BasePath,
			Secure:   !identityConfig.Development,
			SameSite: http.SameSiteLaxMode,
		},
	})
	if err != nil {
		return err
	}
	browserHandler, err := browseridentity.NewRoutes(browserGateway)
	if err != nil {
		return err
	}
	serviceIdentity, err := serviceidentity.NewClient(serviceidentity.ClientConfig{
		Endpoint: identityConfig.Endpoint, ApplicationKey: domain.GatewayAudience,
		KeyID:           options.WorkloadKeyID,
		PrivateKeyFile:  options.WorkloadPrivateKeyFile,
		Development:     identityConfig.Development,
		DevelopmentHost: options.DevelopmentIdentityHost,
	})
	if err != nil {
		return err
	}
	if err := identityclient.ReconcilePermissions(startupContext, serviceIdentity, identityConfig.CatalogTenantID); err != nil {
		return err
	}
	origins, err := modelgatewayhttp.ParseAllowedOrigins(
		options.ManagementOrigins, identityConfig.Development,
	)
	if err != nil {
		return err
	}
	writer, err := modelgatewayruntime.NewSQLConfigurationWriter(host.Database(), host.Profile(), host.Renderer())
	if err != nil {
		return err
	}
	reader, err := modelgatewayruntime.NewSQLConfigurationReader(host.Database(), host.Renderer())
	if err != nil {
		return err
	}
	auditor, err := modelgatewayruntime.NewSQLManagementSecurityAudit(host.Database(), host.Renderer())
	if err != nil {
		return err
	}
	rateLimiter, err := modelgatewayruntime.NewSQLManagementRateLimiter(host.Database(), host.Profile(), host.Renderer(), host.Driver())
	if err != nil {
		return err
	}
	clock := systemClock{}
	transport := modelgatewayruntime.NewTransport()
	defer transport.CloseIdleConnections()
	frontendHandler, err := frontendmodule.NewRoutes()
	if err != nil {
		return err
	}
	tokenSource, err := modelgatewayruntime.NewPraxisServiceTokenSource(serviceIdentity)
	if err != nil {
		return err
	}
	workspaceClient, err := modelgatewayruntime.NewControlWorkspaceClient(startupContext, modelgatewayruntime.ControlWorkspaceClientConfig{
		Endpoint: options.ControlEndpoint, Development: identityConfig.Development,
		DevelopmentHost: options.DevelopmentControlHost,
	}, tokenSource)
	if err != nil {
		return err
	}
	defer workspaceClient.CloseIdleConnections()
	secretClient, err := modelgatewayruntime.NewSecretClient(startupContext, modelgatewayruntime.SecretClientConfig{
		Endpoint: options.SecretEndpoint, Development: identityConfig.Development,
		DevelopmentHost: options.DevelopmentSecretHost,
	}, tokenSource)
	if err != nil {
		return err
	}
	defer secretClient.CloseIdleConnections()
	usageClient, err := modelgatewayruntime.NewUsageClient(startupContext, modelgatewayruntime.UsageClientConfig{
		Endpoint: options.UsageEndpoint, Development: identityConfig.Development,
		DevelopmentHost: options.DevelopmentUsageHost,
	}, tokenSource)
	if err != nil {
		return err
	}
	defer usageClient.CloseIdleConnections()
	dependencyRecorder := monitoringruntime.NewDependencyRecorder()
	observedUsage, err := monitoringruntime.ObserveUsage(usageClient, dependencyRecorder)
	if err != nil {
		return err
	}
	observedSecret, err := monitoringruntime.ObserveSecret(secretClient, dependencyRecorder)
	if err != nil {
		return err
	}
	contextClient, err := modelgatewayruntime.NewContextClient(startupContext, modelgatewayruntime.ContextClientConfig{
		Endpoint: options.GuardEndpoint, Development: identityConfig.Development,
		DevelopmentHost: options.DevelopmentGuardHost,
	}, tokenSource)
	if err != nil {
		return err
	}
	defer contextClient.CloseIdleConnections()
	routes, err := modelgatewayruntime.NewSQLRouteResolver(host.Database(), host.Renderer())
	if err != nil {
		return err
	}
	ledger, err := modelgatewayruntime.NewSQLLedger(host.Database(), host.Profile(), host.Renderer())
	if err != nil {
		return err
	}
	monitoringSource, err := modelgatewayruntime.NewSQLMonitoringSource(host.Database(), host.Renderer())
	if err != nil {
		return err
	}
	monitoring, err := monitoringhttp.NewRoutes(servicePrincipalVerifier, monitoringSource, dependencyRecorder)
	if err != nil {
		return err
	}
	permissionUsages, err := modelgatewayhttp.NewPermissionUsageRoutes(servicePrincipalVerifier, identityConfig.CatalogTenantID)
	if err != nil {
		return err
	}
	limiter, err := modelgatewayruntime.NewSQLInvocationLimiter(host.Database(), host.Profile(), host.Renderer(), host.Driver())
	if err != nil {
		return err
	}
	replay, err := modelgatewayruntime.NewSQLRuntimeReplayStore(host.Database(), host.Profile(), host.Renderer())
	if err != nil {
		return err
	}
	runtimeAuthenticator, err := runtimeprincipal.Open(runtimeprincipal.Config{
		Issuer:                options.RuntimeIssuer,
		TrustBundleFile:       options.RuntimeTrustBundleFile,
		Development:           identityConfig.Development,
		DevelopmentIssuerHost: options.DevelopmentIdentityHost,
		DevelopmentHTTPHost:   options.DevelopmentPublicHost,
	}, replay)
	if err != nil {
		return err
	}
	history := &handlers.RouteHistory{}
	monitoring.SetCircuitSource(history)
	monitoring.SetDependencyProbes(monitoringhttp.DependencyProbes{Secret: secretClient.ProbeReady, Usage: usageClient.ProbeReady})
	invocations := invocationOperations{history: history,
		workspaces: workspaceClient, routes: routes, meter: modelgatewayruntime.Meter{}, contexts: contextClient,
		usage: observedUsage, ledger: ledger, limiter: limiter, secrets: observedSecret, transport: transport, clock: clock,
	}
	management, err := modelgatewayhttp.NewManagement(modelgatewayhttp.Dependencies{
		Authenticator: identity.Authenticator(), Authorization: identity.Authorization(),
		Playground: invocations.Invoke, Discovery: transport, SavedDiscovery: savedModelDiscovery{reader, observedSecret, transport},
		Operations: managementOperations{history: history, writer: writer, reader: reader, prober: transport, clock: clock},
		Auditor:    auditor, RateLimiter: rateLimiter, Clock: clock,
		AllowedOrigins: origins, Development: identityConfig.Development,
	})
	if err != nil {
		return err
	}
	dataPlane, err := modelgatewayhttp.NewModelDataPlane(modelgatewayhttp.ModelDataPlaneConfig{
		CanonicalOrigin: options.PublicOrigin,
		Development:     identityConfig.Development,
		DevelopmentHost: options.DevelopmentPublicHost,
		Authenticator:   runtimeAuthenticator,
		Invoke:          invocations.Invoke,
	})
	if err != nil {
		return err
	}
	worker, err := settlementworker.New(ledger, observedUsage, clock, settlementworker.Config{
		Dispatch: handlers.SettlementDispatchConfig{
			WorkerID: options.SettlementWorkerID, Lease: time.Minute, Limit: 32,
			RetryBase: 5 * time.Second, MaxRetryDelay: 5 * time.Minute,
		},
		PollInterval: 500 * time.Millisecond, ErrorBackoff: 2 * time.Second,
	})
	if err != nil {
		return err
	}
	health := systemhealth.NewRoutes(host.Ping)
	router, err := httpapi.NewRouter(httpapi.RouterDependencies{
		Health: health, Monitoring: monitoring, Management: management,
		BrowserIdentity: browserHandler, FrontendModule: frontendHandler, ModelDataPlane: dataPlane,
		PermissionUsages: permissionUsages,
	})
	if err != nil {
		return err
	}
	server := newStandaloneHTTPServer(net.JoinHostPort(options.BindHost, servicePort), router)
	shutdownContext, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()
	workerErrors := make(chan error, 1)
	go func() {
		if workerErr := worker.Run(shutdownContext); workerErr != nil {
			workerErrors <- workerErr
			stop()
			return
		}
		workerErrors <- nil
	}()
	go func() {
		<-shutdownContext.Done()
		context, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		_ = server.Shutdown(context)
	}()
	slog.Info("praxis-llm-gateway listening", "address", server.Addr)
	serverErr := server.ListenAndServe()
	stop()
	workerErr := <-workerErrors
	if serverErr != nil && !errors.Is(serverErr, http.ErrServerClosed) {
		return serverErr
	}
	if workerErr != nil {
		return workerErr
	}
	return nil
}

func newStandaloneHTTPServer(addr string, router http.Handler) *http.Server {
	return &http.Server{
		Addr:              addr,
		Handler:           observability.WrapHTTP("praxis-llm-gateway", tracecontext.WithTraceparentMiddleware(router)),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		IdleTimeout:       60 * time.Second,
		MaxHeaderBytes:    32 << 10,
	}
}
