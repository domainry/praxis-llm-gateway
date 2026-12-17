import { modelAudience, type PraxisModelHost } from "./contracts";

export type ConnectionStatus = "active" | "revoked";
export type PricingStatus = "published" | "retired";
export type RouteStatus = "published" | "disabled";
export type ModelProtocol = "openai_responses" | "openai_chat" | "anthropic_messages" | "google_generate_content";
export type AuthScheme = "bearer" | "x_api_key" | "custom_header";
export type RoutingStrategy = "primary" | "weighted" | "low_cost" | "low_latency";
export type OverrideScopeType = "organization" | "role" | "user";

export interface RouteTargetConfig {
  connectionKey: string;
  connectionRevision: string;
  pricingRevision: string;
  protocol: ModelProtocol;
  upstreamModel: string;
  weight: number;
}

export interface RouteFallbackConfig {
  connectionKey: string;
  connectionRevision: string;
  pricingRevision: string;
  protocol: ModelProtocol;
  upstreamModel: string;
  onStatuses?: number[];
  onTimeout?: boolean;
}

export interface RouteOverrideConfig {
  scopeType: OverrideScopeType;
  scopeId: string;
  connectionKey: string;
  connectionRevision: string;
  pricingRevision: string;
  protocol: ModelProtocol;
  upstreamModel: string;
}

export interface ModelAccessRuleConfig {
  effect: "allow" | "deny";
  scopeType: "all" | "organization" | "role" | "user";
  scopeId?: string;
  includeSubOrgs?: boolean;
  status?: "active" | "disabled";
}

export interface RoutingPolicy {
  strategy?: RoutingStrategy;
  targets?: RouteTargetConfig[];
  fallbacks?: RouteFallbackConfig[];
  overrides?: RouteOverrideConfig[];
  accessRules?: ModelAccessRuleConfig[];
}

export interface RouteProbeTargetResult {
  selection?: string;
  role: string;
  connectionKey: string;
  connectionRevision: string;
  provider: string;
  upstream: string;
  upstreamModel: string;
  reachable: boolean;
  httpStatus: number;
  latencyMs: number;
  errorClass?: string;
}

export interface RouteProbeResult {
  routeKey: string;
  routeRevision: string;
  checkedAt: string;
  targets: RouteProbeTargetResult[];
}

export interface CatalogRoute {
  routeKey: string;
  routeRevision: string;
  protocol: ModelProtocol;
  model: string;
  maxOutputTokens: number;
}

export interface ProviderConnection {
  connectionKey: string;
  connectionRevision: string;
  provider: string;
  upstream: string;
  credentialSecretId: string;
  credentialGrantId: string;
  credentialPurpose: "native_model_provider";
  authScheme: AuthScheme;
  authHeaderName?: string;
  status: ConnectionStatus;
  revision: number;
}

export interface PricingRevision {
  pricingRevision: string;
  currency: "USD" | "CNY";
  inputProviderMicrosPerMillion: number;
  outputProviderMicrosPerMillion: number;
  cacheReadProviderMicrosPerMillion: number;
  cacheWriteProviderMicrosPerMillion: number;
  inputCreditUnitsPerMillion: number;
  outputCreditUnitsPerMillion: number;
  cacheReadCreditUnitsPerMillion: number;
  cacheWriteCreditUnitsPerMillion: number;
  status: PricingStatus;
  revision: number;
}

export interface ModelRoute {
  routeKey: string;
  routeRevision: string;
  connectionKey: string;
  connectionRevision: string;
  pricingRevision: string;
  protocol: ModelProtocol;
  upstreamModel: string;
  maxRequestBytes: number;
  maxOutputTokens: number;
  maxRequestsPerMinute: number;
  maxConcurrentInvocations: number;
  maxInvocationDurationMillis: number;
  routingPolicy?: RoutingPolicy;
  status: RouteStatus;
  revision: number;
}

export interface CursorPage<T> { items: T[]; nextCursor?: string }

export type PublishConnectionInput = Omit<ProviderConnection, "status" | "revision">;
export type PublishPricingInput = Omit<PricingRevision, "status" | "revision">;
export type PublishRouteInput = Omit<ModelRoute, "status" | "revision"> & { expectedRevision: number; publisherOnly?:boolean };

export class ApiFailure extends Error {
  constructor(readonly status: number, readonly code: string) {
    super(code);
    this.name = "ApiFailure";
  }
}

const basePath = "/api/model-management/v1";
const identifier = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/;
const pricingIdentifier = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/;
const cursorPattern = /^[A-Za-z0-9_-]{1,1024}$/;
const headerNamePattern = /^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,191}$/;
const forbiddenAuthenticationHeaders = new Set([
  "authorization", "x-api-key", "x-goog-api-key", "host", "cookie", "set-cookie", "connection",
  "proxy-authorization", "proxy-authenticate", "transfer-encoding", "upgrade", "forwarded",
  "x-forwarded-for", "x-forwarded-host", "x-forwarded-proto",
]);
const protocols = new Set<ModelProtocol>(["openai_responses", "openai_chat", "anthropic_messages", "google_generate_content"]);
const authSchemes = new Set<AuthScheme>(["bearer", "x_api_key", "custom_header"]);

export function listCatalog(host: PraxisModelHost, cursor?: string, signal?: AbortSignal, limit = 20): Promise<CursorPage<CatalogRoute>> {
  return list(host, `${basePath}/catalog`, cursor, parseCatalogRoute, signal, limit);
}

export function listConnections(host: PraxisModelHost, cursor?: string, signal?: AbortSignal, limit = 20): Promise<CursorPage<ProviderConnection>> {
  return list(host, `${basePath}/connections`, cursor, parseConnection, signal, limit);
}

export function listPricing(host: PraxisModelHost, cursor?: string, signal?: AbortSignal, limit = 20): Promise<CursorPage<PricingRevision>> {
  return list(host, `${basePath}/pricing-revisions`, cursor, parsePricing, signal, limit);
}

export function listRoutes(host: PraxisModelHost, cursor?: string, signal?: AbortSignal, limit = 20): Promise<CursorPage<ModelRoute>> {
  return list(host, `${basePath}/routes`, cursor, parseRoute, signal, limit);
}

export async function publishConnection(host: PraxisModelHost, input: PublishConnectionInput, signal?: AbortSignal, requestId?: string): Promise<ProviderConnection> {
  const value = await mutation(host, `${basePath}/connections`, {
    connection_key: input.connectionKey,
    connection_revision: input.connectionRevision,
    provider: input.provider,
    upstream: input.upstream,
    credential_secret_id: input.credentialSecretId,
    credential_grant_id: input.credentialGrantId,
    credential_purpose: input.credentialPurpose,
    auth_scheme: input.authScheme,
    ...(input.authHeaderName ? { auth_header_name: input.authHeaderName } : {}),
  }, undefined, signal, false, requestId);
  const connection = parseConnection(value.body);
  if (connection.revision !== value.revision) invalidResponse();
  return connection;
}

export async function revokeConnection(host: PraxisModelHost, value: ProviderConnection, signal?: AbortSignal): Promise<void> {
  assertIdentifier(value.connectionKey);
  assertIdentifier(value.connectionRevision);
  const result = await mutation(
    host,
    `${basePath}/connections/${encodeURIComponent(value.connectionKey)}/revisions/${encodeURIComponent(value.connectionRevision)}/revoke`,
    undefined,
    value.revision,
    signal,
  );
  parseMutationStatus(result, "revoked");
}

export async function publishPricing(host: PraxisModelHost, input: PublishPricingInput, signal?: AbortSignal, requestId?:string): Promise<PricingRevision> {
  const value = await mutation(host, `${basePath}/pricing-revisions`, pricingWire(input), undefined, signal,false,requestId);
  const pricing = parsePricing(value.body);
  if (pricing.revision !== value.revision) invalidResponse();
  return pricing;
}

export async function retirePricing(host: PraxisModelHost, value: PricingRevision, signal?: AbortSignal): Promise<void> {
  assertPricingIdentifier(value.pricingRevision);
  const result = await mutation(host, `${basePath}/pricing-revisions/${encodeURIComponent(value.pricingRevision)}/retire`, undefined, value.revision, signal);
  parseMutationStatus(result, "retired");
}

export async function issueRouteGrants(host: PraxisModelHost, input: PublishRouteInput, signal?: AbortSignal, requestId?:string) {
  if (!host.issueRouteGrant) throw new ApiFailure(403, "forbidden");
  const policy = input.routingPolicy;
  const targets = [input, ...(policy?.targets ?? []), ...(policy?.fallbacks ?? []), ...(policy?.overrides ?? [])];
  const required = new Set<string>();
  const key = (item: Pick<ProviderConnection, "connectionKey" | "connectionRevision">) =>
    item.connectionKey + "\0" + item.connectionRevision;
  for (const target of targets) {
    if (!validIdentifier(target.connectionKey) || !validIdentifier(target.connectionRevision) || !validModel(target.upstreamModel)) {
      throw new ApiFailure(400, "invalid_request");
    }
    required.add(key(target));
  }
  const selected: ProviderConnection[] = [];
  const seen = new Set<string>();
  let cursor: string | undefined;
  do {
    const page = await listConnections(host, cursor, signal, 100);
    for (const connection of page.items) {
      if (connection.status === "active" && required.delete(key(connection))) selected.push(connection);
    }
    cursor = page.nextCursor;
    if (cursor && seen.has(cursor)) invalidResponse();
    if (cursor) seen.add(cursor);
  } while (cursor && required.size);
  if (required.size) throw new ApiFailure(409, "connection_unavailable");
  const grants = [];
  for (const {connectionKey, connectionRevision, credentialSecretId} of selected) {
    signal?.throwIfAborted();
    const grantId = await host.issueRouteGrant({
      requestId:requestId && "grant-"+requestId+"-"+grants.length,secretId: credentialSecretId, routeKey: input.routeKey, routeRevision: input.routeRevision, connectionKey, connectionRevision,
    });
    if (!validIdentifier(grantId)) invalidResponse();
    grants.push({ connection_key: connectionKey, connection_revision: connectionRevision, grant_id: grantId });
  }
  return grants;
}

export async function publishRoute(host: PraxisModelHost, input: PublishRouteInput, signal?: AbortSignal, requestId?:string): Promise<ModelRoute> {
  const wirePolicy = input.routingPolicy ? routingPolicyWire(input.routingPolicy, input.protocol) : undefined;
  const grants = await issueRouteGrants(host, input, signal,requestId);
  const result = await mutation(host, `${basePath}/routes`, {
    grants,
    ...(input.publisherOnly?{publisher_only:true}:{}),
    route_key: input.routeKey,
    route_revision: input.routeRevision,
    connection_key: input.connectionKey,
    connection_revision: input.connectionRevision,
    pricing_revision: input.pricingRevision,
    protocol: input.protocol,
    upstream_model: input.upstreamModel,
    max_request_bytes: input.maxRequestBytes,
    max_output_tokens: input.maxOutputTokens,
    max_requests_per_minute: input.maxRequestsPerMinute,
    max_concurrent_invocations: input.maxConcurrentInvocations,
    max_invocation_duration_ms: input.maxInvocationDurationMillis,
    ...(wirePolicy ? { routing_policy: wirePolicy } : {}),
  }, input.expectedRevision, signal, true,requestId);
  const route = parseRoute(result.body);
  if (route.revision !== result.revision) invalidResponse();
  return route;
}

export async function probeRoute(host: PraxisModelHost, routeKey: string, signal?: AbortSignal): Promise<RouteProbeResult> {
  assertIdentifier(routeKey);
  const response = await request(host, `${basePath}/routes/${encodeURIComponent(routeKey)}/probe`, { method: "GET", signal });
  const value = await responseJSON(response);
  if (!record(value) || typeof value.route_key !== "string" || typeof value.route_revision !== "string" || !Array.isArray(value.targets)) {
    invalidResponse();
  }
  return {
    routeKey: value.route_key,
    routeRevision: value.route_revision,
    checkedAt: typeof value.checked_at === "string" ? value.checked_at : "",
    targets: value.targets.map((entry) => {
      if (!record(entry)) invalidResponse();
      return {
        role: String(entry.role ?? "primary"),
        connectionKey: String(entry.connection_key ?? ""),
        connectionRevision: String(entry.connection_revision ?? ""),
        provider: String(entry.provider ?? ""),
        upstream: String(entry.upstream ?? ""),
        upstreamModel: String(entry.upstream_model ?? ""),
        reachable: Boolean(entry.reachable),
        httpStatus: typeof entry.http_status === "number" ? entry.http_status : 0,
        selection: explainSelection(entry.selection),
        latencyMs: typeof entry.latency_ms === "number" ? entry.latency_ms : 0,
        ...(typeof entry.error_class === "string" && entry.error_class ? { errorClass: entry.error_class } : {}),
      };
    }),
  };
}

export async function disableRoute(host: PraxisModelHost, value: ModelRoute, disabledRouteRevision: string, signal?: AbortSignal): Promise<void> {
  assertIdentifier(value.routeKey);
  assertIdentifier(disabledRouteRevision);
  const result = await mutation(host, `${basePath}/routes/${encodeURIComponent(value.routeKey)}/disable`, {
    disabled_route_revision: disabledRouteRevision,
  }, value.revision, signal);
  parseMutationStatus(result, "disabled");
}

async function list<T>(
  host: PraxisModelHost,
  path: string,
  cursor: string | undefined,
  parseItem: (value: unknown) => T,
  signal?: AbortSignal,
  limit = 20,
): Promise<CursorPage<T>> {
  if (!positiveInteger(limit) || limit > 100) throw new ApiFailure(400, "invalid_request");
  const query = new URLSearchParams({ limit: String(limit) });
  if (cursor !== undefined) {
    if (!cursorPattern.test(cursor)) throw new ApiFailure(400, "invalid_request");
    query.set("cursor", cursor);
  }
  const response = await request(host, `${path}?${query.toString()}`, { method: "GET", signal });
  const value = await responseJSON(response);
  if (!record(value) || !(exactKeys(value, ["items"]) || exactKeys(value, ["items", "next_cursor"])) ||
      !Array.isArray(value.items) || value.items.length > 100 ||
      ("next_cursor" in value && (typeof value.next_cursor !== "string" || !cursorPattern.test(value.next_cursor)))) invalidResponse();
  return {
    items: value.items.map(parseItem),
    ...(typeof value.next_cursor === "string" ? { nextCursor: value.next_cursor } : {}),
  };
}

async function mutation(
  host: PraxisModelHost,
  path: string,
  body: Record<string, unknown> | undefined,
  expectedRevision: number | undefined,
  signal?: AbortSignal,
  allowZero = false,
  requestId?: string,
): Promise<{ body: unknown; revision: number }> {
  if (expectedRevision !== undefined && !(allowZero ? nonNegativeInteger(expectedRevision) : positiveInteger(expectedRevision))) {
    throw new ApiFailure(400, "invalid_request");
  }
  const response = await request(host, path, {
    method: "POST",
    headers: {
      "Idempotency-Key": requestId ?? crypto.randomUUID(),
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      ...(expectedRevision === undefined ? {} : { "If-Match": `"${expectedRevision}"` }),
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    signal,
  });
  return { body: await responseJSON(response), revision: responseRevision(response) };
}

function request(host: PraxisModelHost, path: string, init: RequestInit): Promise<Response> {
  return host.request({
    ...(path===basePath+"/connections/discover"?{errorPresentation:"inline" as const}:{}),
    audience: modelAudience,
    path,
    init: { ...init, credentials: "omit", headers: { Accept: "application/json", ...(init.headers ?? {}) } },
  });
}

export function parseCatalogRoute(value: unknown): CatalogRoute {
  if (!record(value) || !exactKeys(value, ["route_key", "route_revision", "protocol", "model", "max_output_tokens"]) ||
      !validIdentifier(value.route_key) || !validIdentifier(value.route_revision) || !validProtocol(value.protocol) ||
      !validText(value.model, 256) || !positiveInteger(value.max_output_tokens)) invalidResponse();
  return {
    routeKey: value.route_key,
    routeRevision: value.route_revision,
    protocol: value.protocol,
    model: value.model,
    maxOutputTokens: value.max_output_tokens,
  };
}

export function parseConnection(value: unknown): ProviderConnection {
  if (!record(value)) invalidResponse();
  const baseKeys = ["connection_key", "connection_revision", "provider", "upstream", "credential_secret_id", "credential_grant_id", "credential_purpose", "auth_scheme", "status", "revision"];
  const keys = "auth_header_name" in value ? [...baseKeys, "auth_header_name"] : baseKeys;
  if (!exactKeys(value, keys) || !validIdentifier(value.connection_key) || !validIdentifier(value.connection_revision) ||
      !validIdentifier(value.provider) || !validUpstreamURL(value.upstream) || !validIdentifier(value.credential_secret_id) ||
      !validIdentifier(value.credential_grant_id) || value.credential_purpose !== "native_model_provider" ||
      !validAuthScheme(value.auth_scheme) || (value.status !== "active" && value.status !== "revoked") ||
      !positiveInteger(value.revision) || ("auth_header_name" in value && !validHeaderName(value.auth_header_name))) invalidResponse();
  if (value.auth_scheme === "custom_header" && !("auth_header_name" in value) || value.auth_scheme !== "custom_header" && "auth_header_name" in value) invalidResponse();
  return {
    connectionKey: value.connection_key,
    connectionRevision: value.connection_revision,
    provider: value.provider,
    upstream: value.upstream,
    credentialSecretId: value.credential_secret_id,
    credentialGrantId: value.credential_grant_id,
    credentialPurpose: "native_model_provider",
    authScheme: value.auth_scheme,
    ...(typeof value.auth_header_name === "string" ? { authHeaderName: value.auth_header_name } : {}),
    status: value.status,
    revision: value.revision,
  };
}

export function parsePricing(value: unknown): PricingRevision {
  const keys = [
    "pricing_revision", "currency", "input_provider_micros_per_million", "output_provider_micros_per_million",
    "cache_read_provider_micros_per_million", "cache_write_provider_micros_per_million",
    "input_credit_units_per_million", "output_credit_units_per_million",
    "cache_read_credit_units_per_million", "cache_write_credit_units_per_million", "status", "revision",
  ];
  if (!record(value) || !exactKeys(value, keys) || !validPricingIdentifier(value.pricing_revision) ||
      (value.currency !== "USD" && value.currency !== "CNY") ||
      !keys.slice(2, 10).every((key) => nonNegativeInteger(value[key])) ||
      (value.status !== "published" && value.status !== "retired") || !positiveInteger(value.revision)) invalidResponse();
  return {
    pricingRevision: value.pricing_revision,
    currency: value.currency,
    inputProviderMicrosPerMillion: value.input_provider_micros_per_million as number,
    outputProviderMicrosPerMillion: value.output_provider_micros_per_million as number,
    cacheReadProviderMicrosPerMillion: value.cache_read_provider_micros_per_million as number,
    cacheWriteProviderMicrosPerMillion: value.cache_write_provider_micros_per_million as number,
    inputCreditUnitsPerMillion: value.input_credit_units_per_million as number,
    outputCreditUnitsPerMillion: value.output_credit_units_per_million as number,
    cacheReadCreditUnitsPerMillion: value.cache_read_credit_units_per_million as number,
    cacheWriteCreditUnitsPerMillion: value.cache_write_credit_units_per_million as number,
    status: value.status,
    revision: value.revision,
  };
}

export function parseRoute(value: unknown): ModelRoute {
  const baseKeys = ["route_key", "route_revision", "connection_key", "connection_revision", "pricing_revision", "protocol", "upstream_model",
    "max_request_bytes", "max_output_tokens", "max_requests_per_minute", "max_concurrent_invocations", "max_invocation_duration_ms", "status", "revision"];
  if (!record(value)) invalidResponse();
  const keys = "routing_policy" in value ? [...baseKeys, "routing_policy"] : baseKeys;
  if (!exactKeys(value, keys) ||
      ![value.route_key, value.route_revision, value.connection_key, value.connection_revision].every(validIdentifier) ||
      !validPricingIdentifier(value.pricing_revision) || !validProtocol(value.protocol) || !validText(value.upstream_model, 256) ||
      !baseKeys.slice(7, 12).every((key) => positiveInteger(value[key])) ||
      (value.status !== "published" && value.status !== "disabled") || !positiveInteger(value.revision)) invalidResponse();
  const routingPolicy = "routing_policy" in value ? parseRoutingPolicy(value.routing_policy) : undefined;
  return {
    routeKey: value.route_key as string,
    routeRevision: value.route_revision as string,
    connectionKey: value.connection_key as string,
    connectionRevision: value.connection_revision as string,
    pricingRevision: value.pricing_revision as string,
    protocol: value.protocol,
    upstreamModel: value.upstream_model,
    maxRequestBytes: value.max_request_bytes as number,
    maxOutputTokens: value.max_output_tokens as number,
    maxRequestsPerMinute: value.max_requests_per_minute as number,
    maxConcurrentInvocations: value.max_concurrent_invocations as number,
    maxInvocationDurationMillis: value.max_invocation_duration_ms as number,
    ...(routingPolicy ? { routingPolicy } : {}),
    status: value.status,
    revision: value.revision,
  };
}

function parseRoutingPolicy(value: unknown): RoutingPolicy | undefined {
  if (!record(value)) return undefined;
  const policy: RoutingPolicy = {};
  if (value.strategy === "primary" || value.strategy === "weighted" || value.strategy==="low_cost" || value.strategy==="low_latency") policy.strategy = value.strategy;
  if (Array.isArray(value.targets) && value.targets.length > 0) {
    policy.targets = value.targets.filter(record).map((t) => ({
      connectionKey: String(t.connection_key ?? ""),
      connectionRevision: String(t.connection_revision ?? ""),
      pricingRevision: String(t.pricing_revision ?? ""),
      protocol: validProtocol(t.protocol) ? t.protocol : "openai_responses",
      upstreamModel: String(t.upstream_model ?? ""),
      weight: typeof t.weight === "number" ? t.weight : 50,
    }));
  }
  if (Array.isArray(value.fallbacks) && value.fallbacks.length > 0) {
    policy.fallbacks = value.fallbacks.filter(record).map((fb) => ({
      connectionKey: String(fb.connection_key ?? ""),
      connectionRevision: String(fb.connection_revision ?? ""),
      pricingRevision: String(fb.pricing_revision ?? ""),
      protocol: validProtocol(fb.protocol) ? fb.protocol : "openai_responses",
      upstreamModel: String(fb.upstream_model ?? ""),
      ...(Array.isArray(fb.on_statuses) ? { onStatuses: fb.on_statuses.filter((s): s is number => typeof s === "number") } : {}),
      ...(typeof fb.on_timeout === "boolean" ? { onTimeout: fb.on_timeout } : {}),
    }));
  }
  if (Array.isArray(value.overrides) && value.overrides.length > 0) {
    policy.overrides = value.overrides.filter(record).map((ov) => ({
      scopeType: (ov.scope_type === "organization" || ov.scope_type === "role" || ov.scope_type === "user") ? ov.scope_type : "organization",
      scopeId: String(ov.scope_id ?? ""),
      connectionKey: String(ov.connection_key ?? ""),
      connectionRevision: String(ov.connection_revision ?? ""),
      pricingRevision: String(ov.pricing_revision ?? ""),
      protocol: validProtocol(ov.protocol) ? ov.protocol : "openai_responses",
      upstreamModel: String(ov.upstream_model ?? ""),
    }));
  }
  if (Array.isArray(value.access_rules) && value.access_rules.length > 0) {
    policy.accessRules = value.access_rules.filter(record).map((r) => ({
      effect: r.effect === "deny" ? "deny" : "allow",
      scopeType: (r.scope_type === "all" || r.scope_type === "organization" || r.scope_type === "role" || r.scope_type === "user") ? r.scope_type : "all",
      ...(typeof r.scope_id === "string" && r.scope_id ? { scopeId: r.scope_id } : {}),
      ...(typeof r.include_sub_orgs === "boolean" ? { includeSubOrgs: r.include_sub_orgs } : {}),
      ...(r.status === "disabled" ? { status: "disabled" } : { status: "active" }),
    }));
  }
  if (!policy.strategy && !policy.targets?.length && !policy.fallbacks?.length && !policy.overrides?.length && !policy.accessRules?.length) return undefined;
  return policy;
}

function routingPolicyWire(policy: RoutingPolicy, defaultProtocol: ModelProtocol): Record<string, unknown> | undefined {
  const strategy = policy.strategy ?? "primary";
  const targets = (policy.targets ?? []).filter((t) => t.connectionKey && t.connectionRevision && t.upstreamModel);
  const fallbacks = (policy.fallbacks ?? []).filter((fb) => fb.connectionKey && fb.connectionRevision && fb.upstreamModel);
  const overrides = (policy.overrides ?? []).filter((ov) => ov.scopeId && ov.connectionKey && ov.connectionRevision && ov.upstreamModel);
  const accessRules = (policy.accessRules ?? []).filter((r) => r.scopeType === "all" || Boolean(r.scopeId));
  if (strategy === "primary" && targets.length === 0 && fallbacks.length === 0 && overrides.length === 0 && accessRules.length === 0) {
    return undefined;
  }
  return {
    strategy,
    ...(targets.length > 0 ? {
      targets: targets.map((t) => ({
        connection_key: t.connectionKey,
        connection_revision: t.connectionRevision,
        pricing_revision: t.pricingRevision,
        protocol: t.protocol || defaultProtocol,
        upstream_model: t.upstreamModel,
        weight: t.weight,
      })),
    } : {}),
    ...(fallbacks.length > 0 ? {
      fallbacks: fallbacks.map((fb) => ({
        connection_key: fb.connectionKey,
        connection_revision: fb.connectionRevision,
        pricing_revision: fb.pricingRevision,
        protocol: fb.protocol || defaultProtocol,
        upstream_model: fb.upstreamModel,
        ...(fb.onStatuses?.length ? { on_statuses: fb.onStatuses } : {}),
        ...(typeof fb.onTimeout === "boolean" ? { on_timeout: fb.onTimeout } : {}),
      })),
    } : {}),
    ...(overrides.length > 0 ? {
      overrides: overrides.map((ov) => ({
        scope_type: ov.scopeType,
        scope_id: ov.scopeId,
        connection_key: ov.connectionKey,
        connection_revision: ov.connectionRevision,
        pricing_revision: ov.pricingRevision,
        protocol: ov.protocol || defaultProtocol,
        upstream_model: ov.upstreamModel,
      })),
    } : {}),
    ...(accessRules.length > 0 ? {
      access_rules: accessRules.map((r) => ({
        effect: r.effect,
        scope_type: r.scopeType,
        ...(r.scopeType !== "all" && r.scopeId ? { scope_id: r.scopeId } : {}),
        ...(r.includeSubOrgs ? { include_sub_orgs: true } : {}),
        status: r.status ?? "active",
      })),
    } : {}),
  };
}

function pricingWire(input: PublishPricingInput): Record<string, unknown> {
  return {
    pricing_revision: input.pricingRevision,
    currency: input.currency,
    input_provider_micros_per_million: input.inputProviderMicrosPerMillion,
    output_provider_micros_per_million: input.outputProviderMicrosPerMillion,
    cache_read_provider_micros_per_million: input.cacheReadProviderMicrosPerMillion,
    cache_write_provider_micros_per_million: input.cacheWriteProviderMicrosPerMillion,
    input_credit_units_per_million: input.inputCreditUnitsPerMillion,
    output_credit_units_per_million: input.outputCreditUnitsPerMillion,
    cache_read_credit_units_per_million: input.cacheReadCreditUnitsPerMillion,
    cache_write_credit_units_per_million: input.cacheWriteCreditUnitsPerMillion,
  };
}

function parseMutationStatus(result: { body: unknown; revision: number }, status: "revoked" | "retired" | "disabled"): void {
  if (!record(result.body) || !exactKeys(result.body, ["status", "revision"]) ||
      result.body.status !== status || result.body.revision !== result.revision) invalidResponse();
}

function responseRevision(response: Response): number {
  const raw = response.headers.get("ETag");
  if (raw === null || !/^"[1-9][0-9]*"$/.test(raw)) invalidResponse();
  const token = raw.slice(1, -1);
  const revision = Number(token);
  if (!positiveInteger(revision) || String(revision) !== token) invalidResponse();
  return revision;
}

async function responseJSON(response: Response): Promise<unknown> {
  if (!response.ok) throw await failureFrom(response);
  const type = response.headers.get("Content-Type")?.split(";", 1)[0]?.trim().toLowerCase();
  if (type !== "application/json") invalidResponse();
  const text = await readLimitedText(response, 256 * 1024);
  try { return JSON.parse(text) as unknown; } catch { invalidResponse(); }
}

async function failureFrom(response: Response): Promise<ApiFailure> {
  let code = "request_failed";
  try {
    const value = JSON.parse(await readLimitedText(response, 8 * 1024)) as unknown;
    if (record(value) && (validText(value.error, 128) || validText(value.code, 128))) code = String(value.error ?? value.code);
  } catch { /* Remote details intentionally collapse to a stable local code. */ }
  return new ApiFailure(response.status, code);
}

async function readLimitedText(response: Response, limit: number): Promise<string> {
  const declared = Number(response.headers.get("Content-Length"));
  if (Number.isFinite(declared) && declared > limit) throw new ApiFailure(502, "response_too_large");
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let result = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) { await reader.cancel(); throw new ApiFailure(502, "response_too_large"); }
    result += decoder.decode(value, { stream: true });
  }
  return result + decoder.decode();
}

function assertIdentifier(value: string): void { if (!validIdentifier(value)) throw new ApiFailure(400, "invalid_request"); }
function assertPricingIdentifier(value: string): void { if (!validPricingIdentifier(value)) throw new ApiFailure(400, "invalid_request"); }
export function validIdentifier(value: unknown): value is string { return typeof value === "string" && identifier.test(value); }
export function validPricingIdentifier(value: unknown): value is string { return typeof value === "string" && pricingIdentifier.test(value); }
export function validHeaderName(value: unknown): value is string {
  return typeof value === "string" && headerNamePattern.test(value) && !forbiddenAuthenticationHeaders.has(value.toLowerCase());
}
export function validModel(value: string): boolean { return /^[A-Za-z0-9][A-Za-z0-9._:/@+\-]{0,255}$/.test(value); }
export function validUpstreamURL(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 2048) return false;
  try {
    const parsed = new URL(value);
    return (parsed.protocol === "https:" || parsed.protocol === "http:") && parsed.username === "" && parsed.password === "" &&
      parsed.search === "" && parsed.hash === "" && parsed.hostname !== "";
  } catch { return false; }
}
export function validHTTPSURL(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 2048) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" && parsed.username === "" && parsed.password === "" && parsed.port === "" &&
      parsed.search === "" && parsed.hash === "" && parsed.pathname === "/" && validOriginHostname(parsed.hostname);
  } catch { return false; }
}
function validOriginHostname(value: string): boolean {
  const hostname = value.endsWith(".") ? value.slice(0, -1) : value;
  if (hostname === "" || hostname.length > 253 || hostname.toLowerCase() === "localhost") return false;
  if (hostname.startsWith("[") && hostname.endsWith("]")) return /^[0-9a-f:]+$/i.test(hostname.slice(1, -1));
  return hostname.split(".").every((label) => label.length > 0 && label.length <= 63 &&
    !label.startsWith("-") && !label.endsWith("-") && /^[a-z0-9-]+$/i.test(label));
}
function validProtocol(value: unknown): value is ModelProtocol { return typeof value === "string" && protocols.has(value as ModelProtocol); }
function validAuthScheme(value: unknown): value is AuthScheme { return typeof value === "string" && authSchemes.has(value as AuthScheme); }
function validText(value: unknown, maximum: number): value is string { return typeof value === "string" && value.length > 0 && value.length <= maximum && !/[\u0000\r\n<>]/.test(value); }
function positiveInteger(value: unknown): value is number { return typeof value === "number" && Number.isSafeInteger(value) && value > 0; }
function nonNegativeInteger(value: unknown): value is number { return typeof value === "number" && Number.isSafeInteger(value) && value >= 0; }
function record(value: unknown): value is Record<string, unknown> { return typeof value === "object" && value !== null && !Array.isArray(value); }
function exactKeys(value: Record<string, unknown>, expected: string[]): boolean {
  const actual = Object.keys(value).sort();
  const sorted = [...expected].sort();
  return actual.length === sorted.length && actual.every((key, index) => key === sorted[index]);
}
function invalidResponse(): never { throw new ApiFailure(502, "invalid_response"); }

export async function discoverModels(host: PraxisModelHost, fields: PublishConnectionInput, key: string | undefined, signal: AbortSignal, cursor?: string) {
  const response = await request(host, basePath + "/connections/discover", {
    method: "POST", signal,
    headers: {"Idempotency-Key": crypto.randomUUID(), "Content-Type": "application/json"},
    body: JSON.stringify(key===undefined ? {connection_key:fields.connectionKey,connection_revision:fields.connectionRevision,cursor} : {
      provider: fields.provider, upstream: fields.upstream.trim(), api_key: key, cursor,
      auth_scheme: fields.authScheme, auth_header_name: fields.authScheme === "custom_header" ? fields.authHeaderName : undefined,
    }),
  });
  if (!response.ok) throw new ApiFailure(response.status, "discovery_failed");
  const body: unknown = await response.json();
  if (!record(body) || !Array.isArray(body.models) || body.models.some(m => typeof m !== "string" || !m) ||
      (body.next !== undefined && (typeof body.next !== "string" || body.next === cursor))) invalidResponse();
  return {models: body.models as string[], next: body.next as string | undefined};
}

export async function discoveryDigest(fields:PublishConnectionInput){
  const text=["model_discovery",fields.connectionKey,fields.connectionRevision,fields.provider,fields.upstream.trim(),fields.authScheme,fields.authScheme==="custom_header"?fields.authHeaderName:""].join("\0");
  const hash=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
  return "sha256:"+Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("");
}

export async function runPlayground(host:PraxisModelHost,route:ModelRoute,workspaceId:string,runtimeId:string,prompt:string,signal:AbortSignal){
  const response=await request(host,basePath+"/routes/"+encodeURIComponent(route.routeKey)+"/playground",{
    method:"POST",signal,headers:{"Content-Type":"application/json","Idempotency-Key":crypto.randomUUID()},
    body:JSON.stringify({protocol:route.protocol,route_revision:route.routeRevision,workspace_id:workspaceId,runtime_id:runtimeId,prompt,max_output_tokens:Math.min(512,route.maxOutputTokens)})
  });
  const result=await responseJSON(response);
  if(!record(result)||!validIdentifier(result.request_id)||typeof result.reply!=="string"||!result.reply.trim()||
    !nonNegativeInteger(result.elapsed_ms)||!nonNegativeInteger(result.input_tokens)||!nonNegativeInteger(result.output_tokens)||
    !nonNegativeInteger(result.cache_read_tokens)||!nonNegativeInteger(result.cache_write_tokens))invalidResponse();
  return {id:result.request_id,reply:result.reply,ms:result.elapsed_ms,input:result.input_tokens,output:result.output_tokens,read:result.cache_read_tokens,write:result.cache_write_tokens};
}

function explainSelection(item: unknown) {
  if (!record(item)) return undefined;
  const rank=item.excluded?"暂时排除":`顺序 ${item.rank}`;
  const cost=item.incomparable?"价格不可比较，按配置顺序":`等量输入输出 ${item.cost} ${item.currency}`;
  const delay=typeof item.mean_ms==="number" && item.samples!==item.failures?`均耗时 ${Math.round(item.mean_ms)} ms`:"暂无成功样本";
  return `${rank} · ${cost} · ${delay} · 失败 ${item.failures}/${item.samples}`;
}
