package modelgateway

import (
	"errors"
	"net/http"
	"strings"

	"github.com/domainry/domainry-foundation/action"
	identitysdk "github.com/domainry/domainry-identity-sdk"
	"github.com/domainry/praxis-identity-sdk/serviceidentity"
	domain "github.com/domainry/praxis-llm-gateway/internal/domain/modelgateway"
)

const PermissionSourceOwner = "service:" + domain.GatewayAudience

func PermissionDefinitions() []identitysdk.PermissionDefinition {
	return []identitysdk.PermissionDefinition{
		permissionDefinition(domain.CapabilityInvoke, "Invoke published models", "调用已发布模型", "公開モデルを呼び出す"),
		permissionDefinition(domain.CapabilityCatalogRead, "View published model catalog", "查看已发布模型目录", "公開モデルカタログを表示"),
		permissionDefinition(domain.CapabilityConnectionManage, "Manage model provider connections", "管理模型供应商连接", "モデルプロバイダー接続を管理"),
		permissionDefinition(domain.CapabilityPricingManage, "Manage model pricing", "管理模型定价", "モデル料金を管理"),
		permissionDefinition(domain.CapabilityRouteManage, "Manage model routes", "管理模型路由", "モデルルートを管理"),
	}
}

func permissionDefinition(capability, english, chinese, japanese string) identitysdk.PermissionDefinition {
	separator := strings.LastIndexByte(capability, '.')
	resource, operation := capability[:separator], capability[separator+1:]
	operationEnglish, operationChinese, operationJapanese := "Manage", "管理", "管理"
	if operation == "read" {
		operationEnglish, operationChinese, operationJapanese = "View", "查看", "表示"
	}
	return identitysdk.PermissionDefinition{
		PermissionKey: capability, ModuleKey: "model", GroupKey: resource,
		ResourceKey: resource, OperationKey: operation, Label: english,
		Description: english, Category: "Model Gateway", SourceKind: "module_http",
		GrantMode: "direct", ScopeKind: "none", DefaultLocale: "en",
		I18n: identitysdk.PermissionLocalizedText{
			"en":    {ModuleLabel: "Model Gateway", GroupLabel: "Model management", ResourceLabel: english, OperationLabel: operationEnglish, Label: english, Description: english},
			"zh-CN": {ModuleLabel: "模型网关", GroupLabel: "模型管理", ResourceLabel: chinese, OperationLabel: operationChinese, Label: chinese, Description: chinese},
			"ja":    {ModuleLabel: "モデルゲートウェイ", GroupLabel: "モデル管理", ResourceLabel: japanese, OperationLabel: operationJapanese, Label: japanese, Description: japanese},
		},
	}
}

func NewPermissionUsageRoutes(verifier *serviceidentity.Verifier, catalogTenant string) (http.Handler, error) {
	registry := action.NewRegistry()
	for _, definition := range PermissionDefinitions() {
		usage, err := permissionUsage(definition)
		if err != nil {
			return nil, err
		}
		if err := registry.Register(usage); err != nil {
			return nil, err
		}
	}
	if err := registry.Freeze(); err != nil {
		return nil, err
	}
	return serviceidentity.NewPermissionUsageHandler(verifier, registry, domain.GatewayAudience, catalogTenant)
}

func permissionUsage(definition identitysdk.PermissionDefinition) (action.ActionDefinition, error) {
	for _, policy := range managementEndpointPolicyTemplates {
		if policy.Capability == definition.PermissionKey {
			return serviceidentity.PermissionAction(PermissionSourceOwner, definition, string(policy.Method), policy.PathPattern, string(policy.Method) != http.MethodGet), nil
		}
	}
	if definition.PermissionKey == domain.CapabilityInvoke {
		usage := serviceidentity.PermissionAction(PermissionSourceOwner, definition, http.MethodPost, "/api/llm/routes/{routeKey}/v1/responses", true)
		usage.Exposures = []action.Exposure{action.ExposureOps}
		usage.IdempotencyDecision = "not_applicable"
		return usage, nil
	}
	return action.ActionDefinition{}, errors.New("Gateway permission has no executable usage")
}
