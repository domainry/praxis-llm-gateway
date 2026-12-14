#!/usr/bin/env bash
set -euo pipefail

repository_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
backend_root="$repository_root/backend"

if [[ -e "$repository_root/go.mod" || -e "$repository_root/go.sum" || -d "$repository_root/cmd" || -d "$repository_root/internal" ]]; then
  echo "root Go module or source tree is forbidden; use backend/" >&2
  exit 1
fi
if [[ ! -f "$backend_root/go.mod" || ! -f "$backend_root/go.sum" || ! -f "$backend_root/cmd/runtime/main.go" || ! -d "$backend_root/internal" ]]; then
  echo "backend module, runtime entry, or internal source is missing" >&2
  exit 1
fi
if find "$repository_root" -path '*/node_modules' -prune -o \( -name go.work -o -name vendor \) -print | grep -q .; then
  echo "go.work and vendored dependency source are forbidden" >&2
  exit 1
fi
module_count="$(find "$repository_root" -name go.mod -not -path '*/node_modules/*' | wc -l | tr -d ' ')"
if [[ "$module_count" != "1" ]]; then
  echo "exactly one Go module is required" >&2
  exit 1
fi
if grep -Eq '^[[:space:]]*replace([[:space:](]|$)' "$backend_root/go.mod"; then
  echo "local or remote replace directives are forbidden" >&2
  exit 1
fi
if ! grep -Eq '^[[:space:]]*github\.com/domainry/praxis-identity-sdk[[:space:]]+v[0-9]+\.[0-9]+\.[0-9]+$' "$backend_root/go.mod" ||
  rg -n 'github\.com/domainry/praxis-identity/(runtimeidentity|serviceidentity|securefile)' "$backend_root" --glob '*.go' >/dev/null; then
  echo "released Praxis Identity SDK dependency is required; Identity service packages are forbidden" >&2
  exit 1
fi
identity_client="$backend_root/internal/composition/identityclient/client.go"
legacy_identity_sources="$(rg -l 'IDENTITY_(SERVICE_ACCESS_TOKEN|TENANT_ID)' "$backend_root" --glob '*.go' --glob '!*_test.go' | LC_ALL=C sort || true)"
if [[ "$legacy_identity_sources" != "$identity_client" ]] ||
  ! grep -Fq 'praxis-llm-gateway forbids static Identity service credentials' "$identity_client" ||
  ! grep -Fq 'praxis-llm-gateway requires a global Identity application binding' "$identity_client"; then
  echo "legacy Identity credentials may only exist as fail-closed startup rejection" >&2
  exit 1
fi
while IFS= read -r directory; do
  case "$(basename "$directory")" in
    cmd|internal) ;;
    *)
      echo "unexpected backend directory: $directory" >&2
      exit 1
      ;;
  esac
done < <(find "$backend_root" -mindepth 1 -maxdepth 1 -type d | LC_ALL=C sort)
while IFS= read -r file; do
  case "$(basename "$file")" in
    go.mod|go.sum|model.json) ;;
    *)
      echo "unexpected backend file: $file" >&2
      exit 1
      ;;
  esac
done < <(find "$backend_root" -mindepth 1 -maxdepth 1 -type f | LC_ALL=C sort)
if rg -n '^[[:space:]]*Method[[:space:]]+string|validManagementMethod|case "(GET|POST|HEAD|OPTIONS)"' \
  "$backend_root/internal/domain/modelgateway/management_security.go" >/dev/null; then
  echo "management security methods must use the typed ManagementMethod boundary" >&2
  exit 1
fi
grep -q 'principal.TenantID, principal.SubjectID, principal.AuthorizationRevision, resourceDigest' \
  "$backend_root/internal/domain/modelgateway/configuration.go"
grep -q 'commandDigest != mutation.CommandDigest' \
  "$backend_root/internal/runtimebindings/modelgateway/sql_configuration.go"

invocation_security_domain="$backend_root/internal/domain/modelgateway/invocation_security.go"
invocation_handler="$backend_root/internal/handlers/modelgateway/service.go"
invocation_ledger="$backend_root/internal/runtimebindings/modelgateway/sql_ledger.go"
invocation_schema="$backend_root/internal/runtimebindings/modelgateway/sql_schema.go"
if [[ ! -f "$invocation_security_domain" ]] ||
  ! rg -q 'type InvocationSecurityEvent struct' "$invocation_security_domain" ||
  ! rg -q 'func \(event InvocationSecurityEvent\) GoString\(\) string' "$invocation_security_domain" ||
  ! rg -q 'RecordInvocationSecurityEvent\(context\.Context, domain\.InvocationSecurityEvent\)' "$invocation_handler" ||
  ! rg -q 'rejectBeforeInvocation\(ctx, capabilities, input, domain\.InvocationWorkspaceDenied' "$invocation_handler" ||
  ! rg -q 'rejectBeforeInvocation\(ctx, capabilities, input, domain\.InvocationRouteScopeMismatch' "$invocation_handler" ||
  ! rg -q 'rejectBeforeInvocation\(ctx, capabilities, input, domain\.InvocationContextDenied' "$invocation_handler" ||
  ! rg -q 'rejectBeforeInvocation\(ctx, capabilities, input, domain\.InvocationUsageDenied' "$invocation_handler" ||
  ! rg -q 'func \(ledger \*SQLLedger\) RecordInvocationSecurityEvent' "$invocation_ledger"; then
  echo "authenticated pre-ledger model denials require a typed redacted security event" >&2
  exit 1
fi
invocation_security_schema="$(sed -n '/schema.NewTable(renderer, invocationSecurityEventTable)/,/PrimaryKey("event_id")/p' "$invocation_schema")"
if [[ -z "$invocation_security_schema" ]] ||
  grep -Eq 'schema\.Column\("[^" ]*(token|secret|credential|prompt|body|header|model|workspace_id|route_key)[^" ]*"' <<<"$invocation_security_schema"; then
  echo "invocation security schema must use resource digests and must not persist request or credential material" >&2
  exit 1
fi

monitoring_routes="$backend_root/internal/httpapi/gatewaymonitoring/routes.go"
if ! rg -q 'snapshotCaller[[:space:]]*=[[:space:]]*"praxis-monitoring"' "$monitoring_routes" ||
  ! rg -q 'metricsCaller[[:space:]]*=[[:space:]]*"praxis-prometheus-scraper"' "$monitoring_routes" ||
  ! rg -q 'authorize\(metricsCaller, metricsGrant' "$monitoring_routes" ||
  ! rg -q 'NewInstallationProvider' "$monitoring_routes"; then
  echo "Gateway Metrics must use the installation provider and separate scraper caller" >&2
  exit 1
fi

frontend_root="$repository_root/frontend"
frontend_module="$backend_root/internal/httpapi/frontendmodule"
if [[ ! -f "$frontend_root/package.json" || ! -f "$frontend_root/src/index.tsx" ||
  ! -f "$frontend_module/routes.go" || ! -f "$frontend_module/assets/module.json" ||
  ! -f "$frontend_module/assets/praxis-llm-gateway-module.v0.2.0.js" ]]; then
  echo "Source Owner frontend source or embedded distribution is missing" >&2
  exit 1
fi
for locale in en-US zh-CN ja-JP; do
  if [[ ! -f "$frontend_root/src/locales/$locale.ts" ]]; then
    echo "frontend locale is missing: $locale" >&2
    exit 1
  fi
done
if rg -n '<(button|input|select)([[:space:]>])' "$frontend_root/src" --glob '*.tsx' --glob '!**/components/ui/**' >/dev/null; then
  echo "frontend controls must use the shared module primitives" >&2
  exit 1
fi
if rg -n 'dangerouslySetInnerHTML|\.innerHTML|\beval\(|\bFunction\(|localStorage|sessionStorage|document\.cookie' \
  "$frontend_root/src" --glob '*.{ts,tsx}' >/dev/null; then
  echo "unsafe browser sinks or token-capable storage are forbidden" >&2
  exit 1
fi
if rg -n 'Authorization|Bearer [A-Za-z0-9]|api[_-]?key[[:space:]]*[:=]' \
  "$frontend_root/src" --glob '*.{ts,tsx}' --glob '!**/locales/*' >/dev/null; then
  echo "frontend must delegate authentication and must not accept provider credentials" >&2
  exit 1
fi
if ! rg -q 'credentials:[[:space:]]*"omit"' "$frontend_root/src/project-client.ts" ||
  ! rg -q 'browser_session_path.*api/model/v1/auth' "$frontend_module/assets/module.json" ||
  ! rg -q 'mountPraxisModelCatalogModule' "$frontend_root/src/index.tsx" ||
  ! rg -q 'mountPraxisModelConnectionsModule' "$frontend_root/src/index.tsx" ||
  ! rg -q 'mountPraxisModelPricingModule' "$frontend_root/src/index.tsx" ||
  ! rg -q 'mountPraxisModelRoutesModule' "$frontend_root/src/index.tsx"; then
  echo "frontend broker, browser session, or Source Owner route contract is incomplete" >&2
  exit 1
fi
GOWORK=off go run "$repository_root/scripts/quality/backend-domain-predicate-gate.go" --project "$backend_root"

