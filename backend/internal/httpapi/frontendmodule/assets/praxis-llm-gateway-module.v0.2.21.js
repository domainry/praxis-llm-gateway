var n0 = (t) => {
  throw TypeError(t);
};
var i0 = (t, i, r) => i.has(t) || n0("Cannot " + r);
var jt = (t, i, r) => (i0(t, i, "read from private field"), r ? r.call(t) : i.get(t)), o0 = (t, i, r) => i.has(t) ? n0("Cannot add the same private member more than once") : i instanceof WeakSet ? i.add(t) : i.set(t, r), ip = (t, i, r, l) => (i0(t, i, "write to private field"), l ? l.call(t, r) : i.set(t, r), r);
function XE(t, i) {
  for (var r = 0; r < i.length; r++) {
    const l = i[r];
    if (typeof l != "string" && !Array.isArray(l)) {
      for (const s in l)
        if (s !== "default" && !(s in t)) {
          const u = Object.getOwnPropertyDescriptor(l, s);
          u && Object.defineProperty(t, s, u.get ? u : {
            enumerable: !0,
            get: () => l[s]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(t, Symbol.toStringTag, { value: "Module" }));
}
function _b(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var op = { exports: {} }, ba = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var r0;
function ZE() {
  if (r0) return ba;
  r0 = 1;
  var t = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function r(l, s, u) {
    var f = null;
    if (u !== void 0 && (f = "" + u), s.key !== void 0 && (f = "" + s.key), "key" in s) {
      u = {};
      for (var p in s)
        p !== "key" && (u[p] = s[p]);
    } else u = s;
    return s = u.ref, {
      $$typeof: t,
      type: l,
      key: f,
      ref: s !== void 0 ? s : null,
      props: u
    };
  }
  return ba.Fragment = i, ba.jsx = r, ba.jsxs = r, ba;
}
var l0;
function QE() {
  return l0 || (l0 = 1, op.exports = ZE()), op.exports;
}
var h = QE();
const WE = "praxis-llm-gateway", No = {
  catalog: "model.catalog.read",
  connections: "model.connection.manage",
  pricing: "model.pricing.manage",
  routes: "model.route.manage"
};
function JE(t) {
  if (!t || typeof t.locale != "string" || typeof t.hasCapability != "function" || typeof t.request != "function")
    throw new TypeError("Praxis Model host contract is invalid");
}
class Rt extends Error {
  constructor(i, r) {
    super(r), this.status = i, this.code = r, this.name = "ApiFailure";
  }
}
const Jt = "/api/model-management/v1", eT = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/, tT = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/, a0 = /^[A-Za-z0-9_-]{1,1024}$/, nT = /^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,191}$/, iT = /* @__PURE__ */ new Set([
  "authorization",
  "x-api-key",
  "x-goog-api-key",
  "host",
  "cookie",
  "set-cookie",
  "connection",
  "proxy-authorization",
  "proxy-authenticate",
  "transfer-encoding",
  "upgrade",
  "forwarded",
  "x-forwarded-for",
  "x-forwarded-host",
  "x-forwarded-proto"
]), oT = /* @__PURE__ */ new Set(["openai_responses", "openai_chat", "anthropic_messages", "google_generate_content"]), rT = /* @__PURE__ */ new Set(["bearer", "x_api_key", "custom_header"]);
function wb(t, i, r, l = 20) {
  return Jc(t, `${Jt}/catalog`, i, pT, r, l);
}
function Wc(t, i, r, l = 20) {
  return Jc(t, `${Jt}/connections`, i, Rb, r, l);
}
function Tm(t, i, r, l = 20) {
  return Jc(t, `${Jt}/pricing-revisions`, i, Eb, r, l);
}
function Mm(t, i, r, l = 20) {
  return Jc(t, `${Jt}/routes`, i, Tb, r, l);
}
async function s0(t, i, r, l) {
  const s = await Sl(t, `${Jt}/connections`, {
    connection_key: i.connectionKey,
    connection_revision: i.connectionRevision,
    provider: i.provider,
    upstream: i.upstream,
    credential_secret_id: i.credentialSecretId,
    credential_grant_id: i.credentialGrantId,
    credential_purpose: i.credentialPurpose,
    auth_scheme: i.authScheme,
    ...i.authHeaderName ? { auth_header_name: i.authHeaderName } : {}
  }, void 0, r, !1, l), u = Rb(s.body);
  return u.revision !== s.revision && at(), u;
}
async function lT(t, i, r) {
  Ta(i.connectionKey), Ta(i.connectionRevision);
  const l = await Sl(
    t,
    `${Jt}/connections/${encodeURIComponent(i.connectionKey)}/revisions/${encodeURIComponent(i.connectionRevision)}/revoke`,
    void 0,
    i.revision,
    r
  );
  Om(l, "revoked");
}
async function aT(t, i, r, l) {
  const s = await Sl(t, `${Jt}/pricing-revisions`, hT(i), void 0, r, !1, l), u = Eb(s.body);
  return u.revision !== s.revision && at(), u;
}
async function sT(t, i, r) {
  xT(i.pricingRevision);
  const l = await Sl(t, `${Jt}/pricing-revisions/${encodeURIComponent(i.pricingRevision)}/retire`, void 0, i.revision, r);
  Om(l, "retired");
}
async function cT(t, i, r, l) {
  if (!t.issueRouteGrant) throw new Rt(403, "forbidden");
  const s = i.routingPolicy, u = [i, ...(s == null ? void 0 : s.targets) ?? [], ...(s == null ? void 0 : s.fallbacks) ?? [], ...(s == null ? void 0 : s.overrides) ?? []], f = /* @__PURE__ */ new Set(), p = (y) => y.connectionKey + "\0" + y.connectionRevision;
  for (const y of u) {
    if (!nt(y.connectionKey) || !nt(y.connectionRevision) || !Vc(y.upstreamModel))
      throw new Rt(400, "invalid_request");
    f.add(p(y));
  }
  const g = [], b = /* @__PURE__ */ new Set();
  let C;
  do {
    const y = await Wc(t, C, r, 100);
    for (const _ of y.items)
      _.status === "active" && f.delete(p(_)) && g.push(_);
    C = y.nextCursor, C && b.has(C) && at(), C && b.add(C);
  } while (C && f.size);
  if (f.size) throw new Rt(409, "connection_unavailable");
  const v = [];
  for (const { connectionKey: y, connectionRevision: _, credentialSecretId: w } of g) {
    const S = await t.issueRouteGrant({
      requestId: l,
      secretId: w,
      routeKey: i.routeKey,
      routeRevision: i.routeRevision,
      connectionKey: y,
      connectionRevision: _
    });
    nt(S) || at(), v.push({ connection_key: y, connection_revision: _, grant_id: S });
  }
  return v;
}
async function uT(t, i, r, l) {
  const s = i.routingPolicy ? gT(i.routingPolicy, i.protocol) : void 0, u = await cT(t, i, r, l), f = await Sl(t, `${Jt}/routes`, {
    grants: u,
    ...i.publisherOnly ? { publisher_only: !0 } : {},
    route_key: i.routeKey,
    route_revision: i.routeRevision,
    connection_key: i.connectionKey,
    connection_revision: i.connectionRevision,
    pricing_revision: i.pricingRevision,
    protocol: i.protocol,
    upstream_model: i.upstreamModel,
    max_request_bytes: i.maxRequestBytes,
    max_output_tokens: i.maxOutputTokens,
    max_requests_per_minute: i.maxRequestsPerMinute,
    max_concurrent_invocations: i.maxConcurrentInvocations,
    max_invocation_duration_ms: i.maxInvocationDurationMillis,
    ...s ? { routing_policy: s } : {}
  }, i.expectedRevision, r, !0, l), p = Tb(f.body);
  return p.revision !== f.revision && at(), p;
}
async function dT(t, i, r) {
  Ta(i);
  const l = await ja(t, `${Jt}/routes/${encodeURIComponent(i)}/probe`, { method: "GET", signal: r }), s = await eu(l);
  return (!$t(s) || typeof s.route_key != "string" || typeof s.route_revision != "string" || !Array.isArray(s.targets)) && at(), {
    routeKey: s.route_key,
    routeRevision: s.route_revision,
    checkedAt: typeof s.checked_at == "string" ? s.checked_at : "",
    targets: s.targets.map((u) => ($t(u) || at(), {
      role: String(u.role ?? "primary"),
      connectionKey: String(u.connection_key ?? ""),
      connectionRevision: String(u.connection_revision ?? ""),
      provider: String(u.provider ?? ""),
      upstream: String(u.upstream ?? ""),
      upstreamModel: String(u.upstream_model ?? ""),
      reachable: !!u.reachable,
      httpStatus: typeof u.http_status == "number" ? u.http_status : 0,
      selection: RT(u.selection),
      latencyMs: typeof u.latency_ms == "number" ? u.latency_ms : 0,
      ...typeof u.error_class == "string" && u.error_class ? { errorClass: u.error_class } : {}
    }))
  };
}
async function fT(t, i, r, l) {
  Ta(i.routeKey), Ta(r);
  const s = await Sl(t, `${Jt}/routes/${encodeURIComponent(i.routeKey)}/disable`, {
    disabled_route_revision: r
  }, i.revision, l);
  Om(s, "disabled");
}
async function Jc(t, i, r, l, s, u = 20) {
  if (!jo(u) || u > 100) throw new Rt(400, "invalid_request");
  const f = new URLSearchParams({ limit: String(u) });
  if (r !== void 0) {
    if (!a0.test(r)) throw new Rt(400, "invalid_request");
    f.set("cursor", r);
  }
  const p = await ja(t, `${i}?${f.toString()}`, { method: "GET", signal: s }), g = await eu(p);
  return (!$t(g) || !(pr(g, ["items"]) || pr(g, ["items", "next_cursor"])) || !Array.isArray(g.items) || g.items.length > 100 || "next_cursor" in g && (typeof g.next_cursor != "string" || !a0.test(g.next_cursor))) && at(), {
    items: g.items.map(l),
    ...typeof g.next_cursor == "string" ? { nextCursor: g.next_cursor } : {}
  };
}
async function Sl(t, i, r, l, s, u = !1, f) {
  if (l !== void 0 && !(u ? dr(l) : jo(l)))
    throw new Rt(400, "invalid_request");
  const p = await ja(t, i, {
    method: "POST",
    headers: {
      "Idempotency-Key": f ?? crypto.randomUUID(),
      ...r === void 0 ? {} : { "Content-Type": "application/json" },
      ...l === void 0 ? {} : { "If-Match": `"${l}"` }
    },
    ...r === void 0 ? {} : { body: JSON.stringify(r) },
    signal: s
  });
  return { body: await eu(p), revision: vT(p) };
}
function ja(t, i, r) {
  return t.request({
    ...i === Jt + "/connections/discover" ? { errorPresentation: "inline" } : {},
    audience: WE,
    path: i,
    init: { ...r, credentials: "omit", headers: { Accept: "application/json", ...r.headers ?? {} } }
  });
}
function pT(t) {
  return (!$t(t) || !pr(t, ["route_key", "route_revision", "protocol", "model", "max_output_tokens"]) || !nt(t.route_key) || !nt(t.route_revision) || !Ra(t.protocol) || !Bc(t.model, 256) || !jo(t.max_output_tokens)) && at(), {
    routeKey: t.route_key,
    routeRevision: t.route_revision,
    protocol: t.protocol,
    model: t.model,
    maxOutputTokens: t.max_output_tokens
  };
}
function Rb(t) {
  $t(t) || at();
  const i = ["connection_key", "connection_revision", "provider", "upstream", "credential_secret_id", "credential_grant_id", "credential_purpose", "auth_scheme", "status", "revision"], r = "auth_header_name" in t ? [...i, "auth_header_name"] : i;
  return (!pr(t, r) || !nt(t.connection_key) || !nt(t.connection_revision) || !nt(t.provider) || !Db(t.upstream) || !nt(t.credential_secret_id) || !nt(t.credential_grant_id) || t.credential_purpose !== "native_model_provider" || !CT(t.auth_scheme) || t.status !== "active" && t.status !== "revoked" || !jo(t.revision) || "auth_header_name" in t && !Ob(t.auth_header_name)) && at(), (t.auth_scheme === "custom_header" && !("auth_header_name" in t) || t.auth_scheme !== "custom_header" && "auth_header_name" in t) && at(), {
    connectionKey: t.connection_key,
    connectionRevision: t.connection_revision,
    provider: t.provider,
    upstream: t.upstream,
    credentialSecretId: t.credential_secret_id,
    credentialGrantId: t.credential_grant_id,
    credentialPurpose: "native_model_provider",
    authScheme: t.auth_scheme,
    ...typeof t.auth_header_name == "string" ? { authHeaderName: t.auth_header_name } : {},
    status: t.status,
    revision: t.revision
  };
}
function Eb(t) {
  const i = [
    "pricing_revision",
    "currency",
    "input_provider_micros_per_million",
    "output_provider_micros_per_million",
    "cache_read_provider_micros_per_million",
    "cache_write_provider_micros_per_million",
    "input_credit_units_per_million",
    "output_credit_units_per_million",
    "cache_read_credit_units_per_million",
    "cache_write_credit_units_per_million",
    "status",
    "revision"
  ];
  return (!$t(t) || !pr(t, i) || !Pa(t.pricing_revision) || t.currency !== "USD" && t.currency !== "CNY" || !i.slice(2, 10).every((r) => dr(t[r])) || t.status !== "published" && t.status !== "retired" || !jo(t.revision)) && at(), {
    pricingRevision: t.pricing_revision,
    currency: t.currency,
    inputProviderMicrosPerMillion: t.input_provider_micros_per_million,
    outputProviderMicrosPerMillion: t.output_provider_micros_per_million,
    cacheReadProviderMicrosPerMillion: t.cache_read_provider_micros_per_million,
    cacheWriteProviderMicrosPerMillion: t.cache_write_provider_micros_per_million,
    inputCreditUnitsPerMillion: t.input_credit_units_per_million,
    outputCreditUnitsPerMillion: t.output_credit_units_per_million,
    cacheReadCreditUnitsPerMillion: t.cache_read_credit_units_per_million,
    cacheWriteCreditUnitsPerMillion: t.cache_write_credit_units_per_million,
    status: t.status,
    revision: t.revision
  };
}
function Tb(t) {
  const i = [
    "route_key",
    "route_revision",
    "connection_key",
    "connection_revision",
    "pricing_revision",
    "protocol",
    "upstream_model",
    "max_request_bytes",
    "max_output_tokens",
    "max_requests_per_minute",
    "max_concurrent_invocations",
    "max_invocation_duration_ms",
    "status",
    "revision"
  ];
  $t(t) || at();
  const r = "routing_policy" in t ? [...i, "routing_policy"] : i;
  (!pr(t, r) || ![t.route_key, t.route_revision, t.connection_key, t.connection_revision].every(nt) || !Pa(t.pricing_revision) || !Ra(t.protocol) || !Bc(t.upstream_model, 256) || !i.slice(7, 12).every((s) => jo(t[s])) || t.status !== "published" && t.status !== "disabled" || !jo(t.revision)) && at();
  const l = "routing_policy" in t ? mT(t.routing_policy) : void 0;
  return {
    routeKey: t.route_key,
    routeRevision: t.route_revision,
    connectionKey: t.connection_key,
    connectionRevision: t.connection_revision,
    pricingRevision: t.pricing_revision,
    protocol: t.protocol,
    upstreamModel: t.upstream_model,
    maxRequestBytes: t.max_request_bytes,
    maxOutputTokens: t.max_output_tokens,
    maxRequestsPerMinute: t.max_requests_per_minute,
    maxConcurrentInvocations: t.max_concurrent_invocations,
    maxInvocationDurationMillis: t.max_invocation_duration_ms,
    ...l ? { routingPolicy: l } : {},
    status: t.status,
    revision: t.revision
  };
}
function mT(t) {
  var r, l, s, u;
  if (!$t(t)) return;
  const i = {};
  if ((t.strategy === "primary" || t.strategy === "weighted" || t.strategy === "low_cost" || t.strategy === "low_latency") && (i.strategy = t.strategy), Array.isArray(t.targets) && t.targets.length > 0 && (i.targets = t.targets.filter($t).map((f) => ({
    connectionKey: String(f.connection_key ?? ""),
    connectionRevision: String(f.connection_revision ?? ""),
    pricingRevision: String(f.pricing_revision ?? ""),
    protocol: Ra(f.protocol) ? f.protocol : "openai_responses",
    upstreamModel: String(f.upstream_model ?? ""),
    weight: typeof f.weight == "number" ? f.weight : 50
  }))), Array.isArray(t.fallbacks) && t.fallbacks.length > 0 && (i.fallbacks = t.fallbacks.filter($t).map((f) => ({
    connectionKey: String(f.connection_key ?? ""),
    connectionRevision: String(f.connection_revision ?? ""),
    pricingRevision: String(f.pricing_revision ?? ""),
    protocol: Ra(f.protocol) ? f.protocol : "openai_responses",
    upstreamModel: String(f.upstream_model ?? ""),
    ...Array.isArray(f.on_statuses) ? { onStatuses: f.on_statuses.filter((p) => typeof p == "number") } : {},
    ...typeof f.on_timeout == "boolean" ? { onTimeout: f.on_timeout } : {}
  }))), Array.isArray(t.overrides) && t.overrides.length > 0 && (i.overrides = t.overrides.filter($t).map((f) => ({
    scopeType: f.scope_type === "organization" || f.scope_type === "role" || f.scope_type === "user" ? f.scope_type : "organization",
    scopeId: String(f.scope_id ?? ""),
    connectionKey: String(f.connection_key ?? ""),
    connectionRevision: String(f.connection_revision ?? ""),
    pricingRevision: String(f.pricing_revision ?? ""),
    protocol: Ra(f.protocol) ? f.protocol : "openai_responses",
    upstreamModel: String(f.upstream_model ?? "")
  }))), Array.isArray(t.access_rules) && t.access_rules.length > 0 && (i.accessRules = t.access_rules.filter($t).map((f) => ({
    effect: f.effect === "deny" ? "deny" : "allow",
    scopeType: f.scope_type === "all" || f.scope_type === "organization" || f.scope_type === "role" || f.scope_type === "user" ? f.scope_type : "all",
    ...typeof f.scope_id == "string" && f.scope_id ? { scopeId: f.scope_id } : {},
    ...typeof f.include_sub_orgs == "boolean" ? { includeSubOrgs: f.include_sub_orgs } : {},
    ...f.status === "disabled" ? { status: "disabled" } : { status: "active" }
  }))), !(!i.strategy && !((r = i.targets) != null && r.length) && !((l = i.fallbacks) != null && l.length) && !((s = i.overrides) != null && s.length) && !((u = i.accessRules) != null && u.length)))
    return i;
}
function gT(t, i) {
  const r = t.strategy ?? "primary", l = (t.targets ?? []).filter((p) => p.connectionKey && p.connectionRevision && p.upstreamModel), s = (t.fallbacks ?? []).filter((p) => p.connectionKey && p.connectionRevision && p.upstreamModel), u = (t.overrides ?? []).filter((p) => p.scopeId && p.connectionKey && p.connectionRevision && p.upstreamModel), f = (t.accessRules ?? []).filter((p) => p.scopeType === "all" || !!p.scopeId);
  if (!(r === "primary" && l.length === 0 && s.length === 0 && u.length === 0 && f.length === 0))
    return {
      strategy: r,
      ...l.length > 0 ? {
        targets: l.map((p) => ({
          connection_key: p.connectionKey,
          connection_revision: p.connectionRevision,
          pricing_revision: p.pricingRevision,
          protocol: p.protocol || i,
          upstream_model: p.upstreamModel,
          weight: p.weight
        }))
      } : {},
      ...s.length > 0 ? {
        fallbacks: s.map((p) => {
          var g;
          return {
            connection_key: p.connectionKey,
            connection_revision: p.connectionRevision,
            pricing_revision: p.pricingRevision,
            protocol: p.protocol || i,
            upstream_model: p.upstreamModel,
            ...(g = p.onStatuses) != null && g.length ? { on_statuses: p.onStatuses } : {},
            ...typeof p.onTimeout == "boolean" ? { on_timeout: p.onTimeout } : {}
          };
        })
      } : {},
      ...u.length > 0 ? {
        overrides: u.map((p) => ({
          scope_type: p.scopeType,
          scope_id: p.scopeId,
          connection_key: p.connectionKey,
          connection_revision: p.connectionRevision,
          pricing_revision: p.pricingRevision,
          protocol: p.protocol || i,
          upstream_model: p.upstreamModel
        }))
      } : {},
      ...f.length > 0 ? {
        access_rules: f.map((p) => ({
          effect: p.effect,
          scope_type: p.scopeType,
          ...p.scopeType !== "all" && p.scopeId ? { scope_id: p.scopeId } : {},
          ...p.includeSubOrgs ? { include_sub_orgs: !0 } : {},
          status: p.status ?? "active"
        }))
      } : {}
    };
}
function hT(t) {
  return {
    pricing_revision: t.pricingRevision,
    currency: t.currency,
    input_provider_micros_per_million: t.inputProviderMicrosPerMillion,
    output_provider_micros_per_million: t.outputProviderMicrosPerMillion,
    cache_read_provider_micros_per_million: t.cacheReadProviderMicrosPerMillion,
    cache_write_provider_micros_per_million: t.cacheWriteProviderMicrosPerMillion,
    input_credit_units_per_million: t.inputCreditUnitsPerMillion,
    output_credit_units_per_million: t.outputCreditUnitsPerMillion,
    cache_read_credit_units_per_million: t.cacheReadCreditUnitsPerMillion,
    cache_write_credit_units_per_million: t.cacheWriteCreditUnitsPerMillion
  };
}
function Om(t, i) {
  (!$t(t.body) || !pr(t.body, ["status", "revision"]) || t.body.status !== i || t.body.revision !== t.revision) && at();
}
function vT(t) {
  const i = t.headers.get("ETag");
  (i === null || !/^"[1-9][0-9]*"$/.test(i)) && at();
  const r = i.slice(1, -1), l = Number(r);
  return (!jo(l) || String(l) !== r) && at(), l;
}
async function eu(t) {
  var l, s;
  if (!t.ok) throw await yT(t);
  ((s = (l = t.headers.get("Content-Type")) == null ? void 0 : l.split(";", 1)[0]) == null ? void 0 : s.trim().toLowerCase()) !== "application/json" && at();
  const r = await Mb(t, 256 * 1024);
  try {
    return JSON.parse(r);
  } catch {
    at();
  }
}
async function yT(t) {
  let i = "request_failed";
  try {
    const r = JSON.parse(await Mb(t, 8192));
    $t(r) && (Bc(r.error, 128) || Bc(r.code, 128)) && (i = String(r.error ?? r.code));
  } catch {
  }
  return new Rt(t.status, i);
}
async function Mb(t, i) {
  const r = Number(t.headers.get("Content-Length"));
  if (Number.isFinite(r) && r > i) throw new Rt(502, "response_too_large");
  if (!t.body) return "";
  const l = t.body.getReader(), s = new TextDecoder();
  let u = 0, f = "";
  for (; ; ) {
    const { done: p, value: g } = await l.read();
    if (p) break;
    if (u += g.byteLength, u > i)
      throw await l.cancel(), new Rt(502, "response_too_large");
    f += s.decode(g, { stream: !0 });
  }
  return f + s.decode();
}
function Ta(t) {
  if (!nt(t)) throw new Rt(400, "invalid_request");
}
function xT(t) {
  if (!Pa(t)) throw new Rt(400, "invalid_request");
}
function nt(t) {
  return typeof t == "string" && eT.test(t);
}
function Pa(t) {
  return typeof t == "string" && tT.test(t);
}
function Ob(t) {
  return typeof t == "string" && nT.test(t) && !iT.has(t.toLowerCase());
}
function Vc(t) {
  return /^[A-Za-z0-9][A-Za-z0-9._:/@+\-]{0,255}$/.test(t);
}
function Db(t) {
  if (typeof t != "string" || t.length > 2048) return !1;
  try {
    const i = new URL(t);
    return (i.protocol === "https:" || i.protocol === "http:") && i.username === "" && i.password === "" && i.search === "" && i.hash === "" && i.hostname !== "";
  } catch {
    return !1;
  }
}
function bT(t) {
  if (typeof t != "string" || t.length > 2048) return !1;
  try {
    const i = new URL(t);
    return i.protocol === "https:" && i.username === "" && i.password === "" && i.port === "" && i.search === "" && i.hash === "" && i.pathname === "/" && ST(i.hostname);
  } catch {
    return !1;
  }
}
function ST(t) {
  const i = t.endsWith(".") ? t.slice(0, -1) : t;
  return i === "" || i.length > 253 || i.toLowerCase() === "localhost" ? !1 : i.startsWith("[") && i.endsWith("]") ? /^[0-9a-f:]+$/i.test(i.slice(1, -1)) : i.split(".").every((r) => r.length > 0 && r.length <= 63 && !r.startsWith("-") && !r.endsWith("-") && /^[a-z0-9-]+$/i.test(r));
}
function Ra(t) {
  return typeof t == "string" && oT.has(t);
}
function CT(t) {
  return typeof t == "string" && rT.has(t);
}
function Bc(t, i) {
  return typeof t == "string" && t.length > 0 && t.length <= i && !/[\u0000\r\n<>]/.test(t);
}
function jo(t) {
  return typeof t == "number" && Number.isSafeInteger(t) && t > 0;
}
function dr(t) {
  return typeof t == "number" && Number.isSafeInteger(t) && t >= 0;
}
function $t(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function pr(t, i) {
  const r = Object.keys(t).sort(), l = [...i].sort();
  return r.length === l.length && r.every((s, u) => s === l[u]);
}
function at() {
  throw new Rt(502, "invalid_response");
}
async function Dm(t, i, r, l, s) {
  const u = await ja(t, Jt + "/connections/discover", {
    method: "POST",
    signal: l,
    headers: { "Idempotency-Key": crypto.randomUUID(), "Content-Type": "application/json" },
    body: JSON.stringify(r === void 0 ? { connection_key: i.connectionKey, connection_revision: i.connectionRevision, cursor: s } : {
      provider: i.provider,
      upstream: i.upstream.trim(),
      api_key: r,
      cursor: s,
      auth_scheme: i.authScheme,
      auth_header_name: i.authScheme === "custom_header" ? i.authHeaderName : void 0
    })
  });
  if (!u.ok) throw new Rt(u.status, "discovery_failed");
  const f = await u.json();
  return (!$t(f) || !Array.isArray(f.models) || f.models.some((p) => typeof p != "string" || !p) || f.next !== void 0 && (typeof f.next != "string" || f.next === s)) && at(), { models: f.models, next: f.next };
}
async function _T(t) {
  const i = ["model_discovery", t.connectionKey, t.connectionRevision, t.provider, t.upstream.trim(), t.authScheme, t.authScheme === "custom_header" ? t.authHeaderName : ""].join("\0"), r = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(i));
  return "sha256:" + Array.from(new Uint8Array(r), (l) => l.toString(16).padStart(2, "0")).join("");
}
async function wT(t, i, r, l, s, u) {
  const f = await ja(t, Jt + "/routes/" + encodeURIComponent(i.routeKey) + "/playground", {
    method: "POST",
    signal: u,
    headers: { "Content-Type": "application/json", "Idempotency-Key": crypto.randomUUID() },
    body: JSON.stringify({ protocol: i.protocol, route_revision: i.routeRevision, workspace_id: r, runtime_id: l, prompt: s, max_output_tokens: Math.min(512, i.maxOutputTokens) })
  }), p = await eu(f);
  return (!$t(p) || !nt(p.request_id) || typeof p.reply != "string" || !p.reply.trim() || !dr(p.elapsed_ms) || !dr(p.input_tokens) || !dr(p.output_tokens) || !dr(p.cache_read_tokens) || !dr(p.cache_write_tokens)) && at(), { id: p.request_id, reply: p.reply, ms: p.elapsed_ms, input: p.input_tokens, output: p.output_tokens, read: p.cache_read_tokens, write: p.cache_write_tokens };
}
function RT(t) {
  if (!$t(t)) return;
  const i = t.excluded ? "暂时排除" : `顺序 ${t.rank}`, r = t.incomparable ? "价格不可比较，按配置顺序" : `等量输入输出 ${t.cost} ${t.currency}`, l = typeof t.mean_ms == "number" && t.samples !== t.failures ? `均耗时 ${Math.round(t.mean_ms)} ms` : "暂无成功样本";
  return `${i} · ${r} · ${l} · 失败 ${t.failures}/${t.samples}`;
}
async function xc(t, i) {
  const r = [], l = /* @__PURE__ */ new Set();
  let s;
  do {
    i.throwIfAborted();
    const u = await t(s);
    if (r.push(...u.items), s = u.nextCursor, s && l.has(s)) throw new Error("invalid_cursor");
    s && l.add(s);
  } while (s);
  return r;
}
async function Ab(t, i, r) {
  if (i === "models") {
    const l = await xc((s) => wb(t, s, r), r);
    return [...new Set(l.map((s) => s.model))].map((s) => ({ value: s, label: s }));
  }
  if (i === "routes")
    return (await xc((s) => Mm(t, s, r), r)).filter((s) => s.status === "published").map((s) => ({
      value: s.routeKey,
      label: s.routeKey,
      detail: s.upstreamModel,
      meta: { routeRevision: s.routeRevision, connectionKey: s.connectionKey, connectionRevision: s.connectionRevision }
    }));
  if (i === "connections" || i === "providers") {
    const l = (await xc((s) => Wc(t, s, r), r)).filter((s) => s.status === "active");
    return i === "providers" ? [...new Set(l.map((s) => s.provider))].map((s) => ({ value: s, label: s })) : l.map((s) => ({
      value: s.connectionKey + "@" + s.connectionRevision,
      label: s.connectionKey,
      detail: [s.provider, new URL(s.upstream).hostname, ...l.some((u) => u !== s && u.connectionKey === s.connectionKey) ? [s.connectionRevision] : []].join(" · "),
      meta: { connectionKey: s.connectionKey, connectionRevision: s.connectionRevision }
    }));
  }
  if (i === "pricing")
    return (await xc((s) => Tm(t, s, r), r)).filter((s) => s.status === "published").map((s) => ({
      value: s.pricingRevision,
      label: s.pricingRevision,
      detail: s.currency + " · " + s.inputProviderMicrosPerMillion / 1e6 + " / " + s.outputProviderMicrosPerMillion / 1e6
    }));
  throw new Error("unknown_choice");
}
var rp = { exports: {} }, Sa = {}, lp = { exports: {} }, ap = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var c0;
function ET() {
  return c0 || (c0 = 1, (function(t) {
    function i(K, oe) {
      var J = K.length;
      K.push(oe);
      e: for (; 0 < J; ) {
        var fe = J - 1 >>> 1, ae = K[fe];
        if (0 < s(ae, oe))
          K[fe] = oe, K[J] = ae, J = fe;
        else break e;
      }
    }
    function r(K) {
      return K.length === 0 ? null : K[0];
    }
    function l(K) {
      if (K.length === 0) return null;
      var oe = K[0], J = K.pop();
      if (J !== oe) {
        K[0] = J;
        e: for (var fe = 0, ae = K.length, ne = ae >>> 1; fe < ne; ) {
          var ue = 2 * (fe + 1) - 1, Ce = K[ue], O = ue + 1, q = K[O];
          if (0 > s(Ce, J))
            O < ae && 0 > s(q, Ce) ? (K[fe] = q, K[O] = J, fe = O) : (K[fe] = Ce, K[ue] = J, fe = ue);
          else if (O < ae && 0 > s(q, J))
            K[fe] = q, K[O] = J, fe = O;
          else break e;
        }
      }
      return oe;
    }
    function s(K, oe) {
      var J = K.sortIndex - oe.sortIndex;
      return J !== 0 ? J : K.id - oe.id;
    }
    if (t.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var u = performance;
      t.unstable_now = function() {
        return u.now();
      };
    } else {
      var f = Date, p = f.now();
      t.unstable_now = function() {
        return f.now() - p;
      };
    }
    var g = [], b = [], C = 1, v = null, y = 3, _ = !1, w = !1, S = !1, R = !1, E = typeof setTimeout == "function" ? setTimeout : null, A = typeof clearTimeout == "function" ? clearTimeout : null, N = typeof setImmediate < "u" ? setImmediate : null;
    function D(K) {
      for (var oe = r(b); oe !== null; ) {
        if (oe.callback === null) l(b);
        else if (oe.startTime <= K)
          l(b), oe.sortIndex = oe.expirationTime, i(g, oe);
        else break;
        oe = r(b);
      }
    }
    function j(K) {
      if (S = !1, D(K), !w)
        if (r(g) !== null)
          w = !0, P || (P = !0, ce());
        else {
          var oe = r(b);
          oe !== null && he(j, oe.startTime - K);
        }
    }
    var P = !1, $ = -1, G = 5, W = -1;
    function Q() {
      return R ? !0 : !(t.unstable_now() - W < G);
    }
    function re() {
      if (R = !1, P) {
        var K = t.unstable_now();
        W = K;
        var oe = !0;
        try {
          e: {
            w = !1, S && (S = !1, A($), $ = -1), _ = !0;
            var J = y;
            try {
              t: {
                for (D(K), v = r(g); v !== null && !(v.expirationTime > K && Q()); ) {
                  var fe = v.callback;
                  if (typeof fe == "function") {
                    v.callback = null, y = v.priorityLevel;
                    var ae = fe(
                      v.expirationTime <= K
                    );
                    if (K = t.unstable_now(), typeof ae == "function") {
                      v.callback = ae, D(K), oe = !0;
                      break t;
                    }
                    v === r(g) && l(g), D(K);
                  } else l(g);
                  v = r(g);
                }
                if (v !== null) oe = !0;
                else {
                  var ne = r(b);
                  ne !== null && he(
                    j,
                    ne.startTime - K
                  ), oe = !1;
                }
              }
              break e;
            } finally {
              v = null, y = J, _ = !1;
            }
            oe = void 0;
          }
        } finally {
          oe ? ce() : P = !1;
        }
      }
    }
    var ce;
    if (typeof N == "function")
      ce = function() {
        N(re);
      };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), ye = ge.port2;
      ge.port1.onmessage = re, ce = function() {
        ye.postMessage(null);
      };
    } else
      ce = function() {
        E(re, 0);
      };
    function he(K, oe) {
      $ = E(function() {
        K(t.unstable_now());
      }, oe);
    }
    t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(K) {
      K.callback = null;
    }, t.unstable_forceFrameRate = function(K) {
      0 > K || 125 < K ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < K ? Math.floor(1e3 / K) : 5;
    }, t.unstable_getCurrentPriorityLevel = function() {
      return y;
    }, t.unstable_next = function(K) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var oe = 3;
          break;
        default:
          oe = y;
      }
      var J = y;
      y = oe;
      try {
        return K();
      } finally {
        y = J;
      }
    }, t.unstable_requestPaint = function() {
      R = !0;
    }, t.unstable_runWithPriority = function(K, oe) {
      switch (K) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          K = 3;
      }
      var J = y;
      y = K;
      try {
        return oe();
      } finally {
        y = J;
      }
    }, t.unstable_scheduleCallback = function(K, oe, J) {
      var fe = t.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? fe + J : fe) : J = fe, K) {
        case 1:
          var ae = -1;
          break;
        case 2:
          ae = 250;
          break;
        case 5:
          ae = 1073741823;
          break;
        case 4:
          ae = 1e4;
          break;
        default:
          ae = 5e3;
      }
      return ae = J + ae, K = {
        id: C++,
        callback: oe,
        priorityLevel: K,
        startTime: J,
        expirationTime: ae,
        sortIndex: -1
      }, J > fe ? (K.sortIndex = J, i(b, K), r(g) === null && K === r(b) && (S ? (A($), $ = -1) : S = !0, he(j, J - fe))) : (K.sortIndex = ae, i(g, K), w || _ || (w = !0, P || (P = !0, ce()))), K;
    }, t.unstable_shouldYield = Q, t.unstable_wrapCallback = function(K) {
      var oe = y;
      return function() {
        var J = y;
        y = oe;
        try {
          return K.apply(this, arguments);
        } finally {
          y = J;
        }
      };
    };
  })(ap)), ap;
}
var u0;
function TT() {
  return u0 || (u0 = 1, lp.exports = ET()), lp.exports;
}
var sp = { exports: {} }, Oe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var d0;
function MT() {
  if (d0) return Oe;
  d0 = 1;
  var t = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), l = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), u = Symbol.for("react.consumer"), f = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), b = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), y = Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function w(O) {
    return O === null || typeof O != "object" ? null : (O = _ && O[_] || O["@@iterator"], typeof O == "function" ? O : null);
  }
  var S = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, R = Object.assign, E = {};
  function A(O, q, F) {
    this.props = O, this.context = q, this.refs = E, this.updater = F || S;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(O, q) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, q, "setState");
  }, A.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function N() {
  }
  N.prototype = A.prototype;
  function D(O, q, F) {
    this.props = O, this.context = q, this.refs = E, this.updater = F || S;
  }
  var j = D.prototype = new N();
  j.constructor = D, R(j, A.prototype), j.isPureReactComponent = !0;
  var P = Array.isArray;
  function $() {
  }
  var G = { H: null, A: null, T: null, S: null }, W = Object.prototype.hasOwnProperty;
  function Q(O, q, F) {
    var ie = F.ref;
    return {
      $$typeof: t,
      type: O,
      key: q,
      ref: ie !== void 0 ? ie : null,
      props: F
    };
  }
  function re(O, q) {
    return Q(O.type, q, O.props);
  }
  function ce(O) {
    return typeof O == "object" && O !== null && O.$$typeof === t;
  }
  function ge(O) {
    var q = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(F) {
      return q[F];
    });
  }
  var ye = /\/+/g;
  function he(O, q) {
    return typeof O == "object" && O !== null && O.key != null ? ge("" + O.key) : q.toString(36);
  }
  function K(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then($, $) : (O.status = "pending", O.then(
          function(q) {
            O.status === "pending" && (O.status = "fulfilled", O.value = q);
          },
          function(q) {
            O.status === "pending" && (O.status = "rejected", O.reason = q);
          }
        )), O.status) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason;
        }
    }
    throw O;
  }
  function oe(O, q, F, ie, be) {
    var Se = typeof O;
    (Se === "undefined" || Se === "boolean") && (O = null);
    var le = !1;
    if (O === null) le = !0;
    else
      switch (Se) {
        case "bigint":
        case "string":
        case "number":
          le = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case t:
            case i:
              le = !0;
              break;
            case C:
              return le = O._init, oe(
                le(O._payload),
                q,
                F,
                ie,
                be
              );
          }
      }
    if (le)
      return be = be(O), le = ie === "" ? "." + he(O, 0) : ie, P(be) ? (F = "", le != null && (F = le.replace(ye, "$&/") + "/"), oe(be, q, F, "", function(L) {
        return L;
      })) : be != null && (ce(be) && (be = re(
        be,
        F + (be.key == null || O && O.key === be.key ? "" : ("" + be.key).replace(
          ye,
          "$&/"
        ) + "/") + le
      )), q.push(be)), 1;
    le = 0;
    var se = ie === "" ? "." : ie + ":";
    if (P(O))
      for (var pe = 0; pe < O.length; pe++)
        ie = O[pe], Se = se + he(ie, pe), le += oe(
          ie,
          q,
          F,
          Se,
          be
        );
    else if (pe = w(O), typeof pe == "function")
      for (O = pe.call(O), pe = 0; !(ie = O.next()).done; )
        ie = ie.value, Se = se + he(ie, pe++), le += oe(
          ie,
          q,
          F,
          Se,
          be
        );
    else if (Se === "object") {
      if (typeof O.then == "function")
        return oe(
          K(O),
          q,
          F,
          ie,
          be
        );
      throw q = String(O), Error(
        "Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return le;
  }
  function J(O, q, F) {
    if (O == null) return O;
    var ie = [], be = 0;
    return oe(O, ie, "", "", function(Se) {
      return q.call(F, Se, be++);
    }), ie;
  }
  function fe(O) {
    if (O._status === -1) {
      var q = O._result, F = q();
      F.then(
        function(ie) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = ie, F.status === void 0 && (F.status = "fulfilled", F.value = ie));
        },
        function(ie) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = ie, F.status === void 0 && (F.status = "rejected", F.reason = ie));
        }
      ), O._status === -1 && (O._status = 0, O._result = F);
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var ae = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  };
  function ne(O) {
    var q = G.T, F = {};
    F.types = q !== null ? q.types : null, G.T = F;
    try {
      var ie = O(), be = G.S;
      be !== null && be(F, ie), typeof ie == "object" && ie !== null && typeof ie.then == "function" && ie.then($, ae);
    } catch (Se) {
      ae(Se);
    } finally {
      q !== null && F.types !== null && (q.types = F.types), G.T = q;
    }
  }
  function ue(O) {
    var q = G.T;
    if (q !== null) {
      var F = q.types;
      F === null ? q.types = [O] : F.indexOf(O) === -1 && F.push(O);
    } else ne(ue.bind(null, O));
  }
  var Ce = {
    map: J,
    forEach: function(O, q, F) {
      J(
        O,
        function() {
          q.apply(this, arguments);
        },
        F
      );
    },
    count: function(O) {
      var q = 0;
      return J(O, function() {
        q++;
      }), q;
    },
    toArray: function(O) {
      return J(O, function(q) {
        return q;
      }) || [];
    },
    only: function(O) {
      if (!ce(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return Oe.Activity = v, Oe.Children = Ce, Oe.Component = A, Oe.Fragment = r, Oe.Profiler = s, Oe.PureComponent = D, Oe.StrictMode = l, Oe.Suspense = g, Oe.ViewTransition = y, Oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, Oe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return G.H.useMemoCache(O);
    }
  }, Oe.addTransitionType = ue, Oe.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, Oe.cacheSignal = function() {
    return null;
  }, Oe.cloneElement = function(O, q, F) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var ie = R({}, O.props), be = O.key;
    if (q != null)
      for (Se in q.key !== void 0 && (be = "" + q.key), q)
        !W.call(q, Se) || Se === "key" || Se === "__self" || Se === "__source" || Se === "ref" && q.ref === void 0 || (ie[Se] = q[Se]);
    var Se = arguments.length - 2;
    if (Se === 1) ie.children = F;
    else if (1 < Se) {
      for (var le = Array(Se), se = 0; se < Se; se++)
        le[se] = arguments[se + 2];
      ie.children = le;
    }
    return Q(O.type, be, ie);
  }, Oe.createContext = function(O) {
    return O = {
      $$typeof: f,
      _currentValue: O,
      _currentValue2: O,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, O.Provider = O, O.Consumer = {
      $$typeof: u,
      _context: O
    }, O;
  }, Oe.createElement = function(O, q, F) {
    var ie, be = {}, Se = null;
    if (q != null)
      for (ie in q.key !== void 0 && (Se = "" + q.key), q)
        W.call(q, ie) && ie !== "key" && ie !== "__self" && ie !== "__source" && (be[ie] = q[ie]);
    var le = arguments.length - 2;
    if (le === 1) be.children = F;
    else if (1 < le) {
      for (var se = Array(le), pe = 0; pe < le; pe++)
        se[pe] = arguments[pe + 2];
      be.children = se;
    }
    if (O && O.defaultProps)
      for (ie in le = O.defaultProps, le)
        be[ie] === void 0 && (be[ie] = le[ie]);
    return Q(O, Se, be);
  }, Oe.createRef = function() {
    return { current: null };
  }, Oe.forwardRef = function(O) {
    return { $$typeof: p, render: O };
  }, Oe.isValidElement = ce, Oe.lazy = function(O) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: O },
      _init: fe
    };
  }, Oe.memo = function(O, q) {
    return {
      $$typeof: b,
      type: O,
      compare: q === void 0 ? null : q
    };
  }, Oe.startTransition = ne, Oe.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, Oe.use = function(O) {
    return G.H.use(O);
  }, Oe.useActionState = function(O, q, F) {
    return G.H.useActionState(O, q, F);
  }, Oe.useCallback = function(O, q) {
    return G.H.useCallback(O, q);
  }, Oe.useContext = function(O) {
    return G.H.useContext(O);
  }, Oe.useDebugValue = function() {
  }, Oe.useDeferredValue = function(O, q) {
    return G.H.useDeferredValue(O, q);
  }, Oe.useEffect = function(O, q) {
    return G.H.useEffect(O, q);
  }, Oe.useEffectEvent = function(O) {
    return G.H.useEffectEvent(O);
  }, Oe.useId = function() {
    return G.H.useId();
  }, Oe.useImperativeHandle = function(O, q, F) {
    return G.H.useImperativeHandle(O, q, F);
  }, Oe.useInsertionEffect = function(O, q) {
    return G.H.useInsertionEffect(O, q);
  }, Oe.useLayoutEffect = function(O, q) {
    return G.H.useLayoutEffect(O, q);
  }, Oe.useMemo = function(O, q) {
    return G.H.useMemo(O, q);
  }, Oe.useOptimistic = function(O, q) {
    return G.H.useOptimistic(O, q);
  }, Oe.useReducer = function(O, q, F) {
    return G.H.useReducer(O, q, F);
  }, Oe.useRef = function(O) {
    return G.H.useRef(O);
  }, Oe.useState = function(O) {
    return G.H.useState(O);
  }, Oe.useSyncExternalStore = function(O, q, F) {
    return G.H.useSyncExternalStore(
      O,
      q,
      F
    );
  }, Oe.useTransition = function() {
    return G.H.useTransition();
  }, Oe.version = "19.3.1", Oe;
}
var f0;
function Am() {
  return f0 || (f0 = 1, sp.exports = MT()), sp.exports;
}
var cp = { exports: {} }, Pt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var p0;
function OT() {
  if (p0) return Pt;
  p0 = 1;
  var t = Am();
  function i(C) {
    var v = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var y = 2; y < arguments.length; y++)
        v += "&args[]=" + encodeURIComponent(arguments[y]);
    }
    return "Minified React error #" + C + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var l = {
    d: {
      f: r,
      r: function() {
        throw Error(i(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, s = Symbol.for("react.portal"), u = Symbol.for("react.recoverable"), f = Symbol.for("react.optimistic_key");
  function p(C, v, y) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: _ == null ? null : _ === f ? f : "" + _,
      children: C,
      containerInfo: v,
      implementation: y
    };
  }
  var g = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function b(C, v) {
    if (C === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return Pt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = l, Pt.browser = function(C) {
    return { $$typeof: u, _reason: C };
  }, Pt.createPortal = function(C, v) {
    var y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(i(299));
    return p(C, v, null, y);
  }, Pt.flushSync = function(C) {
    var v = g.T, y = l.p;
    try {
      if (g.T = null, l.p = 2, C) return C();
    } finally {
      g.T = v, l.p = y, l.d.f();
    }
  }, Pt.preconnect = function(C, v) {
    typeof C == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, l.d.C(C, v));
  }, Pt.prefetchDNS = function(C) {
    typeof C == "string" && l.d.D(C);
  }, Pt.preinit = function(C, v) {
    if (typeof C == "string" && v && typeof v.as == "string") {
      var y = v.as, _ = b(y, v.crossOrigin), w = typeof v.integrity == "string" ? v.integrity : void 0, S = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      y === "style" ? l.d.S(
        C,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: _,
          integrity: w,
          fetchPriority: S
        }
      ) : y === "script" && l.d.X(C, {
        crossOrigin: _,
        integrity: w,
        fetchPriority: S,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, Pt.preinitModule = function(C, v) {
    if (typeof C == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var y = b(
            v.as,
            v.crossOrigin
          );
          l.d.M(C, {
            crossOrigin: y,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && l.d.M(C);
  }, Pt.preload = function(C, v) {
    if (typeof C == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var y = v.as, _ = b(y, v.crossOrigin);
      l.d.L(C, y, {
        crossOrigin: _,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, Pt.preloadModule = function(C, v) {
    if (typeof C == "string")
      if (v) {
        var y = b(v.as, v.crossOrigin);
        l.d.m(C, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: y,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else l.d.m(C);
  }, Pt.requestFormReset = function(C) {
    l.d.r(C);
  }, Pt.unstable_batchedUpdates = function(C, v) {
    return C(v);
  }, Pt.useFormState = function(C, v, y) {
    return g.H.useFormState(C, v, y);
  }, Pt.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Pt.version = "19.3.1", Pt;
}
var m0;
function Nb() {
  if (m0) return cp.exports;
  m0 = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (i) {
        console.error(i);
      }
  }
  return t(), cp.exports = OT(), cp.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var g0;
function DT() {
  if (g0) return Sa;
  g0 = 1;
  var t = TT(), i = Am(), r = Nb();
  function l(e) {
    var n = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var o = 2; o < arguments.length; o++)
        n += "&args[]=" + encodeURIComponent(arguments[o]);
    }
    return "Minified React error #" + e + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function u(e) {
    for (var n = e, o = n; o && !o.alternate; )
      n = o, (n.flags & 4098) !== 0 && (e = n.return), o = n.return;
    for (; n.return; ) n = n.return;
    return n.tag === 3 ? e : null;
  }
  function f(e) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (n === null && (e = e.alternate, e !== null && (n = e.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (e.tag === 31) {
      var n = e.memoizedState;
      if (n === null && (e = e.alternate, e !== null && (n = e.memoizedState)), n !== null) return n.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (u(e) !== e)
      throw Error(l(188));
  }
  function b(e) {
    var n = e.alternate;
    if (!n) {
      if (n = u(e), n === null) throw Error(l(188));
      return n !== e ? null : e;
    }
    for (var o = e, a = n; ; ) {
      var c = o.return;
      if (c === null) break;
      var d = c.alternate;
      if (d === null) {
        if (a = c.return, a !== null) {
          o = a;
          continue;
        }
        break;
      }
      if (c.child === d.child) {
        for (d = c.child; d; ) {
          if (d === o) return g(c), e;
          if (d === a) return g(c), n;
          d = d.sibling;
        }
        throw Error(l(188));
      }
      if (o.return !== a.return) o = c, a = d;
      else {
        for (var x = !1, T = c.child; T; ) {
          if (T === o) {
            x = !0, o = c, a = d;
            break;
          }
          if (T === a) {
            x = !0, a = c, o = d;
            break;
          }
          T = T.sibling;
        }
        if (!x) {
          for (T = d.child; T; ) {
            if (T === o) {
              x = !0, o = d, a = c;
              break;
            }
            if (T === a) {
              x = !0, a = d, o = c;
              break;
            }
            T = T.sibling;
          }
          if (!x) throw Error(l(189));
        }
      }
      if (o.alternate !== a) throw Error(l(190));
    }
    if (o.tag !== 3) throw Error(l(188));
    return o.stateNode.current === o ? e : n;
  }
  function C(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e;
    for (e = e.child; e !== null; ) {
      if (n = C(e), n !== null) return n;
      e = e.sibling;
    }
    return null;
  }
  function v(e, n, o, a, c, d) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && o(e, a, c, d) || (e.tag !== 22 || e.memoizedState === null) && (n || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        n,
        o,
        a,
        c,
        d
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function y(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function _(e) {
    var n = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (n = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return n;
  }
  function w(e) {
    var n = [null, null], o = y(e);
    return o === null || S(
      n,
      e,
      o.child,
      { foundSelf: !1 }
    ), n;
  }
  function S(e, n, o, a) {
    for (; o !== null; ) {
      if (o === n) a.foundSelf = !0;
      else if (o.tag === 5 || o.tag === 27 || o.tag === 6) {
        if (a.foundSelf) return e[1] = o, !0;
        e[0] = o;
      } else if ((o.tag !== 22 || o.memoizedState === null) && S(
        e,
        n,
        o.child,
        a
      ))
        return !0;
      o = o.sibling;
    }
    return !1;
  }
  function R(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(l(559));
    }
  }
  var E = null, A = null;
  function N(e, n, o) {
    return e === o ? !0 : e === n ? (E = e, !0) : !1;
  }
  function D(e, n, o) {
    return e === o ? (A = e, !1) : e === n ? (A !== null && (E = e), !0) : !1;
  }
  function j(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function P(e, n, o) {
    for (var a = 0, c = e; c; c = o(c)) a++;
    c = 0;
    for (var d = n; d; d = o(d)) c++;
    for (; 0 < a - c; ) e = o(e), a--;
    for (; 0 < c - a; ) n = o(n), c--;
    for (; a--; ) {
      if (e === n || n !== null && e === n.alternate)
        return e;
      e = o(e), n = o(n);
    }
    return null;
  }
  var $ = Object.assign, G = Symbol.for("react.element"), W = Symbol.for("react.transitional.element"), Q = Symbol.for("react.portal"), re = Symbol.for("react.fragment"), ce = Symbol.for("react.strict_mode"), ge = Symbol.for("react.profiler"), ye = Symbol.for("react.consumer"), he = Symbol.for("react.context"), K = Symbol.for("react.forward_ref"), oe = Symbol.for("react.suspense"), J = Symbol.for("react.suspense_list"), fe = Symbol.for("react.memo"), ae = Symbol.for("react.lazy"), ne = Symbol.for("react.activity"), ue = Symbol.for("react.legacy_hidden"), Ce = Symbol.for("react.memo_cache_sentinel"), O = Symbol.for("react.view_transition"), q = Symbol.for("react.recoverable"), F = Symbol.iterator;
  function ie(e) {
    return e === null || typeof e != "object" ? null : (e = F && e[F] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function Se(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case re:
        return "Fragment";
      case ge:
        return "Profiler";
      case ce:
        return "StrictMode";
      case oe:
        return "Suspense";
      case J:
        return "SuspenseList";
      case ne:
        return "Activity";
      case O:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Q:
          return "Portal";
        case he:
          return e.displayName || "Context";
        case ye:
          return (e._context.displayName || "Context") + ".Consumer";
        case K:
          var n = e.render;
          return e = e.displayName, e || (e = n.displayName || n.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case fe:
          return n = e.displayName || null, n !== null ? n : Se(e.type) || "Memo";
        case ae:
          n = e._payload, e = e._init;
          try {
            return Se(e(n));
          } catch {
          }
      }
    return null;
  }
  var le = Array.isArray, se = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, pe = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, L = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Z = [], ee = -1;
  function me(e) {
    return { current: e };
  }
  function we(e) {
    0 > ee || (e.current = Z[ee], Z[ee] = null, ee--);
  }
  function Ee(e, n) {
    ee++, Z[ee] = e.current, e.current = n;
  }
  var dt = me(null), It = me(null), Ht = me(null), ze = me(null);
  function te(e, n) {
    switch (Ee(Ht, n), Ee(It, e), Ee(dt, null), n.nodeType) {
      case 9:
      case 11:
        e = (e = n.documentElement) && (e = e.namespaceURI) ? dx(e) : 0;
        break;
      default:
        if (e = n.tagName, n = n.namespaceURI)
          n = dx(n), e = fx(n, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    we(dt), Ee(dt, e);
  }
  function Ae() {
    we(dt), we(It), we(Ht);
  }
  function ot(e) {
    var n = e.memoizedState;
    n !== null && (al._currentValue = n.memoizedState, Ee(ze, e)), n = dt.current;
    var o = fx(n, e.type);
    n !== o && (Ee(It, e), Ee(dt, o));
  }
  function hn(e) {
    It.current === e && (we(dt), we(It)), ze.current === e && (we(ze), al._currentValue = L);
  }
  var ko, Fa;
  function Wi(e) {
    if (ko === void 0)
      try {
        throw Error();
      } catch (o) {
        var n = o.stack.trim().match(/\n( *(at )?)/);
        ko = n && n[1] || "", Fa = -1 < o.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < o.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ko + e + Fa;
  }
  var wu = !1;
  function Ru(e, n) {
    if (!e || wu) return "";
    wu = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (n) {
              var X = function() {
                throw Error();
              };
              if (Object.defineProperty(X.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(X, []);
                } catch (de) {
                  var I = de;
                }
                Reflect.construct(e, [], X);
              } else {
                try {
                  X.call();
                } catch (de) {
                  I = de;
                }
                X = !1;
                try {
                  var V = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), X = !0, new e();
                } finally {
                  X && (V !== void 0 ? Object.defineProperty(e.prototype, "props", V) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (de) {
                I = de;
              }
              (X = e()) && typeof X.catch == "function" && X.catch(function() {
              });
            }
          } catch (de) {
            if (de && I && typeof de.stack == "string")
              return [de.stack, I.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var c = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      c && c.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var d = a.DetermineComponentFrameRoot(), x = d[0], T = d[1];
      if (x && T) {
        var M = x.split(`
`), k = T.split(`
`);
        for (c = a = 0; a < M.length && !M[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; c < k.length && !k[c].includes(
          "DetermineComponentFrameRoot"
        ); )
          c++;
        if (a === M.length || c === k.length)
          for (a = M.length - 1, c = k.length - 1; 1 <= a && 0 <= c && M[a] !== k[c]; )
            c--;
        for (; 1 <= a && 0 <= c; a--, c--)
          if (M[a] !== k[c]) {
            if (a !== 1 || c !== 1)
              do
                if (a--, c--, 0 > c || M[a] !== k[c]) {
                  var B = `
` + M[a].replace(" at new ", " at ");
                  return e.displayName && B.includes("<anonymous>") && (B = B.replace("<anonymous>", e.displayName)), B;
                }
              while (1 <= a && 0 <= c);
            break;
          }
      }
    } finally {
      wu = !1, Error.prepareStackTrace = o;
    }
    return (o = e ? e.displayName || e.name : "") ? Wi(o) : "";
  }
  function Jw(e, n) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Wi(e.type);
      case 16:
        return Wi("Lazy");
      case 13:
        return e.child !== n && n !== null ? Wi("Suspense Fallback") : Wi("Suspense");
      case 19:
        return Wi("SuspenseList");
      case 0:
      case 15:
        return Ru(e.type, !1);
      case 11:
        return Ru(e.type.render, !1);
      case 1:
        return Ru(e.type, !0);
      case 31:
        return Wi("Activity");
      case 30:
        return Wi("ViewTransition");
      default:
        return "";
    }
  }
  function jg(e) {
    try {
      var n = "", o = null;
      do
        n += Jw(e, o), o = e, e = e.return;
      while (e);
      return n;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Eu = Object.prototype.hasOwnProperty, Tu = t.unstable_scheduleCallback, Mu = t.unstable_cancelCallback, eR = t.unstable_shouldYield, tR = t.unstable_requestPaint, tn = t.unstable_now, nR = t.unstable_getCurrentPriorityLevel, Pg = t.unstable_ImmediatePriority, zg = t.unstable_UserBlockingPriority, qa = t.unstable_NormalPriority, iR = t.unstable_LowPriority, $g = t.unstable_IdlePriority, oR = t.log, rR = t.unstable_setDisableYieldValue, Tl = null, nn = null;
  function Ji(e) {
    if (typeof oR == "function" && rR(e), nn && typeof nn.setStrictMode == "function")
      try {
        nn.setStrictMode(Tl, e);
      } catch {
      }
  }
  var on = Math.clz32 ? Math.clz32 : sR, lR = Math.log, aR = Math.LN2;
  function sR(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (lR(e) / aR | 0) | 0;
  }
  var Ka = 256, Ya = 262144, Xa = 4194304;
  function Lo(e) {
    var n = e & 42;
    if (n !== 0) return n;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Za(e, n, o) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var c = 0, d = e.suspendedLanes, x = e.pingedLanes;
    e = e.warmLanes;
    var T = a & 134217727;
    return T !== 0 ? (a = T & ~d, a !== 0 ? c = Lo(a) : (x &= T, x !== 0 ? c = Lo(x) : o || (o = T & ~e, o !== 0 && (c = Lo(o))))) : (T = a & ~d, T !== 0 ? c = Lo(T) : x !== 0 ? c = Lo(x) : o || (o = a & ~e, o !== 0 && (c = Lo(o)))), c === 0 ? 0 : n !== 0 && n !== c && (n & d) === 0 && (d = c & -c, o = n & -n, d >= o || d === 32 && (o & 4194048) !== 0) ? n : c;
  }
  function Ml(e, n) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & n) === 0;
  }
  function Ig(e, n) {
    (n & 8) !== 0 && (n |= n & 32);
    var o = e.entangledLanes;
    if (o !== 0)
      for (e = e.entanglements, o &= n; 0 < o; ) {
        var a = 31 - on(o), c = 1 << a;
        n |= e[a], o &= ~c;
      }
    return n;
  }
  function cR(e, n) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return n + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return n + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ug() {
    var e = Xa;
    return Xa <<= 1, (Xa & 62914560) === 0 && (Xa = 4194304), e;
  }
  function Ou(e) {
    for (var n = [], o = 0; 31 > o; o++) n.push(e);
    return n;
  }
  function Ol(e, n) {
    e.pendingLanes |= n, n !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function uR(e, n, o, a, c, d) {
    var x = e.pendingLanes;
    e.pendingLanes = o, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= o, e.entangledLanes &= o, e.errorRecoveryDisabledLanes &= o, e.shellSuspendCounter = 0;
    var T = e.entanglements, M = e.expirationTimes, k = e.hiddenUpdates;
    for (o = x & ~o; 0 < o; ) {
      var B = 31 - on(o), X = 1 << B;
      T[B] = 0, M[B] = -1;
      var I = k[B];
      if (I !== null)
        for (k[B] = null, B = 0; B < I.length; B++) {
          var V = I[B];
          V !== null && (V.lane &= -536870913);
        }
      o &= ~X;
    }
    a !== 0 && kg(e, a, 0), d !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= d & ~(x & ~n));
  }
  function kg(e, n, o) {
    e.pendingLanes |= n, e.suspendedLanes &= ~n;
    var a = 31 - on(n);
    e.entangledLanes |= n, e.entanglements[a] = e.entanglements[a] | 1073741824 | o & 261930;
  }
  function Lg(e, n) {
    var o = e.entangledLanes |= n;
    for (e = e.entanglements; o; ) {
      var a = 31 - on(o), c = 1 << a;
      c & n | e[a] & n && (e[a] |= n), o &= ~c;
    }
  }
  function Hg(e, n) {
    var o = n & -n;
    return o = (o & 42) !== 0 ? 1 : Du(o), (o & (e.suspendedLanes | n)) !== 0 ? 0 : o;
  }
  function Du(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Au(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Vg() {
    var e = pe.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Xx(e.type));
  }
  function Bg(e, n) {
    var o = pe.p;
    try {
      return pe.p = e, n();
    } finally {
      pe.p = o;
    }
  }
  var Ci = Math.random().toString(36).slice(2), Tt = "__reactFiber$" + Ci, qt = "__reactProps$" + Ci, Sr = "__reactContainer$" + Ci, Gg = "__reactEvents$" + Ci, dR = "__reactListeners$" + Ci, fR = "__reactHandles$" + Ci, Fg = "__reactResources$" + Ci, Dl = "__reactMarker$" + Ci, Qa = "__reactLoad$" + Ci;
  function Wa(e) {
    delete e[Tt], delete e[qt], delete e[dR], delete e[fR];
  }
  function Ho(e) {
    var n;
    if (n = e[Tt]) return n;
    for (var o = e.parentNode; o; ) {
      if (n = o[Sr] || o[Tt]) {
        if (o = n.alternate, n.child !== null || o !== null && o.child !== null)
          for (e = Ox(e); e !== null; ) {
            if (o = e[Tt]) return o;
            e = Ox(e);
          }
        return n;
      }
      e = o, o = e.parentNode;
    }
    return null;
  }
  function Cr(e) {
    if (e = e[Tt] || e[Sr]) {
      var n = e.tag;
      if (n === 5 || n === 6 || n === 13 || n === 31 || n === 26 || n === 27 || n === 3)
        return e;
    }
    return null;
  }
  function Al(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e.stateNode;
    throw Error(l(33));
  }
  function _r(e) {
    var n = e[Fg];
    return n || (n = e[Fg] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function St(e) {
    e[Dl] = !0;
  }
  function qg(e) {
    e[Qa] = void 0;
  }
  var Kg = /* @__PURE__ */ new Set(), Yg = {};
  function Vo(e, n) {
    wr(e, n), wr(e + "Capture", n);
  }
  function wr(e, n) {
    for (Yg[e] = n, e = 0; e < n.length; e++)
      Kg.add(n[e]);
  }
  var pR = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Xg = {}, Zg = {};
  function mR(e) {
    return Eu.call(Zg, e) ? !0 : Eu.call(Xg, e) ? !1 : pR.test(e) ? Zg[e] = !0 : (Xg[e] = !0, !1);
  }
  var Ve = !1;
  function Qg() {
    var e = Ve;
    return Ve = !1, e;
  }
  function Ja(e, n, o) {
    if (mR(n))
      if (o === null) e.removeAttribute(n);
      else {
        switch (typeof o) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(n);
            return;
          case "boolean":
            var a = n.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(n);
              return;
            }
        }
        e.setAttribute(n, o);
      }
  }
  function es(e, n, o) {
    if (o === null) e.removeAttribute(n);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttribute(n, o);
    }
  }
  function _i(e, n, o, a) {
    if (a === null) e.removeAttribute(o);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(o);
          return;
      }
      e.setAttributeNS(n, o, a);
    }
  }
  function rn(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Wg(e) {
    var n = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function gR(e, n, o) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      n
    );
    if (!e.hasOwnProperty(n) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var c = a.get, d = a.set;
      return Object.defineProperty(e, n, {
        configurable: !0,
        get: function() {
          return c.call(this);
        },
        set: function(x) {
          o = "" + x, d.call(this, x);
        }
      }), Object.defineProperty(e, n, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return o;
        },
        setValue: function(x) {
          o = "" + x;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[n];
        }
      };
    }
  }
  function Nu(e) {
    if (!e._valueTracker) {
      var n = Wg(e) ? "checked" : "value";
      e._valueTracker = gR(
        e,
        n,
        "" + e[n]
      );
    }
  }
  function Jg(e) {
    if (!e) return !1;
    var n = e._valueTracker;
    if (!n) return !0;
    var o = n.getValue(), a = "";
    return e && (a = Wg(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== o ? (n.setValue(e), !0) : !1;
  }
  var hR = /[\n"\\]/g;
  function vn(e) {
    return e.replace(
      hR,
      function(n) {
        return "\\" + n.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ju(e, n, o, a, c, d, x, T) {
    e.name = "", x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.type = x : e.removeAttribute("type"), n != null ? x === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + rn(n)) : e.value !== "" + rn(n) && (e.value = "" + rn(n)) : x !== "submit" && x !== "reset" || e.removeAttribute("value"), n != null ? x === "number" && e.value == n ? Pu(e, rn(e.value)) : Pu(e, rn(n)) : o != null ? Pu(e, rn(o)) : a != null && e.removeAttribute("value"), c == null && d != null && (e.defaultChecked = !!d), c != null && (e.checked = c && typeof c != "function" && typeof c != "symbol"), T != null && typeof T != "function" && typeof T != "symbol" && typeof T != "boolean" ? e.name = "" + rn(T) : e.removeAttribute("name");
  }
  function eh(e, n, o, a, c, d, x, T) {
    if (d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (e.type = d), n != null || o != null) {
      if (!(d !== "submit" && d !== "reset" || n != null)) {
        Nu(e);
        return;
      }
      o = o != null ? "" + rn(o) : "", n = n != null ? "" + rn(n) : o, T || n === e.value || (e.value = n), e.defaultValue = n;
    }
    a = a ?? c, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = T ? e.checked : !!a, e.defaultChecked = !!a, x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" && (e.name = x), Nu(e);
  }
  function Pu(e, n) {
    e.defaultValue !== "" + n && (e.defaultValue = "" + n);
  }
  function Rr(e, n, o, a) {
    if (e = e.options, n) {
      n = {};
      for (var c = 0; c < o.length; c++)
        n["$" + o[c]] = !0;
      for (o = 0; o < e.length; o++)
        c = n.hasOwnProperty("$" + e[o].value), e[o].selected !== c && (e[o].selected = c), c && a && (e[o].defaultSelected = !0);
    } else {
      for (o = "" + rn(o), n = null, c = 0; c < e.length; c++) {
        if (e[c].value === o) {
          e[c].selected = !0, a && (e[c].defaultSelected = !0);
          return;
        }
        n !== null || e[c].disabled || (n = e[c]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function th(e, n, o) {
    if (n != null && (n = "" + rn(n), n !== e.value && (e.value = n), o == null)) {
      e.defaultValue !== n && (e.defaultValue = n);
      return;
    }
    e.defaultValue = o != null ? "" + rn(o) : "";
  }
  function nh(e, n, o, a) {
    if (n == null) {
      if (a != null) {
        if (o != null) throw Error(l(92));
        if (le(a)) {
          if (1 < a.length) throw Error(l(93));
          a = a[0];
        }
        o = a;
      }
      o == null && (o = ""), n = o;
    }
    o = rn(n), e.defaultValue = o, a = e.textContent, a === o && a !== "" && a !== null && (e.value = a), Nu(e);
  }
  function Er(e, n) {
    if (n) {
      var o = e.firstChild;
      if (o && o === e.lastChild && o.nodeType === 3) {
        o.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var vR = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ih(e, n, o) {
    var a = n.indexOf("--") === 0;
    o == null || typeof o == "boolean" || o === "" ? a ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "" : a ? e.setProperty(n, o) : typeof o != "number" || o === 0 || vR.has(n) ? n === "float" ? e.cssFloat = o : e[n] = ("" + o).trim() : e[n] = o + "px";
  }
  function oh(e, n, o) {
    if (n != null && typeof n != "object")
      throw Error(l(62));
    if (e = e.style, o != null) {
      for (var a in o)
        !o.hasOwnProperty(a) || n != null && n.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ve = !0);
      for (var c in n)
        a = n[c], n.hasOwnProperty(c) && o[c] !== a && (ih(e, c, a), Ve = !0);
    } else
      for (var d in n)
        n.hasOwnProperty(d) && ih(e, d, n[d]);
  }
  function zu(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var yR = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), xR = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ts(e) {
    return xR.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function qn() {
  }
  var $u = null;
  function Iu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Tr = null, Mr = null;
  function rh(e) {
    var n = Cr(e);
    if (n && (e = n.stateNode)) {
      var o = e[qt] || null;
      e: switch (e = n.stateNode, n.type) {
        case "input":
          if (ju(
            e,
            o.value,
            o.defaultValue,
            o.defaultValue,
            o.checked,
            o.defaultChecked,
            o.type,
            o.name
          ), n = o.name, o.type === "radio" && n != null) {
            for (o = e; o.parentNode; ) o = o.parentNode;
            for (o = o.querySelectorAll(
              'input[name="' + vn(
                "" + n
              ) + '"][type="radio"]'
            ), n = 0; n < o.length; n++) {
              var a = o[n];
              if (a !== e && a.form === e.form) {
                var c = a[qt] || null;
                if (!c) throw Error(l(90));
                ju(
                  a,
                  c.value,
                  c.defaultValue,
                  c.defaultValue,
                  c.checked,
                  c.defaultChecked,
                  c.type,
                  c.name
                );
              }
            }
            for (n = 0; n < o.length; n++)
              a = o[n], a.form === e.form && Jg(a);
          }
          break e;
        case "textarea":
          th(e, o.value, o.defaultValue);
          break e;
        case "select":
          n = o.value, n != null && Rr(e, !!o.multiple, n, !1);
      }
    }
  }
  var Uu = !1;
  function lh(e, n, o) {
    if (Uu) return e(n, o);
    Uu = !0;
    try {
      var a = e(n);
      return a;
    } finally {
      if (Uu = !1, (Tr !== null || Mr !== null) && (tc(), Tr && (n = Tr, e = Mr, Mr = Tr = null, rh(n), e)))
        for (n = 0; n < e.length; n++) rh(e[n]);
    }
  }
  function Nl(e, n) {
    var o = e.stateNode;
    if (o === null) return null;
    var a = o[qt] || null;
    if (a === null) return null;
    o = a[n];
    e: switch (n) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (o && typeof o != "function")
      throw Error(
        l(231, n, typeof o)
      );
    return o;
  }
  var wi = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ku = !1;
  if (wi)
    try {
      var jl = {};
      Object.defineProperty(jl, "passive", {
        get: function() {
          ku = !0;
        }
      }), window.addEventListener("test", jl, jl), window.removeEventListener("test", jl, jl);
    } catch {
      ku = !1;
    }
  var eo = null, Lu = null, ns = null;
  function ah() {
    if (ns) return ns;
    var e, n = Lu, o = n.length, a, c = "value" in eo ? eo.value : eo.textContent, d = c.length;
    for (e = 0; e < o && n[e] === c[e]; e++) ;
    var x = o - e;
    for (a = 1; a <= x && n[o - a] === c[d - a]; a++) ;
    return ns = c.slice(e, 1 < a ? 1 - a : void 0);
  }
  function is(e) {
    var n = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && n === 13 && (e = 13)) : e = n, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function os() {
    return !0;
  }
  function sh() {
    return !1;
  }
  function Vt(e) {
    function n(o, a, c, d, x) {
      this._reactName = o, this._targetInst = c, this.type = a, this.nativeEvent = d, this.target = x, this.currentTarget = null;
      for (var T in e)
        e.hasOwnProperty(T) && (o = e[T], this[T] = o ? o(d) : d[T]);
      return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? os : sh, this.isPropagationStopped = sh, this;
    }
    return $(n.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var o = this.nativeEvent;
        o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = os);
      },
      stopPropagation: function() {
        var o = this.nativeEvent;
        o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = os);
      },
      persist: function() {
      },
      isPersistent: os
    }), n;
  }
  var to = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, rs = Vt(to), Pl = $({}, to, { view: 0, detail: 0 }), bR = Vt(Pl), Hu, Vu, zl, ls = $({}, Pl, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Gu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== zl && (zl && e.type === "mousemove" ? (Hu = e.screenX - zl.screenX, Vu = e.screenY - zl.screenY) : Vu = Hu = 0, zl = e), Hu);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Vu;
    }
  }), ch = Vt(ls), SR = $({}, ls, { dataTransfer: 0 }), CR = Vt(SR), _R = $({}, Pl, { relatedTarget: 0 }), Bu = Vt(_R), wR = $({}, to, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), RR = Vt(wR), ER = $({}, to, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), TR = Vt(ER), MR = $({}, to, { data: 0 }), uh = Vt(MR), OR = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, DR = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, AR = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function NR(e) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(e) : (e = AR[e]) ? !!n[e] : !1;
  }
  function Gu() {
    return NR;
  }
  var jR = $({}, Pl, {
    key: function(e) {
      if (e.key) {
        var n = OR[e.key] || e.key;
        if (n !== "Unidentified") return n;
      }
      return e.type === "keypress" ? (e = is(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? DR[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Gu,
    charCode: function(e) {
      return e.type === "keypress" ? is(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? is(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), PR = Vt(jR), zR = $({}, ls, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), dh = Vt(zR), $R = $({}, to, { submitter: 0 }), IR = Vt($R), UR = $({}, Pl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Gu
  }), kR = Vt(UR), LR = $({}, to, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), HR = Vt(LR), VR = $({}, ls, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), BR = Vt(VR), GR = $({}, to, {
    newState: 0,
    oldState: 0,
    source: 0
  }), FR = Vt(GR), qR = [9, 13, 27, 32], Fu = wi && "CompositionEvent" in window, $l = null;
  wi && "documentMode" in document && ($l = document.documentMode);
  var KR = wi && "TextEvent" in window && !$l, fh = wi && (!Fu || $l && 8 < $l && 11 >= $l), ph = " ", mh = !1;
  function gh(e, n) {
    switch (e) {
      case "keyup":
        return qR.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function hh(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Or = !1;
  function YR(e, n) {
    switch (e) {
      case "compositionend":
        return hh(n);
      case "keypress":
        return n.which !== 32 ? null : (mh = !0, ph);
      case "textInput":
        return e = n.data, e === ph && mh ? null : e;
      default:
        return null;
    }
  }
  function XR(e, n) {
    if (Or)
      return e === "compositionend" || !Fu && gh(e, n) ? (e = ah(), ns = Lu = eo = null, Or = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
          if (n.char && 1 < n.char.length)
            return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return fh && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var ZR = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function vh(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!ZR[e.type] : n === "textarea";
  }
  function yh(e, n, o, a) {
    Tr ? Mr ? Mr.push(a) : Mr = [a] : Tr = a, n = ac(n, "onChange"), 0 < n.length && (o = new rs(
      "onChange",
      "change",
      null,
      o,
      a
    ), e.push({ event: o, listeners: n }));
  }
  var Il = null, Ul = null;
  function QR(e) {
    rx(e, 0);
  }
  function as(e) {
    var n = Al(e);
    if (Jg(n)) return e;
  }
  function xh(e, n) {
    if (e === "change") return n;
  }
  var bh = !1;
  if (wi) {
    var qu;
    if (wi) {
      var Ku = "oninput" in document;
      if (!Ku) {
        var Sh = document.createElement("div");
        Sh.setAttribute("oninput", "return;"), Ku = typeof Sh.oninput == "function";
      }
      qu = Ku;
    } else qu = !1;
    bh = qu && (!document.documentMode || 9 < document.documentMode);
  }
  function Ch() {
    Il && (Il.detachEvent("onpropertychange", _h), Ul = Il = null);
  }
  function _h(e) {
    if (e.propertyName === "value" && as(Ul)) {
      var n = [];
      yh(
        n,
        Ul,
        e,
        Iu(e)
      ), lh(QR, n);
    }
  }
  function WR(e, n, o) {
    e === "focusin" ? (Ch(), Il = n, Ul = o, Il.attachEvent("onpropertychange", _h)) : e === "focusout" && Ch();
  }
  function JR(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return as(Ul);
  }
  function e1(e, n) {
    if (e === "click") return as(n);
  }
  function t1(e, n) {
    if (e === "input" || e === "change")
      return as(n);
  }
  function n1(e, n) {
    return e === n && (e !== 0 || 1 / e === 1 / n) || e !== e && n !== n;
  }
  var ln = typeof Object.is == "function" ? Object.is : n1;
  function kl(e, n) {
    if (ln(e, n)) return !0;
    if (typeof e != "object" || e === null || typeof n != "object" || n === null)
      return !1;
    var o = Object.keys(e), a = Object.keys(n);
    if (o.length !== a.length) return !1;
    for (a = 0; a < o.length; a++) {
      var c = o[a];
      if (!Eu.call(n, c) || !ln(e[c], n[c]))
        return !1;
    }
    return !0;
  }
  function Yu(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function wh(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Rh(e, n) {
    var o = wh(e);
    e = 0;
    for (var a; o; ) {
      if (o.nodeType === 3) {
        if (a = e + o.textContent.length, e <= n && a >= n)
          return { node: o, offset: n - e };
        e = a;
      }
      e: {
        for (; o; ) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break e;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = wh(o);
    }
  }
  function Eh(e, n) {
    return e && n ? e === n ? !0 : e && e.nodeType === 3 ? !1 : n && n.nodeType === 3 ? Eh(e, n.parentNode) : "contains" in e ? e.contains(n) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function Th(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var n = Yu(e.document); n instanceof e.HTMLIFrameElement; ) {
      try {
        var o = typeof n.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) e = n.contentWindow;
      else break;
      n = Yu(e.document);
    }
    return n;
  }
  function Xu(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n && (n === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || n === "textarea" || e.contentEditable === "true");
  }
  var i1 = wi && "documentMode" in document && 11 >= document.documentMode, Dr = null, Zu = null, Ll = null, Qu = !1;
  function Mh(e, n, o) {
    var a = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    Qu || Dr == null || Dr !== Yu(a) || (a = Dr, "selectionStart" in a && Xu(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Ll && kl(Ll, a) || (Ll = a, a = ac(Zu, "onSelect"), 0 < a.length && (n = new rs(
      "onSelect",
      "select",
      null,
      n,
      o
    ), e.push({ event: n, listeners: a }), n.target = Dr)));
  }
  function Bo(e, n) {
    var o = {};
    return o[e.toLowerCase()] = n.toLowerCase(), o["Webkit" + e] = "webkit" + n, o["Moz" + e] = "moz" + n, o;
  }
  var Ar = {
    animationend: Bo("Animation", "AnimationEnd"),
    animationiteration: Bo("Animation", "AnimationIteration"),
    animationstart: Bo("Animation", "AnimationStart"),
    transitionrun: Bo("Transition", "TransitionRun"),
    transitionstart: Bo("Transition", "TransitionStart"),
    transitioncancel: Bo("Transition", "TransitionCancel"),
    transitionend: Bo("Transition", "TransitionEnd")
  }, Wu = {}, Oh = {};
  wi && (Oh = document.createElement("div").style, "AnimationEvent" in window || (delete Ar.animationend.animation, delete Ar.animationiteration.animation, delete Ar.animationstart.animation), "TransitionEvent" in window || delete Ar.transitionend.transition);
  function Go(e) {
    if (Wu[e]) return Wu[e];
    if (!Ar[e]) return e;
    var n = Ar[e], o;
    for (o in n)
      if (n.hasOwnProperty(o) && o in Oh)
        return Wu[e] = n[o];
    return e;
  }
  var Dh = Go("animationend"), Ah = Go("animationiteration"), Nh = Go("animationstart"), o1 = Go("transitionrun"), r1 = Go("transitionstart"), l1 = Go("transitioncancel"), jh = Go("transitionend"), Ph = /* @__PURE__ */ new Map(), Ju = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ju.push("scrollEnd");
  function $n(e, n) {
    Ph.set(e, n), Vo(n, [e]);
  }
  var a1 = 0;
  function Ri(e, n) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (n.autoName !== null) return n.autoName;
    e = Ln.identifierPrefix;
    var o = a1++;
    return e = "_" + e + "t_" + o.toString(32) + "_", n.autoName = e;
  }
  function zh(e) {
    if (e == null || typeof e == "string")
      return e;
    var n = null, o = Qr;
    if (o !== null)
      for (var a = 0; a < o.length; a++) {
        var c = e[o[a]];
        if (c != null) {
          if (c === "none") return "none";
          n = n == null ? c : n + (" " + c);
        }
      }
    return n ?? e.default;
  }
  function Ei(e, n) {
    return e = zh(e), n = zh(n), n == null ? e === "auto" ? null : e : n === "auto" ? null : n;
  }
  var ss = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var n = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(n)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, yn = [], Nr = 0, ed = 0;
  function cs() {
    for (var e = Nr, n = ed = Nr = 0; n < e; ) {
      var o = yn[n];
      yn[n++] = null;
      var a = yn[n];
      yn[n++] = null;
      var c = yn[n];
      yn[n++] = null;
      var d = yn[n];
      if (yn[n++] = null, a !== null && c !== null) {
        var x = a.pending;
        x === null ? c.next = c : (c.next = x.next, x.next = c), a.pending = c;
      }
      d !== 0 && $h(o, c, d);
    }
  }
  function us(e, n, o, a) {
    yn[Nr++] = e, yn[Nr++] = n, yn[Nr++] = o, yn[Nr++] = a, ed |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function td(e, n, o, a) {
    return us(e, n, o, a), ds(e);
  }
  function Fo(e, n) {
    return us(e, null, null, n), ds(e);
  }
  function $h(e, n, o) {
    e.lanes |= o;
    var a = e.alternate;
    a !== null && (a.lanes |= o);
    for (var c = !1, d = e.return; d !== null; )
      d.childLanes |= o, a = d.alternate, a !== null && (a.childLanes |= o), d.tag === 22 && (e = d.stateNode, e === null || e._visibility & 1 || (c = !0)), e = d, d = d.return;
    return e.tag === 3 ? (d = e.stateNode, c && n !== null && (c = 31 - on(o), e = d.hiddenUpdates, a = e[c], a === null ? e[c] = [n] : a.push(n), n.lane = o | 536870912), d) : null;
  }
  function ds(e) {
    if (50 < sa)
      throw sa = 0, ec = null, Error(l(185));
    for (var n = e.return; n !== null; )
      e = n, n = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var jr = {};
  function s1(e, n, o, a) {
    this.tag = e, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Kt(e, n, o, a) {
    return new s1(e, n, o, a);
  }
  function nd(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ti(e, n) {
    var o = e.alternate;
    return o === null ? (o = Kt(
      e.tag,
      n,
      e.key,
      e.mode
    ), o.elementType = e.elementType, o.type = e.type, o.stateNode = e.stateNode, o.alternate = e, e.alternate = o) : (o.pendingProps = n, o.type = e.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = e.flags & 1206910976, o.childLanes = e.childLanes, o.lanes = e.lanes, o.child = e.child, o.memoizedProps = e.memoizedProps, o.memoizedState = e.memoizedState, o.updateQueue = e.updateQueue, n = e.dependencies, o.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }, o.sibling = e.sibling, o.index = e.index, o.ref = e.ref, o.refCleanup = e.refCleanup, o;
  }
  function Ih(e, n) {
    e.flags &= 1206910978;
    var o = e.alternate;
    return o === null ? (e.childLanes = 0, e.lanes = n, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = o.childLanes, e.lanes = o.lanes, e.child = o.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = o.memoizedProps, e.memoizedState = o.memoizedState, e.updateQueue = o.updateQueue, e.type = o.type, n = o.dependencies, e.dependencies = n === null ? null : {
      lanes: n.lanes,
      firstContext: n.firstContext
    }), e;
  }
  function fs(e, n, o, a, c, d) {
    var x = 0;
    if (a = e, typeof a == "function") nd(a) && (x = 1);
    else if (typeof a == "string")
      x = $E(
        e,
        o,
        dt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case ne:
          return e = Kt(31, o, n, c), e.elementType = ne, e.lanes = d, e;
        case re:
          return qo(o.children, c, d, n);
        case ce:
          x = 8, c |= 24;
          break;
        case ge:
          return e = Kt(12, o, n, c | 2), e.elementType = ge, e.lanes = d, e;
        case oe:
          return e = Kt(13, o, n, c), e.elementType = oe, e.lanes = d, e;
        case J:
          return e = Kt(19, o, n, c), e.elementType = J, e.lanes = d, e;
        case ue:
        case O:
          return e = c | 32, e = Kt(30, o, n, e), e.elementType = O, e.lanes = d, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case he:
                x = 10;
                break e;
              case ye:
                x = 9;
                break e;
              case K:
                x = 11;
                break e;
              case fe:
                x = 14;
                break e;
              case ae:
                x = 16, a = null;
                break e;
            }
          x = 29, o = Error(
            l(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return n = Kt(x, o, n, c), n.elementType = e, n.type = a, n.lanes = d, n;
  }
  function qo(e, n, o, a) {
    return e = Kt(7, e, a, n), e.lanes = o, e;
  }
  function id(e, n, o) {
    return e = Kt(6, e, null, n), e.lanes = o, e;
  }
  function Uh(e) {
    var n = Kt(18, null, null, 0);
    return n.stateNode = e, n;
  }
  function od(e, n, o) {
    return n = Kt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      n
    ), n.lanes = o, n.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, n;
  }
  var kh = /* @__PURE__ */ new WeakMap();
  function xn(e, n) {
    if (typeof e == "object" && e !== null) {
      var o = kh.get(e);
      return o !== void 0 ? o : (n = {
        value: e,
        source: n,
        stack: jg(n)
      }, kh.set(e, n), n);
    }
    return {
      value: e,
      source: n,
      stack: jg(n)
    };
  }
  var Pr = [], zr = 0, ps = null, Hl = 0, bn = [], Sn = 0, no = null, Kn = 1, Yn = "";
  function Mi(e, n) {
    Pr[zr++] = Hl, Pr[zr++] = ps, ps = e, Hl = n;
  }
  function Lh(e, n, o) {
    bn[Sn++] = Kn, bn[Sn++] = Yn, bn[Sn++] = no, no = e;
    var a = Kn;
    e = Yn;
    var c = 32 - on(a) - 1;
    a &= ~(1 << c), o += 1;
    var d = 32 - on(n) + c;
    if (30 < d) {
      var x = c - c % 5;
      d = (a & (1 << x) - 1).toString(32), a >>= x, c -= x, Kn = 1 << 32 - on(n) + c | o << c | a, Yn = d + e;
    } else
      Kn = 1 << d | o << c | a, Yn = e;
  }
  function ms(e) {
    e.return !== null && (Mi(e, 1), Lh(e, 1, 0));
  }
  function rd(e) {
    for (; e === ps; )
      ps = Pr[--zr], Pr[zr] = null, Hl = Pr[--zr], Pr[zr] = null;
    for (; e === no; )
      no = bn[--Sn], bn[Sn] = null, Yn = bn[--Sn], bn[Sn] = null, Kn = bn[--Sn], bn[Sn] = null;
  }
  function Hh(e, n) {
    bn[Sn++] = Kn, bn[Sn++] = Yn, bn[Sn++] = no, Kn = n.id, Yn = n.overflow, no = e;
  }
  var Ct = null, Qe = null, Pe = !1, io = null, Cn = !1, ld = Error(l(519));
  function oo(e) {
    var n = Error(
      l(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Vl(xn(n, e)), ld;
  }
  function Vh(e) {
    var n = e.stateNode, o = e.type, a = e.memoizedProps;
    switch (n[Tt] = e, n[qt] = a, o) {
      case "dialog":
        Ie("cancel", n), Ie("close", n);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ie("load", n);
        break;
      case "video":
      case "audio":
        for (o = 0; o < ua.length; o++)
          Ie(ua[o], n);
        break;
      case "source":
        Ie("error", n);
        break;
      case "img":
      case "image":
      case "link":
        Ie("error", n), Ie("load", n);
        break;
      case "details":
        Ie("toggle", n);
        break;
      case "input":
        Ie("invalid", n), eh(
          n,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        Ie("invalid", n);
        break;
      case "textarea":
        Ie("invalid", n), nh(n, a.value, a.defaultValue, a.children);
    }
    o = a.children, typeof o != "string" && typeof o != "number" && typeof o != "bigint" || n.textContent === "" + o || a.suppressHydrationWarning === !0 || cx(n.textContent, o) ? (a.popover != null && (Ie("beforetoggle", n), Ie("toggle", n)), a.onScroll != null && Ie("scroll", n), a.onScrollEnd != null && Ie("scrollend", n), a.onClick != null && (n.onclick = qn), n = !0) : n = !1, n || oo(e, !0);
  }
  function gs(e) {
    for (Ct = e.return; Ct; )
      switch (Ct.tag) {
        case 5:
        case 31:
        case 13:
          Cn = !1;
          return;
        case 27:
        case 3:
          Cn = !0;
          return;
        default:
          Ct = Ct.return;
      }
  }
  function $r(e) {
    if (e !== Ct) return !1;
    if (!Pe) return gs(e), Pe = !0, !1;
    var n = e.tag, o;
    if ((o = n !== 3 && n !== 27) && ((o = n === 5) && (o = e.type, o = !(o !== "form" && o !== "button") || If(e.type, e.memoizedProps)), o = !o), o && Qe && oo(e), gs(e), n === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      Qe = Mx(e);
    } else if (n === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      Qe = Mx(e);
    } else
      n === 27 ? (n = Qe, So(e.type) ? (e = qf, qf = null, Qe = e) : Qe = n) : Qe = Ct ? wn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ko() {
    Qe = Ct = null, Pe = !1;
  }
  function ad() {
    var e = io;
    return e !== null && (Zt === null ? Zt = e : Zt.push.apply(
      Zt,
      e
    ), io = null), e;
  }
  function Vl(e) {
    io === null ? io = [e] : io.push(e);
  }
  var sd = me(null), Yo = null, Oi = null;
  function ro(e, n, o) {
    Ee(sd, n._currentValue), n._currentValue = o;
  }
  function Di(e) {
    e._currentValue = sd.current, we(sd);
  }
  function hs(e, n, o) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & n) !== n ? (e.childLanes |= n, a !== null && (a.childLanes |= n)) : a !== null && (a.childLanes & n) !== n && (a.childLanes |= n), e === o) break;
      e = e.return;
    }
  }
  function cd(e, n, o, a) {
    var c = e.child;
    for (c !== null && (c.return = e); c !== null; ) {
      var d = c.dependencies;
      if (d !== null) {
        var x = c.child;
        d = d.firstContext;
        e: for (; d !== null; ) {
          var T = d;
          d = c;
          for (var M = 0; M < n.length; M++)
            if (T.context === n[M]) {
              d.lanes |= o, T = d.alternate, T !== null && (T.lanes |= o), hs(
                d.return,
                o,
                e
              ), a || (x = null);
              break e;
            }
          d = T.next;
        }
      } else if (c.tag === 18) {
        if (x = c.return, x === null) throw Error(l(341));
        x.lanes |= o, d = x.alternate, d !== null && (d.lanes |= o), hs(x, o, e), x = null;
      } else
        c.tag === 13 && c.memoizedState !== null && c.memoizedState.dehydrated === null ? (c.lanes |= o, x = c.alternate, x !== null && (x.lanes |= o), hs(
          c.return,
          o,
          e
        ), x = c.child, x = x !== null ? x.sibling : null) : x = c.child;
      if (x !== null) x.return = c;
      else
        for (x = c; x !== null; ) {
          if (x === e) {
            x = null;
            break;
          }
          if (c = x.sibling, c !== null) {
            c.return = x.return, x = c;
            break;
          }
          x = x.return;
        }
      c = x;
    }
  }
  function Xo(e, n, o, a) {
    e = null;
    for (var c = n, d = !1; c !== null; ) {
      if (!d) {
        if ((c.flags & 524288) !== 0) d = !0;
        else if ((c.flags & 262144) !== 0) break;
      }
      if (c.tag === 10) {
        var x = c.alternate;
        if (x === null) throw Error(l(387));
        if (x = x.memoizedProps, x !== null) {
          var T = c.type;
          ln(c.pendingProps.value, x.value) || (e !== null ? e.push(T) : e = [T]);
        }
      } else if (c === ze.current) {
        if (x = c.alternate, x === null) throw Error(l(387));
        x.memoizedState.memoizedState !== c.memoizedState.memoizedState && (e !== null ? e.push(al) : e = [al]);
      }
      c = c.return;
    }
    return e !== null && cd(
      n,
      e,
      o,
      a
    ), n.flags |= 262144, e !== null;
  }
  function vs(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ln(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Zo(e) {
    Yo = e, Oi = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Mt(e) {
    return Bh(Yo, e);
  }
  function ys(e, n) {
    return Yo === null && Zo(e), Bh(e, n);
  }
  function Bh(e, n) {
    var o = n._currentValue;
    if (n = { context: n, memoizedValue: o, next: null }, Oi === null) {
      if (e === null) throw Error(l(308));
      Oi = n, e.dependencies = { lanes: 0, firstContext: n }, e.flags |= 524288;
    } else Oi = Oi.next = n;
    return o;
  }
  var c1 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], n = this.signal = {
      aborted: !1,
      addEventListener: function(o, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      n.aborted = !0, e.forEach(function(o) {
        return o();
      });
    };
  }, u1 = t.unstable_scheduleCallback, d1 = t.unstable_NormalPriority, ft = {
    $$typeof: he,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ud() {
    return {
      controller: new c1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Bl(e) {
    e.refCount--, e.refCount === 0 && u1(d1, function() {
      e.controller.abort();
    });
  }
  function Gh(e, n) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var o = e.transitionTypes;
      for (o === null && (o = e.transitionTypes = []), e = 0; e < n.length; e++) {
        var a = n[e];
        o.indexOf(a) === -1 && o.push(a);
      }
    }
  }
  var Gl = null;
  function f1(e) {
    var n = e.transitionTypes;
    return e.transitionTypes = null, n;
  }
  var Fl = null, dd = 0, Qo = 0, Ir = null;
  function p1(e, n) {
    if (Fl === null) {
      var o = Fl = [];
      dd = 0, Qo = Mf(), Ir = {
        status: "pending",
        value: void 0,
        then: function(a) {
          o.push(a);
        }
      };
    }
    return dd++, n.then(Fh, Fh), n;
  }
  function Fh() {
    if (--dd === 0 && (Gl = null, Fl !== null)) {
      Ir !== null && (Ir.status = "fulfilled");
      var e = Fl;
      Fl = null, Qo = 0, Ir = null;
      for (var n = 0; n < e.length; n++) (0, e[n])();
    }
  }
  function m1(e, n) {
    var o = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(c) {
        o.push(c);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = n;
        for (var c = 0; c < o.length; c++) (0, o[c])(n);
      },
      function(c) {
        for (a.status = "rejected", a.reason = c, c = 0; c < o.length; c++)
          (0, o[c])(void 0);
      }
    ), a;
  }
  var qh = se.S;
  se.S = function(e, n) {
    if (Uy = tn(), typeof n == "object" && n !== null && typeof n.then == "function" && p1(e, n), Gl !== null)
      for (var o = tl; o !== null; )
        Gh(o, Gl), o = o.next;
    if (o = e.types, o !== null) {
      for (var a = tl; a !== null; )
        Gh(a, o), a = a.next;
      if (Qo !== 0) {
        a = Gl, a === null && (a = Gl = []);
        for (var c = 0; c < o.length; c++) {
          var d = o[c];
          a.indexOf(d) === -1 && a.push(d);
        }
      }
    }
    qh !== null && qh(e, n);
  };
  var Wo = me(null);
  function fd() {
    var e = Wo.current;
    return e !== null ? e : Ze.pooledCache;
  }
  function xs(e, n) {
    n === null ? Ee(Wo, Wo.current) : Ee(Wo, n.pool);
  }
  function Kh() {
    var e = fd();
    return e === null ? null : { parent: ft._currentValue, pool: e };
  }
  var Ur = Error(l(460)), pd = Error(l(474)), bs = Error(l(542)), Ss = { then: function() {
  } };
  function Yh(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Xh(e, n, o) {
    switch (o = e[o], o === void 0 ? e.push(n) : o !== n && (n.then(qn, qn), n = o), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw e = n.reason, Qh(e), e === void 0 && !("reason" in n) ? Error(l(600)) : e;
      default:
        if (typeof n.status == "string") n.then(qn, qn);
        else {
          if (e = Ze, e !== null && 100 < e.shellSuspendCounter)
            throw Error(l(482));
          e = n, e.status = "pending", e.then(
            function(a) {
              if (n.status === "pending") {
                var c = n;
                c.status = "fulfilled", c.value = a;
              }
            },
            function(a) {
              if (n.status === "pending") {
                var c = n;
                c.status = "rejected", c.reason = a;
              }
            }
          );
        }
        switch (n.status) {
          case "fulfilled":
            return n.value;
          case "rejected":
            throw e = n.reason, Qh(e), e;
        }
        throw er = n, Ur;
    }
  }
  function Jo(e) {
    try {
      var n = e._init;
      return n(e._payload);
    } catch (o) {
      throw o !== null && typeof o == "object" && typeof o.then == "function" ? (er = o, Ur) : o;
    }
  }
  var er = null;
  function Zh() {
    if (er === null) throw Error(l(459));
    var e = er;
    return er = null, e;
  }
  function Qh(e) {
    if (e === Ur || e === bs)
      throw Error(l(483));
  }
  var kr = null, ql = 0;
  function Cs(e) {
    var n = ql;
    return ql += 1, kr === null && (kr = []), Xh(kr, e, n);
  }
  function lo(e, n) {
    n = n.props.ref, e.ref = n !== void 0 ? n : null;
  }
  function _s(e, n) {
    throw n.$$typeof === G ? Error(l(525)) : (e = Object.prototype.toString.call(n), Error(
      l(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e
      )
    ));
  }
  function Wh(e) {
    function n(U, z) {
      if (e) {
        var H = U.deletions;
        H === null ? (U.deletions = [z], U.flags |= 16) : H.push(z);
      }
    }
    function o(U, z) {
      if (!e) return null;
      for (; z !== null; )
        n(U, z), z = z.sibling;
      return null;
    }
    function a(U) {
      for (var z = /* @__PURE__ */ new Map(); U !== null; )
        U.key === null ? z.set(U.index, U) : z.set(U.key, U), U = U.sibling;
      return z;
    }
    function c(U, z) {
      return U = Ti(U, z), U.index = 0, U.sibling = null, U;
    }
    function d(U, z, H) {
      return U.index = H, e ? (H = U.alternate, H !== null ? (H = H.index, H < z ? (U.flags |= 2, z) : H) : (U.flags |= 134217730, z)) : (U.flags |= 1048576, z);
    }
    function x(U) {
      return e && U.alternate === null && (U.flags |= 134217730), U;
    }
    function T(U, z, H, Y) {
      return z === null || z.tag !== 6 ? (z = id(H, U.mode, Y), z.return = U, z) : (z = c(z, H), z.return = U, z);
    }
    function M(U, z, H, Y) {
      var ve = H.type;
      return ve === re ? (U = B(
        U,
        z,
        H.props.children,
        Y,
        H.key
      ), lo(U, H), U) : z !== null && (z.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === ae && Jo(ve) === z.type) ? (z = c(z, H.props), lo(z, H), z.return = U, z) : (z = fs(
        H.type,
        H.key,
        H.props,
        null,
        U.mode,
        Y
      ), lo(z, H), z.return = U, z);
    }
    function k(U, z, H, Y) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== H.containerInfo || z.stateNode.implementation !== H.implementation ? (z = od(H, U.mode, Y), z.return = U, z) : (z = c(z, H.children || []), z.return = U, z);
    }
    function B(U, z, H, Y, ve) {
      return z === null || z.tag !== 7 ? (z = qo(
        H,
        U.mode,
        Y,
        ve
      ), z.return = U, z) : (z = c(z, H), z.return = U, z);
    }
    function X(U, z, H) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return z = id(
          "" + z,
          U.mode,
          H
        ), z.return = U, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case W:
            return H = fs(
              z.type,
              z.key,
              z.props,
              null,
              U.mode,
              H
            ), lo(H, z), H.return = U, H;
          case Q:
            return z = od(
              z,
              U.mode,
              H
            ), z.return = U, z;
          case ae:
            return z = Jo(z), X(U, z, H);
        }
        if (le(z) || ie(z))
          return z = qo(
            z,
            U.mode,
            H,
            null
          ), z.return = U, z;
        if (typeof z.then == "function")
          return X(U, Cs(z), H);
        if (z.$$typeof === he)
          return X(
            U,
            ys(U, z),
            H
          );
        _s(U, z);
      }
      return null;
    }
    function I(U, z, H, Y) {
      var ve = z !== null ? z.key : null;
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return ve !== null ? null : T(U, z, "" + H, Y);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case W:
            return H.key === ve ? M(U, z, H, Y) : null;
          case Q:
            return H.key === ve ? k(U, z, H, Y) : null;
          case ae:
            return H = Jo(H), I(U, z, H, Y);
        }
        if (le(H) || ie(H))
          return ve !== null ? null : B(U, z, H, Y, null);
        if (typeof H.then == "function")
          return I(
            U,
            z,
            Cs(H),
            Y
          );
        if (H.$$typeof === he)
          return I(
            U,
            z,
            ys(U, H),
            Y
          );
        _s(U, H);
      }
      return null;
    }
    function V(U, z, H, Y, ve) {
      if (typeof Y == "string" && Y !== "" || typeof Y == "number" || typeof Y == "bigint")
        return U = U.get(H) || null, T(z, U, "" + Y, ve);
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case W:
            return U = U.get(
              Y.key === null ? H : Y.key
            ) || null, M(z, U, Y, ve);
          case Q:
            return U = U.get(
              Y.key === null ? H : Y.key
            ) || null, k(z, U, Y, ve);
          case ae:
            return Y = Jo(Y), V(
              U,
              z,
              H,
              Y,
              ve
            );
        }
        if (le(Y) || ie(Y))
          return U = U.get(H) || null, B(z, U, Y, ve, null);
        if (typeof Y.then == "function")
          return V(
            U,
            z,
            H,
            Cs(Y),
            ve
          );
        if (Y.$$typeof === he)
          return V(
            U,
            z,
            H,
            ys(z, Y),
            ve
          );
        _s(z, Y);
      }
      return null;
    }
    function de(U, z, H, Y) {
      for (var ve = null, Le = null, _e = z, Re = z = 0, gt = null; _e !== null && Re < H.length; Re++) {
        _e.index > Re ? (gt = _e, _e = null) : gt = _e.sibling;
        var He = I(
          U,
          _e,
          H[Re],
          Y
        );
        if (He === null) {
          _e === null && (_e = gt);
          break;
        }
        e && _e && He.alternate === null && n(U, _e), z = d(He, z, Re), Le === null ? ve = He : Le.sibling = He, Le = He, _e = gt;
      }
      if (Re === H.length)
        return o(U, _e), Pe && Mi(U, Re), ve;
      if (_e === null) {
        for (; Re < H.length; Re++)
          _e = X(U, H[Re], Y), _e !== null && (z = d(
            _e,
            z,
            Re
          ), Le === null ? ve = _e : Le.sibling = _e, Le = _e);
        return Pe && Mi(U, Re), ve;
      }
      for (_e = a(_e); Re < H.length; Re++)
        gt = V(
          _e,
          U,
          Re,
          H[Re],
          Y
        ), gt !== null && (e && (He = gt.alternate, He !== null && _e.delete(He.key === null ? Re : He.key)), z = d(
          gt,
          z,
          Re
        ), Le === null ? ve = gt : Le.sibling = gt, Le = gt);
      return e && _e.forEach(function(Eo) {
        return n(U, Eo);
      }), Pe && Mi(U, Re), ve;
    }
    function xe(U, z, H, Y) {
      if (H == null) throw Error(l(151));
      for (var ve = null, Le = null, _e = z, Re = z = 0, gt = null, He = H.next(); _e !== null && !He.done; Re++, He = H.next()) {
        _e.index > Re ? (gt = _e, _e = null) : gt = _e.sibling;
        var Eo = I(U, _e, He.value, Y);
        if (Eo === null) {
          _e === null && (_e = gt);
          break;
        }
        e && _e && Eo.alternate === null && n(U, _e), z = d(Eo, z, Re), Le === null ? ve = Eo : Le.sibling = Eo, Le = Eo, _e = gt;
      }
      if (He.done)
        return o(U, _e), Pe && Mi(U, Re), ve;
      if (_e === null) {
        for (; !He.done; Re++, He = H.next())
          He = X(U, He.value, Y), He !== null && (z = d(He, z, Re), Le === null ? ve = He : Le.sibling = He, Le = He);
        return Pe && Mi(U, Re), ve;
      }
      for (_e = a(_e); !He.done; Re++, He = H.next())
        He = V(_e, U, Re, He.value, Y), He !== null && (e && (gt = He.alternate, gt !== null && _e.delete(
          gt.key === null ? Re : gt.key
        )), z = d(He, z, Re), Le === null ? ve = He : Le.sibling = He, Le = He);
      return e && _e.forEach(function(YE) {
        return n(U, YE);
      }), Pe && Mi(U, Re), ve;
    }
    function je(U, z, H, Y) {
      if (typeof H == "object" && H !== null && H.type === re && H.key === null && H.props.ref === void 0 && (H = H.props.children), typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case W:
            e: {
              for (var ve = H.key; z !== null; ) {
                if (z.key === ve) {
                  if (ve = H.type, ve === re) {
                    if (z.tag === 7) {
                      o(
                        U,
                        z.sibling
                      ), Y = c(
                        z,
                        H.props.children
                      ), lo(Y, H), Y.return = U, U = Y;
                      break e;
                    }
                  } else if (z.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === ae && Jo(ve) === z.type) {
                    o(
                      U,
                      z.sibling
                    ), Y = c(z, H.props), lo(Y, H), Y.return = U, U = Y;
                    break e;
                  }
                  o(U, z);
                  break;
                } else n(U, z);
                z = z.sibling;
              }
              H.type === re ? (Y = qo(
                H.props.children,
                U.mode,
                Y,
                H.key
              ), lo(Y, H), Y.return = U, U = Y) : (Y = fs(
                H.type,
                H.key,
                H.props,
                null,
                U.mode,
                Y
              ), lo(Y, H), Y.return = U, U = Y);
            }
            return x(U);
          case Q:
            e: {
              for (ve = H.key; z !== null; ) {
                if (z.key === ve)
                  if (z.tag === 4 && z.stateNode.containerInfo === H.containerInfo && z.stateNode.implementation === H.implementation) {
                    o(
                      U,
                      z.sibling
                    ), Y = c(z, H.children || []), Y.return = U, U = Y;
                    break e;
                  } else {
                    o(U, z);
                    break;
                  }
                else n(U, z);
                z = z.sibling;
              }
              Y = od(H, U.mode, Y), Y.return = U, U = Y;
            }
            return x(U);
          case ae:
            return H = Jo(H), je(
              U,
              z,
              H,
              Y
            );
        }
        if (le(H))
          return de(
            U,
            z,
            H,
            Y
          );
        if (ie(H)) {
          if (ve = ie(H), typeof ve != "function") throw Error(l(150));
          return H = ve.call(H), xe(
            U,
            z,
            H,
            Y
          );
        }
        if (typeof H.then == "function")
          return je(
            U,
            z,
            Cs(H),
            Y
          );
        if (H.$$typeof === he)
          return je(
            U,
            z,
            ys(U, H),
            Y
          );
        _s(U, H);
      }
      return typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint" ? (H = "" + H, z !== null && z.tag === 6 ? (o(U, z.sibling), Y = c(z, H), Y.return = U, U = Y) : (o(U, z), Y = id(H, U.mode, Y), Y.return = U, U = Y), x(U)) : o(U, z);
    }
    return function(U, z, H, Y) {
      try {
        ql = 0;
        var ve = je(
          U,
          z,
          H,
          Y
        );
        return kr = null, ve;
      } catch (_e) {
        if (_e === Ur || _e === bs) throw _e;
        var Le = Kt(29, _e, null, U.mode);
        return Le.lanes = Y, Le.return = U, Le;
      } finally {
      }
    };
  }
  var tr = Wh(!0), Jh = Wh(!1), ao = !1;
  function md(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function gd(e, n) {
    e = e.updateQueue, n.updateQueue === e && (n.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function so(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function co(e, n, o) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Be & 2) !== 0) {
      var c = a.pending;
      return c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n, n = ds(e), $h(e, null, o), n;
    }
    return us(e, a, n, o), ds(e);
  }
  function Kl(e, n, o) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (o & 4194048) !== 0)) {
      var a = n.lanes;
      a &= e.pendingLanes, o |= a, n.lanes = o, Lg(e, o);
    }
  }
  function hd(e, n) {
    var o = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, o === a)) {
      var c = null, d = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var x = {
            lane: o.lane,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null
          };
          d === null ? c = d = x : d = d.next = x, o = o.next;
        } while (o !== null);
        d === null ? c = d = n : d = d.next = n;
      } else c = d = n;
      o = {
        baseState: a.baseState,
        firstBaseUpdate: c,
        lastBaseUpdate: d,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = o;
      return;
    }
    e = o.lastBaseUpdate, e === null ? o.firstBaseUpdate = n : e.next = n, o.lastBaseUpdate = n;
  }
  var vd = !1;
  function Yl() {
    if (vd) {
      var e = Ir;
      if (e !== null) throw e;
    }
  }
  function Xl(e, n, o, a) {
    vd = !1;
    var c = e.updateQueue;
    ao = !1;
    var d = c.firstBaseUpdate, x = c.lastBaseUpdate, T = c.shared.pending;
    if (T !== null) {
      c.shared.pending = null;
      var M = T, k = M.next;
      M.next = null, x === null ? d = k : x.next = k, x = M;
      var B = e.alternate;
      B !== null && (B = B.updateQueue, T = B.lastBaseUpdate, T !== x && (T === null ? B.firstBaseUpdate = k : T.next = k, B.lastBaseUpdate = M));
    }
    if (d !== null) {
      var X = c.baseState;
      x = 0, B = k = M = null, T = d;
      do {
        var I = T.lane & -536870913, V = I !== T.lane;
        if (V ? (ke & I) === I : (a & I) === I) {
          I !== 0 && I === Qo && (vd = !0), B !== null && (B = B.next = {
            lane: 0,
            tag: T.tag,
            payload: T.payload,
            callback: null,
            next: null
          });
          e: {
            var de = e, xe = T;
            I = n;
            var je = o;
            switch (xe.tag) {
              case 1:
                if (de = xe.payload, typeof de == "function") {
                  X = de.call(je, X, I);
                  break e;
                }
                X = de;
                break e;
              case 3:
                de.flags = de.flags & -65537 | 128;
              case 0:
                if (de = xe.payload, I = typeof de == "function" ? de.call(je, X, I) : de, I == null) break e;
                X = $({}, X, I);
                break e;
              case 2:
                ao = !0;
            }
          }
          I = T.callback, I !== null && (e.flags |= 64, V && (e.flags |= 8192), V = c.callbacks, V === null ? c.callbacks = [I] : V.push(I));
        } else
          V = {
            lane: I,
            tag: T.tag,
            payload: T.payload,
            callback: T.callback,
            next: null
          }, B === null ? (k = B = V, M = X) : B = B.next = V, x |= I;
        if (T = T.next, T === null) {
          if (T = c.shared.pending, T === null)
            break;
          V = T, T = V.next, V.next = null, c.lastBaseUpdate = V, c.shared.pending = null;
        }
      } while (!0);
      B === null && (M = X), c.baseState = M, c.firstBaseUpdate = k, c.lastBaseUpdate = B, d === null && (c.shared.lanes = 0), vo |= x, e.lanes = x, e.memoizedState = X;
    }
  }
  function ev(e, n) {
    if (typeof e != "function")
      throw Error(l(191, e));
    e.call(n);
  }
  function tv(e, n) {
    var o = e.callbacks;
    if (o !== null)
      for (e.callbacks = null, e = 0; e < o.length; e++)
        ev(o[e], n);
  }
  var uo = me(null), ws = me(0);
  function nv(e, n) {
    e = zi, Ee(ws, e), Ee(uo, n), zi = e | n.baseLanes;
  }
  function yd() {
    Ee(ws, zi), Ee(uo, uo.current);
  }
  function xd() {
    zi = ws.current, we(uo), we(ws);
  }
  var Ot = me(null), Ut = null;
  function fo(e) {
    var n = e.alternate;
    Ee(Dt, Dt.current & 1), Ee(Ot, e), Ut === null && (n === null || uo.current !== null || n.memoizedState !== null) && (Ut = e);
  }
  function bd(e) {
    Ee(Dt, Dt.current), Ee(Ot, e), Ut === null && (Ut = e);
  }
  function iv(e) {
    e.tag === 22 ? (Ee(Dt, Dt.current), Ee(Ot, e), Ut === null && (Ut = e)) : po();
  }
  function po() {
    Ee(Dt, Dt.current), Ee(Ot, Ot.current);
  }
  function an(e) {
    we(Ot), Ut === e && (Ut = null), we(Dt);
  }
  var Dt = me(0);
  function Zl(e, n) {
    Ee(Ot, Ot.current), Ee(Dt, n);
  }
  function Sd(e) {
    we(Dt), we(Ot), Ut === e && (Ut = null);
  }
  function Rs(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var o = n.memoizedState;
        if (o !== null && (o = o.dehydrated, o === null || Gf(o) || Ff(o)))
          return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== "independent") {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === e) return null;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
    return null;
  }
  var Ai = 0, Ne = null, Xe = null, pt = null, Es = !1, Lr = !1, nr = !1, Ts = 0, Ql = 0, Hr = null, g1 = 0;
  function rt() {
    throw Error(l(321));
  }
  function Cd(e, n) {
    if (n === null) return !1;
    for (var o = 0; o < n.length && o < e.length; o++)
      if (!ln(e[o], n[o])) return !1;
    return !0;
  }
  function _d(e, n, o, a, c, d) {
    return Ai = d, Ne = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, se.H = e === null || e.memoizedState === null ? Lv : Hv, nr = !1, d = o(a, c), nr = !1, Lr && (d = rv(
      n,
      o,
      a,
      c
    )), ov(e), d;
  }
  function ov(e) {
    se.H = Ps;
    var n = Xe !== null && Xe.next !== null;
    if (Ai = 0, pt = Xe = Ne = null, Es = !1, Ql = 0, Hr = null, n) throw Error(l(300));
    e === null || mt || (e = e.dependencies, e !== null && vs(e) && (mt = !0));
  }
  function rv(e, n, o, a) {
    Ne = e;
    var c = 0;
    do {
      if (Lr && (Hr = null), Ql = 0, Lr = !1, 25 <= c) throw Error(l(301));
      if (c += 1, pt = Xe = null, e.updateQueue != null) {
        var d = e.updateQueue;
        d.lastEffect = null, d.events = null, d.stores = null, d.memoCache != null && (d.memoCache.index = 0);
      }
      se.H = _1, d = n(o, a);
    } while (Lr);
    return d;
  }
  function h1() {
    var e = se.H, n = e.useState()[0];
    return n = typeof n.then == "function" ? Wl(n) : n, e = e.useState()[0], (Xe !== null ? Xe.memoizedState : null) !== e && (Ne.flags |= 1024), n;
  }
  function wd() {
    var e = Ts !== 0;
    return Ts = 0, e;
  }
  function Rd(e, n, o) {
    n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~o;
  }
  function Ed(e) {
    if (Es) {
      for (e = e.memoizedState; e !== null; ) {
        var n = e.queue;
        n !== null && (n.pending = null), e = e.next;
      }
      Es = !1;
    }
    Ai = 0, pt = Xe = Ne = null, Lr = !1, Ql = Ts = 0, Hr = null;
  }
  function Bt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return pt === null ? Ne.memoizedState = pt = e : pt = pt.next = e, pt;
  }
  function ct() {
    if (Xe === null) {
      var e = Ne.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Xe.next;
    var n = pt === null ? Ne.memoizedState : pt.next;
    if (n !== null)
      pt = n, Xe = e;
    else {
      if (e === null)
        throw Ne.alternate === null ? Error(l(467)) : Error(l(310));
      Xe = e, e = {
        memoizedState: Xe.memoizedState,
        baseState: Xe.baseState,
        baseQueue: Xe.baseQueue,
        queue: Xe.queue,
        next: null
      }, pt === null ? Ne.memoizedState = pt = e : pt = pt.next = e;
    }
    return pt;
  }
  function Ms() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Wl(e) {
    var n = Ql;
    return Ql += 1, Hr === null && (Hr = []), e = Xh(Hr, e, n), n = Ne, (pt === null ? n.memoizedState : pt.next) === null && (n = n.alternate, se.H = n === null || n.memoizedState === null ? Lv : Hv), e;
  }
  function Os(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Wl(e);
      if (e.$$typeof === q) return;
      if (e.$$typeof === he) return Mt(e);
    }
    throw Error(l(438, String(e)));
  }
  function Td(e) {
    var n = null, o = Ne.updateQueue;
    if (o !== null && (n = o.memoCache), n == null) {
      var a = Ne.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (n = {
        data: a.data.map(function(c) {
          return c.slice();
        }),
        index: 0
      })));
    }
    if (n == null && (n = { data: [], index: 0 }), o === null && (o = Ms(), Ne.updateQueue = o), o.memoCache = n, o = n.data[n.index], o === void 0)
      for (o = n.data[n.index] = Array(e), a = 0; a < e; a++)
        o[a] = Ce;
    return n.index++, o;
  }
  function Ni(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function Ds(e) {
    var n = ct();
    return Md(n, Xe, e);
  }
  function Md(e, n, o) {
    var a = e.queue;
    if (a === null) throw Error(l(311));
    a.lastRenderedReducer = o;
    var c = e.baseQueue, d = a.pending;
    if (d !== null) {
      if (c !== null) {
        var x = c.next;
        c.next = d.next, d.next = x;
      }
      n.baseQueue = c = d, a.pending = null;
    }
    if (d = e.baseState, c === null) e.memoizedState = d;
    else {
      n = c.next;
      var T = x = null, M = null, k = n, B = !1;
      do {
        var X = k.lane & -536870913;
        if (X !== k.lane ? (ke & X) === X : (Ai & X) === X) {
          var I = k.revertLane;
          if (I === 0)
            M !== null && (M = M.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: k.action,
              hasEagerState: k.hasEagerState,
              eagerState: k.eagerState,
              next: null
            }), X === Qo && (B = !0);
          else if ((Ai & I) === I) {
            k = k.next, I === Qo && (B = !0);
            continue;
          } else
            X = {
              lane: 0,
              revertLane: k.revertLane,
              gesture: null,
              action: k.action,
              hasEagerState: k.hasEagerState,
              eagerState: k.eagerState,
              next: null
            }, M === null ? (T = M = X, x = d) : M = M.next = X, Ne.lanes |= I, vo |= I;
          X = k.action, nr && o(d, X), d = k.hasEagerState ? k.eagerState : o(d, X);
        } else
          I = {
            lane: X,
            revertLane: k.revertLane,
            gesture: k.gesture,
            action: k.action,
            hasEagerState: k.hasEagerState,
            eagerState: k.eagerState,
            next: null
          }, M === null ? (T = M = I, x = d) : M = M.next = I, Ne.lanes |= X, vo |= X;
        k = k.next;
      } while (k !== null && k !== n);
      if (M === null ? x = d : M.next = T, !ln(d, e.memoizedState) && (mt = !0, B && (o = Ir, o !== null)))
        throw o;
      e.memoizedState = d, e.baseState = x, e.baseQueue = M, a.lastRenderedState = d;
    }
    return c === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Od(e) {
    var n = ct(), o = n.queue;
    if (o === null) throw Error(l(311));
    o.lastRenderedReducer = e;
    var a = o.dispatch, c = o.pending, d = n.memoizedState;
    if (c !== null) {
      o.pending = null;
      var x = c = c.next;
      do
        d = e(d, x.action), x = x.next;
      while (x !== c);
      ln(d, n.memoizedState) || (mt = !0), n.memoizedState = d, n.baseQueue === null && (n.baseState = d), o.lastRenderedState = d;
    }
    return [d, a];
  }
  function lv(e, n, o) {
    var a = Ne, c = ct(), d = Pe;
    if (d) {
      if (o === void 0) throw Error(l(407));
      o = o();
    } else o = n();
    var x = !ln(
      (Xe || c).memoizedState,
      o
    );
    if (x && (c.memoizedState = o, mt = !0), c = c.queue, Nd(cv.bind(null, a, c, e), [
      e
    ]), e = c.getSnapshot !== n || x || pt !== null && (pt.memoizedState.tag & 1) !== 0, Vr(
      e ? 9 : 8,
      { destroy: void 0 },
      sv.bind(null, a, c, o, n),
      null
    ), e) {
      if (a.flags |= 2048, Ze === null) throw Error(l(349));
      d || (Ai & 127) !== 0 || av(a, n, o);
    }
    return o;
  }
  function av(e, n, o) {
    e.flags |= 16384, e = { getSnapshot: n, value: o }, n = Ne.updateQueue, n === null ? (n = Ms(), Ne.updateQueue = n, n.stores = [e]) : (o = n.stores, o === null ? n.stores = [e] : o.push(e));
  }
  function sv(e, n, o, a) {
    n.value = o, n.getSnapshot = a, uv(n) && dv(e);
  }
  function cv(e, n, o) {
    return o(function() {
      uv(n) && dv(e);
    });
  }
  function uv(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var o = n();
      return !ln(e, o);
    } catch {
      return !0;
    }
  }
  function dv(e) {
    var n = Fo(e, 2);
    n !== null && Qt(n, e, 2);
  }
  function Dd(e) {
    var n = Bt();
    if (typeof e == "function") {
      var o = e;
      if (e = o(), nr) {
        Ji(!0);
        try {
          o();
        } finally {
          Ji(!1);
        }
      }
    }
    return n.memoizedState = n.baseState = e, n.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ni,
      lastRenderedState: e
    }, n;
  }
  function fv(e, n, o, a) {
    return e.baseState = o, Md(
      e,
      Xe,
      typeof a == "function" ? a : Ni
    );
  }
  function v1(e, n, o, a, c) {
    if (js(e)) throw Error(l(485));
    if (e = n.action, e !== null) {
      var d = {
        payload: c,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(x) {
          d.listeners.push(x);
        }
      };
      se.T !== null ? o(!0) : d.isTransition = !1, a(d), o = n.pending, o === null ? (d.next = n.pending = d, pv(n, d)) : (d.next = o.next, n.pending = o.next = d);
    }
  }
  function pv(e, n) {
    var o = n.action, a = n.payload, c = e.state;
    if (n.isTransition) {
      var d = se.T, x = {};
      x.types = d !== null ? d.types : null, se.T = x;
      try {
        var T = o(c, a), M = se.S;
        M !== null && M(x, T), mv(e, n, T);
      } catch (k) {
        Ad(e, n, k);
      } finally {
        d !== null && x.types !== null && (d.types = x.types), se.T = d;
      }
    } else
      try {
        d = o(c, a), mv(e, n, d);
      } catch (k) {
        Ad(e, n, k);
      }
  }
  function mv(e, n, o) {
    o !== null && typeof o == "object" && typeof o.then == "function" ? o.then(
      function(a) {
        gv(e, n, a);
      },
      function(a) {
        return Ad(e, n, a);
      }
    ) : gv(e, n, o);
  }
  function gv(e, n, o) {
    n.status = "fulfilled", n.value = o, hv(n), e.state = o, n = e.pending, n !== null && (o = n.next, o === n ? e.pending = null : (o = o.next, n.next = o, pv(e, o)));
  }
  function Ad(e, n, o) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        n.status = "rejected", n.reason = o, hv(n), n = n.next;
      while (n !== a);
    }
    e.action = null;
  }
  function hv(e) {
    e = e.listeners;
    for (var n = 0; n < e.length; n++) (0, e[n])();
  }
  function vv(e, n) {
    return n;
  }
  function yv(e, n) {
    if (Pe) {
      var o = Ze.formState;
      if (o !== null) {
        e: {
          var a = Ne;
          if (Pe) {
            if (Qe) {
              t: {
                for (var c = Qe, d = Cn; c.nodeType !== 8; ) {
                  if (!d) {
                    c = null;
                    break t;
                  }
                  if (c = wn(
                    c.nextSibling
                  ), c === null) {
                    c = null;
                    break t;
                  }
                }
                d = c.data, c = d === "F!" || d === "F" ? c : null;
              }
              if (c) {
                Qe = wn(
                  c.nextSibling
                ), a = c.data === "F!";
                break e;
              }
            }
            oo(a);
          }
          a = !1;
        }
        a && (n = o[0]);
      }
    }
    return o = Bt(), o.memoizedState = o.baseState = n, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vv,
      lastRenderedState: n
    }, o.queue = a, o = Iv.bind(
      null,
      Ne,
      a
    ), a.dispatch = o, a = Dd(!1), d = Id.bind(
      null,
      Ne,
      !1,
      a.queue
    ), a = Bt(), c = {
      state: n,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = c, o = v1.bind(
      null,
      Ne,
      c,
      d,
      o
    ), c.dispatch = o, a.memoizedState = e, [n, o, !1];
  }
  function xv(e) {
    var n = ct();
    return bv(n, Xe, e);
  }
  function bv(e, n, o) {
    if (n = Md(
      e,
      n,
      vv
    )[0], e = Ds(Ni)[0], typeof n == "object" && n !== null && typeof n.then == "function")
      try {
        var a = Wl(n);
      } catch (x) {
        throw x === Ur ? bs : x;
      }
    else a = n;
    n = ct();
    var c = n.queue, d = c.dispatch;
    return o !== n.memoizedState && (Ne.flags |= 2048, Vr(
      9,
      { destroy: void 0 },
      y1.bind(null, c, o),
      null
    )), [a, d, e];
  }
  function y1(e, n) {
    e.action = n;
  }
  function Sv(e) {
    var n = ct(), o = Xe;
    if (o !== null)
      return bv(n, o, e);
    ct(), n = n.memoizedState, o = ct();
    var a = o.queue.dispatch;
    return o.memoizedState = e, [n, a, !1];
  }
  function Vr(e, n, o, a) {
    return e = { tag: e, create: o, deps: a, inst: n, next: null }, n = Ne.updateQueue, n === null && (n = Ms(), Ne.updateQueue = n), o = n.lastEffect, o === null ? n.lastEffect = e.next = e : (a = o.next, o.next = e, e.next = a, n.lastEffect = e), e;
  }
  function Cv() {
    return ct().memoizedState;
  }
  function As(e, n, o, a) {
    var c = Bt();
    Ne.flags |= e, c.memoizedState = Vr(
      1 | n,
      { destroy: void 0 },
      o,
      a === void 0 ? null : a
    );
  }
  function Ns(e, n, o, a) {
    var c = ct();
    a = a === void 0 ? null : a;
    var d = c.memoizedState.inst;
    Xe !== null && a !== null && Cd(a, Xe.memoizedState.deps) ? c.memoizedState = Vr(n, d, o, a) : (Ne.flags |= e, c.memoizedState = Vr(
      1 | n,
      d,
      o,
      a
    ));
  }
  function _v(e, n) {
    As(8390656, 8, e, n);
  }
  function Nd(e, n) {
    Ns(2048, 8, e, n);
  }
  function x1(e) {
    Ne.flags |= 4;
    var n = Ne.updateQueue;
    if (n === null)
      n = Ms(), Ne.updateQueue = n, n.events = [e];
    else {
      var o = n.events;
      o === null ? n.events = [e] : o.push(e);
    }
  }
  function wv(e) {
    var n = ct().memoizedState;
    return x1({ ref: n, nextImpl: e }), function() {
      if ((Be & 2) !== 0) throw Error(l(440));
      return n.impl.apply(void 0, arguments);
    };
  }
  function Rv(e, n) {
    return Ns(4, 2, e, n);
  }
  function Ev(e, n) {
    return Ns(4, 4, e, n);
  }
  function Tv(e, n) {
    if (typeof n == "function") {
      e = e();
      var o = n(e);
      return function() {
        typeof o == "function" ? o() : n(null);
      };
    }
    if (n != null)
      return e = e(), n.current = e, function() {
        n.current = null;
      };
  }
  function Mv(e, n, o) {
    o = o != null ? o.concat([e]) : null, Ns(4, 4, Tv.bind(null, n, e), o);
  }
  function jd() {
  }
  function Ov(e, n) {
    var o = ct();
    n = n === void 0 ? null : n;
    var a = o.memoizedState;
    return n !== null && Cd(n, a[1]) ? a[0] : (o.memoizedState = [e, n], e);
  }
  function Dv(e, n) {
    var o = ct();
    n = n === void 0 ? null : n;
    var a = o.memoizedState;
    if (n !== null && Cd(n, a[1]))
      return a[0];
    if (a = e(), nr) {
      Ji(!0);
      try {
        e();
      } finally {
        Ji(!1);
      }
    }
    return o.memoizedState = [a, n], a;
  }
  function Pd(e, n, o) {
    return o === void 0 || (Ai & 1073741824) !== 0 && (ke & 261930) === 0 ? e.memoizedState = n : (e.memoizedState = o, e = Ly(), Ne.lanes |= e, vo |= e, o);
  }
  function Av(e, n, o, a) {
    return ln(o, n) ? o : uo.current !== null ? (e = Pd(e, o, a), ln(e, n) || (mt = !0), e) : (Ai & 106) === 0 || (Ai & 1073741824) !== 0 && (ke & 261930) === 0 ? (mt = !0, e.memoizedState = o) : (e = Ly(), Ne.lanes |= e, vo |= e, n);
  }
  function Nv(e, n, o, a, c) {
    var d = pe.p;
    pe.p = d !== 0 && 8 > d ? d : 8;
    var x = se.T, T = {};
    T.types = x !== null ? x.types : null, se.T = T, Id(e, !1, n, o);
    try {
      var M = c(), k = se.S;
      if (k !== null && k(T, M), M !== null && typeof M == "object" && typeof M.then == "function") {
        var B = m1(
          M,
          a
        );
        Jl(
          e,
          n,
          B,
          dn(e)
        );
      } else
        Jl(
          e,
          n,
          a,
          dn(e)
        );
    } catch (X) {
      Jl(
        e,
        n,
        { then: function() {
        }, status: "rejected", reason: X },
        dn()
      );
    } finally {
      pe.p = d, x !== null && T.types !== null && (x.types = T.types), se.T = x;
    }
  }
  function b1() {
  }
  function zd(e, n, o, a) {
    if (e.tag !== 5) throw Error(l(476));
    var c = jv(e).queue;
    Nv(
      e,
      c,
      n,
      L,
      o === null ? b1 : function() {
        return Pv(e), o(a);
      }
    );
  }
  function jv(e) {
    var n = e.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: L,
      baseState: L,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ni,
        lastRenderedState: L
      },
      next: null
    };
    var o = {};
    return n.next = {
      memoizedState: o,
      baseState: o,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ni,
        lastRenderedState: o
      },
      next: null
    }, e.memoizedState = n, e = e.alternate, e !== null && (e.memoizedState = n), n;
  }
  function Pv(e) {
    var n = jv(e);
    n.next === null && (n = e.alternate.memoizedState), Jl(
      e,
      n.next.queue,
      {},
      dn()
    );
  }
  function $d() {
    return Mt(al);
  }
  function zv() {
    return ct().memoizedState;
  }
  function $v() {
    return ct().memoizedState;
  }
  function S1(e) {
    for (var n = e.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var o = dn();
          e = so(o);
          var a = co(n, e, o);
          a !== null && (Qt(a, n, o), Kl(a, n, o)), n = { cache: ud() }, e.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function C1(e, n, o) {
    var a = dn();
    o = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, js(e) ? Uv(n, o) : (o = td(e, n, o, a), o !== null && (Qt(o, e, a), kv(o, n, a)));
  }
  function Iv(e, n, o) {
    var a = dn();
    Jl(e, n, o, a);
  }
  function Jl(e, n, o, a) {
    var c = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (js(e)) Uv(n, c);
    else {
      var d = e.alternate;
      if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = n.lastRenderedReducer, d !== null))
        try {
          var x = n.lastRenderedState, T = d(x, o);
          if (c.hasEagerState = !0, c.eagerState = T, ln(T, x))
            return us(e, n, c, 0), Ze === null && cs(), !1;
        } catch {
        } finally {
        }
      if (o = td(e, n, c, a), o !== null)
        return Qt(o, e, a), kv(o, n, a), !0;
    }
    return !1;
  }
  function Id(e, n, o, a) {
    if (a = {
      lane: 2,
      revertLane: Mf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, js(e)) {
      if (n) throw Error(l(479));
    } else
      n = td(
        e,
        o,
        a,
        2
      ), n !== null && Qt(n, e, 2);
  }
  function js(e) {
    var n = e.alternate;
    return e === Ne || n !== null && n === Ne;
  }
  function Uv(e, n) {
    Lr = Es = !0;
    var o = e.pending;
    o === null ? n.next = n : (n.next = o.next, o.next = n), e.pending = n;
  }
  function kv(e, n, o) {
    if ((o & 4194048) !== 0) {
      var a = n.lanes;
      a &= e.pendingLanes, o |= a, n.lanes = o, Lg(e, o);
    }
  }
  var Ps = {
    readContext: Mt,
    use: Os,
    useCallback: rt,
    useContext: rt,
    useEffect: rt,
    useImperativeHandle: rt,
    useLayoutEffect: rt,
    useInsertionEffect: rt,
    useMemo: rt,
    useReducer: rt,
    useRef: rt,
    useState: rt,
    useDebugValue: rt,
    useDeferredValue: rt,
    useTransition: rt,
    useSyncExternalStore: rt,
    useId: rt,
    useHostTransitionStatus: rt,
    useFormState: rt,
    useActionState: rt,
    useOptimistic: rt,
    useMemoCache: rt,
    useCacheRefresh: rt,
    useEffectEvent: rt
  }, Lv = {
    readContext: Mt,
    use: Os,
    useCallback: function(e, n) {
      return Bt().memoizedState = [
        e,
        n === void 0 ? null : n
      ], e;
    },
    useContext: Mt,
    useEffect: _v,
    useImperativeHandle: function(e, n, o) {
      o = o != null ? o.concat([e]) : null, As(
        4194308,
        4,
        Tv.bind(null, n, e),
        o
      );
    },
    useLayoutEffect: function(e, n) {
      return As(4194308, 4, e, n);
    },
    useInsertionEffect: function(e, n) {
      As(4, 2, e, n);
    },
    useMemo: function(e, n) {
      var o = Bt();
      n = n === void 0 ? null : n;
      var a = e();
      if (nr) {
        Ji(!0);
        try {
          e();
        } finally {
          Ji(!1);
        }
      }
      return o.memoizedState = [a, n], a;
    },
    useReducer: function(e, n, o) {
      var a = Bt();
      if (o !== void 0) {
        var c = o(n);
        if (nr) {
          Ji(!0);
          try {
            o(n);
          } finally {
            Ji(!1);
          }
        }
      } else c = n;
      return a.memoizedState = a.baseState = c, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: c
      }, a.queue = e, e = e.dispatch = C1.bind(
        null,
        Ne,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var n = Bt();
      return e = { current: e }, n.memoizedState = e;
    },
    useState: function(e) {
      e = Dd(e);
      var n = e.queue, o = Iv.bind(null, Ne, n);
      return n.dispatch = o, [e.memoizedState, o];
    },
    useDebugValue: jd,
    useDeferredValue: function(e, n) {
      var o = Bt();
      return Pd(o, e, n);
    },
    useTransition: function() {
      var e = Dd(!1);
      return e = Nv.bind(
        null,
        Ne,
        e.queue,
        !0,
        !1
      ), Bt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, n, o) {
      var a = Ne, c = Bt();
      if (Pe) {
        if (o === void 0)
          throw Error(l(407));
        o = o();
      } else {
        if (o = n(), Ze === null)
          throw Error(l(349));
        (ke & 127) !== 0 || av(a, n, o);
      }
      c.memoizedState = o;
      var d = { value: o, getSnapshot: n };
      return c.queue = d, _v(cv.bind(null, a, d, e), [
        e
      ]), a.flags |= 2048, Vr(
        9,
        { destroy: void 0 },
        sv.bind(
          null,
          a,
          d,
          o,
          n
        ),
        null
      ), o;
    },
    useId: function() {
      var e = Bt(), n = Ze.identifierPrefix;
      if (Pe) {
        var o = Yn, a = Kn;
        o = (a & ~(1 << 32 - on(a) - 1)).toString(32) + o, n = "_" + n + "R_" + o, o = Ts++, 0 < o && (n += "H" + o.toString(32)), n += "_";
      } else
        o = g1++, n = "_" + n + "r_" + o.toString(32) + "_";
      return e.memoizedState = n;
    },
    useHostTransitionStatus: $d,
    useFormState: yv,
    useActionState: yv,
    useOptimistic: function(e) {
      var n = Bt();
      n.memoizedState = n.baseState = e;
      var o = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return n.queue = o, n = Id.bind(
        null,
        Ne,
        !0,
        o
      ), o.dispatch = n, [e, n];
    },
    useMemoCache: Td,
    useCacheRefresh: function() {
      return Bt().memoizedState = S1.bind(
        null,
        Ne
      );
    },
    useEffectEvent: function(e) {
      var n = Bt(), o = { impl: e };
      return n.memoizedState = o, function() {
        if ((Be & 2) !== 0)
          throw Error(l(440));
        return o.impl.apply(void 0, arguments);
      };
    }
  }, Hv = {
    readContext: Mt,
    use: Os,
    useCallback: Ov,
    useContext: Mt,
    useEffect: Nd,
    useImperativeHandle: Mv,
    useInsertionEffect: Rv,
    useLayoutEffect: Ev,
    useMemo: Dv,
    useReducer: Ds,
    useRef: Cv,
    useState: function() {
      return Ds(Ni);
    },
    useDebugValue: jd,
    useDeferredValue: function(e, n) {
      var o = ct();
      return Av(
        o,
        Xe.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = Ds(Ni)[0], n = ct().memoizedState;
      return [
        typeof e == "boolean" ? e : Wl(e),
        n
      ];
    },
    useSyncExternalStore: lv,
    useId: zv,
    useHostTransitionStatus: $d,
    useFormState: xv,
    useActionState: xv,
    useOptimistic: function(e, n) {
      var o = ct();
      return fv(o, Xe, e, n);
    },
    useMemoCache: Td,
    useCacheRefresh: $v,
    useEffectEvent: wv
  }, _1 = {
    readContext: Mt,
    use: Os,
    useCallback: Ov,
    useContext: Mt,
    useEffect: Nd,
    useImperativeHandle: Mv,
    useInsertionEffect: Rv,
    useLayoutEffect: Ev,
    useMemo: Dv,
    useReducer: Od,
    useRef: Cv,
    useState: function() {
      return Od(Ni);
    },
    useDebugValue: jd,
    useDeferredValue: function(e, n) {
      var o = ct();
      return Xe === null ? Pd(o, e, n) : Av(
        o,
        Xe.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = Od(Ni)[0], n = ct().memoizedState;
      return [
        typeof e == "boolean" ? e : Wl(e),
        n
      ];
    },
    useSyncExternalStore: lv,
    useId: zv,
    useHostTransitionStatus: $d,
    useFormState: Sv,
    useActionState: Sv,
    useOptimistic: function(e, n) {
      var o = ct();
      return Xe !== null ? fv(o, Xe, e, n) : (o.baseState = e, [e, o.queue.dispatch]);
    },
    useMemoCache: Td,
    useCacheRefresh: $v,
    useEffectEvent: wv
  };
  function Ud(e, n, o, a) {
    n = e.memoizedState, o = o(a, n), o = o == null ? n : $({}, n, o), e.memoizedState = o, e.lanes === 0 && (e.updateQueue.baseState = o);
  }
  var kd = {
    enqueueSetState: function(e, n, o) {
      e = e._reactInternals;
      var a = dn(), c = so(a);
      c.payload = n, o != null && (c.callback = o), n = co(e, c, a), n !== null && (Qt(n, e, a), Kl(n, e, a));
    },
    enqueueReplaceState: function(e, n, o) {
      e = e._reactInternals;
      var a = dn(), c = so(a);
      c.tag = 1, c.payload = n, o != null && (c.callback = o), n = co(e, c, a), n !== null && (Qt(n, e, a), Kl(n, e, a));
    },
    enqueueForceUpdate: function(e, n) {
      e = e._reactInternals;
      var o = dn(), a = so(o);
      a.tag = 2, n != null && (a.callback = n), n = co(e, a, o), n !== null && (Qt(n, e, o), Kl(n, e, o));
    }
  };
  function Vv(e, n, o, a, c, d, x) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, d, x) : n.prototype && n.prototype.isPureReactComponent ? !kl(o, a) || !kl(c, d) : !0;
  }
  function Bv(e, n, o, a) {
    e = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(o, a), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(o, a), n.state !== e && kd.enqueueReplaceState(n, n.state, null);
  }
  function ir(e, n) {
    var o = n;
    if ("ref" in n) {
      o = {};
      for (var a in n)
        a !== "ref" && (o[a] = n[a]);
    }
    if (e = e.defaultProps) {
      o === n && (o = $({}, o));
      for (var c in e)
        o[c] === void 0 && (o[c] = e[c]);
    }
    return o;
  }
  function Gv(e) {
    ss(e);
  }
  function Fv(e) {
    console.error(e);
  }
  function qv(e) {
    ss(e);
  }
  function zs(e, n) {
    try {
      var o = e.onUncaughtError;
      o(n.value, { componentStack: n.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Kv(e, n, o) {
    try {
      var a = e.onCaughtError;
      a(o.value, {
        componentStack: o.stack,
        errorBoundary: n.tag === 1 ? n.stateNode : null
      });
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  function Ld(e, n, o) {
    return o = so(o), o.tag = 3, o.payload = { element: null }, o.callback = function() {
      zs(e, n);
    }, o;
  }
  function Yv(e) {
    return e = so(e), e.tag = 3, e;
  }
  function Xv(e, n, o, a) {
    var c = o.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var d = a.value;
      e.payload = function() {
        return c(d);
      }, e.callback = function() {
        Kv(n, o, a);
      };
    }
    var x = o.stateNode;
    x !== null && typeof x.componentDidCatch == "function" && (e.callback = function() {
      Kv(n, o, a), typeof c != "function" && (yo === null ? yo = /* @__PURE__ */ new Set([this]) : yo.add(this));
      var T = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: T !== null ? T : ""
      });
    });
  }
  function w1(e, n, o, a, c) {
    if (o.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (n = o.alternate, n !== null && Xo(
        n,
        o,
        c,
        !0
      ), o = Ot.current, o !== null) {
        switch (o.tag) {
          case 31:
          case 13:
          case 19:
            return Ut === null ? nc() : o.alternate === null && lt === 0 && (lt = 3), o.flags &= -257, o.flags |= 65536, o.lanes = c, a === Ss ? o.flags |= 16384 : (n = o.updateQueue, n === null ? o.updateQueue = /* @__PURE__ */ new Set([a]) : n.add(a), Rf(e, a, c)), !1;
          case 22:
            return o.flags |= 65536, a === Ss ? o.flags |= 16384 : (n = o.updateQueue, n === null ? (n = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, o.updateQueue = n) : (o = n.retryQueue, o === null ? n.retryQueue = /* @__PURE__ */ new Set([a]) : o.add(a)), Rf(e, a, c)), !1;
        }
        throw Error(l(435, o.tag));
      }
      return Rf(e, a, c), nc(), !1;
    }
    if (Pe)
      return n = Ot.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = c, a !== ld && (e = Error(l(422), { cause: a }), Vl(xn(e, o)))) : (a !== ld && (n = Error(l(423), {
        cause: a
      }), Vl(
        xn(n, o)
      )), e = e.current.alternate, e.flags |= 65536, c &= -c, e.lanes |= c, a = xn(a, o), c = Ld(
        e.stateNode,
        a,
        c
      ), hd(e, c), lt !== 4 && (lt = 2)), !1;
    var d = Error(l(520), { cause: a });
    if (d = xn(d, o), aa === null ? aa = [d] : aa.push(d), lt !== 4 && (lt = 2), n === null) return !0;
    a = xn(a, o), o = n;
    do {
      switch (o.tag) {
        case 3:
          return o.flags |= 65536, e = c & -c, o.lanes |= e, e = Ld(o.stateNode, a, e), hd(o, e), !1;
        case 1:
          if (n = o.type, d = o.stateNode, (o.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (yo === null || !yo.has(d))))
            return o.flags |= 65536, c &= -c, o.lanes |= c, c = Yv(c), Xv(
              c,
              e,
              o,
              a
            ), hd(o, c), !1;
          break;
        case 22:
          if (o.memoizedState !== null)
            return o.flags |= 65536, !1;
      }
      o = o.return;
    } while (o !== null);
    return !1;
  }
  var Hd = Error(l(461)), mt = !1;
  function vt(e, n, o, a) {
    n.child = e === null ? Jh(n, null, o, a) : tr(
      n,
      e.child,
      o,
      a
    );
  }
  function Zv(e, n, o, a, c) {
    o = o.render;
    var d = n.ref;
    if ("ref" in a) {
      var x = {};
      for (var T in a)
        T !== "ref" && (x[T] = a[T]);
    } else x = a;
    return Zo(n), a = _d(
      e,
      n,
      o,
      x,
      d,
      c
    ), T = wd(), e !== null && !mt ? (Rd(e, n, c), ji(e, n, c)) : (Pe && T && ms(n), n.flags |= 1, vt(e, n, a, c), n.child);
  }
  function Qv(e, n, o, a, c) {
    if (e === null) {
      var d = o.type;
      return typeof d == "function" && !nd(d) && d.defaultProps === void 0 && o.compare === null ? (n.tag = 15, n.type = d, Wv(
        e,
        n,
        d,
        a,
        c
      )) : (e = fs(
        o.type,
        null,
        a,
        n,
        n.mode,
        c
      ), e.ref = n.ref, e.return = n, n.child = e);
    }
    if (d = e.child, !Xd(e, c)) {
      var x = d.memoizedProps;
      if (o = o.compare, o = o !== null ? o : kl, o(x, a) && e.ref === n.ref)
        return ji(e, n, c);
    }
    return n.flags |= 1, e = Ti(d, a), e.ref = n.ref, e.return = n, n.child = e;
  }
  function Wv(e, n, o, a, c) {
    if (e !== null) {
      var d = e.memoizedProps;
      if (kl(d, a) && e.ref === n.ref)
        if (mt = !1, n.pendingProps = a = d, Xd(e, c))
          (e.flags & 131072) !== 0 && (mt = !0);
        else
          return n.lanes = e.lanes, ji(e, n, c);
    }
    return Vd(
      e,
      n,
      o,
      a,
      c
    );
  }
  function Jv(e, n, o, a) {
    var c = a.children, d = e !== null ? e.memoizedState : null;
    if (e === null && n.stateNode === null && (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (d = d !== null ? d.baseLanes | o : o, e !== null) {
          for (a = n.child = e.child, c = 0; a !== null; )
            c = c | a.lanes | a.childLanes, a = a.sibling;
          a = c & ~d;
        } else a = 0, n.child = null;
        return ey(
          e,
          n,
          d,
          o,
          a
        );
      }
      if ((o & 536870912) !== 0)
        n.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && xs(
          n,
          d !== null ? d.cachePool : null
        ), d !== null ? nv(n, d) : yd(), iv(n);
      else
        return a = n.lanes = 536870912, ey(
          e,
          n,
          d !== null ? d.baseLanes | o : o,
          o,
          a
        );
    } else
      d !== null ? (xs(n, d.cachePool), nv(n, d), po(), n.memoizedState = null) : (e !== null && xs(n, null), yd(), po());
    return vt(e, n, c, o), n.child;
  }
  function ea(e, n) {
    return e !== null && e.tag === 22 || n.stateNode !== null || (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.sibling;
  }
  function ey(e, n, o, a, c) {
    var d = fd();
    return d = d === null ? null : { parent: ft._currentValue, pool: d }, n.memoizedState = {
      baseLanes: o,
      cachePool: d
    }, e !== null && xs(n, null), yd(), iv(n), e !== null && Xo(e, n, a, !0), n.childLanes = c, null;
  }
  function $s(e, n) {
    return n = Is(
      { mode: n.mode, children: n.children },
      e.mode
    ), n.ref = e.ref, e.child = n, n.return = e, n;
  }
  function ty(e, n, o) {
    return tr(n, e.child, null, o), e = $s(n, n.pendingProps), e.flags |= 2, an(n), n.memoizedState = null, e;
  }
  function R1(e, n, o) {
    var a = n.pendingProps, c = (n.flags & 128) !== 0;
    if (n.flags &= -129, e === null) {
      if (Pe) {
        if (a.mode === "hidden")
          return e = $s(n, a), n.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, ea(null, e);
        if (bd(n), (e = Qe) ? (e = Tx(
          e,
          Cn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: no !== null ? { id: Kn, overflow: Yn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, o = Uh(e), o.return = n, n.child = o, Ct = n, Qe = null)) : e = null, e === null) throw oo(n);
        return n.lanes = 536870912, null;
      }
      return $s(n, a);
    }
    var d = e.memoizedState;
    if (d !== null) {
      var x = d.dehydrated;
      if (bd(n), c)
        if (n.flags & 256)
          n.flags &= -257, n = ty(
            e,
            n,
            o
          );
        else if (n.memoizedState !== null)
          n.child = e.child, n.flags |= 128, n = null;
        else throw Error(l(558));
      else if (mt || Xo(e, n, o, !1), c = (o & e.childLanes) !== 0, mt || c) {
        if (uo.current === null) {
          if (a = Ze, a !== null && (x = Hg(a, o), x !== 0 && x !== d.retryLane))
            throw d.retryLane = x, Fo(e, x), Qt(a, e, x), Hd;
          nc();
        }
        n = ty(
          e,
          n,
          o
        );
      } else
        e = d.treeContext, Qe = wn(x.nextSibling), Ct = n, Pe = !0, io = null, Cn = !1, e !== null && Hh(n, e), n = $s(n, a), n.flags |= 134221824;
      return n;
    }
    return e = Ti(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = n.ref, n.child = e, e.return = n, e;
  }
  function Br(e, n) {
    var o = n.ref;
    if (o === null)
      e !== null && e.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof o != "function" && typeof o != "object")
        throw Error(l(284));
      (e === null || e.ref !== o) && (n.flags |= 4194816);
    }
  }
  function Vd(e, n, o, a, c) {
    return Zo(n), o = _d(
      e,
      n,
      o,
      a,
      void 0,
      c
    ), a = wd(), e !== null && !mt ? (Rd(e, n, c), ji(e, n, c)) : (Pe && a && ms(n), n.flags |= 1, vt(e, n, o, c), n.child);
  }
  function ny(e, n, o, a, c, d) {
    return Zo(n), n.updateQueue = null, o = rv(
      n,
      a,
      o,
      c
    ), ov(e), a = wd(), e !== null && !mt ? (Rd(e, n, d), ji(e, n, d)) : (Pe && a && ms(n), n.flags |= 1, vt(e, n, o, d), n.child);
  }
  function iy(e, n, o, a, c) {
    if (Zo(n), n.stateNode === null) {
      var d = jr, x = o.contextType;
      typeof x == "object" && x !== null && (d = Mt(x)), d = new o(a, d), n.memoizedState = d.state !== null && d.state !== void 0 ? d.state : null, d.updater = kd, n.stateNode = d, d._reactInternals = n, d = n.stateNode, d.props = a, d.state = n.memoizedState, d.refs = {}, md(n), x = o.contextType, d.context = typeof x == "object" && x !== null ? Mt(x) : jr, d.state = n.memoizedState, x = o.getDerivedStateFromProps, typeof x == "function" && (Ud(
        n,
        o,
        x,
        a
      ), d.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof d.getSnapshotBeforeUpdate == "function" || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (x = d.state, typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount(), x !== d.state && kd.enqueueReplaceState(d, d.state, null), Xl(n, a, d, c), Yl(), d.state = n.memoizedState), typeof d.componentDidMount == "function" && (n.flags |= 4194308), a = !0;
    } else if (e === null) {
      d = n.stateNode;
      var T = n.memoizedProps, M = ir(o, T);
      d.props = M;
      var k = d.context, B = o.contextType;
      x = jr, typeof B == "object" && B !== null && (x = Mt(B));
      var X = o.getDerivedStateFromProps;
      B = typeof X == "function" || typeof d.getSnapshotBeforeUpdate == "function", T = n.pendingProps !== T, B || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (T || k !== x) && Bv(
        n,
        d,
        a,
        x
      ), ao = !1;
      var I = n.memoizedState;
      d.state = I, Xl(n, a, d, c), Yl(), k = n.memoizedState, T || I !== k || ao ? (typeof X == "function" && (Ud(
        n,
        o,
        X,
        a
      ), k = n.memoizedState), (M = ao || Vv(
        n,
        o,
        M,
        a,
        I,
        k,
        x
      )) ? (B || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount()), typeof d.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof d.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = a, n.memoizedState = k), d.props = a, d.state = k, d.context = x, a = M) : (typeof d.componentDidMount == "function" && (n.flags |= 4194308), a = !1);
    } else {
      d = n.stateNode, gd(e, n), x = n.memoizedProps, B = ir(o, x), d.props = B, X = n.pendingProps, I = d.context, k = o.contextType, M = jr, typeof k == "object" && k !== null && (M = Mt(k)), T = o.getDerivedStateFromProps, (k = typeof T == "function" || typeof d.getSnapshotBeforeUpdate == "function") || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (x !== X || I !== M) && Bv(
        n,
        d,
        a,
        M
      ), ao = !1, I = n.memoizedState, d.state = I, Xl(n, a, d, c), Yl();
      var V = n.memoizedState;
      x !== X || I !== V || ao || e !== null && e.dependencies !== null && vs(e.dependencies) ? (typeof T == "function" && (Ud(
        n,
        o,
        T,
        a
      ), V = n.memoizedState), (B = ao || Vv(
        n,
        o,
        B,
        a,
        I,
        V,
        M
      ) || e !== null && e.dependencies !== null && vs(e.dependencies)) ? (k || typeof d.UNSAFE_componentWillUpdate != "function" && typeof d.componentWillUpdate != "function" || (typeof d.componentWillUpdate == "function" && d.componentWillUpdate(a, V, M), typeof d.UNSAFE_componentWillUpdate == "function" && d.UNSAFE_componentWillUpdate(
        a,
        V,
        M
      )), typeof d.componentDidUpdate == "function" && (n.flags |= 4), typeof d.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof d.componentDidUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (n.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (n.flags |= 1024), n.memoizedProps = a, n.memoizedState = V), d.props = a, d.state = V, d.context = M, a = B) : (typeof d.componentDidUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (n.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (n.flags |= 1024), a = !1);
    }
    return d = a, Br(e, n), a = (n.flags & 128) !== 0, d || a ? (d = n.stateNode, o = a && typeof o.getDerivedStateFromError != "function" ? null : d.render(), n.flags |= 1, e !== null && a ? (n.child = tr(
      n,
      e.child,
      null,
      c
    ), n.child = tr(
      n,
      null,
      o,
      c
    )) : vt(e, n, o, c), n.memoizedState = d.state, e = n.child) : e = ji(
      e,
      n,
      c
    ), e;
  }
  function oy(e, n, o, a) {
    return Ko(), n.flags |= 256, vt(e, n, o, a), n.child;
  }
  var Bd = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Gd(e) {
    return { baseLanes: e, cachePool: Kh() };
  }
  function Fd(e, n, o) {
    return e = e !== null ? e.childLanes & ~o : 0, n && (e |= un), e;
  }
  function ry(e, n, o) {
    var a = n.pendingProps, c = !1, d = (n.flags & 128) !== 0, x;
    if ((x = d) || (x = e !== null && e.memoizedState === null ? !1 : (Dt.current & 2) !== 0), x && (c = !0, n.flags &= -129), x = (n.flags & 32) !== 0, n.flags &= -33, e === null) {
      if (Pe) {
        if (c ? fo(n) : po(), (e = Qe) ? (e = Tx(
          e,
          Cn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: no !== null ? { id: Kn, overflow: Yn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, o = Uh(e), o.return = n, n.child = o, Ct = n, Qe = null)) : e = null, e === null) throw oo(n);
        return Ff(e) ? n.lanes = 32 : n.lanes = 536870912, null;
      }
      return d = a.children, a = a.fallback, c ? (po(), c = n.mode, d = Is(
        { mode: "hidden", children: d },
        c
      ), a = qo(
        a,
        c,
        o,
        null
      ), d.return = n, a.return = n, d.sibling = a, n.child = d, a = n.child, a.memoizedState = Gd(o), a.childLanes = Fd(
        e,
        x,
        o
      ), n.memoizedState = Bd, ea(null, a)) : (fo(n), qd(n, d));
    }
    var T = e.memoizedState;
    if (T !== null) {
      var M = T.dehydrated;
      if (M !== null)
        return E1(
          e,
          n,
          d,
          x,
          a,
          M,
          T,
          o
        );
    }
    return c ? (po(), c = a.fallback, d = n.mode, T = e.child, M = T.sibling, a = Ti(T, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = T.subtreeFlags & 1206910976, M !== null ? c = Ti(M, c) : (c = qo(
      c,
      d,
      o,
      null
    ), c.flags |= 2), c.return = n, a.return = n, a.sibling = c, n.child = a, ea(null, a), a = n.child, c = e.child.memoizedState, c === null ? c = Gd(o) : (d = c.cachePool, d !== null ? (T = ft._currentValue, d = d.parent !== T ? { parent: T, pool: T } : d) : d = Kh(), c = {
      baseLanes: c.baseLanes | o,
      cachePool: d
    }), a.memoizedState = c, a.childLanes = Fd(
      e,
      x,
      o
    ), n.memoizedState = Bd, ea(e.child, a)) : (fo(n), o = e.child, e = o.sibling, o = Ti(o, {
      mode: "visible",
      children: a.children
    }), o.return = n, o.sibling = null, e !== null && (x = n.deletions, x === null ? (n.deletions = [e], n.flags |= 16) : x.push(e)), n.child = o, n.memoizedState = null, o);
  }
  function qd(e, n) {
    return n = Is(
      { mode: "visible", children: n },
      e.mode
    ), n.return = e, e.child = n;
  }
  function Is(e, n) {
    return e = Kt(22, e, null, n), e.lanes = 0, e;
  }
  function Us(e, n, o) {
    return tr(n, e.child, null, o), e = qd(
      n,
      n.pendingProps.children
    ), e.flags |= 2, n.memoizedState = null, e;
  }
  function E1(e, n, o, a, c, d, x, T) {
    if (o)
      return n.flags & 256 ? (fo(n), n.flags &= -257, Us(
        e,
        n,
        T
      )) : n.memoizedState !== null ? (po(), n.child = e.child, n.flags |= 128, null) : (po(), d = c.fallback, x = n.mode, c = Is(
        { mode: "visible", children: c.children },
        x
      ), d = qo(
        d,
        x,
        T,
        null
      ), d.flags |= 2, c.return = n, d.return = n, c.sibling = d, n.child = c, tr(n, e.child, null, T), c = n.child, c.memoizedState = Gd(T), c.childLanes = Fd(
        e,
        a,
        T
      ), n.memoizedState = Bd, ea(null, c));
    if (fo(n), Ff(d)) {
      if (a = d.nextSibling && d.nextSibling.dataset, a) var M = a.dgst;
      return a = M, a !== "" && (c = Error(l(419)), c.stack = "", c.digest = a, Vl({ value: c, source: null, stack: null })), Us(
        e,
        n,
        T
      );
    }
    if (mt || Xo(e, n, T, !1), a = (T & e.childLanes) !== 0, mt || a) {
      if (uo.current !== null)
        return Us(
          e,
          n,
          T
        );
      if (a = Ze, a !== null && (c = Hg(
        a,
        T
      ), c !== 0 && c !== x.retryLane))
        throw x.retryLane = c, Fo(e, c), Qt(a, e, c), Hd;
      return Gf(d) || nc(), Us(
        e,
        n,
        T
      );
    }
    return Gf(d) ? (n.flags |= 192, n.child = e.child, null) : (e = x.treeContext, Qe = wn(d.nextSibling), Ct = n, Pe = !0, io = null, Cn = !1, e !== null && Hh(n, e), n = qd(
      n,
      c.children
    ), n.flags |= 134221824, n);
  }
  function ly(e, n, o) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n), hs(e.return, n, o);
  }
  function ay(e) {
    for (var n = null; e !== null; ) {
      var o = e.alternate;
      o !== null && Rs(o) === null && (n = e), e = e.sibling;
    }
    return n;
  }
  function ks(e, n, o, a, c, d) {
    var x = e.memoizedState;
    x === null ? e.memoizedState = {
      isBackwards: n,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: o,
      tailMode: c,
      treeForkCount: d
    } : (x.isBackwards = n, x.rendering = null, x.renderingStartTime = 0, x.last = a, x.tail = o, x.tailMode = c, x.treeForkCount = d);
  }
  function Kd(e) {
    var n = e.child;
    for (e.child = null; n !== null; ) {
      var o = n.sibling;
      n.sibling = e.child, e.child = n, n = o;
    }
  }
  function Yd(e, n, o) {
    var a = n.pendingProps, c = a.revealOrder, d = a.tail;
    a = a.children;
    var x = Dt.current;
    if (n.flags & 128)
      return Zl(n, x), null;
    var T = (x & 2) !== 0;
    if (T ? (x = x & 1 | 2, n.flags |= 128) : x &= 1, Zl(n, x), c === "backwards" && e !== null ? (Kd(e), vt(e, n, a, o), Kd(e)) : vt(e, n, a, o), a = Pe ? Hl : 0, !T && e !== null && (e.flags & 128) !== 0)
      e: for (e = n.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && ly(e, o, n);
        else if (e.tag === 19)
          ly(e, o, n);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === n) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === n)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (c) {
      case "backwards":
        o = ay(n.child), o === null ? (c = n.child, n.child = null) : (c = o.sibling, o.sibling = null, Kd(n)), ks(
          n,
          !0,
          c,
          null,
          d,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (o = null, c = n.child, n.child = null; c !== null; ) {
          if (e = c.alternate, e !== null && Rs(e) === null) {
            n.child = c;
            break;
          }
          e = c.sibling, c.sibling = o, o = c, c = e;
        }
        ks(
          n,
          !0,
          o,
          null,
          d,
          a
        );
        break;
      case "together":
        ks(
          n,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        n.memoizedState = null;
        break;
      default:
        o = ay(n.child), o === null ? (c = n.child, n.child = null) : (c = o.sibling, o.sibling = null), ks(
          n,
          !1,
          c,
          o,
          d,
          a
        );
    }
    return n.child;
  }
  function sy(e, n, o) {
    var a = n.pendingProps;
    return ro(n, n.type, a.value), vt(e, n, a.children, o), n.child;
  }
  function ji(e, n, o) {
    if (e !== null && (n.dependencies = e.dependencies), vo |= n.lanes, (o & n.childLanes) === 0)
      if (e !== null) {
        if (Xo(
          e,
          n,
          o,
          !1
        ), (o & n.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && n.child !== e.child)
      throw Error(l(153));
    if (n.child !== null) {
      for (e = n.child, o = Ti(e, e.pendingProps), n.child = o, o.return = n; e.sibling !== null; )
        e = e.sibling, o = o.sibling = Ti(e, e.pendingProps), o.return = n;
      o.sibling = null;
    }
    return n.child;
  }
  function Xd(e, n) {
    return (e.lanes & n) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && vs(e)));
  }
  function T1(e, n, o) {
    switch (n.tag) {
      case 3:
        te(n, n.stateNode.containerInfo), ro(n, ft, e.memoizedState.cache), Ko();
        break;
      case 27:
      case 5:
        ot(n);
        break;
      case 4:
        te(n, n.stateNode.containerInfo);
        break;
      case 10:
        ro(
          n,
          n.type,
          n.memoizedProps.value
        );
        break;
      case 31:
        if (n.memoizedState !== null)
          return n.flags |= 128, bd(n), null;
        break;
      case 13:
        var a = n.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return fo(n), n.flags |= 128, null;
          a = Xo(
            e,
            n,
            o,
            !1
          );
          var c = n.child.childLanes;
          return a || (o & c) !== 0 ? ry(e, n, o) : (fo(n), e = ji(
            e,
            n,
            o
          ), e !== null ? e.sibling : null);
        }
        fo(n);
        break;
      case 19:
        if (n.flags & 128)
          return Yd(
            e,
            n,
            o
          );
        if (c = (e.flags & 128) !== 0, a = (o & n.childLanes) !== 0, a || (Xo(
          e,
          n,
          o,
          !1
        ), a = (o & n.childLanes) !== 0), c) {
          if (a)
            return Yd(
              e,
              n,
              o
            );
          n.flags |= 128;
        }
        if (c = n.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), Zl(n, Dt.current), a) break;
        return null;
      case 22:
        return n.lanes = 0, Jv(
          e,
          n,
          o,
          n.pendingProps
        );
      case 24:
        ro(n, ft, e.memoizedState.cache);
    }
    return ji(e, n, o);
  }
  function cy(e, n, o) {
    if (e !== null)
      if (e.memoizedProps !== n.pendingProps)
        mt = !0;
      else {
        if (!Xd(e, o) && (n.flags & 128) === 0)
          return mt = !1, T1(
            e,
            n,
            o
          );
        mt = (e.flags & 131072) !== 0;
      }
    else
      mt = !1, Pe && (n.flags & 1048576) !== 0 && Lh(n, Hl, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        e: {
          var a = n.pendingProps;
          if (e = Jo(n.elementType), n.type = e, typeof e == "function")
            nd(e) ? (a = ir(e, a), n.tag = 1, n = iy(
              null,
              n,
              e,
              a,
              o
            )) : (n.tag = 0, n = Vd(
              null,
              n,
              e,
              a,
              o
            ));
          else {
            if (e != null) {
              var c = e.$$typeof;
              if (c === K) {
                n.tag = 11, n = Zv(
                  null,
                  n,
                  e,
                  a,
                  o
                );
                break e;
              } else if (c === fe) {
                n.tag = 14, n = Qv(
                  null,
                  n,
                  e,
                  a,
                  o
                );
                break e;
              } else if (c === he) {
                n.tag = 10, n.type = e, n = sy(
                  null,
                  n,
                  o
                );
                break e;
              }
            }
            throw n = Se(e) || e, Error(l(306, n, ""));
          }
        }
        return n;
      case 0:
        return Vd(
          e,
          n,
          n.type,
          n.pendingProps,
          o
        );
      case 1:
        return a = n.type, c = ir(
          a,
          n.pendingProps
        ), iy(
          e,
          n,
          a,
          c,
          o
        );
      case 3:
        e: {
          if (te(
            n,
            n.stateNode.containerInfo
          ), e === null) throw Error(l(387));
          a = n.pendingProps;
          var d = n.memoizedState;
          c = d.element, gd(e, n), Xl(n, a, null, o);
          var x = n.memoizedState;
          if (a = x.cache, ro(n, ft, a), a !== d.cache && cd(
            n,
            [ft],
            o,
            !0
          ), Yl(), a = x.element, d.isDehydrated)
            if (d = {
              element: a,
              isDehydrated: !1,
              cache: x.cache
            }, n.updateQueue.baseState = d, n.memoizedState = d, n.flags & 256) {
              n = oy(
                e,
                n,
                a,
                o
              );
              break e;
            } else if (a !== c) {
              c = xn(
                Error(l(424)),
                n
              ), Vl(c), n = oy(
                e,
                n,
                a,
                o
              );
              break e;
            } else {
              switch (e = n.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Qe = wn(e.firstChild), Ct = n, Pe = !0, io = null, Cn = !0, o = Jh(
                n,
                null,
                a,
                o
              ), n.child = o; o; )
                o.flags = o.flags & -3 | 134221824, o = o.sibling;
            }
          else {
            if (Ko(), a === c) {
              n = ji(
                e,
                n,
                o
              );
              break e;
            }
            vt(e, n, a, o);
          }
          n = n.child;
        }
        return n;
      case 26:
        return Br(e, n), e === null ? (o = Px(
          n.type,
          null,
          n.pendingProps,
          null
        )) ? n.memoizedState = o : Pe || (n.stateNode = px(
          n.type,
          n.pendingProps,
          Ht.current,
          n
        )) : n.memoizedState = Px(
          n.type,
          e.memoizedProps,
          n.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ot(n), e === null && Pe && (a = n.stateNode = Dx(
          n.type,
          n.pendingProps,
          Ht.current
        ), Ct = n, Cn = !0, c = Qe, So(n.type) ? (qf = c, Qe = wn(a.firstChild)) : Qe = c), vt(
          e,
          n,
          n.pendingProps.children,
          o
        ), Br(e, n), e === null && (n.flags |= 4194304), n.child;
      case 5:
        return e === null && Pe && ((c = a = Qe) && (a = SE(
          a,
          n.type,
          n.pendingProps,
          Cn
        ), a !== null ? (n.stateNode = a, Ct = n, Qe = wn(a.firstChild), Cn = !1, c = !0) : c = !1), c || oo(n)), ot(n), c = n.type, d = n.pendingProps, x = e !== null ? e.memoizedProps : null, a = d.children, If(c, d) ? a = null : x !== null && If(c, x) && (n.flags |= 32), n.memoizedState !== null && (c = _d(
          e,
          n,
          h1,
          null,
          null,
          o
        ), al._currentValue = c), Br(e, n), vt(e, n, a, o), n.child;
      case 6:
        return e === null && Pe && ((e = o = Qe) && (o = CE(
          o,
          n.pendingProps,
          Cn
        ), o !== null ? (n.stateNode = o, Ct = n, Qe = null, e = !0) : e = !1), e || oo(n)), null;
      case 13:
        return ry(e, n, o);
      case 4:
        return te(
          n,
          n.stateNode.containerInfo
        ), a = n.pendingProps, e === null ? n.child = tr(
          n,
          null,
          a,
          o
        ) : vt(e, n, a, o), n.child;
      case 11:
        return Zv(
          e,
          n,
          n.type,
          n.pendingProps,
          o
        );
      case 7:
        return a = n.pendingProps, Br(e, n), vt(e, n, a, o), n.child;
      case 8:
        return vt(
          e,
          n,
          n.pendingProps.children,
          o
        ), n.child;
      case 12:
        return vt(
          e,
          n,
          n.pendingProps.children,
          o
        ), n.child;
      case 10:
        return sy(e, n, o);
      case 9:
        return c = n.type._context, a = n.pendingProps.children, Zo(n), c = Mt(c), a = a(c), n.flags |= 1, vt(e, n, a, o), n.child;
      case 14:
        return Qv(
          e,
          n,
          n.type,
          n.pendingProps,
          o
        );
      case 15:
        return Wv(
          e,
          n,
          n.type,
          n.pendingProps,
          o
        );
      case 19:
        return Yd(e, n, o);
      case 31:
        return R1(e, n, o);
      case 22:
        return Jv(
          e,
          n,
          o,
          n.pendingProps
        );
      case 24:
        return Zo(n), a = Mt(ft), e === null ? (c = fd(), c === null && (c = Ze, d = ud(), c.pooledCache = d, d.refCount++, d !== null && (c.pooledCacheLanes |= o), c = d), n.memoizedState = { parent: a, cache: c }, md(n), ro(n, ft, c)) : ((e.lanes & o) !== 0 && (gd(e, n), Xl(n, null, null, o), Yl()), c = e.memoizedState, d = n.memoizedState, c.parent !== a ? (c = { parent: a, cache: a }, n.memoizedState = c, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = c), ro(n, ft, a)) : (a = d.cache, ro(n, ft, a), a !== c.cache && cd(
          n,
          [ft],
          o,
          !0
        ))), vt(
          e,
          n,
          n.pendingProps.children,
          o
        ), n.child;
      case 30:
        return n.stateNode === null && (n.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = n.pendingProps, a.name != null && a.name !== "auto" ? n.flags |= e === null ? 18882560 : 18874368 : Pe && ms(n), e !== null && e.memoizedProps.name !== a.name ? n.flags |= 4194816 : Br(e, n), vt(e, n, a.children, o), n.child;
      case 29:
        throw n.pendingProps;
    }
    throw Error(l(156, n.tag));
  }
  function Pi(e) {
    e.flags |= 4;
  }
  function Zd(e, n, o, a, c) {
    var d;
    if ((d = (e.mode & 32) !== 0) && (d = o === null ? Ux(n, a) : Ux(n, a) && (a.src !== o.src || a.srcSet !== o.srcSet)), d) {
      if (e.flags |= 16777216, (c & 335544128) === c)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Gy()) e.flags |= 8192;
        else
          throw er = Ss, pd;
    } else e.flags &= -16777217;
  }
  function uy(e, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !kx(n))
      if (Gy()) e.flags |= 8192;
      else
        throw er = Ss, pd;
  }
  function Ls(e, n) {
    n !== null && (e.flags |= 4), e.flags & 16384 && (n = e.tag !== 22 ? Ug() : 536870912, e.lanes |= n, Yr |= n);
  }
  function ta(e, n) {
    if (!Pe)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var o = e.tail, a = null; o !== null; )
            o.alternate !== null && (a = o), o = o.sibling;
          a === null ? n || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (n = e.tail, o = null; n !== null; )
            n.alternate !== null && (o = n), n = n.sibling;
          o === null ? e.tail = null : o.sibling = null;
      }
  }
  function We(e) {
    var n = e.alternate !== null && e.alternate.child === e.child, o = 0, a = 0;
    if (n)
      for (var c = e.child; c !== null; )
        o |= c.lanes | c.childLanes, a |= c.subtreeFlags & 1206910976, a |= c.flags & 1206910976, c.return = e, c = c.sibling;
    else
      for (c = e.child; c !== null; )
        o |= c.lanes | c.childLanes, a |= c.subtreeFlags, a |= c.flags, c.return = e, c = c.sibling;
    return e.subtreeFlags |= a, e.childLanes = o, n;
  }
  function M1(e, n, o) {
    var a = n.pendingProps;
    switch (rd(n), n.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return We(n), null;
      case 1:
        return We(n), null;
      case 3:
        return o = n.stateNode, a = null, e !== null && (a = e.memoizedState.cache), n.memoizedState.cache !== a && (n.flags |= 2048), Di(ft), Ae(), o.pendingContext && (o.context = o.pendingContext, o.pendingContext = null), (e === null || e.child === null) && ($r(n) ? Pi(n) : e === null || e.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, ad())), We(n), null;
      case 26:
        var c = n.type, d = n.memoizedState;
        return e === null ? (Pi(n), d !== null ? (We(n), uy(n, d)) : (We(n), Zd(
          n,
          c,
          null,
          a,
          o
        ))) : d ? d !== e.memoizedState ? (Pi(n), We(n), uy(n, d)) : (We(n), n.flags &= -16777217) : (e = e.memoizedProps, e !== a && Pi(n), We(n), Zd(
          n,
          c,
          e,
          a,
          o
        )), null;
      case 27:
        if (hn(n), o = Ht.current, c = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== a && Pi(n);
        else {
          if (!a) {
            if (n.stateNode === null)
              throw Error(l(166));
            return We(n), n.subtreeFlags &= -33554433, null;
          }
          e = dt.current, $r(n) ? Vh(n) : (e = Dx(c, a, o), n.stateNode = e, Pi(n));
        }
        return We(n), n.subtreeFlags &= -33554433, null;
      case 5:
        if (hn(n), c = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== a && Pi(n);
        else {
          if (!a) {
            if (n.stateNode === null)
              throw Error(l(166));
            return We(n), n.subtreeFlags &= -33554433, null;
          }
          if (d = dt.current, $r(n))
            Vh(n);
          else {
            var x = fa(
              Ht.current
            );
            switch (d) {
              case 1:
                d = x.createElementNS(
                  "http://www.w3.org/2000/svg",
                  c
                );
                break;
              case 2:
                d = x.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  c
                );
                break;
              default:
                switch (c) {
                  case "svg":
                    d = x.createElementNS(
                      "http://www.w3.org/2000/svg",
                      c
                    );
                    break;
                  case "math":
                    d = x.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      c
                    );
                    break;
                  case "script":
                    d = x.createElement("div"), d.innerHTML = "<script><\/script>", d = d.removeChild(
                      d.firstChild
                    );
                    break;
                  case "select":
                    d = typeof a.is == "string" ? x.createElement("select", {
                      is: a.is
                    }) : x.createElement("select"), a.multiple ? d.multiple = !0 : a.size && (d.size = a.size);
                    break;
                  default:
                    d = typeof a.is == "string" ? x.createElement(c, { is: a.is }) : x.createElement(c);
                }
            }
            d[Tt] = n, d[qt] = a;
            e: for (x = n.child; x !== null; ) {
              if (x.tag === 5 || x.tag === 6)
                d.appendChild(x.stateNode);
              else if (x.tag !== 4 && x.tag !== 27 && x.child !== null) {
                x.child.return = x, x = x.child;
                continue;
              }
              if (x === n) break e;
              for (; x.sibling === null; ) {
                if (x.return === null || x.return === n)
                  break e;
                x = x.return;
              }
              x.sibling.return = x.return, x = x.sibling;
            }
            n.stateNode = d;
            e: switch (Nt(d, c, a), c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Pi(n);
          }
        }
        return We(n), n.subtreeFlags &= -33554433, Zd(
          n,
          n.type,
          e === null ? null : e.memoizedProps,
          n.pendingProps,
          o
        ), null;
      case 6:
        if (e && n.stateNode != null)
          e.memoizedProps !== a && Pi(n);
        else {
          if (typeof a != "string" && n.stateNode === null)
            throw Error(l(166));
          if (e = Ht.current, $r(n)) {
            if (e = n.stateNode, o = n.memoizedProps, a = null, c = Ct, c !== null)
              switch (c.tag) {
                case 27:
                case 5:
                  a = c.memoizedProps;
              }
            e[Tt] = n, e = !!(e.nodeValue === o || a !== null && a.suppressHydrationWarning === !0 || cx(e.nodeValue, o)), e || oo(n, !0);
          } else
            e = fa(e).createTextNode(
              a
            ), e[Tt] = n, n.stateNode = e;
        }
        return We(n), null;
      case 31:
        if (o = n.memoizedState, e === null || e.memoizedState !== null) {
          if (a = $r(n), o !== null) {
            if (e === null) {
              if (!a) throw Error(l(318));
              if (e = n.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(557));
              e[Tt] = n;
            } else
              Ko(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            We(n), e = !1;
          } else
            o = ad(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), e = !0;
          if (!e)
            return n.flags & 256 ? (an(n), n) : (an(n), null);
          if ((n.flags & 128) !== 0)
            throw Error(l(558));
        }
        return We(n), null;
      case 13:
        if (a = n.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (c = $r(n), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(l(318));
              if (c = n.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(l(317));
              c[Tt] = n;
            } else
              Ko(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            We(n), c = !1;
          } else
            c = ad(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = c), c = !0;
          if (!c)
            return n.flags & 256 ? (an(n), n) : (an(n), null);
        }
        return an(n), (n.flags & 128) !== 0 ? (n.lanes = o, n) : (o = a !== null, e = e !== null && e.memoizedState !== null, o && (a = n.child, c = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (c = a.alternate.memoizedState.cachePool.pool), d = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (d = a.memoizedState.cachePool.pool), d !== c && (a.flags |= 2048)), o !== e && o && (n.child.flags |= 8192), Ls(n, n.updateQueue), We(n), null);
      case 4:
        return Ae(), e === null && Nf(n.stateNode.containerInfo), n.flags |= 67108864, We(n), null;
      case 10:
        return Di(n.type), We(n), null;
      case 19:
        if (Sd(n), a = n.memoizedState, a === null) return We(n), null;
        if (c = (n.flags & 128) !== 0, d = a.rendering, d === null)
          if (c) ta(a, !1);
          else {
            if (lt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = n.child; e !== null; ) {
                if (d = Rs(e), d !== null) {
                  for (n.flags |= 128, ta(a, !1), e = d.updateQueue, n.updateQueue = e, Ls(n, e), n.subtreeFlags = 0, e = o, o = n.child; o !== null; )
                    Ih(o, e), o = o.sibling;
                  return Zl(
                    n,
                    Dt.current & 1 | 2
                  ), Pe && Mi(n, a.treeForkCount), n.child;
                }
                e = e.sibling;
              }
            a.tail !== null && tn() > Ws && (n.flags |= 128, c = !0, ta(a, !1), n.lanes = 4194304);
          }
        else {
          if (!c)
            if (e = Rs(d), e !== null) {
              if (n.flags |= 128, c = !0, e = e.updateQueue, n.updateQueue = e, Ls(n, e), ta(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !d.alternate && !Pe)
                return We(n), null;
            } else
              2 * tn() - a.renderingStartTime > Ws && o !== 536870912 && (n.flags |= 128, c = !0, ta(a, !1), n.lanes = 4194304);
          a.isBackwards ? (d.sibling = n.child, n.child = d) : (e = a.last, e !== null ? e.sibling = d : n.child = d, a.last = d);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (o = e; o !== null; ) {
              if (o.alternate !== null) {
                o = !1;
                break e;
              }
              o = o.sibling;
            }
            o = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = tn(), e.sibling = null, d = Dt.current, d = c ? d & 1 | 2 : d & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !o || Pe ? Zl(n, d) : (o = d, Ee(Ot, n), Ee(Dt, o), Ut === null && (Ut = n)), Pe && Mi(n, a.treeForkCount), e;
        }
        return We(n), null;
      case 22:
      case 23:
        return an(n), xd(), a = n.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (n.flags |= 8192) : a && (n.flags |= 8192), a ? (o & 536870912) !== 0 && (n.flags & 128) === 0 && (We(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : We(n), o = n.updateQueue, o !== null && Ls(n, o.retryQueue), o = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (o = e.memoizedState.cachePool.pool), a = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (a = n.memoizedState.cachePool.pool), a !== o && (n.flags |= 2048), e !== null && we(Wo), null;
      case 24:
        return o = null, e !== null && (o = e.memoizedState.cache), n.memoizedState.cache !== o && (n.flags |= 2048), Di(ft), We(n), null;
      case 25:
        return null;
      case 30:
        return n.flags |= 33554432, We(n), null;
    }
    throw Error(l(156, n.tag));
  }
  function O1(e, n) {
    switch (rd(n), n.tag) {
      case 1:
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 3:
        return Di(ft), Ae(), e = n.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (n.flags = e & -65537 | 128, n) : null;
      case 26:
      case 27:
      case 5:
        return hn(n), null;
      case 31:
        if (n.memoizedState !== null) {
          if (an(n), n.alternate === null)
            throw Error(l(340));
          Ko();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 13:
        if (an(n), e = n.memoizedState, e !== null && e.dehydrated !== null) {
          if (n.alternate === null)
            throw Error(l(340));
          Ko();
        }
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 19:
        return Sd(n), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, e = n.memoizedState, e !== null && (e.rendering = null, e.tail = null), n.flags |= 4, n) : null;
      case 4:
        return Ae(), null;
      case 10:
        return Di(n.type), null;
      case 22:
      case 23:
        return an(n), xd(), e !== null && we(Wo), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 24:
        return Di(ft), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function dy(e, n) {
    switch (rd(n), n.tag) {
      case 3:
        Di(ft), Ae();
        break;
      case 26:
      case 27:
      case 5:
        hn(n);
        break;
      case 4:
        Ae();
        break;
      case 31:
        n.memoizedState !== null && an(n);
        break;
      case 13:
        an(n);
        break;
      case 19:
        Sd(n);
        break;
      case 10:
        Di(n.type);
        break;
      case 22:
      case 23:
        an(n), xd(), e !== null && we(Wo);
        break;
      case 24:
        Di(ft);
    }
  }
  function na(e, n) {
    try {
      var o = n.updateQueue, a = o !== null ? o.lastEffect : null;
      if (a !== null) {
        var c = a.next;
        o = c;
        do {
          if ((o.tag & e) === e) {
            a = void 0;
            var d = o.create, x = o.inst;
            a = d(), x.destroy = a;
          }
          o = o.next;
        } while (o !== c);
      }
    } catch (T) {
      qe(n, n.return, T);
    }
  }
  function mo(e, n, o) {
    try {
      var a = n.updateQueue, c = a !== null ? a.lastEffect : null;
      if (c !== null) {
        var d = c.next;
        a = d;
        do {
          if ((a.tag & e) === e) {
            var x = a.inst, T = x.destroy;
            if (T !== void 0) {
              x.destroy = void 0, c = n;
              var M = o, k = T;
              try {
                k();
              } catch (B) {
                qe(
                  c,
                  M,
                  B
                );
              }
            }
          }
          a = a.next;
        } while (a !== d);
      }
    } catch (B) {
      qe(n, n.return, B);
    }
  }
  function fy(e) {
    var n = e.updateQueue;
    if (n !== null) {
      var o = e.stateNode;
      try {
        tv(n, o);
      } catch (a) {
        qe(e, e.return, a);
      }
    }
  }
  function py(e, n, o) {
    o.props = ir(
      e.type,
      e.memoizedProps
    ), o.state = e.memoizedState;
    try {
      o.componentWillUnmount();
    } catch (a) {
      qe(e, n, a);
    }
  }
  function Xn(e, n) {
    try {
      var o = e.ref;
      if (o !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var c = e.stateNode, d = Ri(e.memoizedProps, c);
            (c.ref === null || c.ref.name !== d) && (c.ref = bx(d)), a = c.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var x = new fn(e);
              v(
                e.child,
                !1,
                xE,
                x,
                void 0,
                void 0
              ), e.stateNode = x;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof o == "function" ? e.refCleanup = o(a) : o.current = a;
      }
    } catch (T) {
      qe(e, n, T);
    }
  }
  function At(e, n) {
    var o = e.ref, a = e.refCleanup;
    if (o !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (c) {
          qe(e, n, c);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof o == "function")
        try {
          o(null);
        } catch (c) {
          qe(e, n, c);
        }
      else o.current = null;
  }
  function Hs(e, n) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && n !== null)
      for (var o = 0; o < n.length; o++)
        Ex(
          e.stateNode,
          n[o]
        );
  }
  function my(e) {
    for (var n = e.return; n !== null && (Wd(n) && Ex(e.stateNode, n.stateNode), !Qd(n)); )
      n = n.return;
  }
  function ia(e) {
    for (var n = e.return; n !== null && (Wd(n) && bE(e.stateNode, n.stateNode), !Qd(n)); )
      n = n.return;
  }
  function Qd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Wd(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Jd(e) {
    var n = e.type, o = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (n) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          o.autoFocus && a.focus();
          break e;
        case "img":
          o.src ? a.src = o.src : o.srcSet && (a.srcset = o.srcSet);
      }
    } catch (c) {
      qe(e, e.return, c);
    }
  }
  function ef(e, n, o) {
    try {
      var a = e.stateNode;
      tE(a, e.type, o, n), a[qt] = n;
    } catch (c) {
      qe(e, e.return, c);
    }
  }
  function gy(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && So(e.type) || e.tag === 4;
  }
  function tf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || gy(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && So(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function nf(e, n, o, a) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, n ? (o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o).insertBefore(c, n) : (n = o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o, n.appendChild(c), o = o._reactRootContainer, o != null || n.onclick !== null || (n.onclick = qn)), Hs(e, a), Ve = !0;
    else if (c !== 4 && (c === 27 && (Hs(e, a), a = null, So(e.type) && (o = e.stateNode, n = null)), e = e.child, e !== null))
      for (nf(
        e,
        n,
        o,
        a
      ), e = e.sibling; e !== null; )
        nf(
          e,
          n,
          o,
          a
        ), e = e.sibling;
  }
  function Vs(e, n, o, a) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, n ? o.insertBefore(c, n) : o.appendChild(c), Hs(e, a), Ve = !0;
    else if (c !== 4 && (c === 27 && (Hs(e, a), a = null, So(e.type) && (o = e.stateNode)), e = e.child, e !== null))
      for (Vs(
        e,
        n,
        o,
        a
      ), e = e.sibling; e !== null; )
        Vs(
          e,
          n,
          o,
          a
        ), e = e.sibling;
  }
  function hy(e) {
    var n = e.stateNode, o = e.memoizedProps;
    try {
      for (var a = e.type, c = n.attributes; c.length; )
        n.removeAttributeNode(c[0]);
      Nt(n, a, o), n[Tt] = e, n[qt] = o;
    } catch (d) {
      qe(e, e.return, d);
    }
  }
  var Bs = !1, sn = null;
  function vy(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Bs = !0);
  }
  var Zn = null;
  function yy() {
    var e = Zn;
    return Zn = null, e;
  }
  var Yt = 0;
  function Gr(e, n, o, a, c) {
    return Yt = 0, xy(
      e.child,
      n,
      o,
      a,
      c
    );
  }
  function xy(e, n, o, a, c) {
    for (var d = !1; e !== null; ) {
      if (e.tag === 5) {
        var x = e.stateNode;
        if (a !== null) {
          var T = Lf(x);
          a.push(T), T.view && (d = !0);
        } else
          d || Lf(x).view && (d = !0);
        Bs = !0, yx(
          x,
          Yt === 0 ? n : n + "_" + Yt,
          o
        ), Yt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c || xy(
        e.child,
        n,
        o,
        a,
        c
      ) && (d = !0));
      e = e.sibling;
    }
    return d;
  }
  function Qn(e, n) {
    for (; e !== null; )
      e.tag === 5 ? xx(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || Qn(
        e.child,
        n
      )), e = e.sibling;
  }
  function Gs(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Gs(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var n = e.memoizedProps;
          if (n.name == null || n.name === "auto")
            throw Error(l(544));
          var o = n.name;
          n = Ei(n.default, n.share), n !== "none" && (Gr(
            e,
            o,
            n,
            null,
            !1
          ) || Qn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function of(e, n) {
    if (e.tag === 30) {
      var o = e.stateNode, a = e.memoizedProps, c = Ri(a, o), d = Ei(
        a.default,
        o.paired ? a.share : a.enter
      );
      d !== "none" ? Gr(e, c, d, null, !1) ? (Gs(e), o.paired || n || Wr(e, a.onEnter)) : Qn(e.child, !1) : Gs(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        of(e, n), e = e.sibling;
    else Gs(e);
  }
  function rf(e) {
    if (sn !== null && sn.size !== 0) {
      var n = sn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var o = e.memoizedProps, a = o.name;
              if (a != null && a !== "auto") {
                var c = n.get(a);
                if (c !== void 0) {
                  var d = Ei(
                    o.default,
                    o.share
                  );
                  if (d !== "none" && (Gr(
                    e,
                    a,
                    d,
                    null,
                    !1
                  ) ? (d = e.stateNode, c.paired = d, d.paired = c, Wr(e, o.onShare)) : Qn(e.child, !1)), n.delete(a), n.size === 0) break;
                }
              }
            }
            rf(e);
          }
          e = e.sibling;
        }
    }
  }
  function lf(e) {
    if (e.tag === 30) {
      var n = e.memoizedProps, o = Ri(n, e.stateNode), a = sn !== null ? sn.get(o) : void 0, c = Ei(
        n.default,
        a !== void 0 ? n.share : n.exit
      );
      c !== "none" && (Gr(e, o, c, null, !1) ? a !== void 0 ? (c = e.stateNode, a.paired = c, c.paired = a, sn.delete(o), Wr(e, n.onShare)) : Wr(e, n.onExit) : Qn(e.child, !1)), sn !== null && rf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        lf(e), e = e.sibling;
    else
      sn !== null && rf(e);
  }
  function by(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, o = Ri(n, e.stateNode);
        n = Ei(n.default, n.update), e.flags &= -5, n !== "none" && Gr(
          e,
          o,
          n,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && by(e);
      e = e.sibling;
    }
  }
  function af(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var n = e.stateNode;
            n.paired !== null && (n.paired = null, Qn(e.child, !1));
          }
          af(e);
        }
        e = e.sibling;
      }
  }
  function Fs(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Qn(e.child, !1), af(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Fs(e), e = e.sibling;
    else af(e);
  }
  function Sy(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Qn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Sy(e), e = e.sibling;
  }
  function sf(e, n, o, a, c, d, x) {
    for (var T = !1; n !== null; ) {
      if (n.tag === 5) {
        var M = n.stateNode;
        if (d !== null && Yt < d.length) {
          var k = d[Yt], B = Lf(M);
          (k.view || B.view) && (T = !0);
          var X;
          if (X = (e.flags & 4) === 0)
            if (B.clip) X = !0;
            else {
              X = k.rect;
              var I = B.rect;
              X = X.y !== I.y || X.x !== I.x || X.height !== I.height || X.width !== I.width;
            }
          X && (e.flags |= 4), B.abs ? B = !k.abs : (k = k.rect, B = B.rect, B = k.height !== B.height || k.width !== B.width), B && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && yx(
          M,
          Yt === 0 ? o : o + "_" + Yt,
          c
        ), T && (e.flags & 4) !== 0 || (Zn === null && (Zn = []), Zn.push(
          M,
          Yt === 0 ? a : a + "_" + Yt,
          n.memoizedProps
        )), Yt++;
      } else (n.tag !== 22 || n.memoizedState === null) && (n.tag === 30 && x ? e.flags |= n.flags & 32 : sf(
        e,
        n.child,
        o,
        a,
        c,
        d,
        x
      ) && (T = !0));
      n = n.sibling;
    }
    return T;
  }
  function Cy(e, n) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var o = e.memoizedProps, a = e.stateNode, c = Ri(o, a), d = Ei(o.default, o.update), x;
        x = e.memoizedState, e.memoizedState = null, a = e;
        var T = e.child;
        Yt = 0, c = sf(
          a,
          T,
          c,
          c,
          d,
          x,
          !1
        ), (e.flags & 4) !== 0 && c && Wr(e, o.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Cy(e);
      e = e.sibling;
    }
  }
  var _t = !1, Ge = !1, Wn = !1, cf = !1, _y = typeof WeakSet == "function" ? WeakSet : Set, wt = null, Jn = !1, oa = !1, qs = !1, uf = !1;
  function D1(e, n, o) {
    if (e = e.containerInfo, zf = sl, e = Th(e), Xu(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var c = a.getSelection && a.getSelection();
          if (c && c.rangeCount !== 0) {
            a = c.anchorNode;
            var d = c.anchorOffset, x = c.focusNode;
            c = c.focusOffset;
            try {
              a.nodeType, x.nodeType;
            } catch {
              a = null;
              break e;
            }
            var T = 0, M = -1, k = -1, B = 0, X = 0, I = e, V = null;
            t: for (; ; ) {
              for (var de; I !== a || d !== 0 && I.nodeType !== 3 || (M = T + d), I !== x || c !== 0 && I.nodeType !== 3 || (k = T + c), I.nodeType === 3 && (T += I.nodeValue.length), (de = I.firstChild) !== null; )
                V = I, I = de;
              for (; ; ) {
                if (I === e) break t;
                if (V === a && ++B === d && (M = T), V === x && ++X === c && (k = T), (de = I.nextSibling) !== null) break;
                I = V, V = I.parentNode;
              }
              I = de;
            }
            a = M === -1 || k === -1 ? null : { start: M, end: k };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for ($f = { focusedElem: e, selectionRange: a }, sl = !1, o = (o & 335544064) === o, wt = n, n = o ? 9270 : 1024; wt !== null; ) {
      if (e = wt, o && (a = e.deletions, a !== null))
        for (d = 0; d < a.length; d++)
          o && lf(a[d]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        o && vy(e), Ks(o);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && o && lf(a), Ks(o);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            o && vy(e), Ks(o);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & n) !== 0 && a !== null ? (a.return = e, wt = a) : (o && by(e), Ks(o));
      }
    }
    sn = null;
  }
  function Ks(e) {
    for (; wt !== null; ) {
      var n = wt, o = e, a = n.alternate, c = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((c & 1024) !== 0 && a !== null) {
            o = void 0, c = a.memoizedProps, a = a.memoizedState;
            var d = n.stateNode;
            try {
              var x = ir(
                n.type,
                c
              );
              o = d.getSnapshotBeforeUpdate(
                x,
                a
              ), d.__reactInternalSnapshotBeforeUpdate = o;
            } catch (T) {
              qe(n, n.return, T);
            }
          }
          break;
        case 3:
          if ((c & 1024) !== 0) {
            if (a = n.stateNode.containerInfo, o = a.nodeType, o === 9)
              Bf(a);
            else if (o === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Bf(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          o && a !== null && (o = Ri(
            a.memoizedProps,
            a.stateNode
          ), c = n.memoizedProps, c = Ei(c.default, c.update), c !== "none" && Gr(
            a,
            o,
            c,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((c & 1024) !== 0) throw Error(l(163));
      }
      if (a = n.sibling, a !== null) {
        a.return = n.return, wt = a;
        break;
      }
      wt = n.return;
    }
  }
  function wy(e, n, o) {
    var a = o.flags;
    switch (o.tag) {
      case 0:
      case 11:
      case 15:
        ei(e, o), a & 4 && na(5, o);
        break;
      case 1:
        if (ei(e, o), a & 4)
          if (e = o.stateNode, n === null)
            try {
              e.componentDidMount();
            } catch (x) {
              qe(o, o.return, x);
            }
          else {
            var c = ir(
              o.type,
              n.memoizedProps
            );
            n = n.memoizedState;
            try {
              e.componentDidUpdate(
                c,
                n,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (x) {
              qe(
                o,
                o.return,
                x
              );
            }
          }
        a & 64 && fy(o), a & 512 && Xn(o, o.return);
        break;
      case 3:
        if (ei(e, o), a & 64 && (e = o.updateQueue, e !== null)) {
          if (n = null, o.child !== null)
            switch (o.child.tag) {
              case 27:
              case 5:
                n = o.child.stateNode;
                break;
              case 1:
                n = o.child.stateNode;
            }
          try {
            tv(e, n);
          } catch (x) {
            qe(o, o.return, x);
          }
        }
        break;
      case 27:
        n === null && a & 4 && hy(o);
      case 26:
      case 5:
        ei(e, o), n === null && a & 4 && Jd(o), a & 512 && Xn(o, o.return);
        break;
      case 12:
        ei(e, o);
        break;
      case 31:
        ei(e, o), a & 4 && My(e, o);
        break;
      case 13:
        ei(e, o), a & 4 && Oy(e, o), a & 64 && (e = o.memoizedState, e !== null && (e = e.dehydrated, e !== null && (o = V1.bind(
          null,
          o
        ), _E(e, o))));
        break;
      case 22:
        if (a = o.memoizedState !== null || _t, !a) {
          var d = n !== null && n.memoizedState !== null || Ge;
          n = _t, c = Ge, _t = a, (Ge = d) && !c ? (a = 2, (o.subtreeFlags & 8772) !== 0 && (a |= 1), kn(
            e,
            o,
            a
          )) : ei(e, o), _t = n, Ge = c;
        }
        break;
      case 30:
        ei(e, o), a & 512 && Xn(o, o.return);
        break;
      case 7:
        a & 512 && Xn(o, o.return);
      default:
        ei(e, o);
    }
  }
  function df(e, n) {
    for (e = e.child; e !== null; )
      Ry(e, n), e = e.sibling;
  }
  function Ry(e, n) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var o = e.stateNode;
          if (n) {
            var a = o.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var c = e.stateNode, d = e.memoizedProps.style, x = d != null && d.hasOwnProperty("display") ? d.display : null;
            c.style.display = x == null || typeof x == "boolean" ? "" : ("" + x).trim();
          }
        } catch (M) {
          qe(e, e.return, M);
        }
        ff(e, n);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = n ? "" : e.memoizedProps, Ve = !0;
        } catch (M) {
          qe(e, e.return, M);
        }
        break;
      case 18:
        try {
          var T = e.stateNode;
          n ? vx(T, !0) : vx(e.stateNode, !1);
        } catch (M) {
          qe(e, e.return, M);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && df(e, n);
        break;
      default:
        df(e, n);
    }
  }
  function ff(e, n) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var o = e, a = n;
          switch (o.tag) {
            case 4:
              Ry(o, a);
              break e;
            case 22:
              o.memoizedState === null && ff(o, a);
              break e;
            default:
              ff(o, a);
          }
        }
        e = e.sibling;
      }
  }
  function Ey(e) {
    var n = e.alternate;
    n !== null && (e.alternate = null, Ey(n)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (n = e.stateNode, n !== null && Wa(n)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var et = null, Xt = !1;
  function In(e, n, o) {
    for (o = o.child; o !== null; )
      Ty(e, n, o), o = o.sibling;
  }
  function Ty(e, n, o) {
    if (nn && typeof nn.onCommitFiberUnmount == "function")
      try {
        nn.onCommitFiberUnmount(Tl, o);
      } catch {
      }
    switch (o.tag) {
      case 26:
        Ge || At(o, n), In(
          e,
          n,
          o
        ), o.memoizedState ? o.memoizedState.count-- : o.stateNode && !Ge && (o = o.stateNode, o.parentNode.removeChild(o));
        break;
      case 27:
        Ge || At(o, n), ia(o);
        var a = et, c = Xt;
        So(o.type) && (et = o.stateNode, Xt = !1), In(
          e,
          n,
          o
        ), Ax(
          o.stateNode,
          o.type,
          o.memoizedProps
        ), et = a, Xt = c;
        break;
      case 5:
        Ge || At(o, n), ia(o);
      case 6:
        if (o.tag === 6 && ia(o), a = et, c = Xt, et = null, In(
          e,
          n,
          o
        ), et = a, Xt = c, et !== null)
          if (Xt)
            try {
              (et.nodeType === 9 ? et.body : et.nodeName === "HTML" ? et.ownerDocument.body : et).removeChild(o.stateNode), Ve = !0;
            } catch (d) {
              qe(
                o,
                n,
                d
              );
            }
          else
            try {
              et.removeChild(o.stateNode), Ve = !0;
            } catch (d) {
              qe(
                o,
                n,
                d
              );
            }
        break;
      case 18:
        et !== null && (Xt ? (e = et, hx(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          o.stateNode
        ), cl(e)) : hx(et, o.stateNode));
        break;
      case 4:
        a = et, c = Xt, et = o.stateNode.containerInfo, Xt = !0, In(
          e,
          n,
          o
        ), et = a, Xt = c;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        mo(2, o, n), Ge || mo(4, o, n), In(
          e,
          n,
          o
        );
        break;
      case 1:
        Ge || (At(o, n), a = o.stateNode, typeof a.componentWillUnmount == "function" && py(
          o,
          n,
          a
        )), In(
          e,
          n,
          o
        );
        break;
      case 21:
        In(
          e,
          n,
          o
        );
        break;
      case 22:
        Ge = (a = Ge) || o.memoizedState !== null, In(
          e,
          n,
          o
        ), Ge = a;
        break;
      case 30:
        At(o, n), In(
          e,
          n,
          o
        );
        break;
      case 7:
        Ge || At(o, n), In(
          e,
          n,
          o
        );
        break;
      default:
        In(
          e,
          n,
          o
        );
    }
  }
  function My(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        cl(e);
      } catch (o) {
        qe(n, n.return, o);
      }
    }
  }
  function Oy(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        cl(e);
      } catch (o) {
        qe(n, n.return, o);
      }
  }
  function A1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var n = e.stateNode;
        return n === null && (n = e.stateNode = new _y()), n;
      case 22:
        return e = e.stateNode, n = e._retryCache, n === null && (n = e._retryCache = new _y()), n;
      default:
        throw Error(l(435, e.tag));
    }
  }
  function Ys(e, n) {
    var o = A1(e);
    n.forEach(function(a) {
      if (!o.has(a)) {
        o.add(a);
        var c = B1.bind(null, e, a);
        a.then(c, c);
      }
    });
  }
  function Gt(e, n, o) {
    var a = n.deletions;
    if (a !== null)
      for (var c = 0; c < a.length; c++) {
        var d = a[c], x = e, T = n, M = T;
        e: for (; M !== null; ) {
          switch (M.tag) {
            case 27:
              if (So(M.type)) {
                et = M.stateNode, Xt = !1;
                break e;
              }
              break;
            case 5:
              et = M.stateNode, Xt = !1;
              break e;
            case 3:
            case 4:
              et = M.stateNode.containerInfo, Xt = !0;
              break e;
          }
          M = M.return;
        }
        if (et === null) throw Error(l(160));
        Ty(x, T, d), et = null, Xt = !1, x = d.alternate, x !== null && (x.return = null), d.return = null;
      }
    if (n.subtreeFlags & 13886)
      for (n = n.child; n !== null; )
        Dy(n, e, o), n = n.sibling;
  }
  var Un = null;
  function Dy(e, n, o) {
    var a = e.alternate, c = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (c & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var d = 0; d < a.length; d++) {
            var x = a[d];
            x.ref.impl = x.nextImpl;
          }
        Gt(n, e, o), Ft(e), c & 4 && (mo(3, e, e.return), na(3, e), mo(5, e, e.return));
        break;
      case 1:
        Gt(n, e, o), Ft(e), c & 512 && (Ge || a === null || At(a, a.return)), c & 64 && _t && (e = e.updateQueue, e !== null && (n = e.callbacks, n !== null && (o = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = o === null ? n : o.concat(n))));
        break;
      case 26:
        if (d = Un, Gt(n, e, o), Ft(e), c & 512 && (Ge || a === null || At(a, a.return)), c & 4)
          if (c = a !== null ? a.memoizedState : null, o = e.memoizedState, a === null)
            if (o === null)
              if (e.stateNode === null)
                if (_t)
                  e.stateNode = px(
                    e.type,
                    e.memoizedProps,
                    n.containerInfo,
                    e
                  );
                else {
                  e: {
                    n = e.type, o = e.memoizedProps, c = d.ownerDocument || d;
                    t: switch (n) {
                      case "title":
                        a = c.getElementsByTagName("title")[0], (!a || a[Dl] || a[Tt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = c.createElement(n), c.head.insertBefore(
                          a,
                          c.querySelector("head > title")
                        )), Nt(a, n, o), a[Tt] = e, St(a), n = a;
                        break e;
                      case "link":
                        if (d = Ix(
                          "link",
                          "href",
                          c
                        ).get(n + (o.href || ""))) {
                          for (x = 0; x < d.length; x++)
                            if (a = d[x], a.getAttribute("href") === (o.href == null || o.href === "" ? null : o.href) && a.getAttribute("rel") === (o.rel == null ? null : o.rel) && a.getAttribute("title") === (o.title == null ? null : o.title) && a.getAttribute("crossorigin") === (o.crossOrigin == null ? null : o.crossOrigin)) {
                              d.splice(x, 1);
                              break t;
                            }
                        }
                        a = c.createElement(n), Nt(a, n, o), c.head.appendChild(a);
                        break;
                      case "meta":
                        if (d = Ix(
                          "meta",
                          "content",
                          c
                        ).get(n + (o.content || ""))) {
                          for (x = 0; x < d.length; x++)
                            if (a = d[x], a.getAttribute("content") === (o.content == null ? null : "" + o.content) && a.getAttribute("name") === (o.name == null ? null : o.name) && a.getAttribute("property") === (o.property == null ? null : o.property) && a.getAttribute("http-equiv") === (o.httpEquiv == null ? null : o.httpEquiv) && a.getAttribute("charset") === (o.charSet == null ? null : o.charSet)) {
                              d.splice(x, 1);
                              break t;
                            }
                        }
                        a = c.createElement(n), Nt(a, n, o), c.head.appendChild(a);
                        break;
                      default:
                        throw Error(l(468, n));
                    }
                    a[Tt] = e, St(a), n = a;
                  }
                  e.stateNode = n;
                }
              else
                _t || Zf(d, e.type, e.stateNode);
            else
              e.stateNode = $x(
                d,
                o,
                e.memoizedProps
              );
          else
            c !== o ? (c === null ? (n = a.stateNode, n === null || Ge || n.parentNode.removeChild(n)) : c.count--, o === null ? _t || Zf(d, e.type, e.stateNode) : $x(d, o, e.memoizedProps)) : o === null && e.stateNode !== null && ef(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Gt(n, e, o), Ft(e), c & 512 && (Ge || a === null || At(a, a.return)), a !== null && c & 4 && ef(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (d = Wn, Wn = !1, Gt(n, e, o), Wn = d, Ft(e), c & 512 && (Ge || a === null || At(a, a.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            Er(n, ""), Ve = !0;
          } catch (B) {
            qe(e, e.return, B);
          }
        }
        c & 4 && e.stateNode != null && (n = e.memoizedProps, ef(
          e,
          n,
          a !== null ? a.memoizedProps : n
        )), c & 1024 && (cf = !0);
        break;
      case 6:
        if (Gt(n, e, o), Ft(e), c & 4) {
          if (e.stateNode === null)
            throw Error(l(162));
          n = e.memoizedProps, o = e.stateNode;
          try {
            o.nodeValue = n, Ve = !0;
          } catch (B) {
            qe(e, e.return, B);
          }
        }
        break;
      case 3:
        if (Ve = !1, cc = null, d = Un, Un = pa(n.containerInfo), Gt(n, e, o), Un = d, Ft(e), c & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            cl(n.containerInfo);
          } catch (B) {
            qe(e, e.return, B);
          }
        cf && (cf = !1, Ay(e)), Ve = !1;
        break;
      case 4:
        c = Wn, Wn = _t, a = Qg(), d = Un, Un = pa(
          e.stateNode.containerInfo
        ), Gt(n, e, o), Ft(e), Un = d, Ve && oa && (qs = !0), Ve = a, Wn = c;
        break;
      case 12:
        Gt(n, e, o), Ft(e);
        break;
      case 31:
        Gt(n, e, o), Ft(e), c & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Ys(e, n)));
        break;
      case 13:
        Gt(n, e, o), Ft(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Qs = tn()), c & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Ys(e, n)));
        break;
      case 22:
        d = e.memoizedState !== null, x = a !== null && a.memoizedState !== null;
        var T = _t, M = Ge, k = Wn;
        _t = T || d, Wn = k || d, Ge = M || x, Gt(n, e, o), Ge = M, Wn = k, _t = T, Ft(e), c & 8192 && (n = e.stateNode, n._visibility = d ? n._visibility & -2 : n._visibility | 1, !d || a === null || x || _t || Ge || (n = x || Ge, o = _t, a = Ge, _t = d || _t, Ge = n, go(e, 2), _t = o, Ge = a), !d && Wn || df(e, d)), c & 4 && (n = e.updateQueue, n !== null && (o = n.retryQueue, o !== null && (n.retryQueue = null, Ys(e, o))));
        break;
      case 19:
        Gt(n, e, o), Ft(e), c & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Ys(e, n)));
        break;
      case 30:
        c & 512 && (Ge || a === null || At(a, a.return)), c = Qg(), d = oa, x = (o & 335544064) === o, T = e.memoizedProps, oa = x && Ei(
          T.default,
          T.update
        ) !== "none", Gt(n, e, o), Ft(e), x && a !== null && Ve && (e.flags |= 4), oa = d, Ve = c;
        break;
      case 21:
        break;
      case 7:
        c & 512 && (Ge || a === null || At(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        Gt(n, e, o), Ft(e);
    }
  }
  function Ft(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        for (var o, a = e.return; a !== null; ) {
          if (gy(a)) {
            o = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var c = e.return; c !== null; ) {
          if (Wd(c)) {
            var d = c.stateNode;
            a === null ? a = [d] : a.push(d);
          }
          if (Qd(c)) break;
          c = c.return;
        }
        var x = a;
        if (o == null) throw Error(l(160));
        switch (o.tag) {
          case 27:
            var T = o.stateNode, M = tf(e);
            Vs(
              e,
              M,
              T,
              x
            );
            break;
          case 5:
            var k = o.stateNode;
            o.flags & 32 && (Er(k, ""), o.flags &= -33);
            var B = tf(e);
            Vs(
              e,
              B,
              k,
              x
            );
            break;
          case 3:
          case 4:
            var X = o.stateNode.containerInfo, I = tf(e);
            nf(
              e,
              I,
              X,
              x
            );
            break;
          default:
            throw Error(l(161));
        }
      } catch (V) {
        qe(e, e.return, V);
      }
      e.flags &= -3;
    }
    n & 4096 && (e.flags &= -4097);
  }
  function Ay(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var n = e;
        Ay(n), n.tag === 5 && n.flags & 1024 && (n = n.stateNode, sl = !0, n.reset(), sl = !1), e = e.sibling;
      }
  }
  function Fr(e, n) {
    if (n.subtreeFlags & 9270)
      for (n = n.child; n !== null; )
        Ny(n, e), n = n.sibling;
    else Cy(n);
  }
  function Ny(e, n) {
    var o = e.alternate;
    if (o === null) of(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (uf = Jn = !1, yy(), Fr(n, e), !Jn && !qs) {
            if (e = Zn, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                o = e[a];
                var c = e[a + 1];
                xx(o, e[a + 2]), o = o.ownerDocument.documentElement, o !== null && o.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + c + ")"
                  }
                );
              }
            e = n.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), uf = !0;
          }
          Zn = null;
          break;
        case 5:
          Fr(n, e);
          break;
        case 4:
          a = Jn, Jn = !1, Fr(n, e), Jn && (qs = !0), Jn = a;
          break;
        case 22:
          e.memoizedState === null && (o.memoizedState !== null ? of(e, !1) : Fr(n, e));
          break;
        case 30:
          a = Jn, c = yy(), Jn = !1, Fr(n, e), Jn && (e.flags |= 4);
          var d = e.memoizedProps, x = e.stateNode;
          n = Ri(d, x), x = Ri(o.memoizedProps, x);
          var T = Ei(d.default, d.update);
          T === "none" ? n = !1 : (d = o.memoizedState, o.memoizedState = null, o = e.child, Yt = 0, n = sf(
            e,
            o,
            n,
            x,
            T,
            d,
            !0
          ), Yt !== (d === null ? 0 : d.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && n ? (Wr(
            e,
            e.memoizedProps.onUpdate
          ), Zn = c) : c !== null && (c.push.apply(c, Zn), Zn = c), Jn = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Fr(n, e);
      }
  }
  function ei(e, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; )
        wy(e, n.alternate, n), n = n.sibling;
  }
  function go(e, n) {
    for (e = e.child; e !== null; ) {
      var o = e, a = n;
      switch (o.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          mo(4, o, o.return), go(
            o,
            a
          );
          break;
        case 1:
          At(o, o.return);
          var c = o.stateNode;
          typeof c.componentWillUnmount == "function" && py(
            o,
            o.return,
            c
          ), go(
            o,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Ax(
            o.stateNode,
            o.type,
            o.memoizedProps
          );
        case 5:
          At(o, o.return), o.tag !== 5 && o.tag !== 27 || ia(o), go(
            o,
            a
          );
          break;
        case 6:
          ia(o);
          break;
        case 26:
          At(o, o.return), c = o.stateNode, o.memoizedState !== null || c === null || Ge || c.parentNode.removeChild(c), go(
            o,
            a
          );
          break;
        case 22:
          o.memoizedState === null && go(
            o,
            a
          );
          break;
        case 30:
          At(o, o.return), go(
            o,
            a
          );
          break;
        case 7:
          At(o, o.return);
        default:
          go(
            o,
            a
          );
      }
      e = e.sibling;
    }
  }
  function kn(e, n, o) {
    for (o = (n.subtreeFlags & 8772) !== 0 ? o : o & -2, n = n.child; n !== null; ) {
      var a = n.alternate, c = e, d = n, x = d.flags, T = (o & 1) !== 0;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          kn(
            c,
            d,
            o
          ), na(4, d);
          break;
        case 1:
          if (kn(
            c,
            d,
            o
          ), a = d, c = a.stateNode, typeof c.componentDidMount == "function")
            try {
              c.componentDidMount();
            } catch (B) {
              qe(a, a.return, B);
            }
          if (a = d, c = a.updateQueue, c !== null) {
            var M = a.stateNode;
            try {
              var k = c.shared.hiddenCallbacks;
              if (k !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < k.length; c++)
                  ev(k[c], M);
            } catch (B) {
              qe(a, a.return, B);
            }
          }
          T && x & 64 && fy(d), Xn(d, d.return);
          break;
        case 27:
          (o & 2) !== 0 && hy(d);
        case 5:
          d.tag !== 5 && d.tag !== 27 || my(d), kn(
            c,
            d,
            o
          ), T && a === null && x & 4 && Jd(d), Xn(d, d.return);
          break;
        case 6:
          my(d);
          break;
        case 26:
          M = d.stateNode, d.memoizedState !== null || M === null || _t || Zf(
            pa(M.ownerDocument),
            d.type,
            M
          ), kn(
            c,
            d,
            o
          ), T && a === null && x & 4 && Jd(d), Xn(d, d.return);
          break;
        case 12:
          kn(
            c,
            d,
            o
          );
          break;
        case 31:
          kn(
            c,
            d,
            o
          ), T && x & 4 && My(c, d);
          break;
        case 13:
          kn(
            c,
            d,
            o
          ), T && x & 4 && Oy(c, d);
          break;
        case 22:
          d.memoizedState === null && kn(
            c,
            d,
            o
          ), Xn(d, d.return);
          break;
        case 30:
          kn(
            c,
            d,
            o
          ), Xn(d, d.return);
          break;
        case 7:
          Xn(d, d.return);
        default:
          kn(
            c,
            d,
            o
          );
      }
      n = n.sibling;
    }
  }
  function pf(e, n) {
    var o = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (o = e.memoizedState.cachePool.pool), e = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (e = n.memoizedState.cachePool.pool), e !== o && (e != null && e.refCount++, o != null && Bl(o));
  }
  function mf(e, n) {
    e = null, n.alternate !== null && (e = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== e && (n.refCount++, e != null && Bl(e));
  }
  function _n(e, n, o, a) {
    var c = (o & 335544064) === o;
    if (n.subtreeFlags & (c ? 10262 : 10256))
      for (n = n.child; n !== null; )
        jy(
          e,
          n,
          o,
          a
        ), n = n.sibling;
    else c && Sy(n);
  }
  function jy(e, n, o, a) {
    var c = (o & 335544064) === o;
    c && n.alternate === null && n.return !== null && n.return.alternate !== null && Fs(n);
    var d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        _n(
          e,
          n,
          o,
          a
        ), d & 2048 && na(9, n);
        break;
      case 1:
        _n(
          e,
          n,
          o,
          a
        );
        break;
      case 3:
        _n(
          e,
          n,
          o,
          a
        ), c && uf && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), d & 2048 && (d = null, n.alternate !== null && (d = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== d && (n.refCount++, d != null && Bl(d)));
        break;
      case 12:
        if (d & 2048) {
          _n(
            e,
            n,
            o,
            a
          ), d = n.stateNode;
          try {
            var x = n.memoizedProps, T = x.id, M = x.onPostCommit;
            typeof M == "function" && M(
              T,
              n.alternate === null ? "mount" : "update",
              d.passiveEffectDuration,
              -0
            );
          } catch (k) {
            qe(n, n.return, k);
          }
        } else
          _n(
            e,
            n,
            o,
            a
          );
        break;
      case 31:
        _n(
          e,
          n,
          o,
          a
        );
        break;
      case 13:
        _n(
          e,
          n,
          o,
          a
        );
        break;
      case 23:
        break;
      case 22:
        x = n.stateNode, T = n.alternate, n.memoizedState !== null ? (c && T !== null && T.memoizedState === null && Fs(T), x._visibility & 2 ? _n(
          e,
          n,
          o,
          a
        ) : ra(
          e,
          n
        )) : (c && T !== null && T.memoizedState !== null && Fs(n), x._visibility & 2 ? _n(
          e,
          n,
          o,
          a
        ) : (x._visibility |= 2, qr(
          e,
          n,
          o,
          a,
          (n.subtreeFlags & 10256) !== 0 || !1
        ))), d & 2048 && pf(T, n);
        break;
      case 24:
        _n(
          e,
          n,
          o,
          a
        ), d & 2048 && mf(n.alternate, n);
        break;
      case 30:
        c && (d = n.alternate, d !== null && (Qn(d.child, !0), Qn(n.child, !0))), _n(
          e,
          n,
          o,
          a
        );
        break;
      default:
        _n(
          e,
          n,
          o,
          a
        );
    }
  }
  function qr(e, n, o, a, c) {
    for (c = c && ((n.subtreeFlags & 10256) !== 0 || !1), n = n.child; n !== null; ) {
      var d = e, x = n, T = o, M = a, k = x.flags;
      switch (x.tag) {
        case 0:
        case 11:
        case 15:
          qr(
            d,
            x,
            T,
            M,
            c
          ), na(8, x);
          break;
        case 23:
          break;
        case 22:
          var B = x.stateNode;
          x.memoizedState !== null ? B._visibility & 2 ? qr(
            d,
            x,
            T,
            M,
            c
          ) : ra(
            d,
            x
          ) : (B._visibility |= 2, qr(
            d,
            x,
            T,
            M,
            c
          )), c && k & 2048 && pf(
            x.alternate,
            x
          );
          break;
        case 24:
          qr(
            d,
            x,
            T,
            M,
            c
          ), c && k & 2048 && mf(x.alternate, x);
          break;
        default:
          qr(
            d,
            x,
            T,
            M,
            c
          );
      }
      n = n.sibling;
    }
  }
  function ra(e, n) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) {
        var o = e, a = n, c = a.flags;
        switch (a.tag) {
          case 22:
            ra(o, a), c & 2048 && pf(
              a.alternate,
              a
            );
            break;
          case 24:
            ra(o, a), c & 2048 && mf(a.alternate, a);
            break;
          default:
            ra(o, a);
        }
        n = n.sibling;
      }
  }
  var or = 8192;
  function rr(e, n, o) {
    if (e.subtreeFlags & or)
      for (e = e.child; e !== null; )
        Py(
          e,
          n,
          o
        ), e = e.sibling;
  }
  function Py(e, n, o) {
    switch (e.tag) {
      case 26:
        rr(
          e,
          n,
          o
        ), e.flags & or && (e.memoizedState !== null ? IE(
          o,
          Un,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (n & 335544128) === n && Hx(o, e)));
        break;
      case 5:
        rr(
          e,
          n,
          o
        ), e.flags & or && (e = e.stateNode, (n & 335544128) === n && Hx(o, e));
        break;
      case 3:
      case 4:
        var a = Un;
        Un = pa(e.stateNode.containerInfo), rr(
          e,
          n,
          o
        ), Un = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = or, or = 16777216, rr(
          e,
          n,
          o
        ), or = a) : rr(
          e,
          n,
          o
        ));
        break;
      case 30:
        if ((e.flags & or) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var c = e.stateNode;
          c.paired = null, sn === null && (sn = /* @__PURE__ */ new Map()), sn.set(a, c);
        }
        rr(
          e,
          n,
          o
        );
        break;
      default:
        rr(
          e,
          n,
          o
        );
    }
  }
  function zy(e) {
    var n = e.alternate;
    if (n !== null && (e = n.child, e !== null)) {
      n.child = null;
      do
        n = e.sibling, e.sibling = null, e = n;
      while (e !== null);
    }
  }
  function la(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var o = 0; o < n.length; o++) {
          var a = n[o];
          wt = a, Iy(
            a,
            e
          );
        }
      zy(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        $y(e), e = e.sibling;
  }
  function $y(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        la(e), e.flags & 2048 && mo(9, e, e.return);
        break;
      case 3:
        la(e);
        break;
      case 12:
        la(e);
        break;
      case 22:
        var n = e.stateNode;
        e.memoizedState !== null && n._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (n._visibility &= -3, Xs(e)) : la(e);
        break;
      default:
        la(e);
    }
  }
  function Xs(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var o = 0; o < n.length; o++) {
          var a = n[o];
          wt = a, Iy(
            a,
            e
          );
        }
      zy(e);
    }
    for (e = e.child; e !== null; ) {
      switch (n = e, n.tag) {
        case 0:
        case 11:
        case 15:
          mo(8, n, n.return), Xs(n);
          break;
        case 22:
          o = n.stateNode, o._visibility & 2 && (o._visibility &= -3, Xs(n));
          break;
        default:
          Xs(n);
      }
      e = e.sibling;
    }
  }
  function Iy(e, n) {
    for (; wt !== null; ) {
      var o = wt;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          mo(8, o, n);
          break;
        case 23:
        case 22:
          if (o.memoizedState !== null && o.memoizedState.cachePool !== null) {
            var a = o.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Bl(o.memoizedState.cache);
      }
      if (a = o.child, a !== null) a.return = o, wt = a;
      else
        e: for (o = e; wt !== null; ) {
          a = wt;
          var c = a.sibling, d = a.return;
          if (Ey(a), a === o) {
            wt = null;
            break e;
          }
          if (c !== null) {
            c.return = d, wt = c;
            break e;
          }
          wt = d;
        }
    }
  }
  var N1 = {
    getCacheForType: function(e) {
      var n = Mt(ft), o = n.data.get(e);
      return o === void 0 && (o = e(), n.data.set(e, o)), o;
    },
    cacheSignal: function() {
      return Mt(ft).controller.signal;
    }
  }, j1 = typeof WeakMap == "function" ? WeakMap : Map, Be = 0, Ze = null, $e = null, ke = 0, Fe = 0, cn = null, ho = !1, Kr = !1, gf = !1, zi = 0, lt = 0, vo = 0, lr = 0, Zs = 0, un = 0, Yr = 0, aa = null, Zt = null, hf = !1, Qs = 0, Uy = 0, Ws = 1 / 0, Js = null, yo = null, it = 0, Ln = null, ar = null, ti = 0, vf = 0, yf = null, ky = null, Xr = null, Zr = null, Qr = null, sa = 0, ec = null;
  function dn() {
    return (Be & 2) !== 0 && ke !== 0 ? ke & -ke : se.T !== null ? Mf() : Vg();
  }
  function Ly() {
    if (un === 0)
      if ((ke & 536870912) === 0 || Pe) {
        var e = Ya;
        Ya <<= 1, (Ya & 3932160) === 0 && (Ya = 262144), un = e;
      } else un = 536870912;
    return e = Ot.current, e !== null && (e.flags |= 32), un;
  }
  function Wr(e, n) {
    if (n != null) {
      var o = e.stateNode, a = o.ref;
      a === null && (a = o.ref = bx(
        Ri(e.memoizedProps, o)
      )), Zr === null && (Zr = []), Zr.push(n.bind(null, a));
    }
  }
  function Qt(e, n, o) {
    (e === Ze && (Fe === 2 || Fe === 9) || e.cancelPendingCommit !== null) && (Jr(e, 0), xo(
      e,
      ke,
      un,
      !1
    )), Ol(e, o), ((Be & 2) === 0 || e !== Ze) && (e === Ze && ((Be & 2) === 0 && (lr |= o), lt === 4 && xo(
      e,
      ke,
      un,
      !1
    )), ni(e));
  }
  function Hy(e, n, o) {
    if ((Be & 6) !== 0) throw Error(l(327));
    var a = !o && (n & 127) === 0 && (n & e.expiredLanes) === 0 || Ml(e, n), c = a ? $1(e, n) : bf(e, n, !0), d = a;
    do {
      if (c === 0) {
        Kr && !a && xo(e, n, 0, !1);
        break;
      } else {
        if (o = e.current.alternate, d && !P1(o)) {
          c = bf(e, n, !1), d = !1;
          continue;
        }
        if (c === 2) {
          if (d = n, e.errorRecoveryDisabledLanes & d)
            var x = 0;
          else
            x = e.pendingLanes & -536870913, x = x !== 0 ? x : x & 536870912 ? 536870912 : 0;
          if (x !== 0) {
            n = x;
            e: {
              var T = e;
              c = aa;
              var M = T.current.memoizedState.isDehydrated;
              if (M && (Jr(T, x).flags |= 256), x = bf(
                T,
                x,
                !1
              ), x !== 2 && x !== 6) {
                if (gf && !M) {
                  T.errorRecoveryDisabledLanes |= d, lr |= d, c = 4;
                  break e;
                }
                d = Zt, Zt = c, d !== null && (Zt === null ? Zt = d : Zt.push.apply(
                  Zt,
                  d
                ));
              }
              c = x;
            }
            if (d = !1, c !== 2) continue;
          }
        }
        if (c === 1) {
          Jr(e, 0), xo(e, n, 0, !0);
          break;
        }
        e: {
          switch (a = e, d = c, d) {
            case 0:
            case 1:
              throw Error(l(345));
            case 4:
              if ((n & 4194048) !== n && (n & 62914560) !== n)
                break;
            case 6:
              xo(
                a,
                n,
                un,
                !ho
              );
              break e;
            case 2:
              Zt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(l(329));
          }
          if ((n & 62914560) === n && (c = Qs + 300 - tn(), 10 < c)) {
            if (xo(
              a,
              n,
              un,
              !ho
            ), Za(a, 0, !0) !== 0) break e;
            ti = n, a.timeoutHandle = kf(
              Vy.bind(
                null,
                a,
                o,
                Zt,
                Js,
                hf,
                n,
                un,
                lr,
                Yr,
                ho,
                d,
                "Throttled",
                -0,
                0
              ),
              c
            );
            break e;
          }
          Vy(
            a,
            o,
            Zt,
            Js,
            hf,
            n,
            un,
            lr,
            Yr,
            ho,
            d,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ni(e);
  }
  function Vy(e, n, o, a, c, d, x, T, M, k, B, X, I, V) {
    e.timeoutHandle = -1;
    var de = n.subtreeFlags, xe = (d & 335544064) === d;
    if (X = null, (xe || de & 8192 || (de & 16785408) === 16785408) && (X = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: qn
    }, sn = null, Py(
      n,
      d,
      X
    ), xe && (de = X, xe = e.containerInfo, xe = (xe.nodeType === 9 ? xe : xe.ownerDocument).__reactViewTransition, xe != null && (de.count++, de.waitingForViewTransition = !0, de = ha.bind(de), xe.finished.then(de, de))), de = (d & 62914560) === d ? Qs - tn() : (d & 4194048) === d ? Uy - tn() : 0, de = UE(
      X,
      de
    ), de !== null)) {
      ti = d, e.cancelPendingCommit = de(
        Zy.bind(
          null,
          e,
          n,
          d,
          o,
          a,
          c,
          x,
          T,
          M,
          k,
          B,
          X,
          null,
          I,
          V
        )
      ), xo(e, d, x, !k);
      return;
    }
    Zy(
      e,
      n,
      d,
      o,
      a,
      c,
      x,
      T,
      M,
      k,
      B,
      X
    );
  }
  function P1(e) {
    for (var n = e; ; ) {
      var o = n.tag;
      if ((o === 0 || o === 11 || o === 15) && n.flags & 16384 && (o = n.updateQueue, o !== null && (o = o.stores, o !== null)))
        for (var a = 0; a < o.length; a++) {
          var c = o[a], d = c.getSnapshot;
          c = c.value;
          try {
            if (!ln(d(), c)) return !1;
          } catch {
            return !1;
          }
        }
      if (o = n.child, n.subtreeFlags & 16384 && o !== null)
        o.return = n, n = o;
      else {
        if (n === e) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === e) return !0;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
    }
    return !0;
  }
  function xo(e, n, o, a) {
    n = Ig(e, n), n &= ~Zs, n &= ~lr, e.suspendedLanes |= n, e.pingedLanes &= ~n, a && (e.warmLanes |= n), a = e.expirationTimes;
    for (var c = n; 0 < c; ) {
      var d = 31 - on(c), x = 1 << d;
      a[d] = -1, c &= ~x;
    }
    o !== 0 && kg(e, o, n);
  }
  function tc() {
    return (Be & 6) === 0 ? (ca(0), !1) : !0;
  }
  function xf() {
    if ($e !== null) {
      if (Fe === 0)
        var e = $e.return;
      else
        e = $e, Oi = Yo = null, Ed(e), kr = null, ql = 0, e = $e;
      for (; e !== null; )
        dy(e.alternate, e), e = e.return;
      $e = null;
    }
  }
  function Jr(e, n) {
    var o = e.timeoutHandle;
    return o !== -1 && (e.timeoutHandle = -1, oE(o)), o = e.cancelPendingCommit, o !== null && (e.cancelPendingCommit = null, o()), ti = 0, xf(), Ze = e, $e = o = Ti(e.current, null), ke = n, Fe = 0, cn = null, ho = !1, Kr = Ml(e, n), gf = !1, Yr = un = Zs = lr = vo = lt = 0, Zt = aa = null, hf = !1, zi = Ig(e, n), cs(), o;
  }
  function By(e, n) {
    Ne = null, se.H = Ps, n === Ur || n === bs ? (n = Zh(), Fe = 3) : n === pd ? (n = Zh(), Fe = 4) : Fe = n === Hd ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, cn = n, $e === null && (lt = 1, zs(
      e,
      xn(n, e.current)
    ));
  }
  function Gy() {
    var e = Ot.current;
    return e === null ? !0 : (ke & 4194048) === ke ? Ut === null : (ke & 62914560) === ke || (ke & 536870912) !== 0 ? e === Ut : !1;
  }
  function Fy() {
    var e = se.H;
    return se.H = Ps, e === null ? Ps : e;
  }
  function qy() {
    var e = se.A;
    return se.A = N1, e;
  }
  function nc() {
    lt = 4, ho || (ke & 4194048) !== ke && Ot.current !== null || (Kr = !0), (vo & 134217727) === 0 && (lr & 134217727) === 0 || Ze === null || xo(
      Ze,
      ke,
      un,
      !1
    );
  }
  function bf(e, n, o) {
    var a = Be;
    Be |= 2;
    var c = Fy(), d = qy();
    (Ze !== e || ke !== n) && (Js = null, Jr(e, n)), n = !1;
    var x = lt;
    e: do
      try {
        if (Fe !== 0 && $e !== null) {
          var T = $e, M = cn;
          switch (Fe) {
            case 8:
              xf(), x = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Ot.current === null && (n = !0);
              var k = Fe;
              if (Fe = 0, cn = null, el(e, T, M, k), o && Kr) {
                x = 0;
                break e;
              }
              break;
            default:
              k = Fe, Fe = 0, cn = null, el(e, T, M, k);
          }
        }
        z1(), x = lt;
        break;
      } catch (B) {
        By(e, B);
      }
    while (!0);
    return n && e.shellSuspendCounter++, Oi = Yo = null, Be = a, se.H = c, se.A = d, $e === null && (Ze = null, ke = 0, cs()), x;
  }
  function z1() {
    for (; $e !== null; ) Ky($e);
  }
  function $1(e, n) {
    var o = Be;
    Be |= 2;
    var a = Fy(), c = qy();
    Ze !== e || ke !== n ? (Js = null, Ws = tn() + 500, Jr(e, n)) : Kr = Ml(
      e,
      n
    );
    e: do
      try {
        if (Fe !== 0 && $e !== null) {
          n = $e;
          var d = cn;
          t: switch (Fe) {
            case 1:
              Fe = 0, cn = null, el(e, n, d, 1);
              break;
            case 2:
            case 9:
              if (Yh(d)) {
                Fe = 0, cn = null, Yy(n);
                break;
              }
              n = function() {
                Fe !== 2 && Fe !== 9 || Ze !== e || (Fe = 7), ni(e);
              }, d.then(n, n);
              break e;
            case 3:
              Fe = 7;
              break e;
            case 4:
              Fe = 5;
              break e;
            case 7:
              Yh(d) ? (Fe = 0, cn = null, Yy(n)) : (Fe = 0, cn = null, el(e, n, d, 7));
              break;
            case 5:
              var x = null;
              switch ($e.tag) {
                case 26:
                  x = $e.memoizedState;
                case 5:
                case 27:
                  var T = $e;
                  if (x ? kx(x) : T.stateNode.complete) {
                    Fe = 0, cn = null;
                    var M = T.sibling;
                    if (M !== null) $e = M;
                    else {
                      var k = T.return;
                      k !== null ? ($e = k, ic(k)) : $e = null;
                    }
                    break t;
                  }
              }
              Fe = 0, cn = null, el(e, n, d, 5);
              break;
            case 6:
              Fe = 0, cn = null, el(e, n, d, 6);
              break;
            case 8:
              xf(), lt = 6;
              break e;
            default:
              throw Error(l(462));
          }
        }
        I1();
        break;
      } catch (B) {
        By(e, B);
      }
    while (!0);
    return Oi = Yo = null, se.H = a, se.A = c, Be = o, $e !== null ? 0 : (Ze = null, ke = 0, cs(), lt);
  }
  function I1() {
    for (; $e !== null && !eR(); )
      Ky($e);
  }
  function Ky(e) {
    var n = cy(e.alternate, e, zi);
    e.memoizedProps = e.pendingProps, n === null ? ic(e) : $e = n;
  }
  function Yy(e) {
    var n = e, o = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = ny(
          o,
          n,
          n.pendingProps,
          n.type,
          void 0,
          ke
        );
        break;
      case 11:
        n = ny(
          o,
          n,
          n.pendingProps,
          n.type.render,
          n.ref,
          ke
        );
        break;
      case 5:
        Ed(n);
        var a = n;
        a === Ct && (Pe ? (gs(a), a.tag === 5 && a.stateNode != null && (Qe = a.stateNode)) : (gs(a), Pe = !0));
      default:
        dy(o, n), n = $e = Ih(n, zi), n = cy(o, n, zi);
    }
    e.memoizedProps = e.pendingProps, n === null ? ic(e) : $e = n;
  }
  function el(e, n, o, a) {
    Oi = Yo = null, Ed(n), kr = null, ql = 0;
    var c = n.return;
    try {
      if (w1(
        e,
        c,
        n,
        o,
        ke
      )) {
        lt = 1, zs(
          e,
          xn(o, e.current)
        ), $e = null;
        return;
      }
    } catch (d) {
      if (c !== null) throw $e = c, d;
      lt = 1, zs(
        e,
        xn(o, e.current)
      ), $e = null;
      return;
    }
    n.flags & 32768 ? (Pe || a === 1 ? e = !0 : Kr || (ke & 536870912) !== 0 ? e = !1 : (ho = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Ot.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Xy(n, e)) : ic(n);
  }
  function ic(e) {
    var n = e;
    do {
      if ((n.flags & 32768) !== 0) {
        Xy(
          n,
          ho
        );
        return;
      }
      e = n.return;
      var o = M1(
        n.alternate,
        n,
        zi
      );
      if (o !== null) {
        $e = o;
        return;
      }
      if (n = n.sibling, n !== null) {
        $e = n;
        return;
      }
      $e = n = e;
    } while (n !== null);
    lt === 0 && (lt = 5);
  }
  function Xy(e, n) {
    do {
      var o = O1(e.alternate, e);
      if (o !== null) {
        o.flags &= 32767, $e = o;
        return;
      }
      if (o = e.return, o !== null && (o.flags |= 32768, o.subtreeFlags = 0, o.deletions = null), !n && (e = e.sibling, e !== null)) {
        $e = e;
        return;
      }
      $e = e = o;
    } while (e !== null);
    lt = 6, $e = null;
  }
  function Zy(e, n, o, a, c, d, x, T, M, k, B, X) {
    e.cancelPendingCommit = null;
    do
      oc();
    while (it !== 0);
    if ((Be & 6) !== 0) throw Error(l(327));
    if (n !== null) {
      if (n === e.current) throw Error(l(177));
      e === Ze && ($e = Ze = null, ke = 0), ar = n, Ln = e, ti = o, yf = c, ky = a, U1(
        e,
        n,
        o,
        x,
        T,
        M,
        X
      );
    }
  }
  function U1(e, n, o, a, c, d, x) {
    var T = n.lanes | n.childLanes;
    if (vf = T, T |= ed, uR(
      e,
      o,
      T,
      a,
      c,
      d
    ), Zr = null, (o & 335544064) === o ? (Qr = f1(e), a = 10262) : (Qr = null, a = 10256), (n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, G1(qa, function() {
      return wf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Bs = !1, a = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || a) {
      a = se.T, se.T = null, c = pe.p, pe.p = 2, d = Be, Be |= 4;
      try {
        D1(e, n, o);
      } finally {
        Be = d, pe.p = c, se.T = a;
      }
    }
    it = 1, Bs ? Xr = uE(
      x,
      e.containerInfo,
      Qr,
      Sf,
      Cf,
      L1,
      _f,
      wf,
      k1
    ) : (Sf(), Cf(), _f());
  }
  function k1(e) {
    if (it !== 0) {
      var n = Ln.onRecoverableError;
      n(e, { componentStack: null });
    }
  }
  function L1() {
    it === 3 && (it = 0, Ny(ar, Ln), it = 4);
  }
  function Sf() {
    if (it === 1) {
      it = 0;
      var e = Ln, n = ar, o = ti, a = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || a) {
        a = se.T, se.T = null;
        var c = pe.p;
        pe.p = 2;
        var d = Be;
        Be |= 4;
        try {
          oa = qs = !1, Dy(n, e, o), o = $f;
          var x = Th(e.containerInfo), T = o.focusedElem, M = o.selectionRange;
          if (x !== T && T && T.ownerDocument && Eh(
            T.ownerDocument.documentElement,
            T
          )) {
            if (M !== null && Xu(T)) {
              var k = M.start, B = M.end;
              if (B === void 0 && (B = k), "selectionStart" in T)
                T.selectionStart = k, T.selectionEnd = Math.min(
                  B,
                  T.value.length
                );
              else {
                var X = T.ownerDocument || document, I = X && X.defaultView || window;
                if (I.getSelection) {
                  var V = I.getSelection(), de = T.textContent.length, xe = Math.min(M.start, de), je = M.end === void 0 ? xe : Math.min(M.end, de);
                  !V.extend && xe > je && (x = je, je = xe, xe = x);
                  var U = Rh(
                    T,
                    xe
                  ), z = Rh(
                    T,
                    je
                  );
                  if (U && z && (V.rangeCount !== 1 || V.anchorNode !== U.node || V.anchorOffset !== U.offset || V.focusNode !== z.node || V.focusOffset !== z.offset)) {
                    var H = X.createRange();
                    H.setStart(U.node, U.offset), V.removeAllRanges(), xe > je ? (V.addRange(H), V.extend(z.node, z.offset)) : (H.setEnd(z.node, z.offset), V.addRange(H));
                  }
                }
              }
            }
            for (X = [], V = T; V = V.parentNode; )
              V.nodeType === 1 && X.push({
                element: V,
                left: V.scrollLeft,
                top: V.scrollTop
              });
            for (typeof T.focus == "function" && T.focus(), T = 0; T < X.length; T++) {
              var Y = X[T];
              Y.element.scrollLeft = Y.left, Y.element.scrollTop = Y.top;
            }
          }
          sl = !!zf, $f = zf = null;
        } finally {
          Be = d, pe.p = c, se.T = a;
        }
      }
      e.current = n, it = 2;
    }
  }
  function Cf() {
    if (it === 2) {
      it = 0;
      var e = Ln, n = ar, o = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || o) {
        o = se.T, se.T = null;
        var a = pe.p;
        pe.p = 2;
        var c = Be;
        Be |= 4;
        try {
          wy(e, n.alternate, n);
        } finally {
          Be = c, pe.p = a, se.T = o;
        }
      }
      it = 3;
    }
  }
  function _f() {
    if (it === 4 || it === 3) {
      it = 0;
      var e = Xr;
      Xr = null, tR();
      var n = Ln, o = ar, a = ti, c = ky, d = (a & 335544064) === a ? 10262 : 10256;
      if ((o.subtreeFlags & d) !== 0 || (o.flags & d) !== 0 ? it = 5 : (it = 0, ar = Ln = null, Qy(n, n.pendingLanes)), d = n.pendingLanes, d === 0 && (yo = null), Au(a), o = o.stateNode, nn && typeof nn.onCommitFiberRoot == "function")
        try {
          nn.onCommitFiberRoot(
            Tl,
            o,
            void 0,
            (o.current.flags & 128) === 128
          );
        } catch {
        }
      if (c !== null) {
        o = se.T, d = pe.p, pe.p = 2, se.T = null;
        try {
          for (var x = n.onRecoverableError, T = 0; T < c.length; T++) {
            var M = c[T];
            x(M.value, {
              componentStack: M.stack
            });
          }
        } finally {
          se.T = o, pe.p = d;
        }
      }
      if (c = Zr, x = Qr, Qr = null, c !== null && (Zr = null, x === null && (x = []), e !== null))
        for (M = 0; M < c.length; M++)
          o = (0, c[M])(
            x
          ), o !== void 0 && e.finished.finally(o);
      (ti & 3) !== 0 && oc(), ni(n), d = n.pendingLanes, (a & 261930) !== 0 && (d & 42) !== 0 ? n === ec ? sa++ : (sa = 0, ec = n) : (sa = 0, ec = null), ca(0);
    }
  }
  function Qy(e, n) {
    (e.pooledCacheLanes &= n) === 0 && (n = e.pooledCache, n != null && (e.pooledCache = null, Bl(n)));
  }
  function oc() {
    return Xr !== null && (Xr.skipTransition(), Xr = null), Sf(), Cf(), _f(), wf();
  }
  function wf() {
    if (it !== 5) return !1;
    var e = Ln, n = vf;
    vf = 0;
    var o = Au(ti), a = se.T, c = pe.p;
    try {
      pe.p = 32 > o ? 32 : o, se.T = null, o = yf, yf = null;
      var d = Ln, x = ti;
      if (it = 0, ar = Ln = null, ti = 0, (Be & 6) !== 0) throw Error(l(331));
      var T = Be;
      if (Be |= 4, $y(d.current), jy(
        d,
        d.current,
        x,
        o
      ), Be = T, ca(0, !1), nn && typeof nn.onPostCommitFiberRoot == "function")
        try {
          nn.onPostCommitFiberRoot(Tl, d);
        } catch {
        }
      return !0;
    } finally {
      pe.p = c, se.T = a, Qy(e, n);
    }
  }
  function Wy(e, n, o) {
    n = xn(o, n), n = Ld(e.stateNode, n, 2), e = co(e, n, 2), e !== null && (Ol(e, 2), ni(e));
  }
  function qe(e, n, o) {
    if (e.tag === 3)
      Wy(e, e, o);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          Wy(
            n,
            e,
            o
          );
          break;
        } else if (n.tag === 1) {
          var a = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (yo === null || !yo.has(a))) {
            e = xn(o, e), o = Yv(2), a = co(n, o, 2), a !== null && (Xv(
              o,
              a,
              n,
              e
            ), Ol(a, 2), ni(a));
            break;
          }
        }
        n = n.return;
      }
  }
  function Rf(e, n, o) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new j1();
      var c = /* @__PURE__ */ new Set();
      a.set(n, c);
    } else
      c = a.get(n), c === void 0 && (c = /* @__PURE__ */ new Set(), a.set(n, c));
    c.has(o) || (gf = !0, c.add(o), e = H1.bind(null, e, n, o), n.then(e, e));
  }
  function H1(e, n, o) {
    var a = e.pingCache;
    a !== null && a.delete(n), e.pingedLanes |= e.suspendedLanes & o, e.warmLanes &= ~o, Ze === e && (ke & o) === o && ((lt === 4 || lt === 3 && (ke & 62914560) === ke && 300 > tn() - Qs) && (Be & 2) === 0 ? Jr(e, 0) : Zs |= o, Yr === ke && (Yr = 0)), ni(e);
  }
  function Jy(e, n) {
    n === 0 && (n = Ug()), e = Fo(e, n), e !== null && (Ol(e, n), ni(e));
  }
  function V1(e) {
    var n = e.memoizedState, o = 0;
    n !== null && (o = n.retryLane), Jy(e, o);
  }
  function B1(e, n) {
    var o = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, c = e.memoizedState;
        c !== null && (o = c.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(l(314));
    }
    a !== null && a.delete(n), Jy(e, o);
  }
  function G1(e, n) {
    return Tu(e, n);
  }
  var tl = null, nl = null, Ef = !1, rc = !1, Tf = !1, bo = 0;
  function ni(e) {
    e !== nl && e.next === null && (nl === null ? tl = nl = e : nl = nl.next = e), rc = !0, Ef || (Ef = !0, q1());
  }
  function ca(e, n) {
    if (!Tf && rc) {
      Tf = !0;
      do
        for (var o = !1, a = tl; a !== null; ) {
          if (e !== 0) {
            var c = a.pendingLanes;
            if (c === 0) var d = 0;
            else {
              var x = a.suspendedLanes, T = a.pingedLanes;
              d = (1 << 31 - on(42 | e) + 1) - 1, d &= c & ~(x & ~T), d = d & 201326741 ? d & 201326741 | 1 : d ? d | 2 : 0;
            }
            d !== 0 && (o = !0, ix(a, d));
          } else
            d = ke, d = Za(
              a,
              a === Ze ? d : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (d & 3) === 0 || Ml(a, d) || (o = !0, ix(a, d));
          a = a.next;
        }
      while (o);
      Tf = !1;
    }
  }
  function F1() {
    ex();
  }
  function ex() {
    rc = Ef = !1;
    var e = 0;
    bo !== 0 && iE() && (e = bo);
    for (var n = tn(), o = null, a = tl; a !== null; ) {
      var c = a.next, d = tx(a, n);
      d === 0 ? (a.next = null, o === null ? tl = c : o.next = c, c === null && (nl = o)) : (o = a, (e !== 0 || (d & 3) !== 0) && (rc = !0)), a = c;
    }
    it !== 0 && it !== 5 || ca(e), bo !== 0 && (bo = 0);
  }
  function tx(e, n) {
    for (var o = e.suspendedLanes, a = e.pingedLanes, c = e.expirationTimes, d = e.pendingLanes & -62914561; 0 < d; ) {
      var x = 31 - on(d), T = 1 << x, M = c[x];
      M === -1 ? ((T & o) === 0 || (T & a) !== 0) && (c[x] = cR(T, n)) : M <= n && (e.expiredLanes |= T), d &= ~T;
    }
    if (n = Ze, o = ke, o = Za(
      e,
      e === n ? o : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, o === 0 || e === n && (Fe === 2 || Fe === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Mu(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((o & 3) === 0 || Ml(e, o)) {
      if (n = o & -o, n === e.callbackPriority) return n;
      switch (a !== null && Mu(a), Au(o)) {
        case 2:
        case 8:
          o = zg;
          break;
        case 32:
          o = qa;
          break;
        case 268435456:
          o = $g;
          break;
        default:
          o = qa;
      }
      return a = nx.bind(null, e), o = Tu(o, a), e.callbackPriority = n, e.callbackNode = o, n;
    }
    return a !== null && a !== null && Mu(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function nx(e, n) {
    if (it !== 0 && it !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var o = e.callbackNode;
    if (oc() && e.callbackNode !== o)
      return null;
    var a = ke;
    return a = Za(
      e,
      e === Ze ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Hy(e, a, n), tx(e, tn()), e.callbackNode != null && e.callbackNode === o ? nx.bind(null, e) : null);
  }
  function ix(e, n) {
    if (oc()) return null;
    Hy(e, n, !0);
  }
  function q1() {
    rE(function() {
      (Be & 6) !== 0 ? Tu(
        Pg,
        F1
      ) : ex();
    });
  }
  function Mf() {
    if (bo === 0) {
      var e = Qo;
      e === 0 && (e = Ka, Ka <<= 1, (Ka & 261888) === 0 && (Ka = 256)), bo = e;
    }
    return bo;
  }
  function ox(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ts(e);
  }
  function K1(e, n, o, a, c) {
    if (n === "submit" && o && o.stateNode === c) {
      var d = ox(
        (c[qt] || null).action
      ), x = a.submitter;
      x && (n = (n = x[qt] || null) ? ox(n.formAction) : x.getAttribute("formAction"), n !== null && (d = n, x = null));
      var T = new rs(
        "action",
        "action",
        null,
        a,
        c
      );
      e.push({
        event: T,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (bo !== 0) {
                  var M = new FormData(c, x);
                  zd(
                    o,
                    {
                      pending: !0,
                      data: M,
                      method: c.method,
                      action: d
                    },
                    null,
                    M
                  );
                }
              } else
                typeof d == "function" && (T.preventDefault(), M = new FormData(c, x), zd(
                  o,
                  {
                    pending: !0,
                    data: M,
                    method: c.method,
                    action: d
                  },
                  d,
                  M
                ));
            },
            currentTarget: c
          }
        ]
      });
    }
  }
  for (var Of = 0; Of < Ju.length; Of++) {
    var Df = Ju[Of], Y1 = Df.toLowerCase(), X1 = Df[0].toUpperCase() + Df.slice(1);
    $n(
      Y1,
      "on" + X1
    );
  }
  $n(Dh, "onAnimationEnd"), $n(Ah, "onAnimationIteration"), $n(Nh, "onAnimationStart"), $n("dblclick", "onDoubleClick"), $n("focusin", "onFocus"), $n("focusout", "onBlur"), $n(o1, "onTransitionRun"), $n(r1, "onTransitionStart"), $n(l1, "onTransitionCancel"), $n(jh, "onTransitionEnd"), wr("onMouseEnter", ["mouseout", "mouseover"]), wr("onMouseLeave", ["mouseout", "mouseover"]), wr("onPointerEnter", ["pointerout", "pointerover"]), wr("onPointerLeave", ["pointerout", "pointerover"]), Vo(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Vo(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Vo("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Vo(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Vo(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Vo(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ua = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Z1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ua)
  );
  function rx(e, n) {
    n = (n & 4) !== 0;
    for (var o = 0; o < e.length; o++) {
      var a = e[o], c = a.event;
      a = a.listeners;
      e: {
        var d = void 0;
        if (n)
          for (var x = a.length - 1; 0 <= x; x--) {
            var T = a[x], M = T.instance, k = T.currentTarget;
            if (T = T.listener, M !== d && c.isPropagationStopped())
              break e;
            d = T, c.currentTarget = k;
            try {
              d(c);
            } catch (B) {
              ss(B);
            }
            c.currentTarget = null, d = M;
          }
        else
          for (x = 0; x < a.length; x++) {
            if (T = a[x], M = T.instance, k = T.currentTarget, T = T.listener, M !== d && c.isPropagationStopped())
              break e;
            d = T, c.currentTarget = k;
            try {
              d(c);
            } catch (B) {
              ss(B);
            }
            c.currentTarget = null, d = M;
          }
      }
    }
  }
  function Ie(e, n) {
    var o = n[Gg];
    o === void 0 && (o = n[Gg] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    o.has(a) || (lx(n, e, 2, !1), o.add(a));
  }
  function Af(e, n, o) {
    var a = 0;
    n && (a |= 4), lx(
      o,
      e,
      a,
      n
    );
  }
  var lc = "_reactListening" + Math.random().toString(36).slice(2);
  function Nf(e) {
    if (!e[lc]) {
      e[lc] = !0, Kg.forEach(function(o) {
        o !== "selectionchange" && (Z1.has(o) || Af(o, !1, e), Af(o, !0, e));
      });
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[lc] || (n[lc] = !0, Af("selectionchange", !1, n));
    }
  }
  function lx(e, n, o, a) {
    switch (Xx(n)) {
      case 2:
        var c = VE;
        break;
      case 8:
        c = BE;
        break;
      default:
        c = Wf;
    }
    o = c.bind(
      null,
      n,
      o,
      e
    ), c = void 0, !ku || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (c = !0), a ? c !== void 0 ? e.addEventListener(n, o, {
      capture: !0,
      passive: c
    }) : e.addEventListener(n, o, !0) : c !== void 0 ? e.addEventListener(n, o, {
      passive: c
    }) : e.addEventListener(n, o, !1);
  }
  function jf(e, n, o, a, c) {
    var d = a;
    if ((n & 1) === 0 && (n & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var x = a.tag;
        if (x === 3 || x === 4) {
          var T = a.stateNode.containerInfo;
          if (T === c) break;
          if (x === 4)
            for (x = a.return; x !== null; ) {
              var M = x.tag;
              if ((M === 3 || M === 4) && x.stateNode.containerInfo === c)
                return;
              x = x.return;
            }
          for (; T !== null; ) {
            if (x = Ho(T), x === null) return;
            if (M = x.tag, M === 5 || M === 6 || M === 26 || M === 27) {
              a = d = x;
              continue e;
            }
            T = T.parentNode;
          }
        }
        a = a.return;
      }
    lh(function() {
      var k = d, B = Iu(o), X = [];
      e: {
        var I = Ph.get(e);
        if (I !== void 0) {
          var V = rs, de = e;
          switch (e) {
            case "keypress":
              if (is(o) === 0) break e;
            case "keydown":
            case "keyup":
              V = PR;
              break;
            case "focusin":
              de = "focus", V = Bu;
              break;
            case "focusout":
              de = "blur", V = Bu;
              break;
            case "beforeblur":
            case "afterblur":
              V = Bu;
              break;
            case "click":
              if (o.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              V = ch;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = CR;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = kR;
              break;
            case Dh:
            case Ah:
            case Nh:
              V = RR;
              break;
            case jh:
              V = HR;
              break;
            case "scroll":
            case "scrollend":
              V = bR;
              break;
            case "wheel":
              V = BR;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = TR;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = dh;
              break;
            case "submit":
              V = IR;
              break;
            case "toggle":
            case "beforetoggle":
              V = FR;
          }
          var xe = (n & 4) !== 0, je = !xe && (e === "scroll" || e === "scrollend"), U = xe ? I !== null ? I + "Capture" : null : I;
          xe = [];
          for (var z = k, H; z !== null; ) {
            var Y = z;
            if (H = Y.stateNode, Y = Y.tag, Y !== 5 && Y !== 26 && Y !== 27 || H === null || U === null || (Y = Nl(z, U), Y != null && xe.push(
              da(z, Y, H)
            )), je) break;
            z = z.return;
          }
          0 < xe.length && (I = new V(
            I,
            de,
            null,
            o,
            B
          ), X.push({ event: I, listeners: xe }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (V = e === "mouseover" || e === "pointerover", I = e === "mouseout" || e === "pointerout", V && o !== $u && (de = o.relatedTarget || o.fromElement) && (Ho(de) || de[Sr]))
            break e;
          (I || V) && (de = B.window === B ? B : (V = B.ownerDocument) ? V.defaultView || V.parentWindow : window, I ? (V = o.relatedTarget || o.toElement, I = k, V = V ? Ho(V) : null, V !== null && (je = u(V), xe = V.tag, V !== je || xe !== 5 && xe !== 27 && xe !== 6) && (V = null)) : (I = null, V = k), I !== V && (xe = ch, Y = "onMouseLeave", U = "onMouseEnter", z = "mouse", (e === "pointerout" || e === "pointerover") && (xe = dh, Y = "onPointerLeave", U = "onPointerEnter", z = "pointer"), je = I == null ? de : Al(I), H = V == null ? de : Al(V), de = new xe(
            Y,
            z + "leave",
            I,
            o,
            B
          ), de.target = je, de.relatedTarget = H, Y = null, Ho(B) === k && (xe = new xe(
            U,
            z + "enter",
            V,
            o,
            B
          ), xe.target = H, xe.relatedTarget = je, Y = xe), je = Y, xe = I && V ? P(
            I,
            V,
            Q1
          ) : null, I !== null && ax(
            X,
            de,
            I,
            xe,
            !1
          ), V !== null && je !== null && ax(
            X,
            je,
            V,
            xe,
            !0
          )));
        }
        e: {
          if (I = k ? Al(k) : window, V = I.nodeName && I.nodeName.toLowerCase(), V === "select" || V === "input" && I.type === "file")
            var ve = xh;
          else if (vh(I))
            if (bh)
              ve = t1;
            else {
              ve = JR;
              var Le = WR;
            }
          else
            V = I.nodeName, !V || V.toLowerCase() !== "input" || I.type !== "checkbox" && I.type !== "radio" ? k && zu(k.elementType) && (ve = xh) : ve = e1;
          if (ve && (ve = ve(e, k))) {
            yh(
              X,
              ve,
              o,
              B
            );
            break e;
          }
          Le && Le(e, I, k);
        }
        switch (Le = k ? Al(k) : window, e) {
          case "focusin":
            (vh(Le) || Le.contentEditable === "true") && (Dr = Le, Zu = k, Ll = null);
            break;
          case "focusout":
            Ll = Zu = Dr = null;
            break;
          case "mousedown":
            Qu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Qu = !1, Mh(X, o, B);
            break;
          case "selectionchange":
            if (i1) break;
          case "keydown":
          case "keyup":
            Mh(X, o, B);
        }
        var _e;
        if (Fu)
          e: {
            switch (e) {
              case "compositionstart":
                var Re = "onCompositionStart";
                break e;
              case "compositionend":
                Re = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Re = "onCompositionUpdate";
                break e;
            }
            Re = void 0;
          }
        else
          Or ? gh(e, o) && (Re = "onCompositionEnd") : e === "keydown" && o.keyCode === 229 && (Re = "onCompositionStart");
        Re && (fh && o.locale !== "ko" && (Or || Re !== "onCompositionStart" ? Re === "onCompositionEnd" && Or && (_e = ah()) : (eo = B, Lu = "value" in eo ? eo.value : eo.textContent, Or = !0)), Le = ac(k, Re), 0 < Le.length && (Re = new uh(
          Re,
          e,
          null,
          o,
          B
        ), X.push({ event: Re, listeners: Le }), _e ? Re.data = _e : (_e = hh(o), _e !== null && (Re.data = _e)))), (_e = KR ? YR(e, o) : XR(e, o)) && (Re = ac(k, "onBeforeInput"), 0 < Re.length && (Le = new uh(
          "onBeforeInput",
          "beforeinput",
          null,
          o,
          B
        ), X.push({
          event: Le,
          listeners: Re
        }), Le.data = _e)), K1(
          X,
          e,
          k,
          o,
          B
        );
      }
      rx(X, n);
    });
  }
  function da(e, n, o) {
    return {
      instance: e,
      listener: n,
      currentTarget: o
    };
  }
  function ac(e, n) {
    for (var o = n + "Capture", a = []; e !== null; ) {
      var c = e, d = c.stateNode;
      if (c = c.tag, c !== 5 && c !== 26 && c !== 27 || d === null || (c = Nl(e, o), c != null && a.unshift(
        da(e, c, d)
      ), c = Nl(e, n), c != null && a.push(
        da(e, c, d)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function Q1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function ax(e, n, o, a, c) {
    for (var d = n._reactName, x = []; o !== null && o !== a; ) {
      var T = o, M = T.alternate, k = T.stateNode;
      if (T = T.tag, M !== null && M === a) break;
      T !== 5 && T !== 26 && T !== 27 || k === null || (M = k, c ? (k = Nl(o, d), k != null && x.unshift(
        da(o, k, M)
      )) : c || (k = Nl(o, d), k != null && x.push(
        da(o, k, M)
      ))), o = o.return;
    }
    x.length !== 0 && e.push({ event: n, listeners: x });
  }
  var W1 = /\r\n?/g, J1 = /\u0000|\uFFFD/g;
  function sx(e) {
    return (typeof e == "string" ? e : "" + e).replace(W1, `
`).replace(J1, "");
  }
  function cx(e, n) {
    return n = sx(n), sx(e) === n;
  }
  function Ke(e, n, o, a, c, d) {
    switch (o) {
      case "children":
        if (typeof a == "string")
          n === "body" || n === "textarea" && a === "" || Er(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          n !== "body" && Er(e, "" + a);
        else return;
        break;
      case "className":
        es(e, "class", a);
        break;
      case "tabIndex":
        es(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        es(e, o, a);
        break;
      case "style":
        oh(e, a, d);
        return;
      case "data":
        if (n !== "object") {
          es(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (n !== "a" || o !== "href")) {
          e.removeAttribute(o);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(o);
          break;
        }
        a = ts(a), e.setAttribute(o, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            o,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof d == "function" && (o === "formAction" ? (n !== "input" && Ke(e, n, "name", c.name, c, null), Ke(
            e,
            n,
            "formEncType",
            c.formEncType,
            c,
            null
          ), Ke(
            e,
            n,
            "formMethod",
            c.formMethod,
            c,
            null
          ), Ke(
            e,
            n,
            "formTarget",
            c.formTarget,
            c,
            null
          )) : (Ke(e, n, "encType", c.encType, c, null), Ke(e, n, "method", c.method, c, null), Ke(e, n, "target", c.target, c, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(o);
          break;
        }
        a = ts(a), e.setAttribute(o, a);
        break;
      case "onClick":
        a != null && (e.onclick = qn);
        return;
      case "onScroll":
        a != null && Ie("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ie("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(l(61));
          if (o = a.__html, o != null) {
            if (c.children != null) throw Error(l(60));
            (d != null ? d.__html : void 0) !== o && (e.innerHTML = o);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        o = ts(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          o
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(o, a) : e.removeAttribute(o);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(o, "") : e.removeAttribute(o);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(o, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(o, a) : e.removeAttribute(o);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(o, a) : e.removeAttribute(o);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(o) : e.setAttribute(o, a);
        break;
      case "popover":
        Ie("beforetoggle", e), Ie("toggle", e), Ja(e, "popover", a);
        break;
      case "xlinkActuate":
        _i(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        _i(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        _i(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        _i(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        _i(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        _i(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        _i(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        _i(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        _i(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ja(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N")
          o = yR.get(o) || o, Ja(e, o, a);
        else return;
    }
    Ve = !0;
  }
  function Pf(e, n, o, a, c, d) {
    switch (o) {
      case "style":
        oh(e, a, d);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(l(61));
          if (o = a.__html, o != null) {
            if (c.children != null) throw Error(l(60));
            (d != null ? d.__html : void 0) !== o && (e.innerHTML = o);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Er(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Er(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Ie("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ie("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = qn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Yg.hasOwnProperty(o))
          e: {
            if (o[0] === "o" && o[1] === "n" && (c = o.endsWith("Capture"), d = o.slice(2, c ? o.length - 7 : void 0), n = e[qt] || null, n = n != null ? n[o] : null, typeof n == "function" && e.removeEventListener(d, n, c), typeof a == "function")) {
              typeof n != "function" && n !== null && (o in e ? e[o] = null : e.hasAttribute(o) && e.removeAttribute(o)), e.addEventListener(d, a, c);
              break e;
            }
            Ve = !0, o in e ? e[o] = a : a === !0 ? e.setAttribute(o, "") : Ja(e, o, a);
          }
        return;
    }
    Ve = !0;
  }
  function Nt(e, n, o) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Ie("error", e), Ie("load", e);
        var a = !1, c = !1, d;
        for (d in o)
          if (o.hasOwnProperty(d)) {
            var x = o[d];
            if (x != null)
              switch (d) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  c = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(l(137, n));
                default:
                  Ke(e, n, d, x, o, null);
              }
          }
        c && Ke(e, n, "srcSet", o.srcSet, o, null), a && Ke(e, n, "src", o.src, o, null);
        return;
      case "input":
        Ie("invalid", e);
        var T = d = x = c = null, M = null, k = null;
        for (a in o)
          if (o.hasOwnProperty(a)) {
            var B = o[a];
            if (B != null)
              switch (a) {
                case "name":
                  c = B;
                  break;
                case "type":
                  x = B;
                  break;
                case "checked":
                  M = B;
                  break;
                case "defaultChecked":
                  k = B;
                  break;
                case "value":
                  d = B;
                  break;
                case "defaultValue":
                  T = B;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (B != null)
                    throw Error(l(137, n));
                  break;
                default:
                  Ke(e, n, a, B, o, null);
              }
          }
        eh(
          e,
          d,
          T,
          M,
          k,
          x,
          c,
          !1
        );
        return;
      case "select":
        Ie("invalid", e), a = x = d = null;
        for (c in o)
          if (o.hasOwnProperty(c) && (T = o[c], T != null))
            switch (c) {
              case "value":
                d = T;
                break;
              case "defaultValue":
                x = T;
                break;
              case "multiple":
                a = T;
              default:
                Ke(e, n, c, T, o, null);
            }
        n = d, o = x, e.multiple = !!a, n != null ? Rr(e, !!a, n, !1) : o != null && Rr(e, !!a, o, !0);
        return;
      case "textarea":
        Ie("invalid", e), d = c = a = null;
        for (x in o)
          if (o.hasOwnProperty(x) && (T = o[x], T != null))
            switch (x) {
              case "value":
                a = T;
                break;
              case "defaultValue":
                c = T;
                break;
              case "children":
                d = T;
                break;
              case "dangerouslySetInnerHTML":
                if (T != null) throw Error(l(91));
                break;
              default:
                Ke(e, n, x, T, o, null);
            }
        nh(e, a, c, d);
        return;
      case "option":
        for (M in o)
          if (o.hasOwnProperty(M) && (a = o[M], a != null))
            switch (M) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ke(e, n, M, a, o, null);
            }
        return;
      case "dialog":
        Ie("beforetoggle", e), Ie("toggle", e), Ie("cancel", e), Ie("close", e);
        break;
      case "iframe":
      case "object":
        Ie("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ua.length; a++)
          Ie(ua[a], e);
        break;
      case "image":
        Ie("error", e), Ie("load", e);
        break;
      case "details":
        Ie("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ie("error", e), Ie("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (k in o)
          if (o.hasOwnProperty(k) && (a = o[k], a != null))
            switch (k) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(l(137, n));
              default:
                Ke(e, n, k, a, o, null);
            }
        return;
      default:
        if (zu(n)) {
          for (B in o)
            o.hasOwnProperty(B) && (a = o[B], a !== void 0 && Pf(
              e,
              n,
              B,
              a,
              o,
              void 0
            ));
          return;
        }
    }
    for (T in o)
      o.hasOwnProperty(T) && (a = o[T], a != null && Ke(e, n, T, a, o, null));
  }
  var eE = {};
  function tE(e, n, o, a) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var c = null, d = null, x = null, T = null, M = null, k = null, B = null;
        for (V in o) {
          var X = o[V];
          if (o.hasOwnProperty(V) && X != null)
            switch (V) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                M = X;
              default:
                a.hasOwnProperty(V) || Ke(e, n, V, null, a, X);
            }
        }
        for (var I in a) {
          var V = a[I];
          if (X = o[I], a.hasOwnProperty(I) && (V != null || X != null))
            switch (I) {
              case "type":
                V !== X && (Ve = !0), d = V;
                break;
              case "name":
                V !== X && (Ve = !0), c = V;
                break;
              case "checked":
                V !== X && (Ve = !0), k = V;
                break;
              case "defaultChecked":
                V !== X && (Ve = !0), B = V;
                break;
              case "value":
                V !== X && (Ve = !0), x = V;
                break;
              case "defaultValue":
                V !== X && (Ve = !0), T = V;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (V != null)
                  throw Error(l(137, n));
                break;
              default:
                V !== X && Ke(
                  e,
                  n,
                  I,
                  V,
                  a,
                  X
                );
            }
        }
        ju(
          e,
          x,
          T,
          M,
          k,
          B,
          d,
          c
        );
        return;
      case "select":
        V = x = T = I = null;
        for (d in o)
          if (M = o[d], o.hasOwnProperty(d) && M != null)
            switch (d) {
              case "value":
                break;
              case "multiple":
                V = M;
              default:
                a.hasOwnProperty(d) || Ke(
                  e,
                  n,
                  d,
                  null,
                  a,
                  M
                );
            }
        for (c in a)
          if (d = a[c], M = o[c], a.hasOwnProperty(c) && (d != null || M != null))
            switch (c) {
              case "value":
                d !== M && (Ve = !0), I = d;
                break;
              case "defaultValue":
                d !== M && (Ve = !0), T = d;
                break;
              case "multiple":
                d !== M && (Ve = !0), x = d;
              default:
                d !== M && Ke(
                  e,
                  n,
                  c,
                  d,
                  a,
                  M
                );
            }
        n = T, o = x, a = V, I != null ? Rr(e, !!o, I, !1) : !!a != !!o && (n != null ? Rr(e, !!o, n, !0) : Rr(e, !!o, o ? [] : "", !1));
        return;
      case "textarea":
        V = I = null;
        for (T in o)
          if (c = o[T], o.hasOwnProperty(T) && c != null && !a.hasOwnProperty(T))
            switch (T) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ke(e, n, T, null, a, c);
            }
        for (x in a)
          if (c = a[x], d = o[x], a.hasOwnProperty(x) && (c != null || d != null))
            switch (x) {
              case "value":
                c !== d && (Ve = !0), I = c;
                break;
              case "defaultValue":
                c !== d && (Ve = !0), V = c;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(l(91));
                break;
              default:
                c !== d && Ke(e, n, x, c, a, d);
            }
        th(e, I, V);
        return;
      case "option":
        for (var de in o)
          if (I = o[de], o.hasOwnProperty(de) && I != null && !a.hasOwnProperty(de))
            switch (de) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ke(
                  e,
                  n,
                  de,
                  null,
                  a,
                  I
                );
            }
        for (M in a)
          if (I = a[M], V = o[M], a.hasOwnProperty(M) && I !== V && (I != null || V != null))
            switch (M) {
              case "selected":
                I !== V && (Ve = !0), e.selected = I && typeof I != "function" && typeof I != "symbol";
                break;
              default:
                Ke(
                  e,
                  n,
                  M,
                  I,
                  a,
                  V
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var xe in o)
          I = o[xe], o.hasOwnProperty(xe) && I != null && !a.hasOwnProperty(xe) && Ke(e, n, xe, null, a, I);
        for (k in a)
          if (I = a[k], V = o[k], a.hasOwnProperty(k) && I !== V && (I != null || V != null))
            switch (k) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (I != null)
                  throw Error(l(137, n));
                break;
              default:
                Ke(
                  e,
                  n,
                  k,
                  I,
                  a,
                  V
                );
            }
        return;
      default:
        if (zu(n)) {
          for (var je in o)
            I = o[je], o.hasOwnProperty(je) && I !== void 0 && !a.hasOwnProperty(je) && Pf(
              e,
              n,
              je,
              void 0,
              a,
              I
            );
          for (B in a)
            I = a[B], V = o[B], !a.hasOwnProperty(B) || I === V || I === void 0 && V === void 0 || Pf(
              e,
              n,
              B,
              I,
              a,
              V
            );
          return;
        }
    }
    for (var U in o)
      I = o[U], o.hasOwnProperty(U) && I != null && !a.hasOwnProperty(U) && Ke(e, n, U, null, a, I);
    for (X in a)
      I = a[X], V = o[X], !a.hasOwnProperty(X) || I === V || I == null && V == null || Ke(e, n, X, I, a, V);
  }
  function ux(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function nE() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, n = 0, o = performance.getEntriesByType("resource"), a = 0; a < o.length; a++) {
        var c = o[a], d = c.transferSize, x = c.initiatorType, T = c.duration;
        if (d && T && ux(x)) {
          for (x = 0, T = c.responseEnd, a += 1; a < o.length; a++) {
            var M = o[a], k = M.startTime;
            if (k > T) break;
            var B = M.transferSize, X = M.initiatorType;
            B && ux(X) && (M = M.responseEnd, x += B * (M < T ? 1 : (T - k) / (M - k)));
          }
          if (--a, n += 8 * (d + x) / (c.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return n / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var zf = null, $f = null;
  function fa(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function dx(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function fx(e, n) {
    if (e === 0)
      switch (n) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && n === "foreignObject" ? 0 : e;
  }
  function px(e, n, o, a) {
    return o = fa(
      o
    ).createElement(e), o[Tt] = a, o[qt] = n, Nt(o, e, n), St(o), o;
  }
  function If(e, n) {
    return e === "textarea" || e === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var Uf = null;
  function iE() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Uf ? !1 : (Uf = e, !0) : (Uf = null, !1);
  }
  var kf = typeof setTimeout == "function" ? setTimeout : void 0, oE = typeof clearTimeout == "function" ? clearTimeout : void 0, mx = typeof Promise == "function" ? Promise : void 0, gx = typeof requestAnimationFrame == "function" ? requestAnimationFrame : kf, rE = typeof queueMicrotask == "function" ? queueMicrotask : typeof mx < "u" ? function(e) {
    return mx.resolve(null).then(e).catch(lE);
  } : kf;
  function lE(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function So(e) {
    return e === "head";
  }
  function hx(e, n) {
    var o = n, a = 0;
    do {
      var c = o.nextSibling;
      if (e.removeChild(o), c && c.nodeType === 8)
        if (o = c.data, o === "/$" || o === "/&") {
          if (a === 0) {
            e.removeChild(c), cl(n);
            return;
          }
          a--;
        } else if (o === "$" || o === "$?" || o === "$~" || o === "$!" || o === "&")
          a++;
        else if (o === "html")
          Kf(
            e.ownerDocument.documentElement
          );
        else if (o === "head") {
          o = e.ownerDocument.head, Kf(o);
          for (var d = o.firstChild; d; ) {
            var x = d.nextSibling, T = d.nodeName;
            d[Dl] || T === "SCRIPT" || T === "STYLE" || T === "LINK" && d.rel.toLowerCase() === "stylesheet" || o.removeChild(d), d = x;
          }
        } else
          o === "body" && Kf(e.ownerDocument.body);
      o = c;
    } while (o);
    cl(n);
  }
  function vx(e, n) {
    var o = e;
    e = 0;
    do {
      var a = o.nextSibling;
      if (o.nodeType === 1 ? n ? (o._stashedDisplay = o.style.display, o.style.display = "none") : (o.style.display = o._stashedDisplay || "", o.getAttribute("style") === "" && o.removeAttribute("style")) : o.nodeType === 3 && (n ? (o._stashedText = o.nodeValue, o.nodeValue = "") : o.nodeValue = o._stashedText || ""), a && a.nodeType === 8)
        if (o = a.data, o === "/$") {
          if (e === 0) break;
          e--;
        } else
          o !== "$" && o !== "$?" && o !== "$~" && o !== "$!" || e++;
      o = a;
    } while (o);
  }
  function yx(e, n, o) {
    if (n = CSS.escape(n) !== n ? "r-" + btoa(n).replace(/=/g, "") : n, e.style.viewTransitionName = n, o != null && (e.style.viewTransitionClass = o), o = getComputedStyle(e), o.display === "inline") {
      if (n = e.getClientRects(), n.length === 1) var a = 1;
      else
        for (var c = a = 0; c < n.length; c++) {
          var d = n[c];
          0 < d.width && 0 < d.height && a++;
        }
      a === 1 && (e = e.style, e.display = n.length === 1 ? "inline-block" : "block", e.marginTop = "-" + o.paddingTop, e.marginBottom = "-" + o.paddingBottom);
    }
  }
  function xx(e, n) {
    e = e.style, n = n.style;
    var o = n != null ? n.hasOwnProperty("viewTransitionName") ? n.viewTransitionName : n.hasOwnProperty("view-transition-name") ? n["view-transition-name"] : null : null;
    e.viewTransitionName = o == null || typeof o == "boolean" ? "" : ("" + o).trim(), o = n != null ? n.hasOwnProperty("viewTransitionClass") ? n.viewTransitionClass : n.hasOwnProperty("view-transition-class") ? n["view-transition-class"] : null : null, e.viewTransitionClass = o == null || typeof o == "boolean" ? "" : ("" + o).trim(), e.display === "inline-block" && (n == null ? e.display = e.margin = "" : (o = n.display, e.display = o == null || typeof o == "boolean" ? "" : o, o = n.margin, o != null ? e.margin = o : (o = n.hasOwnProperty("marginTop") ? n.marginTop : n["margin-top"], e.marginTop = o == null || typeof o == "boolean" ? "" : o, n = n.hasOwnProperty("marginBottom") ? n.marginBottom : n["margin-bottom"], e.marginBottom = n == null || typeof n == "boolean" ? "" : n)));
  }
  function aE(e, n, o) {
    return o = o.ownerDocument.defaultView, {
      rect: e,
      abs: n.position === "absolute" || n.position === "fixed",
      clip: n.clipPath !== "none" || n.overflow !== "visible" || n.filter !== "none" || n.mask !== "none" || n.mask !== "none" || n.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= o.innerHeight && e.left <= o.innerWidth
    };
  }
  function Lf(e) {
    var n = e.getBoundingClientRect(), o = getComputedStyle(e);
    return aE(n, o, e);
  }
  function sE(e) {
    return e.documentElement.clientHeight;
  }
  function cE(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function uE(e, n, o, a, c, d, x, T, M) {
    var k = n.nodeType === 9 ? n : n.ownerDocument;
    try {
      var B = k.startViewTransition({
        update: function() {
          var I = k.defaultView, V = I.navigation && I.navigation.transition, de = k.fonts.status;
          a();
          var xe = [];
          if (de === "loaded" && (sE(k), k.fonts.status === "loading" && xe.push(k.fonts.ready)), de = xe.length, e !== null)
            for (var je = e.suspenseyImages, U = 0, z = 0; z < je.length; z++) {
              var H = je[z];
              if (!H.complete) {
                var Y = H.getBoundingClientRect();
                if (0 < Y.bottom && 0 < Y.right && Y.top < I.innerHeight && Y.left < I.innerWidth) {
                  if (U += Lx(H), U > uc) {
                    xe.length = de;
                    break;
                  }
                  H = new Promise(
                    cE.bind(H)
                  ), xe.push(H);
                }
              }
            }
          if (0 < xe.length)
            return I = Promise.race([
              Promise.all(xe),
              new Promise(function(ve) {
                return setTimeout(ve, 500);
              })
            ]).then(c, c), (V ? Promise.allSettled([V.finished, I]) : I).then(d, d);
          if (c(), V)
            return V.finished.then(
              d,
              d
            );
          d();
        },
        types: o
      });
      k.__reactViewTransition = B;
      var X = [];
      return B.ready.then(
        function() {
          for (var I = k.documentElement.getAnimations({
            subtree: !0
          }), V = 0; V < I.length; V++) {
            var de = I[V], xe = de.effect, je = xe.pseudoElement;
            if (je != null && je.startsWith("::view-transition")) {
              X.push(de), de = xe.getKeyframes();
              for (var U = je = void 0, z = !0, H = 0; H < de.length; H++) {
                var Y = de[H], ve = Y.width;
                if (je === void 0) je = ve;
                else if (je !== ve) {
                  z = !1;
                  break;
                }
                if (ve = Y.height, U === void 0) U = ve;
                else if (U !== ve) {
                  z = !1;
                  break;
                }
                delete Y.width, delete Y.height, Y.transform === "none" && delete Y.transform;
              }
              z && je !== void 0 && U !== void 0 && (xe.setKeyframes(de), z = getComputedStyle(
                xe.target,
                xe.pseudoElement
              ), z.width !== je || z.height !== U) && (z = de[0], z.width = je, z.height = U, z = de[de.length - 1], z.width = je, z.height = U, xe.setKeyframes(de));
            }
          }
          x();
        },
        function(I) {
          k.__reactViewTransition === B && (k.__reactViewTransition = null);
          try {
            if (typeof I == "object" && I !== null)
              switch (I.name) {
                case "InvalidStateError":
                  (I.message === "View transition was skipped because document visibility state is hidden." || I.message === "Skipping view transition because document visibility state has become hidden." || I.message === "Skipping view transition because viewport size changed." || I.message === "Transition was aborted because of invalid state") && (I = null);
              }
            I !== null && M(I);
          } finally {
            a(), c(), x();
          }
        }
      ), B.finished.finally(function() {
        for (var I = 0; I < X.length; I++)
          X[I].cancel();
        k.__reactViewTransition === B && (k.__reactViewTransition = null), T();
      }), B;
    } catch {
      return a(), c(), x(), null;
    }
  }
  function sr(e, n) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + n + ")";
  }
  sr.prototype.animate = function(e, n) {
    return n = typeof n == "number" ? { duration: n } : $({}, n), n.pseudoElement = this._selector, this._scope.animate(e, n);
  }, sr.prototype.getAnimations = function() {
    for (var e = this._scope, n = this._selector, o = e.getAnimations({ subtree: !0 }), a = [], c = 0; c < o.length; c++) {
      var d = o[c].effect;
      d !== null && d.target === e && d.pseudoElement === n && a.push(o[c]);
    }
    return a;
  }, sr.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function bx(e) {
    return {
      name: e,
      group: new sr("group", e),
      imagePair: new sr("image-pair", e),
      old: new sr("old", e),
      new: new sr("new", e)
    };
  }
  function fn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  fn.prototype.addEventListener = function(e, n, o) {
    var a = null, c = null;
    if (!(o != null && typeof o != "boolean" && (a = o.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var d = this._eventListeners;
      if (Cx(d, e, n, o) === -1) {
        var x = this, T = n;
        o != null && typeof o != "boolean" && o.once === !0 && (T = function(M) {
          x.removeEventListener(
            e,
            n,
            o
          ), typeof n == "function" ? n.call(this, M) : n.handleEvent(M);
        }), a !== null && (c = x.removeEventListener.bind(
          x,
          e,
          n,
          o
        ), a.addEventListener("abort", c, { once: !0 }), c = a.removeEventListener.bind(a, "abort", c)), a = il(o), d.push({
          type: e,
          listener: n,
          optionsOrUseCapture: o,
          attachedListener: T,
          cleanup: c
        }), v(
          this._fragmentFiber.child,
          !1,
          dE,
          e,
          T,
          a
        );
      }
      this._eventListeners = d;
    }
  };
  function dE(e, n, o, a) {
    return R(e).addEventListener(
      n,
      o,
      a
    ), !1;
  }
  fn.prototype.removeEventListener = function(e, n, o) {
    var a = this._eventListeners;
    if (a !== null && (n = Cx(
      a,
      e,
      n,
      o
    ), n !== -1)) {
      var c = a[n];
      o = c.attachedListener;
      var d = c.cleanup;
      c = il(c.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        fE,
        e,
        o,
        c
      ), a.splice(n, 1), d !== null && d();
    }
  };
  function fE(e, n, o, a) {
    return R(e).removeEventListener(
      n,
      o,
      a
    ), !1;
  }
  function il(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Sx(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Cx(e, n, o, a) {
    if (e.length === 0) return -1;
    a = Sx(a);
    for (var c = 0; c < e.length; c++) {
      var d = e[c];
      if (d.type === n && d.listener === o && Sx(d.optionsOrUseCapture) === a)
        return c;
    }
    return -1;
  }
  fn.prototype.dispatchEvent = function(e) {
    var n = y(
      this._fragmentFiber
    );
    if (n === null) return !0;
    n = R(n);
    var o = this._eventListeners;
    if (o !== null && 0 < o.length || !e.bubbles) {
      var a = n.nodeType === 9 ? n.createComment("") : document.createTextNode("");
      if (o)
        for (var c = 0; c < o.length; c++) {
          var d = o[c];
          a.addEventListener(
            d.type,
            d.attachedListener,
            il(d.optionsOrUseCapture)
          );
        }
      if (n.appendChild(a), e = a.dispatchEvent(e), o)
        for (c = 0; c < o.length; c++)
          d = o[c], a.removeEventListener(
            d.type,
            d.attachedListener,
            il(d.optionsOrUseCapture)
          );
      return n.removeChild(a), e;
    }
    return n.dispatchEvent(e);
  }, fn.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      _x,
      e,
      void 0,
      void 0
    );
  };
  function _x(e, n) {
    return e.tag === 6 ? !1 : (e = R(e), wE(e, n));
  }
  fn.prototype.focusLast = function(e) {
    var n = [];
    v(
      this._fragmentFiber.child,
      !0,
      Hf,
      n,
      void 0,
      void 0
    );
    for (var o = n.length - 1; 0 <= o && !_x(n[o], e); o--) ;
  };
  function Hf(e, n) {
    return n.push(e), !1;
  }
  fn.prototype.blur = function() {
    var e = y(
      this._fragmentFiber
    );
    e !== null && (e = R(e), e = fa(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      pE,
      e,
      void 0,
      void 0
    ));
  };
  function pE(e, n) {
    return e.tag === 6 ? !1 : (e = R(e), e === n || e.contains(n) ? (n.blur(), !0) : !1);
  }
  fn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      mE,
      e,
      void 0,
      void 0
    );
  };
  function mE(e, n) {
    return e.tag === 6 || (e = R(e), n.observe(e)), !1;
  }
  fn.prototype.unobserveUsing = function(e) {
    var n = this._observers;
    if (n !== null && n.has(e)) {
      n.delete(e), v(
        this._fragmentFiber.child,
        !1,
        gE,
        e,
        void 0,
        void 0
      );
      for (var o = n = 0; o < Hn.length; o++) {
        var a = Hn[o];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Hn[n++] = a;
      }
      Hn.length = n;
    }
  };
  function gE(e, n) {
    return e.tag === 6 || (e = R(e), n.unobserve(e)), !1;
  }
  var Hn = [], Vf = !1;
  function hE(e, n, o) {
    Hn.push({
      fragmentInstance: e,
      observer: n,
      instance: o
    }), Vf || (Vf = !0, RE(function() {
      Vf = !1;
      var a = Hn;
      Hn = [];
      for (var c = 0; c < a.length; c++) {
        var d = a[c];
        d.observer.unobserve(d.instance);
      }
    }));
  }
  fn.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      vE,
      e,
      void 0,
      void 0
    ), e;
  };
  function vE(e, n) {
    if (e.tag === 6) {
      e = e.stateNode;
      var o = e.ownerDocument.createRange();
      o.selectNodeContents(e), n.push.apply(n, o.getClientRects());
    } else
      e = R(e), n.push.apply(n, e.getClientRects());
    return !1;
  }
  fn.prototype.getRootNode = function(e) {
    var n = y(
      this._fragmentFiber
    );
    return n === null ? this : R(n).getRootNode(e);
  }, fn.prototype.compareDocumentPosition = function(e) {
    var n = y(
      this._fragmentFiber
    );
    if (n === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var o = [];
    v(
      this._fragmentFiber.child,
      !1,
      Hf,
      o,
      void 0,
      void 0
    );
    var a = R(n);
    if (o.length === 0) {
      if (o = a, _(this._fragmentFiber)) {
        e: {
          for (n = this._fragmentFiber.return; n !== null; ) {
            if (n.tag === 4) {
              n = n.stateNode.containerInfo;
              break e;
            }
            if (n.tag === 3 || n.tag === 5 || n.tag === 27)
              break;
            n = n.return;
          }
          n = null;
        }
        n != null && (o = n);
      }
      n = this._fragmentFiber;
      var c = a = o.compareDocumentPosition(e);
      return o === e ? c = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (o = w(n)[1], o === null ? c = Node.DOCUMENT_POSITION_PRECEDING : (e = R(o).compareDocumentPosition(
        e
      ), c = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), c |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    n = R(o[0]), c = R(o[o.length - 1]);
    var d = _(this._fragmentFiber) ? n.parentElement : a;
    if (d == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = d.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY, d = d.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var x = n.compareDocumentPosition(e), T = c.compareDocumentPosition(e), M = x & Node.DOCUMENT_POSITION_CONTAINED_BY || T & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return T = a && d && x & Node.DOCUMENT_POSITION_FOLLOWING && T & Node.DOCUMENT_POSITION_PRECEDING, n = a && n === e || d && c === e || M || T ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && n === e || !d && c === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : x, n & Node.DOCUMENT_POSITION_DISCONNECTED || n & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || yE(
      n,
      this._fragmentFiber,
      o[0],
      o[o.length - 1],
      e
    ) ? n : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function yE(e, n, o, a, c) {
    var d = Ho(c);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (o = !!d)
        e: {
          for (; d !== null; ) {
            if (d.tag === 7 && (d === n || d.alternate === n)) {
              o = !0;
              break e;
            }
            d = d.return;
          }
          o = !1;
        }
      return o;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (d === null)
        return d = c.ownerDocument, c === d || c === d.documentElement || c === d.body;
      e: {
        for (d = n, n = y(n); d !== null; ) {
          if (!(d.tag !== 5 && d.tag !== 3 && d.tag !== 27 || d !== n && d.alternate !== n)) {
            d = !0;
            break e;
          }
          d = d.return;
        }
        d = !1;
      }
      return d;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((n = !!d) && !(n = d === o) && (n = P(
      o,
      d,
      j
    ), n === null ? n = !1 : (v(
      n,
      !0,
      N,
      d,
      o
    ), d = E, E = null, n = d !== null)), n) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((n = !!d) && !(n = d === a) && (n = P(
      a,
      d,
      j
    ), n === null ? n = !1 : (v(
      n,
      !0,
      D,
      d,
      a
    ), d = E, A = E = null, n = d !== null)), n) : !1;
  }
  function wx(e, n) {
    var o = e.ownerDocument.createRange();
    o.selectNodeContents(e), e = o.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      n ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  fn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(l(566));
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      Hf,
      n,
      void 0,
      void 0
    );
    var o = e !== !1;
    if (n.length === 0) {
      var a = w(
        this._fragmentFiber
      );
      if (a = o ? a[1] || a[0] || y(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = R(a), wx(e, o);
        return;
      }
      if (a = R(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          o = "host" in a ? a.host : null, o !== null && o.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = o ? n.length - 1 : 0; a !== (o ? -1 : n.length); ) {
      var c = n[a];
      c.tag === 6 ? (c = R(c), wx(c, o)) : R(c).scrollIntoView(e), a += o ? -1 : 1;
    }
  };
  function xE(e, n) {
    return e = R(e), Rx(e, n), !1;
  }
  function Rx(e, n) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(n);
  }
  function Ex(e, n) {
    var o = n._eventListeners;
    if (o !== null)
      for (var a = 0; a < o.length; a++) {
        var c = o[a];
        e.addEventListener(
          c.type,
          c.attachedListener,
          il(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (o = n._observers, o !== null && o.forEach(function(d) {
      for (var x = 0, T = 0; T < Hn.length; T++) {
        var M = Hn[T];
        (M.fragmentInstance !== n || M.observer !== d || M.instance !== e) && (Hn[x++] = M);
      }
      Hn.length = x, d.observe(e);
    }), Rx(e, n));
  }
  function bE(e, n) {
    var o = n._eventListeners;
    if (o !== null)
      for (var a = 0; a < o.length; a++) {
        var c = o[a];
        e.removeEventListener(
          c.type,
          c.attachedListener,
          il(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (o = n._observers, o !== null && o.forEach(function(d) {
      typeof d.rootMargin == "string" ? hE(
        n,
        d,
        e
      ) : d.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(n));
  }
  function Bf(e) {
    var n = e.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var o = n;
      switch (n = n.nextSibling, o.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Bf(o), Wa(o);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (o.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(o);
    }
  }
  function SE(e, n, o, a) {
    for (; e.nodeType === 1; ) {
      var c = o;
      if (e.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Dl])
          switch (n) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (d = e.getAttribute("rel"), d === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (d !== c.rel || e.getAttribute("href") !== (c.href == null || c.href === "" ? null : c.href) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin) || e.getAttribute("title") !== (c.title == null ? null : c.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (d = e.getAttribute("src"), (d !== (c.src == null ? null : c.src) || e.getAttribute("type") !== (c.type == null ? null : c.type) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin)) && d && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (n === "input" && e.type === "hidden") {
        var d = c.name == null ? null : "" + c.name;
        if (c.type === "hidden" && e.getAttribute("name") === d)
          return e;
      } else return e;
      if (e = wn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function CE(e, n, o) {
    if (n === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !o || (e = wn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Tx(e, n) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = wn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Gf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Ff(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function _E(e, n) {
    var o = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = n;
    else if (e.data !== "$?" || o.readyState !== "loading")
      n();
    else {
      var a = function() {
        n(), o.removeEventListener("DOMContentLoaded", a);
      };
      o.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function wn(e) {
    for (; e != null; e = e.nextSibling) {
      var n = e.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (n = e.data, n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&" || n === "F!" || n === "F")
          break;
        if (n === "/$" || n === "/&") return null;
      }
    }
    return e;
  }
  var qf = null;
  function Mx(e) {
    e = e.nextSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var o = e.data;
        if (o === "/$" || o === "/&") {
          if (n === 0)
            return wn(e.nextSibling);
          n--;
        } else
          o !== "$" && o !== "$!" && o !== "$?" && o !== "$~" && o !== "&" || n++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Ox(e) {
    e = e.previousSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var o = e.data;
        if (o === "$" || o === "$!" || o === "$?" || o === "$~" || o === "&") {
          if (n === 0) return e;
          n--;
        } else o !== "/$" && o !== "/&" || n++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function wE(e, n) {
    function o() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", o, !0), (e.focus || HTMLElement.prototype.focus).call(e, n);
    } finally {
      e.ownerDocument.removeEventListener("focus", o, !0);
    }
    return a;
  }
  function RE(e) {
    gx(function() {
      gx(function(n) {
        return e(n);
      });
    });
  }
  function Dx(e, n, o) {
    switch (n = fa(o), e) {
      case "html":
        if (e = n.documentElement, !e) throw Error(l(452));
        return e;
      case "head":
        if (e = n.head, !e) throw Error(l(453));
        return e;
      case "body":
        if (e = n.body, !e) throw Error(l(454));
        return e;
      default:
        throw Error(l(451));
    }
  }
  function Ax(e, n, o) {
    for (var a in o) {
      var c = o[a];
      o.hasOwnProperty(a) && c != null && Ke(e, n, a, null, eE, c);
    }
    o.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === qn && (e.onclick = null), Wa(e);
  }
  function Kf(e) {
    for (var n = e.attributes; n.length; )
      e.removeAttributeNode(n[0]);
    Wa(e);
  }
  var Rn = /* @__PURE__ */ new Map(), Nx = /* @__PURE__ */ new Set();
  function pa(e) {
    if (typeof e.getRootNode == "function") {
      var n = e.getRootNode();
      if (n.nodeType === 9 || n.nodeType === 11) return n;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var $i = pe.d;
  pe.d = {
    f: EE,
    r: TE,
    D: ME,
    C: OE,
    L: DE,
    m: AE,
    X: jE,
    S: NE,
    M: PE
  };
  function EE() {
    var e = $i.f(), n = tc();
    return e || n;
  }
  function TE(e) {
    var n = Cr(e);
    n !== null && n.tag === 5 && n.type === "form" ? Pv(n) : $i.r(e);
  }
  var ol = typeof document > "u" ? null : document;
  function jx(e, n, o) {
    var a = ol;
    if (a && typeof n == "string" && n) {
      var c = vn(n);
      c = 'link[rel="' + e + '"][href="' + c + '"]', typeof o == "string" && (c += '[crossorigin="' + o + '"]'), Nx.has(c) || (Nx.add(c), e = { rel: e, crossOrigin: o, href: n }, a.querySelector(c) === null && (n = a.createElement("link"), Nt(n, "link", e), St(n), a.head.appendChild(n)));
    }
  }
  function ME(e) {
    $i.D(e), jx("dns-prefetch", e, null);
  }
  function OE(e, n) {
    $i.C(e, n), jx("preconnect", e, n);
  }
  function DE(e, n, o) {
    $i.L(e, n, o);
    var a = ol;
    if (a && e && n) {
      var c = 'link[rel="preload"][as="' + vn(n) + '"]';
      n === "image" && o && o.imageSrcSet ? (c += '[imagesrcset="' + vn(
        o.imageSrcSet
      ) + '"]', typeof o.imageSizes == "string" && (c += '[imagesizes="' + vn(
        o.imageSizes
      ) + '"]')) : c += '[href="' + vn(e) + '"]';
      var d = c;
      switch (n) {
        case "style":
          d = rl(e);
          break;
        case "script":
          d = ll(e);
      }
      if (!(Rn.has(d) || (e = $(
        {
          rel: "preload",
          href: n === "image" && o && o.imageSrcSet ? void 0 : e,
          as: n
        },
        o
      ), Rn.set(d, e), a.querySelector(c) !== null || n === "style" && a.querySelector(ma(d)) || n === "script" && a.querySelector(ga(d))))) {
        var x = a.createElement("link");
        Nt(x, "link", e), n === "style" && (x[Qa] = !0, x.onload = x.onerror = function() {
          qg(x);
        }), St(x), a.head.appendChild(x);
      }
    }
  }
  function AE(e, n) {
    $i.m(e, n);
    var o = ol;
    if (o && e) {
      var a = n && typeof n.as == "string" ? n.as : "script", c = 'link[rel="modulepreload"][as="' + vn(a) + '"][href="' + vn(e) + '"]', d = c;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          d = ll(e);
      }
      if (!Rn.has(d) && (e = $({ rel: "modulepreload", href: e }, n), Rn.set(d, e), o.querySelector(c) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (o.querySelector(ga(d)))
              return;
        }
        a = o.createElement("link"), Nt(a, "link", e), St(a), o.head.appendChild(a);
      }
    }
  }
  function NE(e, n, o) {
    $i.S(e, n, o);
    var a = ol;
    if (a && e) {
      var c = _r(a).hoistableStyles, d = rl(e);
      n = n || "default";
      var x = c.get(d);
      if (!x) {
        var T = { loading: 0, preload: null };
        if (x = a.querySelector(
          ma(d)
        ))
          T.loading = 5;
        else {
          e = $(
            { rel: "stylesheet", href: e, "data-precedence": n },
            o
          ), (o = Rn.get(d)) && Yf(e, o);
          var M = x = a.createElement("link");
          St(M), Nt(M, "link", e), M._p = new Promise(function(k, B) {
            M.onload = k, M.onerror = B;
          }), M.addEventListener("load", function() {
            T.loading |= 1;
          }), M.addEventListener("error", function() {
            T.loading |= 2;
          }), T.loading |= 4, sc(x, n, a);
        }
        x = {
          type: "stylesheet",
          instance: x,
          count: 1,
          state: T
        }, c.set(d, x);
      }
    }
  }
  function jE(e, n) {
    $i.X(e, n);
    var o = ol;
    if (o && e) {
      var a = _r(o).hoistableScripts, c = ll(e), d = a.get(c);
      d || (d = o.querySelector(ga(c)), d || (e = $({ src: e, async: !0 }, n), (n = Rn.get(c)) && Xf(e, n), d = o.createElement("script"), St(d), Nt(d, "link", e), o.head.appendChild(d)), d = {
        type: "script",
        instance: d,
        count: 1,
        state: null
      }, a.set(c, d));
    }
  }
  function PE(e, n) {
    $i.M(e, n);
    var o = ol;
    if (o && e) {
      var a = _r(o).hoistableScripts, c = ll(e), d = a.get(c);
      d || (d = o.querySelector(ga(c)), d || (e = $({ src: e, async: !0, type: "module" }, n), (n = Rn.get(c)) && Xf(e, n), d = o.createElement("script"), St(d), Nt(d, "link", e), o.head.appendChild(d)), d = {
        type: "script",
        instance: d,
        count: 1,
        state: null
      }, a.set(c, d));
    }
  }
  function Px(e, n, o, a) {
    var c = (c = Ht.current) ? pa(c) : null;
    if (!c) throw Error(l(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof o.precedence == "string" && typeof o.href == "string" ? (o = rl(o.href), n = _r(
          c
        ).hoistableStyles, a = n.get(o), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, n.set(o, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (o.rel === "stylesheet" && typeof o.href == "string" && typeof o.precedence == "string") {
          e = rl(o.href);
          var d = _r(
            c
          ).hoistableStyles, x = d.get(e);
          if (x || (c = c.ownerDocument || c, x = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, d.set(e, x), (d = c.querySelector(
            ma(e)
          )) ? d._p || (x.instance = d, x.state.loading = 5) : (d = Rn.get(e), d || (d = {
            rel: "preload",
            as: "style",
            href: o.href,
            crossOrigin: o.crossOrigin,
            integrity: o.integrity,
            media: o.media,
            hrefLang: o.hrefLang,
            referrerPolicy: o.referrerPolicy
          }, Rn.set(e, d)), zE(
            c,
            e,
            d,
            x.state
          ))), n && a === null)
            throw Error(l(528, ""));
          return x;
        }
        if (n && a !== null)
          throw Error(l(529, ""));
        return null;
      case "script":
        return n = o.async, o = o.src, typeof o == "string" && n && typeof n != "function" && typeof n != "symbol" ? (o = ll(o), n = _r(
          c
        ).hoistableScripts, a = n.get(o), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, n.set(o, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(l(444, e));
    }
  }
  function rl(e) {
    return 'href="' + vn(e) + '"';
  }
  function ma(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function zx(e) {
    return $({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function zE(e, n, o, a) {
    if (n = e.querySelector(
      'link[rel="preload"][as="style"][' + n + "]"
    )) {
      if (n[Qa] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      n = e.createElement("link"), n[Qa] = !0, n.onload = n.onerror = qg.bind(null, n), Nt(n, "link", o), St(n), e.head.appendChild(n);
    a.preload = n, n.addEventListener("load", function() {
      return a.loading |= 1;
    }), n.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function ll(e) {
    return '[src="' + vn(e) + '"]';
  }
  function ga(e) {
    return "script[async]" + e;
  }
  function $x(e, n, o) {
    if (n.count++, n.instance === null)
      switch (n.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + vn(o.href) + '"]'
          );
          if (a)
            return n.instance = a, St(a), a;
          var c = $({}, o, {
            "data-href": o.href,
            "data-precedence": o.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), St(a), Nt(a, "style", c), sc(a, o.precedence, e), n.instance = a;
        case "stylesheet":
          c = rl(o.href);
          var d = e.querySelector(
            ma(c)
          );
          if (d)
            return n.state.loading |= 4, n.instance = d, St(d), d;
          a = zx(o), (c = Rn.get(c)) && Yf(a, c), d = (e.ownerDocument || e).createElement("link"), St(d);
          var x = d;
          return x._p = new Promise(function(T, M) {
            x.onload = T, x.onerror = M;
          }), Nt(d, "link", a), n.state.loading |= 4, sc(d, o.precedence, e), n.instance = d;
        case "script":
          return d = ll(o.src), (c = e.querySelector(
            ga(d)
          )) ? (n.instance = c, St(c), c) : (a = o, (c = Rn.get(d)) && (a = $({}, o), Xf(a, c)), e = e.ownerDocument || e, c = e.createElement("script"), St(c), Nt(c, "link", a), e.head.appendChild(c), n.instance = c);
        case "void":
          return null;
        default:
          throw Error(l(443, n.type));
      }
    else
      n.type === "stylesheet" && (n.state.loading & 4) === 0 && (a = n.instance, n.state.loading |= 4, sc(a, o.precedence, e));
    return n.instance;
  }
  function sc(e, n, o) {
    for (var a = o.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), c = a.length ? a[a.length - 1] : null, d = c, x = 0; x < a.length; x++) {
      var T = a[x];
      if (T.dataset.precedence === n) d = T;
      else if (d !== c) break;
    }
    d ? d.parentNode.insertBefore(e, d.nextSibling) : (n = o.nodeType === 9 ? o.head : o, n.insertBefore(e, n.firstChild));
  }
  function Yf(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.title == null && (e.title = n.title);
  }
  function Xf(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.integrity == null && (e.integrity = n.integrity);
  }
  var cc = null;
  function Ix(e, n, o) {
    if (cc === null) {
      var a = /* @__PURE__ */ new Map(), c = cc = /* @__PURE__ */ new Map();
      c.set(o, a);
    } else
      c = cc, a = c.get(o), a || (a = /* @__PURE__ */ new Map(), c.set(o, a));
    if (a.has(e)) return a;
    for (a.set(e, null), o = o.getElementsByTagName(e), c = 0; c < o.length; c++) {
      var d = o[c];
      if (!(d[Dl] || d[Tt] || e === "link" && d.getAttribute("rel") === "stylesheet") && d.namespaceURI !== "http://www.w3.org/2000/svg") {
        var x = d.getAttribute(n) || "";
        x = e + x;
        var T = a.get(x);
        T ? T.push(d) : a.set(x, [d]);
      }
    }
    return a;
  }
  function Zf(e, n, o) {
    e = e.ownerDocument || e, e.head.insertBefore(
      o,
      n === "title" ? e.querySelector("head > title") : null
    );
  }
  function $E(e, n, o) {
    if (o === 1 || n.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof n.precedence != "string" || typeof n.href != "string" || n.href === "")
          break;
        return !0;
      case "link":
        if (typeof n.rel != "string" || typeof n.href != "string" || n.href === "" || n.onLoad || n.onError)
          break;
        switch (n.rel) {
          case "stylesheet":
            return e = n.disabled, typeof n.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (n.async && typeof n.async != "function" && typeof n.async != "symbol" && !n.onLoad && !n.onError && n.src && typeof n.src == "string")
          return !0;
    }
    return !1;
  }
  function Ux(e, n) {
    return e === "img" && n.src != null && n.src !== "" && n.onLoad == null && n.loading !== "lazy";
  }
  function kx(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Lx(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Hx(e, n) {
    typeof n.decode == "function" && (e.imgCount++, n.complete || (e.imgBytes += Lx(n), e.suspenseyImages.push(n)), e = kE.bind(e), n.decode().then(e, e));
  }
  function IE(e, n, o, a) {
    if (o.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (o.state.loading & 4) === 0) {
      if (o.instance === null) {
        var c = rl(a.href), d = n.querySelector(
          ma(c)
        );
        if (d) {
          n = d._p, n !== null && typeof n == "object" && typeof n.then == "function" && (e.count++, e = ha.bind(e), n.then(e, e)), o.state.loading |= 4, o.instance = d, St(d);
          return;
        }
        d = n.ownerDocument || n, a = zx(a), (c = Rn.get(c)) && Yf(a, c), d = d.createElement("link"), St(d);
        var x = d;
        x._p = new Promise(function(T, M) {
          x.onload = T, x.onerror = M;
        }), Nt(d, "link", a), o.instance = d;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(o, n), (n = o.state.preload) && (o.state.loading & 3) === 0 && (e.count++, o = ha.bind(e), n.addEventListener("load", o), n.addEventListener("error", o));
    }
  }
  var uc = 0;
  function UE(e, n) {
    return e.stylesheets && e.count === 0 && fc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(o) {
      var a = setTimeout(function() {
        if (e.stylesheets && fc(e, e.stylesheets), e.unsuspend) {
          var d = e.unsuspend;
          e.unsuspend = null, d();
        }
      }, 6e4 + n);
      0 < e.imgBytes && uc === 0 && (uc = 62500 * nE());
      var c = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && fc(e, e.stylesheets), e.unsuspend)) {
            var d = e.unsuspend;
            e.unsuspend = null, d();
          }
        },
        (e.imgBytes > uc ? 50 : 800) + n
      );
      return e.unsuspend = o, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(c);
      };
    } : null;
  }
  function Vx(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) fc(e, e.stylesheets);
      else if (e.unsuspend) {
        var n = e.unsuspend;
        e.unsuspend = null, n();
      }
    }
  }
  function ha() {
    this.count--, Vx(this);
  }
  function kE() {
    this.imgCount--, Vx(this);
  }
  var dc = null;
  function fc(e, n) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, dc = /* @__PURE__ */ new Map(), n.forEach(LE, e), dc = null, ha.call(e));
  }
  function LE(e, n) {
    if (!(n.state.loading & 4)) {
      var o = dc.get(e);
      if (o) var a = o.get(null);
      else {
        o = /* @__PURE__ */ new Map(), dc.set(e, o);
        for (var c = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), d = 0; d < c.length; d++) {
          var x = c[d];
          (x.nodeName === "LINK" || x.getAttribute("media") !== "not all") && (o.set(x.dataset.precedence, x), a = x);
        }
        a && o.set(null, a);
      }
      c = n.instance, x = c.getAttribute("data-precedence"), d = o.get(x) || a, d === a && o.set(null, c), o.set(x, c), this.count++, a = ha.bind(this), c.addEventListener("load", a), c.addEventListener("error", a), d ? d.parentNode.insertBefore(c, d.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(c, e.firstChild)), n.state.loading |= 4;
    }
  }
  var al = {
    $$typeof: he,
    Provider: null,
    Consumer: null,
    _currentValue: L,
    _currentValue2: L,
    _threadCount: 0
  };
  function HE(e, n, o, a, c, d, x, T, M) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ou(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ou(0), this.hiddenUpdates = Ou(null), this.identifierPrefix = a, this.onUncaughtError = c, this.onCaughtError = d, this.onRecoverableError = x, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = M, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Bx(e, n, o, a, c, d, x, T, M, k, B, X) {
    return e = new HE(
      e,
      n,
      o,
      x,
      M,
      k,
      B,
      X,
      T
    ), n = 1, d === !0 && (n |= 24), d = Kt(3, null, null, n), e.current = d, d.stateNode = e, n = ud(), n.refCount++, e.pooledCache = n, n.refCount++, d.memoizedState = {
      element: a,
      isDehydrated: o,
      cache: n
    }, md(d), e;
  }
  function Gx(e) {
    return e ? (e = jr, e) : jr;
  }
  function Fx(e, n, o, a, c, d) {
    c = Gx(c), a.context === null ? a.context = c : a.pendingContext = c, a = so(n), a.payload = { element: o }, d = d === void 0 ? null : d, d !== null && (a.callback = d), o = co(e, a, n), o !== null && (Qt(o, e, n), Kl(o, e, n));
  }
  function qx(e, n) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var o = e.retryLane;
      e.retryLane = o !== 0 && o < n ? o : n;
    }
  }
  function Qf(e, n) {
    qx(e, n), (e = e.alternate) && qx(e, n);
  }
  function Kx(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = Fo(e, 67108864);
      n !== null && Qt(n, e, 67108864), Qf(e, 67108864);
    }
  }
  function Yx(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = dn();
      n = Du(n);
      var o = Fo(e, n);
      o !== null && Qt(o, e, n), Qf(e, n);
    }
  }
  var sl = !0;
  function VE(e, n, o, a) {
    var c = se.T;
    se.T = null;
    var d = pe.p;
    try {
      pe.p = 2, Wf(e, n, o, a);
    } finally {
      pe.p = d, se.T = c;
    }
  }
  function BE(e, n, o, a) {
    var c = se.T;
    se.T = null;
    var d = pe.p;
    try {
      pe.p = 8, Wf(e, n, o, a);
    } finally {
      pe.p = d, se.T = c;
    }
  }
  function Wf(e, n, o, a) {
    if (sl) {
      var c = Jf(a);
      if (c === null)
        jf(
          e,
          n,
          a,
          pc,
          o
        ), Zx(e, a);
      else if (FE(
        c,
        e,
        n,
        o,
        a
      ))
        a.stopPropagation();
      else if (Zx(e, a), n & 4 && -1 < GE.indexOf(e)) {
        for (; c !== null; ) {
          var d = Cr(c);
          if (d !== null)
            switch (d.tag) {
              case 3:
                if (d = d.stateNode, d.current.memoizedState.isDehydrated) {
                  var x = Lo(d.pendingLanes);
                  if (x !== 0) {
                    var T = d;
                    for (T.pendingLanes |= 2, T.entangledLanes |= 2; x; ) {
                      var M = 1 << 31 - on(x);
                      T.entanglements[1] |= M, x &= ~M;
                    }
                    ni(d), (Be & 6) === 0 && (Ws = tn() + 500, ca(0));
                  }
                }
                break;
              case 31:
              case 13:
                T = Fo(d, 2), T !== null && Qt(T, d, 2), tc(), Qf(d, 2);
            }
          if (d = Jf(a), d === null && jf(
            e,
            n,
            a,
            pc,
            o
          ), d === c) break;
          c = d;
        }
        c !== null && a.stopPropagation();
      } else
        jf(
          e,
          n,
          a,
          null,
          o
        );
    }
  }
  function Jf(e) {
    return e = Iu(e), ep(e);
  }
  var pc = null;
  function ep(e) {
    if (pc = null, e = Ho(e), e !== null) {
      var n = u(e);
      if (n === null) e = null;
      else {
        var o = n.tag;
        if (o === 13) {
          if (e = f(n), e !== null) return e;
          e = null;
        } else if (o === 31) {
          if (e = p(n), e !== null) return e;
          e = null;
        } else if (o === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated)
            return n.tag === 3 ? n.stateNode.containerInfo : null;
          e = null;
        } else n !== e && (e = null);
      }
    }
    return pc = e, null;
  }
  function Xx(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (nR()) {
          case Pg:
            return 2;
          case zg:
            return 8;
          case qa:
          case iR:
            return 32;
          case $g:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var tp = !1, Co = null, _o = null, wo = null, va = /* @__PURE__ */ new Map(), ya = /* @__PURE__ */ new Map(), Ro = [], GE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Zx(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        Co = null;
        break;
      case "dragenter":
      case "dragleave":
        _o = null;
        break;
      case "mouseover":
      case "mouseout":
        wo = null;
        break;
      case "pointerover":
      case "pointerout":
        va.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ya.delete(n.pointerId);
    }
  }
  function xa(e, n, o, a, c, d) {
    return e === null || e.nativeEvent !== d ? (e = {
      blockedOn: n,
      domEventName: o,
      eventSystemFlags: a,
      nativeEvent: d,
      targetContainers: [c]
    }, n !== null && (n = Cr(n), n !== null && Kx(n)), e) : (e.eventSystemFlags |= a, n = e.targetContainers, c !== null && n.indexOf(c) === -1 && n.push(c), e);
  }
  function FE(e, n, o, a, c) {
    switch (n) {
      case "focusin":
        return Co = xa(
          Co,
          e,
          n,
          o,
          a,
          c
        ), !0;
      case "dragenter":
        return _o = xa(
          _o,
          e,
          n,
          o,
          a,
          c
        ), !0;
      case "mouseover":
        return wo = xa(
          wo,
          e,
          n,
          o,
          a,
          c
        ), !0;
      case "pointerover":
        var d = c.pointerId;
        return va.set(
          d,
          xa(
            va.get(d) || null,
            e,
            n,
            o,
            a,
            c
          )
        ), !0;
      case "gotpointercapture":
        return d = c.pointerId, ya.set(
          d,
          xa(
            ya.get(d) || null,
            e,
            n,
            o,
            a,
            c
          )
        ), !0;
    }
    return !1;
  }
  function Qx(e) {
    var n = Ho(e.target);
    if (n !== null) {
      var o = u(n);
      if (o !== null) {
        if (n = o.tag, n === 13) {
          if (n = f(o), n !== null) {
            e.blockedOn = n, Bg(e.priority, function() {
              Yx(o);
            });
            return;
          }
        } else if (n === 31) {
          if (n = p(o), n !== null) {
            e.blockedOn = n, Bg(e.priority, function() {
              Yx(o);
            });
            return;
          }
        } else if (n === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function mc(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var o = Jf(e.nativeEvent);
      if (o === null) {
        o = e.nativeEvent;
        var a = new o.constructor(
          o.type,
          o
        );
        $u = a, o.target.dispatchEvent(a), $u = null;
      } else
        return n = Cr(o), n !== null && Kx(n), e.blockedOn = o, !1;
      n.shift();
    }
    return !0;
  }
  function Wx(e, n, o) {
    mc(e) && o.delete(n);
  }
  function qE() {
    tp = !1, Co !== null && mc(Co) && (Co = null), _o !== null && mc(_o) && (_o = null), wo !== null && mc(wo) && (wo = null), va.forEach(Wx), ya.forEach(Wx);
  }
  function gc(e, n) {
    e.blockedOn === n && (e.blockedOn = null, tp || (tp = !0, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      qE
    )));
  }
  var hc = null;
  function Jx(e) {
    hc !== e && (hc = e, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      function() {
        hc === e && (hc = null);
        for (var n = 0; n < e.length; n += 3) {
          var o = e[n], a = e[n + 1], c = e[n + 2];
          if (typeof a != "function") {
            if (ep(a || o) === null)
              continue;
            break;
          }
          var d = Cr(o);
          d !== null && (e.splice(n, 3), n -= 3, zd(
            d,
            {
              pending: !0,
              data: c,
              method: o.method,
              action: a
            },
            a,
            c
          ));
        }
      }
    ));
  }
  function cl(e) {
    function n(M) {
      return gc(M, e);
    }
    Co !== null && gc(Co, e), _o !== null && gc(_o, e), wo !== null && gc(wo, e), va.forEach(n), ya.forEach(n);
    for (var o = 0; o < Ro.length; o++) {
      var a = Ro[o];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Ro.length && (o = Ro[0], o.blockedOn === null); )
      Qx(o), o.blockedOn === null && Ro.shift();
    if (o = (e.ownerDocument || e).$$reactFormReplay, o != null)
      for (a = 0; a < o.length; a += 3) {
        var c = o[a], d = o[a + 1], x = c[qt] || null;
        if (typeof d == "function")
          x || Jx(o);
        else if (x) {
          var T = null;
          if (d && d.hasAttribute("formAction")) {
            if (c = d, x = d[qt] || null)
              T = x.formAction;
            else if (ep(c) !== null) continue;
          } else T = x.action;
          typeof T == "function" ? o[a + 1] = T : (o.splice(a, 3), a -= 3), Jx(o);
        }
      }
  }
  function e0() {
    function e(d) {
      d.canIntercept && d.info === "react-transition" && d.intercept({
        handler: function() {
          return new Promise(function(x) {
            return c = x;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function n() {
      c !== null && (c(), c = null), a || setTimeout(o, 20);
    }
    function o() {
      if (!a && !navigation.transition) {
        var d = navigation.currentEntry;
        d && d.url != null && navigation.navigate(d.url, {
          state: d.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, c = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", n), navigation.addEventListener("navigateerror", n), setTimeout(o, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", n), navigation.removeEventListener("navigateerror", n), c !== null && (c(), c = null);
      };
    }
  }
  function np(e) {
    this._internalRoot = e;
  }
  vc.prototype.render = np.prototype.render = function(e) {
    var n = this._internalRoot;
    if (n === null) throw Error(l(409));
    var o = n.current, a = dn();
    Fx(o, a, e, n, null, null);
  }, vc.prototype.unmount = np.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var n = e.containerInfo;
      Fx(e.current, 2, null, e, null, null), tc(), n[Sr] = null;
    }
  };
  function vc(e) {
    this._internalRoot = e;
  }
  vc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var n = Vg();
      e = { blockedOn: null, target: e, priority: n };
      for (var o = 0; o < Ro.length && n !== 0 && n < Ro[o].priority; o++) ;
      Ro.splice(o, 0, e), o === 0 && Qx(e);
    }
  };
  var t0 = i.version;
  if (t0 !== "19.3.1")
    throw Error(
      l(
        527,
        t0,
        "19.3.1"
      )
    );
  pe.findDOMNode = function(e) {
    var n = e._reactInternals;
    if (n === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = b(n), e = e !== null ? C(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var KE = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: se,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var yc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!yc.isDisabled && yc.supportsFiber)
      try {
        Tl = yc.inject(
          KE
        ), nn = yc;
      } catch {
      }
  }
  return Sa.createRoot = function(e, n) {
    if (!s(e)) throw Error(l(299));
    var o = !1, a = "", c = Gv, d = Fv, x = qv;
    return n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (a = n.identifierPrefix), n.onUncaughtError !== void 0 && (c = n.onUncaughtError), n.onCaughtError !== void 0 && (d = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError)), n = Bx(
      e,
      1,
      !1,
      null,
      null,
      o,
      a,
      null,
      c,
      d,
      x,
      e0
    ), e[Sr] = n.current, Nf(e), new np(n);
  }, Sa.hydrateRoot = function(e, n, o) {
    if (!s(e)) throw Error(l(299));
    var a = !1, c = "", d = Gv, x = Fv, T = qv, M = null;
    return o != null && (o.unstable_strictMode === !0 && (a = !0), o.identifierPrefix !== void 0 && (c = o.identifierPrefix), o.onUncaughtError !== void 0 && (d = o.onUncaughtError), o.onCaughtError !== void 0 && (x = o.onCaughtError), o.onRecoverableError !== void 0 && (T = o.onRecoverableError), o.formState !== void 0 && (M = o.formState)), n = Bx(
      e,
      1,
      !0,
      n,
      o ?? null,
      a,
      c,
      M,
      d,
      x,
      T,
      e0
    ), n.context = Gx(null), o = n.current, a = dn(), a = Du(a), c = so(a), c.callback = null, co(o, c, a), o = a, n.current.lanes = o, Ol(n, o), ni(n), e[Sr] = n.current, Nf(e), new vc(n);
  }, Sa.version = "19.3.1", Sa;
}
var h0;
function AT() {
  if (h0) return rp.exports;
  h0 = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (i) {
        console.error(i);
      }
  }
  return t(), rp.exports = DT(), rp.exports;
}
var NT = AT(), m = Am();
const ml = /* @__PURE__ */ _b(m), Et = /* @__PURE__ */ XE({
  __proto__: null,
  default: ml
}, [m]);
async function kp(t, i) {
  const r = [], l = /* @__PURE__ */ new Set();
  let s;
  do {
    i.throwIfAborted();
    const u = await t(s);
    if (r.push(...u.items), s = u.nextCursor, s && l.has(s)) throw new Error("repeated_cursor");
    s && l.add(s);
  } while (s);
  return r;
}
function jb(t, i) {
  const r = t instanceof Rt ? t.status : 0;
  return ({
    400: ["请检查上游地址、供应商和认证方式。", "Check the endpoint and authentication settings."],
    401: ["登录已失效，请重新登录。", "Sign in again."],
    403: ["无权读取供应商模型，请联系管理员。", "Provider permission required."],
    422: ["无法读取模型列表。请检查 API Key 和模型发现授权是否有效，必要时重新接入供应商。", "Check the API key and discovery grant."],
    429: ["请求过于频繁，请稍后重试。", "Rate limited. Try again later."],
    502: ["未能从上游获取模型。请确认地址可达且支持列出模型。", "Upstream discovery failed. Check the endpoint."],
    503: ["模型发现服务暂不可用，请稍后重试。", "Discovery service unavailable."]
  }[r] ?? ["请求失败，请检查网络并重试。", "Request failed. Check the network."])[i ? 0 : 1] + (r ? " (HTTP " + r + ")" : "");
}
function zt(t) {
  return JSON.stringify([t.connectionKey, t.connectionRevision]);
}
function Gc(t, i, r) {
  const [l, s] = m.useState({});
  return m.useEffect(() => {
    const u = new AbortController(), f = u.signal;
    return s({}), (i === "connections" || i === "pricing") && t.hasCapability(No.routes) ? kp((p) => Mm(t, p, f, 100), f).then((p) => {
      f.aborted || s({ routes: p.filter((g) => g.status === "published") });
    }).catch(() => {
      f.aborted || s({ failed: !0 });
    }) : i === "routes" && t.hasCapability(No.pricing) && kp((p) => Tm(t, p, f, 100), f).then((p) => {
      f.aborted || s({ prices: p });
    }).catch(() => {
      f.aborted || s({ failed: !0 });
    }), () => u.abort();
  }, [i, r, t]), l;
}
function Lp(t, i) {
  const r = /* @__PURE__ */ new Set();
  for (const l of t) {
    const s = l.routingPolicy;
    for (const u of [l, ...(s == null ? void 0 : s.targets) ?? [], ...(s == null ? void 0 : s.fallbacks) ?? [], ...(s == null ? void 0 : s.overrides) ?? []])
      ("pricingRevision" in i ? i.pricingRevision === u.pricingRevision : zt(i) === zt(u)) && r.add(u.upstreamModel);
  }
  return [...r];
}
function jT(t, i) {
  const r = m.createContext(i), l = (u) => {
    const { children: f, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: f });
  };
  l.displayName = t + "Provider";
  function s(u) {
    const f = m.useContext(r);
    if (f) return f;
    if (i !== void 0) return i;
    throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return [l, s];
}
function Pb(t, i = []) {
  let r = [];
  function l(u, f) {
    const p = m.createContext(f), g = r.length;
    r = [...r, f];
    const b = (v) => {
      var E;
      const { scope: y, children: _, ...w } = v, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: R, children: _ });
    };
    b.displayName = u + "Provider";
    function C(v, y) {
      var S;
      const _ = ((S = y == null ? void 0 : y[t]) == null ? void 0 : S[g]) || p, w = m.useContext(_);
      if (w) return w;
      if (f !== void 0) return f;
      throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return [b, C];
  }
  const s = () => {
    const u = r.map((f) => m.createContext(f));
    return function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    };
  };
  return s.scopeName = t, [l, PT(s, ...i)];
}
function PT(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = () => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return function(u) {
      const f = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: f }), [f]);
    };
  };
  return r.scopeName = i.scopeName, r;
}
function v0(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
function zb(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = v0(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : v0(t[s], null);
        }
      };
  };
}
function Fi(...t) {
  return m.useCallback(zb(...t), t);
}
function ki(t, i, { checkForDefaultPrevented: r = !0 } = {}) {
  return function(s) {
    if (t == null || t(s), r === !1 || !s.defaultPrevented)
      return i == null ? void 0 : i(s);
  };
}
var Fc = globalThis != null && globalThis.document ? m.useLayoutEffect : () => {
}, zT = Et[" useId ".trim().toString()] || (() => {
}), $T = 0;
function up(t) {
  const [i, r] = m.useState(zT());
  return Fc(() => {
    r((l) => l ?? String($T++));
  }, [t]), t || (i ? `radix-${i}` : "");
}
function yl(t) {
  const i = m.useRef(t);
  return m.useEffect(() => {
    i.current = t;
  }), m.useMemo(() => (...r) => {
    var l;
    return (l = i.current) == null ? void 0 : l.call(i, ...r);
  }, []);
}
function IT({
  prop: t,
  defaultProp: i,
  onChange: r = () => {
  }
}) {
  const [l, s] = UT({ defaultProp: i, onChange: r }), u = t !== void 0, f = u ? t : l, p = yl(r), g = m.useCallback(
    (b) => {
      if (u) {
        const v = typeof b == "function" ? b(t) : b;
        v !== t && p(v);
      } else
        s(b);
    },
    [u, t, s, p]
  );
  return [f, g];
}
function UT({
  defaultProp: t,
  onChange: i
}) {
  const r = m.useState(t), [l] = r, s = m.useRef(l), u = yl(i);
  return m.useEffect(() => {
    s.current !== l && (u(l), s.current = l);
  }, [l, s, u]), r;
}
var Lt = Nb();
const kT = /* @__PURE__ */ _b(Lt);
// @__NO_SIDE_EFFECTS__
function $b(t) {
  const i = /* @__PURE__ */ LT(t), r = m.forwardRef((l, s) => {
    const { children: u, ...f } = l, p = m.Children.toArray(u), g = p.find(VT);
    if (g) {
      const b = g.props.children, C = p.map((v) => v === g ? m.Children.count(b) > 1 ? m.Children.only(null) : m.isValidElement(b) ? b.props.children : null : v);
      return /* @__PURE__ */ h.jsx(i, { ...f, ref: s, children: m.isValidElement(b) ? m.cloneElement(b, void 0, C) : null });
    }
    return /* @__PURE__ */ h.jsx(i, { ...f, ref: s, children: u });
  });
  return r.displayName = `${t}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function LT(t) {
  const i = m.forwardRef((r, l) => {
    const { children: s, ...u } = r;
    if (m.isValidElement(s)) {
      const f = GT(s), p = BT(u, s.props);
      return s.type !== m.Fragment && (p.ref = l ? zb(l, f) : f), m.cloneElement(s, p);
    }
    return m.Children.count(s) > 1 ? m.Children.only(null) : null;
  });
  return i.displayName = `${t}.SlotClone`, i;
}
var Ib = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function HT(t) {
  const i = ({ children: r }) => /* @__PURE__ */ h.jsx(h.Fragment, { children: r });
  return i.displayName = `${t}.Slottable`, i.__radixId = Ib, i;
}
function VT(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === Ib;
}
function BT(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      u(...p), s(...p);
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" && (r[l] = [s, u].filter(Boolean).join(" "));
  }
  return { ...t, ...r };
}
function GT(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
var FT = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "span",
  "svg",
  "ul"
], qi = FT.reduce((t, i) => {
  const r = /* @__PURE__ */ $b(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: f, ...p } = s, g = f ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function qT(t, i) {
  t && Lt.flushSync(() => t.dispatchEvent(i));
}
function KT(t) {
  const i = m.useRef(t);
  return m.useEffect(() => {
    i.current = t;
  }), m.useMemo(() => (...r) => {
    var l;
    return (l = i.current) == null ? void 0 : l.call(i, ...r);
  }, []);
}
function YT(t, i = globalThis == null ? void 0 : globalThis.document) {
  const r = KT(t);
  m.useEffect(() => {
    const l = (s) => {
      s.key === "Escape" && r(s);
    };
    return i.addEventListener("keydown", l, { capture: !0 }), () => i.removeEventListener("keydown", l, { capture: !0 });
  }, [r, i]);
}
var XT = "DismissableLayer", Hp = "dismissableLayer.update", ZT = "dismissableLayer.pointerDownOutside", QT = "dismissableLayer.focusOutside", y0, Ub = m.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), kb = m.forwardRef(
  (t, i) => {
    const {
      disableOutsidePointerEvents: r = !1,
      onEscapeKeyDown: l,
      onPointerDownOutside: s,
      onFocusOutside: u,
      onInteractOutside: f,
      onDismiss: p,
      ...g
    } = t, b = m.useContext(Ub), [C, v] = m.useState(null), y = (C == null ? void 0 : C.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = m.useState({}), w = Fi(i, ($) => v($)), S = Array.from(b.layers), [R] = [...b.layersWithOutsidePointerEventsDisabled].slice(-1), E = S.indexOf(R), A = C ? S.indexOf(C) : -1, N = b.layersWithOutsidePointerEventsDisabled.size > 0, D = A >= E, j = eM(($) => {
      const G = $.target, W = [...b.branches].some((Q) => Q.contains(G));
      !D || W || (s == null || s($), f == null || f($), $.defaultPrevented || p == null || p());
    }, y), P = tM(($) => {
      const G = $.target;
      [...b.branches].some((Q) => Q.contains(G)) || (u == null || u($), f == null || f($), $.defaultPrevented || p == null || p());
    }, y);
    return YT(($) => {
      A === b.layers.size - 1 && (l == null || l($), !$.defaultPrevented && p && ($.preventDefault(), p()));
    }, y), m.useEffect(() => {
      if (C)
        return r && (b.layersWithOutsidePointerEventsDisabled.size === 0 && (y0 = y.body.style.pointerEvents, y.body.style.pointerEvents = "none"), b.layersWithOutsidePointerEventsDisabled.add(C)), b.layers.add(C), x0(), () => {
          r && b.layersWithOutsidePointerEventsDisabled.size === 1 && (y.body.style.pointerEvents = y0);
        };
    }, [C, y, r, b]), m.useEffect(() => () => {
      C && (b.layers.delete(C), b.layersWithOutsidePointerEventsDisabled.delete(C), x0());
    }, [C, b]), m.useEffect(() => {
      const $ = () => _({});
      return document.addEventListener(Hp, $), () => document.removeEventListener(Hp, $);
    }, []), /* @__PURE__ */ h.jsx(
      qi.div,
      {
        ...g,
        ref: w,
        style: {
          pointerEvents: N ? D ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: ki(t.onFocusCapture, P.onFocusCapture),
        onBlurCapture: ki(t.onBlurCapture, P.onBlurCapture),
        onPointerDownCapture: ki(
          t.onPointerDownCapture,
          j.onPointerDownCapture
        )
      }
    );
  }
);
kb.displayName = XT;
var WT = "DismissableLayerBranch", JT = m.forwardRef((t, i) => {
  const r = m.useContext(Ub), l = m.useRef(null), s = Fi(i, l);
  return m.useEffect(() => {
    const u = l.current;
    if (u)
      return r.branches.add(u), () => {
        r.branches.delete(u);
      };
  }, [r.branches]), /* @__PURE__ */ h.jsx(qi.div, { ...t, ref: s });
});
JT.displayName = WT;
function eM(t, i = globalThis == null ? void 0 : globalThis.document) {
  const r = yl(t), l = m.useRef(!1), s = m.useRef(() => {
  });
  return m.useEffect(() => {
    const u = (p) => {
      if (p.target && !l.current) {
        let g = function() {
          Lb(
            ZT,
            r,
            b,
            { discrete: !0 }
          );
        };
        const b = { originalEvent: p };
        p.pointerType === "touch" ? (i.removeEventListener("click", s.current), s.current = g, i.addEventListener("click", s.current, { once: !0 })) : g();
      } else
        i.removeEventListener("click", s.current);
      l.current = !1;
    }, f = window.setTimeout(() => {
      i.addEventListener("pointerdown", u);
    }, 0);
    return () => {
      window.clearTimeout(f), i.removeEventListener("pointerdown", u), i.removeEventListener("click", s.current);
    };
  }, [i, r]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => l.current = !0
  };
}
function tM(t, i = globalThis == null ? void 0 : globalThis.document) {
  const r = yl(t), l = m.useRef(!1);
  return m.useEffect(() => {
    const s = (u) => {
      u.target && !l.current && Lb(QT, r, { originalEvent: u }, {
        discrete: !1
      });
    };
    return i.addEventListener("focusin", s), () => i.removeEventListener("focusin", s);
  }, [i, r]), {
    onFocusCapture: () => l.current = !0,
    onBlurCapture: () => l.current = !1
  };
}
function x0() {
  const t = new CustomEvent(Hp);
  document.dispatchEvent(t);
}
function Lb(t, i, r, { discrete: l }) {
  const s = r.originalEvent.target, u = new CustomEvent(t, { bubbles: !1, cancelable: !0, detail: r });
  i && s.addEventListener(t, i, { once: !0 }), l ? qT(s, u) : s.dispatchEvent(u);
}
var dp = "focusScope.autoFocusOnMount", fp = "focusScope.autoFocusOnUnmount", b0 = { bubbles: !1, cancelable: !0 }, nM = "FocusScope", Hb = m.forwardRef((t, i) => {
  const {
    loop: r = !1,
    trapped: l = !1,
    onMountAutoFocus: s,
    onUnmountAutoFocus: u,
    ...f
  } = t, [p, g] = m.useState(null), b = yl(s), C = yl(u), v = m.useRef(null), y = Fi(i, (S) => g(S)), _ = m.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  m.useEffect(() => {
    if (l) {
      let S = function(N) {
        if (_.paused || !p) return;
        const D = N.target;
        p.contains(D) ? v.current = D : To(v.current, { select: !0 });
      }, R = function(N) {
        if (_.paused || !p) return;
        const D = N.relatedTarget;
        D !== null && (p.contains(D) || To(v.current, { select: !0 }));
      }, E = function(N) {
        if (document.activeElement === document.body)
          for (const j of N)
            j.removedNodes.length > 0 && To(p);
      };
      document.addEventListener("focusin", S), document.addEventListener("focusout", R);
      const A = new MutationObserver(E);
      return p && A.observe(p, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", S), document.removeEventListener("focusout", R), A.disconnect();
      };
    }
  }, [l, p, _.paused]), m.useEffect(() => {
    if (p) {
      C0.add(_);
      const S = document.activeElement;
      if (!p.contains(S)) {
        const E = new CustomEvent(dp, b0);
        p.addEventListener(dp, b), p.dispatchEvent(E), E.defaultPrevented || (iM(sM(Vb(p)), { select: !0 }), document.activeElement === S && To(p));
      }
      return () => {
        p.removeEventListener(dp, b), setTimeout(() => {
          const E = new CustomEvent(fp, b0);
          p.addEventListener(fp, C), p.dispatchEvent(E), E.defaultPrevented || To(S ?? document.body, { select: !0 }), p.removeEventListener(fp, C), C0.remove(_);
        }, 0);
      };
    }
  }, [p, b, C, _]);
  const w = m.useCallback(
    (S) => {
      if (!r && !l || _.paused) return;
      const R = S.key === "Tab" && !S.altKey && !S.ctrlKey && !S.metaKey, E = document.activeElement;
      if (R && E) {
        const A = S.currentTarget, [N, D] = oM(A);
        N && D ? !S.shiftKey && E === D ? (S.preventDefault(), r && To(N, { select: !0 })) : S.shiftKey && E === N && (S.preventDefault(), r && To(D, { select: !0 })) : E === A && S.preventDefault();
      }
    },
    [r, l, _.paused]
  );
  return /* @__PURE__ */ h.jsx(qi.div, { tabIndex: -1, ...f, ref: y, onKeyDown: w });
});
Hb.displayName = nM;
function iM(t, { select: i = !1 } = {}) {
  const r = document.activeElement;
  for (const l of t)
    if (To(l, { select: i }), document.activeElement !== r) return;
}
function oM(t) {
  const i = Vb(t), r = S0(i, t), l = S0(i.reverse(), t);
  return [r, l];
}
function Vb(t) {
  const i = [], r = document.createTreeWalker(t, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (l) => {
      const s = l.tagName === "INPUT" && l.type === "hidden";
      return l.disabled || l.hidden || s ? NodeFilter.FILTER_SKIP : l.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; r.nextNode(); ) i.push(r.currentNode);
  return i;
}
function S0(t, i) {
  for (const r of t)
    if (!rM(r, { upTo: i })) return r;
}
function rM(t, { upTo: i }) {
  if (getComputedStyle(t).visibility === "hidden") return !0;
  for (; t; ) {
    if (i !== void 0 && t === i) return !1;
    if (getComputedStyle(t).display === "none") return !0;
    t = t.parentElement;
  }
  return !1;
}
function lM(t) {
  return t instanceof HTMLInputElement && "select" in t;
}
function To(t, { select: i = !1 } = {}) {
  if (t && t.focus) {
    const r = document.activeElement;
    t.focus({ preventScroll: !0 }), t !== r && lM(t) && i && t.select();
  }
}
var C0 = aM();
function aM() {
  let t = [];
  return {
    add(i) {
      const r = t[0];
      i !== r && (r == null || r.pause()), t = _0(t, i), t.unshift(i);
    },
    remove(i) {
      var r;
      t = _0(t, i), (r = t[0]) == null || r.resume();
    }
  };
}
function _0(t, i) {
  const r = [...t], l = r.indexOf(i);
  return l !== -1 && r.splice(l, 1), r;
}
function sM(t) {
  return t.filter((i) => i.tagName !== "A");
}
var cM = "Portal", Bb = m.forwardRef((t, i) => {
  var p;
  const { container: r, ...l } = t, [s, u] = m.useState(!1);
  Fc(() => u(!0), []);
  const f = r || s && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
  return f ? kT.createPortal(/* @__PURE__ */ h.jsx(qi.div, { ...l, ref: i }), f) : null;
});
Bb.displayName = cM;
function uM(t, i) {
  return m.useReducer((r, l) => i[r][l] ?? r, t);
}
var tu = (t) => {
  const { present: i, children: r } = t, l = dM(i), s = typeof r == "function" ? r({ present: l.isPresent }) : m.Children.only(r), u = Fi(l.ref, fM(s));
  return typeof r == "function" || l.isPresent ? m.cloneElement(s, { ref: u }) : null;
};
tu.displayName = "Presence";
function dM(t) {
  const [i, r] = m.useState(), l = m.useRef({}), s = m.useRef(t), u = m.useRef("none"), f = t ? "mounted" : "unmounted", [p, g] = uM(f, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return m.useEffect(() => {
    const b = bc(l.current);
    u.current = p === "mounted" ? b : "none";
  }, [p]), Fc(() => {
    const b = l.current, C = s.current;
    if (C !== t) {
      const y = u.current, _ = bc(b);
      t ? g("MOUNT") : _ === "none" || (b == null ? void 0 : b.display) === "none" ? g("UNMOUNT") : g(C && y !== _ ? "ANIMATION_OUT" : "UNMOUNT"), s.current = t;
    }
  }, [t, g]), Fc(() => {
    if (i) {
      let b;
      const C = i.ownerDocument.defaultView ?? window, v = (_) => {
        const S = bc(l.current).includes(_.animationName);
        if (_.target === i && S && (g("ANIMATION_END"), !s.current)) {
          const R = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", b = C.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = R);
          });
        }
      }, y = (_) => {
        _.target === i && (u.current = bc(l.current));
      };
      return i.addEventListener("animationstart", y), i.addEventListener("animationcancel", v), i.addEventListener("animationend", v), () => {
        C.clearTimeout(b), i.removeEventListener("animationstart", y), i.removeEventListener("animationcancel", v), i.removeEventListener("animationend", v);
      };
    } else
      g("ANIMATION_END");
  }, [i, g]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: m.useCallback((b) => {
      b && (l.current = getComputedStyle(b)), r(b);
    }, [])
  };
}
function bc(t) {
  return (t == null ? void 0 : t.animationName) || "none";
}
function fM(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
var pp = 0;
function pM() {
  m.useEffect(() => {
    const t = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", t[0] ?? w0()), document.body.insertAdjacentElement("beforeend", t[1] ?? w0()), pp++, () => {
      pp === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((i) => i.remove()), pp--;
    };
  }, []);
}
function w0() {
  const t = document.createElement("span");
  return t.setAttribute("data-radix-focus-guard", ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
var ri = function() {
  return ri = Object.assign || function(i) {
    for (var r, l = 1, s = arguments.length; l < s; l++) {
      r = arguments[l];
      for (var u in r) Object.prototype.hasOwnProperty.call(r, u) && (i[u] = r[u]);
    }
    return i;
  }, ri.apply(this, arguments);
};
function Gb(t, i) {
  var r = {};
  for (var l in t) Object.prototype.hasOwnProperty.call(t, l) && i.indexOf(l) < 0 && (r[l] = t[l]);
  if (t != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, l = Object.getOwnPropertySymbols(t); s < l.length; s++)
      i.indexOf(l[s]) < 0 && Object.prototype.propertyIsEnumerable.call(t, l[s]) && (r[l[s]] = t[l[s]]);
  return r;
}
function mM(t, i, r) {
  if (r || arguments.length === 2) for (var l = 0, s = i.length, u; l < s; l++)
    (u || !(l in i)) && (u || (u = Array.prototype.slice.call(i, 0, l)), u[l] = i[l]);
  return t.concat(u || Array.prototype.slice.call(i));
}
var zc = "right-scroll-bar-position", $c = "width-before-scroll-bar", gM = "with-scroll-bars-hidden", hM = "--removed-body-scroll-bar-size";
function mp(t, i) {
  return typeof t == "function" ? t(i) : t && (t.current = i), t;
}
function vM(t, i) {
  var r = m.useState(function() {
    return {
      // value
      value: t,
      // last callback
      callback: i,
      // "memoized" public interface
      facade: {
        get current() {
          return r.value;
        },
        set current(l) {
          var s = r.value;
          s !== l && (r.value = l, r.callback(l, s));
        }
      }
    };
  })[0];
  return r.callback = i, r.facade;
}
var yM = typeof window < "u" ? m.useLayoutEffect : m.useEffect, R0 = /* @__PURE__ */ new WeakMap();
function xM(t, i) {
  var r = vM(null, function(l) {
    return t.forEach(function(s) {
      return mp(s, l);
    });
  });
  return yM(function() {
    var l = R0.get(r);
    if (l) {
      var s = new Set(l), u = new Set(t), f = r.current;
      s.forEach(function(p) {
        u.has(p) || mp(p, null);
      }), u.forEach(function(p) {
        s.has(p) || mp(p, f);
      });
    }
    R0.set(r, t);
  }, [t]), r;
}
function bM(t) {
  return t;
}
function SM(t, i) {
  i === void 0 && (i = bM);
  var r = [], l = !1, s = {
    read: function() {
      if (l)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return r.length ? r[r.length - 1] : t;
    },
    useMedium: function(u) {
      var f = i(u, l);
      return r.push(f), function() {
        r = r.filter(function(p) {
          return p !== f;
        });
      };
    },
    assignSyncMedium: function(u) {
      for (l = !0; r.length; ) {
        var f = r;
        r = [], f.forEach(u);
      }
      r = {
        push: function(p) {
          return u(p);
        },
        filter: function() {
          return r;
        }
      };
    },
    assignMedium: function(u) {
      l = !0;
      var f = [];
      if (r.length) {
        var p = r;
        r = [], p.forEach(u), f = r;
      }
      var g = function() {
        var C = f;
        f = [], C.forEach(u);
      }, b = function() {
        return Promise.resolve().then(g);
      };
      b(), r = {
        push: function(C) {
          f.push(C), b();
        },
        filter: function(C) {
          return f = f.filter(C), r;
        }
      };
    }
  };
  return s;
}
function CM(t) {
  t === void 0 && (t = {});
  var i = SM(null);
  return i.options = ri({ async: !0, ssr: !1 }, t), i;
}
var Fb = function(t) {
  var i = t.sideCar, r = Gb(t, ["sideCar"]);
  if (!i)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var l = i.read();
  if (!l)
    throw new Error("Sidecar medium not found");
  return m.createElement(l, ri({}, r));
};
Fb.isSideCarExport = !0;
function _M(t, i) {
  return t.useMedium(i), Fb;
}
var qb = CM(), gp = function() {
}, nu = m.forwardRef(function(t, i) {
  var r = m.useRef(null), l = m.useState({
    onScrollCapture: gp,
    onWheelCapture: gp,
    onTouchMoveCapture: gp
  }), s = l[0], u = l[1], f = t.forwardProps, p = t.children, g = t.className, b = t.removeScrollBar, C = t.enabled, v = t.shards, y = t.sideCar, _ = t.noRelative, w = t.noIsolation, S = t.inert, R = t.allowPinchZoom, E = t.as, A = E === void 0 ? "div" : E, N = t.gapMode, D = Gb(t, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), j = y, P = xM([r, i]), $ = ri(ri({}, D), s);
  return m.createElement(
    m.Fragment,
    null,
    C && m.createElement(j, { sideCar: qb, removeScrollBar: b, shards: v, noRelative: _, noIsolation: w, inert: S, setCallbacks: u, allowPinchZoom: !!R, lockRef: r, gapMode: N }),
    f ? m.cloneElement(m.Children.only(p), ri(ri({}, $), { ref: P })) : m.createElement(A, ri({}, $, { className: g, ref: P }), p)
  );
});
nu.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
nu.classNames = {
  fullWidth: $c,
  zeroRight: zc
};
var wM = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function RM() {
  if (!document)
    return null;
  var t = document.createElement("style");
  t.type = "text/css";
  var i = wM();
  return i && t.setAttribute("nonce", i), t;
}
function EM(t, i) {
  t.styleSheet ? t.styleSheet.cssText = i : t.appendChild(document.createTextNode(i));
}
function TM(t) {
  var i = document.head || document.getElementsByTagName("head")[0];
  i.appendChild(t);
}
var MM = function() {
  var t = 0, i = null;
  return {
    add: function(r) {
      t == 0 && (i = RM()) && (EM(i, r), TM(i)), t++;
    },
    remove: function() {
      t--, !t && i && (i.parentNode && i.parentNode.removeChild(i), i = null);
    }
  };
}, OM = function() {
  var t = MM();
  return function(i, r) {
    m.useEffect(function() {
      return t.add(i), function() {
        t.remove();
      };
    }, [i && r]);
  };
}, Kb = function() {
  var t = OM(), i = function(r) {
    var l = r.styles, s = r.dynamic;
    return t(l, s), null;
  };
  return i;
}, DM = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, hp = function(t) {
  return parseInt(t || "", 10) || 0;
}, AM = function(t) {
  var i = window.getComputedStyle(document.body), r = i[t === "padding" ? "paddingLeft" : "marginLeft"], l = i[t === "padding" ? "paddingTop" : "marginTop"], s = i[t === "padding" ? "paddingRight" : "marginRight"];
  return [hp(r), hp(l), hp(s)];
}, NM = function(t) {
  if (t === void 0 && (t = "margin"), typeof window > "u")
    return DM;
  var i = AM(t), r = document.documentElement.clientWidth, l = window.innerWidth;
  return {
    left: i[0],
    top: i[1],
    right: i[2],
    gap: Math.max(0, l - r + i[2] - i[0])
  };
}, jM = Kb(), gl = "data-scroll-locked", PM = function(t, i, r, l) {
  var s = t.left, u = t.top, f = t.right, p = t.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(gM, ` {
   overflow: hidden `).concat(l, `;
   padding-right: `).concat(p, "px ").concat(l, `;
  }
  body[`).concat(gl, `] {
    overflow: hidden `).concat(l, `;
    overscroll-behavior: contain;
    `).concat([
    i && "position: relative ".concat(l, ";"),
    r === "margin" && `
    padding-left: `.concat(s, `px;
    padding-top: `).concat(u, `px;
    padding-right: `).concat(f, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p, "px ").concat(l, `;
    `),
    r === "padding" && "padding-right: ".concat(p, "px ").concat(l, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(zc, ` {
    right: `).concat(p, "px ").concat(l, `;
  }
  
  .`).concat($c, ` {
    margin-right: `).concat(p, "px ").concat(l, `;
  }
  
  .`).concat(zc, " .").concat(zc, ` {
    right: 0 `).concat(l, `;
  }
  
  .`).concat($c, " .").concat($c, ` {
    margin-right: 0 `).concat(l, `;
  }
  
  body[`).concat(gl, `] {
    `).concat(hM, ": ").concat(p, `px;
  }
`);
}, E0 = function() {
  var t = parseInt(document.body.getAttribute(gl) || "0", 10);
  return isFinite(t) ? t : 0;
}, zM = function() {
  m.useEffect(function() {
    return document.body.setAttribute(gl, (E0() + 1).toString()), function() {
      var t = E0() - 1;
      t <= 0 ? document.body.removeAttribute(gl) : document.body.setAttribute(gl, t.toString());
    };
  }, []);
}, $M = function(t) {
  var i = t.noRelative, r = t.noImportant, l = t.gapMode, s = l === void 0 ? "margin" : l;
  zM();
  var u = m.useMemo(function() {
    return NM(s);
  }, [s]);
  return m.createElement(jM, { styles: PM(u, !i, s, r ? "" : "!important") });
}, Vp = !1;
if (typeof window < "u")
  try {
    var Sc = Object.defineProperty({}, "passive", {
      get: function() {
        return Vp = !0, !0;
      }
    });
    window.addEventListener("test", Sc, Sc), window.removeEventListener("test", Sc, Sc);
  } catch {
    Vp = !1;
  }
var ul = Vp ? { passive: !1 } : !1, IM = function(t) {
  return t.tagName === "TEXTAREA";
}, Yb = function(t, i) {
  if (!(t instanceof Element))
    return !1;
  var r = window.getComputedStyle(t);
  return (
    // not-not-scrollable
    r[i] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !IM(t) && r[i] === "visible")
  );
}, UM = function(t) {
  return Yb(t, "overflowY");
}, kM = function(t) {
  return Yb(t, "overflowX");
}, T0 = function(t, i) {
  var r = i.ownerDocument, l = i;
  do {
    typeof ShadowRoot < "u" && l instanceof ShadowRoot && (l = l.host);
    var s = Xb(t, l);
    if (s) {
      var u = Zb(t, l), f = u[1], p = u[2];
      if (f > p)
        return !0;
    }
    l = l.parentNode;
  } while (l && l !== r.body);
  return !1;
}, LM = function(t) {
  var i = t.scrollTop, r = t.scrollHeight, l = t.clientHeight;
  return [
    i,
    r,
    l
  ];
}, HM = function(t) {
  var i = t.scrollLeft, r = t.scrollWidth, l = t.clientWidth;
  return [
    i,
    r,
    l
  ];
}, Xb = function(t, i) {
  return t === "v" ? UM(i) : kM(i);
}, Zb = function(t, i) {
  return t === "v" ? LM(i) : HM(i);
}, VM = function(t, i) {
  return t === "h" && i === "rtl" ? -1 : 1;
}, BM = function(t, i, r, l, s) {
  var u = VM(t, window.getComputedStyle(i).direction), f = u * l, p = r.target, g = i.contains(p), b = !1, C = f > 0, v = 0, y = 0;
  do {
    if (!p)
      break;
    var _ = Zb(t, p), w = _[0], S = _[1], R = _[2], E = S - R - u * w;
    (w || E) && Xb(t, p) && (v += E, y += w);
    var A = p.parentNode;
    p = A && A.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? A.host : A;
  } while (
    // portaled content
    !g && p !== document.body || // self content
    g && (i.contains(p) || i === p)
  );
  return (C && Math.abs(v) < 1 || !C && Math.abs(y) < 1) && (b = !0), b;
}, Cc = function(t) {
  return "changedTouches" in t ? [t.changedTouches[0].clientX, t.changedTouches[0].clientY] : [0, 0];
}, M0 = function(t) {
  return [t.deltaX, t.deltaY];
}, O0 = function(t) {
  return t && "current" in t ? t.current : t;
}, GM = function(t, i) {
  return t[0] === i[0] && t[1] === i[1];
}, FM = function(t) {
  return `
  .block-interactivity-`.concat(t, ` {pointer-events: none;}
  .allow-interactivity-`).concat(t, ` {pointer-events: all;}
`);
}, qM = 0, dl = [];
function KM(t) {
  var i = m.useRef([]), r = m.useRef([0, 0]), l = m.useRef(), s = m.useState(qM++)[0], u = m.useState(Kb)[0], f = m.useRef(t);
  m.useEffect(function() {
    f.current = t;
  }, [t]), m.useEffect(function() {
    if (t.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var S = mM([t.lockRef.current], (t.shards || []).map(O0), !0).filter(Boolean);
      return S.forEach(function(R) {
        return R.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), S.forEach(function(R) {
          return R.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [t.inert, t.lockRef.current, t.shards]);
  var p = m.useCallback(function(S, R) {
    if ("touches" in S && S.touches.length === 2 || S.type === "wheel" && S.ctrlKey)
      return !f.current.allowPinchZoom;
    var E = Cc(S), A = r.current, N = "deltaX" in S ? S.deltaX : A[0] - E[0], D = "deltaY" in S ? S.deltaY : A[1] - E[1], j, P = S.target, $ = Math.abs(N) > Math.abs(D) ? "h" : "v";
    if ("touches" in S && $ === "h" && P.type === "range")
      return !1;
    var G = window.getSelection(), W = G && G.anchorNode, Q = W ? W === P || W.contains(P) : !1;
    if (Q)
      return !1;
    var re = T0($, P);
    if (!re)
      return !0;
    if (re ? j = $ : (j = $ === "v" ? "h" : "v", re = T0($, P)), !re)
      return !1;
    if (!l.current && "changedTouches" in S && (N || D) && (l.current = j), !j)
      return !0;
    var ce = l.current || j;
    return BM(ce, R, S, ce === "h" ? N : D);
  }, []), g = m.useCallback(function(S) {
    var R = S;
    if (!(!dl.length || dl[dl.length - 1] !== u)) {
      var E = "deltaY" in R ? M0(R) : Cc(R), A = i.current.filter(function(j) {
        return j.name === R.type && (j.target === R.target || R.target === j.shadowParent) && GM(j.delta, E);
      })[0];
      if (A && A.should) {
        R.cancelable && R.preventDefault();
        return;
      }
      if (!A) {
        var N = (f.current.shards || []).map(O0).filter(Boolean).filter(function(j) {
          return j.contains(R.target);
        }), D = N.length > 0 ? p(R, N[0]) : !f.current.noIsolation;
        D && R.cancelable && R.preventDefault();
      }
    }
  }, []), b = m.useCallback(function(S, R, E, A) {
    var N = { name: S, delta: R, target: E, should: A, shadowParent: YM(E) };
    i.current.push(N), setTimeout(function() {
      i.current = i.current.filter(function(D) {
        return D !== N;
      });
    }, 1);
  }, []), C = m.useCallback(function(S) {
    r.current = Cc(S), l.current = void 0;
  }, []), v = m.useCallback(function(S) {
    b(S.type, M0(S), S.target, p(S, t.lockRef.current));
  }, []), y = m.useCallback(function(S) {
    b(S.type, Cc(S), S.target, p(S, t.lockRef.current));
  }, []);
  m.useEffect(function() {
    return dl.push(u), t.setCallbacks({
      onScrollCapture: v,
      onWheelCapture: v,
      onTouchMoveCapture: y
    }), document.addEventListener("wheel", g, ul), document.addEventListener("touchmove", g, ul), document.addEventListener("touchstart", C, ul), function() {
      dl = dl.filter(function(S) {
        return S !== u;
      }), document.removeEventListener("wheel", g, ul), document.removeEventListener("touchmove", g, ul), document.removeEventListener("touchstart", C, ul);
    };
  }, []);
  var _ = t.removeScrollBar, w = t.inert;
  return m.createElement(
    m.Fragment,
    null,
    w ? m.createElement(u, { styles: FM(s) }) : null,
    _ ? m.createElement($M, { noRelative: t.noRelative, gapMode: t.gapMode }) : null
  );
}
function YM(t) {
  for (var i = null; t !== null; )
    t instanceof ShadowRoot && (i = t.host, t = t.host), t = t.parentNode;
  return i;
}
const XM = _M(qb, KM);
var za = m.forwardRef(function(t, i) {
  return m.createElement(nu, ri({}, t, { ref: i, sideCar: XM }));
});
za.classNames = nu.classNames;
var ZM = function(t) {
  if (typeof document > "u")
    return null;
  var i = Array.isArray(t) ? t[0] : t;
  return i.ownerDocument.body;
}, fl = /* @__PURE__ */ new WeakMap(), _c = /* @__PURE__ */ new WeakMap(), wc = {}, vp = 0, Qb = function(t) {
  return t && (t.host || Qb(t.parentNode));
}, QM = function(t, i) {
  return i.map(function(r) {
    if (t.contains(r))
      return r;
    var l = Qb(r);
    return l && t.contains(l) ? l : (console.error("aria-hidden", r, "in not contained inside", t, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, WM = function(t, i, r, l) {
  var s = QM(i, Array.isArray(t) ? t : [t]);
  wc[r] || (wc[r] = /* @__PURE__ */ new WeakMap());
  var u = wc[r], f = [], p = /* @__PURE__ */ new Set(), g = new Set(s), b = function(v) {
    !v || p.has(v) || (p.add(v), b(v.parentNode));
  };
  s.forEach(b);
  var C = function(v) {
    !v || g.has(v) || Array.prototype.forEach.call(v.children, function(y) {
      if (p.has(y))
        C(y);
      else
        try {
          var _ = y.getAttribute(l), w = _ !== null && _ !== "false", S = (fl.get(y) || 0) + 1, R = (u.get(y) || 0) + 1;
          fl.set(y, S), u.set(y, R), f.push(y), S === 1 && w && _c.set(y, !0), R === 1 && y.setAttribute(r, "true"), w || y.setAttribute(l, "true");
        } catch (E) {
          console.error("aria-hidden: cannot operate on ", y, E);
        }
    });
  };
  return C(i), p.clear(), vp++, function() {
    f.forEach(function(v) {
      var y = fl.get(v) - 1, _ = u.get(v) - 1;
      fl.set(v, y), u.set(v, _), y || (_c.has(v) || v.removeAttribute(l), _c.delete(v)), _ || v.removeAttribute(r);
    }), vp--, vp || (fl = /* @__PURE__ */ new WeakMap(), fl = /* @__PURE__ */ new WeakMap(), _c = /* @__PURE__ */ new WeakMap(), wc = {});
  };
}, JM = function(t, i, r) {
  r === void 0 && (r = "data-aria-hidden");
  var l = Array.from(Array.isArray(t) ? t : [t]), s = ZM(t);
  return s ? (l.push.apply(l, Array.from(s.querySelectorAll("[aria-live], script"))), WM(l, s, r, "aria-hidden")) : function() {
    return null;
  };
}, Nm = "Dialog", [Wb, Jb] = Pb(Nm), [eO, Gn] = Wb(Nm), eS = (t) => {
  const {
    __scopeDialog: i,
    children: r,
    open: l,
    defaultOpen: s,
    onOpenChange: u,
    modal: f = !0
  } = t, p = m.useRef(null), g = m.useRef(null), [b = !1, C] = IT({
    prop: l,
    defaultProp: s,
    onChange: u
  });
  return /* @__PURE__ */ h.jsx(
    eO,
    {
      scope: i,
      triggerRef: p,
      contentRef: g,
      contentId: up(),
      titleId: up(),
      descriptionId: up(),
      open: b,
      onOpenChange: C,
      onOpenToggle: m.useCallback(() => C((v) => !v), [C]),
      modal: f,
      children: r
    }
  );
};
eS.displayName = Nm;
var tS = "DialogTrigger", nS = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, ...l } = t, s = Gn(tS, r), u = Fi(i, s.triggerRef);
    return /* @__PURE__ */ h.jsx(
      qi.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": s.open,
        "aria-controls": s.contentId,
        "data-state": zm(s.open),
        ...l,
        ref: u,
        onClick: ki(t.onClick, s.onOpenToggle)
      }
    );
  }
);
nS.displayName = tS;
var jm = "DialogPortal", [tO, iS] = Wb(jm, {
  forceMount: void 0
}), oS = (t) => {
  const { __scopeDialog: i, forceMount: r, children: l, container: s } = t, u = Gn(jm, i);
  return /* @__PURE__ */ h.jsx(tO, { scope: i, forceMount: r, children: m.Children.map(l, (f) => /* @__PURE__ */ h.jsx(tu, { present: r || u.open, children: /* @__PURE__ */ h.jsx(Bb, { asChild: !0, container: s, children: f }) })) });
};
oS.displayName = jm;
var qc = "DialogOverlay", rS = m.forwardRef(
  (t, i) => {
    const r = iS(qc, t.__scopeDialog), { forceMount: l = r.forceMount, ...s } = t, u = Gn(qc, t.__scopeDialog);
    return u.modal ? /* @__PURE__ */ h.jsx(tu, { present: l || u.open, children: /* @__PURE__ */ h.jsx(iO, { ...s, ref: i }) }) : null;
  }
);
rS.displayName = qc;
var nO = /* @__PURE__ */ $b("DialogOverlay.RemoveScroll"), iO = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, ...l } = t, s = Gn(qc, r);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ h.jsx(za, { as: nO, allowPinchZoom: !0, shards: [s.contentRef], children: /* @__PURE__ */ h.jsx(
        qi.div,
        {
          "data-state": zm(s.open),
          ...l,
          ref: i,
          style: { pointerEvents: "auto", ...l.style }
        }
      ) })
    );
  }
), mr = "DialogContent", lS = m.forwardRef(
  (t, i) => {
    const r = iS(mr, t.__scopeDialog), { forceMount: l = r.forceMount, ...s } = t, u = Gn(mr, t.__scopeDialog);
    return /* @__PURE__ */ h.jsx(tu, { present: l || u.open, children: u.modal ? /* @__PURE__ */ h.jsx(oO, { ...s, ref: i }) : /* @__PURE__ */ h.jsx(rO, { ...s, ref: i }) });
  }
);
lS.displayName = mr;
var oO = m.forwardRef(
  (t, i) => {
    const r = Gn(mr, t.__scopeDialog), l = m.useRef(null), s = Fi(i, r.contentRef, l);
    return m.useEffect(() => {
      const u = l.current;
      if (u) return JM(u);
    }, []), /* @__PURE__ */ h.jsx(
      aS,
      {
        ...t,
        ref: s,
        trapFocus: r.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: ki(t.onCloseAutoFocus, (u) => {
          var f;
          u.preventDefault(), (f = r.triggerRef.current) == null || f.focus();
        }),
        onPointerDownOutside: ki(t.onPointerDownOutside, (u) => {
          const f = u.detail.originalEvent, p = f.button === 0 && f.ctrlKey === !0;
          (f.button === 2 || p) && u.preventDefault();
        }),
        onFocusOutside: ki(
          t.onFocusOutside,
          (u) => u.preventDefault()
        )
      }
    );
  }
), rO = m.forwardRef(
  (t, i) => {
    const r = Gn(mr, t.__scopeDialog), l = m.useRef(!1), s = m.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      aS,
      {
        ...t,
        ref: i,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (u) => {
          var f, p;
          (f = t.onCloseAutoFocus) == null || f.call(t, u), u.defaultPrevented || (l.current || (p = r.triggerRef.current) == null || p.focus(), u.preventDefault()), l.current = !1, s.current = !1;
        },
        onInteractOutside: (u) => {
          var g, b;
          (g = t.onInteractOutside) == null || g.call(t, u), u.defaultPrevented || (l.current = !0, u.detail.originalEvent.type === "pointerdown" && (s.current = !0));
          const f = u.target;
          ((b = r.triggerRef.current) == null ? void 0 : b.contains(f)) && u.preventDefault(), u.detail.originalEvent.type === "focusin" && s.current && u.preventDefault();
        }
      }
    );
  }
), aS = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, trapFocus: l, onOpenAutoFocus: s, onCloseAutoFocus: u, ...f } = t, p = Gn(mr, r), g = m.useRef(null), b = Fi(i, g);
    return pM(), /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(
        Hb,
        {
          asChild: !0,
          loop: !0,
          trapped: l,
          onMountAutoFocus: s,
          onUnmountAutoFocus: u,
          children: /* @__PURE__ */ h.jsx(
            kb,
            {
              role: "dialog",
              id: p.contentId,
              "aria-describedby": p.descriptionId,
              "aria-labelledby": p.titleId,
              "data-state": zm(p.open),
              ...f,
              ref: b,
              onDismiss: () => p.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
        /* @__PURE__ */ h.jsx(aO, { titleId: p.titleId }),
        /* @__PURE__ */ h.jsx(cO, { contentRef: g, descriptionId: p.descriptionId })
      ] })
    ] });
  }
), Pm = "DialogTitle", sS = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, ...l } = t, s = Gn(Pm, r);
    return /* @__PURE__ */ h.jsx(qi.h2, { id: s.titleId, ...l, ref: i });
  }
);
sS.displayName = Pm;
var cS = "DialogDescription", uS = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, ...l } = t, s = Gn(cS, r);
    return /* @__PURE__ */ h.jsx(qi.p, { id: s.descriptionId, ...l, ref: i });
  }
);
uS.displayName = cS;
var dS = "DialogClose", fS = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, ...l } = t, s = Gn(dS, r);
    return /* @__PURE__ */ h.jsx(
      qi.button,
      {
        type: "button",
        ...l,
        ref: i,
        onClick: ki(t.onClick, () => s.onOpenChange(!1))
      }
    );
  }
);
fS.displayName = dS;
function zm(t) {
  return t ? "open" : "closed";
}
var pS = "DialogTitleWarning", [lO, mS] = jT(pS, {
  contentName: mr,
  titleName: Pm,
  docsSlug: "dialog"
}), aO = ({ titleId: t }) => {
  const i = mS(pS), r = `\`${i.contentName}\` requires a \`${i.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${i.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${i.docsSlug}`;
  return m.useEffect(() => {
    t && (document.getElementById(t) || console.error(r));
  }, [r, t]), null;
}, sO = "DialogDescriptionWarning", cO = ({ contentRef: t, descriptionId: i }) => {
  const l = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${mS(sO).contentName}}.`;
  return m.useEffect(() => {
    var u;
    const s = (u = t.current) == null ? void 0 : u.getAttribute("aria-describedby");
    i && s && (document.getElementById(i) || console.warn(l));
  }, [l, t, i]), null;
}, uO = eS, dO = nS, fO = oS, pO = rS, mO = lS, gO = sS, hO = uS, gS = fS, hS = "AlertDialog", [vO] = Pb(hS, [
  Jb
]), Ki = Jb(), vS = (t) => {
  const { __scopeAlertDialog: i, ...r } = t, l = Ki(i);
  return /* @__PURE__ */ h.jsx(uO, { ...l, ...r, modal: !0 });
};
vS.displayName = hS;
var yO = "AlertDialogTrigger", xO = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, ...l } = t, s = Ki(r);
    return /* @__PURE__ */ h.jsx(dO, { ...s, ...l, ref: i });
  }
);
xO.displayName = yO;
var bO = "AlertDialogPortal", yS = (t) => {
  const { __scopeAlertDialog: i, ...r } = t, l = Ki(i);
  return /* @__PURE__ */ h.jsx(fO, { ...l, ...r });
};
yS.displayName = bO;
var SO = "AlertDialogOverlay", xS = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, ...l } = t, s = Ki(r);
    return /* @__PURE__ */ h.jsx(pO, { ...s, ...l, ref: i });
  }
);
xS.displayName = SO;
var hl = "AlertDialogContent", [CO, _O] = vO(hl), wO = /* @__PURE__ */ HT("AlertDialogContent"), bS = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, children: l, ...s } = t, u = Ki(r), f = m.useRef(null), p = Fi(i, f), g = m.useRef(null);
    return /* @__PURE__ */ h.jsx(
      lO,
      {
        contentName: hl,
        titleName: SS,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ h.jsx(CO, { scope: r, cancelRef: g, children: /* @__PURE__ */ h.jsxs(
          mO,
          {
            role: "alertdialog",
            ...u,
            ...s,
            ref: p,
            onOpenAutoFocus: ki(s.onOpenAutoFocus, (b) => {
              var C;
              b.preventDefault(), (C = g.current) == null || C.focus({ preventScroll: !0 });
            }),
            onPointerDownOutside: (b) => b.preventDefault(),
            onInteractOutside: (b) => b.preventDefault(),
            children: [
              /* @__PURE__ */ h.jsx(wO, { children: l }),
              /* @__PURE__ */ h.jsx(TO, { contentRef: f })
            ]
          }
        ) })
      }
    );
  }
);
bS.displayName = hl;
var SS = "AlertDialogTitle", CS = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, ...l } = t, s = Ki(r);
    return /* @__PURE__ */ h.jsx(gO, { ...s, ...l, ref: i });
  }
);
CS.displayName = SS;
var _S = "AlertDialogDescription", wS = m.forwardRef((t, i) => {
  const { __scopeAlertDialog: r, ...l } = t, s = Ki(r);
  return /* @__PURE__ */ h.jsx(hO, { ...s, ...l, ref: i });
});
wS.displayName = _S;
var RO = "AlertDialogAction", EO = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, ...l } = t, s = Ki(r);
    return /* @__PURE__ */ h.jsx(gS, { ...s, ...l, ref: i });
  }
);
EO.displayName = RO;
var RS = "AlertDialogCancel", ES = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, ...l } = t, { cancelRef: s } = _O(RS, r), u = Ki(r), f = Fi(i, s);
    return /* @__PURE__ */ h.jsx(gS, { ...u, ...l, ref: f });
  }
);
ES.displayName = RS;
var TO = ({ contentRef: t }) => {
  const i = `\`${hl}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${hl}\` by passing a \`${_S}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${hl}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return m.useEffect(() => {
    var l;
    document.getElementById(
      (l = t.current) == null ? void 0 : l.getAttribute("aria-describedby")
    ) || console.warn(i);
  }, [i, t]), null;
}, MO = vS, OO = yS, DO = xS, AO = bS, NO = ES, jO = CS, PO = wS, TS = !!(typeof window < "u" && window.document && window.document.createElement), zO = Object.defineProperty, Cl = (t, i) => zO(t, "name", { value: i, configurable: !0 });
function De(t, i, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ Cl(function(s) {
    if (t == null || t(s), r === !1 || !s || !s.defaultPrevented)
      return i == null ? void 0 : i(s);
  }, "handleEvent");
}
Cl(De, "composeEventHandlers");
function $O(t) {
  var i;
  if (!TS)
    throw new Error("Cannot access window outside of the DOM");
  return ((i = t == null ? void 0 : t.ownerDocument) == null ? void 0 : i.defaultView) ?? window;
}
Cl($O, "getOwnerWindow");
function Bp(t) {
  if (!TS)
    throw new Error("Cannot access document outside of the DOM");
  return (t == null ? void 0 : t.ownerDocument) ?? document;
}
Cl(Bp, "getOwnerDocument");
function MS(t, i = !1) {
  const { activeElement: r } = Bp(t);
  if (!(r != null && r.nodeName))
    return null;
  if (OS(r) && r.contentDocument)
    return MS(r.contentDocument.body, i);
  if (i) {
    const l = r.getAttribute("aria-activedescendant");
    if (l) {
      const s = Bp(r).getElementById(l);
      if (s)
        return s;
    }
  }
  return r;
}
Cl(MS, "getActiveElement");
function OS(t) {
  return t.tagName === "IFRAME";
}
Cl(OS, "isFrame");
var IO = Object.defineProperty, $m = (t, i) => IO(t, "name", { value: i, configurable: !0 });
function Gp(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
$m(Gp, "setRef");
function DS(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = Gp(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : Gp(t[s], null);
        }
      };
  };
}
$m(DS, "composeRefs");
function iu(...t) {
  return m.useCallback(DS(...t), t);
}
$m(iu, "useComposedRefs");
var UO = Object.defineProperty, En = (t, i) => UO(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function kO(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ En((u) => {
    const { children: f, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: f });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, f = {}) {
    const { optional: p = !1 } = f, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return En(s, "useContext"), [l, s];
}
En(kO, "createContext");
// @__NO_SIDE_EFFECTS__
function AS(t, i = []) {
  let r = [];
  function l(u, f) {
    const p = m.createContext(f);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, f];
    const b = /* @__PURE__ */ En((v) => {
      var E;
      const { scope: y, children: _, ...w } = v, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: R, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var E;
      const { optional: w = !1 } = _, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useContext(S);
      if (R) return R;
      if (f !== void 0) return f;
      if (!w)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return En(C, "useContext"), [b, C];
  }
  En(l, "createContext");
  const s = /* @__PURE__ */ En(() => {
    const u = r.map((f) => m.createContext(f));
    return /* @__PURE__ */ En(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, NS(s, ...i)];
}
En(AS, "createContextScope");
function NS(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ En(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ En(function(u) {
      const f = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: f }), [f]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
En(NS, "composeContextScopes");
var st = globalThis != null && globalThis.document ? m.useLayoutEffect : () => {
}, LO = Object.defineProperty, HO = (t, i) => LO(t, "name", { value: i, configurable: !0 }), VO = Et[" useId ".trim().toString()] || (() => {
}), BO = 0;
function Vi(t) {
  const [i, r] = m.useState(VO());
  return st(() => {
    t || r((l) => l ?? String(BO++));
  }, [t]), t || (i ? `radix-${i}` : "");
}
HO(Vi, "useId");
var GO = Object.defineProperty, FO = (t, i) => GO(t, "name", { value: i, configurable: !0 }), D0 = Et[" useEffectEvent ".trim().toString()], A0 = Et[" useInsertionEffect ".trim().toString()];
function jS(t) {
  if (typeof D0 == "function")
    return D0(t);
  const i = m.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof A0 == "function" ? A0(() => {
    i.current = t;
  }) : st(() => {
    i.current = t;
  }), m.useMemo(() => ((...r) => {
    var l;
    return (l = i.current) == null ? void 0 : l.call(i, ...r);
  }), []);
}
FO(jS, "useEffectEvent");
var qO = Object.defineProperty, $a = (t, i) => qO(t, "name", { value: i, configurable: !0 }), KO = Et[" useInsertionEffect ".trim().toString()] || st;
function xl({
  prop: t,
  defaultProp: i,
  onChange: r = /* @__PURE__ */ $a(() => {
  }, "onChange"),
  caller: l
}) {
  const [s, u, f] = PS({
    defaultProp: i,
    onChange: r
  }), p = t !== void 0, g = p ? t : s, b = m.useCallback(
    (C) => {
      var v;
      if (p) {
        const y = zS(C) ? C(t) : C;
        y !== t && ((v = f.current) == null || v.call(f, y));
      } else
        u(C);
    },
    [p, t, u, f]
  );
  return [g, b];
}
$a(xl, "useControllableState");
function PS({
  defaultProp: t,
  onChange: i
}) {
  const [r, l] = m.useState(t), s = m.useRef(r), u = m.useRef(i);
  return KO(() => {
    u.current = i;
  }, [i]), m.useEffect(() => {
    var f;
    s.current !== r && ((f = u.current) == null || f.call(u, r), s.current = r);
  }, [r, s]), [r, l, u];
}
$a(PS, "useUncontrolledState");
function zS(t) {
  return typeof t == "function";
}
$a(zS, "isFunction");
var N0 = Symbol("RADIX:SYNC_STATE");
function YO(t, i, r, l) {
  const { prop: s, defaultProp: u, onChange: f, caller: p } = i, g = s !== void 0, b = jS(f), C = [{ ...r, state: u }];
  l && C.push(l);
  const [v, y] = m.useReducer(
    (R, E) => {
      if (E.type === N0)
        return { ...R, state: E.state };
      const A = t(R, E);
      return g && !Object.is(A.state, R.state) && b(A.state), A;
    },
    ...C
  ), _ = v.state, w = m.useRef(_);
  m.useEffect(() => {
    w.current !== _ && (w.current = _, g || b(_));
  }, [_, w, g]);
  const S = m.useMemo(() => s !== void 0 ? { ...v, state: s } : v, [v, s]);
  return m.useEffect(() => {
    g && !Object.is(s, v.state) && y({ type: N0, state: s });
  }, [s, v.state, g]), [S, y];
}
$a(YO, "useControllableStateReducer");
var XO = Object.defineProperty, Im = (t, i) => XO(t, "name", { value: i, configurable: !0 });
function Fp(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
Im(Fp, "setRef");
function $S(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = Fp(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : Fp(t[s], null);
        }
      };
  };
}
Im($S, "composeRefs");
function Um(...t) {
  return m.useCallback($S(...t), t);
}
Im(Um, "useComposedRefs");
var ZO = Object.defineProperty, IS = (t, i) => ZO(t, "name", { value: i, configurable: !0 });
function QO(t) {
  return !(!t || {}.toString.call(t) !== "[object Function]");
}
IS(QO, "isFunction");
function US(t) {
  return typeof t == "object" && t !== null && "then" in t;
}
IS(US, "isPromiseLike");
var WO = Object.defineProperty, kS = (t, i) => WO(t, "name", { value: i, configurable: !0 }), j0 = Et[" use ".trim().toString()], JO = Symbol.for("react.lazy");
function zn(t) {
  return t != null && typeof t == "object" && "$$typeof" in t && t.$$typeof === JO && "_payload" in t && US(t._payload);
}
kS(zn, "isLazyComponent");
function Fn(t) {
  let i = t;
  for (; zn(i) && typeof j0 == "function"; )
    i = j0(i._payload);
  return i;
}
kS(Fn, "useUnwrappedLazy");
var eD = Object.defineProperty, ui = (t, i) => eD(t, "name", { value: i, configurable: !0 }), P0 = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function LS(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, f = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (GS(y)) {
        p = !0;
        const w = y;
        let S = "child" in w.props ? w.props.child : w.props.children;
        for (; zn(S) && typeof P0 == "function"; )
          S = P0(S._payload);
        f = nD(w, S), g.push((_ = f == null ? void 0 : f.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), f ? f = m.cloneElement(f, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (f = s)
    );
    const b = f ? BS(f) : void 0, C = Um(l, b);
    if (!f) {
      if (s || s === 0)
        throw new Error(
          p ? oD(t) : iD(t)
        );
      return s;
    }
    const v = VS(u, f.props ?? {});
    return f.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(f, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
ui(LS, "createSlot");
var HS = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function tD(t) {
  const i = /* @__PURE__ */ ui((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = HS, i;
}
ui(tD, "createSlottable");
var nD = /* @__PURE__ */ ui((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function VS(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = FS(u, s));
  }
  return { ...t, ...r };
}
ui(VS, "mergeProps");
function BS(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
ui(BS, "getElementRef");
function GS(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === HS;
}
ui(GS, "isSlottable");
function FS(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
ui(FS, "concatAriaDescribedby");
var iD = /* @__PURE__ */ ui((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), oD = /* @__PURE__ */ ui((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), rD = Object.defineProperty, lD = (t, i) => rD(t, "name", { value: i, configurable: !0 }), aD = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], sD = aD.reduce((t, i) => {
  const r = /* @__PURE__ */ LS(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: f, ...p } = s, g = f ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function qS(t, i) {
  t && Lt.flushSync(() => t.dispatchEvent(i));
}
lD(qS, "dispatchDiscreteCustomEvent");
var cD = Object.defineProperty, uD = (t, i) => cD(t, "name", { value: i, configurable: !0 }), z0 = Et[" useInsertionEffect ".trim().toString()];
function Pn(t) {
  const i = m.useRef(t);
  return typeof z0 == "function" ? z0(() => {
    i.current = t;
  }) : st(() => {
    i.current = t;
  }), m.useMemo(() => ((...r) => {
    var l;
    return (l = i.current) == null ? void 0 : l.call(i, ...r);
  }), []);
}
uD(Pn, "useCallbackRef");
var dD = Object.defineProperty, xt = (t, i) => dD(t, "name", { value: i, configurable: !0 }), qp = "dismissableLayer.update", fD = "dismissableLayer.pointerDownOutside", pD = "dismissableLayer.focusOutside", $0, KS = m.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), km = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ xt(function(i, r) {
    const {
      disableOutsidePointerEvents: l = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: u,
      onPointerDownOutside: f,
      onFocusOutside: p,
      onInteractOutside: g,
      onDismiss: b,
      ...C
    } = i, v = m.useContext(KS), [y, _] = m.useState(null), w = (y == null ? void 0 : y.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, S] = m.useState({}), R = Um(r, _), E = Array.from(v.layers), [A] = [
      ...v.layersWithOutsidePointerEventsDisabled
    ].slice(-1), N = A ? E.indexOf(A) : -1, D = y ? E.indexOf(y) : -1, j = v.layersWithOutsidePointerEventsDisabled.size > 0 || l, P = D >= N, $ = m.useRef(!1), G = XS(
      (ce) => {
        f == null || f(ce), g == null || g(ce), ce.defaultPrevented || b == null || b();
      },
      {
        ownerDocument: w,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: $,
        dismissableSurfaces: v.dismissableSurfaces,
        shouldHandlePointerDownOutside: m.useCallback(
          (ce) => {
            if (!(ce instanceof Node))
              return !1;
            const ge = [...v.branches].some(
              (ye) => ye.contains(ce)
            );
            return P && !ge;
          },
          [v.branches, P]
        )
      }
    ), W = ZS((ce) => {
      if (s && $.current)
        return;
      const ge = ce.target;
      [...v.branches].some((he) => he.contains(ge)) || (p == null || p(ce), g == null || g(ce), ce.defaultPrevented || b == null || b());
    }, w), Q = y ? D === E.length - 1 : !1, re = Pn((ce) => {
      ce.key === "Escape" && (ce.isComposing || ce.keyCode === 229 || (u == null || u(ce), !ce.defaultPrevented && b && (ce.preventDefault(), b())));
    });
    return m.useEffect(() => {
      if (Q)
        return w.addEventListener("keydown", re, { capture: !0 }), () => w.removeEventListener("keydown", re, { capture: !0 });
    }, [w, Q, re]), m.useEffect(() => {
      if (y)
        return l && (v.layersWithOutsidePointerEventsDisabled.size === 0 && ($0 = w.body.style.pointerEvents, w.body.style.pointerEvents = "none"), v.layersWithOutsidePointerEventsDisabled.add(y)), v.layers.add(y), Kp(), () => {
          l && (v.layersWithOutsidePointerEventsDisabled.delete(y), v.layersWithOutsidePointerEventsDisabled.size === 0 && (w.body.style.pointerEvents = $0));
        };
    }, [y, w, l, v]), m.useEffect(() => () => {
      y && (v.layers.delete(y), v.layersWithOutsidePointerEventsDisabled.delete(y), Kp());
    }, [y, v]), m.useEffect(() => {
      const ce = /* @__PURE__ */ xt(() => S({}), "handleUpdate");
      return document.addEventListener(qp, ce), () => document.removeEventListener(qp, ce);
    }, []), /* @__PURE__ */ h.jsx(
      sD.div,
      {
        ...C,
        ref: R,
        style: {
          pointerEvents: j ? P ? "auto" : "none" : void 0,
          ...i.style
        },
        onFocusCapture: De(i.onFocusCapture, W.onFocusCapture),
        onBlurCapture: De(i.onBlurCapture, W.onBlurCapture),
        onPointerDownCapture: De(
          i.onPointerDownCapture,
          G.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), I0 = /* @__PURE__ */ xt(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function YS() {
  const t = m.useContext(KS), [i, r] = m.useState(null);
  return m.useEffect(() => {
    if (i)
      return t.dismissableSurfaces.add(i), i.addEventListener("click", I0), () => {
        t.dismissableSurfaces.delete(i), i.removeEventListener("click", I0);
      };
  }, [i, t.dismissableSurfaces]), r;
}
xt(YS, "useDismissableLayerSurface");
var mD = /* @__PURE__ */ xt(() => !0, "IS_TRUE");
function XS(t, i) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: l = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: u,
    shouldHandlePointerDownOutside: f = mD
  } = i, p = Pn(t), g = m.useRef(!1), b = m.useRef(!1), C = m.useRef(/* @__PURE__ */ new Map()), v = m.useRef((y) => {
  });
  return m.useEffect(() => {
    let y = !0;
    const _ = /* @__PURE__ */ new Set();
    function w() {
      b.current = !1, s.current = !1, C.current.clear();
    }
    xt(w, "resetOutsideInteraction");
    function S() {
      return Array.from(C.current.values()).some(Boolean);
    }
    xt(S, "isOutsideInteractionIntercepted");
    function R(j) {
      if (!b.current)
        return;
      const P = j.target;
      if (P instanceof Node && [...u].some((G) => G.contains(P)) || C.current.set(j.type, !0), j.type === "click") {
        const G = window.setTimeout(() => {
          _.delete(G), b.current && v.current(j);
        }, 0);
        _.add(G);
      }
    }
    xt(R, "handleInteractionCapture");
    function E(j) {
      b.current && C.current.set(j.type, !1);
    }
    xt(E, "handleInteractionBubble");
    const A = /* @__PURE__ */ xt((j) => {
      if (j.target && !g.current) {
        let P = function() {
          r.removeEventListener("click", v.current);
          const G = S();
          w(), G || Lm(
            fD,
            p,
            $,
            { discrete: !0 }
          );
        };
        if (xt(P, "handleAndDispatchPointerDownOutsideEvent"), !f(j.target)) {
          r.removeEventListener("click", v.current), w(), g.current = !1;
          return;
        }
        const $ = { originalEvent: j };
        b.current = !0, s.current = l && j.button === 0, C.current.clear(), !l || j.button !== 0 ? P() : (r.removeEventListener("click", v.current), v.current = (G) => {
          if (G.isTrusted) {
            P();
            return;
          }
          queueMicrotask(() => {
            y && b.current && P();
          });
        }, r.addEventListener("click", v.current, { once: !0 }));
      } else
        r.removeEventListener("click", v.current), w();
      g.current = !1;
    }, "handlePointerDown"), N = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const j of N)
      r.addEventListener(j, R, !0), r.addEventListener(j, E);
    const D = window.setTimeout(() => {
      _.delete(D), r.addEventListener("pointerdown", A);
    }, 0);
    return _.add(D), () => {
      y = !1, w();
      for (const j of _)
        window.clearTimeout(j);
      r.removeEventListener("pointerdown", A), r.removeEventListener("click", v.current);
      for (const j of N)
        r.removeEventListener(j, R, !0), r.removeEventListener(j, E);
    };
  }, [
    r,
    p,
    l,
    s,
    u,
    f
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ xt(() => g.current = !0, "onPointerDownCapture")
  };
}
xt(XS, "usePointerDownOutside");
function ZS(t, i = globalThis == null ? void 0 : globalThis.document) {
  const r = Pn(t), l = m.useRef(!1);
  return m.useEffect(() => {
    const s = /* @__PURE__ */ xt((u) => {
      u.target && !l.current && Lm(pD, r, { originalEvent: u }, {
        discrete: !1
      });
    }, "handleFocus");
    return i.addEventListener("focusin", s), () => i.removeEventListener("focusin", s);
  }, [i, r]), {
    onFocusCapture: /* @__PURE__ */ xt(() => l.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ xt(() => l.current = !1, "onBlurCapture")
  };
}
xt(ZS, "useFocusOutside");
function Kp() {
  const t = new CustomEvent(qp);
  document.dispatchEvent(t);
}
xt(Kp, "dispatchUpdate");
function Lm(t, i, r, { discrete: l }) {
  const s = r.originalEvent.target, u = new CustomEvent(t, { bubbles: !1, cancelable: !0, detail: r });
  i && s.addEventListener(t, i, { once: !0 }), l ? qS(s, u) : s.dispatchEvent(u);
}
xt(Lm, "handleAndDispatchCustomEvent");
var gD = Object.defineProperty, Hm = (t, i) => gD(t, "name", { value: i, configurable: !0 });
function Yp(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
Hm(Yp, "setRef");
function QS(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = Yp(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : Yp(t[s], null);
        }
      };
  };
}
Hm(QS, "composeRefs");
function Vm(...t) {
  return m.useCallback(QS(...t), t);
}
Hm(Vm, "useComposedRefs");
var hD = Object.defineProperty, di = (t, i) => hD(t, "name", { value: i, configurable: !0 }), U0 = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function WS(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, f = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (nC(y)) {
        p = !0;
        const w = y;
        let S = "child" in w.props ? w.props.child : w.props.children;
        for (; zn(S) && typeof U0 == "function"; )
          S = U0(S._payload);
        f = yD(w, S), g.push((_ = f == null ? void 0 : f.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), f ? f = m.cloneElement(f, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (f = s)
    );
    const b = f ? tC(f) : void 0, C = Vm(l, b);
    if (!f) {
      if (s || s === 0)
        throw new Error(
          p ? bD(t) : xD(t)
        );
      return s;
    }
    const v = eC(u, f.props ?? {});
    return f.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(f, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
di(WS, "createSlot");
var JS = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function vD(t) {
  const i = /* @__PURE__ */ di((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = JS, i;
}
di(vD, "createSlottable");
var yD = /* @__PURE__ */ di((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function eC(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = iC(u, s));
  }
  return { ...t, ...r };
}
di(eC, "mergeProps");
function tC(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
di(tC, "getElementRef");
function nC(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === JS;
}
di(nC, "isSlottable");
function iC(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
di(iC, "concatAriaDescribedby");
var xD = /* @__PURE__ */ di((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), bD = /* @__PURE__ */ di((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), SD = Object.defineProperty, CD = (t, i) => SD(t, "name", { value: i, configurable: !0 }), _D = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], wD = _D.reduce((t, i) => {
  const r = /* @__PURE__ */ WS(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: f, ...p } = s, g = f ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function RD(t, i) {
  t && Lt.flushSync(() => t.dispatchEvent(i));
}
CD(RD, "dispatchDiscreteCustomEvent");
var ED = Object.defineProperty, ht = (t, i) => ED(t, "name", { value: i, configurable: !0 }), yp = "focusScope.autoFocusOnMount", xp = "focusScope.autoFocusOnUnmount", k0 = { bubbles: !1, cancelable: !0 }, Bm = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ ht(function(i, r) {
    const {
      loop: l = !1,
      trapped: s = !1,
      branches: u,
      onMountAutoFocus: f,
      onUnmountAutoFocus: p,
      ...g
    } = i, [b, C] = m.useState(null), v = Pn(f), y = Pn(p), _ = m.useRef(null), w = Vm(r, C), S = m.useRef(u);
    m.useEffect(() => {
      S.current = u;
    });
    const R = m.useCallback(
      (N) => {
        if (!N)
          return !1;
        if (b != null && b.contains(N))
          return !0;
        const D = S.current;
        return D ? D.some((j) => j.contains(N)) : !1;
      },
      [b]
    ), E = m.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    m.useEffect(() => {
      if (!s)
        return;
      function N($) {
        if (E.paused || !b)
          return;
        const G = $.target;
        R(G) ? _.current = G : Ii(_.current, { select: !0 });
      }
      ht(N, "handleFocusIn");
      function D($) {
        if (E.paused || !b)
          return;
        const G = $.relatedTarget;
        G !== null && (R(G) || Ii(_.current, { select: !0 }));
      }
      ht(D, "handleFocusOut");
      function j($) {
        if (document.activeElement === document.body && !R(_.current)) {
          for (const W of $)
            if (W.removedNodes.length > 0) {
              Ii(b);
              return;
            }
        }
      }
      ht(j, "handleMutations"), document.addEventListener("focusin", N), document.addEventListener("focusout", D);
      const P = new MutationObserver(j);
      return b && P.observe(b, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", N), document.removeEventListener("focusout", D), P.disconnect();
      };
    }, [s, b, E.paused, R]), m.useEffect(() => {
      if (b) {
        L0.add(E);
        const N = document.activeElement;
        if (!b.contains(N)) {
          const j = new CustomEvent(yp, k0);
          b.addEventListener(yp, v), b.dispatchEvent(j), j.defaultPrevented || (lC(dC(qm(b)), { select: !0 }), document.activeElement === N && Ii(b));
        }
        return () => {
          b.removeEventListener(yp, v);
          const j = b.ownerDocument, P = CustomEvent;
          setTimeout(() => {
            const $ = new P(xp, k0);
            b.addEventListener(xp, y), b.dispatchEvent($), $.defaultPrevented || Ii(N ?? j.body, { select: !0 }), b.removeEventListener(xp, y), L0.remove(E);
          }, 0);
        };
      }
    }, [b, v, y, E]);
    const A = m.useCallback(
      (N) => {
        if (!l && !s || E.paused || N.nativeEvent.isComposing || N.keyCode === 229)
          return;
        const D = N.key === "Tab" && !N.altKey && !N.ctrlKey && !N.metaKey, j = document.activeElement;
        if (D && j) {
          const P = N.currentTarget, [$, G] = aC(P);
          $ && G ? !N.shiftKey && j === G ? (N.preventDefault(), l && Ii($, { select: !0 })) : N.shiftKey && j === $ && (N.preventDefault(), l && Ii(G, { select: !0 })) : j === P && N.preventDefault();
        }
      },
      [l, s, E.paused]
    );
    return /* @__PURE__ */ h.jsx(wD.div, { tabIndex: -1, ...g, ref: w, onKeyDown: A });
  }, "FocusScope")
), oC = m.createContext(null);
function Gm({ registry: t, children: i }) {
  return t ? /* @__PURE__ */ h.jsx(oC.Provider, { value: t, children: i }) : i;
}
ht(Gm, "FocusScopeBranchProvider");
function Fm() {
  const [t, i] = m.useState([]), r = m.useMemo(
    () => ({
      add: /* @__PURE__ */ ht((l) => i((s) => s.includes(l) ? s : [...s, l]), "add"),
      remove: /* @__PURE__ */ ht((l) => i((s) => s.filter((u) => u !== l)), "remove")
    }),
    []
  );
  return { nodes: t, registry: r };
}
ht(Fm, "useFocusScopeBranchRegistry");
function rC(t) {
  const i = m.useContext(oC);
  m.useEffect(() => {
    if (!(!t || !i))
      return i.add(t), () => i.remove(t);
  }, [t, i]);
}
ht(rC, "useFocusScopeBranch");
function lC(t, { select: i = !1 } = {}) {
  const r = document.activeElement;
  for (const l of t)
    if (Ii(l, { select: i }), document.activeElement !== r) return;
}
ht(lC, "focusFirst");
function aC(t) {
  const i = qm(t), r = Xp(i, t), l = Xp(i.reverse(), t);
  return [r, l];
}
ht(aC, "getTabbableEdges");
function qm(t) {
  const i = [], l = t.ownerDocument.createTreeWalker(t, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ ht((s) => {
      const u = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || u ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; l.nextNode(); )
    i.push(l.currentNode);
  return i;
}
ht(qm, "getTabbableCandidates");
function Xp(t, i) {
  const r = typeof i.checkVisibility == "function" && i.checkVisibility({ checkVisibilityCSS: !0 });
  for (const l of t)
    if (!(r ? !l.checkVisibility({ checkVisibilityCSS: !0 }) : sC(l, { upTo: i })))
      return l;
}
ht(Xp, "findVisible");
function sC(t, { upTo: i }) {
  if (getComputedStyle(t).visibility === "hidden") return !0;
  for (; t; ) {
    if (i !== void 0 && t === i) return !1;
    if (getComputedStyle(t).display === "none") return !0;
    t = t.parentElement;
  }
  return !1;
}
ht(sC, "isHidden");
function cC(t) {
  return t.tagName === "INPUT" && typeof t.select == "function";
}
ht(cC, "isSelectableInput");
function Ii(t, { select: i = !1 } = {}) {
  if (t && t.focus) {
    const l = (t.ownerDocument ?? document).activeElement;
    t.focus({ preventScroll: !0 }), t !== l && cC(t) && i && t.select();
  }
}
ht(Ii, "focus");
var L0 = uC();
function uC() {
  let t = [];
  return {
    add(i) {
      const r = t[0];
      i !== r && (r == null || r.pause()), t = Zp(t, i), t.unshift(i);
    },
    remove(i) {
      var r;
      t = Zp(t, i), (r = t[0]) == null || r.resume();
    }
  };
}
ht(uC, "createFocusScopesStack");
function Zp(t, i) {
  const r = [...t], l = r.indexOf(i);
  return l !== -1 && r.splice(l, 1), r;
}
ht(Zp, "arrayRemove");
function dC(t) {
  return t.filter((i) => i.tagName !== "A");
}
ht(dC, "removeLinks");
var TD = Object.defineProperty, Km = (t, i) => TD(t, "name", { value: i, configurable: !0 });
function Qp(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
Km(Qp, "setRef");
function fC(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = Qp(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : Qp(t[s], null);
        }
      };
  };
}
Km(fC, "composeRefs");
function pC(...t) {
  return m.useCallback(fC(...t), t);
}
Km(pC, "useComposedRefs");
var MD = Object.defineProperty, fi = (t, i) => MD(t, "name", { value: i, configurable: !0 }), H0 = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function mC(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, f = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (yC(y)) {
        p = !0;
        const w = y;
        let S = "child" in w.props ? w.props.child : w.props.children;
        for (; zn(S) && typeof H0 == "function"; )
          S = H0(S._payload);
        f = DD(w, S), g.push((_ = f == null ? void 0 : f.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), f ? f = m.cloneElement(f, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (f = s)
    );
    const b = f ? vC(f) : void 0, C = pC(l, b);
    if (!f) {
      if (s || s === 0)
        throw new Error(
          p ? ND(t) : AD(t)
        );
      return s;
    }
    const v = hC(u, f.props ?? {});
    return f.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(f, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
fi(mC, "createSlot");
var gC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function OD(t) {
  const i = /* @__PURE__ */ fi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = gC, i;
}
fi(OD, "createSlottable");
var DD = /* @__PURE__ */ fi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function hC(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = xC(u, s));
  }
  return { ...t, ...r };
}
fi(hC, "mergeProps");
function vC(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
fi(vC, "getElementRef");
function yC(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === gC;
}
fi(yC, "isSlottable");
function xC(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
fi(xC, "concatAriaDescribedby");
var AD = /* @__PURE__ */ fi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), ND = /* @__PURE__ */ fi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), jD = Object.defineProperty, PD = (t, i) => jD(t, "name", { value: i, configurable: !0 }), zD = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], $D = zD.reduce((t, i) => {
  const r = /* @__PURE__ */ mC(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: f, ...p } = s, g = f ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function ID(t, i) {
  t && Lt.flushSync(() => t.dispatchEvent(i));
}
PD(ID, "dispatchDiscreteCustomEvent");
var UD = Object.defineProperty, kD = (t, i) => UD(t, "name", { value: i, configurable: !0 }), Ym = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ kD(function(i, r) {
    var g;
    const { container: l, ...s } = i, [u, f] = m.useState(!1);
    st(() => f(!0), []);
    const p = l || u && ((g = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : g.body);
    return p ? Lt.createPortal(/* @__PURE__ */ h.jsx($D.div, { ...s, ref: r }), p) : null;
  }, "Portal")
), LD = Object.defineProperty, Bi = (t, i) => LD(t, "name", { value: i, configurable: !0 });
function bC(t, i) {
  return m.useReducer((r, l) => i[r][l] ?? r, t);
}
Bi(bC, "useStateMachine");
var _l = /* @__PURE__ */ Bi((t) => {
  const { present: i, children: r } = t, l = SC(i), s = typeof r == "function" ? r({ present: l.isPresent }) : m.Children.only(r), u = CC(l.ref, _C(s));
  return typeof r == "function" || l.isPresent ? m.cloneElement(s, { ref: u }) : null;
}, "Presence");
function SC(t) {
  const [i, r] = m.useState(), l = m.useRef(null), s = m.useRef(t), u = m.useRef("none"), f = m.useRef(void 0), p = t ? "mounted" : "unmounted", [g, b] = bC(p, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return m.useEffect(() => {
    g === "mounted" ? (u.current = f.current ?? pl(l.current), f.current = void 0) : u.current = "none";
  }, [g]), st(() => {
    const C = l.current, v = s.current;
    if (v !== t) {
      const _ = u.current, w = pl(C);
      t ? (f.current = w, b("MOUNT")) : w === "none" || (C == null ? void 0 : C.display) === "none" ? b("UNMOUNT") : b(v && _ !== w ? "ANIMATION_OUT" : "UNMOUNT"), s.current = t;
    }
  }, [t, b]), st(() => {
    if (i) {
      let C;
      const v = i.ownerDocument.defaultView ?? window, y = /* @__PURE__ */ Bi((w) => {
        const R = pl(l.current).includes(CSS.escape(w.animationName));
        if (w.target === i && R && (b("ANIMATION_END"), !s.current)) {
          const E = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", C = v.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = E);
          });
        }
      }, "handleAnimationEnd"), _ = /* @__PURE__ */ Bi((w) => {
        w.target === i && (u.current = pl(l.current));
      }, "handleAnimationStart");
      return i.addEventListener("animationstart", _), i.addEventListener("animationcancel", y), i.addEventListener("animationend", y), () => {
        v.clearTimeout(C), i.removeEventListener("animationstart", _), i.removeEventListener("animationcancel", y), i.removeEventListener("animationend", y);
      };
    } else
      b("ANIMATION_END");
  }, [i, b]), {
    isPresent: ["mounted", "unmountSuspended"].includes(g),
    ref: m.useCallback((C) => {
      if (C) {
        const v = getComputedStyle(C);
        l.current = v, f.current = pl(v);
      } else
        l.current = null;
      r(C);
    }, [])
  };
}
Bi(SC, "usePresence");
function Wp(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
Bi(Wp, "setRef");
function CC(...t) {
  const i = m.useRef(t);
  return i.current = t, m.useCallback((r) => {
    const l = i.current;
    let s = !1;
    const u = l.map((f) => {
      const p = Wp(f, r);
      return !s && typeof p == "function" && (s = !0), p;
    });
    if (s)
      return () => {
        for (let f = 0; f < u.length; f++) {
          const p = u[f];
          typeof p == "function" ? p() : Wp(l[f], null);
        }
      };
  }, []);
}
Bi(CC, "useStableComposedRefs");
function pl(t) {
  return (t == null ? void 0 : t.animationName) || "none";
}
Bi(pl, "getAnimationName");
function _C(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
Bi(_C, "getElementRef");
var HD = Object.defineProperty, pi = (t, i) => HD(t, "name", { value: i, configurable: !0 }), V0 = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Xm(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, f = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (TC(y)) {
        p = !0;
        const w = y;
        let S = "child" in w.props ? w.props.child : w.props.children;
        for (; zn(S) && typeof V0 == "function"; )
          S = V0(S._payload);
        f = BD(w, S), g.push((_ = f == null ? void 0 : f.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), f ? f = m.cloneElement(f, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (f = s)
    );
    const b = f ? EC(f) : void 0, C = iu(l, b);
    if (!f) {
      if (s || s === 0)
        throw new Error(
          p ? FD(t) : GD(t)
        );
      return s;
    }
    const v = RC(u, f.props ?? {});
    return f.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(f, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
pi(Xm, "createSlot");
var wC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function VD(t) {
  const i = /* @__PURE__ */ pi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = wC, i;
}
pi(VD, "createSlottable");
var BD = /* @__PURE__ */ pi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function RC(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = MC(u, s));
  }
  return { ...t, ...r };
}
pi(RC, "mergeProps");
function EC(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
pi(EC, "getElementRef");
function TC(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === wC;
}
pi(TC, "isSlottable");
function MC(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
pi(MC, "concatAriaDescribedby");
var GD = /* @__PURE__ */ pi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), FD = /* @__PURE__ */ pi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), qD = Object.defineProperty, KD = (t, i) => qD(t, "name", { value: i, configurable: !0 }), YD = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], ou = YD.reduce((t, i) => {
  const r = /* @__PURE__ */ Xm(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: f, ...p } = s, g = f ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function XD(t, i) {
  t && Lt.flushSync(() => t.dispatchEvent(i));
}
KD(XD, "dispatchDiscreteCustomEvent");
var ZD = Object.defineProperty, Zm = (t, i) => ZD(t, "name", { value: i, configurable: !0 }), Rc = 0, ii = null;
function QD(t) {
  return Ia(), t.children;
}
Zm(QD, "FocusGuards");
function Ia() {
  m.useEffect(() => {
    ii || (ii = { start: Jp(), end: Jp() });
    const { start: t, end: i } = ii;
    return document.body.firstElementChild !== t && document.body.insertAdjacentElement("afterbegin", t), document.body.lastElementChild !== i && document.body.insertAdjacentElement("beforeend", i), Rc++, () => {
      Rc === 1 && (ii == null || ii.start.remove(), ii == null || ii.end.remove(), ii = null), Rc = Math.max(0, Rc - 1);
    };
  }, []);
}
Zm(Ia, "useFocusGuards");
function Jp() {
  const t = document.createElement("span");
  return t.setAttribute("data-radix-focus-guard", ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
Zm(Jp, "createFocusGuard");
var WD = Object.defineProperty, Yi = (t, i) => WD(t, "name", { value: i, configurable: !0 }), Ca = /* @__PURE__ */ new WeakMap(), Ec = /* @__PURE__ */ new WeakMap(), bp = 0, Sp = /* @__PURE__ */ new Map(), JD = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), eA = "[aria-live], [data-radix-aria-hidden-exclude]", em = "radix-aria-hidden-exclude-mount", tm = "radix-aria-hidden-exclude-unmount";
function tA(t) {
  t.dispatchEvent(new Event(em, { bubbles: !0, composed: !0 }));
}
Yi(tA, "notifyExcludedElementMounted");
function nA(t) {
  t.dispatchEvent(
    new Event(tm, { bubbles: !0, composed: !0 })
  );
}
Yi(nA, "notifyExcludedElementUnmounting");
function Qm(t) {
  return t && (t.host || Qm(t.parentNode));
}
Yi(Qm, "unwrapHost");
function OC(t, i) {
  const r = /* @__PURE__ */ new Set();
  for (const l of i)
    if (t.contains(l))
      r.add(l);
    else {
      const s = Qm(l);
      s && t.contains(s) && r.add(s);
    }
  return r;
}
Yi(OC, "correctTargets");
function Wm(t, i, r, l) {
  const s = OC(i, t), u = Sp.get(r) ?? /* @__PURE__ */ new WeakMap();
  Sp.set(r, u);
  const f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), g = new Set(s);
  for (const j of i.querySelectorAll(eA))
    g.add(j);
  let b = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), v = !1;
  return y(i, g), bp++, i.addEventListener(em, E), i.addEventListener(tm, A), () => {
    v = !0, i.removeEventListener(em, E), i.removeEventListener(tm, A);
    for (const j of f)
      w(j);
    bp--, bp || (Ca = /* @__PURE__ */ new WeakMap(), Ec = /* @__PURE__ */ new WeakMap(), Sp.clear());
  };
  function y(j, P) {
    b = /* @__PURE__ */ new Set(), C = new Set(g);
    for (const $ of P)
      N($);
    D(j), b.clear(), C.clear();
  }
  function _(j) {
    const P = j.getAttribute(l), $ = l === "inert" ? P !== null : P !== null && P !== "false", G = (Ca.get(j) || 0) + 1, W = (u.get(j) || 0) + 1;
    Ca.set(j, G), u.set(j, W), f.add(j), G === 1 && $ && Ec.set(j, !0), W === 1 && j.setAttribute(r, "true"), $ || j.setAttribute(l, "true");
  }
  function w(j) {
    const P = Ca.get(j) - 1, $ = u.get(j) - 1;
    Ca.set(j, P), u.set(j, $), f.delete(j), P || (Ec.has(j) || j.removeAttribute(l), Ec.delete(j)), $ || j.removeAttribute(r);
  }
  function S(j) {
    for (const P of g)
      if (j.contains(P))
        return !0;
    return !1;
  }
  function R(j) {
    for (const P of g)
      if (P.contains(j))
        return !0;
    return !1;
  }
  function E(j) {
    const P = j.target;
    let $ = null, G = !1, W = P;
    for (; W && W !== i; ) {
      if (f.has(W)) {
        $ = W;
        break;
      }
      p.has(W) && (G = !0), W = W.parentElement;
    }
    $ ? (g.add(P), w($), y($, [P])) : G && g.add(P);
  }
  function A(j) {
    const P = j.target;
    if (!g.has(P))
      return;
    const $ = [];
    let G = P.parentElement;
    for (; G && G !== i; )
      $.push(G), G = G.parentElement;
    queueMicrotask(() => {
      if (v || P.isConnected)
        return;
      g.delete(P);
      let W = null;
      for (const Q of $)
        if (Q.isConnected) {
          if (S(Q) || R(Q))
            break;
          p.has(Q) && (W = Q);
        }
      if (W) {
        for (const Q of f)
          W.contains(Q) && w(Q);
        _(W);
      }
    });
  }
  function N(j) {
    !j || b.has(j) || (b.add(j), N(j.parentNode));
  }
  function D(j) {
    if (!(!j || C.has(j))) {
      p.add(j);
      for (const P of j.children)
        if (!JD.has(P.localName))
          if (b.has(P))
            D(P);
          else
            try {
              _(P);
            } catch {
            }
    }
  }
}
Yi(Wm, "applyAttributeToOthers");
function Ua(t, i, r = "data-aria-hidden") {
  return Wm(t, i, r, "aria-hidden");
}
Yi(Ua, "hideOthers");
function DC(t, i, r = "data-inert-ed") {
  return Wm(t, i, r, "inert");
}
Yi(DC, "inertOthers");
function AC() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
Yi(AC, "supportsInert");
function iA(t, i, r = "data-suppressed") {
  return (AC() ? DC : Ua)(t, i, r);
}
Yi(iA, "suppressOthers");
var oA = Object.defineProperty, en = (t, i) => oA(t, "name", { value: i, configurable: !0 }), Jm = "Dialog", [NC, T3] = /* @__PURE__ */ AS(Jm), [rA, mi] = NC(Jm), lA = /* @__PURE__ */ en((t) => {
  const {
    __scopeDialog: i,
    children: r,
    open: l,
    defaultOpen: s,
    onOpenChange: u,
    modal: f = !0
  } = t, p = m.useRef(null), g = m.useRef(null), { nodes: b, registry: C } = Fm(), [v, y] = xl({
    prop: l,
    defaultProp: s ?? !1,
    onChange: u,
    caller: Jm
  }), _ = Vi(), w = Vi(), [S, R] = m.useState(_), [E, A] = m.useState(w), [N, D] = m.useState(() => /* @__PURE__ */ new Set()), [j, P] = m.useState(0);
  return /* @__PURE__ */ h.jsx(
    rA,
    {
      scope: i,
      triggerRef: p,
      contentRef: g,
      contentId: E || w,
      setContentId: A,
      titleId: S || _,
      setTitleId: R,
      descriptionIds: N,
      setDescriptionIds: D,
      titlePresent: j > 0,
      descriptionPresent: N.size > 0,
      setTitleCount: P,
      open: v,
      onOpenChange: y,
      onOpenToggle: m.useCallback(() => y(($) => !$), [y]),
      modal: f,
      branchNodes: b,
      branchRegistry: C,
      children: r
    }
  );
}, "Dialog"), jC = "DialogPortal", [aA, PC] = NC(jC, {
  forceMount: void 0
}), sA = /* @__PURE__ */ en((t) => {
  const { __scopeDialog: i, forceMount: r, children: l, container: s } = t, u = mi(jC, i);
  return /* @__PURE__ */ h.jsx(aA, { scope: i, forceMount: r, children: m.Children.map(l, (f) => /* @__PURE__ */ h.jsx(_l, { present: r || u.open, children: /* @__PURE__ */ h.jsx(Ym, { asChild: !0, container: s, children: f }) })) });
}, "DialogPortal"), nm = "DialogOverlay", cA = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(i, r) {
    const l = PC(nm, i.__scopeDialog), { forceMount: s = l.forceMount, ...u } = i, f = mi(nm, i.__scopeDialog);
    return f.modal ? /* @__PURE__ */ h.jsx(_l, { present: s || f.open, children: /* @__PURE__ */ h.jsx(dA, { ...u, ref: r }) }) : null;
  }, "DialogOverlay")
), uA = /* @__PURE__ */ Xm("DialogOverlay.RemoveScroll"), dA = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, r) {
    const { __scopeDialog: l, ...s } = i, u = mi(nm, l), f = YS(), p = iu(r, f);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ h.jsx(
        za,
        {
          as: uA,
          allowPinchZoom: !0,
          shards: m.useMemo(
            () => [u.contentRef, ...u.branchNodes.map((g) => ({ current: g }))],
            [u.contentRef, u.branchNodes]
          ),
          children: /* @__PURE__ */ h.jsx(
            ou.div,
            {
              "data-state": eg(u.open),
              ...s,
              ref: p,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Ma = "DialogContent", fA = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(i, r) {
    const l = PC(Ma, i.__scopeDialog), { forceMount: s = l.forceMount, ...u } = i, f = mi(Ma, i.__scopeDialog);
    return /* @__PURE__ */ h.jsx(_l, { present: s || f.open, children: f.modal ? /* @__PURE__ */ h.jsx(pA, { ...u, ref: r }) : /* @__PURE__ */ h.jsx(mA, { ...u, ref: r }) });
  }, "DialogContent")
), pA = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, r) {
    const l = mi(Ma, i.__scopeDialog), s = m.useRef(null), u = iu(r, l.contentRef, s);
    return m.useEffect(() => {
      const f = s.current;
      if (f) {
        const p = f.ownerDocument;
        return Ua(/* @__PURE__ */ new Set([f]), p.body);
      }
    }, []), /* @__PURE__ */ h.jsx(
      zC,
      {
        ...i,
        ref: u,
        trapFocus: l.open,
        disableOutsidePointerEvents: l.open,
        onCloseAutoFocus: De(i.onCloseAutoFocus, (f) => {
          var p;
          f.preventDefault(), (p = l.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: De(i.onPointerDownOutside, (f) => {
          const p = f.detail.originalEvent, g = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || g) && f.preventDefault();
        }),
        onFocusOutside: De(
          i.onFocusOutside,
          (f) => f.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), mA = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, r) {
    const l = mi(Ma, i.__scopeDialog), s = m.useRef(!1), u = m.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      zC,
      {
        ...i,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (f) => {
          var p, g;
          (p = i.onCloseAutoFocus) == null || p.call(i, f), f.defaultPrevented || (s.current || (g = l.triggerRef.current) == null || g.focus(), f.preventDefault()), s.current = !1, u.current = !1;
        },
        onInteractOutside: (f) => {
          var b, C;
          (b = i.onInteractOutside) == null || b.call(i, f), f.defaultPrevented || (s.current = !0, f.detail.originalEvent.type === "pointerdown" && (u.current = !0));
          const p = f.target;
          ((C = l.triggerRef.current) == null ? void 0 : C.contains(p)) && f.preventDefault(), f.detail.originalEvent.type === "focusin" && u.current && f.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), zC = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, r) {
    const {
      __scopeDialog: l,
      trapFocus: s,
      onOpenAutoFocus: u,
      onCloseAutoFocus: f,
      "aria-describedby": p,
      children: g,
      id: b,
      ...C
    } = i, v = mi(Ma, l);
    Ia();
    const { setContentId: y } = v;
    return st(() => (y(ru(b) || void 0), () => y(void 0)), [b, y]), /* @__PURE__ */ h.jsx(Gm, { registry: v.branchRegistry, children: /* @__PURE__ */ h.jsx(
      Bm,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: v.branchNodes,
        onMountAutoFocus: u,
        onUnmountAutoFocus: f,
        children: /* @__PURE__ */ h.jsx(
          km,
          {
            role: "dialog",
            id: v.contentId,
            "aria-labelledby": v.titlePresent ? v.titleId : void 0,
            "aria-describedby": v.descriptionPresent ? $C(p, ...v.descriptionIds) : p,
            "data-state": eg(v.open),
            ...C,
            ref: r,
            deferPointerDownOutside: !0,
            onDismiss: () => v.onOpenChange(!1),
            children: g
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), gA = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(i, r) {
    const { __scopeDialog: l, id: s, ...u } = i, f = mi("DialogTitle", l), { setTitleCount: p, setTitleId: g } = f;
    return st(() => (p((b) => b + 1), () => p((b) => b - 1)), [p]), st(() => (g(ru(s) || void 0), () => g(void 0)), [s, g]), /* @__PURE__ */ h.jsx(ou.h2, { id: f.titleId, ...u, ref: r });
  }, "DialogTitle")
), hA = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, r) {
    const { __scopeDialog: l, id: s, ...u } = i, f = mi("DialogDescription", l), { setDescriptionIds: p } = f, g = Vi(), b = ru(s) || g;
    return st(() => (p((C) => {
      if (C.has(b))
        return C;
      const v = new Set(C);
      return v.add(b), v;
    }), () => {
      p((C) => {
        const v = new Set(C);
        return v.delete(b), v.size === C.size ? C : v;
      });
    }), [p, b]), /* @__PURE__ */ h.jsx(ou.p, { id: b, ...u, ref: r });
  }, "DialogDescription")
), vA = "DialogClose", yA = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(i, r) {
    const { __scopeDialog: l, ...s } = i, u = mi(vA, l);
    return /* @__PURE__ */ h.jsx(
      ou.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: De(i.onClick, () => u.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function $C(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of r.trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
en($C, "concatAriaDescribedby");
function eg(t) {
  return t ? "open" : "closed";
}
en(eg, "getState");
function ru(t) {
  return typeof t == "number" ? String(t) : t;
}
en(ru, "toValidId");
var xA = Object.defineProperty, tg = (t, i) => xA(t, "name", { value: i, configurable: !0 });
function im(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
tg(im, "setRef");
function IC(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = im(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : im(t[s], null);
        }
      };
  };
}
tg(IC, "composeRefs");
function ng(...t) {
  return m.useCallback(IC(...t), t);
}
tg(ng, "useComposedRefs");
var bA = Object.defineProperty, Tn = (t, i) => bA(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function SA(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ Tn((u) => {
    const { children: f, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: f });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, f = {}) {
    const { optional: p = !1 } = f, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return Tn(s, "useContext"), [l, s];
}
Tn(SA, "createContext");
// @__NO_SIDE_EFFECTS__
function UC(t, i = []) {
  let r = [];
  function l(u, f) {
    const p = m.createContext(f);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, f];
    const b = /* @__PURE__ */ Tn((v) => {
      var E;
      const { scope: y, children: _, ...w } = v, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: R, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var E;
      const { optional: w = !1 } = _, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useContext(S);
      if (R) return R;
      if (f !== void 0) return f;
      if (!w)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return Tn(C, "useContext"), [b, C];
  }
  Tn(l, "createContext");
  const s = /* @__PURE__ */ Tn(() => {
    const u = r.map((f) => m.createContext(f));
    return /* @__PURE__ */ Tn(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, kC(s, ...i)];
}
Tn(UC, "createContextScope");
function kC(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ Tn(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Tn(function(u) {
      const f = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: f }), [f]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
Tn(kC, "composeContextScopes");
var CA = Object.defineProperty, gi = (t, i) => CA(t, "name", { value: i, configurable: !0 }), B0 = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function LC(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, f = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (GC(y)) {
        p = !0;
        const w = y;
        let S = "child" in w.props ? w.props.child : w.props.children;
        for (; zn(S) && typeof B0 == "function"; )
          S = B0(S._payload);
        f = wA(w, S), g.push((_ = f == null ? void 0 : f.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), f ? f = m.cloneElement(f, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (f = s)
    );
    const b = f ? BC(f) : void 0, C = ng(l, b);
    if (!f) {
      if (s || s === 0)
        throw new Error(
          p ? EA(t) : RA(t)
        );
      return s;
    }
    const v = VC(u, f.props ?? {});
    return f.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(f, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
gi(LC, "createSlot");
var HC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function _A(t) {
  const i = /* @__PURE__ */ gi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = HC, i;
}
gi(_A, "createSlottable");
var wA = /* @__PURE__ */ gi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function VC(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = FC(u, s));
  }
  return { ...t, ...r };
}
gi(VC, "mergeProps");
function BC(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
gi(BC, "getElementRef");
function GC(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === HC;
}
gi(GC, "isSlottable");
function FC(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
gi(FC, "concatAriaDescribedby");
var RA = /* @__PURE__ */ gi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), EA = /* @__PURE__ */ gi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), TA = Object.defineProperty, MA = (t, i) => TA(t, "name", { value: i, configurable: !0 }), OA = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], DA = OA.reduce((t, i) => {
  const r = /* @__PURE__ */ LC(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: f, ...p } = s, g = f ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function AA(t, i) {
  t && Lt.flushSync(() => t.dispatchEvent(i));
}
MA(AA, "dispatchDiscreteCustomEvent");
var NA = Object.defineProperty, Mn = (t, i) => NA(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function jA(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ Mn((u) => {
    const { children: f, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: f });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, f = {}) {
    const { optional: p = !1 } = f, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return Mn(s, "useContext"), [l, s];
}
Mn(jA, "createContext");
// @__NO_SIDE_EFFECTS__
function ig(t, i = []) {
  let r = [];
  function l(u, f) {
    const p = m.createContext(f);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, f];
    const b = /* @__PURE__ */ Mn((v) => {
      var E;
      const { scope: y, children: _, ...w } = v, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: R, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var E;
      const { optional: w = !1 } = _, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useContext(S);
      if (R) return R;
      if (f !== void 0) return f;
      if (!w)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return Mn(C, "useContext"), [b, C];
  }
  Mn(l, "createContext");
  const s = /* @__PURE__ */ Mn(() => {
    const u = r.map((f) => m.createContext(f));
    return /* @__PURE__ */ Mn(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, qC(s, ...i)];
}
Mn(ig, "createContextScope");
function qC(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ Mn(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Mn(function(u) {
      const f = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: f }), [f]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
Mn(qC, "composeContextScopes");
var PA = Object.defineProperty, og = (t, i) => PA(t, "name", { value: i, configurable: !0 });
function om(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
og(om, "setRef");
function KC(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = om(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : om(t[s], null);
        }
      };
  };
}
og(KC, "composeRefs");
function fr(...t) {
  return m.useCallback(KC(...t), t);
}
og(fr, "useComposedRefs");
var zA = Object.defineProperty, hi = (t, i) => zA(t, "name", { value: i, configurable: !0 }), G0 = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Oa(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, f = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (QC(y)) {
        p = !0;
        const w = y;
        let S = "child" in w.props ? w.props.child : w.props.children;
        for (; zn(S) && typeof G0 == "function"; )
          S = G0(S._payload);
        f = IA(w, S), g.push((_ = f == null ? void 0 : f.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), f ? f = m.cloneElement(f, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (f = s)
    );
    const b = f ? ZC(f) : void 0, C = fr(l, b);
    if (!f) {
      if (s || s === 0)
        throw new Error(
          p ? kA(t) : UA(t)
        );
      return s;
    }
    const v = XC(u, f.props ?? {});
    return f.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(f, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
hi(Oa, "createSlot");
var YC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function $A(t) {
  const i = /* @__PURE__ */ hi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = YC, i;
}
hi($A, "createSlottable");
var IA = /* @__PURE__ */ hi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function XC(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = WC(u, s));
  }
  return { ...t, ...r };
}
hi(XC, "mergeProps");
function ZC(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
hi(ZC, "getElementRef");
function QC(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === YC;
}
hi(QC, "isSlottable");
function WC(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
hi(WC, "concatAriaDescribedby");
var UA = /* @__PURE__ */ hi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), kA = /* @__PURE__ */ hi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), LA = Object.defineProperty, bt = (t, i) => LA(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function lu(t) {
  const i = t + "CollectionProvider", [r, l] = /* @__PURE__ */ ig(i), [s, u] = r(
    i,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), f = /* @__PURE__ */ bt((S) => {
    const { scope: R, children: E } = S, A = m.useRef(null), N = m.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ h.jsx(s, { scope: R, itemMap: N, collectionRef: A, children: E });
  }, "CollectionProvider");
  f.displayName = i;
  const p = t + "CollectionSlot", g = /* @__PURE__ */ Oa(p), b = m.forwardRef(
    (S, R) => {
      const { scope: E, children: A } = S, N = u(p, E), D = fr(R, N.collectionRef);
      return /* @__PURE__ */ h.jsx(g, { ref: D, children: A });
    }
  );
  b.displayName = p;
  const C = t + "CollectionItemSlot", v = "data-radix-collection-item", y = /* @__PURE__ */ Oa(C), _ = m.forwardRef(
    (S, R) => {
      const { scope: E, children: A, ...N } = S, D = m.useRef(null), j = fr(R, D), P = u(C, E);
      return m.useEffect(() => (P.itemMap.set(D, { ref: D, ...N }), () => void P.itemMap.delete(D))), /* @__PURE__ */ h.jsx(y, { [v]: "", ref: j, children: A });
    }
  );
  _.displayName = C;
  function w(S) {
    const R = u(t + "CollectionConsumer", S);
    return m.useCallback(() => {
      const A = R.collectionRef.current;
      if (!A) return [];
      const N = Array.from(A.querySelectorAll(`[${v}]`));
      return Array.from(R.itemMap.values()).sort(
        (P, $) => N.indexOf(P.ref.current) - N.indexOf($.ref.current)
      );
    }, [R.collectionRef, R.itemMap]);
  }
  return bt(w, "useCollection"), [
    { Provider: f, Slot: b, ItemSlot: _ },
    w,
    l
  ];
}
bt(lu, "createCollection");
var F0 = /* @__PURE__ */ new WeakMap(), ut, pn, Tc = (pn = class extends Map {
  constructor(r) {
    super(r);
    o0(this, ut);
    ip(this, ut, [...super.keys()]), F0.set(this, !0);
  }
  set(r, l) {
    return F0.get(this) && !this.has(r) && jt(this, ut).push(r), super.set(r, l), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, l, s) {
    const u = this.has(l), f = u ? this.size : this.size + 1, p = rg(r), g = p >= 0 ? Math.min(p, f - 1) : Math.max(f + p, 0);
    if (u ? jt(this, ut).indexOf(l) === g : g === this.size)
      return this.set(l, s), this;
    const b = jt(this, ut).filter((v) => v !== l);
    b.splice(g, 0, l);
    const C = b.map((v) => [
      v,
      v === l ? s : this.get(v)
    ]);
    this.clear();
    for (const [v, y] of C)
      this.set(v, y);
    return this;
  }
  with(r, l, s) {
    const u = new pn(this);
    return u.insert(r, l, s), u;
  }
  before(r) {
    const l = jt(this, ut).indexOf(r) - 1;
    if (!(l < 0))
      return this.entryAt(l);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, l, s) {
    const u = jt(this, ut).indexOf(r);
    if (u === -1)
      return this;
    const f = jt(this, ut).indexOf(l), p = f !== -1 && f < u ? u - 1 : u;
    return this.insert(p, l, s);
  }
  after(r) {
    let l = jt(this, ut).indexOf(r);
    if (l = l === -1 || l === this.size - 1 ? -1 : l + 1, l !== -1)
      return this.entryAt(l);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, l, s) {
    const u = jt(this, ut).indexOf(r);
    if (u === -1)
      return this;
    const f = jt(this, ut).indexOf(l), p = f !== -1 && f <= u ? u : u + 1;
    return this.insert(p, l, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return ip(this, ut, []), super.clear();
  }
  delete(r) {
    const l = super.delete(r);
    return l && jt(this, ut).splice(jt(this, ut).indexOf(r), 1), l;
  }
  deleteAt(r) {
    const l = this.keyAt(r);
    return l !== void 0 ? this.delete(l) : !1;
  }
  at(r) {
    const l = Ic(jt(this, ut), r);
    if (l !== void 0)
      return this.get(l);
  }
  entryAt(r) {
    const l = Ic(jt(this, ut), r);
    if (l !== void 0)
      return [l, this.get(l)];
  }
  indexOf(r) {
    return jt(this, ut).indexOf(r);
  }
  keyAt(r) {
    return Ic(jt(this, ut), r);
  }
  from(r, l) {
    const s = this.indexOf(r);
    if (s === -1)
      return;
    let u = s + l;
    return u < 0 && (u = 0), u >= this.size && (u = this.size - 1), this.at(u);
  }
  keyFrom(r, l) {
    const s = this.indexOf(r);
    if (s === -1)
      return;
    let u = s + l;
    return u < 0 && (u = 0), u >= this.size && (u = this.size - 1), this.keyAt(u);
  }
  find(r, l) {
    let s = 0;
    for (const u of this) {
      if (Reflect.apply(r, l, [u, s, this]))
        return u;
      s++;
    }
  }
  findIndex(r, l) {
    let s = 0;
    for (const u of this) {
      if (Reflect.apply(r, l, [u, s, this]))
        return s;
      s++;
    }
    return -1;
  }
  filter(r, l) {
    const s = [];
    let u = 0;
    for (const f of this)
      Reflect.apply(r, l, [f, u, this]) && s.push(f), u++;
    return new pn(s);
  }
  map(r, l) {
    const s = [];
    let u = 0;
    for (const f of this)
      s.push([f[0], Reflect.apply(r, l, [f, u, this])]), u++;
    return new pn(s);
  }
  reduce(...r) {
    const [l, s] = r, u = r.length > 1;
    if (!u && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let f = 0, p = s;
    for (const g of this)
      f === 0 && !u ? p = g : p = Reflect.apply(l, this, [p, g, f, this]), f++;
    return p;
  }
  reduceRight(...r) {
    const [l, s] = r, u = r.length > 1;
    if (!u && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let f = s;
    for (let p = this.size - 1; p >= 0; p--) {
      const g = this.entryAt(p);
      p === this.size - 1 && !u ? f = g : f = Reflect.apply(l, this, [f, g, p, this]);
    }
    return f;
  }
  /**
   * Sorts the dictionary in place. This method mutates the dictionary and
   * returns a reference to the same object
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  sort(r) {
    if (typeof r != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const l = [...this.entries()].sort(r);
    this.clear();
    for (const [s, u] of l)
      this.set(s, u);
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(r) {
    if (typeof r != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const l = [...this.entries()].sort(r);
    return new pn(l);
  }
  toReversed() {
    const r = new pn();
    for (let l = this.size - 1; l >= 0; l--) {
      const s = this.keyAt(l), u = this.get(s);
      r.set(s, u);
    }
    return r;
  }
  toSpliced(...r) {
    const l = [...this.entries()];
    return l.splice(...r), new pn(l);
  }
  slice(r, l) {
    const s = new pn();
    for (const u of jt(this, ut).slice(r, l))
      s.set(u, this.get(u));
    return s;
  }
  every(r, l) {
    let s = 0;
    for (const u of this) {
      if (!Reflect.apply(r, l, [u, s, this]))
        return !1;
      s++;
    }
    return !0;
  }
  some(r, l) {
    let s = 0;
    for (const u of this) {
      if (Reflect.apply(r, l, [u, s, this]))
        return !0;
      s++;
    }
    return !1;
  }
}, ut = new WeakMap(), bt(pn, "OrderedDict"), pn);
function Ic(t, i) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(t, i);
  const r = JC(t, i);
  return r === -1 ? void 0 : t[r];
}
bt(Ic, "at");
function JC(t, i) {
  const r = t.length, l = rg(i), s = l >= 0 ? l : r + l;
  return s < 0 || s >= r ? -1 : s;
}
bt(JC, "toSafeIndex");
function rg(t) {
  return t !== t || t === 0 ? 0 : Math.trunc(t);
}
bt(rg, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function HA(t) {
  const i = t + "CollectionProvider", [r, l] = /* @__PURE__ */ ig(i), [s, u] = r(i);
  s.displayName = t + "CollectionStableContextProvider";
  const [f, p] = r(i);
  f.displayName = t + "CollectionStatefulContextProvider";
  const g = /* @__PURE__ */ bt(({ state: P, ...$ }) => P ? /* @__PURE__ */ h.jsx(C, { ...$, state: P }) : /* @__PURE__ */ h.jsx(b, { ...$ }), "CollectionProvider");
  g.displayName = i;
  const b = /* @__PURE__ */ bt((P) => {
    const $ = A();
    return /* @__PURE__ */ h.jsx(C, { ...P, state: $ });
  }, "CollectionInit");
  b.displayName = t + "CollectionInit";
  const C = /* @__PURE__ */ bt((P) => {
    const { scope: $, children: G, state: W } = P, Q = m.useRef(null), [re, ce] = m.useState(
      null
    ), ge = fr(Q, ce), [ye, he] = W, K = m.useRef(
      new Tc()
    ), oe = m.useCallback(() => {
      const J = K.current;
      return n_(J) || J.sort(Uc), J;
    }, []);
    return m.useEffect(() => {
      if (!re)
        return;
      const J = i_(() => {
        he((fe) => {
          const ae = fe.toSorted(Uc);
          return ae.some(([ue], Ce) => fe.keyAt(Ce) !== ue) ? ae : fe;
        });
      });
      return J.observe(re, {
        childList: !0,
        subtree: !0
      }), () => {
        J.disconnect();
      };
    }, [re, he]), /* @__PURE__ */ h.jsx(
      s,
      {
        scope: $,
        collectionElementRef: ge,
        collectionElementRefObject: Q,
        getCollection: oe,
        setCollection: he,
        registryRef: K,
        children: /* @__PURE__ */ h.jsx(
          f,
          {
            scope: $,
            collectionElement: re,
            collection: ye,
            children: G
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  C.displayName = t + "CollectionProviderImpl";
  const v = t + "CollectionSlot", y = /* @__PURE__ */ Oa(v), _ = m.forwardRef(
    (P, $) => {
      const { scope: G, children: W } = P, Q = u(v, G), re = fr($, Q.collectionElementRef);
      return /* @__PURE__ */ h.jsx(y, { ref: re, children: W });
    }
  );
  _.displayName = v;
  const w = t + "CollectionItemSlot", S = "data-radix-collection-item", R = /* @__PURE__ */ Oa(w), E = m.forwardRef(
    (P, $) => {
      const { scope: G, children: W, ...Q } = P, re = m.useRef(null), ce = u(w, G), { setCollection: ge, registryRef: ye } = ce, he = m.useRef(Q);
      e_(he.current, Q) || (he.current = Q);
      const K = he.current, oe = m.useCallback(
        (ae) => {
          const ne = ye.current;
          ae ? ne.set(ae, {
            ...he.current,
            element: ae
          }) : re.current && ne.delete(re.current);
        },
        [ye]
      ), J = fr($, oe, re);
      st(() => {
        const ae = re.current, ne = ye.current;
        ae && ne.has(ae) && ne.set(ae, { ...K, element: ae });
      }, [K, ye]);
      const fe = m.useRef(null);
      return m.useEffect(() => {
        const ae = re.current, ne = fe.current;
        ((ne == null ? void 0 : ne.element) ?? null) === ae && (!ae || (ne == null ? void 0 : ne.itemData) === K) || (fe.current = ae ? { element: ae, itemData: K } : null, ge((ue) => {
          const Ce = new Tc(ue);
          return ne && ne.element !== ae && Ce.delete(ne.element), ae && Ce.set(ae, { ...K, element: ae }), Ce.sort(Uc);
        }));
      }), m.useEffect(() => () => {
        const ae = fe.current;
        fe.current = null, ae && ge((ne) => {
          if (!ne.has(ae.element))
            return ne;
          const ue = new Tc(ne);
          return ue.delete(ae.element), ue;
        });
      }, [ge]), /* @__PURE__ */ h.jsx(R, { [S]: "", ref: J, children: W });
    }
  );
  E.displayName = w;
  function A() {
    return m.useState(new Tc());
  }
  bt(A, "useInitCollection");
  function N(P) {
    const { collection: $ } = p(t + "CollectionConsumer", P);
    return $;
  }
  bt(N, "useCollection");
  function D(P) {
    const { getCollection: $ } = u(t + "CollectionConsumer", P);
    return $;
  }
  return bt(D, "useGetCollection"), [
    { Provider: g, Slot: _, ItemSlot: E },
    {
      createCollectionScope: l,
      useCollection: N,
      useGetCollection: D,
      useInitCollection: A
    }
  ];
}
bt(HA, "createCollection");
function e_(t, i) {
  if (t === i) return !0;
  if (typeof t != "object" || typeof i != "object" || t == null || i == null) return !1;
  const r = Object.keys(t), l = Object.keys(i);
  if (r.length !== l.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(i, s) || t[s] !== i[s]) return !1;
  return !0;
}
bt(e_, "shallowEqual");
function t_(t, i) {
  return !!(i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING);
}
bt(t_, "isElementPreceding");
function n_(t) {
  let i;
  for (const r of t.keys()) {
    if (i) {
      const l = i.compareDocumentPosition(r);
      if (!(l & Node.DOCUMENT_POSITION_DISCONNECTED) && l & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    i = r;
  }
  return !0;
}
bt(n_, "isInDocumentOrder");
function Uc(t, i) {
  return !t[1].element || !i[1].element ? 0 : t_(t[1].element, i[1].element) ? -1 : 1;
}
bt(Uc, "sortByDocumentPosition");
function i_(t) {
  return new MutationObserver((r) => {
    for (const l of r)
      if (l.type === "childList") {
        t();
        return;
      }
  });
}
bt(i_, "getChildListObserver");
var VA = Object.defineProperty, lg = (t, i) => VA(t, "name", { value: i, configurable: !0 });
function rm(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
lg(rm, "setRef");
function o_(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = rm(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : rm(t[s], null);
        }
      };
  };
}
lg(o_, "composeRefs");
function wl(...t) {
  return m.useCallback(o_(...t), t);
}
lg(wl, "useComposedRefs");
var BA = Object.defineProperty, On = (t, i) => BA(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function GA(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ On((u) => {
    const { children: f, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: f });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, f = {}) {
    const { optional: p = !1 } = f, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return On(s, "useContext"), [l, s];
}
On(GA, "createContext");
// @__NO_SIDE_EFFECTS__
function r_(t, i = []) {
  let r = [];
  function l(u, f) {
    const p = m.createContext(f);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, f];
    const b = /* @__PURE__ */ On((v) => {
      var E;
      const { scope: y, children: _, ...w } = v, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: R, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var E;
      const { optional: w = !1 } = _, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useContext(S);
      if (R) return R;
      if (f !== void 0) return f;
      if (!w)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return On(C, "useContext"), [b, C];
  }
  On(l, "createContext");
  const s = /* @__PURE__ */ On(() => {
    const u = r.map((f) => m.createContext(f));
    return /* @__PURE__ */ On(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, l_(s, ...i)];
}
On(r_, "createContextScope");
function l_(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ On(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ On(function(u) {
      const f = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: f }), [f]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
On(l_, "composeContextScopes");
var FA = Object.defineProperty, qA = (t, i) => FA(t, "name", { value: i, configurable: !0 }), KA = {
  LTR: "ltr"
}, YA = m.createContext(void 0);
function au(t) {
  const i = m.useContext(YA);
  return t || i || KA.LTR;
}
qA(au, "useDirection");
const XA = ["top", "right", "bottom", "left"], Po = Math.min, Li = Math.max, Kc = Math.round, Mc = Math.floor, Hi = (t) => ({
  x: t,
  y: t
}), ZA = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function a_(t, i, r) {
  return Li(t, Po(i, r));
}
function Gi(t, i) {
  return typeof t == "function" ? t(i) : t;
}
function zo(t) {
  return t.split("-")[0];
}
function Rl(t) {
  return t.split("-")[1];
}
function ag(t) {
  return t === "x" ? "y" : "x";
}
function sg(t) {
  return t === "y" ? "height" : "width";
}
function li(t) {
  const i = t[0];
  return i === "t" || i === "b" ? "y" : "x";
}
function cg(t) {
  return ag(li(t));
}
function QA(t, i, r) {
  r === void 0 && (r = !1);
  const l = Rl(t), s = cg(t), u = sg(s);
  let f = s === "x" ? l === (r ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return i.reference[u] > i.floating[u] && (f = Yc(f)), [f, Yc(f)];
}
function WA(t) {
  const i = Yc(t);
  return [lm(t), i, lm(i)];
}
function lm(t) {
  return t.includes("start") ? t.replace("start", "end") : t.replace("end", "start");
}
const q0 = ["left", "right"], K0 = ["right", "left"], JA = ["top", "bottom"], e2 = ["bottom", "top"];
function t2(t, i, r) {
  switch (t) {
    case "top":
    case "bottom":
      return r ? i ? K0 : q0 : i ? q0 : K0;
    case "left":
    case "right":
      return i ? JA : e2;
    default:
      return [];
  }
}
function n2(t, i, r, l) {
  const s = Rl(t);
  let u = t2(zo(t), r === "start", l);
  return s && (u = u.map((f) => f + "-" + s), i && (u = u.concat(u.map(lm)))), u;
}
function Yc(t) {
  const i = zo(t);
  return ZA[i] + t.slice(i.length);
}
function i2(t) {
  var i, r, l, s;
  return {
    top: (i = t.top) != null ? i : 0,
    right: (r = t.right) != null ? r : 0,
    bottom: (l = t.bottom) != null ? l : 0,
    left: (s = t.left) != null ? s : 0
  };
}
function s_(t) {
  return typeof t != "number" ? i2(t) : {
    top: t,
    right: t,
    bottom: t,
    left: t
  };
}
function Xc(t) {
  const {
    x: i,
    y: r,
    width: l,
    height: s
  } = t;
  return {
    width: l,
    height: s,
    top: r,
    left: i,
    right: i + l,
    bottom: r + s,
    x: i,
    y: r
  };
}
function Y0(t, i, r) {
  let {
    reference: l,
    floating: s
  } = t;
  const u = li(i), f = cg(i), p = sg(f), g = zo(i), b = u === "y", C = l.x + l.width / 2 - s.width / 2, v = l.y + l.height / 2 - s.height / 2, y = l[p] / 2 - s[p] / 2;
  let _;
  switch (g) {
    case "top":
      _ = {
        x: C,
        y: l.y - s.height
      };
      break;
    case "bottom":
      _ = {
        x: C,
        y: l.y + l.height
      };
      break;
    case "right":
      _ = {
        x: l.x + l.width,
        y: v
      };
      break;
    case "left":
      _ = {
        x: l.x - s.width,
        y: v
      };
      break;
    default:
      _ = {
        x: l.x,
        y: l.y
      };
  }
  const w = Rl(i);
  return w && (_[f] += y * (w === "end" ? 1 : -1) * (r && b ? -1 : 1)), _;
}
async function o2(t, i) {
  var r;
  i === void 0 && (i = {});
  const {
    x: l,
    y: s,
    platform: u,
    rects: f,
    elements: p,
    strategy: g
  } = t, {
    boundary: b = "clippingAncestors",
    rootBoundary: C = "viewport",
    elementContext: v = "floating",
    altBoundary: y = !1,
    padding: _ = 0
  } = Gi(i, t), w = s_(_), R = p[y ? v === "floating" ? "reference" : "floating" : v], E = Xc(await u.getClippingRect({
    element: (r = await (u.isElement == null ? void 0 : u.isElement(R))) == null || r ? R : R.contextElement || await (u.getDocumentElement == null ? void 0 : u.getDocumentElement(p.floating)),
    boundary: b,
    rootBoundary: C,
    strategy: g
  })), A = v === "floating" ? {
    x: l,
    y: s,
    width: f.floating.width,
    height: f.floating.height
  } : f.reference, N = await (u.getOffsetParent == null ? void 0 : u.getOffsetParent(p.floating)), D = await (u.isElement == null ? void 0 : u.isElement(N)) && await (u.getScale == null ? void 0 : u.getScale(N)) || {
    x: 1,
    y: 1
  }, j = Xc(u.convertOffsetParentRelativeRectToViewportRelativeRect ? await u.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: A,
    offsetParent: N,
    strategy: g
  }) : A);
  return {
    top: (E.top - j.top + w.top) / D.y,
    bottom: (j.bottom - E.bottom + w.bottom) / D.y,
    left: (E.left - j.left + w.left) / D.x,
    right: (j.right - E.right + w.right) / D.x
  };
}
const r2 = 50, l2 = async (t, i, r) => {
  const {
    placement: l = "bottom",
    strategy: s = "absolute",
    middleware: u = [],
    platform: f
  } = r, p = f.detectOverflow ? f : {
    ...f,
    detectOverflow: o2
  }, g = await (f.isRTL == null ? void 0 : f.isRTL(i));
  let b = await f.getElementRects({
    reference: t,
    floating: i,
    strategy: s
  }), {
    x: C,
    y: v
  } = Y0(b, l, g), y = l, _ = 0;
  const w = {};
  for (let S = 0; S < u.length; S++) {
    const R = u[S];
    if (!R)
      continue;
    const {
      name: E,
      fn: A
    } = R, {
      x: N,
      y: D,
      data: j,
      reset: P
    } = await A({
      x: C,
      y: v,
      initialPlacement: l,
      placement: y,
      strategy: s,
      middlewareData: w,
      rects: b,
      platform: p,
      elements: {
        reference: t,
        floating: i
      }
    });
    C = N ?? C, v = D ?? v, w[E] = {
      ...w[E],
      ...j
    }, P && _ < r2 && (_++, typeof P == "object" && (P.placement && (y = P.placement), P.rects && (b = P.rects === !0 ? await f.getElementRects({
      reference: t,
      floating: i,
      strategy: s
    }) : P.rects), {
      x: C,
      y: v
    } = Y0(b, y, g)), S = -1);
  }
  return {
    x: C,
    y: v,
    placement: y,
    strategy: s,
    middlewareData: w
  };
}, a2 = (t) => ({
  name: "arrow",
  options: t,
  async fn(i) {
    const {
      x: r,
      y: l,
      placement: s,
      rects: u,
      platform: f,
      elements: p,
      middlewareData: g
    } = i, {
      element: b,
      padding: C = 0
    } = Gi(t, i) || {};
    if (b == null)
      return {};
    const v = s_(C), y = {
      x: r,
      y: l
    }, _ = cg(s), w = sg(_), S = await f.getDimensions(b), R = _ === "y", E = R ? "top" : "left", A = R ? "bottom" : "right", N = R ? "clientHeight" : "clientWidth", D = u.reference[w] + u.reference[_] - y[_] - u.floating[w], j = y[_] - u.reference[_], P = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(b));
    let $ = P ? P[N] : 0;
    (!$ || !await (f.isElement == null ? void 0 : f.isElement(P))) && ($ = p.floating[N] || u.floating[w]);
    const G = D / 2 - j / 2, W = $ / 2 - S[w] / 2 - 1, Q = Po(v[E], W), re = Po(v[A], W), ce = $ - S[w] - re, ge = $ / 2 - S[w] / 2 + G, ye = a_(Q, ge, ce), he = !g.arrow && Rl(s) != null && ge !== ye && u.reference[w] / 2 - (ge < Q ? Q : re) - S[w] / 2 < 0, K = he ? ge < Q ? ge - Q : ge - ce : 0;
    return {
      [_]: y[_] + K,
      data: {
        [_]: ye,
        centerOffset: ge - ye - K,
        ...he && {
          alignmentOffset: K
        }
      },
      reset: he
    };
  }
}), s2 = function(t) {
  return t === void 0 && (t = {}), {
    name: "flip",
    options: t,
    async fn(i) {
      var r, l;
      const {
        placement: s,
        middlewareData: u,
        rects: f,
        initialPlacement: p,
        platform: g,
        elements: b
      } = i, {
        mainAxis: C = !0,
        crossAxis: v = !0,
        fallbackPlacements: y,
        fallbackStrategy: _ = "bestFit",
        fallbackAxisSideDirection: w = "none",
        flipAlignment: S = !0,
        ...R
      } = Gi(t, i);
      if ((r = u.arrow) != null && r.alignmentOffset)
        return {};
      const E = zo(s), A = li(p), N = zo(p) === p, D = await (g.isRTL == null ? void 0 : g.isRTL(b.floating)), j = y || (N || !S ? [Yc(p)] : WA(p)), P = w !== "none";
      !y && P && j.push(...n2(p, S, w, D));
      const $ = [p, ...j], G = await g.detectOverflow(i, R), W = [];
      let Q = ((l = u.flip) == null ? void 0 : l.overflows) || [];
      if (C && W.push(G[E]), v) {
        const ye = QA(s, f, D);
        W.push(G[ye[0]], G[ye[1]]);
      }
      if (Q = [...Q, {
        placement: s,
        overflows: W
      }], !W.every((ye) => ye <= 0)) {
        var re, ce;
        const ye = (((re = u.flip) == null ? void 0 : re.index) || 0) + 1, he = $[ye];
        if (he && (!(v === "alignment" ? A !== li(he) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        Q.every((J) => li(J.placement) === A ? J.overflows[0] > 0 : !0)))
          return {
            data: {
              index: ye,
              overflows: Q
            },
            reset: {
              placement: he
            }
          };
        let K = (ce = Q.filter((oe) => oe.overflows[0] <= 0).sort((oe, J) => oe.overflows[1] - J.overflows[1])[0]) == null ? void 0 : ce.placement;
        if (!K)
          switch (_) {
            case "bestFit": {
              var ge;
              const oe = (ge = Q.filter((J) => {
                if (P) {
                  const fe = li(J.placement);
                  return fe === A || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  fe === "y";
                }
                return !0;
              }).map((J) => [J.placement, J.overflows.filter((fe) => fe > 0).reduce((fe, ae) => fe + ae, 0)]).sort((J, fe) => J[1] - fe[1])[0]) == null ? void 0 : ge[0];
              oe && (K = oe);
              break;
            }
            case "initialPlacement":
              K = p;
              break;
          }
        if (s !== K)
          return {
            reset: {
              placement: K
            }
          };
      }
      return {};
    }
  };
};
function X0(t, i) {
  return {
    top: t.top - i.height,
    right: t.right - i.width,
    bottom: t.bottom - i.height,
    left: t.left - i.width
  };
}
function Z0(t) {
  return XA.some((i) => t[i] >= 0);
}
const c2 = function(t) {
  return t === void 0 && (t = {}), {
    name: "hide",
    options: t,
    async fn(i) {
      const {
        rects: r,
        platform: l
      } = i, {
        strategy: s = "referenceHidden",
        ...u
      } = Gi(t, i);
      switch (s) {
        case "referenceHidden": {
          const f = await l.detectOverflow(i, {
            ...u,
            elementContext: "reference"
          }), p = X0(f, r.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: Z0(p)
            }
          };
        }
        case "escaped": {
          const f = await l.detectOverflow(i, {
            ...u,
            altBoundary: !0
          }), p = X0(f, r.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: Z0(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, c_ = /* @__PURE__ */ new Set(["left", "top"]);
async function u2(t, i) {
  const {
    placement: r,
    platform: l,
    elements: s
  } = t, u = await (l.isRTL == null ? void 0 : l.isRTL(s.floating)), f = zo(r), p = Rl(r), g = li(r) === "y", b = c_.has(f) ? -1 : 1, C = u && g ? -1 : 1, v = Gi(i, t);
  let {
    mainAxis: y,
    crossAxis: _,
    alignmentAxis: w
  } = typeof v == "number" ? {
    mainAxis: v,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: v.mainAxis || 0,
    crossAxis: v.crossAxis || 0,
    alignmentAxis: v.alignmentAxis
  };
  return p && typeof w == "number" && (_ = p === "end" ? w * -1 : w), g ? {
    x: _ * C,
    y: y * b
  } : {
    x: y * b,
    y: _ * C
  };
}
const d2 = function(t) {
  return t === void 0 && (t = 0), {
    name: "offset",
    options: t,
    async fn(i) {
      var r, l;
      const {
        x: s,
        y: u,
        placement: f,
        middlewareData: p
      } = i, g = await u2(i, t);
      return f === ((r = p.offset) == null ? void 0 : r.placement) && (l = p.arrow) != null && l.alignmentOffset ? {} : {
        x: s + g.x,
        y: u + g.y,
        data: {
          ...g,
          placement: f
        }
      };
    }
  };
}, f2 = function(t) {
  return t === void 0 && (t = {}), {
    name: "shift",
    options: t,
    async fn(i) {
      const {
        x: r,
        y: l,
        placement: s,
        platform: u
      } = i, {
        mainAxis: f = !0,
        crossAxis: p = !1,
        limiter: g = {
          fn: (A) => {
            let {
              x: N,
              y: D
            } = A;
            return {
              x: N,
              y: D
            };
          }
        },
        ...b
      } = Gi(t, i), C = {
        x: r,
        y: l
      }, v = await u.detectOverflow(i, b), y = li(s), _ = ag(y);
      let w = C[_], S = C[y];
      const R = (A, N) => a_(N + v[A === "y" ? "top" : "left"], N, N - v[A === "y" ? "bottom" : "right"]);
      f && (w = R(_, w)), p && (S = R(y, S));
      const E = g.fn({
        ...i,
        [_]: w,
        [y]: S
      });
      return {
        ...E,
        data: {
          x: E.x - r,
          y: E.y - l,
          enabled: {
            [_]: f,
            [y]: p
          }
        }
      };
    }
  };
}, p2 = function(t) {
  return t === void 0 && (t = {}), {
    options: t,
    fn(i) {
      var r, l;
      const {
        x: s,
        y: u,
        placement: f,
        rects: p,
        middlewareData: g
      } = i, {
        offset: b = 0,
        mainAxis: C = !0,
        crossAxis: v = !0
      } = Gi(t, i), y = {
        x: s,
        y: u
      }, _ = li(f), w = ag(_);
      let S = y[w], R = y[_];
      const E = Gi(b, i), A = typeof E == "number" ? {
        mainAxis: E,
        crossAxis: 0
      } : {
        mainAxis: (r = E.mainAxis) != null ? r : 0,
        crossAxis: (l = E.crossAxis) != null ? l : 0
      };
      if (C) {
        const j = w === "y" ? "height" : "width", P = p.reference[w] - p.floating[j] + A.mainAxis, $ = p.reference[w] + p.reference[j] - A.mainAxis;
        S < P ? S = P : S > $ && (S = $);
      }
      if (v) {
        var N, D;
        const j = w === "y" ? "width" : "height", P = c_.has(zo(f)), $ = p.reference[_] - p.floating[j] + (P && ((N = g.offset) == null ? void 0 : N[_]) || 0) + (P ? 0 : A.crossAxis), G = p.reference[_] + p.reference[j] + (P ? 0 : ((D = g.offset) == null ? void 0 : D[_]) || 0) - (P ? A.crossAxis : 0);
        R < $ ? R = $ : R > G && (R = G);
      }
      return {
        [w]: S,
        [_]: R
      };
    }
  };
}, m2 = function(t) {
  return t === void 0 && (t = {}), {
    name: "size",
    options: t,
    async fn(i) {
      const {
        placement: r,
        rects: l,
        platform: s,
        elements: u
      } = i, {
        apply: f = () => {
        },
        ...p
      } = Gi(t, i), g = await s.detectOverflow(i, p), b = zo(r), C = Rl(r), v = li(r) === "y", {
        width: y,
        height: _
      } = l.floating;
      let w, S;
      b === "top" || b === "bottom" ? (w = b, S = C === (await (s.isRTL == null ? void 0 : s.isRTL(u.floating)) ? "start" : "end") ? "left" : "right") : (S = b, w = C === "end" ? "top" : "bottom");
      const R = _ - g.top - g.bottom, E = y - g.left - g.right, A = Po(_ - g[w], R), N = Po(y - g[S], E), D = i.middlewareData.shift, j = !D;
      let P = A, $ = N;
      D != null && D.enabled.x && ($ = E), D != null && D.enabled.y && (P = R), j && !C && (v ? $ = y - 2 * Li(g.left, g.right) : P = _ - 2 * Li(g.top, g.bottom)), await f({
        ...i,
        availableWidth: $,
        availableHeight: P
      });
      const G = await s.getDimensions(u.floating);
      return y !== G.width || _ !== G.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function su() {
  return typeof window < "u";
}
function El(t) {
  return u_(t) ? (t.nodeName || "").toLowerCase() : "#document";
}
function Wt(t) {
  var i;
  return (t == null || (i = t.ownerDocument) == null ? void 0 : i.defaultView) || window;
}
function Xi(t) {
  var i;
  return (i = (u_(t) ? t.ownerDocument : t.document) || window.document) == null ? void 0 : i.documentElement;
}
function u_(t) {
  return su() ? t instanceof Node || t instanceof Wt(t).Node : !1;
}
function si(t) {
  return su() ? t instanceof Element || t instanceof Wt(t).Element : !1;
}
function Io(t) {
  return su() ? t instanceof HTMLElement || t instanceof Wt(t).HTMLElement : !1;
}
function Q0(t) {
  return !su() || typeof ShadowRoot > "u" ? !1 : t instanceof ShadowRoot || t instanceof Wt(t).ShadowRoot;
}
function cu(t) {
  const {
    overflow: i,
    overflowX: r,
    overflowY: l,
    display: s
  } = ci(t);
  return /auto|scroll|overlay|hidden|clip/.test(i + l + r) && s !== "inline" && s !== "contents";
}
function g2(t) {
  return /^(table|td|th)$/.test(El(t));
}
function uu(t) {
  try {
    if (t.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return t.matches(":modal");
  } catch {
    return !1;
  }
}
const h2 = /transform|translate|scale|rotate|perspective|filter/, v2 = /paint|layout|strict|content/, cr = (t) => !!t && t !== "none";
let Cp;
function ug(t) {
  const i = si(t) ? ci(t) : t;
  return cr(i.transform) || cr(i.translate) || cr(i.scale) || cr(i.rotate) || cr(i.perspective) || !dg() && (cr(i.backdropFilter) || cr(i.filter)) || h2.test(i.willChange || "") || v2.test(i.contain || "");
}
function y2(t) {
  let i = gr(t);
  for (; Io(i) && !Da(i); ) {
    if (ug(i))
      return i;
    if (uu(i))
      return null;
    i = gr(i);
  }
  return null;
}
function dg() {
  return Cp == null && (Cp = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Cp;
}
function Da(t) {
  return /^(html|body|#document)$/.test(El(t));
}
function ci(t) {
  return Wt(t).getComputedStyle(t);
}
function du(t) {
  return si(t) ? {
    scrollLeft: t.scrollLeft,
    scrollTop: t.scrollTop
  } : {
    scrollLeft: t.scrollX,
    scrollTop: t.scrollY
  };
}
function gr(t) {
  if (El(t) === "html")
    return t;
  const i = (
    // Step into the shadow DOM of the parent of a slotted node.
    t.assignedSlot || // DOM Element detected.
    t.parentNode || // ShadowRoot detected.
    Q0(t) && t.host || // Fallback.
    Xi(t)
  );
  return Q0(i) ? i.host : i;
}
function d_(t) {
  const i = gr(t);
  return Da(i) ? (t.ownerDocument || t).body : Io(i) && cu(i) ? i : d_(i);
}
function Aa(t, i, r) {
  var l;
  i === void 0 && (i = []), r === void 0 && (r = !0);
  const s = d_(t), u = s === ((l = t.ownerDocument) == null ? void 0 : l.body), f = Wt(s);
  if (u) {
    const p = am(f);
    return i.concat(f, f.visualViewport || [], cu(s) ? s : [], p && r ? Aa(p) : []);
  } else
    return i.concat(s, Aa(s, [], r));
}
function am(t) {
  return t.parent && Object.getPrototypeOf(t.parent) ? t.frameElement : null;
}
function f_(t) {
  const i = ci(t);
  let r = parseFloat(i.width) || 0, l = parseFloat(i.height) || 0;
  const s = Io(t), u = s ? t.offsetWidth : r, f = s ? t.offsetHeight : l, p = Kc(r) !== u || Kc(l) !== f;
  return p && (r = u, l = f), {
    width: r,
    height: l,
    $: p
  };
}
function fg(t) {
  return si(t) ? t : t.contextElement;
}
function vl(t) {
  const i = fg(t);
  if (!Io(i))
    return Hi(1);
  const r = i.getBoundingClientRect(), {
    width: l,
    height: s,
    $: u
  } = f_(i);
  let f = (u ? Kc(r.width) : r.width) / l, p = (u ? Kc(r.height) : r.height) / s;
  return (!f || !Number.isFinite(f)) && (f = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: f,
    y: p
  };
}
const x2 = /* @__PURE__ */ Hi(0);
function p_(t) {
  const i = Wt(t);
  return !dg() || !i.visualViewport ? x2 : {
    x: i.visualViewport.offsetLeft,
    y: i.visualViewport.offsetTop
  };
}
function b2(t, i, r) {
  return i === void 0 && (i = !1), !!r && i && r === Wt(t);
}
function hr(t, i, r, l) {
  i === void 0 && (i = !1), r === void 0 && (r = !1);
  const s = t.getBoundingClientRect(), u = fg(t);
  let f = Hi(1);
  i && (l ? si(l) && (f = vl(l)) : f = vl(t));
  const p = b2(u, r, l) ? p_(u) : Hi(0);
  let g = (s.left + p.x) / f.x, b = (s.top + p.y) / f.y, C = s.width / f.x, v = s.height / f.y;
  if (u && l) {
    const y = Wt(u), _ = si(l) ? Wt(l) : l;
    let w = y, S = am(w);
    for (; S && _ !== w; ) {
      const R = vl(S), E = S.getBoundingClientRect(), A = ci(S), N = E.left + (S.clientLeft + parseFloat(A.paddingLeft)) * R.x, D = E.top + (S.clientTop + parseFloat(A.paddingTop)) * R.y;
      g *= R.x, b *= R.y, C *= R.x, v *= R.y, g += N, b += D, w = Wt(S), S = am(w);
    }
  }
  return Xc({
    width: C,
    height: v,
    x: g,
    y: b
  });
}
function fu(t, i) {
  const r = du(t).scrollLeft;
  return i ? i.left + r : hr(Xi(t)).left + r;
}
function m_(t, i) {
  const r = t.getBoundingClientRect(), l = r.left + i.scrollLeft - fu(t, r), s = r.top + i.scrollTop;
  return {
    x: l,
    y: s
  };
}
function S2(t) {
  let {
    elements: i,
    rect: r,
    offsetParent: l,
    strategy: s
  } = t;
  const u = s === "fixed", f = Xi(l), p = i ? uu(i.floating) : !1;
  if (l === f || p && u)
    return r;
  let g = {
    scrollLeft: 0,
    scrollTop: 0
  }, b = Hi(1);
  const C = Hi(0), v = Io(l);
  if ((v || !u) && ((El(l) !== "body" || cu(f)) && (g = du(l)), v)) {
    const _ = hr(l);
    b = vl(l), C.x = _.x + l.clientLeft, C.y = _.y + l.clientTop;
  }
  const y = f && !v && !u ? m_(f, g) : Hi(0);
  return {
    width: r.width * b.x,
    height: r.height * b.y,
    x: r.x * b.x - g.scrollLeft * b.x + C.x + y.x,
    y: r.y * b.y - g.scrollTop * b.y + C.y + y.y
  };
}
function C2(t) {
  return t.getClientRects ? Array.from(t.getClientRects()) : [];
}
function _2(t) {
  const i = du(t), r = t.ownerDocument.body, l = Li(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), s = Li(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let u = -i.scrollLeft + fu(t);
  const f = -i.scrollTop;
  return ci(r).direction === "rtl" && (u += Li(t.clientWidth, r.clientWidth) - l), {
    width: l,
    height: s,
    x: u,
    y: f
  };
}
const w2 = 25;
function R2(t, i, r) {
  r === void 0 && (r = "viewport");
  const l = r === "layoutViewport", s = Wt(t), u = Xi(t), f = s.visualViewport;
  let p = u.clientWidth, g = u.clientHeight, b = 0, C = 0;
  if (f) {
    const y = !dg() || i === "fixed";
    l ? y || (b = -f.offsetLeft, C = -f.offsetTop) : (p = f.width, g = f.height, y && (b = f.offsetLeft, C = f.offsetTop));
  }
  if (fu(u) <= 0) {
    const y = u.ownerDocument, _ = y.body, w = getComputedStyle(_), S = y.compatMode === "CSS1Compat" && parseFloat(w.marginLeft) + parseFloat(w.marginRight) || 0, R = Math.abs(u.clientWidth - _.clientWidth - S), E = getComputedStyle(u).scrollbarGutter === "stable both-edges" ? R / 2 : R;
    E <= w2 && (p -= E);
  }
  return {
    width: p,
    height: g,
    x: b,
    y: C
  };
}
function E2(t, i) {
  const r = hr(t, !0, i === "fixed"), l = r.top + t.clientTop, s = r.left + t.clientLeft, u = vl(t), f = t.clientWidth * u.x, p = t.clientHeight * u.y, g = s * u.x, b = l * u.y;
  return {
    width: f,
    height: p,
    x: g,
    y: b
  };
}
function W0(t, i, r) {
  let l;
  if (i === "viewport" || i === "layoutViewport")
    l = R2(t, r, i);
  else if (i === "document")
    l = _2(Xi(t));
  else if (si(i))
    l = E2(i, r);
  else {
    const s = p_(t);
    l = {
      x: i.x - s.x,
      y: i.y - s.y,
      width: i.width,
      height: i.height
    };
  }
  return Xc(l);
}
function T2(t, i) {
  const r = i.get(t);
  if (r)
    return r;
  let l = Aa(t, [], !1).filter((p) => si(p) && El(p) !== "body"), s = null;
  const u = ci(t).position === "fixed";
  let f = u ? gr(t) : t;
  for (; si(f) && !Da(f); ) {
    const p = ci(f), g = ug(f), b = s ? s.position : u ? "fixed" : "";
    !g && (b === "fixed" || b === "absolute" && p.position === "static") ? l = l.filter((v) => v !== f) : s = p, f = gr(f);
  }
  return i.set(t, l), l;
}
function M2(t) {
  let {
    element: i,
    boundary: r,
    rootBoundary: l,
    strategy: s
  } = t;
  const f = [...r === "clippingAncestors" ? uu(i) ? [] : T2(i, this._c) : [].concat(r), l], p = W0(i, f[0], s);
  let g = p.top, b = p.right, C = p.bottom, v = p.left;
  for (let y = 1; y < f.length; y++) {
    const _ = W0(i, f[y], s);
    g = Li(_.top, g), b = Po(_.right, b), C = Po(_.bottom, C), v = Li(_.left, v);
  }
  return {
    width: b - v,
    height: C - g,
    x: v,
    y: g
  };
}
function O2(t) {
  const {
    width: i,
    height: r
  } = f_(t);
  return {
    width: i,
    height: r
  };
}
function D2(t, i, r) {
  const l = Io(i), s = Xi(i), u = r === "fixed", f = hr(t, !0, u, i);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const g = Hi(0);
  if ((l || !u) && ((El(i) !== "body" || cu(s)) && (p = du(i)), l)) {
    const y = hr(i, !0, u, i);
    g.x = y.x + i.clientLeft, g.y = y.y + i.clientTop;
  }
  !l && s && (g.x = fu(s));
  const b = s && !l && !u ? m_(s, p) : Hi(0), C = f.left + p.scrollLeft - g.x - b.x, v = f.top + p.scrollTop - g.y - b.y;
  return {
    x: C,
    y: v,
    width: f.width,
    height: f.height
  };
}
function _p(t) {
  return ci(t).position === "static";
}
function J0(t, i) {
  if (!Io(t) || ci(t).position === "fixed")
    return null;
  if (i)
    return i(t);
  let r = t.offsetParent;
  return Xi(t) === r && (r = r.ownerDocument.body), r;
}
function g_(t, i) {
  const r = Wt(t);
  if (uu(t))
    return r;
  if (!Io(t)) {
    let s = gr(t);
    for (; s && !Da(s); ) {
      if (si(s) && !_p(s))
        return s;
      s = gr(s);
    }
    return r;
  }
  let l = J0(t, i);
  for (; l && g2(l) && _p(l); )
    l = J0(l, i);
  return l && Da(l) && _p(l) && !ug(l) ? r : l || y2(t) || r;
}
const A2 = async function(t) {
  const i = this.getOffsetParent || g_, r = this.getDimensions, l = await r(t.floating);
  return {
    reference: D2(t.reference, await i(t.floating), t.strategy),
    floating: {
      x: 0,
      y: 0,
      width: l.width,
      height: l.height
    }
  };
};
function N2(t) {
  return ci(t).direction === "rtl";
}
const j2 = {
  convertOffsetParentRelativeRectToViewportRelativeRect: S2,
  getDocumentElement: Xi,
  getClippingRect: M2,
  getOffsetParent: g_,
  getElementRects: A2,
  getClientRects: C2,
  getDimensions: O2,
  getScale: vl,
  isElement: si,
  isRTL: N2
};
function h_(t, i) {
  return t.x === i.x && t.y === i.y && t.width === i.width && t.height === i.height;
}
function P2(t, i, r) {
  let l = null, s;
  const u = Xi(t);
  function f() {
    var C;
    clearTimeout(s), (C = l) == null || C.disconnect(), l = null;
  }
  function p(C, v) {
    C === void 0 && (C = !1), v === void 0 && (v = 1), f();
    const y = t.getBoundingClientRect(), {
      left: _,
      top: w,
      width: S,
      height: R
    } = y;
    if (C || i(), !S || !R)
      return;
    const E = Mc(w), A = Mc(u.clientWidth - (_ + S)), N = Mc(u.clientHeight - (w + R)), D = Mc(_), P = {
      rootMargin: -E + "px " + -A + "px " + -N + "px " + -D + "px",
      threshold: Li(0, Po(1, v)) || 1
    };
    let $ = !0;
    function G(W) {
      const Q = W[0].intersectionRatio;
      if (!h_(y, t.getBoundingClientRect()))
        return p();
      if (Q !== v) {
        if (!$)
          return p();
        Q ? p(!1, Q) : s = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      $ = !1;
    }
    try {
      l = new IntersectionObserver(G, {
        ...P,
        // Handle <iframe>s
        root: u.ownerDocument
      });
    } catch {
      l = new IntersectionObserver(G, P);
    }
    l.observe(t);
  }
  const g = Wt(t), b = () => p(r);
  return g.addEventListener("resize", b), p(!0), () => {
    g.removeEventListener("resize", b), f();
  };
}
function z2(t, i, r, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: u = !0,
    elementResize: f = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: g = !1
  } = l, b = fg(t), C = s || u ? [...b ? Aa(b) : [], ...i ? Aa(i) : []] : [];
  C.forEach((E) => {
    s && E.addEventListener("scroll", r), u && E.addEventListener("resize", r);
  });
  const v = b && p ? P2(b, r, u) : null;
  let y = -1, _ = null;
  f && (_ = new ResizeObserver((E) => {
    let [A] = E;
    A && A.target === b && _ && i && (_.unobserve(i), cancelAnimationFrame(y), y = requestAnimationFrame(() => {
      var N;
      (N = _) == null || N.observe(i);
    })), r();
  }), b && !g && _.observe(b), i && _.observe(i));
  let w, S = g ? hr(t) : null;
  g && R();
  function R() {
    const E = hr(t);
    S && !h_(S, E) && r(), S = E, w = requestAnimationFrame(R);
  }
  return r(), () => {
    var E;
    C.forEach((A) => {
      s && A.removeEventListener("scroll", r), u && A.removeEventListener("resize", r);
    }), v == null || v(), (E = _) == null || E.disconnect(), _ = null, g && cancelAnimationFrame(w);
  };
}
const $2 = d2, I2 = f2, U2 = s2, k2 = m2, L2 = c2, eb = a2, H2 = p2, V2 = (t, i, r) => {
  const l = /* @__PURE__ */ new Map(), s = r ?? {}, u = {
    ...j2,
    ...s.platform,
    _c: l
  };
  return l2(t, i, {
    ...s,
    platform: u
  });
};
var B2 = typeof document < "u", G2 = function() {
}, kc = B2 ? m.useLayoutEffect : G2;
function Zc(t, i) {
  if (t === i)
    return !0;
  if (typeof t != typeof i)
    return !1;
  if (typeof t == "function" && t.toString() === i.toString())
    return !0;
  let r, l, s;
  if (t && i && typeof t == "object") {
    if (Array.isArray(t)) {
      if (r = t.length, r !== i.length) return !1;
      for (l = r; l-- !== 0; )
        if (!Zc(t[l], i[l]))
          return !1;
      return !0;
    }
    if (s = Object.keys(t), r = s.length, r !== Object.keys(i).length)
      return !1;
    for (l = r; l-- !== 0; )
      if (!{}.hasOwnProperty.call(i, s[l]))
        return !1;
    for (l = r; l-- !== 0; ) {
      const u = s[l];
      if (!(u === "_owner" && t.$$typeof) && !Zc(t[u], i[u]))
        return !1;
    }
    return !0;
  }
  return t !== t && i !== i;
}
function v_(t) {
  return typeof window > "u" ? 1 : (t.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function tb(t, i) {
  const r = v_(t);
  return Math.round(i * r) / r;
}
function wp(t) {
  const i = m.useRef(t);
  return kc(() => {
    i.current = t;
  }), i;
}
function F2(t) {
  t === void 0 && (t = {});
  const {
    placement: i = "bottom",
    strategy: r = "absolute",
    middleware: l = [],
    platform: s,
    elements: {
      reference: u,
      floating: f
    } = {},
    transform: p = !0,
    whileElementsMounted: g,
    open: b
  } = t, [C, v] = m.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: i,
    middlewareData: {},
    isPositioned: !1
  }), [y, _] = m.useState(l);
  Zc(y, l) || _(l);
  const [w, S] = m.useState(null), [R, E] = m.useState(null), A = m.useCallback((J) => {
    J !== P.current && (P.current = J, S(J));
  }, []), N = m.useCallback((J) => {
    J !== $.current && ($.current = J, E(J));
  }, []), D = u || w, j = f || R, P = m.useRef(null), $ = m.useRef(null), G = m.useRef(C), W = g != null, Q = wp(g), re = wp(s), ce = wp(b), ge = m.useCallback(() => {
    if (!P.current || !$.current)
      return;
    const J = {
      placement: i,
      strategy: r,
      middleware: y
    };
    re.current && (J.platform = re.current), V2(P.current, $.current, J).then((fe) => {
      const ae = {
        ...fe,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ce.current !== !1
      };
      ye.current && !Zc(G.current, ae) && (G.current = ae, Lt.flushSync(() => {
        v(ae);
      }));
    });
  }, [y, i, r, re, ce]);
  kc(() => {
    b === !1 && G.current.isPositioned && (G.current.isPositioned = !1, v((J) => ({
      ...J,
      isPositioned: !1
    })));
  }, [b]);
  const ye = m.useRef(!1);
  kc(() => (ye.current = !0, () => {
    ye.current = !1;
  }), []), kc(() => {
    if (D && (P.current = D), j && ($.current = j), D && j) {
      if (Q.current)
        return Q.current(D, j, ge);
      ge();
    }
  }, [D, j, ge, Q, W]);
  const he = m.useMemo(() => ({
    reference: P,
    floating: $,
    setReference: A,
    setFloating: N
  }), [A, N]), K = m.useMemo(() => ({
    reference: D,
    floating: j
  }), [D, j]), oe = m.useMemo(() => {
    const J = {
      position: r,
      left: 0,
      top: 0
    };
    if (!K.floating)
      return J;
    const fe = tb(K.floating, C.x), ae = tb(K.floating, C.y);
    return p ? {
      ...J,
      transform: "translate(" + fe + "px, " + ae + "px)",
      ...v_(K.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: fe,
      top: ae
    };
  }, [r, p, K.floating, C.x, C.y]);
  return m.useMemo(() => ({
    ...C,
    update: ge,
    refs: he,
    elements: K,
    floatingStyles: oe
  }), [C, ge, he, K, oe]);
}
const q2 = (t) => {
  function i(r) {
    return {}.hasOwnProperty.call(r, "current");
  }
  return {
    name: "arrow",
    options: t,
    fn(r) {
      const {
        element: l,
        padding: s
      } = typeof t == "function" ? t(r) : t;
      return l && i(l) ? l.current != null ? eb({
        element: l.current,
        padding: s
      }).fn(r) : {} : l ? eb({
        element: l,
        padding: s
      }).fn(r) : {};
    }
  };
}, K2 = (t, i) => {
  const r = $2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
}, Y2 = (t, i) => {
  const r = I2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
}, X2 = (t, i) => ({
  fn: H2(t).fn,
  options: [t, i]
}), Z2 = (t, i) => {
  const r = U2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
}, Q2 = (t, i) => {
  const r = k2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
}, W2 = (t, i) => {
  const r = L2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
}, J2 = (t, i) => {
  const r = q2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
};
var eN = Object.defineProperty, pg = (t, i) => eN(t, "name", { value: i, configurable: !0 });
function sm(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
pg(sm, "setRef");
function y_(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = sm(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : sm(t[s], null);
        }
      };
  };
}
pg(y_, "composeRefs");
function pu(...t) {
  return m.useCallback(y_(...t), t);
}
pg(pu, "useComposedRefs");
var tN = Object.defineProperty, Dn = (t, i) => tN(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function nN(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ Dn((u) => {
    const { children: f, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: f });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, f = {}) {
    const { optional: p = !1 } = f, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return Dn(s, "useContext"), [l, s];
}
Dn(nN, "createContext");
// @__NO_SIDE_EFFECTS__
function x_(t, i = []) {
  let r = [];
  function l(u, f) {
    const p = m.createContext(f);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, f];
    const b = /* @__PURE__ */ Dn((v) => {
      var E;
      const { scope: y, children: _, ...w } = v, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: R, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var E;
      const { optional: w = !1 } = _, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useContext(S);
      if (R) return R;
      if (f !== void 0) return f;
      if (!w)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return Dn(C, "useContext"), [b, C];
  }
  Dn(l, "createContext");
  const s = /* @__PURE__ */ Dn(() => {
    const u = r.map((f) => m.createContext(f));
    return /* @__PURE__ */ Dn(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, b_(s, ...i)];
}
Dn(x_, "createContextScope");
function b_(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ Dn(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Dn(function(u) {
      const f = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: f }), [f]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
Dn(b_, "composeContextScopes");
var iN = Object.defineProperty, vi = (t, i) => iN(t, "name", { value: i, configurable: !0 }), nb = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function S_(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, f = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (R_(y)) {
        p = !0;
        const w = y;
        let S = "child" in w.props ? w.props.child : w.props.children;
        for (; zn(S) && typeof nb == "function"; )
          S = nb(S._payload);
        f = rN(w, S), g.push((_ = f == null ? void 0 : f.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), f ? f = m.cloneElement(f, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (f = s)
    );
    const b = f ? w_(f) : void 0, C = pu(l, b);
    if (!f) {
      if (s || s === 0)
        throw new Error(
          p ? aN(t) : lN(t)
        );
      return s;
    }
    const v = __(u, f.props ?? {});
    return f.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(f, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
vi(S_, "createSlot");
var C_ = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function oN(t) {
  const i = /* @__PURE__ */ vi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = C_, i;
}
vi(oN, "createSlottable");
var rN = /* @__PURE__ */ vi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function __(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = E_(u, s));
  }
  return { ...t, ...r };
}
vi(__, "mergeProps");
function w_(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
vi(w_, "getElementRef");
function R_(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === C_;
}
vi(R_, "isSlottable");
function E_(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
vi(E_, "concatAriaDescribedby");
var lN = /* @__PURE__ */ vi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), aN = /* @__PURE__ */ vi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), sN = Object.defineProperty, cN = (t, i) => sN(t, "name", { value: i, configurable: !0 }), uN = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], T_ = uN.reduce((t, i) => {
  const r = /* @__PURE__ */ S_(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: f, ...p } = s, g = f ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function dN(t, i) {
  t && Lt.flushSync(() => t.dispatchEvent(i));
}
cN(dN, "dispatchDiscreteCustomEvent");
var fN = Object.defineProperty, pN = (t, i) => fN(t, "name", { value: i, configurable: !0 });
function M_(t) {
  const [i, r] = m.useState(void 0);
  return st(() => {
    if (t) {
      r({ width: t.offsetWidth, height: t.offsetHeight });
      let l = 0;
      const s = new ResizeObserver((u) => {
        if (!Array.isArray(u) || !u.length)
          return;
        const f = u[0];
        window.cancelAnimationFrame(l), l = window.requestAnimationFrame(() => {
          let p, g;
          if ("borderBoxSize" in f) {
            const b = f.borderBoxSize, C = Array.isArray(b) ? b[0] : b;
            p = C.inlineSize, g = C.blockSize;
          } else
            p = t.offsetWidth, g = t.offsetHeight;
          r({ width: p, height: g });
        });
      });
      return s.observe(t, { box: "border-box" }), () => {
        window.cancelAnimationFrame(l), s.unobserve(t);
      };
    } else
      r(void 0);
  }, [t]), i;
}
pN(M_, "useSize");
var mN = Object.defineProperty, Do = (t, i) => mN(t, "name", { value: i, configurable: !0 }), ib = {
  Partial: "partial"
}, ob = {
  Optimized: "optimized",
  Always: "always"
}, O_ = "Popper", [D_, mu] = /* @__PURE__ */ x_(O_), [gN, A_] = D_(O_), N_ = /* @__PURE__ */ Do((t) => {
  const { __scopePopper: i, children: r } = t, [l, s] = m.useState(null), [u, f] = m.useState(void 0);
  return /* @__PURE__ */ h.jsx(
    gN,
    {
      scope: i,
      anchor: l,
      onAnchorChange: s,
      placementState: u,
      setPlacementState: f,
      children: r
    }
  );
}, "Popper"), hN = "PopperAnchor", j_ = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Do(function(i, r) {
    const { __scopePopper: l, virtualRef: s, ...u } = i, f = A_(hN, l), p = m.useRef(null), g = f.onAnchorChange, b = m.useCallback(
      (S) => {
        p.current = S, S && g(S);
      },
      [g]
    ), C = pu(r, b), v = m.useRef(null);
    m.useEffect(() => {
      if (!s)
        return;
      const S = v.current;
      v.current = s.current, S !== v.current && g(v.current);
    });
    const y = f.placementState && gu(f.placementState), _ = y == null ? void 0 : y[0], w = y == null ? void 0 : y[1];
    return s ? null : /* @__PURE__ */ h.jsx(
      T_.div,
      {
        "data-radix-popper-side": _,
        "data-radix-popper-align": w,
        ...u,
        ref: C
      }
    );
  }, "PopperAnchor")
), P_ = "PopperContent", [vN, M3] = D_(P_), z_ = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Do(function(i, r) {
    var Se, le, se, pe, L, Z, ee;
    const {
      __scopePopper: l,
      side: s = "bottom",
      sideOffset: u = 0,
      align: f = "center",
      alignOffset: p = 0,
      arrowPadding: g = 0,
      avoidCollisions: b = !0,
      collisionBoundary: C = [],
      collisionPadding: v = 0,
      sticky: y = ib.Partial,
      hideWhenDetached: _ = !1,
      updatePositionStrategy: w = ob.Optimized,
      onPlaced: S,
      ...R
    } = i, E = A_(P_, l), [A, N] = m.useState(null), D = pu(r, N), [j, P] = m.useState(null), $ = M_(j), G = ($ == null ? void 0 : $.width) ?? 0, W = ($ == null ? void 0 : $.height) ?? 0, Q = s + (f !== "center" ? "-" + f : ""), re = typeof v == "number" ? v : { top: 0, right: 0, bottom: 0, left: 0, ...v }, ce = Array.isArray(C) ? C : [C], ge = ce.length > 0, ye = {
      padding: re,
      boundary: ce.filter($_),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: ge
    }, { refs: he, floatingStyles: K, placement: oe, isPositioned: J, middlewareData: fe } = F2({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: Q,
      whileElementsMounted: /* @__PURE__ */ Do((...me) => z2(...me, {
        animationFrame: w === ob.Always
      }), "whileElementsMounted"),
      elements: {
        reference: E.anchor
      },
      middleware: [
        K2({ mainAxis: u + W, alignmentAxis: p }),
        b && Y2({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...y === ib.Partial ? { limiter: X2() } : {},
          ...ye
        }),
        b && Z2({ ...ye }),
        Q2({
          ...ye,
          apply: /* @__PURE__ */ Do(({ elements: me, rects: we, availableWidth: Ee, availableHeight: dt }) => {
            const { width: It, height: Ht } = we.reference, ze = me.floating.style;
            ze.setProperty("--radix-popper-available-width", `${Ee}px`), ze.setProperty("--radix-popper-available-height", `${dt}px`), ze.setProperty("--radix-popper-anchor-width", `${It}px`), ze.setProperty("--radix-popper-anchor-height", `${Ht}px`);
          }, "apply")
        }),
        j && J2({ element: j, padding: g }),
        yN({ arrowWidth: G, arrowHeight: W }),
        _ && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        W2(
          ge ? { strategy: "referenceHidden", ...ye } : {
            strategy: "referenceHidden",
            padding: ye.padding,
            altBoundary: ye.altBoundary
          }
        )
      ]
    }), ae = E.setPlacementState;
    st(() => (ae(oe), () => {
      ae(void 0);
    }), [oe, ae]);
    const [ne, ue] = gu(oe), Ce = Pn(S);
    st(() => {
      J && (Ce == null || Ce());
    }, [J, Ce]);
    const O = (Se = fe.arrow) == null ? void 0 : Se.x, q = (le = fe.arrow) == null ? void 0 : le.y, F = ((se = fe.arrow) == null ? void 0 : se.centerOffset) !== 0, [ie, be] = m.useState();
    return st(() => {
      A && be(window.getComputedStyle(A).zIndex);
    }, [A]), /* @__PURE__ */ h.jsx(
      "div",
      {
        ref: he.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...K,
          transform: J ? K.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: ie,
          "--radix-popper-transform-origin": [
            (pe = fe.transformOrigin) == null ? void 0 : pe.x,
            (L = fe.transformOrigin) == null ? void 0 : L.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Z = fe.hide) == null ? void 0 : Z.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: i.dir,
        children: /* @__PURE__ */ h.jsx(
          vN,
          {
            scope: l,
            placedSide: ne,
            placedAlign: ue,
            onArrowChange: P,
            arrowX: O,
            arrowY: q,
            shouldHideArrow: F,
            children: /* @__PURE__ */ h.jsx(
              T_.div,
              {
                "data-side": ne,
                "data-align": ue,
                ...R,
                ref: D,
                style: {
                  ...R.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: J ? (ee = R.style) == null ? void 0 : ee.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function $_(t) {
  return t !== null;
}
Do($_, "isNotNull");
var yN = /* @__PURE__ */ Do((t) => ({
  name: "transformOrigin",
  options: t,
  fn(i) {
    var R, E, A;
    const { placement: r, rects: l, middlewareData: s } = i, f = ((R = s.arrow) == null ? void 0 : R.centerOffset) !== 0, p = f ? 0 : t.arrowWidth, g = f ? 0 : t.arrowHeight, [b, C] = gu(r), v = { start: "0%", center: "50%", end: "100%" }[C], y = (((E = s.arrow) == null ? void 0 : E.x) ?? 0) + p / 2, _ = (((A = s.arrow) == null ? void 0 : A.y) ?? 0) + g / 2;
    let w = "", S = "";
    return b === "bottom" ? (w = f ? v : `${y}px`, S = `${-g}px`) : b === "top" ? (w = f ? v : `${y}px`, S = `${l.floating.height + g}px`) : b === "right" ? (w = `${-g}px`, S = f ? v : `${_}px`) : b === "left" && (w = `${l.floating.width + g}px`, S = f ? v : `${_}px`), { data: { x: w, y: S } };
  }
}), "transformOrigin");
function gu(t) {
  const [i, r = "center"] = t.split("-");
  return [i, r];
}
Do(gu, "getSideAndAlignFromPlacement");
var xN = Object.defineProperty, yi = (t, i) => xN(t, "name", { value: i, configurable: !0 }), rb = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function mg(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, f = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (L_(y)) {
        p = !0;
        const w = y;
        let S = "child" in w.props ? w.props.child : w.props.children;
        for (; zn(S) && typeof rb == "function"; )
          S = rb(S._payload);
        f = SN(w, S), g.push((_ = f == null ? void 0 : f.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), f ? f = m.cloneElement(f, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (f = s)
    );
    const b = f ? k_(f) : void 0, C = wl(l, b);
    if (!f) {
      if (s || s === 0)
        throw new Error(
          p ? _N(t) : CN(t)
        );
      return s;
    }
    const v = U_(u, f.props ?? {});
    return f.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(f, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
yi(mg, "createSlot");
var I_ = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function bN(t) {
  const i = /* @__PURE__ */ yi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = I_, i;
}
yi(bN, "createSlottable");
var SN = /* @__PURE__ */ yi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function U_(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = H_(u, s));
  }
  return { ...t, ...r };
}
yi(U_, "mergeProps");
function k_(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
yi(k_, "getElementRef");
function L_(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === I_;
}
yi(L_, "isSlottable");
function H_(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
yi(H_, "concatAriaDescribedby");
var CN = /* @__PURE__ */ yi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), _N = /* @__PURE__ */ yi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), wN = Object.defineProperty, RN = (t, i) => wN(t, "name", { value: i, configurable: !0 }), EN = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], TN = EN.reduce((t, i) => {
  const r = /* @__PURE__ */ mg(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: f, ...p } = s, g = f ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function V_(t, i) {
  t && Lt.flushSync(() => t.dispatchEvent(i));
}
RN(V_, "dispatchDiscreteCustomEvent");
var MN = Object.defineProperty, gg = (t, i) => MN(t, "name", { value: i, configurable: !0 });
function cm(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
gg(cm, "setRef");
function B_(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = cm(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : cm(t[s], null);
        }
      };
  };
}
gg(B_, "composeRefs");
function hg(...t) {
  return m.useCallback(B_(...t), t);
}
gg(hg, "useComposedRefs");
var ON = Object.defineProperty, An = (t, i) => ON(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function DN(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ An((u) => {
    const { children: f, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: f });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, f = {}) {
    const { optional: p = !1 } = f, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return An(s, "useContext"), [l, s];
}
An(DN, "createContext");
// @__NO_SIDE_EFFECTS__
function G_(t, i = []) {
  let r = [];
  function l(u, f) {
    const p = m.createContext(f);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, f];
    const b = /* @__PURE__ */ An((v) => {
      var E;
      const { scope: y, children: _, ...w } = v, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: R, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var E;
      const { optional: w = !1 } = _, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useContext(S);
      if (R) return R;
      if (f !== void 0) return f;
      if (!w)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return An(C, "useContext"), [b, C];
  }
  An(l, "createContext");
  const s = /* @__PURE__ */ An(() => {
    const u = r.map((f) => m.createContext(f));
    return /* @__PURE__ */ An(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, F_(s, ...i)];
}
An(G_, "createContextScope");
function F_(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ An(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ An(function(u) {
      const f = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: f }), [f]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
An(F_, "composeContextScopes");
var AN = Object.defineProperty, xi = (t, i) => AN(t, "name", { value: i, configurable: !0 }), lb = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function q_(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, f = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (Z_(y)) {
        p = !0;
        const w = y;
        let S = "child" in w.props ? w.props.child : w.props.children;
        for (; zn(S) && typeof lb == "function"; )
          S = lb(S._payload);
        f = jN(w, S), g.push((_ = f == null ? void 0 : f.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), f ? f = m.cloneElement(f, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (f = s)
    );
    const b = f ? X_(f) : void 0, C = hg(l, b);
    if (!f) {
      if (s || s === 0)
        throw new Error(
          p ? zN(t) : PN(t)
        );
      return s;
    }
    const v = Y_(u, f.props ?? {});
    return f.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(f, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
xi(q_, "createSlot");
var K_ = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function NN(t) {
  const i = /* @__PURE__ */ xi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = K_, i;
}
xi(NN, "createSlottable");
var jN = /* @__PURE__ */ xi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Y_(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = Q_(u, s));
  }
  return { ...t, ...r };
}
xi(Y_, "mergeProps");
function X_(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
xi(X_, "getElementRef");
function Z_(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === K_;
}
xi(Z_, "isSlottable");
function Q_(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
xi(Q_, "concatAriaDescribedby");
var PN = /* @__PURE__ */ xi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), zN = /* @__PURE__ */ xi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), $N = Object.defineProperty, IN = (t, i) => $N(t, "name", { value: i, configurable: !0 }), UN = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], W_ = UN.reduce((t, i) => {
  const r = /* @__PURE__ */ q_(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: f, ...p } = s, g = f ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function kN(t, i) {
  t && Lt.flushSync(() => t.dispatchEvent(i));
}
IN(kN, "dispatchDiscreteCustomEvent");
var LN = Object.defineProperty, vg = (t, i) => LN(t, "name", { value: i, configurable: !0 }), Rp = !1;
function J_() {
  const [t, i] = m.useState(Rp);
  return m.useEffect(() => {
    Rp || (Rp = !0, i(!0));
  }, []), t;
}
vg(J_, "useIsHydrated");
var ew = Et[" useSyncExternalStore ".trim().toString()];
function tw() {
  return () => {
  };
}
vg(tw, "subscribe");
function nw() {
  return ew(
    tw,
    () => !0,
    () => !1
  );
}
vg(nw, "useIsHydratedModern");
var HN = typeof ew == "function" ? nw : J_, VN = Object.defineProperty, yr = (t, i) => VN(t, "name", { value: i, configurable: !0 }), Ep = "rovingFocusGroup.onEntryFocus", BN = { bubbles: !1, cancelable: !0 }, hu = "RovingFocusGroup", [um, iw, GN] = /* @__PURE__ */ lu(hu), [FN, ow] = /* @__PURE__ */ G_(
  hu,
  [GN]
), ab = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, qN = {
  RTL: "rtl"
}, [KN, YN] = FN(hu), XN = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yr(function(i, r) {
    return /* @__PURE__ */ h.jsx(um.Provider, { scope: i.__scopeRovingFocusGroup, children: /* @__PURE__ */ h.jsx(um.Slot, { scope: i.__scopeRovingFocusGroup, children: /* @__PURE__ */ h.jsx(ZN, { ...i, ref: r }) }) });
  }, "RovingFocusGroup")
), ZN = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ yr(function(i, r) {
  const {
    __scopeRovingFocusGroup: l,
    orientation: s,
    loop: u = !1,
    dir: f,
    currentTabStopId: p,
    defaultCurrentTabStopId: g,
    onCurrentTabStopIdChange: b,
    onEntryFocus: C,
    preventScrollOnEntryFocus: v = !1,
    ...y
  } = i, _ = m.useRef(null), w = hg(r, _), S = au(f), [R, E] = xl({
    prop: p,
    defaultProp: g ?? null,
    onChange: b,
    caller: hu
  }), [A, N] = m.useState(!1), D = Pn(C), j = iw(l), P = m.useRef(!1), [$, G] = m.useState(0);
  return m.useEffect(() => {
    const W = _.current;
    if (W)
      return W.addEventListener(Ep, D), () => W.removeEventListener(Ep, D);
  }, [D]), /* @__PURE__ */ h.jsx(
    KN,
    {
      scope: l,
      orientation: s,
      dir: S,
      loop: u,
      currentTabStopId: R,
      onItemFocus: m.useCallback(
        (W) => E(W),
        [E]
      ),
      onItemShiftTab: m.useCallback(() => N(!0), []),
      onFocusableItemAdd: m.useCallback(
        () => G((W) => W + 1),
        []
      ),
      onFocusableItemRemove: m.useCallback(
        () => G((W) => W - 1),
        []
      ),
      children: /* @__PURE__ */ h.jsx(
        W_.div,
        {
          tabIndex: A || $ === 0 ? -1 : 0,
          "data-orientation": s,
          ...y,
          ref: w,
          style: { outline: "none", ...i.style },
          onMouseDown: De(i.onMouseDown, () => {
            P.current = !0;
          }),
          onFocus: De(i.onFocus, (W) => {
            const Q = !P.current;
            if (W.target === W.currentTarget && Q && !A) {
              const re = new CustomEvent(Ep, BN);
              if (W.currentTarget.dispatchEvent(re), !re.defaultPrevented) {
                const ce = j().filter((oe) => oe.focusable), ge = ce.find((oe) => oe.active), ye = ce.find((oe) => oe.id === R), K = [ge, ye, ...ce].filter(
                  Boolean
                ).map((oe) => oe.ref.current);
                yg(K, v);
              }
            }
            P.current = !1;
          }),
          onBlur: De(i.onBlur, () => N(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), QN = "RovingFocusGroupItem", WN = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yr(function(i, r) {
    const {
      __scopeRovingFocusGroup: l,
      focusable: s = !0,
      active: u = !1,
      tabStopId: f,
      children: p,
      ...g
    } = i, b = Vi(), C = f || b, v = YN(QN, l), y = v.currentTabStopId === C, _ = iw(l), { onFocusableItemAdd: w, onFocusableItemRemove: S, currentTabStopId: R } = v, E = HN();
    return st(() => {
      if (!(!E || !s))
        return w(), () => S();
    }, [E, s, w, S]), m.useEffect(() => {
      if (!(E || !s))
        return w(), () => S();
    }, [E, s, w, S]), /* @__PURE__ */ h.jsx(
      um.ItemSlot,
      {
        scope: l,
        id: C,
        focusable: s,
        active: u,
        children: /* @__PURE__ */ h.jsx(
          W_.span,
          {
            tabIndex: y ? 0 : -1,
            "data-orientation": v.orientation,
            ...g,
            ref: r,
            onMouseDown: De(i.onMouseDown, (A) => {
              s ? v.onItemFocus(C) : A.preventDefault();
            }),
            onFocus: De(i.onFocus, () => v.onItemFocus(C)),
            onKeyDown: De(i.onKeyDown, (A) => {
              if (A.key === "Tab" && A.shiftKey) {
                v.onItemShiftTab();
                return;
              }
              if (A.target !== A.currentTarget) return;
              const N = lw(A, v.orientation, v.dir);
              if (N !== void 0) {
                if (A.metaKey || A.ctrlKey || A.altKey || A.shiftKey) return;
                A.preventDefault();
                let j = _().filter((P) => P.focusable).map((P) => P.ref.current);
                if (N === "last") j.reverse();
                else if (N === "prev" || N === "next") {
                  N === "prev" && j.reverse();
                  const P = j.indexOf(A.currentTarget);
                  j = v.loop ? aw(j, P + 1) : j.slice(P + 1);
                }
                setTimeout(() => yg(j));
              }
            }),
            children: typeof p == "function" ? p({ isCurrentTabStop: y, hasTabStop: R != null }) : p
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), JN = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function rw(t, i) {
  return i !== qN.RTL ? t : t === "ArrowLeft" ? "ArrowRight" : t === "ArrowRight" ? "ArrowLeft" : t;
}
yr(rw, "getDirectionAwareKey");
function lw(t, i, r) {
  const l = rw(t.key, r);
  if (!(i === ab.Vertical && ["ArrowLeft", "ArrowRight"].includes(l)) && !(i === ab.Horizontal && ["ArrowUp", "ArrowDown"].includes(l)))
    return JN[l];
}
yr(lw, "getFocusIntent");
function yg(t, i = !1) {
  const r = document.activeElement;
  for (const l of t)
    if (l === r || (l.focus({ preventScroll: i }), document.activeElement !== r)) return;
}
yr(yg, "focusFirst");
function aw(t, i) {
  return t.map((r, l) => t[(i + l) % t.length]);
}
yr(aw, "wrapArray");
var ej = Object.defineProperty, Je = (t, i) => ej(t, "name", { value: i, configurable: !0 }), tj = ["Enter", " "], nj = ["ArrowDown", "PageUp", "Home"], sw = ["ArrowUp", "PageDown", "End"], ij = [...nj, ...sw], vu = "Menu", [dm, oj, rj] = /* @__PURE__ */ lu(vu), [xr, cw] = /* @__PURE__ */ r_(vu, [
  rj,
  mu,
  ow
]), xg = mu(), uw = ow(), [lj, ka] = xr(vu), [aj, bg] = xr(vu), sj = /* @__PURE__ */ Je((t) => {
  const { __scopeMenu: i, open: r = !1, children: l, dir: s, onOpenChange: u, modal: f = !0 } = t, p = xg(i), [g, b] = m.useState(null), C = m.useRef(!1), v = Pn(u), y = au(s);
  return m.useEffect(() => {
    const _ = /* @__PURE__ */ Je(() => {
      C.current = !0, document.addEventListener("pointerdown", w, { capture: !0, once: !0 }), document.addEventListener("pointermove", w, { capture: !0, once: !0 });
    }, "handleKeyDown"), w = /* @__PURE__ */ Je(() => C.current = !1, "handlePointer");
    return document.addEventListener("keydown", _, { capture: !0 }), () => {
      document.removeEventListener("keydown", _, { capture: !0 }), document.removeEventListener("pointerdown", w, { capture: !0 }), document.removeEventListener("pointermove", w, { capture: !0 });
    };
  }, []), m.useEffect(() => {
    if (!r)
      return;
    const _ = /* @__PURE__ */ Je(() => v(!1), "handleBlur");
    return window.addEventListener("blur", _), () => window.removeEventListener("blur", _);
  }, [r, v]), /* @__PURE__ */ h.jsx(N_, { ...p, children: /* @__PURE__ */ h.jsx(
    lj,
    {
      scope: i,
      open: r,
      onOpenChange: v,
      content: g,
      onContentChange: b,
      children: /* @__PURE__ */ h.jsx(
        aj,
        {
          scope: i,
          onClose: m.useCallback(() => v(!1), [v]),
          isUsingKeyboardRef: C,
          dir: y,
          modal: f,
          children: l
        }
      )
    }
  ) });
}, "Menu"), cj = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Je(function(i, r) {
    const { __scopeMenu: l, ...s } = i, u = xg(l);
    return /* @__PURE__ */ h.jsx(j_, { ...u, ...s, ref: r });
  }, "MenuAnchor")
), dw = "MenuPortal", [uj, dj] = xr(dw, {
  forceMount: void 0
}), fj = /* @__PURE__ */ Je((t) => {
  const { __scopeMenu: i, forceMount: r, children: l, container: s } = t, u = ka(dw, i);
  return /* @__PURE__ */ h.jsx(uj, { scope: i, forceMount: r, children: /* @__PURE__ */ h.jsx(_l, { present: r || u.open, children: /* @__PURE__ */ h.jsx(Ym, { asChild: !0, container: s, children: l }) }) });
}, "MenuPortal"), Ao = "MenuContent", [pj, fw] = xr(Ao), mj = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Je(function(i, r) {
    const l = dj(Ao, i.__scopeMenu), { forceMount: s = l.forceMount, ...u } = i, f = ka(Ao, i.__scopeMenu), p = bg(Ao, i.__scopeMenu);
    return /* @__PURE__ */ h.jsx(dm.Provider, { scope: i.__scopeMenu, children: /* @__PURE__ */ h.jsx(_l, { present: s || f.open, children: /* @__PURE__ */ h.jsx(dm.Slot, { scope: i.__scopeMenu, children: p.modal ? /* @__PURE__ */ h.jsx(gj, { ...u, ref: r }) : /* @__PURE__ */ h.jsx(hj, { ...u, ref: r }) }) }) });
  }, "MenuContent")
), gj = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(i, r) {
    const l = ka(Ao, i.__scopeMenu), s = m.useRef(null), u = wl(r, s);
    return m.useEffect(() => {
      const f = s.current;
      if (f) {
        const p = f.ownerDocument;
        return Ua(/* @__PURE__ */ new Set([f]), p.body);
      }
    }, []), /* @__PURE__ */ h.jsx(
      pw,
      {
        ...i,
        ref: u,
        trapFocus: l.open,
        disableOutsidePointerEvents: l.open,
        disableOutsideScroll: !0,
        onFocusOutside: De(
          i.onFocusOutside,
          (f) => f.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => l.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), hj = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Je(function(i, r) {
  const l = ka(Ao, i.__scopeMenu);
  return /* @__PURE__ */ h.jsx(
    pw,
    {
      ...i,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => l.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), vj = /* @__PURE__ */ mg("MenuContent.ScrollLock"), pw = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(i, r) {
    const {
      __scopeMenu: l,
      loop: s = !1,
      trapFocus: u,
      onOpenAutoFocus: f,
      onCloseAutoFocus: p,
      disableOutsidePointerEvents: g,
      onEntryFocus: b,
      onEscapeKeyDown: C,
      onPointerDownOutside: v,
      onFocusOutside: y,
      onInteractOutside: _,
      onDismiss: w,
      disableOutsideScroll: S,
      ...R
    } = i, E = ka(Ao, l), A = bg(Ao, l), N = xg(l), D = uw(l), j = oj(l), [P, $] = m.useState(null), G = m.useRef(null), [W, Q] = m.useState(null);
    rC(W);
    const { nodes: re, registry: ce } = Fm(), ge = !!(u || S), ye = wl(
      r,
      G,
      E.onContentChange,
      Q
    ), he = m.useRef(0), K = m.useRef(""), oe = m.useRef(0), J = m.useRef(null), fe = m.useRef("right"), ae = m.useRef(0), ne = m.useMemo(
      () => S ? [G, ...re.map((F) => ({ current: F }))] : [],
      [G, re, S]
    ), ue = S ? za : m.Fragment, Ce = S ? {
      as: vj,
      allowPinchZoom: !0,
      shards: ne
    } : void 0, O = /* @__PURE__ */ Je((F) => {
      var ee, me;
      const ie = K.current + F, be = j().filter((we) => !we.disabled), Se = document.activeElement, le = (ee = be.find((we) => we.ref.current === Se)) == null ? void 0 : ee.textValue, se = be.map((we) => we.textValue), pe = yw(se, ie, le), L = (me = be.find((we) => we.textValue === pe)) == null ? void 0 : me.ref.current;
      function Z(we) {
        K.current = we, window.clearTimeout(he.current), we !== "" && (he.current = window.setTimeout(() => Z(""), 1e3));
      }
      Je(Z, "updateSearch"), Z(ie), L && setTimeout(() => L.focus());
    }, "handleTypeaheadSearch");
    m.useEffect(() => () => window.clearTimeout(he.current), []), Ia();
    const q = m.useCallback((F) => {
      var Se, le;
      let ie = fe.current;
      return F.type === "pointerleave" && F.clientX !== ae.current && (ie = F.clientX > ae.current ? "right" : "left"), ie === ((Se = J.current) == null ? void 0 : Se.side) && bw(F, (le = J.current) == null ? void 0 : le.area);
    }, []);
    return /* @__PURE__ */ h.jsx(
      pj,
      {
        scope: l,
        searchRef: K,
        onItemEnter: m.useCallback(
          (F) => {
            (!E.open || q(F)) && F.preventDefault();
          },
          [E.open, q]
        ),
        onItemLeave: m.useCallback(
          (F) => {
            var ie;
            !E.open || q(F) || ((ie = G.current) == null || ie.focus(), $(null));
          },
          [E.open, q]
        ),
        onTriggerLeave: m.useCallback(
          (F) => {
            q(F) && F.preventDefault();
          },
          [q]
        ),
        pointerGraceTimerRef: oe,
        onPointerGraceIntentChange: m.useCallback((F) => {
          J.current = F;
        }, []),
        children: /* @__PURE__ */ h.jsx(Gm, { registry: ge ? ce : null, children: /* @__PURE__ */ h.jsx(ue, { ...Ce, children: /* @__PURE__ */ h.jsx(
          Bm,
          {
            asChild: !0,
            trapped: u,
            branches: re,
            onMountAutoFocus: De(f, (F) => {
              var ie;
              F.preventDefault(), (ie = G.current) == null || ie.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: p,
            children: /* @__PURE__ */ h.jsx(
              km,
              {
                asChild: !0,
                disableOutsidePointerEvents: g,
                onEscapeKeyDown: C,
                onPointerDownOutside: v,
                onFocusOutside: y,
                onInteractOutside: _,
                onDismiss: w,
                children: /* @__PURE__ */ h.jsx(
                  XN,
                  {
                    asChild: !0,
                    ...D,
                    dir: A.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: P,
                    onCurrentTabStopIdChange: $,
                    onEntryFocus: De(b, (F) => {
                      A.isUsingKeyboardRef.current || F.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ h.jsx(
                      z_,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": mw(E.open),
                        "data-radix-menu-content": "",
                        dir: A.dir,
                        ...N,
                        ...R,
                        ref: ye,
                        style: { outline: "none", ...R.style },
                        onKeyDown: De(R.onKeyDown, (F) => {
                          const be = F.target.closest("[data-radix-menu-content]") === F.currentTarget, Se = F.ctrlKey || F.altKey || F.metaKey, le = F.key.length === 1;
                          be && (F.key === "Tab" && F.preventDefault(), !Se && le && O(F.key));
                          const se = G.current;
                          if (F.target !== se || !ij.includes(F.key)) return;
                          F.preventDefault();
                          const L = j().filter((Z) => !Z.disabled).map((Z) => Z.ref.current);
                          sw.includes(F.key) && L.reverse(), hw(L);
                        }),
                        onBlur: De(i.onBlur, (F) => {
                          F.currentTarget.contains(F.target) || (window.clearTimeout(he.current), K.current = "");
                        }),
                        onPointerMove: De(
                          i.onPointerMove,
                          Qc((F) => {
                            const ie = F.target, be = ae.current !== F.clientX;
                            if (F.currentTarget.contains(ie) && be) {
                              const Se = F.clientX > ae.current ? "right" : "left";
                              fe.current = Se, ae.current = F.clientX;
                            }
                          })
                        )
                      }
                    )
                  }
                )
              }
            )
          }
        ) }) })
      }
    );
  }, "MenuContentImpl")
), fm = "MenuItem", sb = "menu.itemSelect", yj = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(i, r) {
    const { disabled: l = !1, onSelect: s, ...u } = i, f = m.useRef(null), p = bg(fm, i.__scopeMenu), g = fw(fm, i.__scopeMenu), b = wl(r, f), C = m.useRef(!1), v = /* @__PURE__ */ Je(() => {
      const y = f.current;
      if (!l && y) {
        const _ = new CustomEvent(sb, { bubbles: !0, cancelable: !0 });
        y.addEventListener(sb, (w) => s == null ? void 0 : s(w), { once: !0 }), V_(y, _), _.defaultPrevented ? C.current = !1 : p.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ h.jsx(
      xj,
      {
        ...u,
        ref: b,
        disabled: l,
        onClick: De(i.onClick, v),
        onPointerDown: (y) => {
          var _;
          (_ = i.onPointerDown) == null || _.call(i, y), C.current = !0;
        },
        onPointerUp: De(i.onPointerUp, (y) => {
          var _;
          C.current || (_ = y.currentTarget) == null || _.click();
        }),
        onKeyDown: De(i.onKeyDown, (y) => {
          l || y.target !== y.currentTarget || g.searchRef.current !== "" && y.key === " " || tj.includes(y.key) && (y.currentTarget.click(), y.preventDefault());
        })
      }
    );
  }, "MenuItem")
), xj = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Je(function(i, r) {
    const { __scopeMenu: l, disabled: s = !1, textValue: u, ...f } = i, p = fw(fm, l), g = uw(l), b = m.useRef(null), C = wl(r, b), [v, y] = m.useState(!1), [_, w] = m.useState("");
    return m.useEffect(() => {
      const S = b.current;
      S && w((S.textContent ?? "").trim());
    }, [f.children]), /* @__PURE__ */ h.jsx(
      dm.ItemSlot,
      {
        scope: l,
        disabled: s,
        textValue: u ?? _,
        children: /* @__PURE__ */ h.jsx(WN, { asChild: !0, ...g, focusable: !s, children: /* @__PURE__ */ h.jsx(
          TN.div,
          {
            role: "menuitem",
            "data-highlighted": v ? "" : void 0,
            "aria-disabled": s || void 0,
            "data-disabled": s ? "" : void 0,
            ...f,
            ref: C,
            onPointerMove: De(
              i.onPointerMove,
              Qc((S) => {
                s ? p.onItemLeave(S) : (p.onItemEnter(S), S.defaultPrevented || S.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: De(
              i.onPointerLeave,
              Qc((S) => p.onItemLeave(S))
            ),
            onFocus: De(i.onFocus, () => y(!0)),
            onBlur: De(i.onBlur, () => y(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), bj = "MenuRadioGroup", [O3, D3] = xr(
  bj,
  { value: void 0, onValueChange: /* @__PURE__ */ Je(() => {
  }, "onValueChange") }
), Sj = "MenuItemIndicator", [A3, N3] = xr(
  Sj,
  { checked: !1 }
), Cj = "MenuSub", [j3, P3] = xr(Cj);
function mw(t) {
  return t ? "open" : "closed";
}
Je(mw, "getOpenState");
function gw(t) {
  return t === "indeterminate";
}
Je(gw, "isIndeterminate");
function _j(t) {
  return gw(t) ? "indeterminate" : t ? "checked" : "unchecked";
}
Je(_j, "getCheckedState");
function hw(t) {
  const i = document.activeElement;
  for (const r of t)
    if (r === i || (r.focus(), document.activeElement !== i)) return;
}
Je(hw, "focusFirst");
function vw(t, i) {
  return t.map((r, l) => t[(i + l) % t.length]);
}
Je(vw, "wrapArray");
function yw(t, i, r) {
  const s = i.length > 1 && Array.from(i).every((b) => b === i[0]) ? i[0] : i, u = r ? t.indexOf(r) : -1;
  let f = vw(t, Math.max(u, 0));
  s.length === 1 && (f = f.filter((b) => b !== r));
  const g = f.find(
    (b) => b.toLowerCase().startsWith(s.toLowerCase())
  );
  return g !== r ? g : void 0;
}
Je(yw, "getNextMatch");
function xw(t, i) {
  const { x: r, y: l } = t;
  let s = !1;
  for (let u = 0, f = i.length - 1; u < i.length; f = u++) {
    const p = i[u], g = i[f], b = p.x, C = p.y, v = g.x, y = g.y;
    C > l != y > l && r < (v - b) * (l - C) / (y - C) + b && (s = !s);
  }
  return s;
}
Je(xw, "isPointInPolygon");
function bw(t, i) {
  if (!i) return !1;
  const r = { x: t.clientX, y: t.clientY };
  return xw(r, i);
}
Je(bw, "isPointerInGraceArea");
function Qc(t) {
  return (i) => i.pointerType === "mouse" ? t(i) : void 0;
}
Je(Qc, "whenMouse");
var wj = Object.defineProperty, La = (t, i) => wj(t, "name", { value: i, configurable: !0 }), Sg = "DropdownMenu", [Rj, z3] = /* @__PURE__ */ UC(
  Sg,
  [cw]
), Ha = cw(), [Ej, Sw] = Rj(Sg), Tj = /* @__PURE__ */ La((t) => {
  const {
    __scopeDropdownMenu: i,
    children: r,
    dir: l,
    open: s,
    defaultOpen: u,
    onOpenChange: f,
    modal: p = !0
  } = t, g = Ha(i), b = m.useRef(null), [C, v] = xl({
    prop: s,
    defaultProp: u ?? !1,
    onChange: f,
    caller: Sg
  });
  return /* @__PURE__ */ h.jsx(
    Ej,
    {
      scope: i,
      triggerId: Vi(),
      triggerRef: b,
      contentId: Vi(),
      open: C,
      onOpenChange: v,
      onOpenToggle: m.useCallback(() => v((y) => !y), [v]),
      modal: p,
      children: /* @__PURE__ */ h.jsx(sj, { ...g, open: C, onOpenChange: v, dir: l, modal: p, children: r })
    }
  );
}, "DropdownMenu"), Mj = "DropdownMenuTrigger", Oj = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ La(function(i, r) {
    const { __scopeDropdownMenu: l, disabled: s = !1, ...u } = i, f = Sw(Mj, l), p = Ha(l), g = ng(r, f.triggerRef);
    return /* @__PURE__ */ h.jsx(cj, { asChild: !0, ...p, children: /* @__PURE__ */ h.jsx(
      DA.button,
      {
        type: "button",
        id: f.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": f.open,
        "aria-controls": f.open ? f.contentId : void 0,
        "data-state": f.open ? "open" : "closed",
        "data-disabled": s ? "" : void 0,
        disabled: s,
        ...u,
        ref: g,
        onPointerDown: De(i.onPointerDown, (b) => {
          !s && b.button === 0 && b.ctrlKey === !1 && (f.onOpenToggle(), f.open || b.preventDefault());
        }),
        onKeyDown: De(i.onKeyDown, (b) => {
          s || (["Enter", " "].includes(b.key) && f.onOpenToggle(), b.key === "ArrowDown" && f.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(b.key) && b.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), Dj = /* @__PURE__ */ La((t) => {
  const { __scopeDropdownMenu: i, ...r } = t, l = Ha(i);
  return /* @__PURE__ */ h.jsx(fj, { ...l, ...r });
}, "DropdownMenuPortal"), Aj = "DropdownMenuContent", Nj = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ La(function(i, r) {
    const { __scopeDropdownMenu: l, ...s } = i, u = Sw(Aj, l), f = Ha(l), p = m.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      mj,
      {
        id: u.contentId,
        "aria-labelledby": u.triggerId,
        ...f,
        ...s,
        ref: r,
        onCloseAutoFocus: De(i.onCloseAutoFocus, (g) => {
          var b;
          p.current || (b = u.triggerRef.current) == null || b.focus(), p.current = !1, g.preventDefault();
        }),
        onInteractOutside: De(i.onInteractOutside, (g) => {
          const b = g.detail.originalEvent, C = b.button === 0 && b.ctrlKey === !0, v = b.button === 2 || C;
          (!u.modal || v) && (p.current = !0);
        }),
        style: {
          ...i.style,
          "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
          "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
          "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
          "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
        }
      }
    );
  }, "DropdownMenuContent")
), jj = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ La(function(i, r) {
    const { __scopeDropdownMenu: l, ...s } = i, u = Ha(l);
    return /* @__PURE__ */ h.jsx(yj, { ...u, ...s, ref: r });
  }, "DropdownMenuItem")
), Pj = Object.defineProperty, Cg = (t, i) => Pj(t, "name", { value: i, configurable: !0 });
function pm(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
Cg(pm, "setRef");
function Cw(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = pm(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : pm(t[s], null);
        }
      };
  };
}
Cg(Cw, "composeRefs");
function bi(...t) {
  return m.useCallback(Cw(...t), t);
}
Cg(bi, "useComposedRefs");
var zj = Object.defineProperty, Nn = (t, i) => zj(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function $j(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ Nn((u) => {
    const { children: f, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: f });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, f = {}) {
    const { optional: p = !1 } = f, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return Nn(s, "useContext"), [l, s];
}
Nn($j, "createContext");
// @__NO_SIDE_EFFECTS__
function _w(t, i = []) {
  let r = [];
  function l(u, f) {
    const p = m.createContext(f);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, f];
    const b = /* @__PURE__ */ Nn((v) => {
      var E;
      const { scope: y, children: _, ...w } = v, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: R, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var E;
      const { optional: w = !1 } = _, S = ((E = y == null ? void 0 : y[t]) == null ? void 0 : E[g]) || p, R = m.useContext(S);
      if (R) return R;
      if (f !== void 0) return f;
      if (!w)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return Nn(C, "useContext"), [b, C];
  }
  Nn(l, "createContext");
  const s = /* @__PURE__ */ Nn(() => {
    const u = r.map((f) => m.createContext(f));
    return /* @__PURE__ */ Nn(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, ww(s, ...i)];
}
Nn(_w, "createContextScope");
function ww(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ Nn(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Nn(function(u) {
      const f = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: f }), [f]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
Nn(ww, "composeContextScopes");
var Ij = Object.defineProperty, Si = (t, i) => Ij(t, "name", { value: i, configurable: !0 }), cb = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function _g(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, f = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (Mw(y)) {
        p = !0;
        const w = y;
        let S = "child" in w.props ? w.props.child : w.props.children;
        for (; zn(S) && typeof cb == "function"; )
          S = cb(S._payload);
        f = kj(w, S), g.push((_ = f == null ? void 0 : f.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), f ? f = m.cloneElement(f, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (f = s)
    );
    const b = f ? Tw(f) : void 0, C = bi(l, b);
    if (!f) {
      if (s || s === 0)
        throw new Error(
          p ? Hj(t) : Lj(t)
        );
      return s;
    }
    const v = Ew(u, f.props ?? {});
    return f.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(f, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
Si(_g, "createSlot");
var Rw = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function Uj(t) {
  const i = /* @__PURE__ */ Si((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = Rw, i;
}
Si(Uj, "createSlottable");
var kj = /* @__PURE__ */ Si((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Ew(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = Ow(u, s));
  }
  return { ...t, ...r };
}
Si(Ew, "mergeProps");
function Tw(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
Si(Tw, "getElementRef");
function Mw(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === Rw;
}
Si(Mw, "isSlottable");
function Ow(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Si(Ow, "concatAriaDescribedby");
var Lj = /* @__PURE__ */ Si((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), Hj = /* @__PURE__ */ Si((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), Vj = Object.defineProperty, Bj = (t, i) => Vj(t, "name", { value: i, configurable: !0 }), Gj = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Zi = Gj.reduce((t, i) => {
  const r = /* @__PURE__ */ _g(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: f, ...p } = s, g = f ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function Fj(t, i) {
  t && Lt.flushSync(() => t.dispatchEvent(i));
}
Bj(Fj, "dispatchDiscreteCustomEvent");
var qj = Object.freeze({
  // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), Kj = Object.defineProperty, Dw = (t, i) => Kj(t, "name", { value: i, configurable: !0 });
function Yj(t, i) {
  return t.width === i.width && t.height === i.height && t.top === i.top && t.right === i.right && t.bottom === i.bottom && t.left === i.left;
}
Dw(Yj, "rectEquals");
function mm(t, [i, r]) {
  return Math.min(r, Math.max(i, t));
}
Dw(mm, "clamp");
var Xj = Object.defineProperty, Ye = (t, i) => Xj(t, "name", { value: i, configurable: !0 }), ub = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, Zj = {
  RTL: "rtl"
}, Qj = [" ", "Enter", "ArrowUp", "ArrowDown"], Wj = [" ", "Enter"], bl = "Select", [yu, wg, Jj] = /* @__PURE__ */ lu(bl), [br, $3] = /* @__PURE__ */ _w(bl, [
  Jj,
  mu
]), Rg = mu(), [eP, Uo] = br(bl), [tP, nP] = br(bl);
function Aw(t) {
  const {
    __scopeSelect: i,
    children: r,
    open: l,
    defaultOpen: s,
    onOpenChange: u,
    value: f,
    defaultValue: p,
    onValueChange: g,
    dir: b,
    name: C,
    autoComplete: v,
    disabled: y,
    required: _,
    form: w,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: S
  } = t, R = Rg(i), [E, A] = m.useState(null), [N, D] = m.useState(null), [j, P] = m.useState(!1), $ = au(b), [G, W] = xl({
    prop: l,
    defaultProp: s ?? !1,
    onChange: u,
    caller: bl
  }), [Q, re] = xl({
    prop: f,
    defaultProp: p,
    onChange: g,
    caller: bl
  }), ce = m.useRef(null), ge = m.useRef(!1), [ye, he] = m.useState(null), K = /* @__PURE__ */ Ye((F) => {
    he({
      value: F,
      hasConsumerStoppedPropagation: ge.current
    }), re(F);
  }, "handleUserSelect"), oe = m.useRef(Q);
  m.useEffect(() => {
    const F = w ? E == null ? void 0 : E.ownerDocument.getElementById(w) : E == null ? void 0 : E.form;
    if (F instanceof HTMLFormElement) {
      const ie = /* @__PURE__ */ Ye(() => re(oe.current), "reset");
      return F.addEventListener("reset", ie), () => F.removeEventListener("reset", ie);
    }
  }, [w, E, re]);
  const J = E ? !!w || !!E.closest("form") : !0, [fe, ae] = m.useState(/* @__PURE__ */ new Set()), ne = Vi(), ue = Array.from(fe).map((F) => F.props.value).join(";"), Ce = m.useCallback((F) => {
    ae((ie) => new Set(ie).add(F));
  }, []), O = m.useCallback((F) => {
    ae((ie) => {
      const be = new Set(ie);
      return be.delete(F), be;
    });
  }, []), q = {
    required: _,
    trigger: E,
    onTriggerChange: A,
    valueNode: N,
    onValueNodeChange: D,
    valueNodeHasChildren: j,
    onValueNodeHasChildrenChange: P,
    contentId: ne,
    value: Q,
    onValueChange: re,
    hasConsumerStoppedPropagationRef: ge,
    userSelection: ye,
    onUserSelect: K,
    open: G,
    onOpenChange: W,
    dir: $,
    triggerPointerDownPosRef: ce,
    disabled: y,
    name: C,
    autoComplete: v,
    form: w,
    nativeOptions: fe,
    nativeSelectKey: ue,
    isFormControl: J
  };
  return /* @__PURE__ */ h.jsx(N_, { ...R, children: /* @__PURE__ */ h.jsx(eP, { scope: i, ...q, children: /* @__PURE__ */ h.jsx(yu.Provider, { scope: i, children: /* @__PURE__ */ h.jsx(
    tP,
    {
      scope: i,
      onNativeOptionAdd: Ce,
      onNativeOptionRemove: O,
      children: Pw(S) ? S(q) : r
    }
  ) }) }) });
}
Ye(Aw, "SelectProvider");
var iP = /* @__PURE__ */ Ye((t) => {
  const { __scopeSelect: i, children: r, ...l } = t;
  return /* @__PURE__ */ h.jsx(
    Aw,
    {
      __scopeSelect: i,
      ...l,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ h.jsx(
          MP,
          {
            __scopeSelect: i
          }
        ) : null
      ] })
    }
  );
}, "Select"), oP = "SelectTrigger", rP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, disabled: s = !1, ...u } = i, f = Rg(l), p = Uo(oP, l), g = p.disabled || s, b = bi(r, p.onTriggerChange), C = wg(l), v = m.useRef("touch"), [y, _, w] = Eg((R) => {
      const E = C().filter((D) => !D.disabled), A = E.find((D) => D.value === p.value), N = Tg(E, R, A);
      N !== void 0 && p.onUserSelect(N.value);
    }), S = /* @__PURE__ */ Ye((R) => {
      g || (p.onOpenChange(!0), w()), R && (p.triggerPointerDownPosRef.current = {
        x: Math.round(R.pageX),
        y: Math.round(R.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ h.jsx(j_, { asChild: !0, ...f, children: /* @__PURE__ */ h.jsx(
      Zi.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": p.open ? p.contentId : void 0,
        "aria-expanded": p.open,
        "aria-required": p.required,
        "aria-autocomplete": "none",
        dir: p.dir,
        "data-state": p.open ? "open" : "closed",
        disabled: g,
        "data-disabled": g ? "" : void 0,
        "data-placeholder": Va(p.value) ? "" : void 0,
        ...u,
        ref: b,
        onClick: De(u.onClick, (R) => {
          R.currentTarget.focus(), v.current !== "mouse" && S(R);
        }),
        onPointerDown: De(u.onPointerDown, (R) => {
          v.current = R.pointerType;
          const E = R.target;
          E.hasPointerCapture(R.pointerId) && E.releasePointerCapture(R.pointerId), R.button === 0 && R.ctrlKey === !1 && R.pointerType === "mouse" && (S(R), R.preventDefault());
        }),
        onKeyDown: De(u.onKeyDown, (R) => {
          const E = y.current !== "";
          !(R.ctrlKey || R.altKey || R.metaKey) && R.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = R.isPropagationStopped(), _(R.key)), !(E && R.key === " ") && Qj.includes(R.key) && (S(), R.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), lP = "SelectValue", aP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, className: s, style: u, children: f, placeholder: p = "", ...g } = i, b = Uo(lP, l), { onValueNodeHasChildrenChange: C } = b, v = f !== void 0, y = bi(r, b.onValueNodeChange);
    st(() => {
      C(v);
    }, [C, v]);
    const _ = Va(b.value);
    return /* @__PURE__ */ h.jsx(
      Zi.span,
      {
        ...g,
        asChild: _ ? !1 : g.asChild,
        ref: y,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ h.jsx(m.Fragment, { children: _ ? p : f }, _ ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), sP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, children: s, ...u } = i;
    return /* @__PURE__ */ h.jsx(Zi.span, { "aria-hidden": !0, ...u, ref: r, children: s || "▼" });
  }, "SelectIcon")
), cP = "SelectPortal", [uP, dP] = br(cP, {
  forceMount: void 0
}), fP = /* @__PURE__ */ Ye((t) => {
  const { __scopeSelect: i, forceMount: r, ...l } = t;
  return /* @__PURE__ */ h.jsx(uP, { scope: t.__scopeSelect, forceMount: r, children: /* @__PURE__ */ h.jsx(Ym, { asChild: !0, ...l }) });
}, "SelectPortal"), vr = "SelectContent", pP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const l = dP(vr, i.__scopeSelect), { forceMount: s = l.forceMount, ...u } = i, f = Uo(vr, i.__scopeSelect), [p, g] = m.useState();
    return st(() => {
      g(new DocumentFragment());
    }, []), /* @__PURE__ */ h.jsx(_l, { present: s || f.open, children: ({ present: b }) => b ? /* @__PURE__ */ h.jsx(hP, { ...u, ref: r }) : /* @__PURE__ */ h.jsx(mP, { ...u, fragment: p }) });
  }, "SelectContent")
), mP = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ye(function(i, r) {
  const { __scopeSelect: l, children: s, fragment: u } = i;
  return u ? Lt.createPortal(
    /* @__PURE__ */ h.jsx(Nw, { scope: l, children: /* @__PURE__ */ h.jsx(yu.Slot, { scope: l, children: /* @__PURE__ */ h.jsx("div", { ref: r, children: s }) }) }),
    u
  ) : null;
}, "SelectContentFragment")), Vn = 10, [Nw, xu] = br(vr), gP = /* @__PURE__ */ _g("SelectContent.RemoveScroll"), hP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l } = i, {
      position: s = ub.ItemAligned,
      onCloseAutoFocus: u,
      onEscapeKeyDown: f,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: g,
      sideOffset: b,
      align: C,
      alignOffset: v,
      arrowPadding: y,
      collisionBoundary: _,
      collisionPadding: w,
      sticky: S,
      hideWhenDetached: R,
      avoidCollisions: E,
      //
      ...A
    } = i, N = Uo(vr, l), [D, j] = m.useState(null), [P, $] = m.useState(null), G = bi(r, j), [W, Q] = m.useState(null), [re, ce] = m.useState(
      null
    ), ge = wg(l), [ye, he] = m.useState(!1), K = m.useRef(!1), oe = m.useRef(!1), J = m.useRef(!1);
    m.useEffect(() => {
      if (D) {
        const le = D.ownerDocument;
        return Ua(/* @__PURE__ */ new Set([D]), le.body);
      }
    }, [D]), Ia();
    const fe = m.useCallback(
      (le) => {
        const [se, ...pe] = ge().map((ee) => ee.ref.current), [L] = pe.slice(-1), Z = document.activeElement;
        for (const ee of le)
          if (ee === Z || (ee == null || ee.scrollIntoView({ block: "nearest" }), ee === se && P && (P.scrollTop = 0), ee === L && P && (P.scrollTop = P.scrollHeight), ee == null || ee.focus(), document.activeElement !== Z)) return;
      },
      [ge, P]
    ), ae = m.useCallback(
      () => fe([W, D]),
      [fe, W, D]
    );
    m.useEffect(() => {
      ye && ae();
    }, [ye, ae]);
    const { onOpenChange: ne, triggerPointerDownPosRef: ue } = N;
    m.useEffect(() => {
      if (D) {
        let le = { x: 0, y: 0 };
        const se = /* @__PURE__ */ Ye((L) => {
          var Z, ee;
          le = {
            x: Math.abs(Math.round(L.pageX) - (((Z = ue.current) == null ? void 0 : Z.x) ?? 0)),
            y: Math.abs(Math.round(L.pageY) - (((ee = ue.current) == null ? void 0 : ee.y) ?? 0))
          };
        }, "handlePointerMove"), pe = /* @__PURE__ */ Ye((L) => {
          le.x <= 10 && le.y <= 10 ? L.preventDefault() : L.composedPath().includes(D) || ne(!1), document.removeEventListener("pointermove", se), ue.current = null;
        }, "handlePointerUp");
        return ue.current !== null && (document.addEventListener("pointermove", se), document.addEventListener("pointerup", pe, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", se), document.removeEventListener("pointerup", pe, { capture: !0 });
        };
      }
    }, [D, ne, ue]), m.useEffect(() => {
      const le = /* @__PURE__ */ Ye(() => ne(!1), "close");
      return window.addEventListener("blur", le), window.addEventListener("resize", le), () => {
        window.removeEventListener("blur", le), window.removeEventListener("resize", le);
      };
    }, [ne]);
    const [Ce, O] = Eg((le) => {
      const se = ge().filter((Z) => !Z.disabled), pe = se.find((Z) => Z.ref.current === document.activeElement), L = Tg(se, le, pe);
      L && setTimeout(() => {
        var Z;
        return (Z = L.ref.current) == null ? void 0 : Z.focus();
      });
    }), q = m.useCallback(
      (le, se, pe) => {
        const L = !oe.current;
        L && (oe.current = !0);
        const Z = !K.current && !pe;
        N.value !== void 0 && N.value === se || Z ? (Q(le), Z && (K.current = !0)) : L && Q(le);
      },
      [N.value]
    ), F = m.useCallback(() => D == null ? void 0 : D.focus(), [D]), ie = m.useCallback(
      (le, se, pe) => {
        if (!le) return;
        const L = !J.current;
        L && (J.current = !0);
        const Z = !K.current && !pe;
        (N.value !== void 0 && N.value === se || Z || L) && ce(le);
      },
      [N.value]
    ), be = s === ub.Popper ? db : vP, Se = be === db ? {
      side: g,
      sideOffset: b,
      align: C,
      alignOffset: v,
      arrowPadding: y,
      collisionBoundary: _,
      collisionPadding: w,
      sticky: S,
      hideWhenDetached: R,
      avoidCollisions: E
    } : {};
    return /* @__PURE__ */ h.jsx(
      Nw,
      {
        scope: l,
        content: D,
        viewport: P,
        onViewportChange: $,
        itemRefCallback: q,
        selectedItem: W,
        onItemLeave: F,
        itemTextRefCallback: ie,
        focusSelectedItem: ae,
        selectedItemText: re,
        position: s,
        isPositioned: ye,
        searchRef: Ce,
        children: /* @__PURE__ */ h.jsx(za, { as: gP, allowPinchZoom: !0, children: /* @__PURE__ */ h.jsx(
          Bm,
          {
            asChild: !0,
            trapped: N.open,
            onMountAutoFocus: (le) => {
              le.preventDefault();
            },
            onUnmountAutoFocus: De(u, (le) => {
              var se;
              (se = N.trigger) == null || se.focus({ preventScroll: !0 }), le.preventDefault();
            }),
            children: /* @__PURE__ */ h.jsx(
              km,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: f,
                onPointerDownOutside: p,
                onFocusOutside: (le) => le.preventDefault(),
                onDismiss: () => N.onOpenChange(!1),
                children: /* @__PURE__ */ h.jsx(
                  be,
                  {
                    role: "listbox",
                    id: N.contentId,
                    "data-state": N.open ? "open" : "closed",
                    dir: N.dir,
                    onContextMenu: (le) => le.preventDefault(),
                    ...A,
                    ...Se,
                    onPlaced: () => he(!0),
                    ref: G,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...A.style
                    },
                    onKeyDown: De(A.onKeyDown, (le) => {
                      const se = le.ctrlKey || le.altKey || le.metaKey;
                      if (le.key === "Tab" && le.preventDefault(), !se && le.key.length === 1 && O(le.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(le.key)) {
                        let L = ge().filter((Z) => !Z.disabled).map((Z) => Z.ref.current);
                        if (["ArrowUp", "End"].includes(le.key) && (L = L.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(le.key)) {
                          const Z = le.target, ee = L.indexOf(Z);
                          L = L.slice(ee + 1);
                        }
                        setTimeout(() => fe(L)), le.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }, "SelectContentImpl")
), vP = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ye(function(i, r) {
  const { __scopeSelect: l, onPlaced: s, ...u } = i, f = Uo(vr, l), p = xu(vr, l), [g, b] = m.useState(null), [C, v] = m.useState(null), y = bi(r, v), _ = wg(l), w = m.useRef(!1), S = m.useRef(!0), { viewport: R, selectedItem: E, selectedItemText: A, focusSelectedItem: N } = p, D = m.useCallback(() => {
    if (f.trigger && f.valueNode && g && C && R && E && A) {
      const G = f.trigger.getBoundingClientRect(), W = C.getBoundingClientRect(), Q = f.valueNode.getBoundingClientRect(), re = A.getBoundingClientRect();
      if (f.dir !== Zj.RTL) {
        const pe = re.left - W.left, L = Q.left - pe, Z = G.left - L, ee = G.width + Z, me = Math.max(ee, W.width), we = window.innerWidth - Vn, Ee = mm(L, [
          Vn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Vn, we - me)
        ]);
        g.style.minWidth = ee + "px", g.style.left = Ee + "px";
      } else {
        const pe = W.right - re.right, L = window.innerWidth - Q.right - pe, Z = window.innerWidth - G.right - L, ee = G.width + Z, me = Math.max(ee, W.width), we = window.innerWidth - Vn, Ee = mm(L, [
          Vn,
          Math.max(Vn, we - me)
        ]);
        g.style.minWidth = ee + "px", g.style.right = Ee + "px";
      }
      const ce = _(), ge = window.innerHeight - Vn * 2, ye = R.scrollHeight, he = window.getComputedStyle(C), K = parseInt(he.borderTopWidth, 10), oe = parseInt(he.paddingTop, 10), J = parseInt(he.borderBottomWidth, 10), fe = parseInt(he.paddingBottom, 10), ae = K + oe + ye + fe + J, ne = Math.min(E.offsetHeight * 5, ae), ue = window.getComputedStyle(R), Ce = parseInt(ue.paddingTop, 10), O = parseInt(ue.paddingBottom, 10), q = G.top + G.height / 2 - Vn, F = ge - q, ie = E.offsetHeight / 2, be = E.offsetTop + ie, Se = K + oe + be, le = ae - Se;
      if (Se <= q) {
        const pe = ce.length > 0 && E === ce[ce.length - 1].ref.current;
        g.style.bottom = "0px";
        const L = C.clientHeight - R.offsetTop - R.offsetHeight, Z = Math.max(
          F,
          ie + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (pe ? O : 0) + L + J
        ), ee = Se + Z;
        g.style.height = ee + "px";
      } else {
        const pe = ce.length > 0 && E === ce[0].ref.current;
        g.style.top = "0px";
        const Z = Math.max(
          q,
          K + R.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (pe ? Ce : 0) + ie
        ) + le;
        g.style.height = Z + "px", R.scrollTop = Se - q + R.offsetTop;
      }
      g.style.margin = `${Vn}px 0`, g.style.minHeight = ne + "px", g.style.maxHeight = ge + "px", s == null || s(), requestAnimationFrame(() => w.current = !0);
    }
  }, [
    _,
    f.trigger,
    f.valueNode,
    g,
    C,
    R,
    E,
    A,
    f.dir,
    s
  ]);
  st(() => D(), [D]);
  const [j, P] = m.useState();
  st(() => {
    C && P(window.getComputedStyle(C).zIndex);
  }, [C]);
  const $ = m.useCallback(
    (G) => {
      G && S.current === !0 && (D(), N == null || N(), S.current = !1);
    },
    [D, N]
  );
  return /* @__PURE__ */ h.jsx(
    yP,
    {
      scope: l,
      contentWrapper: g,
      shouldExpandOnScrollRef: w,
      onScrollButtonChange: $,
      children: /* @__PURE__ */ h.jsx(
        "div",
        {
          ref: b,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: j
          },
          children: /* @__PURE__ */ h.jsx(
            Zi.div,
            {
              ...u,
              ref: y,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...u.style
              }
            }
          )
        }
      )
    }
  );
}, "SelectItemAlignedPosition")), db = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ye(function(i, r) {
  const {
    __scopeSelect: l,
    align: s = "start",
    collisionPadding: u = Vn,
    ...f
  } = i, p = Rg(l);
  return /* @__PURE__ */ h.jsx(
    z_,
    {
      ...p,
      ...f,
      ref: r,
      align: s,
      collisionPadding: u,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...f.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [yP, xP] = br(vr, {}), fb = "SelectViewport", bP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, nonce: s, ...u } = i, f = xu(fb, l), p = xP(fb, l), g = bi(r, f.onViewportChange), b = m.useRef(0);
    return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: s
        }
      ),
      /* @__PURE__ */ h.jsx(yu.Slot, { scope: l, children: /* @__PURE__ */ h.jsx(
        Zi.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...u,
          ref: g,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflowX: "hidden",
            overflowY: "auto",
            ...u.style
          },
          onScroll: De(u.onScroll, (C) => {
            const v = C.currentTarget, { contentWrapper: y, shouldExpandOnScrollRef: _ } = p;
            if (_ != null && _.current && y) {
              const w = Math.abs(b.current - v.scrollTop);
              if (w > 0) {
                const S = window.innerHeight - Vn * 2, R = parseFloat(y.style.minHeight), E = parseFloat(y.style.height), A = Math.max(R, E);
                if (A < S) {
                  const N = A + w, D = Math.min(S, N), j = N - D;
                  y.style.height = D + "px", y.style.bottom === "0px" && (v.scrollTop = j > 0 ? j : 0, y.style.justifyContent = "flex-end");
                }
              }
            }
            b.current = v.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), SP = "SelectGroup", [I3, U3] = br(SP), gm = "SelectItem", [CP, jw] = br(gm), _P = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const {
      __scopeSelect: l,
      value: s,
      disabled: u = !1,
      textValue: f,
      ...p
    } = i, g = Uo(gm, l), b = xu(gm, l), C = g.value === s, [v, y] = m.useState(f ?? ""), [_, w] = m.useState(!1), S = Pn(
      (D) => {
        var j;
        return (j = b.itemRefCallback) == null ? void 0 : j.call(b, D, s, u);
      }
    ), R = bi(r, S), E = Vi(), A = m.useRef("touch");
    function N(D) {
      g.hasConsumerStoppedPropagationRef.current = D.isPropagationStopped(), g.onUserSelect(s), g.onOpenChange(!1);
    }
    return Ye(N, "handleSelect"), /* @__PURE__ */ h.jsx(
      CP,
      {
        scope: l,
        value: s,
        disabled: u,
        textId: E,
        isSelected: C,
        onItemTextChange: m.useCallback((D) => {
          y((j) => j || ((D == null ? void 0 : D.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ h.jsx(
          yu.ItemSlot,
          {
            scope: l,
            value: s,
            disabled: u,
            textValue: v,
            children: /* @__PURE__ */ h.jsx(
              Zi.div,
              {
                role: "option",
                "aria-labelledby": E,
                "data-highlighted": _ ? "" : void 0,
                "aria-selected": C && _,
                "data-state": C ? "checked" : "unchecked",
                "aria-disabled": u || void 0,
                "data-disabled": u ? "" : void 0,
                tabIndex: u ? void 0 : -1,
                ...p,
                ref: R,
                onFocus: De(p.onFocus, () => w(!0)),
                onBlur: De(p.onBlur, () => w(!1)),
                onClick: De(p.onClick, (D) => {
                  u || A.current !== "mouse" && N(D);
                }),
                onPointerUp: De(p.onPointerUp, (D) => {
                  u || A.current === "mouse" && N(D);
                }),
                onPointerDown: De(p.onPointerDown, (D) => {
                  A.current = D.pointerType;
                }),
                onPointerMove: De(p.onPointerMove, (D) => {
                  var j;
                  A.current = D.pointerType, u ? (j = b.onItemLeave) == null || j.call(b) : A.current === "mouse" && D.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: De(p.onPointerLeave, (D) => {
                  var j;
                  D.currentTarget === document.activeElement && ((j = b.onItemLeave) == null || j.call(b));
                }),
                onKeyDown: De(p.onKeyDown, (D) => {
                  var P;
                  u || D.target !== D.currentTarget || ((P = b.searchRef) == null ? void 0 : P.current) !== "" && D.key === " " || (Wj.includes(D.key) && N(D), D.key === " " && D.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Oc = "SelectItemText", wP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, className: s, style: u, ...f } = i, p = Uo(Oc, l), g = xu(Oc, l), b = jw(Oc, l), C = nP(Oc, l), [v, y] = m.useState(null), _ = Pn(
      (N) => {
        var D;
        return (D = g.itemTextRefCallback) == null ? void 0 : D.call(g, N, b.value, b.disabled);
      }
    ), w = bi(
      r,
      y,
      b.onItemTextChange,
      _
    ), S = v == null ? void 0 : v.textContent, R = m.useMemo(
      () => /* @__PURE__ */ h.jsx("option", { value: b.value, disabled: b.disabled, children: S }, b.value),
      [b.disabled, b.value, S]
    ), { onNativeOptionAdd: E, onNativeOptionRemove: A } = C;
    return st(() => (E(R), () => A(R)), [E, A, R]), /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(Zi.span, { id: b.textId, ...f, ref: w }),
      b.isSelected && p.valueNode && !p.valueNodeHasChildren && !Va(p.value) ? Lt.createPortal(f.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), RP = "SelectItemIndicator", EP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, ...s } = i;
    return jw(RP, l).isSelected ? /* @__PURE__ */ h.jsx(Zi.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), TP = "SelectBubbleInput", MP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ye(function({ __scopeSelect: i, ...r }, l) {
    const s = Uo(TP, i), { value: u, onValueChange: f, required: p, disabled: g, name: b, autoComplete: C, form: v, userSelection: y } = s, { nativeOptions: _, nativeSelectKey: w } = s, S = m.useRef(null), R = bi(l, S), E = u ?? "", A = m.useRef(E), N = m.useRef(y), D = m.useRef(!1), j = Array.from(_).some(
      (P) => (P.props.value ?? "") === ""
    );
    return m.useEffect(() => {
      const P = S.current;
      if (!P) return;
      const $ = window.HTMLSelectElement.prototype, W = Object.getOwnPropertyDescriptor(
        $,
        "value"
      ).set, Q = y !== null && y !== N.current;
      N.current = y;
      const re = A.current !== E;
      A.current = E;
      const ce = Q && re;
      if (Q && !re && y.value !== E && !y.hasConsumerStoppedPropagation && W) {
        D.current = !0;
        try {
          W.call(P, y.value), P.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          D.current = !1, W.call(P, E);
        }
        return;
      }
      const ge = ce && !y.hasConsumerStoppedPropagation;
      if (re && W) {
        const ye = new Event("change", { bubbles: ge });
        W.call(P, E), P.dispatchEvent(ye);
      }
    }, [E, y]), /* @__PURE__ */ h.jsxs(
      Zi.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: b,
        autoComplete: C,
        disabled: g,
        form: v,
        onChange: (P) => {
          D.current || f(P.target.value);
        },
        ...r,
        style: { ...qj, ...r.style },
        ref: R,
        defaultValue: E,
        children: [
          Va(u) && !j ? /* @__PURE__ */ h.jsx("option", { value: "" }) : null,
          Array.from(_)
        ]
      },
      w
    );
  }, "SelectBubbleInput")
);
function Pw(t) {
  return typeof t == "function";
}
Ye(Pw, "isFunction");
function Va(t) {
  return t === "" || t === void 0;
}
Ye(Va, "shouldShowPlaceholder");
function Eg(t) {
  const i = Pn(t), r = m.useRef(""), l = m.useRef(0), s = m.useCallback(
    (f) => {
      const p = r.current + f;
      i(p);
      function g(b) {
        r.current = b, window.clearTimeout(l.current), b !== "" && (l.current = window.setTimeout(() => g(""), 1e3));
      }
      Ye(g, "updateSearch"), g(p);
    },
    [i]
  ), u = m.useCallback(() => {
    r.current = "", window.clearTimeout(l.current);
  }, []);
  return m.useEffect(() => () => window.clearTimeout(l.current), []), [r, s, u];
}
Ye(Eg, "useTypeaheadSearch");
function Tg(t, i, r) {
  const s = i.length > 1 && Array.from(i).every((b) => b === i[0]) ? i[0] : i, u = r ? t.indexOf(r) : -1;
  let f = zw(t, Math.max(u, 0));
  s.length === 1 && (f = f.filter((b) => b !== r));
  const g = f.find(
    (b) => b.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return g !== r ? g : void 0;
}
Ye(Tg, "findNextItem");
function zw(t, i) {
  return t.map((r, l) => t[(i + l) % t.length]);
}
Ye(zw, "wrapArray");
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const OP = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), $w = (...t) => t.filter((i, r, l) => !!i && i.trim() !== "" && l.indexOf(i) === r).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var DP = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const AP = m.forwardRef(
  ({
    color: t = "currentColor",
    size: i = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: l,
    className: s = "",
    children: u,
    iconNode: f,
    ...p
  }, g) => m.createElement(
    "svg",
    {
      ref: g,
      ...DP,
      width: i,
      height: i,
      stroke: t,
      strokeWidth: l ? Number(r) * 24 / Number(i) : r,
      className: $w("lucide", s),
      ...p
    },
    [
      ...f.map(([b, C]) => m.createElement(b, C)),
      ...Array.isArray(u) ? u : [u]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qi = (t, i) => {
  const r = m.forwardRef(
    ({ className: l, ...s }, u) => m.createElement(AP, {
      ref: u,
      iconNode: i,
      className: $w(`lucide-${OP(t)}`, l),
      ...s
    })
  );
  return r.displayName = `${t}`, r;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pb = Qi("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const NP = Qi("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jP = Qi("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const PP = Qi("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zP = Qi("Ellipsis", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $P = Qi("PanelRightClose", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }],
  ["path", { d: "m8 9 3 3-3 3", key: "12hl5m" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wa = Qi("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const IP = Qi("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const UP = Qi("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), Mg = "__praxis_empty__";
function kP(t) {
  return null;
}
function Tp(t) {
  if (t === void 0) return;
  const i = Array.isArray(t) ? String(t[0] ?? "") : String(t);
  return i === "" ? Mg : i;
}
function LP(t) {
  return t === Mg ? "" : t;
}
function Iw(t, i) {
  if (t && t.length > 0)
    return t.map((l) => ({
      value: String(l.value),
      label: l.label,
      disabled: l.disabled
    }));
  const r = [];
  return ml.Children.forEach(i, (l) => {
    if (ml.isValidElement(l)) {
      if (l.type === ml.Fragment) {
        const s = l.props;
        r.push(...Iw(void 0, s.children));
        return;
      }
      if (l.type === "option" || l.type === kP) {
        const s = l.props, u = s.value !== void 0 ? String(s.value) : typeof s.children == "string" || typeof s.children == "number" ? String(s.children) : "";
        r.push({
          value: u,
          label: s.children ?? u,
          disabled: s.disabled
        });
      }
    }
  }), r;
}
const Ue = ml.forwardRef(
  function({ className: i = "", variant: r = "secondary", ...l }, s) {
    return /* @__PURE__ */ h.jsx("button", { ref: s, className: `pm-button pm-button--${r} ${i}`.trim(), ...l });
  }
);
function mn({ className: t = "", ...i }) {
  return /* @__PURE__ */ h.jsx("input", { className: `pm-input ${t}`.trim(), ...i });
}
function jn({
  className: t = "",
  value: i,
  defaultValue: r,
  onChange: l,
  onValueChange: s,
  disabled: u,
  required: f,
  name: p,
  id: g,
  placeholder: b,
  options: C,
  children: v,
  "aria-label": y,
  "aria-labelledby": _,
  "aria-describedby": w,
  "aria-invalid": S,
  title: R,
  tabIndex: E,
  autoFocus: A
}) {
  const N = Iw(C, v), D = Tp(i), j = Tp(r);
  function P($) {
    const G = LP($);
    s == null || s(G), l && l({
      target: { value: G, name: p ?? "" },
      currentTarget: { value: G, name: p ?? "" }
    });
  }
  return /* @__PURE__ */ h.jsxs(
    iP,
    {
      value: D,
      defaultValue: j,
      onValueChange: P,
      disabled: u,
      required: f,
      name: p,
      children: [
        /* @__PURE__ */ h.jsxs(
          rP,
          {
            id: g,
            className: `pm-input pm-select ${t}`.trim(),
            "aria-label": y,
            "aria-labelledby": _,
            "aria-describedby": w,
            "aria-invalid": S,
            title: R,
            tabIndex: E,
            autoFocus: A,
            children: [
              /* @__PURE__ */ h.jsx(aP, { placeholder: b }),
              /* @__PURE__ */ h.jsx(sP, { className: "pm-select-icon", children: /* @__PURE__ */ h.jsx(PP, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ h.jsx(fP, { children: /* @__PURE__ */ h.jsx(pP, { className: "pm-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ h.jsx(bP, { className: "pm-select-viewport", children: N.map(($, G) => {
          const W = Tp($.value) ?? Mg;
          return /* @__PURE__ */ h.jsxs(
            _P,
            {
              value: W,
              disabled: $.disabled,
              className: "pm-select-item",
              children: [
                /* @__PURE__ */ h.jsx(EP, { className: "pm-select-indicator", children: /* @__PURE__ */ h.jsx(jP, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ h.jsx(wP, { children: $.label })
              ]
            },
            `${W}-${G}`
          );
        }) }) }) })
      ]
    }
  );
}
function Mo({ tone: t, children: i }) {
  return /* @__PURE__ */ h.jsx("span", { className: `pm-badge pm-badge--${t}`, children: i });
}
function mb({ children: t, onClick: i }) {
  return /* @__PURE__ */ h.jsx("button", { type: "button", className: "pm-table-link", onClick: i, children: t });
}
const Ba = lA, HP = MO, VP = NO;
function Ga({ title: t, description: i, closeLabel: r, kind: l = "modal", children: s }) {
  return /* @__PURE__ */ h.jsxs(sA, { children: [
    /* @__PURE__ */ h.jsx(cA, { className: "pm-overlay" }),
    /* @__PURE__ */ h.jsxs(fA, { className: l === "drawer" ? "pm-drawer" : "pm-modal", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pm-dialog-heading", children: [
        /* @__PURE__ */ h.jsxs("div", { children: [
          /* @__PURE__ */ h.jsx(gA, { children: t }),
          /* @__PURE__ */ h.jsx(hA, { children: i })
        ] }),
        /* @__PURE__ */ h.jsx(yA, { className: "pm-icon-button", "aria-label": r, children: /* @__PURE__ */ h.jsx(UP, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "pm-dialog-body", children: s })
    ] })
  ] });
}
function BP({ title: t, description: i, children: r }) {
  return /* @__PURE__ */ h.jsxs(OO, { children: [
    /* @__PURE__ */ h.jsx(DO, { className: "pm-overlay" }),
    /* @__PURE__ */ h.jsxs(AO, { className: "pm-alert", children: [
      /* @__PURE__ */ h.jsx(jO, { children: t }),
      /* @__PURE__ */ h.jsx(PO, { children: i }),
      r
    ] })
  ] });
}
let Dc = 0;
const Uw = "praxis.console.inspectorWidth";
function gb() {
  try {
    const t = window.localStorage.getItem(Uw);
    if (!t) return;
    const i = Number(t);
    if (Number.isFinite(i)) return Math.min(720, Math.max(340, Math.round(i)));
  } catch {
  }
}
function hb(t) {
  try {
    window.localStorage.setItem(Uw, String(t));
  } catch {
  }
}
function GP({ open: t, title: i, description: r, collapseLabel: l, onClose: s, children: u }) {
  const f = m.useRef(null), [p, g] = m.useState(!1);
  m.useEffect(() => {
    if (!t) return;
    Dc += 1, document.documentElement.dataset.praxisInspectorOpen = "true";
    const v = gb();
    v && document.documentElement.style.setProperty("--praxis-inspector-width", `${v}px`);
    function y(_) {
      _.key === "Escape" && (document.querySelector('[role="dialog"], [role="alertdialog"]') || s());
    }
    return window.addEventListener("keydown", y), () => {
      window.removeEventListener("keydown", y), Dc = Math.max(0, Dc - 1), Dc === 0 && delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [t, s]);
  function b(v) {
    var E;
    v.preventDefault();
    const y = v.clientX, _ = ((E = f.current) == null ? void 0 : E.getBoundingClientRect().width) || gb() || 460;
    let w = _;
    g(!0);
    function S(A) {
      w = Math.min(720, Math.max(340, Math.round(_ + (y - A.clientX)))), document.documentElement.style.setProperty("--praxis-inspector-width", `${w}px`);
    }
    function R() {
      g(!1), hb(w), window.removeEventListener("mousemove", S), window.removeEventListener("mouseup", R);
    }
    window.addEventListener("mousemove", S), window.addEventListener("mouseup", R);
  }
  function C() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px"), hb(460);
  }
  return !t || typeof document > "u" ? null : Lt.createPortal(
    /* @__PURE__ */ h.jsxs("aside", { ref: f, className: "praxis-inspector-pane pm-inspector", role: "complementary", "aria-label": i, children: [
      /* @__PURE__ */ h.jsx(
        "div",
        {
          className: "praxis-inspector-resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "data-resizing": p ? "true" : void 0,
          onMouseDown: b,
          onDoubleClick: C
        }
      ),
      /* @__PURE__ */ h.jsxs("div", { className: "pm-dialog-heading", children: [
        /* @__PURE__ */ h.jsxs("div", { children: [
          /* @__PURE__ */ h.jsx("h2", { children: i }),
          r ? /* @__PURE__ */ h.jsx("p", { children: r }) : null
        ] }),
        /* @__PURE__ */ h.jsxs("button", { type: "button", className: "pm-collapse-btn", onClick: s, "aria-label": l, children: [
          /* @__PURE__ */ h.jsx($P, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ h.jsx("span", { children: l })
        ] })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "pm-dialog-body", children: u })
    ] }),
    document.body
  );
}
function FP({ actions: t, moreLabel: i, maxInline: r = 3 }) {
  const [l, s] = m.useState(!1), u = t.slice(0, r), f = t.slice(r);
  return m.useEffect(() => {
    if (!l) return;
    function p(g) {
      g.target instanceof Element && g.target.closest(".pm-row-actions-menu") || s(!1);
    }
    return window.addEventListener("scroll", p, !0), () => window.removeEventListener("scroll", p, !0);
  }, [l]), /* @__PURE__ */ h.jsxs(
    "div",
    {
      className: "pm-row-actions",
      onClick: (p) => p.stopPropagation(),
      onKeyDown: (p) => {
        (p.key === "Enter" || p.key === " ") && p.stopPropagation();
      },
      children: [
        u.map((p) => /* @__PURE__ */ h.jsx(
          "button",
          {
            type: "button",
            disabled: p.disabled,
            className: `pm-row-action-btn${p.variant && p.variant !== "default" ? ` pm-row-action-btn--${p.variant}` : ""}`,
            onClick: (g) => {
              g.stopPropagation(), p.onClick();
            },
            children: p.label
          },
          p.key
        )),
        f.length > 0 && /* @__PURE__ */ h.jsxs(Tj, { modal: !1, open: l, onOpenChange: s, children: [
          /* @__PURE__ */ h.jsx(Oj, { asChild: !0, children: /* @__PURE__ */ h.jsx("button", { type: "button", className: "pm-row-action-btn pm-row-action-btn--icon", "aria-label": i, children: /* @__PURE__ */ h.jsx(zP, { "aria-hidden": "true", size: 15 }) }) }),
          /* @__PURE__ */ h.jsx(Dj, { children: /* @__PURE__ */ h.jsx(Nj, { className: "pm-row-actions-menu", align: "end", sideOffset: 4, collisionPadding: 8, children: f.map((p) => /* @__PURE__ */ h.jsx(
            jj,
            {
              disabled: p.disabled,
              className: `pm-row-actions-item${p.variant === "danger" ? " pm-row-actions-item--danger" : ""}`,
              onSelect: () => p.onClick(),
              children: p.label
            },
            p.key
          )) }) })
        ] })
      ]
    }
  );
}
function hm({ className: t = "", ...i }) {
  return /* @__PURE__ */ h.jsx("input", { ...i, type: "checkbox", className: `praxis-check ${t}`.trim() });
}
function qP({ className: t = "", ...i }) {
  return /* @__PURE__ */ h.jsx("textarea", { ...i, className: `pm-input ${t}`.trim() });
}
function KP(t) {
  if (!(t instanceof Rt)) return "playError";
  switch (t.code.replace(/^llm_gateway\./, "")) {
    case "credential_unavailable":
      return "playCredential";
    case "context_rejected":
      return "playGuard";
    case "route_unavailable":
      return "playRoute";
    case "settlement_pending":
      return "playPending";
    case "provider_response_invalid":
    case "provider_rejected":
      return "playProvider";
    case "rate_limited":
      return "playLimit";
    case "request_conflict":
      return "playConflict";
  }
  return t.status === 403 ? "playDenied" : "playError";
}
function YP({
  host: t,
  route: i,
  t: r,
  close: l
}) {
  var W;
  const [s, u] = m.useState([]), [f, p] = m.useState(""), [g, b] = m.useState(!0), [C, v] = m.useState(0), [y, _] = m.useState(""), [w, S] = m.useState(!1), [R, E] = m.useState(""), [A, N] = m.useState(), D = m.useRef(null), j = (W = t.choices) == null ? void 0 : W.playgroundWorkspaces;
  m.useEffect(() => {
    const Q = new AbortController();
    if (b(!0), E(""), u([]), p(""), !j) {
      b(!1), E(r.text("playAccess"));
      return;
    }
    return j(Q.signal).then((re) => {
      var ge;
      if (Q.signal.aborted) return;
      const ce = re.filter((ye) => {
        var he;
        return (he = ye.meta) == null ? void 0 : he.runtimeId;
      });
      u(ce), p(((ge = ce[0]) == null ? void 0 : ge.value) ?? ""), ce.length || E(r.text("playEmpty"));
    }).catch(() => {
      Q.signal.aborted || E(r.text("playAccess"));
    }).finally(() => {
      Q.signal.aborted || b(!1);
    }), () => {
      var re;
      Q.abort(), (re = D.current) == null || re.abort();
    };
  }, [C, j, r]);
  const P = s.find((Q) => Q.value === f), $ = new TextEncoder().encode(y).length > 8192;
  async function G() {
    var re;
    if (!((re = P == null ? void 0 : P.meta) != null && re.runtimeId) || !y.trim() || $ || D.current) return;
    const Q = new AbortController();
    D.current = Q, S(!0), E(""), N(void 0);
    try {
      const ce = await wT(
        t,
        i,
        P.value,
        P.meta.runtimeId,
        y,
        Q.signal
      );
      Q.signal.aborted || N(ce);
    } catch (ce) {
      Q.signal.aborted || E(r.text(KP(ce)));
    } finally {
      D.current = null, Q.signal.aborted || S(!1);
    }
  }
  return /* @__PURE__ */ h.jsx(
    Ba,
    {
      open: !0,
      onOpenChange: (Q) => {
        !Q && !w && l();
      },
      children: /* @__PURE__ */ h.jsx(
        Ga,
        {
          title: "Playground",
          description: i.routeKey + " · " + i.routeRevision + " · " + i.protocol,
          closeLabel: r.text("close"),
          children: /* @__PURE__ */ h.jsxs("div", { className: "pm-form", children: [
            /* @__PURE__ */ h.jsx("p", { children: r.text("playCost", { limit: Math.min(512, i.maxOutputTokens) }) }),
            g ? /* @__PURE__ */ h.jsx("p", { role: "status", children: r.text("batchBusy") }) : s.length ? /* @__PURE__ */ h.jsxs("label", { className: "pm-field", children: [
              r.text("playWorkspace"),
              /* @__PURE__ */ h.jsx(
                jn,
                {
                  disabled: w,
                  value: f,
                  onChange: (Q) => {
                    p(Q.target.value), N(void 0), E("");
                  },
                  children: s.map((Q) => /* @__PURE__ */ h.jsx("option", { value: Q.value, children: Q.label }, Q.value))
                }
              )
            ] }) : j && /* @__PURE__ */ h.jsx(Ue, { onClick: () => v(C + 1), children: r.text("retry") }),
            /* @__PURE__ */ h.jsxs("label", { className: "pm-field", children: [
              "Prompt",
              /* @__PURE__ */ h.jsx(
                qP,
                {
                  rows: 5,
                  value: y,
                  disabled: w,
                  autoComplete: "off",
                  onChange: (Q) => {
                    _(Q.target.value), N(void 0), P && E("");
                  }
                }
              )
            ] }),
            (R || $) && /* @__PURE__ */ h.jsx("p", { className: "pm-form-error", role: "alert", children: $ ? r.text("playLength") : R }),
            A && /* @__PURE__ */ h.jsxs("section", { role: "status", children: [
              /* @__PURE__ */ h.jsx("p", { style: { whiteSpace: "pre-wrap", overflowWrap: "anywhere" }, children: A.reply }),
              /* @__PURE__ */ h.jsxs("p", { children: [
                A.ms,
                " ms · ",
                r.text("playTokens", A)
              ] }),
              /* @__PURE__ */ h.jsx("small", { style: { overflowWrap: "anywhere" }, children: A.id })
            ] }),
            /* @__PURE__ */ h.jsxs("div", { className: "pm-form-actions", children: [
              /* @__PURE__ */ h.jsx(Ue, { variant: "ghost", disabled: w, onClick: l, children: r.text("close") }),
              /* @__PURE__ */ h.jsx(
                Ue,
                {
                  variant: "primary",
                  disabled: !P || w || !y.trim() || $,
                  onClick: () => void G(),
                  children: r.text(w ? "batchBusy" : "playSend")
                }
              )
            ] })
          ] })
        }
      )
    }
  );
}
const XP = "2026-12-16", vb = "https://platform.claude.com/docs/en/about-claude/pricing", yb = "https://api-docs.deepseek.com/quick_start/pricing", ZP = [
  {
    provider: "openai",
    model: "gpt-5.4",
    source: "https://developers.openai.com/api/docs/models/gpt-5.4",
    condition: "standard",
    currency: "USD",
    rates: ["2.5", "15", "0.25", "0"]
  },
  {
    provider: "openai",
    model: "gpt-4.1",
    source: "https://developers.openai.com/api/docs/models/gpt-4.1",
    condition: "standard",
    currency: "USD",
    rates: ["2", "8", "0.5", "0"]
  },
  {
    provider: "openai",
    model: "gpt-4o",
    source: "https://developers.openai.com/api/docs/models/gpt-4o",
    condition: "standard",
    currency: "USD",
    rates: ["2.5", "10", "1.25", "0"]
  },
  {
    provider: "anthropic",
    model: "claude-sonnet-4-6",
    source: vb,
    condition: "cache5",
    currency: "USD",
    rates: ["3", "15", "0.3", "3.75"]
  },
  {
    provider: "anthropic",
    model: "claude-sonnet-4-6",
    source: vb,
    condition: "cache60",
    currency: "USD",
    rates: ["3", "15", "0.3", "6"]
  },
  {
    provider: "google",
    model: "gemini-3.5-flash-lite",
    source: "https://ai.google.dev/gemini-api/docs/pricing#gemini-3.5-flash-lite",
    condition: "storage",
    currency: "USD",
    rates: ["0.3", "2.5", "0.03", "0"]
  },
  {
    provider: "deepseek",
    model: "deepseek-flash",
    source: yb,
    condition: "peak",
    currency: "USD",
    rates: ["0.3", "1.2", "0.006", "0"]
  },
  {
    provider: "deepseek",
    model: "deepseek-flash",
    source: yb,
    condition: "offpeak",
    currency: "USD",
    rates: ["0.15", "0.6", "0.003", "0"]
  }
];
function kw(t) {
  if (!/^\d+(\.\d{1,6})?$/.test(t)) return NaN;
  const [i, r = ""] = t.split("."), l = Number(i + r.padEnd(6, "0"));
  return Number.isSafeInteger(l) ? l : NaN;
}
function QP(t) {
  const [i = NaN, r = NaN, l = NaN, s = NaN] = t.map(kw);
  return {
    inputProviderMicrosPerMillion: i,
    outputProviderMicrosPerMillion: r,
    cacheReadProviderMicrosPerMillion: l,
    cacheWriteProviderMicrosPerMillion: s
  };
}
function WP(t, i) {
  const r = (l) => {
    const s = kw(l);
    if (!Number.isSafeInteger(s) || !Number.isSafeInteger(i) || i <= 0) return NaN;
    const u = Number((BigInt(s) * BigInt(i) + 500000n) / 1000000n);
    return Number.isSafeInteger(u) ? u : NaN;
  };
  return {
    inputCreditUnitsPerMillion: r(t[0] ?? ""),
    outputCreditUnitsPerMillion: Math.max(1, r(t[1] ?? "")),
    cacheReadCreditUnitsPerMillion: r(t[2] ?? ""),
    cacheWriteCreditUnitsPerMillion: r(t[3] ?? "")
  };
}
function JP({
  t,
  provider: i,
  model: r,
  rates: l,
  currency: s,
  apply: u
}) {
  const f = ZP.filter((v) => !r || v.model === r && v.provider === i), [p, g] = m.useState(), b = p && f.includes(p) && s === p.currency && p.rates.every((v, y) => v === l[y]) ? p : void 0;
  if (!f.length) return /* @__PURE__ */ h.jsx("small", { children: t.text("manualPrice") });
  const C = (v) => [v.provider, v.model, v.condition].join("/");
  return /* @__PURE__ */ h.jsxs("div", { className: "pm-field", children: [
    /* @__PURE__ */ h.jsx("span", { children: t.text("ratePreset") }),
    /* @__PURE__ */ h.jsx(
      jn,
      {
        "aria-label": t.text("ratePreset"),
        value: b ? C(b) : "",
        options: [
          { value: "", label: t.text("choosePreset"), disabled: !0 },
          ...f.map((v) => ({ value: C(v), label: [v.model, t.text(v.condition), v.currency + " " + v.rates.join(" / ")].join(" · ") }))
        ],
        onValueChange: (v) => {
          const y = f.find((_) => C(_) === v);
          y && (g(y), u(y));
        }
      }
    ),
    /* @__PURE__ */ h.jsxs("small", { children: [
      t.text("verifiedPrice"),
      " ",
      XP,
      " ",
      b && /* @__PURE__ */ h.jsx("a", { href: b.source, target: "_blank", rel: "noopener noreferrer", children: t.text("officialSource") })
    ] })
  ] });
}
const Lw = (t) => t.hasCapability(No.connections);
async function Hw(t, i, r) {
  const l = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  let u;
  do {
    r.throwIfAborted();
    const f = await Dm(t, i, void 0, r, u);
    for (const p of f.models) l.add(p);
    if (u = f.next, u && (s.has(u) || s.size >= 50)) throw new Error("invalid_cursor");
    u && s.add(u);
  } while (u);
  return [...l].sort();
}
function ez(t, i) {
  const [r, l] = m.useState(), [s, u] = m.useState(!1);
  return m.useEffect(() => {
    if (!i) return;
    const f = new AbortController();
    return kp((p) => Wc(t, p, f.signal, 100), f.signal).then((p) => {
      f.signal.aborted || l(p.filter((g) => g.status === "active"));
    }).catch(() => {
      f.signal.aborted || u(!0);
    }), () => f.abort();
  }, [t, i]), { items: r, failed: s };
}
function tz(t, i) {
  const r = /* @__PURE__ */ new Map();
  for (const l of t) {
    const s = l.routingPolicy, u = (s == null ? void 0 : s.strategy) === "weighted" ? s.targets ?? [] : [l];
    for (const f of [...u, ...(s == null ? void 0 : s.fallbacks) ?? [], ...(s == null ? void 0 : s.overrides) ?? []]) {
      if (zt(f) !== zt(i)) continue;
      const p = r.get(f.upstreamModel) ?? /* @__PURE__ */ new Set();
      p.add(f.pricingRevision), r.set(f.upstreamModel, p);
    }
  }
  return r;
}
function nz({ host: t, connection: i }) {
  var R;
  const r = t.locale === "zh-CN", [l, s] = m.useState(""), [u, f] = m.useState(0), [p, g] = m.useState(!1), b = Gc(t, p ? "routes" : "catalog", 0), [C, v] = m.useState(), y = Gc(t, "connections", 0);
  m.useEffect(() => {
    if (!i) return;
    const E = new AbortController();
    return v(void 0), Hw(t, i, E.signal).then((A) => {
      E.signal.aborted || v({ connection: i, models: A });
    }).catch((A) => {
      E.signal.aborted || v({ connection: i, models: [], error: jb(A, r) });
    }), () => E.abort();
  }, [t, i, u, r]);
  const _ = (C == null ? void 0 : C.connection) === i ? C : void 0, w = tz(y.routes ?? [], i), S = (_ != null && _.error ? [...w.keys()] : (_ == null ? void 0 : _.models) ?? []).filter((E) => E.toLowerCase().includes(l.trim().toLowerCase()));
  return /* @__PURE__ */ h.jsxs("div", { className: "pm-form", children: [
    /* @__PURE__ */ h.jsxs("div", { "data-praxis-tabs": !0, role: "tablist", "aria-label": i.connectionKey, children: [
      /* @__PURE__ */ h.jsx(Ue, { role: "tab", variant: "ghost", "aria-selected": !p, onClick: () => g(!1), children: r ? "模型基础配置" : "Models" }),
      t.hasCapability(No.pricing) && /* @__PURE__ */ h.jsx(Ue, { role: "tab", variant: "ghost", "aria-selected": p, onClick: () => g(!0), children: r ? "计价方案" : "Pricing" })
    ] }),
    /* @__PURE__ */ h.jsxs("section", { className: "pm-workspace", "aria-busy": !_, children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pm-toolbar", children: [
        /* @__PURE__ */ h.jsx(mn, { type: "search", style: { maxWidth: 320 }, placeholder: r ? "搜索供应商模型" : "Search provider models", value: l, onChange: (E) => s(E.target.value) }),
        p && ((R = t.availablePages) == null ? void 0 : R.includes("/models/pricing")) && /* @__PURE__ */ h.jsx(Ue, { onClick: () => {
          var E;
          return (E = t.openModelPage) == null ? void 0 : E.call(t, "/models/pricing");
        }, children: r ? "管理计价方案" : "Manage pricing" }),
        /* @__PURE__ */ h.jsx(Ue, { disabled: !_, onClick: () => f((E) => E + 1), children: r ? "刷新模型" : "Refresh models" })
      ] }),
      (_ == null ? void 0 : _.error) && /* @__PURE__ */ h.jsxs("p", { role: "alert", children: [
        _.error,
        " ",
        r ? "仅显示已被路由引用的模型，当前可用性未知。" : "Showing route references only. Availability unknown."
      ] }),
      y.failed && /* @__PURE__ */ h.jsx("p", { role: "alert", children: r ? "无法加载路由引用。" : "Route references unavailable." }),
      p && b.failed && /* @__PURE__ */ h.jsx("p", { role: "alert", children: r ? "无法读取计价方案。" : "Pricing unavailable." }),
      /* @__PURE__ */ h.jsx("div", { className: "pm-table-shell", "data-praxis-records": !0, children: /* @__PURE__ */ h.jsxs("table", { children: [
        /* @__PURE__ */ h.jsx("thead", { children: /* @__PURE__ */ h.jsxs("tr", { children: [
          /* @__PURE__ */ h.jsx("th", { children: r ? "供应商模型" : "Provider model" }),
          /* @__PURE__ */ h.jsx("th", { children: p ? r ? "已用计价方案" : "Applied prices" : r ? "供应商连接" : "Connection" })
        ] }) }),
        /* @__PURE__ */ h.jsxs("tbody", { children: [
          S.map((E) => /* @__PURE__ */ h.jsxs("tr", { children: [
            /* @__PURE__ */ h.jsxs("td", { children: [
              E,
              !Vc(E) && (r ? "（标识不支持）" : " (unsupported ID)")
            ] }),
            /* @__PURE__ */ h.jsx("td", { children: p ? y.routes ? w.has(E) ? [...w.get(E) ?? []].map((A) => {
              var D;
              const N = (D = b.prices) == null ? void 0 : D.find((j) => j.pricingRevision === A);
              return /* @__PURE__ */ h.jsxs("div", { className: "pm-versioned", children: [
                A,
                N && /* @__PURE__ */ h.jsxs("small", { children: [
                  N.currency,
                  " ",
                  N.inputProviderMicrosPerMillion / 1e6,
                  " / ",
                  N.outputProviderMicrosPerMillion / 1e6,
                  " ",
                  r ? "（输入 / 输出，每百万 Token）" : "per 1M input / output"
                ] })
              ] }, A);
            }) : r ? "未关联" : "Unassigned" : "—" : i.provider + " · " + i.connectionKey })
          ] }, E)),
          !S.length && /* @__PURE__ */ h.jsx("tr", { children: /* @__PURE__ */ h.jsx("td", { colSpan: 2, children: _ ? r ? "没有匹配的模型" : "No matching models" : r ? "正在获取供应商模型…" : "Loading models…" }) })
        ] })
      ] }) })
    ] })
  ] });
}
function iz({ host: t, source: i, t: r, close: l }) {
  return /* @__PURE__ */ h.jsx(Ba, { open: !0, onOpenChange: (s) => {
    s || l();
  }, children: /* @__PURE__ */ h.jsx(Ga, { title: i.connection.connectionKey, description: t.locale === "zh-CN" ? "模型列表由供应商接口提供。请在模型列表中配置调用规则和使用权限。" : "Configure access in Models.", closeLabel: r.text("close"), children: /* @__PURE__ */ h.jsx(nz, { host: t, connection: i.connection }) }) });
}
/**
   * table-core
   *
   * Copyright (c) TanStack
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */
function Oo(t, i) {
  return typeof t == "function" ? t(i) : t;
}
function gn(t, i) {
  return (r) => {
    i.setState((l) => ({
      ...l,
      [t]: Oo(r, l[t])
    }));
  };
}
function bu(t) {
  return t instanceof Function;
}
function oz(t) {
  return Array.isArray(t) && t.every((i) => typeof i == "number");
}
function rz(t, i) {
  const r = [], l = (s) => {
    s.forEach((u) => {
      r.push(u);
      const f = i(u);
      f != null && f.length && l(f);
    });
  };
  return l(t), r;
}
function Te(t, i, r) {
  let l = [], s;
  return (u) => {
    let f;
    r.key && r.debug && (f = Date.now());
    const p = t(u);
    if (!(p.length !== l.length || p.some((C, v) => l[v] !== C)))
      return s;
    l = p;
    let b;
    if (r.key && r.debug && (b = Date.now()), s = i(...p), r == null || r.onChange == null || r.onChange(s), r.key && r.debug && r != null && r.debug()) {
      const C = Math.round((Date.now() - f) * 100) / 100, v = Math.round((Date.now() - b) * 100) / 100, y = v / 16, _ = (w, S) => {
        for (w = String(w); w.length < S; )
          w = " " + w;
        return w;
      };
      console.info(`%c⏱ ${_(v, 5)} /${_(C, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * y, 120))}deg 100% 31%);`, r == null ? void 0 : r.key);
    }
    return s;
  };
}
function Me(t, i, r, l) {
  return {
    debug: () => {
      var s;
      return (s = t == null ? void 0 : t.debugAll) != null ? s : t[i];
    },
    key: !1,
    onChange: l
  };
}
function lz(t, i, r, l) {
  const s = () => {
    var f;
    return (f = u.getValue()) != null ? f : t.options.renderFallbackValue;
  }, u = {
    id: `${i.id}_${r.id}`,
    row: i,
    column: r,
    getValue: () => i.getValue(l),
    renderValue: s,
    getContext: Te(() => [t, r, i, u], (f, p, g, b) => ({
      table: f,
      column: p,
      row: g,
      cell: b,
      getValue: b.getValue,
      renderValue: b.renderValue
    }), Me(t.options, "debugCells"))
  };
  return t._features.forEach((f) => {
    f.createCell == null || f.createCell(u, r, i, t);
  }, {}), u;
}
function az(t, i, r, l) {
  var s, u;
  const p = {
    ...t._getDefaultColumnDef(),
    ...i
  }, g = p.accessorKey;
  let b = (s = (u = p.id) != null ? u : g ? typeof String.prototype.replaceAll == "function" ? g.replaceAll(".", "_") : g.replace(/\./g, "_") : void 0) != null ? s : typeof p.header == "string" ? p.header : void 0, C;
  if (p.accessorFn ? C = p.accessorFn : g && (g.includes(".") ? C = (y) => {
    let _ = y;
    for (const S of g.split(".")) {
      var w;
      _ = (w = _) == null ? void 0 : w[S];
    }
    return _;
  } : C = (y) => y[p.accessorKey]), !b)
    throw new Error();
  let v = {
    id: `${String(b)}`,
    accessorFn: C,
    parent: l,
    depth: r,
    columnDef: p,
    columns: [],
    getFlatColumns: Te(() => [!0], () => {
      var y;
      return [v, ...(y = v.columns) == null ? void 0 : y.flatMap((_) => _.getFlatColumns())];
    }, Me(t.options, "debugColumns")),
    getLeafColumns: Te(() => [t._getOrderColumnsFn()], (y) => {
      var _;
      if ((_ = v.columns) != null && _.length) {
        let w = v.columns.flatMap((S) => S.getLeafColumns());
        return y(w);
      }
      return [v];
    }, Me(t.options, "debugColumns"))
  };
  for (const y of t._features)
    y.createColumn == null || y.createColumn(v, t);
  return v;
}
const kt = "debugHeaders";
function xb(t, i, r) {
  var l;
  let u = {
    id: (l = r.id) != null ? l : i.id,
    column: i,
    index: r.index,
    isPlaceholder: !!r.isPlaceholder,
    placeholderId: r.placeholderId,
    depth: r.depth,
    subHeaders: [],
    colSpan: 0,
    rowSpan: 0,
    headerGroup: null,
    getLeafHeaders: () => {
      const f = [], p = (g) => {
        g.subHeaders && g.subHeaders.length && g.subHeaders.map(p), f.push(g);
      };
      return p(u), f;
    },
    getContext: () => ({
      table: t,
      header: u,
      column: i
    })
  };
  return t._features.forEach((f) => {
    f.createHeader == null || f.createHeader(u, t);
  }), u;
}
const sz = {
  createTable: (t) => {
    t.getHeaderGroups = Te(() => [t.getAllColumns(), t.getVisibleLeafColumns(), t.getState().columnPinning.left, t.getState().columnPinning.right], (i, r, l, s) => {
      var u, f;
      const p = (u = l == null ? void 0 : l.map((v) => r.find((y) => y.id === v)).filter(Boolean)) != null ? u : [], g = (f = s == null ? void 0 : s.map((v) => r.find((y) => y.id === v)).filter(Boolean)) != null ? f : [], b = r.filter((v) => !(l != null && l.includes(v.id)) && !(s != null && s.includes(v.id)));
      return Ac(i, [...p, ...b, ...g], t);
    }, Me(t.options, kt)), t.getCenterHeaderGroups = Te(() => [t.getAllColumns(), t.getVisibleLeafColumns(), t.getState().columnPinning.left, t.getState().columnPinning.right], (i, r, l, s) => (r = r.filter((u) => !(l != null && l.includes(u.id)) && !(s != null && s.includes(u.id))), Ac(i, r, t, "center")), Me(t.options, kt)), t.getLeftHeaderGroups = Te(() => [t.getAllColumns(), t.getVisibleLeafColumns(), t.getState().columnPinning.left], (i, r, l) => {
      var s;
      const u = (s = l == null ? void 0 : l.map((f) => r.find((p) => p.id === f)).filter(Boolean)) != null ? s : [];
      return Ac(i, u, t, "left");
    }, Me(t.options, kt)), t.getRightHeaderGroups = Te(() => [t.getAllColumns(), t.getVisibleLeafColumns(), t.getState().columnPinning.right], (i, r, l) => {
      var s;
      const u = (s = l == null ? void 0 : l.map((f) => r.find((p) => p.id === f)).filter(Boolean)) != null ? s : [];
      return Ac(i, u, t, "right");
    }, Me(t.options, kt)), t.getFooterGroups = Te(() => [t.getHeaderGroups()], (i) => [...i].reverse(), Me(t.options, kt)), t.getLeftFooterGroups = Te(() => [t.getLeftHeaderGroups()], (i) => [...i].reverse(), Me(t.options, kt)), t.getCenterFooterGroups = Te(() => [t.getCenterHeaderGroups()], (i) => [...i].reverse(), Me(t.options, kt)), t.getRightFooterGroups = Te(() => [t.getRightHeaderGroups()], (i) => [...i].reverse(), Me(t.options, kt)), t.getFlatHeaders = Te(() => [t.getHeaderGroups()], (i) => i.map((r) => r.headers).flat(), Me(t.options, kt)), t.getLeftFlatHeaders = Te(() => [t.getLeftHeaderGroups()], (i) => i.map((r) => r.headers).flat(), Me(t.options, kt)), t.getCenterFlatHeaders = Te(() => [t.getCenterHeaderGroups()], (i) => i.map((r) => r.headers).flat(), Me(t.options, kt)), t.getRightFlatHeaders = Te(() => [t.getRightHeaderGroups()], (i) => i.map((r) => r.headers).flat(), Me(t.options, kt)), t.getCenterLeafHeaders = Te(() => [t.getCenterFlatHeaders()], (i) => i.filter((r) => {
      var l;
      return !((l = r.subHeaders) != null && l.length);
    }), Me(t.options, kt)), t.getLeftLeafHeaders = Te(() => [t.getLeftFlatHeaders()], (i) => i.filter((r) => {
      var l;
      return !((l = r.subHeaders) != null && l.length);
    }), Me(t.options, kt)), t.getRightLeafHeaders = Te(() => [t.getRightFlatHeaders()], (i) => i.filter((r) => {
      var l;
      return !((l = r.subHeaders) != null && l.length);
    }), Me(t.options, kt)), t.getLeafHeaders = Te(() => [t.getLeftHeaderGroups(), t.getCenterHeaderGroups(), t.getRightHeaderGroups()], (i, r, l) => {
      var s, u, f, p, g, b;
      return [...(s = (u = i[0]) == null ? void 0 : u.headers) != null ? s : [], ...(f = (p = r[0]) == null ? void 0 : p.headers) != null ? f : [], ...(g = (b = l[0]) == null ? void 0 : b.headers) != null ? g : []].map((C) => C.getLeafHeaders()).flat();
    }, Me(t.options, kt));
  }
};
function Ac(t, i, r, l) {
  var s, u;
  let f = 0;
  const p = function(y, _) {
    _ === void 0 && (_ = 1), f = Math.max(f, _), y.filter((w) => w.getIsVisible()).forEach((w) => {
      var S;
      (S = w.columns) != null && S.length && p(w.columns, _ + 1);
    }, 0);
  };
  p(t);
  let g = [];
  const b = (y, _) => {
    const w = {
      depth: _,
      id: [l, `${_}`].filter(Boolean).join("_"),
      headers: []
    }, S = [];
    y.forEach((R) => {
      const E = [...S].reverse()[0], A = R.column.depth === w.depth;
      let N, D = !1;
      if (A && R.column.parent ? N = R.column.parent : (N = R.column, D = !0), E && (E == null ? void 0 : E.column) === N)
        E.subHeaders.push(R);
      else {
        const j = xb(r, N, {
          id: [l, _, N.id, R == null ? void 0 : R.id].filter(Boolean).join("_"),
          isPlaceholder: D,
          placeholderId: D ? `${S.filter((P) => P.column === N).length}` : void 0,
          depth: _,
          index: S.length
        });
        j.subHeaders.push(R), S.push(j);
      }
      w.headers.push(R), R.headerGroup = w;
    }), g.push(w), _ > 0 && b(S, _ - 1);
  }, C = i.map((y, _) => xb(r, y, {
    depth: f,
    index: _
  }));
  b(C, f - 1), g.reverse();
  const v = (y) => y.filter((w) => w.column.getIsVisible()).map((w) => {
    let S = 0, R = 0, E = [0];
    w.subHeaders && w.subHeaders.length ? (E = [], v(w.subHeaders).forEach((N) => {
      let {
        colSpan: D,
        rowSpan: j
      } = N;
      S += D, E.push(j);
    })) : S = 1;
    const A = Math.min(...E);
    return R = R + A, w.colSpan = S, w.rowSpan = R, {
      colSpan: S,
      rowSpan: R
    };
  });
  return v((s = (u = g[0]) == null ? void 0 : u.headers) != null ? s : []), g;
}
const cz = (t, i, r, l, s, u, f) => {
  let p = {
    id: i,
    index: l,
    original: r,
    depth: s,
    parentId: f,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (g) => {
      if (p._valuesCache.hasOwnProperty(g))
        return p._valuesCache[g];
      const b = t.getColumn(g);
      if (b != null && b.accessorFn)
        return p._valuesCache[g] = b.accessorFn(p.original, l), p._valuesCache[g];
    },
    getUniqueValues: (g) => {
      if (p._uniqueValuesCache.hasOwnProperty(g))
        return p._uniqueValuesCache[g];
      const b = t.getColumn(g);
      if (b != null && b.accessorFn)
        return b.columnDef.getUniqueValues ? (p._uniqueValuesCache[g] = b.columnDef.getUniqueValues(p.original, l), p._uniqueValuesCache[g]) : (p._uniqueValuesCache[g] = [p.getValue(g)], p._uniqueValuesCache[g]);
    },
    renderValue: (g) => {
      var b;
      return (b = p.getValue(g)) != null ? b : t.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => rz(p.subRows, (g) => g.subRows),
    getParentRow: () => p.parentId ? t.getRow(p.parentId, !0) : void 0,
    getParentRows: () => {
      let g = [], b = p;
      for (; ; ) {
        const C = b.getParentRow();
        if (!C) break;
        g.push(C), b = C;
      }
      return g.reverse();
    },
    getAllCells: Te(() => [t.getAllLeafColumns()], (g) => g.map((b) => lz(t, p, b, b.id)), Me(t.options, "debugRows")),
    _getAllCellsByColumnId: Te(() => [p.getAllCells()], (g) => g.reduce((b, C) => (b[C.column.id] = C, b), {}), Me(t.options, "debugRows"))
  };
  for (let g = 0; g < t._features.length; g++) {
    const b = t._features[g];
    b == null || b.createRow == null || b.createRow(p, t);
  }
  return p;
}, uz = {
  createColumn: (t, i) => {
    t._getFacetedRowModel = i.options.getFacetedRowModel && i.options.getFacetedRowModel(i, t.id), t.getFacetedRowModel = () => t._getFacetedRowModel ? t._getFacetedRowModel() : i.getPreFilteredRowModel(), t._getFacetedUniqueValues = i.options.getFacetedUniqueValues && i.options.getFacetedUniqueValues(i, t.id), t.getFacetedUniqueValues = () => t._getFacetedUniqueValues ? t._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), t._getFacetedMinMaxValues = i.options.getFacetedMinMaxValues && i.options.getFacetedMinMaxValues(i, t.id), t.getFacetedMinMaxValues = () => {
      if (t._getFacetedMinMaxValues)
        return t._getFacetedMinMaxValues();
    };
  }
}, Vw = (t, i, r) => {
  var l, s;
  const u = r == null || (l = r.toString()) == null ? void 0 : l.toLowerCase();
  return !!(!((s = t.getValue(i)) == null || (s = s.toString()) == null || (s = s.toLowerCase()) == null) && s.includes(u));
};
Vw.autoRemove = (t) => Bn(t);
const Bw = (t, i, r) => {
  var l;
  return !!(!((l = t.getValue(i)) == null || (l = l.toString()) == null) && l.includes(r));
};
Bw.autoRemove = (t) => Bn(t);
const Gw = (t, i, r) => {
  var l;
  return ((l = t.getValue(i)) == null || (l = l.toString()) == null ? void 0 : l.toLowerCase()) === (r == null ? void 0 : r.toLowerCase());
};
Gw.autoRemove = (t) => Bn(t);
const Fw = (t, i, r) => {
  var l;
  return (l = t.getValue(i)) == null ? void 0 : l.includes(r);
};
Fw.autoRemove = (t) => Bn(t);
const qw = (t, i, r) => !r.some((l) => {
  var s;
  return !((s = t.getValue(i)) != null && s.includes(l));
});
qw.autoRemove = (t) => Bn(t) || !(t != null && t.length);
const Kw = (t, i, r) => r.some((l) => {
  var s;
  return (s = t.getValue(i)) == null ? void 0 : s.includes(l);
});
Kw.autoRemove = (t) => Bn(t) || !(t != null && t.length);
const Yw = (t, i, r) => t.getValue(i) === r;
Yw.autoRemove = (t) => Bn(t);
const Xw = (t, i, r) => t.getValue(i) == r;
Xw.autoRemove = (t) => Bn(t);
const Og = (t, i, r) => {
  let [l, s] = r;
  const u = t.getValue(i);
  return u >= l && u <= s;
};
Og.resolveFilterValue = (t) => {
  let [i, r] = t, l = typeof i != "number" ? parseFloat(i) : i, s = typeof r != "number" ? parseFloat(r) : r, u = i === null || Number.isNaN(l) ? -1 / 0 : l, f = r === null || Number.isNaN(s) ? 1 / 0 : s;
  if (u > f) {
    const p = u;
    u = f, f = p;
  }
  return [u, f];
};
Og.autoRemove = (t) => Bn(t) || Bn(t[0]) && Bn(t[1]);
const Ui = {
  includesString: Vw,
  includesStringSensitive: Bw,
  equalsString: Gw,
  arrIncludes: Fw,
  arrIncludesAll: qw,
  arrIncludesSome: Kw,
  equals: Yw,
  weakEquals: Xw,
  inNumberRange: Og
};
function Bn(t) {
  return t == null || t === "";
}
const dz = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (t) => ({
    columnFilters: [],
    ...t
  }),
  getDefaultOptions: (t) => ({
    onColumnFiltersChange: gn("columnFilters", t),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (t, i) => {
    t.getAutoFilterFn = () => {
      const r = i.getCoreRowModel().flatRows[0], l = r == null ? void 0 : r.getValue(t.id);
      return typeof l == "string" ? Ui.includesString : typeof l == "number" ? Ui.inNumberRange : typeof l == "boolean" || l !== null && typeof l == "object" ? Ui.equals : Array.isArray(l) ? Ui.arrIncludes : Ui.weakEquals;
    }, t.getFilterFn = () => {
      var r, l;
      return bu(t.columnDef.filterFn) ? t.columnDef.filterFn : t.columnDef.filterFn === "auto" ? t.getAutoFilterFn() : (
        // @ts-ignore
        (r = (l = i.options.filterFns) == null ? void 0 : l[t.columnDef.filterFn]) != null ? r : Ui[t.columnDef.filterFn]
      );
    }, t.getCanFilter = () => {
      var r, l, s;
      return ((r = t.columnDef.enableColumnFilter) != null ? r : !0) && ((l = i.options.enableColumnFilters) != null ? l : !0) && ((s = i.options.enableFilters) != null ? s : !0) && !!t.accessorFn;
    }, t.getIsFiltered = () => t.getFilterIndex() > -1, t.getFilterValue = () => {
      var r;
      return (r = i.getState().columnFilters) == null || (r = r.find((l) => l.id === t.id)) == null ? void 0 : r.value;
    }, t.getFilterIndex = () => {
      var r, l;
      return (r = (l = i.getState().columnFilters) == null ? void 0 : l.findIndex((s) => s.id === t.id)) != null ? r : -1;
    }, t.setFilterValue = (r) => {
      i.setColumnFilters((l) => {
        const s = t.getFilterFn(), u = l == null ? void 0 : l.find((C) => C.id === t.id), f = Oo(r, u ? u.value : void 0);
        if (bb(s, f, t)) {
          var p;
          return (p = l == null ? void 0 : l.filter((C) => C.id !== t.id)) != null ? p : [];
        }
        const g = {
          id: t.id,
          value: f
        };
        if (u) {
          var b;
          return (b = l == null ? void 0 : l.map((C) => C.id === t.id ? g : C)) != null ? b : [];
        }
        return l != null && l.length ? [...l, g] : [g];
      });
    };
  },
  createRow: (t, i) => {
    t.columnFilters = {}, t.columnFiltersMeta = {};
  },
  createTable: (t) => {
    t.setColumnFilters = (i) => {
      const r = t.getAllLeafColumns(), l = (s) => {
        var u;
        return (u = Oo(i, s)) == null ? void 0 : u.filter((f) => {
          const p = r.find((g) => g.id === f.id);
          if (p) {
            const g = p.getFilterFn();
            if (bb(g, f.value, p))
              return !1;
          }
          return !0;
        });
      };
      t.options.onColumnFiltersChange == null || t.options.onColumnFiltersChange(l);
    }, t.resetColumnFilters = (i) => {
      var r, l;
      t.setColumnFilters(i ? [] : (r = (l = t.initialState) == null ? void 0 : l.columnFilters) != null ? r : []);
    }, t.getPreFilteredRowModel = () => t.getCoreRowModel(), t.getFilteredRowModel = () => (!t._getFilteredRowModel && t.options.getFilteredRowModel && (t._getFilteredRowModel = t.options.getFilteredRowModel(t)), t.options.manualFiltering || !t._getFilteredRowModel ? t.getPreFilteredRowModel() : t._getFilteredRowModel());
  }
};
function bb(t, i, r) {
  return (t && t.autoRemove ? t.autoRemove(i, r) : !1) || typeof i > "u" || typeof i == "string" && !i;
}
const fz = (t, i, r) => r.reduce((l, s) => {
  const u = s.getValue(t);
  return l + (typeof u == "number" ? u : 0);
}, 0), pz = (t, i, r) => {
  let l;
  return r.forEach((s) => {
    const u = s.getValue(t);
    u != null && (l > u || l === void 0 && u >= u) && (l = u);
  }), l;
}, mz = (t, i, r) => {
  let l;
  return r.forEach((s) => {
    const u = s.getValue(t);
    u != null && (l < u || l === void 0 && u >= u) && (l = u);
  }), l;
}, gz = (t, i, r) => {
  let l, s;
  return r.forEach((u) => {
    const f = u.getValue(t);
    f != null && (l === void 0 ? f >= f && (l = s = f) : (l > f && (l = f), s < f && (s = f)));
  }), [l, s];
}, hz = (t, i) => {
  let r = 0, l = 0;
  if (i.forEach((s) => {
    let u = s.getValue(t);
    u != null && (u = +u) >= u && (++r, l += u);
  }), r) return l / r;
}, vz = (t, i) => {
  if (!i.length)
    return;
  const r = i.map((u) => u.getValue(t));
  if (!oz(r))
    return;
  if (r.length === 1)
    return r[0];
  const l = Math.floor(r.length / 2), s = r.sort((u, f) => u - f);
  return r.length % 2 !== 0 ? s[l] : (s[l - 1] + s[l]) / 2;
}, yz = (t, i) => Array.from(new Set(i.map((r) => r.getValue(t))).values()), xz = (t, i) => new Set(i.map((r) => r.getValue(t))).size, bz = (t, i) => i.length, Mp = {
  sum: fz,
  min: pz,
  max: mz,
  extent: gz,
  mean: hz,
  median: vz,
  unique: yz,
  uniqueCount: xz,
  count: bz
}, Sz = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (t) => {
      var i, r;
      return (i = (r = t.getValue()) == null || r.toString == null ? void 0 : r.toString()) != null ? i : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (t) => ({
    grouping: [],
    ...t
  }),
  getDefaultOptions: (t) => ({
    onGroupingChange: gn("grouping", t),
    groupedColumnMode: "reorder"
  }),
  createColumn: (t, i) => {
    t.toggleGrouping = () => {
      i.setGrouping((r) => r != null && r.includes(t.id) ? r.filter((l) => l !== t.id) : [...r ?? [], t.id]);
    }, t.getCanGroup = () => {
      var r, l;
      return ((r = t.columnDef.enableGrouping) != null ? r : !0) && ((l = i.options.enableGrouping) != null ? l : !0) && (!!t.accessorFn || !!t.columnDef.getGroupingValue);
    }, t.getIsGrouped = () => {
      var r;
      return (r = i.getState().grouping) == null ? void 0 : r.includes(t.id);
    }, t.getGroupedIndex = () => {
      var r;
      return (r = i.getState().grouping) == null ? void 0 : r.indexOf(t.id);
    }, t.getToggleGroupingHandler = () => {
      const r = t.getCanGroup();
      return () => {
        r && t.toggleGrouping();
      };
    }, t.getAutoAggregationFn = () => {
      const r = i.getCoreRowModel().flatRows[0], l = r == null ? void 0 : r.getValue(t.id);
      if (typeof l == "number")
        return Mp.sum;
      if (Object.prototype.toString.call(l) === "[object Date]")
        return Mp.extent;
    }, t.getAggregationFn = () => {
      var r, l;
      if (!t)
        throw new Error();
      return bu(t.columnDef.aggregationFn) ? t.columnDef.aggregationFn : t.columnDef.aggregationFn === "auto" ? t.getAutoAggregationFn() : (r = (l = i.options.aggregationFns) == null ? void 0 : l[t.columnDef.aggregationFn]) != null ? r : Mp[t.columnDef.aggregationFn];
    };
  },
  createTable: (t) => {
    t.setGrouping = (i) => t.options.onGroupingChange == null ? void 0 : t.options.onGroupingChange(i), t.resetGrouping = (i) => {
      var r, l;
      t.setGrouping(i ? [] : (r = (l = t.initialState) == null ? void 0 : l.grouping) != null ? r : []);
    }, t.getPreGroupedRowModel = () => t.getFilteredRowModel(), t.getGroupedRowModel = () => (!t._getGroupedRowModel && t.options.getGroupedRowModel && (t._getGroupedRowModel = t.options.getGroupedRowModel(t)), t.options.manualGrouping || !t._getGroupedRowModel ? t.getPreGroupedRowModel() : t._getGroupedRowModel());
  },
  createRow: (t, i) => {
    t.getIsGrouped = () => !!t.groupingColumnId, t.getGroupingValue = (r) => {
      if (t._groupingValuesCache.hasOwnProperty(r))
        return t._groupingValuesCache[r];
      const l = i.getColumn(r);
      return l != null && l.columnDef.getGroupingValue ? (t._groupingValuesCache[r] = l.columnDef.getGroupingValue(t.original), t._groupingValuesCache[r]) : t.getValue(r);
    }, t._groupingValuesCache = {};
  },
  createCell: (t, i, r, l) => {
    t.getIsGrouped = () => i.getIsGrouped() && i.id === r.groupingColumnId, t.getIsPlaceholder = () => !t.getIsGrouped() && i.getIsGrouped(), t.getIsAggregated = () => {
      var s;
      return !t.getIsGrouped() && !t.getIsPlaceholder() && !!((s = r.subRows) != null && s.length);
    };
  }
};
function Cz(t, i, r) {
  if (!(i != null && i.length) || !r)
    return t;
  const l = t.filter((u) => !i.includes(u.id));
  return r === "remove" ? l : [...i.map((u) => t.find((f) => f.id === u)).filter(Boolean), ...l];
}
const _z = {
  getInitialState: (t) => ({
    columnOrder: [],
    ...t
  }),
  getDefaultOptions: (t) => ({
    onColumnOrderChange: gn("columnOrder", t)
  }),
  createColumn: (t, i) => {
    t.getIndex = Te((r) => [Ea(i, r)], (r) => r.findIndex((l) => l.id === t.id), Me(i.options, "debugColumns")), t.getIsFirstColumn = (r) => {
      var l;
      return ((l = Ea(i, r)[0]) == null ? void 0 : l.id) === t.id;
    }, t.getIsLastColumn = (r) => {
      var l;
      const s = Ea(i, r);
      return ((l = s[s.length - 1]) == null ? void 0 : l.id) === t.id;
    };
  },
  createTable: (t) => {
    t.setColumnOrder = (i) => t.options.onColumnOrderChange == null ? void 0 : t.options.onColumnOrderChange(i), t.resetColumnOrder = (i) => {
      var r;
      t.setColumnOrder(i ? [] : (r = t.initialState.columnOrder) != null ? r : []);
    }, t._getOrderColumnsFn = Te(() => [t.getState().columnOrder, t.getState().grouping, t.options.groupedColumnMode], (i, r, l) => (s) => {
      let u = [];
      if (!(i != null && i.length))
        u = s;
      else {
        const f = [...i], p = [...s];
        for (; p.length && f.length; ) {
          const g = f.shift(), b = p.findIndex((C) => C.id === g);
          b > -1 && u.push(p.splice(b, 1)[0]);
        }
        u = [...u, ...p];
      }
      return Cz(u, r, l);
    }, Me(t.options, "debugTable"));
  }
}, Op = () => ({
  left: [],
  right: []
}), wz = {
  getInitialState: (t) => ({
    columnPinning: Op(),
    ...t
  }),
  getDefaultOptions: (t) => ({
    onColumnPinningChange: gn("columnPinning", t)
  }),
  createColumn: (t, i) => {
    t.pin = (r) => {
      const l = t.getLeafColumns().map((s) => s.id).filter(Boolean);
      i.setColumnPinning((s) => {
        var u, f;
        if (r === "right") {
          var p, g;
          return {
            left: ((p = s == null ? void 0 : s.left) != null ? p : []).filter((v) => !(l != null && l.includes(v))),
            right: [...((g = s == null ? void 0 : s.right) != null ? g : []).filter((v) => !(l != null && l.includes(v))), ...l]
          };
        }
        if (r === "left") {
          var b, C;
          return {
            left: [...((b = s == null ? void 0 : s.left) != null ? b : []).filter((v) => !(l != null && l.includes(v))), ...l],
            right: ((C = s == null ? void 0 : s.right) != null ? C : []).filter((v) => !(l != null && l.includes(v)))
          };
        }
        return {
          left: ((u = s == null ? void 0 : s.left) != null ? u : []).filter((v) => !(l != null && l.includes(v))),
          right: ((f = s == null ? void 0 : s.right) != null ? f : []).filter((v) => !(l != null && l.includes(v)))
        };
      });
    }, t.getCanPin = () => t.getLeafColumns().some((l) => {
      var s, u, f;
      return ((s = l.columnDef.enablePinning) != null ? s : !0) && ((u = (f = i.options.enableColumnPinning) != null ? f : i.options.enablePinning) != null ? u : !0);
    }), t.getIsPinned = () => {
      const r = t.getLeafColumns().map((p) => p.id), {
        left: l,
        right: s
      } = i.getState().columnPinning, u = r.some((p) => l == null ? void 0 : l.includes(p)), f = r.some((p) => s == null ? void 0 : s.includes(p));
      return u ? "left" : f ? "right" : !1;
    }, t.getPinnedIndex = () => {
      var r, l;
      const s = t.getIsPinned();
      return s ? (r = (l = i.getState().columnPinning) == null || (l = l[s]) == null ? void 0 : l.indexOf(t.id)) != null ? r : -1 : 0;
    };
  },
  createRow: (t, i) => {
    t.getCenterVisibleCells = Te(() => [t._getAllVisibleCells(), i.getState().columnPinning.left, i.getState().columnPinning.right], (r, l, s) => {
      const u = [...l ?? [], ...s ?? []];
      return r.filter((f) => !u.includes(f.column.id));
    }, Me(i.options, "debugRows")), t.getLeftVisibleCells = Te(() => [t._getAllVisibleCells(), i.getState().columnPinning.left], (r, l) => (l ?? []).map((u) => r.find((f) => f.column.id === u)).filter(Boolean).map((u) => ({
      ...u,
      position: "left"
    })), Me(i.options, "debugRows")), t.getRightVisibleCells = Te(() => [t._getAllVisibleCells(), i.getState().columnPinning.right], (r, l) => (l ?? []).map((u) => r.find((f) => f.column.id === u)).filter(Boolean).map((u) => ({
      ...u,
      position: "right"
    })), Me(i.options, "debugRows"));
  },
  createTable: (t) => {
    t.setColumnPinning = (i) => t.options.onColumnPinningChange == null ? void 0 : t.options.onColumnPinningChange(i), t.resetColumnPinning = (i) => {
      var r, l;
      return t.setColumnPinning(i ? Op() : (r = (l = t.initialState) == null ? void 0 : l.columnPinning) != null ? r : Op());
    }, t.getIsSomeColumnsPinned = (i) => {
      var r;
      const l = t.getState().columnPinning;
      if (!i) {
        var s, u;
        return !!((s = l.left) != null && s.length || (u = l.right) != null && u.length);
      }
      return !!((r = l[i]) != null && r.length);
    }, t.getLeftLeafColumns = Te(() => [t.getAllLeafColumns(), t.getState().columnPinning.left], (i, r) => (r ?? []).map((l) => i.find((s) => s.id === l)).filter(Boolean), Me(t.options, "debugColumns")), t.getRightLeafColumns = Te(() => [t.getAllLeafColumns(), t.getState().columnPinning.right], (i, r) => (r ?? []).map((l) => i.find((s) => s.id === l)).filter(Boolean), Me(t.options, "debugColumns")), t.getCenterLeafColumns = Te(() => [t.getAllLeafColumns(), t.getState().columnPinning.left, t.getState().columnPinning.right], (i, r, l) => {
      const s = [...r ?? [], ...l ?? []];
      return i.filter((u) => !s.includes(u.id));
    }, Me(t.options, "debugColumns"));
  }
};
function Rz(t) {
  return t || (typeof document < "u" ? document : null);
}
const Nc = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, Dp = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), Ez = {
  getDefaultColumnDef: () => Nc,
  getInitialState: (t) => ({
    columnSizing: {},
    columnSizingInfo: Dp(),
    ...t
  }),
  getDefaultOptions: (t) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: gn("columnSizing", t),
    onColumnSizingInfoChange: gn("columnSizingInfo", t)
  }),
  createColumn: (t, i) => {
    t.getSize = () => {
      var r, l, s;
      const u = i.getState().columnSizing[t.id];
      return Math.min(Math.max((r = t.columnDef.minSize) != null ? r : Nc.minSize, (l = u ?? t.columnDef.size) != null ? l : Nc.size), (s = t.columnDef.maxSize) != null ? s : Nc.maxSize);
    }, t.getStart = Te((r) => [r, Ea(i, r), i.getState().columnSizing], (r, l) => l.slice(0, t.getIndex(r)).reduce((s, u) => s + u.getSize(), 0), Me(i.options, "debugColumns")), t.getAfter = Te((r) => [r, Ea(i, r), i.getState().columnSizing], (r, l) => l.slice(t.getIndex(r) + 1).reduce((s, u) => s + u.getSize(), 0), Me(i.options, "debugColumns")), t.resetSize = () => {
      i.setColumnSizing((r) => {
        let {
          [t.id]: l,
          ...s
        } = r;
        return s;
      });
    }, t.getCanResize = () => {
      var r, l;
      return ((r = t.columnDef.enableResizing) != null ? r : !0) && ((l = i.options.enableColumnResizing) != null ? l : !0);
    }, t.getIsResizing = () => i.getState().columnSizingInfo.isResizingColumn === t.id;
  },
  createHeader: (t, i) => {
    t.getSize = () => {
      let r = 0;
      const l = (s) => {
        if (s.subHeaders.length)
          s.subHeaders.forEach(l);
        else {
          var u;
          r += (u = s.column.getSize()) != null ? u : 0;
        }
      };
      return l(t), r;
    }, t.getStart = () => {
      if (t.index > 0) {
        const r = t.headerGroup.headers[t.index - 1];
        return r.getStart() + r.getSize();
      }
      return 0;
    }, t.getResizeHandler = (r) => {
      const l = i.getColumn(t.column.id), s = l == null ? void 0 : l.getCanResize();
      return (u) => {
        if (!l || !s || (u.persist == null || u.persist(), Ap(u) && u.touches && u.touches.length > 1))
          return;
        const f = t.getSize(), p = t ? t.getLeafHeaders().map((E) => [E.column.id, E.column.getSize()]) : [[l.id, l.getSize()]], g = Ap(u) ? Math.round(u.touches[0].clientX) : u.clientX, b = {}, C = (E, A) => {
          typeof A == "number" && (i.setColumnSizingInfo((N) => {
            var D, j;
            const P = i.options.columnResizeDirection === "rtl" ? -1 : 1, $ = (A - ((D = N == null ? void 0 : N.startOffset) != null ? D : 0)) * P, G = Math.max($ / ((j = N == null ? void 0 : N.startSize) != null ? j : 0), -0.999999);
            return N.columnSizingStart.forEach((W) => {
              let [Q, re] = W;
              b[Q] = Math.round(Math.max(re + re * G, 0) * 100) / 100;
            }), {
              ...N,
              deltaOffset: $,
              deltaPercentage: G
            };
          }), (i.options.columnResizeMode === "onChange" || E === "end") && i.setColumnSizing((N) => ({
            ...N,
            ...b
          })));
        }, v = (E) => C("move", E), y = (E) => {
          C("end", E), i.setColumnSizingInfo((A) => ({
            ...A,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, _ = Rz(r), w = {
          moveHandler: (E) => v(E.clientX),
          upHandler: (E) => {
            _ == null || _.removeEventListener("mousemove", w.moveHandler), _ == null || _.removeEventListener("mouseup", w.upHandler), y(E.clientX);
          }
        }, S = {
          moveHandler: (E) => (E.cancelable && (E.preventDefault(), E.stopPropagation()), v(E.touches[0].clientX), !1),
          upHandler: (E) => {
            var A;
            _ == null || _.removeEventListener("touchmove", S.moveHandler), _ == null || _.removeEventListener("touchend", S.upHandler), E.cancelable && (E.preventDefault(), E.stopPropagation()), y((A = E.touches[0]) == null ? void 0 : A.clientX);
          }
        }, R = Tz() ? {
          passive: !1
        } : !1;
        Ap(u) ? (_ == null || _.addEventListener("touchmove", S.moveHandler, R), _ == null || _.addEventListener("touchend", S.upHandler, R)) : (_ == null || _.addEventListener("mousemove", w.moveHandler, R), _ == null || _.addEventListener("mouseup", w.upHandler, R)), i.setColumnSizingInfo((E) => ({
          ...E,
          startOffset: g,
          startSize: f,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart: p,
          isResizingColumn: l.id
        }));
      };
    };
  },
  createTable: (t) => {
    t.setColumnSizing = (i) => t.options.onColumnSizingChange == null ? void 0 : t.options.onColumnSizingChange(i), t.setColumnSizingInfo = (i) => t.options.onColumnSizingInfoChange == null ? void 0 : t.options.onColumnSizingInfoChange(i), t.resetColumnSizing = (i) => {
      var r;
      t.setColumnSizing(i ? {} : (r = t.initialState.columnSizing) != null ? r : {});
    }, t.resetHeaderSizeInfo = (i) => {
      var r;
      t.setColumnSizingInfo(i ? Dp() : (r = t.initialState.columnSizingInfo) != null ? r : Dp());
    }, t.getTotalSize = () => {
      var i, r;
      return (i = (r = t.getHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((l, s) => l + s.getSize(), 0)) != null ? i : 0;
    }, t.getLeftTotalSize = () => {
      var i, r;
      return (i = (r = t.getLeftHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((l, s) => l + s.getSize(), 0)) != null ? i : 0;
    }, t.getCenterTotalSize = () => {
      var i, r;
      return (i = (r = t.getCenterHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((l, s) => l + s.getSize(), 0)) != null ? i : 0;
    }, t.getRightTotalSize = () => {
      var i, r;
      return (i = (r = t.getRightHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((l, s) => l + s.getSize(), 0)) != null ? i : 0;
    };
  }
};
let jc = null;
function Tz() {
  if (typeof jc == "boolean") return jc;
  let t = !1;
  try {
    const i = {
      get passive() {
        return t = !0, !1;
      }
    }, r = () => {
    };
    window.addEventListener("test", r, i), window.removeEventListener("test", r);
  } catch {
    t = !1;
  }
  return jc = t, jc;
}
function Ap(t) {
  return t.type === "touchstart";
}
const Mz = {
  getInitialState: (t) => ({
    columnVisibility: {},
    ...t
  }),
  getDefaultOptions: (t) => ({
    onColumnVisibilityChange: gn("columnVisibility", t)
  }),
  createColumn: (t, i) => {
    t.toggleVisibility = (r) => {
      t.getCanHide() && i.setColumnVisibility((l) => ({
        ...l,
        [t.id]: r ?? !t.getIsVisible()
      }));
    }, t.getIsVisible = () => {
      var r, l;
      const s = t.columns;
      return (r = s.length ? s.some((u) => u.getIsVisible()) : (l = i.getState().columnVisibility) == null ? void 0 : l[t.id]) != null ? r : !0;
    }, t.getCanHide = () => {
      var r, l;
      return ((r = t.columnDef.enableHiding) != null ? r : !0) && ((l = i.options.enableHiding) != null ? l : !0);
    }, t.getToggleVisibilityHandler = () => (r) => {
      t.toggleVisibility == null || t.toggleVisibility(r.target.checked);
    };
  },
  createRow: (t, i) => {
    t._getAllVisibleCells = Te(() => [t.getAllCells(), i.getState().columnVisibility], (r) => r.filter((l) => l.column.getIsVisible()), Me(i.options, "debugRows")), t.getVisibleCells = Te(() => [t.getLeftVisibleCells(), t.getCenterVisibleCells(), t.getRightVisibleCells()], (r, l, s) => [...r, ...l, ...s], Me(i.options, "debugRows"));
  },
  createTable: (t) => {
    const i = (r, l) => Te(() => [l(), l().filter((s) => s.getIsVisible()).map((s) => s.id).join("_")], (s) => s.filter((u) => u.getIsVisible == null ? void 0 : u.getIsVisible()), Me(t.options, "debugColumns"));
    t.getVisibleFlatColumns = i("getVisibleFlatColumns", () => t.getAllFlatColumns()), t.getVisibleLeafColumns = i("getVisibleLeafColumns", () => t.getAllLeafColumns()), t.getLeftVisibleLeafColumns = i("getLeftVisibleLeafColumns", () => t.getLeftLeafColumns()), t.getRightVisibleLeafColumns = i("getRightVisibleLeafColumns", () => t.getRightLeafColumns()), t.getCenterVisibleLeafColumns = i("getCenterVisibleLeafColumns", () => t.getCenterLeafColumns()), t.setColumnVisibility = (r) => t.options.onColumnVisibilityChange == null ? void 0 : t.options.onColumnVisibilityChange(r), t.resetColumnVisibility = (r) => {
      var l;
      t.setColumnVisibility(r ? {} : (l = t.initialState.columnVisibility) != null ? l : {});
    }, t.toggleAllColumnsVisible = (r) => {
      var l;
      r = (l = r) != null ? l : !t.getIsAllColumnsVisible(), t.setColumnVisibility(t.getAllLeafColumns().reduce((s, u) => ({
        ...s,
        [u.id]: r || !(u.getCanHide != null && u.getCanHide())
      }), {}));
    }, t.getIsAllColumnsVisible = () => !t.getAllLeafColumns().some((r) => !(r.getIsVisible != null && r.getIsVisible())), t.getIsSomeColumnsVisible = () => t.getAllLeafColumns().some((r) => r.getIsVisible == null ? void 0 : r.getIsVisible()), t.getToggleAllColumnsVisibilityHandler = () => (r) => {
      var l;
      t.toggleAllColumnsVisible((l = r.target) == null ? void 0 : l.checked);
    };
  }
};
function Ea(t, i) {
  return i ? i === "center" ? t.getCenterVisibleLeafColumns() : i === "left" ? t.getLeftVisibleLeafColumns() : t.getRightVisibleLeafColumns() : t.getVisibleLeafColumns();
}
const Oz = {
  createTable: (t) => {
    t._getGlobalFacetedRowModel = t.options.getFacetedRowModel && t.options.getFacetedRowModel(t, "__global__"), t.getGlobalFacetedRowModel = () => t.options.manualFiltering || !t._getGlobalFacetedRowModel ? t.getPreFilteredRowModel() : t._getGlobalFacetedRowModel(), t._getGlobalFacetedUniqueValues = t.options.getFacetedUniqueValues && t.options.getFacetedUniqueValues(t, "__global__"), t.getGlobalFacetedUniqueValues = () => t._getGlobalFacetedUniqueValues ? t._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), t._getGlobalFacetedMinMaxValues = t.options.getFacetedMinMaxValues && t.options.getFacetedMinMaxValues(t, "__global__"), t.getGlobalFacetedMinMaxValues = () => {
      if (t._getGlobalFacetedMinMaxValues)
        return t._getGlobalFacetedMinMaxValues();
    };
  }
}, Dz = {
  getInitialState: (t) => ({
    globalFilter: void 0,
    ...t
  }),
  getDefaultOptions: (t) => ({
    onGlobalFilterChange: gn("globalFilter", t),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (i) => {
      var r;
      const l = (r = t.getCoreRowModel().flatRows[0]) == null || (r = r._getAllCellsByColumnId()[i.id]) == null ? void 0 : r.getValue();
      return typeof l == "string" || typeof l == "number";
    }
  }),
  createColumn: (t, i) => {
    t.getCanGlobalFilter = () => {
      var r, l, s, u;
      return ((r = t.columnDef.enableGlobalFilter) != null ? r : !0) && ((l = i.options.enableGlobalFilter) != null ? l : !0) && ((s = i.options.enableFilters) != null ? s : !0) && ((u = i.options.getColumnCanGlobalFilter == null ? void 0 : i.options.getColumnCanGlobalFilter(t)) != null ? u : !0) && !!t.accessorFn;
    };
  },
  createTable: (t) => {
    t.getGlobalAutoFilterFn = () => Ui.includesString, t.getGlobalFilterFn = () => {
      var i, r;
      const {
        globalFilterFn: l
      } = t.options;
      return bu(l) ? l : l === "auto" ? t.getGlobalAutoFilterFn() : (i = (r = t.options.filterFns) == null ? void 0 : r[l]) != null ? i : Ui[l];
    }, t.setGlobalFilter = (i) => {
      t.options.onGlobalFilterChange == null || t.options.onGlobalFilterChange(i);
    }, t.resetGlobalFilter = (i) => {
      t.setGlobalFilter(i ? void 0 : t.initialState.globalFilter);
    };
  }
}, Az = {
  getInitialState: (t) => ({
    expanded: {},
    ...t
  }),
  getDefaultOptions: (t) => ({
    onExpandedChange: gn("expanded", t),
    paginateExpandedRows: !0
  }),
  createTable: (t) => {
    let i = !1, r = !1;
    t._autoResetExpanded = () => {
      var l, s;
      if (!i) {
        t._queue(() => {
          i = !0;
        });
        return;
      }
      if ((l = (s = t.options.autoResetAll) != null ? s : t.options.autoResetExpanded) != null ? l : !t.options.manualExpanding) {
        if (r) return;
        r = !0, t._queue(() => {
          t.resetExpanded(), r = !1;
        });
      }
    }, t.setExpanded = (l) => t.options.onExpandedChange == null ? void 0 : t.options.onExpandedChange(l), t.toggleAllRowsExpanded = (l) => {
      l ?? !t.getIsAllRowsExpanded() ? t.setExpanded(!0) : t.setExpanded({});
    }, t.resetExpanded = (l) => {
      var s, u;
      t.setExpanded(l ? {} : (s = (u = t.initialState) == null ? void 0 : u.expanded) != null ? s : {});
    }, t.getCanSomeRowsExpand = () => t.getPrePaginationRowModel().flatRows.some((l) => l.getCanExpand()), t.getToggleAllRowsExpandedHandler = () => (l) => {
      l.persist == null || l.persist(), t.toggleAllRowsExpanded();
    }, t.getIsSomeRowsExpanded = () => {
      const l = t.getState().expanded;
      return l === !0 || Object.values(l).some(Boolean);
    }, t.getIsAllRowsExpanded = () => {
      const l = t.getState().expanded;
      return typeof l == "boolean" ? l === !0 : !(!Object.keys(l).length || t.getRowModel().flatRows.some((s) => !s.getIsExpanded()));
    }, t.getExpandedDepth = () => {
      let l = 0;
      return (t.getState().expanded === !0 ? Object.keys(t.getRowModel().rowsById) : Object.keys(t.getState().expanded)).forEach((u) => {
        const f = u.split(".");
        l = Math.max(l, f.length);
      }), l;
    }, t.getPreExpandedRowModel = () => t.getSortedRowModel(), t.getExpandedRowModel = () => (!t._getExpandedRowModel && t.options.getExpandedRowModel && (t._getExpandedRowModel = t.options.getExpandedRowModel(t)), t.options.manualExpanding || !t._getExpandedRowModel ? t.getPreExpandedRowModel() : t._getExpandedRowModel());
  },
  createRow: (t, i) => {
    t.toggleExpanded = (r) => {
      i.setExpanded((l) => {
        var s;
        const u = l === !0 ? !0 : !!(l != null && l[t.id]);
        let f = {};
        if (l === !0 ? Object.keys(i.getRowModel().rowsById).forEach((p) => {
          f[p] = !0;
        }) : f = l, r = (s = r) != null ? s : !u, !u && r)
          return {
            ...f,
            [t.id]: !0
          };
        if (u && !r) {
          const {
            [t.id]: p,
            ...g
          } = f;
          return g;
        }
        return l;
      });
    }, t.getIsExpanded = () => {
      var r;
      const l = i.getState().expanded;
      return !!((r = i.options.getIsRowExpanded == null ? void 0 : i.options.getIsRowExpanded(t)) != null ? r : l === !0 || l != null && l[t.id]);
    }, t.getCanExpand = () => {
      var r, l, s;
      return (r = i.options.getRowCanExpand == null ? void 0 : i.options.getRowCanExpand(t)) != null ? r : ((l = i.options.enableExpanding) != null ? l : !0) && !!((s = t.subRows) != null && s.length);
    }, t.getIsAllParentsExpanded = () => {
      let r = !0, l = t;
      for (; r && l.parentId; )
        l = i.getRow(l.parentId, !0), r = l.getIsExpanded();
      return r;
    }, t.getToggleExpandedHandler = () => {
      const r = t.getCanExpand();
      return () => {
        r && t.toggleExpanded();
      };
    };
  }
}, vm = 0, ym = 10, Np = () => ({
  pageIndex: vm,
  pageSize: ym
}), Nz = {
  getInitialState: (t) => ({
    ...t,
    pagination: {
      ...Np(),
      ...t == null ? void 0 : t.pagination
    }
  }),
  getDefaultOptions: (t) => ({
    onPaginationChange: gn("pagination", t)
  }),
  createTable: (t) => {
    let i = !1, r = !1;
    t._autoResetPageIndex = () => {
      var l, s;
      if (!i) {
        t._queue(() => {
          i = !0;
        });
        return;
      }
      if ((l = (s = t.options.autoResetAll) != null ? s : t.options.autoResetPageIndex) != null ? l : !t.options.manualPagination) {
        if (r) return;
        r = !0, t._queue(() => {
          t.resetPageIndex(), r = !1;
        });
      }
    }, t.setPagination = (l) => {
      const s = (u) => Oo(l, u);
      return t.options.onPaginationChange == null ? void 0 : t.options.onPaginationChange(s);
    }, t.resetPagination = (l) => {
      var s;
      t.setPagination(l ? Np() : (s = t.initialState.pagination) != null ? s : Np());
    }, t.setPageIndex = (l) => {
      t.setPagination((s) => {
        let u = Oo(l, s.pageIndex);
        const f = typeof t.options.pageCount > "u" || t.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : t.options.pageCount - 1;
        return u = Math.max(0, Math.min(u, f)), {
          ...s,
          pageIndex: u
        };
      });
    }, t.resetPageIndex = (l) => {
      var s, u;
      t.setPageIndex(l ? vm : (s = (u = t.initialState) == null || (u = u.pagination) == null ? void 0 : u.pageIndex) != null ? s : vm);
    }, t.resetPageSize = (l) => {
      var s, u;
      t.setPageSize(l ? ym : (s = (u = t.initialState) == null || (u = u.pagination) == null ? void 0 : u.pageSize) != null ? s : ym);
    }, t.setPageSize = (l) => {
      t.setPagination((s) => {
        const u = Math.max(1, Oo(l, s.pageSize)), f = s.pageSize * s.pageIndex, p = Math.floor(f / u);
        return {
          ...s,
          pageIndex: p,
          pageSize: u
        };
      });
    }, t.setPageCount = (l) => t.setPagination((s) => {
      var u;
      let f = Oo(l, (u = t.options.pageCount) != null ? u : -1);
      return typeof f == "number" && (f = Math.max(-1, f)), {
        ...s,
        pageCount: f
      };
    }), t.getPageOptions = Te(() => [t.getPageCount()], (l) => {
      let s = [];
      return l && l > 0 && (s = [...new Array(l)].fill(null).map((u, f) => f)), s;
    }, Me(t.options, "debugTable")), t.getCanPreviousPage = () => t.getState().pagination.pageIndex > 0, t.getCanNextPage = () => {
      const {
        pageIndex: l
      } = t.getState().pagination, s = t.getPageCount();
      return s === -1 ? !0 : s === 0 ? !1 : l < s - 1;
    }, t.previousPage = () => t.setPageIndex((l) => l - 1), t.nextPage = () => t.setPageIndex((l) => l + 1), t.firstPage = () => t.setPageIndex(0), t.lastPage = () => t.setPageIndex(t.getPageCount() - 1), t.getPrePaginationRowModel = () => t.getExpandedRowModel(), t.getPaginationRowModel = () => (!t._getPaginationRowModel && t.options.getPaginationRowModel && (t._getPaginationRowModel = t.options.getPaginationRowModel(t)), t.options.manualPagination || !t._getPaginationRowModel ? t.getPrePaginationRowModel() : t._getPaginationRowModel()), t.getPageCount = () => {
      var l;
      return (l = t.options.pageCount) != null ? l : Math.ceil(t.getRowCount() / t.getState().pagination.pageSize);
    }, t.getRowCount = () => {
      var l;
      return (l = t.options.rowCount) != null ? l : t.getPrePaginationRowModel().rows.length;
    };
  }
}, jp = () => ({
  top: [],
  bottom: []
}), jz = {
  getInitialState: (t) => ({
    rowPinning: jp(),
    ...t
  }),
  getDefaultOptions: (t) => ({
    onRowPinningChange: gn("rowPinning", t)
  }),
  createRow: (t, i) => {
    t.pin = (r, l, s) => {
      const u = l ? t.getLeafRows().map((g) => {
        let {
          id: b
        } = g;
        return b;
      }) : [], f = s ? t.getParentRows().map((g) => {
        let {
          id: b
        } = g;
        return b;
      }) : [], p = /* @__PURE__ */ new Set([...f, t.id, ...u]);
      i.setRowPinning((g) => {
        var b, C;
        if (r === "bottom") {
          var v, y;
          return {
            top: ((v = g == null ? void 0 : g.top) != null ? v : []).filter((S) => !(p != null && p.has(S))),
            bottom: [...((y = g == null ? void 0 : g.bottom) != null ? y : []).filter((S) => !(p != null && p.has(S))), ...Array.from(p)]
          };
        }
        if (r === "top") {
          var _, w;
          return {
            top: [...((_ = g == null ? void 0 : g.top) != null ? _ : []).filter((S) => !(p != null && p.has(S))), ...Array.from(p)],
            bottom: ((w = g == null ? void 0 : g.bottom) != null ? w : []).filter((S) => !(p != null && p.has(S)))
          };
        }
        return {
          top: ((b = g == null ? void 0 : g.top) != null ? b : []).filter((S) => !(p != null && p.has(S))),
          bottom: ((C = g == null ? void 0 : g.bottom) != null ? C : []).filter((S) => !(p != null && p.has(S)))
        };
      });
    }, t.getCanPin = () => {
      var r;
      const {
        enableRowPinning: l,
        enablePinning: s
      } = i.options;
      return typeof l == "function" ? l(t) : (r = l ?? s) != null ? r : !0;
    }, t.getIsPinned = () => {
      const r = [t.id], {
        top: l,
        bottom: s
      } = i.getState().rowPinning, u = r.some((p) => l == null ? void 0 : l.includes(p)), f = r.some((p) => s == null ? void 0 : s.includes(p));
      return u ? "top" : f ? "bottom" : !1;
    }, t.getPinnedIndex = () => {
      var r, l;
      const s = t.getIsPinned();
      if (!s) return -1;
      const u = (r = s === "top" ? i.getTopRows() : i.getBottomRows()) == null ? void 0 : r.map((f) => {
        let {
          id: p
        } = f;
        return p;
      });
      return (l = u == null ? void 0 : u.indexOf(t.id)) != null ? l : -1;
    };
  },
  createTable: (t) => {
    t.setRowPinning = (i) => t.options.onRowPinningChange == null ? void 0 : t.options.onRowPinningChange(i), t.resetRowPinning = (i) => {
      var r, l;
      return t.setRowPinning(i ? jp() : (r = (l = t.initialState) == null ? void 0 : l.rowPinning) != null ? r : jp());
    }, t.getIsSomeRowsPinned = (i) => {
      var r;
      const l = t.getState().rowPinning;
      if (!i) {
        var s, u;
        return !!((s = l.top) != null && s.length || (u = l.bottom) != null && u.length);
      }
      return !!((r = l[i]) != null && r.length);
    }, t._getPinnedRows = (i, r, l) => {
      var s;
      return ((s = t.options.keepPinnedRows) == null || s ? (
        //get all rows that are pinned even if they would not be otherwise visible
        //account for expanded parent rows, but not pagination or filtering
        (r ?? []).map((f) => {
          const p = t.getRow(f, !0);
          return p.getIsAllParentsExpanded() ? p : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (r ?? []).map((f) => i.find((p) => p.id === f))
      )).filter(Boolean).map((f) => ({
        ...f,
        position: l
      }));
    }, t.getTopRows = Te(() => [t.getRowModel().rows, t.getState().rowPinning.top], (i, r) => t._getPinnedRows(i, r, "top"), Me(t.options, "debugRows")), t.getBottomRows = Te(() => [t.getRowModel().rows, t.getState().rowPinning.bottom], (i, r) => t._getPinnedRows(i, r, "bottom"), Me(t.options, "debugRows")), t.getCenterRows = Te(() => [t.getRowModel().rows, t.getState().rowPinning.top, t.getState().rowPinning.bottom], (i, r, l) => {
      const s = /* @__PURE__ */ new Set([...r ?? [], ...l ?? []]);
      return i.filter((u) => !s.has(u.id));
    }, Me(t.options, "debugRows"));
  }
}, Pz = {
  getInitialState: (t) => ({
    rowSelection: {},
    ...t
  }),
  getDefaultOptions: (t) => ({
    onRowSelectionChange: gn("rowSelection", t),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (t) => {
    t.setRowSelection = (i) => t.options.onRowSelectionChange == null ? void 0 : t.options.onRowSelectionChange(i), t.resetRowSelection = (i) => {
      var r;
      return t.setRowSelection(i ? {} : (r = t.initialState.rowSelection) != null ? r : {});
    }, t.toggleAllRowsSelected = (i) => {
      t.setRowSelection((r) => {
        i = typeof i < "u" ? i : !t.getIsAllRowsSelected();
        const l = {
          ...r
        }, s = t.getPreGroupedRowModel().flatRows;
        return i ? s.forEach((u) => {
          u.getCanSelect() && (l[u.id] = !0);
        }) : s.forEach((u) => {
          delete l[u.id];
        }), l;
      });
    }, t.toggleAllPageRowsSelected = (i) => t.setRowSelection((r) => {
      const l = typeof i < "u" ? i : !t.getIsAllPageRowsSelected(), s = {
        ...r
      };
      return t.getRowModel().rows.forEach((u) => {
        xm(s, u.id, l, !0, t);
      }), s;
    }), t.getPreSelectedRowModel = () => t.getCoreRowModel(), t.getSelectedRowModel = Te(() => [t.getState().rowSelection, t.getCoreRowModel()], (i, r) => Object.keys(i).length ? Pp(t, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, Me(t.options, "debugTable")), t.getFilteredSelectedRowModel = Te(() => [t.getState().rowSelection, t.getFilteredRowModel()], (i, r) => Object.keys(i).length ? Pp(t, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, Me(t.options, "debugTable")), t.getGroupedSelectedRowModel = Te(() => [t.getState().rowSelection, t.getSortedRowModel()], (i, r) => Object.keys(i).length ? Pp(t, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, Me(t.options, "debugTable")), t.getIsAllRowsSelected = () => {
      const i = t.getFilteredRowModel().flatRows, {
        rowSelection: r
      } = t.getState();
      let l = !!(i.length && Object.keys(r).length);
      return l && i.some((s) => s.getCanSelect() && !r[s.id]) && (l = !1), l;
    }, t.getIsAllPageRowsSelected = () => {
      const i = t.getPaginationRowModel().flatRows.filter((s) => s.getCanSelect()), {
        rowSelection: r
      } = t.getState();
      let l = !!i.length;
      return l && i.some((s) => !r[s.id]) && (l = !1), l;
    }, t.getIsSomeRowsSelected = () => {
      var i;
      const r = Object.keys((i = t.getState().rowSelection) != null ? i : {}).length;
      return r > 0 && r < t.getFilteredRowModel().flatRows.length;
    }, t.getIsSomePageRowsSelected = () => {
      const i = t.getPaginationRowModel().flatRows;
      return t.getIsAllPageRowsSelected() ? !1 : i.filter((r) => r.getCanSelect()).some((r) => r.getIsSelected() || r.getIsSomeSelected());
    }, t.getToggleAllRowsSelectedHandler = () => (i) => {
      t.toggleAllRowsSelected(i.target.checked);
    }, t.getToggleAllPageRowsSelectedHandler = () => (i) => {
      t.toggleAllPageRowsSelected(i.target.checked);
    };
  },
  createRow: (t, i) => {
    t.toggleSelected = (r, l) => {
      const s = t.getIsSelected();
      i.setRowSelection((u) => {
        var f;
        if (r = typeof r < "u" ? r : !s, t.getCanSelect() && s === r)
          return u;
        const p = {
          ...u
        };
        return xm(p, t.id, r, (f = l == null ? void 0 : l.selectChildren) != null ? f : !0, i), p;
      });
    }, t.getIsSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return Dg(t, r);
    }, t.getIsSomeSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return bm(t, r) === "some";
    }, t.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return bm(t, r) === "all";
    }, t.getCanSelect = () => {
      var r;
      return typeof i.options.enableRowSelection == "function" ? i.options.enableRowSelection(t) : (r = i.options.enableRowSelection) != null ? r : !0;
    }, t.getCanSelectSubRows = () => {
      var r;
      return typeof i.options.enableSubRowSelection == "function" ? i.options.enableSubRowSelection(t) : (r = i.options.enableSubRowSelection) != null ? r : !0;
    }, t.getCanMultiSelect = () => {
      var r;
      return typeof i.options.enableMultiRowSelection == "function" ? i.options.enableMultiRowSelection(t) : (r = i.options.enableMultiRowSelection) != null ? r : !0;
    }, t.getToggleSelectedHandler = () => {
      const r = t.getCanSelect();
      return (l) => {
        var s;
        r && t.toggleSelected((s = l.target) == null ? void 0 : s.checked);
      };
    };
  }
}, xm = (t, i, r, l, s) => {
  var u;
  const f = s.getRow(i, !0);
  r ? (f.getCanMultiSelect() || Object.keys(t).forEach((p) => delete t[p]), f.getCanSelect() && (t[i] = !0)) : delete t[i], l && (u = f.subRows) != null && u.length && f.getCanSelectSubRows() && f.subRows.forEach((p) => xm(t, p.id, r, l, s));
};
function Pp(t, i) {
  const r = t.getState().rowSelection, l = [], s = {}, u = function(f, p) {
    return f.map((g) => {
      var b;
      const C = Dg(g, r);
      if (C && (l.push(g), s[g.id] = g), (b = g.subRows) != null && b.length && (g = {
        ...g,
        subRows: u(g.subRows)
      }), C)
        return g;
    }).filter(Boolean);
  };
  return {
    rows: u(i.rows),
    flatRows: l,
    rowsById: s
  };
}
function Dg(t, i) {
  var r;
  return (r = i[t.id]) != null ? r : !1;
}
function bm(t, i, r) {
  var l;
  if (!((l = t.subRows) != null && l.length)) return !1;
  let s = !0, u = !1;
  return t.subRows.forEach((f) => {
    if (!(u && !s) && (f.getCanSelect() && (Dg(f, i) ? u = !0 : s = !1), f.subRows && f.subRows.length)) {
      const p = bm(f, i);
      p === "all" ? u = !0 : (p === "some" && (u = !0), s = !1);
    }
  }), s ? "all" : u ? "some" : !1;
}
const Sm = /([0-9]+)/gm, zz = (t, i, r) => Zw($o(t.getValue(r)).toLowerCase(), $o(i.getValue(r)).toLowerCase()), $z = (t, i, r) => Zw($o(t.getValue(r)), $o(i.getValue(r))), Iz = (t, i, r) => Ag($o(t.getValue(r)).toLowerCase(), $o(i.getValue(r)).toLowerCase()), Uz = (t, i, r) => Ag($o(t.getValue(r)), $o(i.getValue(r))), kz = (t, i, r) => {
  const l = t.getValue(r), s = i.getValue(r);
  return l > s ? 1 : l < s ? -1 : 0;
}, Lz = (t, i, r) => Ag(t.getValue(r), i.getValue(r));
function Ag(t, i) {
  return t === i ? 0 : t > i ? 1 : -1;
}
function $o(t) {
  return typeof t == "number" ? isNaN(t) || t === 1 / 0 || t === -1 / 0 ? "" : String(t) : typeof t == "string" ? t : "";
}
function Zw(t, i) {
  const r = t.split(Sm).filter(Boolean), l = i.split(Sm).filter(Boolean);
  for (; r.length && l.length; ) {
    const s = r.shift(), u = l.shift(), f = parseInt(s, 10), p = parseInt(u, 10), g = [f, p].sort();
    if (isNaN(g[0])) {
      if (s > u)
        return 1;
      if (u > s)
        return -1;
      continue;
    }
    if (isNaN(g[1]))
      return isNaN(f) ? -1 : 1;
    if (f > p)
      return 1;
    if (p > f)
      return -1;
  }
  return r.length - l.length;
}
const _a = {
  alphanumeric: zz,
  alphanumericCaseSensitive: $z,
  text: Iz,
  textCaseSensitive: Uz,
  datetime: kz,
  basic: Lz
}, Hz = {
  getInitialState: (t) => ({
    sorting: [],
    ...t
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (t) => ({
    onSortingChange: gn("sorting", t),
    isMultiSortEvent: (i) => i.shiftKey
  }),
  createColumn: (t, i) => {
    t.getAutoSortingFn = () => {
      const r = i.getFilteredRowModel().flatRows.slice(10);
      let l = !1;
      for (const s of r) {
        const u = s == null ? void 0 : s.getValue(t.id);
        if (Object.prototype.toString.call(u) === "[object Date]")
          return _a.datetime;
        if (typeof u == "string" && (l = !0, u.split(Sm).length > 1))
          return _a.alphanumeric;
      }
      return l ? _a.text : _a.basic;
    }, t.getAutoSortDir = () => {
      const r = i.getFilteredRowModel().flatRows[0];
      return typeof (r == null ? void 0 : r.getValue(t.id)) == "string" ? "asc" : "desc";
    }, t.getSortingFn = () => {
      var r, l;
      if (!t)
        throw new Error();
      return bu(t.columnDef.sortingFn) ? t.columnDef.sortingFn : t.columnDef.sortingFn === "auto" ? t.getAutoSortingFn() : (r = (l = i.options.sortingFns) == null ? void 0 : l[t.columnDef.sortingFn]) != null ? r : _a[t.columnDef.sortingFn];
    }, t.toggleSorting = (r, l) => {
      const s = t.getNextSortingOrder(), u = typeof r < "u" && r !== null;
      i.setSorting((f) => {
        const p = f == null ? void 0 : f.find((_) => _.id === t.id), g = f == null ? void 0 : f.findIndex((_) => _.id === t.id);
        let b = [], C, v = u ? r : s === "desc";
        if (f != null && f.length && t.getCanMultiSort() && l ? p ? C = "toggle" : C = "add" : f != null && f.length && g !== f.length - 1 ? C = "replace" : p ? C = "toggle" : C = "replace", C === "toggle" && (u || s || (C = "remove")), C === "add") {
          var y;
          b = [...f, {
            id: t.id,
            desc: v
          }], b.splice(0, b.length - ((y = i.options.maxMultiSortColCount) != null ? y : Number.MAX_SAFE_INTEGER));
        } else C === "toggle" ? b = f.map((_) => _.id === t.id ? {
          ..._,
          desc: v
        } : _) : C === "remove" ? b = f.filter((_) => _.id !== t.id) : b = [{
          id: t.id,
          desc: v
        }];
        return b;
      });
    }, t.getFirstSortDir = () => {
      var r, l;
      return ((r = (l = t.columnDef.sortDescFirst) != null ? l : i.options.sortDescFirst) != null ? r : t.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, t.getNextSortingOrder = (r) => {
      var l, s;
      const u = t.getFirstSortDir(), f = t.getIsSorted();
      return f ? f !== u && ((l = i.options.enableSortingRemoval) == null || l) && // If enableSortRemove, enable in general
      (!(r && (s = i.options.enableMultiRemove) != null) || s) ? !1 : f === "desc" ? "asc" : "desc" : u;
    }, t.getCanSort = () => {
      var r, l;
      return ((r = t.columnDef.enableSorting) != null ? r : !0) && ((l = i.options.enableSorting) != null ? l : !0) && !!t.accessorFn;
    }, t.getCanMultiSort = () => {
      var r, l;
      return (r = (l = t.columnDef.enableMultiSort) != null ? l : i.options.enableMultiSort) != null ? r : !!t.accessorFn;
    }, t.getIsSorted = () => {
      var r;
      const l = (r = i.getState().sorting) == null ? void 0 : r.find((s) => s.id === t.id);
      return l ? l.desc ? "desc" : "asc" : !1;
    }, t.getSortIndex = () => {
      var r, l;
      return (r = (l = i.getState().sorting) == null ? void 0 : l.findIndex((s) => s.id === t.id)) != null ? r : -1;
    }, t.clearSorting = () => {
      i.setSorting((r) => r != null && r.length ? r.filter((l) => l.id !== t.id) : []);
    }, t.getToggleSortingHandler = () => {
      const r = t.getCanSort();
      return (l) => {
        r && (l.persist == null || l.persist(), t.toggleSorting == null || t.toggleSorting(void 0, t.getCanMultiSort() ? i.options.isMultiSortEvent == null ? void 0 : i.options.isMultiSortEvent(l) : !1));
      };
    };
  },
  createTable: (t) => {
    t.setSorting = (i) => t.options.onSortingChange == null ? void 0 : t.options.onSortingChange(i), t.resetSorting = (i) => {
      var r, l;
      t.setSorting(i ? [] : (r = (l = t.initialState) == null ? void 0 : l.sorting) != null ? r : []);
    }, t.getPreSortedRowModel = () => t.getGroupedRowModel(), t.getSortedRowModel = () => (!t._getSortedRowModel && t.options.getSortedRowModel && (t._getSortedRowModel = t.options.getSortedRowModel(t)), t.options.manualSorting || !t._getSortedRowModel ? t.getPreSortedRowModel() : t._getSortedRowModel());
  }
}, Vz = [
  sz,
  Mz,
  _z,
  wz,
  uz,
  dz,
  Oz,
  //depends on ColumnFaceting
  Dz,
  //depends on ColumnFiltering
  Hz,
  Sz,
  //depends on RowSorting
  Az,
  Nz,
  jz,
  Pz,
  Ez
];
function Bz(t) {
  var i, r;
  const l = [...Vz, ...(i = t._features) != null ? i : []];
  let s = {
    _features: l
  };
  const u = s._features.reduce((y, _) => Object.assign(y, _.getDefaultOptions == null ? void 0 : _.getDefaultOptions(s)), {}), f = (y) => s.options.mergeOptions ? s.options.mergeOptions(u, y) : {
    ...u,
    ...y
  };
  let g = {
    ...{},
    ...(r = t.initialState) != null ? r : {}
  };
  s._features.forEach((y) => {
    var _;
    g = (_ = y.getInitialState == null ? void 0 : y.getInitialState(g)) != null ? _ : g;
  });
  const b = [];
  let C = !1;
  const v = {
    _features: l,
    options: {
      ...u,
      ...t
    },
    initialState: g,
    _queue: (y) => {
      b.push(y), C || (C = !0, Promise.resolve().then(() => {
        for (; b.length; )
          b.shift()();
        C = !1;
      }).catch((_) => setTimeout(() => {
        throw _;
      })));
    },
    reset: () => {
      s.setState(s.initialState);
    },
    setOptions: (y) => {
      const _ = Oo(y, s.options);
      s.options = f(_);
    },
    getState: () => s.options.state,
    setState: (y) => {
      s.options.onStateChange == null || s.options.onStateChange(y);
    },
    _getRowId: (y, _, w) => {
      var S;
      return (S = s.options.getRowId == null ? void 0 : s.options.getRowId(y, _, w)) != null ? S : `${w ? [w.id, _].join(".") : _}`;
    },
    getCoreRowModel: () => (s._getCoreRowModel || (s._getCoreRowModel = s.options.getCoreRowModel(s)), s._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => s.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (y, _) => {
      let w = (_ ? s.getPrePaginationRowModel() : s.getRowModel()).rowsById[y];
      if (!w && (w = s.getCoreRowModel().rowsById[y], !w))
        throw new Error();
      return w;
    },
    _getDefaultColumnDef: Te(() => [s.options.defaultColumn], (y) => {
      var _;
      return y = (_ = y) != null ? _ : {}, {
        header: (w) => {
          const S = w.header.column.columnDef;
          return S.accessorKey ? S.accessorKey : S.accessorFn ? S.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (w) => {
          var S, R;
          return (S = (R = w.renderValue()) == null || R.toString == null ? void 0 : R.toString()) != null ? S : null;
        },
        ...s._features.reduce((w, S) => Object.assign(w, S.getDefaultColumnDef == null ? void 0 : S.getDefaultColumnDef()), {}),
        ...y
      };
    }, Me(t, "debugColumns")),
    _getColumnDefs: () => s.options.columns,
    getAllColumns: Te(() => [s._getColumnDefs()], (y) => {
      const _ = function(w, S, R) {
        return R === void 0 && (R = 0), w.map((E) => {
          const A = az(s, E, R, S), N = E;
          return A.columns = N.columns ? _(N.columns, A, R + 1) : [], A;
        });
      };
      return _(y);
    }, Me(t, "debugColumns")),
    getAllFlatColumns: Te(() => [s.getAllColumns()], (y) => y.flatMap((_) => _.getFlatColumns()), Me(t, "debugColumns")),
    _getAllFlatColumnsById: Te(() => [s.getAllFlatColumns()], (y) => y.reduce((_, w) => (_[w.id] = w, _), {}), Me(t, "debugColumns")),
    getAllLeafColumns: Te(() => [s.getAllColumns(), s._getOrderColumnsFn()], (y, _) => {
      let w = y.flatMap((S) => S.getLeafColumns());
      return _(w);
    }, Me(t, "debugColumns")),
    getColumn: (y) => s._getAllFlatColumnsById()[y]
  };
  Object.assign(s, v);
  for (let y = 0; y < s._features.length; y++) {
    const _ = s._features[y];
    _ == null || _.createTable == null || _.createTable(s);
  }
  return s;
}
function Gz() {
  return (t) => Te(() => [t.options.data], (i) => {
    const r = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, l = function(s, u, f) {
      u === void 0 && (u = 0);
      const p = [];
      for (let b = 0; b < s.length; b++) {
        const C = cz(t, t._getRowId(s[b], b, f), s[b], b, u, void 0, f == null ? void 0 : f.id);
        if (r.flatRows.push(C), r.rowsById[C.id] = C, p.push(C), t.options.getSubRows) {
          var g;
          C.originalSubRows = t.options.getSubRows(s[b], b), (g = C.originalSubRows) != null && g.length && (C.subRows = l(C.originalSubRows, u + 1, C));
        }
      }
      return p;
    };
    return r.rows = l(i), r;
  }, Me(t.options, "debugTable", "getRowModel", () => t._autoResetPageIndex()));
}
/**
   * react-table
   *
   * Copyright (c) TanStack
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */
function Sb(t, i) {
  return t ? Fz(t) ? /* @__PURE__ */ m.createElement(t, i) : t : null;
}
function Fz(t) {
  return qz(t) || typeof t == "function" || Kz(t);
}
function qz(t) {
  return typeof t == "function" && (() => {
    const i = Object.getPrototypeOf(t);
    return i.prototype && i.prototype.isReactComponent;
  })();
}
function Kz(t) {
  return typeof t == "object" && typeof t.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(t.$$typeof.description);
}
function Yz(t) {
  const i = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...t
  }, [r] = m.useState(() => ({
    current: Bz(i)
  })), [l, s] = m.useState(() => r.current.initialState);
  return r.current.setOptions((u) => ({
    ...u,
    ...t,
    state: {
      ...l,
      ...t.state
    },
    // Similarly, we'll maintain both our internal state and any user-provided
    // state.
    onStateChange: (f) => {
      s(f), t.onStateChange == null || t.onStateChange(f);
    }
  })), r.current;
}
const Xz = {
  standard: "Standard text tier",
  cache5: "5 min cache writes",
  cache60: "1 hour cache writes",
  storage: "Standard, storage excluded",
  peak: "Peak only, fixed rate",
  offpeak: "Off-peak only, fixed rate",
  ratePreset: "Rate preset",
  choosePreset: "Choose a preset or enter manually",
  testConnection: "Test connection",
  testingConnection: "Testing…",
  providerApiKey: "Provider API Key",
  verifiedPrice: "Per 1M tokens in input, output, cache read and write order. Verified",
  manualPrice: "No matching preset. Enter negotiated rates or explicitly confirm zeros.",
  officialSource: "Official rates",
  priceConfirm: "I confirm these prices, including all zero rates.",
  playCost: "This request uses your workspace quota and is billed at the route rate. Output limit {limit} tokens.",
  playWorkspace: "Workspace",
  playEmpty: "Start a workspace in Development environments, then retry.",
  playAccess: "Cannot load workspaces. Check resource read access.",
  playSend: "Send prompt",
  playLength: "Prompt exceeds 8192 UTF-8 bytes.",
  playGuard: "Guard did not approve this prompt. No model request was sent.",
  playRoute: "Route unavailable. Refresh the route list.",
  playPending: "Usage settlement pending. Check usage before retrying.",
  playProvider: "The provider rejected the request or returned no usable reply.",
  playLimit: "Rate or concurrency limit reached. Retry later.",
  playConflict: "Request already processed or in progress.",
  playDenied: "Check workspace ownership, model permission and quota.",
  playCredential: "Provider credential unavailable. Check the organization secret, route revision and grant.",
  playError: "Request failed. Check gateway health and usage before retrying.",
  playTokens: "Tokens · input {input} · output {output} · cache read {read} · cache write {write}",
  batchSync: "View models",
  batchHint: "Only you can use these routes until you edit the access rules. Confirm prices per million tokens. Routes use 4096 output tokens, 60 requests per minute, 4 concurrent requests and a 60 second timeout.",
  batchDenied: "Publishing requires pricing, route and organization secret permissions.",
  batchSearch: "Search loaded models",
  batchInput: "Input / 1M",
  batchOutput: "Output / 1M",
  batchRead: "Cache read / 1M",
  batchWrite: "Cache write / 1M",
  batchConflict: "This route key is already used. Choose another.",
  batchConfirm: "Confirm rates and route",
  batchRouteFailed: "Price saved. Route publication failed. Retry to resume.",
  batchPricingFailed: "Pricing failed. Retry to resume.",
  batchBusy: "Processing…",
  batchError: "Sync failed. Check the connection, credential grant and permissions.",
  batchEmpty: "No visible models.",
  batchPublish: "Publish pending routes",
  noModelGrants: "No valid model grants. Issue a grant from Organization secrets.",
  noSecrets: "No active secrets. Add one in Organization secrets.",
  inputPrice: "Input per 1M tokens",
  outputPrice: "Output per 1M tokens",
  matching: "{count} matches",
  emptyCatalog: "No models are available. Ask an administrator to check published routes.",
  emptyConnections: "No provider connections yet.",
  emptyPricing: "No rates published yet. Check the provider currency and rates.",
  emptyRoutes: "No routes yet. Publish a connection and pricing first.",
  noMatch: "No matches on this page.",
  filterReset: "Clear filters",
  providerRates: "Provider costs per million tokens",
  creditRates: "Credits per million tokens",
  credentialGroup: "Credentials and authentication",
  targetGroup: "Upstream connection and pricing",
  limitsGroup: "Invocation limits",
  allProtocols: "All protocols",
  eyebrow: "Model gateway",
  catalogTitle: "Model catalog",
  catalogDescription: "Check available models, protocols and output limits.",
  connectionsTitle: "Provider connections",
  connectionsDescription: "Manage provider endpoints, connection versions and credential references.",
  pricingTitle: "Pricing revisions",
  pricingDescription: "Check the currency and rates before publishing a new pricing version.",
  routesTitle: "Model routes",
  routesDescription: "Manage the connection, pricing version and limits for each route.",
  catalogBoundaryTitle: "Runtime-ready models",
  catalogBoundaryDescription: "Only published routes appear here; provider credentials never reach the browser or runtime.",
  connectionsBoundaryTitle: "References, never plaintext keys",
  connectionsBoundaryDescription: "Connections store Secret and grant identifiers. API keys are resolved only at invocation time.",
  pricingBoundaryTitle: "Immutable financial evidence",
  pricingBoundaryDescription: "New rates create revisions; retired revisions remain attributable to historical usage.",
  routesBoundaryTitle: "Exact revision binding",
  routesBoundaryDescription: "Every route pins a protocol, connection revision, pricing revision, and bounded runtime limits.",
  publishConnection: "Publish connection",
  publishPricing: "Publish pricing",
  publishRoute: "Publish route",
  total: "On this page",
  published: "Published",
  inactive: "Inactive",
  search: "Search",
  searchCatalogPlaceholder: "Search model or route",
  searchConnectionsPlaceholder: "Search provider or connection",
  searchPricingPlaceholder: "Search pricing revision",
  searchRoutesPlaceholder: "Search route or upstream model",
  allStatuses: "All statuses",
  active: "Active",
  revoked: "Revoked",
  retired: "Retired",
  disabled: "Disabled",
  routeKey: "Route key",
  routeRevision: "Route revision",
  model: "Model",
  protocol: "Protocol",
  maxOutputTokens: "Max output",
  connectionKey: "Connection key",
  connectionRevision: "Connection revision",
  provider: "Provider",
  upstream: "Upstream",
  authScheme: "Authentication",
  pricingRevision: "Pricing revision",
  currency: "Currency",
  inputProviderRate: "Input provider / 1M",
  outputProviderRate: "Output provider / 1M",
  inputCreditRate: "Input credits / 1M",
  outputCreditRate: "Output credits / 1M",
  status: "Status",
  revision: "State revision",
  empty: "No records match this view.",
  loading: "Loading configuration…",
  loadFailed: "Configuration could not be loaded.",
  retry: "Retry",
  previous: "Previous",
  next: "Next",
  page: "Page {page}",
  rowsPerPage: "Rows per page",
  details: "Configuration details",
  detailsDescription: "The immutable identifiers and limits used for this revision.",
  close: "Close",
  collapse: "Collapse",
  actions: "Actions",
  moreActions: "More actions",
  viewDetails: "Details",
  revoke: "Revoke",
  retire: "Retire",
  disable: "Disable",
  connectionDialogTitle: "Publish provider connection",
  connectionDialogDescription: "Choose existing credentials or use quick setup to store a new organization secret.",
  pricingDialogTitle: "Publish pricing revision",
  pricingDialogDescription: "Enter amounts per million tokens, up to six decimal places. Enter 0 for free items.",
  routeDialogTitle: "Publish model route",
  routeDialogDescription: "Pin exact published connection and pricing revisions before exposing the model.",
  revokeTitle: "Revoke this connection?",
  revokeDescription: "New invocations cannot use this connection revision after revocation.",
  retireTitle: "Retire this pricing revision?",
  retireDescription: "New routes cannot use this pricing revision; historical evidence remains intact.",
  disableTitle: "Disable this route?",
  disableDescription: "Coding runtimes can no longer invoke this route after the new disabled revision is recorded.",
  credentialSecretId: "Secret ID",
  credentialGrantId: "Use grant ID",
  credentialPurpose: "Credential purpose",
  authHeaderName: "Custom header name",
  setupSecret: "Saving organization secret",
  setupGrant: "Secret saved. Issuing grant",
  setupConnection: "Secret and grant saved. Publishing connection",
  setupRetry: "Submit again to resume.",
  quickMode: "Enter API key",
  existingMode: "Existing secret",
  credentialMode: "Authentication",
  quickSecretPermission: "Quick setup requires permission to manage organization secrets. Select existing credentials or ask an administrator for access.",
  noCredentialHint: "Choose existing credentials or use quick setup to store a new organization secret.",
  bearer: "Bearer token",
  xApiKey: "X-API-Key",
  customHeader: "Custom header",
  usd: "USD",
  cny: "CNY",
  cacheReadProviderRate: "Cache read provider / 1M",
  cacheWriteProviderRate: "Cache write provider / 1M",
  cacheReadCreditRate: "Cache read credits / 1M",
  cacheWriteCreditRate: "Cache write credits / 1M",
  upstreamModel: "Upstream model",
  maxRequestBytes: "Max request bytes",
  maxRequestsPerMinute: "Requests / minute",
  maxConcurrentInvocations: "Concurrent invocations",
  maxInvocationDuration: "Invocation timeout (ms)",
  disabledRouteRevision: "Disabled route revision",
  expectedRevision: "Expected state revision",
  cancel: "Cancel",
  confirmPublish: "Publish",
  confirmRevoke: "Revoke connection",
  confirmRetire: "Retire pricing",
  confirmDisable: "Disable route",
  working: "Working…",
  invalidForm: "Review the fields and use valid identifiers and positive whole numbers.",
  mutationFailed: "The operation failed. Refresh and try again.",
  forbidden: "You no longer have permission for this operation.",
  conflict: "The resource changed. Refresh before trying again.",
  rateLimited: "Too many requests. Wait briefly and try again.",
  responseInvalid: "The service returned an invalid response.",
  editRoute: "Edit",
  probeRoute: "Probe",
  routingStrategy: "Routing strategy",
  strategyPrimary: "Primary direct",
  strategyWeighted: "Weighted traffic split",
  routingPolicyColumn: "Routing policy",
  routingDirectBadge: "Direct",
  routingWeightedBadge: "Weighted ×{count}",
  routingFallbackBadge: "Fallback ×{count}",
  routingOverrideBadge: "Override ×{count}",
  weightedTargetsGroup: "Weighted target pool",
  addWeightedTarget: "Add target",
  weightPercent: "Weight",
  fallbackChainGroup: "Failover fallback chain",
  addFallbackTarget: "Add fallback",
  fallbackHint: "Automatically fails over in order when upstream returns 429/5xx or times out before streaming starts.",
  retryStatuses: "Retry statuses",
  retryOnTimeout: "Fail over on timeout / network error",
  overridesGroup: "Scoped route overrides",
  addOverrideTarget: "Add override",
  overrideHint: "Route specific organizations, roles, or members to a dedicated connection and model.",
  scopeType: "Scope type",
  scopeId: "Scope ID",
  scopeOrganization: "Organization",
  scopeRole: "Role",
  scopeUser: "Member",
  removeItem: "Remove",
  probeResultTitle: "Connectivity probe",
  probeRunning: "Probing upstream…",
  probeReachable: "Reachable",
  probeUnreachable: "Unreachable",
  probeFailed: "Connectivity probe failed.",
  probeRetest: "Re-test",
  routeEditDialogTitle: "Publish new route revision"
}, Zz = {
  standard: "標準テキスト料金",
  cache5: "5 分間のキャッシュ書込",
  cache60: "1 時間のキャッシュ書込",
  storage: "標準料金、時間単位の保存料を除く",
  peak: "ピーク固定料金",
  offpeak: "オフピーク固定料金",
  ratePreset: "料金プリセット",
  choosePreset: "プリセットを選択または手動入力",
  testConnection: "接続テスト",
  testingConnection: "テスト中…",
  providerApiKey: "プロバイダー API Key",
  verifiedPrice: "100 万トークンあたり、入力・出力・キャッシュ読取・書込の順。確認日",
  manualPrice: "該当する料金がありません。実際の料金を入力し、無料の場合は 0 を確認してください。",
  officialSource: "公式料金",
  priceConfirm: "ゼロ単価を含む料金を確認しました。",
  playCost: "ワークスペースの利用量に計上されます。出力上限は {limit} トークンです。",
  playWorkspace: "ワークスペース",
  playEmpty: "開発環境で自分のワークスペースを起動して再試行してください。",
  playAccess: "ワークスペースの閲覧権限を確認してください。",
  playSend: "送信",
  playLength: "入力が 8192 バイトを超えています。",
  playGuard: "ガードの承認がないため送信しませんでした。",
  playRoute: "ルート一覧を更新してください。",
  playPending: "利用量の精算待ちです。再試行前に利用量を確認してください。",
  playProvider: "プロバイダーから有効な応答がありません。",
  playLimit: "レートまたは同時実行の上限に達しました。",
  playConflict: "処理中または処理済みです。",
  playDenied: "ワークスペース、モデル権限、利用枠を確認してください。",
  playCredential: "プロバイダーの認証情報を使用できません。組織のシークレット、ルートのバージョンと権限を確認してください。",
  playError: "再試行前にゲートウェイの状態と利用量を確認してください。",
  playTokens: "トークン · 入力 {input} · 出力 {output} · キャッシュ読取 {read} · 書込 {write}",
  batchSync: "モデルの同期と公開",
  batchHint: "初期状態では公開者本人のみ利用できます。100 万トークンあたりの料金を確認してください。出力上限 4096、毎分 60 件、同時 4 件、タイムアウト 60 秒です。",
  batchDenied: "一括公開には料金、ルート、組織シークレットの管理権限が必要です。",
  batchSearch: "読み込み済みモデルを検索",
  batchInput: "入力 / 100 万",
  batchOutput: "出力 / 100 万",
  batchRead: "キャッシュ読取 / 100 万",
  batchWrite: "キャッシュ書込 / 100 万",
  batchConflict: "ルートキーが重複しています。",
  batchConfirm: "料金、クレジット、ルートを確認",
  batchRouteFailed: "料金保存済み。ルート公開を再試行してください。",
  batchPricingFailed: "料金公開に失敗しました。再試行してください。",
  batchBusy: "処理中…",
  batchError: "同期に失敗しました。接続、認証情報、権限を確認してください。",
  batchEmpty: "表示できるモデルがありません。",
  batchPublish: "未公開のルートを公開",
  noModelGrants: "有効なモデル権限がありません。「組織のシークレット」から権限を発行してください。",
  noSecrets: "有効なシークレットがありません。組織のシークレットを追加してください。",
  inputPrice: "入力料金 / 100万トークン",
  outputPrice: "出力料金 / 100万トークン",
  matching: "一致 {count} 件",
  emptyCatalog: "利用可能なモデルがありません。ルートの公開状況を管理者に確認してください。",
  emptyConnections: "接続先が未設定です。",
  emptyPricing: "公開された料金がありません。通貨と料金を確認してください。",
  emptyRoutes: "ルートがありません。先に接続と料金を公開してください。",
  noMatch: "このページに一致する項目はありません。",
  filterReset: "絞り込みを解除",
  providerRates: "プロバイダー費用（100万トークンあたり）",
  creditRates: "消費クレジット（100万トークンあたり）",
  credentialGroup: "認証情報と認証方式",
  targetGroup: "上流接続と料金",
  limitsGroup: "呼び出し制限",
  allProtocols: "すべてのプロトコル",
  eyebrow: "モデルゲートウェイ",
  catalogTitle: "モデルカタログ",
  catalogDescription: "利用可能なモデル、プロトコル、出力上限を確認します。",
  connectionsTitle: "プロバイダー接続",
  connectionsDescription: "プロバイダーの接続先、バージョン、認証情報の参照を管理します。",
  pricingTitle: "料金リビジョン",
  pricingDescription: "通貨と単価を確認し、新しい料金バージョンを公開します。",
  routesTitle: "モデルルート",
  routesDescription: "ルートごとの接続、料金バージョン、呼び出し上限を管理します。",
  catalogBoundaryTitle: "Runtime 対応モデル",
  catalogBoundaryDescription: "公開済みルートだけを表示し、認証情報はブラウザーや Runtime に渡しません。",
  connectionsBoundaryTitle: "平文キーではなく参照",
  connectionsBoundaryDescription: "Secret と許可 ID のみ保存し、API Key は呼び出し時だけ解決します。",
  pricingBoundaryTitle: "不変の会計根拠",
  pricingBoundaryDescription: "料金変更は新リビジョンになり、過去の利用は旧版へ追跡できます。",
  routesBoundaryTitle: "正確なリビジョン固定",
  routesBoundaryDescription: "プロトコル、接続、料金、Runtime 制限をルートごとに固定します。",
  publishConnection: "接続を公開",
  publishPricing: "料金を公開",
  publishRoute: "ルートを公開",
  total: "このページ",
  published: "公開済み",
  inactive: "無効",
  search: "検索",
  searchCatalogPlaceholder: "モデルまたはルートを検索",
  searchConnectionsPlaceholder: "プロバイダーまたは接続を検索",
  searchPricingPlaceholder: "料金リビジョンを検索",
  searchRoutesPlaceholder: "ルートまたは上流モデルを検索",
  allStatuses: "すべての状態",
  active: "有効",
  revoked: "失効済み",
  retired: "廃止済み",
  disabled: "無効化済み",
  routeKey: "ルートキー",
  routeRevision: "ルートリビジョン",
  model: "モデル",
  protocol: "プロトコル",
  maxOutputTokens: "最大出力",
  connectionKey: "接続キー",
  connectionRevision: "接続リビジョン",
  provider: "プロバイダー",
  upstream: "上流 URL",
  authScheme: "認証方式",
  pricingRevision: "料金リビジョン",
  currency: "通貨",
  inputProviderRate: "入力コスト / 100万",
  outputProviderRate: "出力コスト / 100万",
  inputCreditRate: "入力クレジット / 100万",
  outputCreditRate: "出力クレジット / 100万",
  status: "状態",
  revision: "状態リビジョン",
  empty: "条件に一致するレコードはありません。",
  loading: "設定を読み込んでいます…",
  loadFailed: "設定を読み込めませんでした。",
  retry: "再試行",
  previous: "前へ",
  next: "次へ",
  page: "{page} ページ",
  rowsPerPage: "1 ページの行数",
  details: "設定の詳細",
  detailsDescription: "このリビジョンで使用する不変 ID と制限です。",
  close: "閉じる",
  collapse: "折りたたむ",
  actions: "操作",
  moreActions: "その他の操作",
  viewDetails: "詳細",
  revoke: "失効",
  retire: "廃止",
  disable: "無効化",
  connectionDialogTitle: "プロバイダー接続を公開",
  connectionDialogDescription: "既存の認証情報を選択するか、クイック設定で組織のシークレットを登録してください。",
  pricingDialogTitle: "料金リビジョンを公開",
  pricingDialogDescription: "100 万トークンあたりの金額を小数点以下 6 桁まで入力してください。無料の場合は 0 を入力します。",
  routeDialogTitle: "モデルルートを公開",
  routeDialogDescription: "モデル公開前に接続と料金の正確なリビジョンを固定します。",
  revokeTitle: "この接続を失効しますか？",
  revokeDescription: "失効後、新しい呼び出しはこの接続を利用できません。",
  retireTitle: "この料金を廃止しますか？",
  retireDescription: "新しいルートでは使えなくなりますが、過去の根拠は保持されます。",
  disableTitle: "このルートを無効化しますか？",
  disableDescription: "無効版の記録後、Coding Runtime はこのルートを呼び出せません。",
  credentialSecretId: "Secret ID",
  credentialGrantId: "利用許可 ID",
  credentialPurpose: "認証情報の用途",
  authHeaderName: "カスタム Header 名",
  setupSecret: "組織シークレットを保存中",
  setupGrant: "保存済み。認可を発行中",
  setupConnection: "認可済み。接続を公開中",
  setupRetry: "再送信して再開できます。",
  quickMode: "API キーを入力",
  existingMode: "既存のシークレット",
  credentialMode: "認証方法",
  quickSecretPermission: "クイック設定には組織のシークレット管理権限が必要です。既存の認証情報を選択するか、管理者に権限を依頼してください。",
  noCredentialHint: "既存の認証情報を選択するか、クイック設定で組織のシークレットを登録してください。",
  bearer: "Bearer Token",
  xApiKey: "X-API-Key",
  customHeader: "カスタム Header",
  usd: "USD",
  cny: "CNY",
  cacheReadProviderRate: "キャッシュ読取コスト / 100万",
  cacheWriteProviderRate: "キャッシュ書込コスト / 100万",
  cacheReadCreditRate: "キャッシュ読取クレジット / 100万",
  cacheWriteCreditRate: "キャッシュ書込クレジット / 100万",
  upstreamModel: "上流モデル",
  maxRequestBytes: "最大リクエストバイト",
  maxRequestsPerMinute: "毎分リクエスト",
  maxConcurrentInvocations: "同時呼び出し数",
  maxInvocationDuration: "呼び出しタイムアウト（ms）",
  disabledRouteRevision: "無効ルートリビジョン",
  expectedRevision: "期待状態リビジョン",
  cancel: "キャンセル",
  confirmPublish: "公開",
  confirmRevoke: "接続を失効",
  confirmRetire: "料金を廃止",
  confirmDisable: "ルートを無効化",
  working: "処理中…",
  invalidForm: "各項目を確認し、有効な ID と正の整数を入力してください。",
  mutationFailed: "操作に失敗しました。更新して再試行してください。",
  forbidden: "この操作を行う権限がありません。",
  conflict: "リソースが変更されました。更新して再試行してください。",
  rateLimited: "リクエストが多すぎます。しばらく待ってください。",
  responseInvalid: "サービスから不正な応答が返されました。",
  editRoute: "編集",
  probeRoute: "疎通確認",
  routingStrategy: "ルーティング戦略",
  strategyPrimary: "プライマリ直結",
  strategyWeighted: "重み付け分散",
  routingPolicyColumn: "ルーティング戦略",
  routingDirectBadge: "直結",
  routingWeightedBadge: "分散 ×{count}",
  routingFallbackBadge: "フェイルオーバー ×{count}",
  routingOverrideBadge: "上書き ×{count}",
  weightedTargetsGroup: "重み付けターゲットプール",
  addWeightedTarget: "ターゲット追加",
  weightPercent: "重み",
  fallbackChainGroup: "フェイルオーバーチェーン",
  addFallbackTarget: "予備ターゲット追加",
  fallbackHint: "ストリーミング開始前に 429/5xx またはタイムアウトが発生した場合、順に自動切替します。",
  retryStatuses: "対象ステータス",
  retryOnTimeout: "タイムアウト・通信障害時に切替",
  overridesGroup: "スコープ別上書きルール",
  addOverrideTarget: "上書きルール追加",
  overrideHint: "特定の組織・ロール・メンバーを専用接続とモデルへ振り分けます。",
  scopeType: "スコープ種別",
  scopeId: "スコープ ID",
  scopeOrganization: "組織",
  scopeRole: "ロール",
  scopeUser: "メンバー",
  removeItem: "削除",
  probeResultTitle: "疎通確認結果",
  probeRunning: "疎通確認中…",
  probeReachable: "疎通可",
  probeUnreachable: "到達不可",
  probeFailed: "疎通確認に失敗しました。",
  probeRetest: "再確認",
  routeEditDialogTitle: "新しいルート版を公開"
}, Qz = {
  standard: "标准文本费率",
  cache5: "缓存写入 5 分钟",
  cache60: "缓存写入 1 小时",
  storage: "标准费率，不含按时计费的存储费用",
  peak: "仅高峰，固定费率",
  offpeak: "仅低峰，固定费率",
  ratePreset: "费率预设",
  choosePreset: "选择预设或手动填写",
  testConnection: "测试连接",
  testingConnection: "测试中…",
  providerApiKey: "供应商 API Key",
  verifiedPrice: "每百万 Token，依次为输入、输出、缓存读、缓存写。核验日期",
  manualPrice: "无匹配预设，请填写实际费率。免费项需输入 0 并确认。",
  officialSource: "官方来源",
  priceConfirm: "我已确认以上价格，包括所有零费率项。",
  playCost: "本次调用按路由定价计入工作区用量，最多输出 {limit} Token。",
  playWorkspace: "工作区",
  playEmpty: "请先在研发环境中启动自己的工作区，再重试。",
  playAccess: "无法读取工作区，请检查研发资源查看权限。",
  playSend: "发送试跑",
  playLength: "提示词超过 8192 字节。",
  playGuard: "提示词未通过安全护栏，未发送给上游模型。",
  playRoute: "路由不可用，请刷新路由列表。",
  playPending: "用量待结算，请先核对用量记录再重试。",
  playProvider: "供应商拒绝请求或未返回有效回复。",
  playLimit: "已达频率或并发限制，请稍后重试。",
  playConflict: "请求已处理或仍在执行。",
  playDenied: "请检查工作区归属、模型调用权限和额度。",
  playCredential: "无法连接供应商，请检查访问密钥是否有效并重新测试连接。",
  playError: "试跑失败，重试前请检查网关状态和用量。",
  playTokens: "Token · 输入 {input} · 输出 {output} · 缓存读 {read} · 缓存写 {write}",
  batchSync: "查看模型",
  batchHint: "模型列表来自供应商。勾选要启用的模型，确认价格、额度和使用范围。",
  batchDenied: "批量发布需要定价、路由和组织密钥管理权限。",
  batchSearch: "搜索已加载的模型",
  batchInput: "输入 / 百万",
  batchOutput: "输出 / 百万",
  batchRead: "缓存读取 / 百万",
  batchWrite: "缓存写入 / 百万",
  batchConflict: "路由标识重复，请修改。",
  batchConfirm: "已核对价格、额度和使用范围",
  batchRouteFailed: "价格已保存，模型未启用。重试将复用已保存的价格。",
  batchPricingFailed: "定价发布失败，请重试。",
  batchBusy: "正在处理…",
  batchError: "无法获取模型列表",
  batchEmpty: "连接成功，供应商未返回可选模型。",
  batchPublish: "启用所选模型",
  noModelGrants: "该密钥还不能用于模型连接。请联系管理员在「组织密钥」设置使用范围。",
  noSecrets: "没有可用的密钥。请先在「组织密钥」添加密钥。",
  inputPrice: "输入成本 / 百万 Token",
  outputPrice: "输出成本 / 百万 Token",
  matching: "匹配 {count} 条",
  emptyCatalog: "当前没有可调用的模型，请联系管理员确认模型路由是否已发布。",
  emptyConnections: "尚未配置供应商连接。",
  emptyPricing: "尚未发布计价方案。请先核对供应商的币种与费率。",
  emptyRoutes: "请先在模型供应商中配置连接和计价方案，再创建供 Agent 调用的模型。",
  noMatch: "本页没有匹配的记录。",
  filterReset: "清除筛选",
  providerRates: "供应商成本（每百万 Token）",
  creditRates: "额度扣减（每百万 Token）",
  credentialGroup: "连接验证",
  targetGroup: "上游连接与定价",
  limitsGroup: "调用限制",
  allProtocols: "全部协议",
  eyebrow: "模型网关",
  catalogTitle: "模型目录",
  catalogDescription: "查找可调用的模型，确认协议和单次输出上限。点击路由名称查看详情。",
  connectionsTitle: "模型供应商",
  connectionsDescription: "管理供应商连接、查看上游模型和维护计价方案。",
  pricingTitle: "模型中心",
  pricingDescription: "对比每百万 Token 的输入和输出成本。点击计价方案，查看原始费率与额度扣减标准。",
  routesTitle: "模型中心",
  routesDescription: "Agent 通过模型名称调用。路由规则决定由哪个供应商模型处理请求，使用权限决定谁可以调用。",
  catalogBoundaryTitle: "模型可用范围",
  catalogBoundaryDescription: "这里列出团队当前可调用的模型。",
  connectionsBoundaryTitle: "更换访问密钥",
  connectionsBoundaryDescription: "更换后请测试连接，确认团队仍可正常调用模型。",
  pricingBoundaryTitle: "费率生效范围",
  pricingBoundaryDescription: "调整费率后，需要将新方案应用到模型。历史费用不会改变。",
  routesBoundaryTitle: "发布前检查",
  routesBoundaryDescription: "确认模型、价格和调用限制，再发布给团队使用。",
  publishConnection: "添加供应商",
  publishPricing: "新增计价方案",
  publishRoute: "手动配置模型",
  total: "本页记录",
  published: "已发布",
  inactive: "不可用",
  search: "搜索",
  searchCatalogPlaceholder: "搜索本页的模型或路由",
  searchConnectionsPlaceholder: "搜索本页的供应商或连接",
  searchPricingPlaceholder: "搜索本页的方案、模型或币种",
  searchRoutesPlaceholder: "搜索模型名称或供应商连接",
  allStatuses: "全部状态",
  active: "已启用",
  revoked: "已撤销",
  retired: "已停用",
  disabled: "已禁用",
  routeKey: "调用名称",
  routeRevision: "路由版本",
  model: "模型",
  protocol: "协议",
  maxOutputTokens: "最大输出（Token）",
  connectionKey: "连接名称",
  connectionRevision: "连接版本",
  provider: "供应商",
  upstream: "上游地址",
  authScheme: "认证方式",
  pricingRevision: "计价方案",
  currency: "币种",
  inputProviderRate: "输入成本 / 百万",
  outputProviderRate: "输出成本 / 百万",
  inputCreditRate: "输入额度 / 百万",
  outputCreditRate: "输出额度 / 百万",
  status: "状态",
  revision: "状态版本",
  empty: "当前视图没有匹配记录。",
  loading: "正在加载配置…",
  loadFailed: "无法加载配置。",
  retry: "重试",
  previous: "上一页",
  next: "下一页",
  page: "第 {page} 页",
  rowsPerPage: "每页行数",
  details: "配置详情",
  detailsDescription: "查看当前配置与生效范围。",
  close: "关闭",
  collapse: "收起",
  actions: "操作",
  moreActions: "更多操作",
  viewDetails: "详情",
  revoke: "撤销",
  retire: "停用",
  disable: "禁用",
  connectionDialogTitle: "添加供应商",
  connectionDialogDescription: "选择供应商并配置访问凭据。",
  pricingDialogTitle: "发布计价方案",
  pricingDialogDescription: "按每百万 Token 输入货币金额，最多六位小数。免费项请填 0。",
  routeDialogTitle: "手动配置模型",
  routeDialogDescription: "选择已有配置或填写新的调用名称。发布前请核对模型、费用和限额。",
  revokeTitle: "确定撤销此连接？",
  revokeDescription: "撤销后，新调用不能再使用此连接版本。",
  retireTitle: "确定停用此定价？",
  retireDescription: "新路由不能再使用此计价方案，历史依据仍会保留。",
  disableTitle: "确定禁用此路由？",
  disableDescription: "禁用后，开发环境将无法继续通过此路由调用模型。",
  credentialSecretId: "组织密钥",
  credentialGrantId: "可用连接",
  credentialPurpose: "凭据用途",
  authHeaderName: "自定义 Header 名称",
  setupSecret: "正在安全保存 API Key",
  setupGrant: "正在验证连接所需的访问权限",
  setupConnection: "正在启用供应商连接",
  setupRetry: "再次提交可从失败步骤继续。",
  quickMode: "输入 API Key",
  existingMode: "已有密钥",
  credentialMode: "认证方式",
  quickSecretPermission: "快速接入需要组织密钥管理权限。请选择已有凭据，或联系管理员授权。",
  noCredentialHint: "选择已有凭据，或使用快速接入将新凭据保存到组织密钥。",
  bearer: "Bearer Token",
  xApiKey: "X-API-Key",
  customHeader: "自定义 Header",
  usd: "美元 USD",
  cny: "人民币 CNY",
  cacheReadProviderRate: "缓存读取成本 / 百万",
  cacheWriteProviderRate: "缓存写入成本 / 百万",
  cacheReadCreditRate: "缓存读取额度 / 百万",
  cacheWriteCreditRate: "缓存写入额度 / 百万",
  upstreamModel: "模型名称",
  maxRequestBytes: "最大请求字节",
  maxRequestsPerMinute: "每分钟请求数",
  maxConcurrentInvocations: "并发调用数",
  maxInvocationDuration: "调用超时（毫秒）",
  disabledRouteRevision: "禁用路由版本",
  expectedRevision: "预期状态版本",
  cancel: "取消",
  confirmPublish: "确认发布",
  confirmRevoke: "确认撤销连接",
  confirmRetire: "确认停用定价",
  confirmDisable: "确认禁用路由",
  working: "处理中…",
  invalidForm: "请检查字段，并使用合法标识符和正整数。",
  mutationFailed: "操作失败，请刷新后重试。",
  forbidden: "你已无权执行此操作。",
  conflict: "资源已发生变化，请刷新后重试。",
  rateLimited: "请求过于频繁，请稍后重试。",
  responseInvalid: "服务返回了不合法的响应。",
  editRoute: "管理",
  probeRoute: "检测",
  routingStrategy: "路由策略",
  strategyPrimary: "默认直连",
  strategyWeighted: "按权重分配",
  routingPolicyColumn: "路由策略",
  routingDirectBadge: "直连",
  routingWeightedBadge: "权重 ×{count}",
  routingFallbackBadge: "容灾 ×{count}",
  routingOverrideBadge: "覆盖 ×{count}",
  weightedTargetsGroup: "权重分流目标池",
  addWeightedTarget: "添加分流目标",
  weightPercent: "权重",
  fallbackChainGroup: "故障切换",
  addFallbackTarget: "添加备用目标",
  fallbackHint: "当主目标返回 429 限流、5xx 故障或连接超时且尚未开始流式输出时，按顺序自动降级。",
  retryStatuses: "触发状态码",
  retryOnTimeout: "超时/网络异常自动降级",
  overridesGroup: "按部门、角色或成员指定连接",
  addOverrideTarget: "添加覆盖规则",
  overrideHint: "为特定组织、角色或成员指定专属上游连接与模型。",
  scopeType: "范围类型",
  scopeId: "范围 ID",
  scopeOrganization: "组织",
  scopeRole: "角色",
  scopeUser: "成员",
  removeItem: "移除",
  probeResultTitle: "上游连通性检测",
  probeRunning: "正在检测连通性…",
  probeReachable: "连通",
  probeUnreachable: "不可达",
  probeFailed: "连通性检测失败，请稍后重试。",
  probeRetest: "重新检测",
  routeEditDialogTitle: "管理模型"
}, Wz = { "en-US": Xz, "zh-CN": Qz, "ja-JP": Zz };
function Jz(t) {
  const i = t.trim().toLowerCase();
  return i === "zh" || i.startsWith("zh-") ? "zh-CN" : i === "ja" || i.startsWith("ja-") ? "ja-JP" : "en-US";
}
function e3(t) {
  const i = Jz(t), r = Wz[i], l = new Intl.NumberFormat(i);
  return {
    locale: i,
    text(s, u = {}) {
      return Object.entries(u).reduce((f, [p, g]) => f.replaceAll(`{${p}}`, String(g)), r[s]);
    },
    number(s) {
      return l.format(s);
    }
  };
}
function t3({ host: t, area: i }) {
  const r = m.useMemo(() => e3(t.locale), [t.locale]), [l, s] = m.useState({ items: [] }), [u, f] = m.useState(!0), [p, g] = m.useState(!1), [b, C] = m.useState(0), [v, y] = m.useState(0), [_, w] = m.useState([""]), [S, R] = m.useState(20), [E, A] = m.useState(""), [N, D] = m.useState(""), [j, P] = m.useState(""), $ = !!(E.trim() || N || j);
  function G() {
    A(""), D(""), P("");
  }
  const [W, Q] = m.useState(), re = r.locale === "zh-CN", ce = i !== "catalog", ge = Gc(t, i === "routes" ? "catalog" : i, b), ye = (te) => t.hasCapability(No[te]) && (!t.availablePages || t.availablePages.includes("/models/" + te)), he = ye("connections") ? "connections" : "pricing", [K, oe] = m.useState({}), J = m.useRef(/* @__PURE__ */ new Set());
  m.useEffect(() => () => {
    for (const te of J.current) te.abort();
  }, [t]);
  async function fe(te) {
    const Ae = zt(te), ot = new AbortController();
    J.current.add(ot), oe((hn) => ({ ...hn, [Ae]: { message: re ? "检测中…" : "Checking…" } }));
    try {
      await Dm(t, te, void 0, ot.signal), ot.signal.aborted || oe((hn) => ({ ...hn, [Ae]: { message: re ? "模型列表可读取" : "Discovery OK", time: (/* @__PURE__ */ new Date()).toLocaleTimeString(r.locale), ok: !0 } }));
    } catch (hn) {
      ot.signal.aborted || oe((ko) => ({ ...ko, [Ae]: { message: jb(hn, re), time: (/* @__PURE__ */ new Date()).toLocaleTimeString(r.locale), ok: !1 } }));
    } finally {
      J.current.delete(ot);
    }
  }
  const [ae, ne] = m.useState(), [ue, Ce] = m.useState(), [O, q] = m.useState(!1), [F, ie] = m.useState(), [be, Se] = m.useState(), [le, se] = m.useState({});
  async function pe(te) {
    Ce({ kind: "routes", value: te }), se((Ae) => {
      var ot;
      return { ...Ae, [te.routeKey]: { loading: !0, result: (ot = Ae[te.routeKey]) == null ? void 0 : ot.result } };
    });
    try {
      const Ae = await dT(t, te.routeKey);
      se((ot) => ({ ...ot, [te.routeKey]: { loading: !1, result: Ae } }));
    } catch {
      se((Ae) => ({ ...Ae, [te.routeKey]: { loading: !1, error: !0 } }));
    }
  }
  m.useEffect(() => {
    const te = new AbortController();
    return f(!0), g(!1), n3(t, i, _[v] || void 0, te.signal, S).then((Ae) => {
      te.signal.aborted || s(Ae);
    }).catch(() => {
      te.signal.aborted || g(!0);
    }).finally(() => {
      te.signal.aborted || f(!1);
    }), () => te.abort();
  }, [t, i, v, _, S, b]);
  const L = m.useMemo(() => {
    const te = E.trim().toLowerCase();
    return l.items.filter((Ae) => {
      const ot = te === "" || m3(Ae).includes(te) || Ae.kind === "pricing" && Lp(ge.routes ?? [], Ae.value).some((Fa) => Fa.toLowerCase().includes(te)), hn = N === "" || Cm(Ae) === N, ko = !j || Ae.kind === "catalog" && Ae.value.protocol === j;
      return ot && hn && ko;
    });
  }, [E, l.items, N, j, ge]), Z = Array.from(new Set(l.items.flatMap((te) => te.kind === "catalog" ? [te.value.protocol] : []))), ee = l.items.filter((te) => ["revoked", "retired", "disabled"].includes(Cm(te))).length, me = m.useMemo(
    () => o3(i, r, ge, K, fe, t, Ce, Se, (te) => {
      ie(te), q(!0);
    }, pe, (te) => ne({ connection: te }), t.hasCapability("model.invoke") ? Q : void 0),
    [i, r, t, K, ge]
  ), we = Yz({ data: L, columns: me, getCoreRowModel: Gz() }), Ee = i3(i, r), dt = { catalog: "emptyCatalog", connections: "emptyConnections", pricing: "emptyPricing", routes: "emptyRoutes" };
  function It() {
    q(!1), ie(void 0), Se(void 0), Ce(void 0), C((te) => te + 1);
  }
  function Ht(te) {
    R(te), y(0), w([""]);
  }
  function ze() {
    l.nextCursor && (w((te) => [...te.slice(0, v + 1), l.nextCursor ?? ""]), y((te) => te + 1));
  }
  return /* @__PURE__ */ h.jsxs("main", { className: "pm-page", children: [
    /* @__PURE__ */ h.jsxs("header", { className: "pm-page-header", children: [
      /* @__PURE__ */ h.jsx("div", { className: "pm-title-block", children: /* @__PURE__ */ h.jsxs("div", { className: "praxis-title", children: [
        /* @__PURE__ */ h.jsx("h1", { children: ce ? r.text("routesTitle") : Ee.title }),
        /* @__PURE__ */ h.jsx("praxis-tip", { label: Ee.title || Ee.boundaryTitle, text: [Ee.description, Ee.boundaryDescription].filter(Boolean).join(`

`) })
      ] }) }),
      /* @__PURE__ */ h.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        i === "connections" && ye("pricing") && /* @__PURE__ */ h.jsx(Ue, { onClick: () => {
          var te;
          return (te = t.openModelPage) == null ? void 0 : te.call(t, "/models/pricing");
        }, children: re ? "计价方案" : "Pricing" }),
        i === "pricing" && ye("connections") && /* @__PURE__ */ h.jsxs(Ue, { variant: "ghost", onClick: () => {
          var te;
          return (te = t.openModelPage) == null ? void 0 : te.call(t, "/models/connections");
        }, children: [
          /* @__PURE__ */ h.jsx(pb, { size: 16 }),
          re ? "返回供应商" : "Providers"
        ] }),
        Ee.action && /* @__PURE__ */ h.jsxs(Ue, { variant: "primary", onClick: () => {
          ie(void 0), q(!0);
        }, children: [
          /* @__PURE__ */ h.jsx(wa, { size: 16 }),
          i === "routes" ? re ? "新建模型" : "New model" : Ee.action
        ] })
      ] })
    ] }),
    ce && /* @__PURE__ */ h.jsxs("div", { "data-praxis-tabs": !0, role: "tablist", "aria-label": r.text("routesTitle"), children: [
      ye("routes") && /* @__PURE__ */ h.jsx(Ue, { role: "tab", variant: "ghost", "aria-selected": i === "routes", onClick: () => {
        var te;
        return (te = t.openModelPage) == null ? void 0 : te.call(t, "/models/routes");
      }, children: re ? "模型列表" : "Models" }),
      ye(he) && /* @__PURE__ */ h.jsx(Ue, { role: "tab", variant: "ghost", "aria-selected": i !== "routes", onClick: () => {
        var te;
        return (te = t.openModelPage) == null ? void 0 : te.call(t, "/models/" + he);
      }, children: re ? "模型供应商" : "Providers" })
    ] }),
    i === "pricing" && /* @__PURE__ */ h.jsx("h2", { children: re ? "计价方案" : "Pricing" }),
    ge.failed && /* @__PURE__ */ h.jsxs("p", { role: "alert", children: [
      re ? "关联数据加载失败。" : "Related data unavailable.",
      /* @__PURE__ */ h.jsx(Ue, { variant: "ghost", onClick: () => C((te) => te + 1), children: r.text("retry") })
    ] }),
    /* @__PURE__ */ h.jsxs("section", { className: "pm-workspace", "data-area": i, "aria-busy": u, children: [
      !p && !u && i !== "catalog" && /* @__PURE__ */ h.jsxs("div", { className: "pm-summary", "aria-label": r.text("total"), children: [
        /* @__PURE__ */ h.jsx($p, { label: r.text("total"), value: l.items.length }),
        /* @__PURE__ */ h.jsx($p, { label: r.text(i === "connections" ? "active" : "published"), value: l.items.length - ee, tone: "success" }),
        /* @__PURE__ */ h.jsx($p, { label: r.text(i === "connections" ? "revoked" : i === "pricing" ? "retired" : "disabled"), value: ee, tone: ee > 0 ? "warning" : void 0 })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "pm-toolbar", children: [
        /* @__PURE__ */ h.jsxs("label", { className: "pm-search", children: [
          /* @__PURE__ */ h.jsx("span", { className: "pm-sr-only", children: r.text("search") }),
          /* @__PURE__ */ h.jsx(IP, { size: 16, "aria-hidden": "true" }),
          /* @__PURE__ */ h.jsx(mn, { type: "search", value: E, onChange: (te) => A(te.target.value), placeholder: Ee.searchPlaceholder })
        ] }),
        i === "catalog" && /* @__PURE__ */ h.jsx(
          jn,
          {
            "aria-label": r.text("protocol"),
            value: j,
            onChange: (te) => P(te.target.value),
            options: [{ value: "", label: r.text("allProtocols") }, ...Z.map((te) => ({ value: te, label: Na(te) }))]
          }
        ),
        i !== "catalog" ? /* @__PURE__ */ h.jsx(
          jn,
          {
            "aria-label": r.text("status"),
            value: N,
            onChange: (te) => D(te.target.value),
            options: [
              { value: "", label: r.text("allStatuses") },
              ...p3(i).map((te) => ({ value: te, label: r.text(te) }))
            ]
          }
        ) : null,
        $ && L.length > 0 && /* @__PURE__ */ h.jsx(Ue, { variant: "ghost", onClick: G, children: r.text("filterReset") }),
        $ && !u && !p && /* @__PURE__ */ h.jsx("span", { role: "status", className: "pm-count", children: r.text("matching", { count: L.length }) })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "pm-table-shell", "data-praxis-records": !0, children: /* @__PURE__ */ h.jsxs("table", { children: [
        /* @__PURE__ */ h.jsx("thead", { children: we.getHeaderGroups().map((te) => /* @__PURE__ */ h.jsx("tr", { children: te.headers.map((Ae) => /* @__PURE__ */ h.jsx("th", { "data-column": Ae.column.id, children: Sb(Ae.column.columnDef.header, Ae.getContext()) }, Ae.id)) }, te.id)) }),
        /* @__PURE__ */ h.jsxs("tbody", { children: [
          u ? /* @__PURE__ */ h.jsx(Ip, { columns: me.length, text: r.text("loading") }) : null,
          !u && p ? /* @__PURE__ */ h.jsx(Ip, { columns: me.length, text: r.text("loadFailed"), action: r.text("retry"), onAction: () => C((te) => te + 1) }) : null,
          !u && !p && we.getRowModel().rows.length === 0 ? /* @__PURE__ */ h.jsx(Ip, { columns: me.length, text: r.text($ ? "noMatch" : dt[i]), action: $ ? r.text("filterReset") : void 0, onAction: G }) : null,
          !u && !p ? we.getRowModel().rows.map((te) => /* @__PURE__ */ h.jsx("tr", { onClick: (Ae) => {
            if (!(Ae.target instanceof Element && Ae.target.closest("button,a,input,select,textarea,[role=button]"))) {
              if (te.original.kind === "routes") {
                ie(te.original.value), q(!0);
                return;
              }
              Ce((ot) => ot && wm(ot) === wm(te.original) && _m(ot) === _m(te.original) ? void 0 : te.original);
            }
          }, children: te.getVisibleCells().map((Ae) => /* @__PURE__ */ h.jsx("td", { "data-column": Ae.column.id, "data-label": typeof Ae.column.columnDef.header == "string" ? Ae.column.columnDef.header : void 0, children: Sb(Ae.column.columnDef.cell, Ae.getContext()) }, Ae.id)) }, te.id)) : null
        ] })
      ] }) }),
      (l.items.length > 0 || v > 0) && /* @__PURE__ */ h.jsxs("footer", { className: "pm-pagination", children: [
        /* @__PURE__ */ h.jsx("span", { children: r.text("page", { page: v + 1 }) }),
        /* @__PURE__ */ h.jsxs("div", { className: "pm-pagination__controls", children: [
          /* @__PURE__ */ h.jsxs("label", { children: [
            /* @__PURE__ */ h.jsx("span", { children: r.text("rowsPerPage") }),
            /* @__PURE__ */ h.jsx(
              jn,
              {
                "aria-label": r.text("rowsPerPage"),
                value: String(S),
                onChange: (te) => Ht(Number(te.target.value)),
                options: [
                  { value: "10", label: "10" },
                  { value: "20", label: "20" },
                  { value: "50", label: "50" },
                  { value: "100", label: "100" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ h.jsxs(Ue, { variant: "ghost", disabled: v === 0 || u, onClick: () => y((te) => te - 1), children: [
            /* @__PURE__ */ h.jsx(pb, { size: 16, "aria-hidden": "true" }),
            r.text("previous")
          ] }),
          /* @__PURE__ */ h.jsxs(Ue, { variant: "ghost", disabled: !l.nextCursor || u, onClick: ze, children: [
            r.text("next"),
            /* @__PURE__ */ h.jsx(NP, { size: 16, "aria-hidden": "true" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ h.jsx(
      l3,
      {
        item: ue,
        t: r,
        probeState: (ue == null ? void 0 : ue.kind) === "routes" ? le[ue.value.routeKey] : void 0,
        onProbe: (ue == null ? void 0 : ue.kind) === "routes" ? () => void pe(ue.value) : void 0,
        onOpenChange: (te) => {
          te || Ce(void 0);
        },
        onSync: Lw(t) && (ue == null ? void 0 : ue.kind) === "connections" && ue.value.status === "active" ? () => {
          ne({ connection: ue.value }), Ce(void 0);
        } : void 0,
        onDanger: Se
      }
    ),
    W && /* @__PURE__ */ h.jsx(YP, { route: W, host: t, t: r, close: () => Q(void 0) }),
    ae && /* @__PURE__ */ h.jsx(iz, { host: t, source: ae, t: r, close: () => {
      ne(void 0), C((te) => te + 1);
    } }),
    /* @__PURE__ */ h.jsx(
      a3,
      {
        area: i,
        open: O,
        initialRoute: F,
        host: t,
        t: r,
        onOpenChange: (te) => {
          q(te), te || ie(void 0);
        },
        onComplete: It
      }
    ),
    /* @__PURE__ */ h.jsx(f3, { target: be, host: t, t: r, onOpenChange: (te) => {
      te || Se(void 0);
    }, onComplete: It })
  ] });
}
async function n3(t, i, r, l, s) {
  let u;
  switch (i) {
    case "catalog":
      u = await wb(t, r, l, s);
      break;
    case "connections":
      u = await Wc(t, r, l, s);
      break;
    case "pricing":
      u = await Tm(t, r, l, s);
      break;
    case "routes":
      u = await Mm(t, r, l, s);
      break;
  }
  return { items: u.items.map((f) => ({ kind: i, value: f })), ...u.nextCursor ? { nextCursor: u.nextCursor } : {} };
}
function i3(t, i) {
  switch (t) {
    case "catalog":
      return {
        title: i.text("catalogTitle"),
        description: i.text("catalogDescription"),
        boundaryTitle: i.text("catalogBoundaryTitle"),
        boundaryDescription: i.text("catalogBoundaryDescription"),
        searchPlaceholder: i.text("searchCatalogPlaceholder")
      };
    case "connections":
      return {
        title: i.text("connectionsTitle"),
        description: i.text("connectionsDescription"),
        boundaryTitle: i.text("connectionsBoundaryTitle"),
        boundaryDescription: i.text("connectionsBoundaryDescription"),
        searchPlaceholder: i.text("searchConnectionsPlaceholder"),
        action: i.text("publishConnection")
      };
    case "pricing":
      return {
        title: i.text("pricingTitle"),
        description: i.text("pricingDescription"),
        boundaryTitle: i.text("pricingBoundaryTitle"),
        boundaryDescription: i.text("pricingBoundaryDescription"),
        searchPlaceholder: i.text("searchPricingPlaceholder"),
        action: i.text("publishPricing")
      };
    case "routes":
      return {
        title: i.text("routesTitle"),
        description: i.text("routesDescription"),
        boundaryTitle: i.text("routesBoundaryTitle"),
        boundaryDescription: i.text("routesBoundaryDescription"),
        searchPlaceholder: i.text("searchRoutesPlaceholder"),
        action: i.text("publishRoute")
      };
  }
}
function ai(t, i) {
  const r = Math.trunc(t / 1e6), l = String(t % 1e6).padStart(6, "0").replace(/0+$/, "");
  return i.number(r) + "." + l.padEnd(2, "0");
}
function o3(t, i, r, l, s, u, f, p, g, b, C, v) {
  const y = (S, R) => /* @__PURE__ */ h.jsx(mb, { onClick: () => f(S), children: /* @__PURE__ */ h.jsx("strong", { children: R }) }), _ = i.locale === "zh-CN", w = {
    id: "actions",
    header: i.text("actions"),
    cell: ({ row: S }) => {
      var A;
      const R = S.original, E = [];
      return R.kind === "connections" ? (E.push({ key: "check", label: _ ? "检测连接" : "Check connection", disabled: R.value.status !== "active" || ((A = l[zt(R.value)]) == null ? void 0 : A.ok) === void 0 && !!l[zt(R.value)], onClick: () => s(R.value) }), Lw(u) && E.push({ key: "sync", label: i.text("batchSync"), disabled: R.value.status !== "active", onClick: () => C(R.value) }), E.push({ key: "revoke", label: i.text("revoke"), variant: "danger", disabled: R.value.status !== "active", onClick: () => p(R) })) : R.kind === "pricing" ? E.push({ key: "retire", label: i.text("retire"), variant: "danger", disabled: R.value.status !== "published", onClick: () => p(R) }) : R.kind === "routes" && (E.push({ key: "edit", label: _ ? "管理" : "Manage", onClick: () => g(R.value) }), v && R.value.status === "published" && E.push({ key: "playground", label: _ ? "试用" : "Playground", onClick: () => v(R.value) }), E.push(
        { key: "probe", label: i.text("probeRoute"), disabled: R.value.status !== "published", onClick: () => b(R.value) },
        { key: "disable", label: i.text("disable"), variant: "danger", disabled: R.value.status !== "published", onClick: () => p(R) }
      )), /* @__PURE__ */ h.jsx(FP, { moreLabel: i.text("moreActions"), actions: E });
    }
  };
  return t === "catalog" ? [
    { id: "route", header: i.text("routeKey"), cell: ({ row: S }) => y(S.original, S.original.kind === "catalog" ? S.original.value.routeKey : "") },
    { id: "model", header: i.text("model"), cell: ({ row: S }) => S.original.kind === "catalog" ? /* @__PURE__ */ h.jsx(yt, { children: S.original.value.model }) : null },
    { id: "protocol", header: i.text("protocol"), cell: ({ row: S }) => S.original.kind === "catalog" ? Na(S.original.value.protocol) : null },
    { id: "limit", header: i.text("maxOutputTokens"), cell: ({ row: S }) => S.original.kind === "catalog" ? i.number(S.original.value.maxOutputTokens) : null }
  ] : t === "connections" ? [
    { id: "connection", header: i.text("connectionKey"), cell: ({ row: S }) => S.original.kind === "connections" ? /* @__PURE__ */ h.jsxs("span", { className: "pm-versioned", children: [
      y(S.original, S.original.value.connectionKey),
      /* @__PURE__ */ h.jsx(Hc, { status: S.original.value.status, t: i })
    ] }) : null },
    { id: "provider", header: i.text("provider"), cell: ({ row: S }) => S.original.kind === "connections" ? /* @__PURE__ */ h.jsxs("span", { className: "pm-versioned", children: [
      S.original.value.provider,
      /* @__PURE__ */ h.jsx("small", { children: Ww(S.original.value.authScheme, i) })
    ] }) : null },
    { id: "upstream", header: i.text("upstream"), cell: ({ row: S }) => S.original.kind === "connections" ? /* @__PURE__ */ h.jsx("span", { className: "pm-domain", title: Rm(S.original.value.upstream), children: Rm(S.original.value.upstream) }) : null },
    ...u.hasCapability(No.routes) ? [{ id: "count", header: _ ? "路由使用的模型" : "Models", cell: ({ row: S }) => S.original.kind === "connections" && r.routes ? Lp(r.routes, S.original.value).length : "—" }] : [],
    { id: "health", header: _ ? "连接检测" : "Connection check", cell: ({ row: S }) => {
      if (S.original.kind !== "connections" || S.original.value.status !== "active") return "—";
      const R = l[zt(S.original.value)];
      return R ? /* @__PURE__ */ h.jsxs("span", { role: "status", className: "pm-check", "data-ok": R.ok, title: R.message, children: [
        R.ok === !1 ? _ ? "检测失败" : "Failed" : R.message,
        /* @__PURE__ */ h.jsx("small", { children: R.time }),
        R.ok === !1 && /* @__PURE__ */ h.jsx("small", { children: R.message })
      ] }) : _ ? "未检测" : "Unchecked";
    } },
    w
  ] : t === "pricing" ? [
    { id: "pricing", header: i.text("pricingRevision"), cell: ({ row: S }) => y(S.original, S.original.kind === "pricing" ? S.original.value.pricingRevision : "") },
    ...u.hasCapability(No.routes) ? [{ id: "linked", header: _ ? "关联模型" : "Models", cell: ({ row: S }) => S.original.kind === "pricing" && r.routes ? Lp(r.routes, S.original.value).join("、") || (_ ? "未关联" : "Unassigned") : "—" }] : [],
    { id: "currency", header: i.text("currency"), cell: ({ row: S }) => S.original.kind === "pricing" ? S.original.value.currency : null },
    { id: "input", header: i.text("inputPrice"), cell: ({ row: S }) => S.original.kind === "pricing" ? ai(S.original.value.inputProviderMicrosPerMillion, i) : null },
    { id: "output", header: i.text("outputPrice"), cell: ({ row: S }) => S.original.kind === "pricing" ? ai(S.original.value.outputProviderMicrosPerMillion, i) : null },
    { id: "status", header: i.text("status"), cell: ({ row: S }) => S.original.kind === "pricing" ? /* @__PURE__ */ h.jsx(Hc, { status: S.original.value.status, t: i }) : null },
    w
  ] : [
    { id: "route", header: _ ? "模型名称（Agent 调用）" : "Model name (Agent)", cell: ({ row: S }) => {
      const R = S.original;
      return R.kind === "routes" ? /* @__PURE__ */ h.jsx(mb, { onClick: () => g(R.value), children: R.value.routeKey }) : null;
    } },
    { id: "connection", header: _ ? "供应商连接 · 模型" : "Provider connection · model", cell: ({ row: S }) => {
      var A;
      const R = S.original;
      if (R.kind !== "routes") return null;
      const E = R.value.routingPolicy;
      return (E == null ? void 0 : E.strategy) === "weighted" ? (A = E.targets) == null ? void 0 : A.map((N, D) => /* @__PURE__ */ h.jsxs("div", { children: [
        N.connectionKey,
        " · ",
        N.upstreamModel,
        " (",
        N.weight,
        "%)"
      ] }, D)) : /* @__PURE__ */ h.jsxs("span", { children: [
        R.value.connectionKey,
        " · ",
        R.value.upstreamModel
      ] });
    } },
    { id: "strategy", header: i.text("routingStrategy"), cell: ({ row: S }) => S.original.kind === "routes" ? /* @__PURE__ */ h.jsx(r3, { policy: S.original.value.routingPolicy, t: i }) : null },
    { id: "audience", header: _ ? "使用范围" : "Access", cell: ({ row: S }) => {
      var A, N;
      if (S.original.kind !== "routes") return null;
      const R = ((N = (A = S.original.value.routingPolicy) == null ? void 0 : A.accessRules) == null ? void 0 : N.filter((D) => D.status !== "disabled")) ?? [], E = { all: "全体成员", organization: "部门", user: "成员", role: "角色" };
      return R.map((D) => (D.effect === "deny" ? _ ? "拒绝 " : "Deny " : "") + (_ ? E[D.scopeType] : D.scopeType) + (D.scopeId ? " · " + D.scopeId : "")).join("、") || (_ ? "未授权" : "No access");
    } },
    { id: "status", header: i.text("status"), cell: ({ row: S }) => S.original.kind === "routes" ? /* @__PURE__ */ h.jsx(Hc, { status: S.original.value.status, t: i }) : null },
    w
  ];
}
function r3({ policy: t, t: i }) {
  var u, f, p;
  const r = (t == null ? void 0 : t.strategy) === "weighted" ? ((u = t.targets) == null ? void 0 : u.length) ?? 0 : 0, l = ((f = t == null ? void 0 : t.fallbacks) == null ? void 0 : f.length) ?? 0, s = ((p = t == null ? void 0 : t.overrides) == null ? void 0 : p.length) ?? 0;
  return r === 0 && l === 0 && s === 0 ? /* @__PURE__ */ h.jsx(Mo, { tone: "neutral", children: i.text("routingDirectBadge") }) : /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-badges", children: [
    (t == null ? void 0 : t.strategy) === "low_cost" || (t == null ? void 0 : t.strategy) === "low_latency" ? /* @__PURE__ */ h.jsx(Mo, { tone: "success", children: t.strategy === "low_cost" ? "低成本优先" : "低延迟优先" }) : null,
    r > 0 ? /* @__PURE__ */ h.jsx(Mo, { tone: "success", children: i.text("routingWeightedBadge", { count: r }) }) : null,
    l > 0 ? /* @__PURE__ */ h.jsx(Mo, { tone: "warning", children: i.text("routingFallbackBadge", { count: l }) }) : null,
    s > 0 ? /* @__PURE__ */ h.jsx(Mo, { tone: "neutral", children: i.text("routingOverrideBadge", { count: s }) }) : null
  ] });
}
function l3({
  item: t,
  t: i,
  probeState: r,
  onProbe: l,
  onSync: s,
  onOpenChange: u,
  onDanger: f
}) {
  const [p, g] = m.useState(!1);
  if (!t) return null;
  const b = g3(t, i), C = t.kind === "connections" ? t.value.status === "active" : t.kind === "pricing" || t.kind === "routes" ? t.value.status === "published" : !1, v = () => {
    var w;
    if (t.kind !== "routes") return;
    const _ = `curl -X POST "${typeof window < "u" ? window.location.origin : "http://127.0.0.1:31800"}/api/llm/routes/${t.value.routeKey}/v1/chat/completions" \\
  -H "Authorization: Bearer <YOUR_TOKEN>" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"${t.value.routeKey}","messages":[{"role":"user","content":"Hello"}]}'`;
    (w = navigator.clipboard) == null || w.writeText(_).then(() => {
      g(!0), window.setTimeout(() => g(!1), 1800);
    });
  };
  return /* @__PURE__ */ h.jsxs(GP, { open: !0, title: wm(t), description: i.text("detailsDescription"), collapseLabel: i.text("collapse"), onClose: () => u(!1), children: [
    /* @__PURE__ */ h.jsxs("div", { className: "pm-detail-status", children: [
      /* @__PURE__ */ h.jsx(Hc, { status: Cm(t), t: i }),
      /* @__PURE__ */ h.jsxs("span", { children: [
        i.text("revision"),
        ": ",
        _m(t)
      ] })
    ] }),
    t.kind === "routes" && (r || l) ? /* @__PURE__ */ h.jsxs("section", { className: "pm-probe-card", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pm-probe-card__head", children: [
        /* @__PURE__ */ h.jsx("strong", { children: i.text("probeResultTitle") }),
        /* @__PURE__ */ h.jsxs("div", { style: { display: "flex", gap: "6px", alignItems: "center" }, children: [
          t.value.protocol === "openai_chat" && /* @__PURE__ */ h.jsx(Ue, { variant: "ghost", type: "button", onClick: v, children: p ? "已复制 cURL" : "复制 cURL" }),
          l && t.value.status === "published" ? /* @__PURE__ */ h.jsx(Ue, { variant: "ghost", disabled: r == null ? void 0 : r.loading, onClick: l, children: r != null && r.loading ? i.text("probeRunning") : i.text("probeRetest") }) : null
        ] })
      ] }),
      r != null && r.loading ? /* @__PURE__ */ h.jsx("p", { className: "pm-probe-card__note", children: i.text("probeRunning") }) : null,
      r != null && r.error ? /* @__PURE__ */ h.jsx("p", { className: "pm-probe-card__error", children: i.text("probeFailed") }) : null,
      r != null && r.result ? /* @__PURE__ */ h.jsx("ul", { className: "pm-probe-list", children: r.result.targets.map((y, _) => /* @__PURE__ */ h.jsxs("li", { className: "pm-probe-row", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pm-probe-row__main", children: [
          /* @__PURE__ */ h.jsx(Mo, { tone: y.reachable ? "success" : "danger", children: y.reachable ? i.text("probeReachable") : i.text("probeUnreachable") }),
          /* @__PURE__ */ h.jsxs(yt, { children: [
            y.connectionKey,
            "@",
            y.connectionRevision
          ] }),
          /* @__PURE__ */ h.jsx("span", { className: "pm-probe-row__model", children: y.upstreamModel })
        ] }),
        /* @__PURE__ */ h.jsxs("div", { className: "pm-probe-row__meta", children: [
          /* @__PURE__ */ h.jsxs("span", { children: [
            "探测 ",
            y.latencyMs,
            " ms"
          ] }),
          y.selection ? /* @__PURE__ */ h.jsx("span", { children: y.selection }) : null,
          y.httpStatus > 0 ? /* @__PURE__ */ h.jsxs("span", { children: [
            "HTTP ",
            y.httpStatus
          ] }) : null,
          y.errorClass ? /* @__PURE__ */ h.jsx("span", { children: y.errorClass }) : null
        ] })
      ] }, `${y.role}-${y.connectionKey}-${_}`)) }) : null
    ] }) : null,
    /* @__PURE__ */ h.jsx("dl", { className: "pm-detail-grid", children: b.map(([y, _]) => /* @__PURE__ */ h.jsxs("div", { children: [
      /* @__PURE__ */ h.jsx("dt", { children: y }),
      /* @__PURE__ */ h.jsx("dd", { children: _ })
    ] }, y)) }),
    s && /* @__PURE__ */ h.jsx(Ue, { onClick: s, children: i.text("batchSync") }),
    C ? /* @__PURE__ */ h.jsx("div", { className: "pm-drawer-actions", children: /* @__PURE__ */ h.jsx(Ue, { variant: "danger", onClick: () => f(t), children: h3(t, i) }) }) : null
  ] });
}
function a3({ area: t, open: i, initialRoute: r, host: l, t: s, onOpenChange: u, onComplete: f }) {
  return t === "catalog" ? null : t === "connections" ? /* @__PURE__ */ h.jsx(c3, { open: i, host: l, t: s, onOpenChange: u, onComplete: f }) : t === "pricing" ? /* @__PURE__ */ h.jsx(u3, { open: i, host: l, t: s, onOpenChange: u, onComplete: f }) : i && /* @__PURE__ */ h.jsx(d3, { open: i, initialRoute: r, host: l, t: s, onOpenChange: u, onComplete: f });
}
const Lc = [
  { label: "OpenAI（在线直连）", provider: "openai", upstream: "https://api.openai.com", authScheme: "bearer", connectionKey: "openai-main" },
  { label: "Anthropic（在线直连）", provider: "anthropic", upstream: "https://api.anthropic.com", authScheme: "x_api_key", connectionKey: "anthropic-main" },
  { label: "Google Gemini（在线直连）", provider: "google", upstream: "https://generativelanguage.googleapis.com", authScheme: "bearer", connectionKey: "gemini-main" },
  { label: "DeepSeek（在线直连）", provider: "deepseek", upstream: "https://api.deepseek.com", authScheme: "bearer", connectionKey: "deepseek-main" },
  { label: "通义千问 DashScope（在线直连）", provider: "qwen", upstream: "https://dashscope.aliyuncs.com", authScheme: "bearer", connectionKey: "qwen-main" },
  { label: "火山引擎 Ark（在线直连）", provider: "volcengine", upstream: "https://ark.cn-beijing.volces.com", authScheme: "bearer", connectionKey: "volcengine-main" },
  { label: "OpenRouter（聚合网关）", provider: "openrouter", upstream: "https://openrouter.ai", authScheme: "bearer", connectionKey: "openrouter-main" },
  { label: "Verdent / OpenRouter 兼容聚合", provider: "openrouter-compat", upstream: "https://openrouter.ai", authScheme: "bearer", connectionKey: "aggregator-main" },
  { label: "私有化 vLLM（内网部署）", provider: "vllm", upstream: "http://127.0.0.1:8000", authScheme: "bearer", connectionKey: "vllm-private", privateMode: !0 },
  { label: "私有化 Ollama（内网部署）", provider: "ollama", upstream: "http://127.0.0.1:11434", authScheme: "bearer", connectionKey: "ollama-private", privateMode: !0 },
  { label: "私有化 SGLang（内网部署）", provider: "sglang", upstream: "http://127.0.0.1:30000", authScheme: "bearer", connectionKey: "sglang-private", privateMode: !0 },
  { label: "自建 OpenAI 兼容网关（私有化）", provider: "private-openai", upstream: "http://127.0.0.1:8080", authScheme: "bearer", connectionKey: "private-gateway", privateMode: !0 }
], Qw = new Set(Lc.filter((t) => t.privateMode).map((t) => t.provider));
function s3(t, i) {
  return Qw.has(i) ? Db(t) : bT(t);
}
function c3({ open: t, host: i, t: r, onOpenChange: l, onComplete: s }) {
  var ge, ye, he, K, oe, J, fe, ae;
  const u = !!i.provisionSecretGrant, f = { connectionKey: "", connectionRevision: "v1", provider: "", upstream: "", credentialSecretId: "", credentialGrantId: "", credentialPurpose: "native_model_provider", authScheme: "bearer" }, p = ml.useId(), g = u, [b, C] = m.useState(u ? "quick" : "existing"), [v, y] = m.useState(f), [_, w] = m.useState(""), S = m.useRef(null), [R, E] = m.useState(""), [A, N] = m.useState(!1), [D, j] = m.useState(), P = Su();
  m.useEffect(() => {
    t || (S.current = null, E(""), y(f), w(""), j(void 0), P.reset());
  }, [t]);
  const $ = m.useRef(null);
  m.useEffect(() => (j(void 0), N(!1), () => {
    var ne;
    return (ne = $.current) == null ? void 0 : ne.abort();
  }), [t, _, b, v.provider, v.upstream, v.authScheme, v.authHeaderName]);
  async function G(ne) {
    if (!v.upstream.trim() || !_.trim() || A) return;
    const ue = new AbortController();
    $.current = ue, N(!0);
    const Ce = performance.now();
    try {
      const O = await Dm(i, v, _.trim(), ue.signal, ne);
      if (ue.signal.aborted) return;
      const q = Math.round(performance.now() - Ce), F = [.../* @__PURE__ */ new Set([...ne ? (D == null ? void 0 : D.models) ?? [] : [], ...O.models])];
      j({ ok: !0, models: F, next: O.next, text: F.length || O.next ? `已加载 ${F.length} 个模型（本页 ${q}ms）` : "连接成功，当前凭据没有可用模型。" });
    } catch (O) {
      if (ue.signal.aborted) return;
      const q = O instanceof Rt ? O.status : 0;
      j({ ok: !1, text: q === 422 ? "凭据无效或无权读取模型，请检查 API Key 和权限。" : q === 400 ? "请检查供应商、认证方式和上游 HTTPS 地址。" : q === 403 ? "没有管理供应商连接的权限。" : "模型列表加载失败，请稍后重试。", models: ne ? D == null ? void 0 : D.models : void 0, next: ne });
    } finally {
      ue.signal.aborted || N(!1);
    }
  }
  const [W, Q] = m.useState(), re = (ne, ue) => {
    Q(void 0), y((Ce) => ({ ...Ce, [ne]: ue }));
  };
  async function ce(ne) {
    var q;
    ne.preventDefault(), Q(void 0);
    const ue = r.locale === "zh-CN", Ce = v.authScheme !== "custom_header" ? !v.authHeaderName : Ob(v.authHeaderName);
    if (!nt(v.connectionKey)) {
      Q("connectionKey"), P.markInvalid(ue ? "连接名称无效，请使用字母、数字、点、下划线或短横线。" : "Enter a valid connection key.");
      return;
    }
    if (!s3(v.upstream, v.provider)) {
      Q("upstream"), P.markInvalid(Qw.has(v.provider) ? ue ? "私有化上游地址无效，请填写以 http:// 或 https:// 开头的内网服务地址（支持端口与路径前缀）。" : "Enter a valid http:// or https:// private upstream URL." : ue ? "上游地址无效，请填写以 https:// 开头的完整地址。" : "Enter a valid https:// upstream URL.");
      return;
    }
    if (!nt(v.connectionRevision) || !nt(v.provider) || !Ce) {
      Ce || Q("header"), P.markInvalid();
      return;
    }
    if (A) return;
    if (i.provisionSecretGrant) {
      if (b === "existing" && !nt(v.credentialSecretId)) {
        P.markInvalid();
        return;
      }
      if (b === "quick" && !_.trim() && !((q = S.current) != null && q.savedSecretId)) {
        Q("apiKey"), P.markInvalid(ue ? "请填写供应商 API Key。" : "Enter a provider API key.");
        return;
      }
      await P.run(async () => {
        const F = S.current ?? (S.current = { id: crypto.randomUUID() });
        b === "existing" && (F.savedSecretId = v.credentialSecretId);
        const ie = await _T(v);
        F.refs || E(r.text(F.savedSecretId ? "setupGrant" : "setupSecret"));
        const be = F.refs ?? await i.provisionSecretGrant({
          setupId: F.id,
          savedSecretId: F.savedSecretId,
          onSecretCreated: (le) => {
            F.savedSecretId = le, w(""), E(r.text("setupGrant"));
          },
          name: `llm-${v.connectionKey}`,
          kind: "provider_api_key",
          secretValue: b === "quick" ? _.trim() : "",
          purpose: "model_discovery",
          connectionKey: v.connectionKey,
          connectionRevision: ie,
          routeKey: v.connectionKey,
          routeRevision: ie
        });
        F.refs = be, w(""), E(r.text("setupConnection"));
        const Se = {
          ...v,
          credentialSecretId: be.secretId,
          credentialGrantId: be.grantId,
          ...v.authScheme === "custom_header" ? {} : { authHeaderName: void 0 }
        };
        await s0(i, Se, void 0, F.id);
      }, s);
      return;
    }
    if (!nt(v.credentialSecretId) || !nt(v.credentialGrantId)) {
      P.markInvalid();
      return;
    }
    const O = { ...v, ...v.authScheme === "custom_header" ? {} : { authHeaderName: void 0 } };
    await P.run(() => s0(i, O), s);
  }
  return /* @__PURE__ */ h.jsx(Ba, { open: t, onOpenChange: (ne) => {
    P.loading || l(ne);
  }, children: /* @__PURE__ */ h.jsx(Ga, { title: r.text("connectionDialogTitle"), description: r.text("connectionDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ h.jsxs("form", { className: "pm-form pm-connect", noValidate: !0, onSubmit: ce, children: [
    /* @__PURE__ */ h.jsxs("div", { inert: !!R, style: { display: "contents" }, children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pm-form-grid", children: [
        /* @__PURE__ */ h.jsx(tt, { label: r.text("provider"), children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
          label: r.text("provider"),
          value: v.provider,
          custom: !0,
          required: !0,
          load: async (ne) => {
            const ue = Lc.map((O) => ({ value: O.provider, label: O.label })), Ce = await Ab(i, "providers", ne).catch(() => []);
            return [...ue, ...Ce.filter((O) => !ue.some((q) => q.value === O.value))];
          },
          onPick: (ne) => {
            if (ne === v.provider) return;
            const ue = Lc.find((O) => O.provider === ne), Ce = Lc.find((O) => O.provider === v.provider);
            w(""), S.current = null, y((O) => ({
              ...O,
              provider: ne,
              credentialSecretId: "",
              credentialGrantId: "",
              connectionKey: !O.connectionKey || O.connectionKey === (Ce == null ? void 0 : Ce.connectionKey) ? (ue == null ? void 0 : ue.connectionKey) ?? "" : O.connectionKey,
              upstream: (ue == null ? void 0 : ue.upstream) ?? (Ce ? "" : O.upstream),
              authScheme: (ue == null ? void 0 : ue.authScheme) ?? (Ce ? "bearer" : O.authScheme),
              authHeaderName: ue || Ce ? void 0 : O.authHeaderName
            }));
          }
        } }) }),
        /* @__PURE__ */ h.jsx(tt, { label: r.text("connectionKey"), children: /* @__PURE__ */ h.jsx(mn, { value: v.connectionKey, "aria-invalid": W === "connectionKey" || void 0, onChange: (ne) => {
          Q(void 0), y({ ...v, connectionKey: ne.target.value, credentialGrantId: "" });
        }, required: !0, autoFocus: !0 }) }),
        /* @__PURE__ */ h.jsx(tt, { label: r.text("upstream"), children: /* @__PURE__ */ h.jsx(mn, { type: "url", value: v.upstream, "aria-invalid": W === "upstream" || void 0, onChange: (ne) => {
          w(""), re("upstream", ne.target.value);
        }, placeholder: "https://", required: !0 }) })
      ] }),
      g && /* @__PURE__ */ h.jsx(
        "div",
        {
          className: "pm-mode-tabs",
          role: "tablist",
          "aria-label": r.text("credentialMode"),
          onKeyDown: (ne) => {
            var O;
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(ne.key)) return;
            ne.preventDefault();
            const Ce = ne.key === "Home" ? "quick" : ne.key === "End" || b === "quick" ? "existing" : "quick";
            C(Ce), (O = ne.currentTarget.querySelector(`[data-mode="${Ce}"]`)) == null || O.focus();
          },
          children: ["quick", "existing"].map((ne) => /* @__PURE__ */ h.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "data-mode": ne,
              id: `${p}-${ne}`,
              "aria-controls": p,
              "aria-selected": b === ne,
              tabIndex: b === ne ? 0 : -1,
              onClick: () => C(ne),
              children: r.text(ne === "quick" ? "quickMode" : "existingMode")
            },
            ne
          ))
        }
      ),
      /* @__PURE__ */ h.jsxs(
        "div",
        {
          className: "pm-auth-panel",
          id: p,
          role: g ? "tabpanel" : void 0,
          "aria-labelledby": g ? `${p}-${b}` : void 0,
          children: [
            u ? null : /* @__PURE__ */ h.jsx("p", { role: "note", children: r.text("quickSecretPermission") }),
            b === "quick" && u ? /* @__PURE__ */ h.jsxs("div", { className: "pm-field pm-credential", children: [
              /* @__PURE__ */ h.jsxs("span", { className: "praxis-title", children: [
                r.text("providerApiKey"),
                /* @__PURE__ */ h.jsx("praxis-tip", { label: r.text("providerApiKey"), text: r.text("noCredentialHint") })
              ] }),
              /* @__PURE__ */ h.jsxs("div", { className: "pm-credential-row", children: [
                /* @__PURE__ */ h.jsx(mn, { "aria-label": r.text("providerApiKey"), "aria-invalid": W === "apiKey" || void 0, type: "password", autoComplete: "new-password", placeholder: "sk-…", value: _, onChange: (ne) => {
                  Q(void 0), w(ne.target.value);
                }, required: !((ge = S.current) != null && ge.savedSecretId) }),
                /* @__PURE__ */ h.jsx(Ue, { type: "button", disabled: A || !_.trim() || !v.upstream.trim(), onClick: () => void G(), children: r.text(A ? "testingConnection" : "testConnection") })
              ] }),
              D ? /* @__PURE__ */ h.jsxs("div", { style: { marginTop: "6px", fontSize: "12px", color: D.ok ? "#047857" : "#b45309" }, role: "status", children: [
                /* @__PURE__ */ h.jsx("div", { children: D.text }),
                D.next && /* @__PURE__ */ h.jsx(Ue, { type: "button", disabled: A, onClick: () => void G(D.next), children: "加载更多模型" }),
                (ye = D.models) != null && ye.length ? /* @__PURE__ */ h.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "4px", maxHeight: "200px", overflowY: "auto" }, children: D.models.map((ne) => /* @__PURE__ */ h.jsx(yt, { children: ne }, ne)) }) : null
              ] }) : null
            ] }) : /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
              /* @__PURE__ */ h.jsx(tt, { label: r.text("credentialSecretId"), children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
                label: r.text("credentialSecretId"),
                value: v.credentialSecretId,
                required: !0,
                emptyText: (he = i.choices) != null && he.modelSecrets ? r.text("noSecrets") : void 0,
                load: (K = i.choices) == null ? void 0 : K.modelSecrets,
                custom: !((oe = i.choices) != null && oe.modelSecrets),
                onPick: (ne) => y((ue) => ({ ...ue, credentialSecretId: ne, credentialGrantId: "" }))
              } }) }),
              !u && /* @__PURE__ */ h.jsx(tt, { label: r.text("credentialGrantId"), children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
                label: r.text("credentialGrantId"),
                value: v.credentialGrantId,
                required: !0,
                disabled: !v.credentialSecretId,
                parent: v.credentialSecretId,
                emptyText: (J = i.choices) != null && J.modelGrants ? r.text("noModelGrants") : void 0,
                load: (fe = i.choices) == null ? void 0 : fe.modelGrants,
                custom: !((ae = i.choices) != null && ae.modelGrants),
                onPick: (ne, ue) => y((Ce) => {
                  var O, q;
                  return {
                    ...Ce,
                    credentialGrantId: ne,
                    connectionKey: ((O = ue == null ? void 0 : ue.meta) == null ? void 0 : O.connectionKey) ?? Ce.connectionKey,
                    connectionRevision: ((q = ue == null ? void 0 : ue.meta) == null ? void 0 : q.connectionRevision) ?? Ce.connectionRevision
                  };
                })
              } }) })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ h.jsxs("details", { children: [
        /* @__PURE__ */ h.jsx("summary", { children: i.locale === "zh-CN" ? "高级设置" : i.locale === "ja-JP" ? "詳細設定" : "Advanced settings" }),
        /* @__PURE__ */ h.jsxs("div", { className: "pm-form-grid", children: [
          /* @__PURE__ */ h.jsx(tt, { label: r.text("connectionRevision"), children: /* @__PURE__ */ h.jsx(mn, { value: v.connectionRevision, onChange: (ne) => y({ ...v, connectionRevision: ne.target.value, credentialGrantId: "" }), required: !0 }) }),
          /* @__PURE__ */ h.jsx(tt, { label: r.text("authScheme"), children: /* @__PURE__ */ h.jsx(jn, { value: v.authScheme, onChange: (ne) => y({ ...v, authScheme: ne.target.value, authHeaderName: void 0 }), options: [{ value: "bearer", label: r.text("bearer") }, { value: "x_api_key", label: r.text("xApiKey") }, { value: "custom_header", label: r.text("customHeader") }] }) }),
          v.authScheme === "custom_header" ? /* @__PURE__ */ h.jsx(tt, { label: r.text("authHeaderName"), children: /* @__PURE__ */ h.jsx(mn, { value: v.authHeaderName ?? "", onChange: (ne) => re("authHeaderName", ne.target.value), required: !0 }) }) : null
        ] })
      ] })
    ] }),
    R && /* @__PURE__ */ h.jsxs("p", { role: "status", children: [
      R,
      " ",
      P.error && r.text("setupRetry")
    ] }),
    /* @__PURE__ */ h.jsx(Cu, { mutation: P, t: r }),
    /* @__PURE__ */ h.jsx(Ng, { mutation: P, t: r, onCancel: () => l(!1) })
  ] }) }) });
}
function u3({ open: t, host: i, t: r, onOpenChange: l, onComplete: s }) {
  const u = () => ({
    pricingRevision: "price-" + crypto.randomUUID().slice(0, 12),
    currency: "USD",
    inputProviderMicrosPerMillion: 0,
    outputProviderMicrosPerMillion: 0,
    cacheReadProviderMicrosPerMillion: 0,
    cacheWriteProviderMicrosPerMillion: 0,
    inputCreditUnitsPerMillion: 0,
    outputCreditUnitsPerMillion: 1,
    cacheReadCreditUnitsPerMillion: 0,
    cacheWriteCreditUnitsPerMillion: 0
  }), [f, p] = m.useState(u), [g, b] = m.useState(["", "", "0", "0"]), [C, v] = m.useState(!1), y = Su();
  m.useEffect(() => {
    t || (p(u), b(["", "", "0", "0"]), v(!1), y.reset());
  }, [t]);
  const [_, w] = m.useState(), S = (E, A) => {
    v(!1), w(void 0), p((N) => ({ ...N, [E]: A }));
  };
  async function R(E) {
    E.preventDefault(), w(void 0);
    const A = r.locale === "zh-CN", N = QP(g), D = { ...f, ...N }, P = [
      D.inputProviderMicrosPerMillion,
      D.outputProviderMicrosPerMillion,
      D.cacheReadProviderMicrosPerMillion,
      D.cacheWriteProviderMicrosPerMillion
    ].findIndex((G) => !ur(G));
    if (P >= 0) {
      w(`provider-${P}`), y.markInvalid(A ? "供应商成本须为非负数字，最多保留 6 位小数（免费项请填 0）。" : "Provider rates must be non-negative numbers with up to 6 decimals (enter 0 for free).");
      return;
    }
    if (![
      f.inputCreditUnitsPerMillion,
      f.outputCreditUnitsPerMillion,
      f.cacheReadCreditUnitsPerMillion,
      f.cacheWriteCreditUnitsPerMillion
    ].every(ur) || f.outputCreditUnitsPerMillion < 1) {
      w("credits"), y.markInvalid(A ? "额度扣减须为非负整数，且输出额度至少为 1。" : "Credit rates must be non-negative integers, and output credit rate must be at least 1.");
      return;
    }
    if (!Pa(f.pricingRevision)) {
      w("pricingRevision"), y.markInvalid(A ? "计价方案标识无效，请使用字母、数字、点、下划线或短横线。" : "Enter a valid pricing revision identifier.");
      return;
    }
    if (!C) {
      w("confirmed"), y.markInvalid(A ? "请先勾选确认以上价格（包括所有零费率项）。" : "Confirm the pricing rates, including any zero-rate items, before publishing.");
      return;
    }
    await y.run(() => aT(i, D), s);
  }
  return /* @__PURE__ */ h.jsx(Ba, { open: t, onOpenChange: (E) => {
    y.loading || l(E);
  }, children: /* @__PURE__ */ h.jsx(Ga, { title: r.text("pricingDialogTitle"), description: r.text("pricingDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ h.jsxs("form", { className: "pm-form", noValidate: !0, onSubmit: R, children: [
    /* @__PURE__ */ h.jsx(JP, { t: r, rates: g, currency: f.currency, apply: (E) => {
      b(E.rates), v(!1), w(void 0), p({
        ...f,
        pricingRevision: "price-" + E.model + "-" + E.condition + "-" + crypto.randomUUID().slice(0, 8),
        currency: E.currency,
        ...WP(E.rates, 1e3)
      });
    } }),
    /* @__PURE__ */ h.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ h.jsx(tt, { label: r.text("currency"), children: /* @__PURE__ */ h.jsx(jn, { value: f.currency, onChange: (E) => {
        v(!1), w(void 0), p({ ...f, currency: E.target.value, inputCreditUnitsPerMillion: 0, outputCreditUnitsPerMillion: 0, cacheReadCreditUnitsPerMillion: 0, cacheWriteCreditUnitsPerMillion: 0 });
      }, options: [{ value: "USD", label: r.text("usd") }, { value: "CNY", label: r.text("cny") }] }) }),
      /* @__PURE__ */ h.jsx("h3", { children: r.text("providerRates") }),
      ["inputProviderRate", "outputProviderRate", "cacheReadProviderRate", "cacheWriteProviderRate"].map((E, A) => /* @__PURE__ */ h.jsx(tt, { label: r.text(E), children: /* @__PURE__ */ h.jsx(mn, { value: g[A], required: !0, inputMode: "decimal", "aria-invalid": _ === `provider-${A}` || void 0, onChange: (N) => {
        v(!1), w(void 0), b(g.map((D, j) => j === A ? N.target.value : D));
      } }) }, E)),
      /* @__PURE__ */ h.jsx("h3", { children: r.text("creditRates") }),
      /* @__PURE__ */ h.jsx("p", { style: { gridColumn: "1/-1" }, children: r.locale === "zh-CN" ? "内部额度和供应商成本分别设置。预设美元价格按 1 USD = 1,000 额度建议，切换币种后请重新填写额度。" : "Credit rates are independent of cost. USD presets suggest 1,000 credits per USD." }),
      /* @__PURE__ */ h.jsx(oi, { label: r.text("inputCreditRate"), value: f.inputCreditUnitsPerMillion, onChange: (E) => S("inputCreditUnitsPerMillion", E), invalid: _ === "credits" && !ur(f.inputCreditUnitsPerMillion) }),
      /* @__PURE__ */ h.jsx(oi, { label: r.text("outputCreditRate"), value: f.outputCreditUnitsPerMillion, onChange: (E) => S("outputCreditUnitsPerMillion", E), min: 1, invalid: _ === "credits" && (!ur(f.outputCreditUnitsPerMillion) || f.outputCreditUnitsPerMillion < 1) }),
      /* @__PURE__ */ h.jsx(oi, { label: r.text("cacheReadCreditRate"), value: f.cacheReadCreditUnitsPerMillion, onChange: (E) => S("cacheReadCreditUnitsPerMillion", E), invalid: _ === "credits" && !ur(f.cacheReadCreditUnitsPerMillion) }),
      /* @__PURE__ */ h.jsx(oi, { label: r.text("cacheWriteCreditRate"), value: f.cacheWriteCreditUnitsPerMillion, onChange: (E) => S("cacheWriteCreditUnitsPerMillion", E), invalid: _ === "credits" && !ur(f.cacheWriteCreditUnitsPerMillion) }),
      /* @__PURE__ */ h.jsxs("details", { style: { gridColumn: "1 / -1" }, open: _ === "pricingRevision" || void 0, children: [
        /* @__PURE__ */ h.jsx("summary", { style: { cursor: "pointer", paddingBlock: 8 }, children: i.locale === "zh-CN" ? "高级设置" : i.locale === "ja-JP" ? "詳細設定" : "Advanced settings" }),
        /* @__PURE__ */ h.jsx(tt, { label: r.text("pricingRevision"), children: /* @__PURE__ */ h.jsx(mn, { value: f.pricingRevision, "aria-invalid": _ === "pricingRevision" || void 0, onChange: (E) => S("pricingRevision", E.target.value), required: !0 }) })
      ] })
    ] }),
    /* @__PURE__ */ h.jsxs("label", { children: [
      /* @__PURE__ */ h.jsx(hm, { required: !0, "aria-invalid": _ === "confirmed" || void 0, checked: C, onChange: (E) => {
        w(void 0), v(E.target.checked);
      } }),
      " ",
      r.text("priceConfirm")
    ] }),
    /* @__PURE__ */ h.jsx(Cu, { mutation: y, t: r }),
    /* @__PURE__ */ h.jsx(Ng, { mutation: y, t: r, onCancel: () => l(!1) })
  ] }) }) });
}
function zp(t) {
  return `rev-v${t}-${Date.now().toString(36).slice(-4)}`;
}
function Pc(t) {
  const { connectionKey: i, connectionRevision: r, upstreamModel: l, pricingRevision: s } = t;
  return { connectionKey: i, connectionRevision: r, upstreamModel: l, pricingRevision: s };
}
function d3({ open: t, initialRoute: i, host: r, t: l, onOpenChange: s, onComplete: u }) {
  var q, F, ie, be, Se, le, se, pe;
  const f = l.locale === "zh-CN", [p, g] = m.useState("basic"), b = ez(r, t), C = Gc(r, "routes", 0), v = (L) => {
    if (!L) return {
      routeKey: "",
      routeRevision: zp(1),
      expectedRevision: 0,
      protocol: "openai_chat",
      connectionKey: "",
      connectionRevision: "",
      upstreamModel: "",
      pricingRevision: "",
      maxRequestBytes: 1048576,
      maxOutputTokens: 4096,
      maxRequestsPerMinute: 60,
      maxConcurrentInvocations: 4,
      maxInvocationDurationMillis: 6e4,
      routingPolicy: { strategy: "primary", accessRules: [] }
    };
    const { status: Z, revision: ee, routingPolicy: me, ...we } = L;
    return {
      ...we,
      routeRevision: zp(ee + 1),
      expectedRevision: ee,
      routingPolicy: me ? {
        strategy: me.strategy ?? "primary",
        targets: me.targets ? [...me.targets] : [],
        fallbacks: me.fallbacks ? [...me.fallbacks] : [],
        overrides: me.overrides ? [...me.overrides] : [],
        accessRules: me.accessRules ? [...me.accessRules] : []
      } : { strategy: "primary", targets: [], fallbacks: [], overrides: [], accessRules: [] }
    };
  }, [y, _] = m.useState(() => v(i)), w = Su(), S = (L, Z) => _((ee) => ({ ...ee, [L]: Z })), R = y.routingPolicy ?? { strategy: "primary", targets: [], fallbacks: [], overrides: [] }, E = (L) => _((Z) => ({ ...Z, routingPolicy: { ...Z.routingPolicy ?? { strategy: "primary" }, ...L } }));
  function A() {
    var me, we;
    const L = {
      connectionKey: "",
      connectionRevision: "",
      pricingRevision: "",
      protocol: y.protocol,
      upstreamModel: "",
      weight: (((me = R.targets) == null ? void 0 : me.length) ?? 0) === 0 ? 80 : 20
    }, Z = R.targets ?? [], ee = Z.length === 1 && ((we = Z[0]) == null ? void 0 : we.weight) === 100 ? [{ ...Z[0], weight: 80 }] : Z;
    E({ strategy: "weighted", targets: [...ee, L] });
  }
  function N(L, Z) {
    E({ targets: (R.targets ?? []).map((ee, me) => me === L ? { ...ee, ...Z } : ee) });
  }
  function D(L) {
    const Z = (R.targets ?? []).filter((ee, me) => me !== L);
    E({ targets: Z.length === 1 ? Z.map((ee) => ({ ...ee, weight: 100 })) : Z });
  }
  function j() {
    const L = {
      connectionKey: "",
      connectionRevision: "",
      pricingRevision: "",
      protocol: y.protocol,
      upstreamModel: "",
      onStatuses: [429, 500, 502, 503, 504],
      onTimeout: !0
    };
    E({ fallbacks: [...R.fallbacks ?? [], L] });
  }
  function P(L, Z) {
    E({ fallbacks: (R.fallbacks ?? []).map((ee, me) => me === L ? { ...ee, ...Z } : ee) });
  }
  function $(L) {
    E({ fallbacks: (R.fallbacks ?? []).filter((Z, ee) => ee !== L) });
  }
  function G() {
    const L = {
      scopeType: "organization",
      scopeId: "",
      connectionKey: y.connectionKey,
      connectionRevision: y.connectionRevision,
      pricingRevision: y.pricingRevision,
      protocol: y.protocol,
      upstreamModel: y.upstreamModel
    };
    E({ overrides: [...R.overrides ?? [], L] });
  }
  function W(L, Z) {
    E({ overrides: (R.overrides ?? []).map((ee, me) => me === L ? { ...ee, ...Z } : ee) });
  }
  function Q(L) {
    E({ overrides: (R.overrides ?? []).filter((Z, ee) => ee !== L) });
  }
  function re() {
    const L = { effect: "allow", scopeType: "user", scopeId: "", status: "active" };
    E({ accessRules: [...R.accessRules ?? [], L] });
  }
  function ce(L, Z) {
    E({ accessRules: (R.accessRules ?? []).map((ee, me) => me === L ? { ...ee, ...Z } : ee) });
  }
  function ge(L) {
    E({ accessRules: (R.accessRules ?? []).filter((Z, ee) => ee !== L) });
  }
  async function ye(L) {
    var Ee, dt;
    L.preventDefault();
    const Z = y.routeRevision.trim() || zp(y.expectedRevision + 1), ee = R.strategy === "weighted" ? (Ee = R.targets) == null ? void 0 : Ee[0] : y;
    if (!nt(y.routeKey)) {
      g("basic"), w.markInvalid(f ? "模型名称无效，请使用字母、数字、点、下划线或短横线。" : "Enter a valid model route name.");
      return;
    }
    if (!ee || fe || ne || ae) {
      g("pool"), w.markInvalid(f ? "请先选择有效的供应商连接、模型与计价方案。" : "Select a valid provider connection, model, and price plan.");
      return;
    }
    const we = [y.routeKey, Z, ee.connectionKey, ee.connectionRevision].every(nt) && Pa(ee.pricingRevision) && Vc(ee.upstreamModel) && y.maxRequestBytes > 0 && y.maxRequestBytes <= 16 * 1024 * 1024 && y.maxOutputTokens > 0 && y.maxRequestsPerMinute > 0 && y.maxRequestsPerMinute <= 1e5 && y.maxConcurrentInvocations > 0 && y.maxConcurrentInvocations <= 1e3 && y.maxInvocationDurationMillis >= 1e3 && y.maxInvocationDurationMillis <= 3e5 && ur(y.expectedRevision);
    if ((dt = R.accessRules) != null && dt.some((It) => It.scopeType !== "all" && !nt(It.scopeId))) {
      g("access"), w.markInvalid(f ? "请为每条权限规则选择有效的适用对象。" : "Select a valid target for each access rule.");
      return;
    }
    if (!we || fe) {
      g("limits"), w.markInvalid(f ? "调用限制必须为有效范围内的正整数（超时需在 1000–300000 毫秒之间）。" : "Enter valid positive integers within the allowed limits.");
      return;
    }
    await w.run(() => uT(r, { ...y, ...Pc(ee), routeRevision: Z }), u);
  }
  const he = (R.targets ?? []).reduce((L, Z) => L + (Number.isFinite(Z.weight) ? Z.weight : 0), 0), K = R.strategy === "low_cost" || R.strategy === "low_latency", oe = R.strategy !== "weighted" ? [y] : R.targets ?? [], J = [...oe, ...R.fallbacks ?? []], fe = ((q = R.overrides) == null ? void 0 : q.some((L) => !L.connectionKey || !L.upstreamModel || !L.pricingRevision || !L.scopeId.trim())) || K && !((F = R.fallbacks) != null && F.length) || !oe.length || J.some((L) => !L.connectionKey || !L.connectionRevision || !L.pricingRevision || !L.upstreamModel.trim()) || new Set(J.map((L) => JSON.stringify([L.connectionKey.trim(), L.upstreamModel.trim()]))).size !== J.length, ae = b.items && [...J, ...R.overrides ?? []].some((L) => {
    var Z;
    return !((Z = b.items) != null && Z.some((ee) => zt(ee) === zt(L)));
  }), ne = R.strategy === "weighted" && (he !== 100 || ((ie = R.targets) == null ? void 0 : ie.some((L) => !Number.isInteger(L.weight) || L.weight < 1)));
  function ue(L, Z) {
    var Ee, dt, It, Ht;
    const ee = (Ee = b.items) == null ? void 0 : Ee.find((ze) => zt(ze) === zt(L)), me = f ? "供应商模型" : "Provider model", we = (dt = C.prices) == null ? void 0 : dt.find((ze) => ze.pricingRevision === L.pricingRevision);
    return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(tt, { label: f ? "供应商连接" : "Connection", children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
        label: f ? "供应商连接" : "Connection",
        required: !0,
        value: L.connectionKey ? zt(L) : "",
        displayValue: ee ? ee.provider + " · " + ee.connectionKey : L.connectionKey,
        options: ((It = b.items) == null ? void 0 : It.map((ze) => ({ value: zt(ze), label: ze.provider + " · " + ze.connectionKey, detail: Rm(ze.upstream) }))) ?? [],
        onPick: (ze) => {
          var Ae;
          const te = (Ae = b.items) == null ? void 0 : Ae.find((ot) => zt(ot) === ze);
          ze !== zt(L) && Z({ connectionKey: (te == null ? void 0 : te.connectionKey) ?? "", connectionRevision: (te == null ? void 0 : te.connectionRevision) ?? "", upstreamModel: "", pricingRevision: "" });
        }
      } }) }),
      L.connectionKey && b.items && !ee && /* @__PURE__ */ h.jsx("p", { role: "alert", children: f ? "此供应商连接已不可用，请重新选择。" : "Select an active provider connection." }),
      /* @__PURE__ */ h.jsx(tt, { label: me, children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
        label: me,
        required: !0,
        custom: !0,
        value: L.upstreamModel,
        disabled: !ee,
        placeholder: ee ? f ? "选择已拉取模型，或手动输入模型名（支持私有模型与 provider/model）" : "Pick a discovered model or enter a custom model ID" : f ? "先选择供应商连接" : "Choose a connection",
        load: ee ? async (ze) => (await Hw(r, ee, ze)).filter(Vc).map((te) => ({ value: te, label: te })) : void 0,
        onPick: (ze) => Z({ ...Pc(L), upstreamModel: ze, pricingRevision: ze === L.upstreamModel ? L.pricingRevision : "" })
      } }) }, zt(L)),
      /* @__PURE__ */ h.jsx(tt, { label: l.text("pricingRevision"), children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
        label: l.text("pricingRevision"),
        required: !0,
        value: L.pricingRevision,
        disabled: !L.upstreamModel,
        options: ((Ht = C.prices) == null ? void 0 : Ht.filter((ze) => ze.status === "published").map((ze) => ({
          value: ze.pricingRevision,
          label: ze.pricingRevision,
          detail: ze.currency + " · " + ai(ze.inputProviderMicrosPerMillion, l) + " / " + ai(ze.outputProviderMicrosPerMillion, l)
        }))) ?? [],
        emptyText: f ? "请先在模型供应商中创建计价方案" : "Create a price plan first",
        onPick: (ze) => Z({ ...Pc(L), pricingRevision: ze })
      } }) }),
      we && /* @__PURE__ */ h.jsxs("small", { children: [
        f ? "每百万 Token 输入 / 输出" : "Input / output per 1M",
        " · ",
        we.currency,
        " ",
        ai(we.inputProviderMicrosPerMillion, l),
        " / ",
        ai(we.outputProviderMicrosPerMillion, l)
      ] })
    ] });
  }
  const Ce = i ? f ? "管理模型" : "Manage model" : f ? "新建模型" : "New model", O = (i == null ? void 0 : i.routeKey) ?? (f ? "Agent 使用此名称调用模型。请在路由规则中选择供应商和上游模型。" : "Agents call this name. Select provider models in Routing.");
  return /* @__PURE__ */ h.jsx(Ba, { open: t, onOpenChange: (L) => {
    w.loading || s(L);
  }, children: /* @__PURE__ */ h.jsx(Ga, { title: Ce, description: O, closeLabel: l.text("close"), children: /* @__PURE__ */ h.jsxs("form", { className: "pm-form", noValidate: !0, onSubmit: ye, children: [
    /* @__PURE__ */ h.jsx("div", { "data-praxis-tabs": !0, role: "tablist", "aria-label": l.text("details"), children: ["basic", "pool", "access", "limits"].map((L, Z) => /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", role: "tab", "aria-selected": p === L, onClick: () => g(L), children: (l.locale === "zh-CN" ? ["基本信息", "路由规则", "使用权限", "调用限制"] : ["General", "Routing", "Access", "Limits"])[Z] }, L)) }),
    /* @__PURE__ */ h.jsx("div", { hidden: p !== "basic", children: /* @__PURE__ */ h.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ h.jsx(tt, { label: f ? "模型名称（Agent 调用）" : "Model name (Agent)", children: /* @__PURE__ */ h.jsx(mn, { value: y.routeKey, readOnly: !!i, required: !0, "aria-invalid": w.invalid && !nt(y.routeKey) || void 0, placeholder: "coding-pro", onChange: (L) => S("routeKey", L.target.value) }) }),
      /* @__PURE__ */ h.jsx(tt, { label: l.text("protocol"), children: /* @__PURE__ */ h.jsx(jn, { value: y.protocol, disabled: !!i, options: ["openai_chat", "openai_responses", "anthropic_messages", "google_generate_content"].map((L) => ({ value: L, label: Na(L) })), onChange: (L) => {
        const Z = L.target.value;
        _((ee) => {
          var me;
          return { ...ee, protocol: Z, routingPolicy: { strategy: "primary", accessRules: (me = ee.routingPolicy) == null ? void 0 : me.accessRules }, connectionKey: "", connectionRevision: "", pricingRevision: "", upstreamModel: "" };
        });
      } }) }),
      /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ h.jsx("strong", { children: f ? "路由目标" : "Route targets" }),
          /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", onClick: () => g("pool"), children: f ? "选择模型" : "Select models" })
        ] }),
        oe.map((L, Z) => /* @__PURE__ */ h.jsx("div", { children: L.upstreamModel ? L.connectionKey + " · " + L.upstreamModel : f ? "尚未选择模型" : "No model selected" }, Z)),
        /* @__PURE__ */ h.jsx("small", { children: f ? "各供应商需支持所选协议。" : "All providers must support the selected protocol." }),
        !((be = R.accessRules) != null && be.some((L) => L.effect === "allow" && L.status !== "disabled")) && /* @__PURE__ */ h.jsx("small", { children: f ? "尚未授权，发布后成员无法调用。" : "No members have access yet." })
      ] })
    ] }) }),
    /* @__PURE__ */ h.jsxs("div", { hidden: p !== "access", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ h.jsx("strong", { children: "使用权限 · 拒绝规则优先" }),
          /* @__PURE__ */ h.jsxs(Ue, { type: "button", variant: "ghost", onClick: re, children: [
            /* @__PURE__ */ h.jsx(wa, { size: 14, "aria-hidden": "true" }),
            "添加权限规则"
          ] })
        ] }),
        (R.accessRules ?? []).map((L, Z) => {
          var ee;
          return /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item", children: [
            /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item__grid", children: [
              /* @__PURE__ */ h.jsx(tt, { label: "动作", children: /* @__PURE__ */ h.jsx(jn, { value: L.effect, onChange: (me) => ce(Z, { effect: me.target.value }), options: [{ value: "allow", label: "允许 (Allow)" }, { value: "deny", label: "显式拒绝 (Deny)" }] }) }),
              /* @__PURE__ */ h.jsx(tt, { label: l.text("scopeType"), children: /* @__PURE__ */ h.jsx(jn, { value: L.scopeType, onChange: (me) => ce(Z, { scopeType: me.target.value, scopeId: "", includeSubOrgs: !1 }), options: [{ value: "all", label: "全员" }, { value: "organization", label: l.text("scopeOrganization") }, { value: "role", label: l.text("scopeRole") }, { value: "user", label: l.text("scopeUser") }] }) }),
              L.scopeType !== "all" ? /* @__PURE__ */ h.jsx(tt, { label: "适用对象", children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
                label: "适用对象",
                value: L.scopeId ?? "",
                custom: !0,
                load: (ee = r.choices) == null ? void 0 : ee[L.scopeType === "organization" ? "organizations" : L.scopeType === "role" ? "roles" : "members"],
                onPick: (me) => ce(Z, { scopeId: me })
              } }) }, L.scopeType) : null,
              L.scopeType === "organization" ? /* @__PURE__ */ h.jsxs("label", { className: "pm-checkbox", children: [
                /* @__PURE__ */ h.jsx(hm, { checked: !!L.includeSubOrgs, onChange: (me) => ce(Z, { includeSubOrgs: me.target.checked }) }),
                /* @__PURE__ */ h.jsx("span", { children: "包含下级组织" })
              ] }) : null
            ] }),
            /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", onClick: () => ge(Z), children: l.text("removeItem") })
          ] }, Z);
        })
      ] }),
      !((Se = R.accessRules) != null && Se.length) && /* @__PURE__ */ h.jsx("p", { children: "未授权时，成员无法调用此模型。" })
    ] }),
    /* @__PURE__ */ h.jsx("div", { hidden: p !== "limits", children: /* @__PURE__ */ h.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ h.jsx(oi, { label: l.text("maxRequestBytes"), value: y.maxRequestBytes, onChange: (L) => S("maxRequestBytes", L), min: 1, invalid: w.invalid && !(y.maxRequestBytes > 0 && y.maxRequestBytes <= 16 * 1024 * 1024) }),
      /* @__PURE__ */ h.jsx(oi, { label: l.text("maxOutputTokens"), value: y.maxOutputTokens, onChange: (L) => S("maxOutputTokens", L), min: 1, invalid: w.invalid && !(y.maxOutputTokens > 0) }),
      /* @__PURE__ */ h.jsx(oi, { label: l.text("maxRequestsPerMinute"), value: y.maxRequestsPerMinute, onChange: (L) => S("maxRequestsPerMinute", L), min: 1, invalid: w.invalid && !(y.maxRequestsPerMinute > 0 && y.maxRequestsPerMinute <= 1e5) }),
      /* @__PURE__ */ h.jsx(oi, { label: l.text("maxConcurrentInvocations"), value: y.maxConcurrentInvocations, onChange: (L) => S("maxConcurrentInvocations", L), min: 1, invalid: w.invalid && !(y.maxConcurrentInvocations > 0 && y.maxConcurrentInvocations <= 1e3) }),
      /* @__PURE__ */ h.jsx(oi, { label: l.text("maxInvocationDuration"), value: y.maxInvocationDurationMillis, onChange: (L) => S("maxInvocationDurationMillis", L), min: 1e3, invalid: w.invalid && !(y.maxInvocationDurationMillis >= 1e3 && y.maxInvocationDurationMillis <= 3e5) })
    ] }) }),
    /* @__PURE__ */ h.jsx("div", { hidden: p !== "pool", children: /* @__PURE__ */ h.jsxs("div", { className: "pm-form-grid", children: [
      (b.failed || C.failed) && /* @__PURE__ */ h.jsx("p", { role: "alert", children: f ? "无法读取连接或计价方案，请检查权限。" : "Connections or prices unavailable." }),
      R.strategy !== "weighted" && /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsx("strong", { children: f ? "主模型" : "Primary model" }),
        /* @__PURE__ */ h.jsx("div", { className: "pm-policy-item__grid", children: ue(y, (L) => _((Z) => ({ ...Z, ...L }))) })
      ] }),
      /* @__PURE__ */ h.jsx(tt, { label: l.text("routingStrategy"), children: /* @__PURE__ */ h.jsx(
        jn,
        {
          value: R.strategy ?? "primary",
          onChange: (L) => {
            var ee, me;
            const Z = L.target.value;
            if (Z === "weighted" && (((ee = R.targets) == null ? void 0 : ee.length) ?? 0) === 0)
              E({
                strategy: "weighted",
                targets: [{
                  connectionKey: y.connectionKey,
                  connectionRevision: y.connectionRevision,
                  pricingRevision: y.pricingRevision,
                  protocol: y.protocol,
                  upstreamModel: y.upstreamModel,
                  weight: 100
                }]
              });
            else {
              const we = (me = R.targets) == null ? void 0 : me[0];
              we && _((Ee) => ({ ...Ee, ...Pc(we) })), E({ strategy: Z, targets: [] });
            }
          },
          options: [
            { value: "primary", label: l.text("strategyPrimary") },
            { value: "weighted", label: l.text("strategyWeighted") },
            { value: "low_cost", label: "低成本优先" },
            { value: "low_latency", label: "低延迟优先" }
          ]
        }
      ) }),
      K ? /* @__PURE__ */ h.jsxs("p", { style: { gridColumn: "1/-1" }, children: [
        "请添加至少一个备用目标，与主目标一起排序。",
        R.strategy === "low_cost" ? "比较输入、输出各百万 Token 的合计价格，币种不同按配置顺序。" : "未采样时按配置顺序各试一次，再按成功请求平均耗时排序。",
        "本实例取近 5 分钟最多 20 次调用。全部失败或至少 4 次且失败率 ≥ 50% 时暂停 30 秒。同次重试限相同定价，跨价在下次请求重新选择。探测可查看当前排序。"
      ] }) : null,
      fe && J.length > 1 && !((le = R.overrides) != null && le.some((L) => !L.scopeId.trim())) ? /* @__PURE__ */ h.jsx("p", { role: "alert", children: "请选择供应商模型，分流和备用目标中的连接与模型组合不能重复。" }) : null,
      R.strategy === "weighted" ? /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ h.jsxs("strong", { children: [
            l.text("weightedTargetsGroup"),
            " (",
            he,
            "%)"
          ] }),
          ne && /* @__PURE__ */ h.jsx("span", { role: "alert", children: f ? "权重总和须为 100%" : "Weights must total 100%" }),
          /* @__PURE__ */ h.jsxs(Ue, { type: "button", variant: "ghost", disabled: (((se = R.targets) == null ? void 0 : se.length) ?? 0) >= 10, onClick: A, children: [
            /* @__PURE__ */ h.jsx(wa, { size: 14, "aria-hidden": "true" }),
            l.text("addWeightedTarget")
          ] })
        ] }),
        (R.targets ?? []).map((L, Z) => {
          var ee;
          return /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item", children: [
            /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item__grid", children: [
              ue(L, (me) => N(Z, me)),
              /* @__PURE__ */ h.jsx(oi, { label: l.text("weightPercent"), value: L.weight, onChange: (me) => N(Z, { weight: me }), min: 1 })
            ] }),
            /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", disabled: ((ee = R.targets) == null ? void 0 : ee.length) === 1, onClick: () => D(Z), children: l.text("removeItem") })
          ] }, Z);
        })
      ] }) : null,
      /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ h.jsxs("span", { className: "praxis-title", children: [
            /* @__PURE__ */ h.jsx("strong", { children: l.text("fallbackChainGroup") }),
            /* @__PURE__ */ h.jsx("praxis-tip", { label: l.text("fallbackChainGroup"), text: l.text("fallbackHint") })
          ] }),
          /* @__PURE__ */ h.jsxs(Ue, { type: "button", variant: "ghost", disabled: (((pe = R.fallbacks) == null ? void 0 : pe.length) ?? 0) >= 5, onClick: () => j(), children: [
            /* @__PURE__ */ h.jsx(wa, { size: 14, "aria-hidden": "true" }),
            l.text("addFallbackTarget")
          ] })
        ] }),
        (R.fallbacks ?? []).map((L, Z) => /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item", children: [
          /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item__grid", children: [
            ue(L, (ee) => P(Z, ee)),
            /* @__PURE__ */ h.jsx(tt, { label: l.text("retryStatuses"), children: /* @__PURE__ */ h.jsx(mn, { value: (L.onStatuses ?? [429, 500, 502, 503, 504]).join(","), onChange: (ee) => P(Z, { onStatuses: ee.target.value.split(",").map((me) => Number(me.trim())).filter((me) => Number.isInteger(me) && me >= 400 && me <= 599) }) }) })
          ] }),
          /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item__foot", children: [
            /* @__PURE__ */ h.jsxs("label", { className: "pm-checkbox", children: [
              /* @__PURE__ */ h.jsx(hm, { checked: L.onTimeout !== !1, onChange: (ee) => P(Z, { onTimeout: ee.target.checked }) }),
              /* @__PURE__ */ h.jsx("span", { children: l.text("retryOnTimeout") })
            ] }),
            /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", onClick: () => $(Z), children: l.text("removeItem") })
          ] })
        ] }, Z))
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ h.jsxs("span", { className: "praxis-title", children: [
            /* @__PURE__ */ h.jsx("strong", { children: l.text("overridesGroup") }),
            /* @__PURE__ */ h.jsx("praxis-tip", { label: l.text("overridesGroup"), text: l.text("overrideHint") })
          ] }),
          /* @__PURE__ */ h.jsxs(Ue, { type: "button", variant: "ghost", onClick: G, children: [
            /* @__PURE__ */ h.jsx(wa, { size: 14, "aria-hidden": "true" }),
            l.text("addOverrideTarget")
          ] })
        ] }),
        (R.overrides ?? []).map((L, Z) => /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item", children: [
          /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item__grid", children: [
            /* @__PURE__ */ h.jsx(tt, { label: l.text("scopeType"), children: /* @__PURE__ */ h.jsx(jn, { value: L.scopeType, onChange: (ee) => W(Z, { scopeType: ee.target.value }), options: [{ value: "organization", label: l.text("scopeOrganization") }, { value: "role", label: l.text("scopeRole") }, { value: "user", label: l.text("scopeUser") }] }) }),
            /* @__PURE__ */ h.jsx(tt, { label: l.text("scopeId"), children: /* @__PURE__ */ h.jsx(mn, { value: L.scopeId, onChange: (ee) => W(Z, { scopeId: ee.target.value }), placeholder: "org-rd / role-admin / user-1" }) }),
            ue(L, (ee) => W(Z, ee))
          ] }),
          /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", onClick: () => Q(Z), children: l.text("removeItem") })
        ] }, Z))
      ] })
    ] }) }),
    /* @__PURE__ */ h.jsx(Cu, { mutation: w, t: l }),
    /* @__PURE__ */ h.jsx(Ng, { mutation: w, t: l, onCancel: () => s(!1) })
  ] }) }) });
}
function f3({ target: t, host: i, t: r, onOpenChange: l, onComplete: s }) {
  const u = Su(), [f, p] = m.useState("");
  if (m.useEffect(() => {
    if (!t) {
      p(""), u.reset();
      return;
    }
    t.kind === "routes" && p("off-" + crypto.randomUUID());
  }, [t]), !t || t.kind === "catalog") return null;
  const g = t, b = v3(g, r);
  async function C(v) {
    if (v.preventDefault(), g.kind === "routes" && !nt(f)) {
      u.markInvalid();
      return;
    }
    const y = g.kind === "connections" ? lT(i, g.value) : g.kind === "pricing" ? sT(i, g.value) : fT(i, g.value, f);
    await u.run(() => y, s);
  }
  return /* @__PURE__ */ h.jsx(HP, { open: !0, onOpenChange: (v) => {
    u.loading || l(v);
  }, children: /* @__PURE__ */ h.jsx(BP, { title: b.title, description: b.description, children: /* @__PURE__ */ h.jsxs("form", { className: "pm-form pm-danger-form", onSubmit: C, children: [
    /* @__PURE__ */ h.jsx(Cu, { mutation: u, t: r }),
    /* @__PURE__ */ h.jsxs("div", { className: "pm-form-actions", children: [
      /* @__PURE__ */ h.jsx(VP, { asChild: !0, children: /* @__PURE__ */ h.jsx(Ue, { type: "button", disabled: u.loading, children: r.text("cancel") }) }),
      /* @__PURE__ */ h.jsx(Ue, { variant: "danger", disabled: u.loading, children: u.loading ? r.text("working") : b.confirm })
    ] })
  ] }) }) });
}
function Su() {
  const [t, i] = m.useState({ loading: !1 }), r = m.useRef(!0);
  return m.useEffect(() => () => {
    r.current = !1;
  }, []), {
    ...t,
    async run(l, s) {
      i({ loading: !0 });
      try {
        await l(), r.current && (i({ loading: !1 }), s());
      } catch (u) {
        r.current && i({ loading: !1, error: y3(u) });
      }
    },
    markInvalid(l) {
      i({ loading: !1, invalid: !0, invalidMessage: l });
    },
    reset() {
      i({ loading: !1 });
    }
  };
}
function Cu({ mutation: t, t: i }) {
  return t.invalid ? /* @__PURE__ */ h.jsx("p", { className: "pm-form-error", role: "alert", children: t.invalidMessage ?? i.text("invalidForm") }) : t.error ? /* @__PURE__ */ h.jsx("p", { className: "pm-form-error", role: "alert", children: x3(t.error, i) }) : null;
}
function Ng({ mutation: t, t: i, onCancel: r }) {
  return /* @__PURE__ */ h.jsxs("div", { className: "pm-form-actions", children: [
    /* @__PURE__ */ h.jsx(Ue, { type: "button", onClick: r, disabled: t.loading, children: i.text("cancel") }),
    /* @__PURE__ */ h.jsx(Ue, { variant: "primary", disabled: t.loading, children: t.loading ? i.text("working") : i.text("confirmPublish") })
  ] });
}
function tt({ label: t, hint: i, children: r }) {
  return /* @__PURE__ */ h.jsxs("label", { className: "pm-field", children: [
    /* @__PURE__ */ h.jsxs("span", { className: i ? "praxis-title" : void 0, children: [
      t,
      i ? /* @__PURE__ */ h.jsx("praxis-tip", { label: t, text: i }) : null
    ] }),
    r
  ] });
}
function oi({ label: t, value: i, onChange: r, min: l = 0, invalid: s }) {
  return /* @__PURE__ */ h.jsx(tt, { label: t, children: /* @__PURE__ */ h.jsx(mn, { type: "number", inputMode: "numeric", min: l, step: 1, "aria-invalid": s || void 0, value: i, onChange: (u) => r(Number(u.target.value)), required: !0 }) });
}
function $p({ label: t, value: i, tone: r }) {
  return /* @__PURE__ */ h.jsxs("div", { className: `pm-summary-item ${r ? `pm-summary-item--${r}` : ""}`, children: [
    /* @__PURE__ */ h.jsx("span", { children: t }),
    /* @__PURE__ */ h.jsx("strong", { children: i })
  ] });
}
function Ip({ columns: t, text: i, action: r, onAction: l }) {
  return /* @__PURE__ */ h.jsx("tr", { children: /* @__PURE__ */ h.jsx("td", { colSpan: t, children: /* @__PURE__ */ h.jsxs("div", { className: "pm-state", children: [
    i,
    r && l ? /* @__PURE__ */ h.jsx(Ue, { variant: "ghost", onClick: l, children: r }) : null
  ] }) }) });
}
function yt({ children: t }) {
  return /* @__PURE__ */ h.jsx("span", { className: "pm-code", children: t });
}
function Hc({ status: t, t: i }) {
  if (t === "catalog") return /* @__PURE__ */ h.jsx(Mo, { tone: "neutral", children: i.text("published") });
  const r = t, l = t === "active" || t === "published" ? "success" : t === "retired" || t === "disabled" ? "warning" : "danger";
  return /* @__PURE__ */ h.jsx(Mo, { tone: l, children: i.text(r) });
}
function p3(t) {
  return t === "connections" ? ["active", "revoked"] : t === "pricing" ? ["published", "retired"] : t === "routes" ? ["published", "disabled"] : [];
}
function Cm(t) {
  return t.kind === "catalog" ? "catalog" : t.value.status;
}
function _m(t) {
  return t.kind === "catalog" ? t.value.routeRevision : String(t.value.revision);
}
function wm(t) {
  return t.kind === "catalog" || t.kind === "routes" ? t.value.routeKey : t.kind === "connections" ? t.value.connectionKey : t.value.pricingRevision;
}
function m3(t) {
  return (t.kind === "catalog" ? [t.value.routeKey, t.value.routeRevision, t.value.model, t.value.protocol] : t.kind === "connections" ? [t.value.connectionKey, t.value.connectionRevision, t.value.provider, t.value.upstream, t.value.status] : t.kind === "pricing" ? [t.value.pricingRevision, t.value.currency, t.value.status] : [t.value.routeKey, t.value.routeRevision, t.value.upstreamModel, t.value.connectionKey, t.value.pricingRevision, t.value.status]).join(" ").toLowerCase();
}
function g3(t, i) {
  return t.kind === "catalog" ? [[i.text("routeKey"), /* @__PURE__ */ h.jsx(yt, { children: t.value.routeKey })], [i.text("routeRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.routeRevision })], [i.text("model"), /* @__PURE__ */ h.jsx(yt, { children: t.value.model })], [i.text("protocol"), Na(t.value.protocol)], [i.text("maxOutputTokens"), i.number(t.value.maxOutputTokens)]] : t.kind === "connections" ? [[i.text("connectionKey"), /* @__PURE__ */ h.jsx(yt, { children: t.value.connectionKey })], [i.text("connectionRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.connectionRevision })], [i.text("provider"), t.value.provider], [i.text("upstream"), /* @__PURE__ */ h.jsx(yt, { children: t.value.upstream })], [i.text("credentialSecretId"), /* @__PURE__ */ h.jsx(yt, { children: t.value.credentialSecretId })], [i.text("credentialGrantId"), /* @__PURE__ */ h.jsx(yt, { children: t.value.credentialGrantId })], [i.text("authScheme"), Ww(t.value.authScheme, i)], ...t.value.authHeaderName ? [[i.text("authHeaderName"), /* @__PURE__ */ h.jsx(yt, { children: t.value.authHeaderName })]] : []] : t.kind === "pricing" ? [[i.text("pricingRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.pricingRevision })], [i.text("currency"), t.value.currency], [i.text("inputProviderRate"), ai(t.value.inputProviderMicrosPerMillion, i)], [i.text("outputProviderRate"), ai(t.value.outputProviderMicrosPerMillion, i)], [i.text("cacheReadProviderRate"), ai(t.value.cacheReadProviderMicrosPerMillion, i)], [i.text("cacheWriteProviderRate"), ai(t.value.cacheWriteProviderMicrosPerMillion, i)], [i.text("inputCreditRate"), i.number(t.value.inputCreditUnitsPerMillion)], [i.text("outputCreditRate"), i.number(t.value.outputCreditUnitsPerMillion)], [i.text("cacheReadCreditRate"), i.number(t.value.cacheReadCreditUnitsPerMillion)], [i.text("cacheWriteCreditRate"), i.number(t.value.cacheWriteCreditUnitsPerMillion)]] : [[i.text("routeKey"), /* @__PURE__ */ h.jsx(yt, { children: t.value.routeKey })], [i.text("routeRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.routeRevision })], [i.text("connectionKey"), /* @__PURE__ */ h.jsx(yt, { children: t.value.connectionKey })], [i.text("connectionRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.connectionRevision })], [i.text("pricingRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.pricingRevision })], [i.text("protocol"), Na(t.value.protocol)], [i.text("upstreamModel"), /* @__PURE__ */ h.jsx(yt, { children: t.value.upstreamModel })], [i.text("maxRequestBytes"), i.number(t.value.maxRequestBytes)], [i.text("maxOutputTokens"), i.number(t.value.maxOutputTokens)], [i.text("maxRequestsPerMinute"), i.number(t.value.maxRequestsPerMinute)], [i.text("maxConcurrentInvocations"), i.number(t.value.maxConcurrentInvocations)], [i.text("maxInvocationDuration"), i.number(t.value.maxInvocationDurationMillis)]];
}
function h3(t, i) {
  return t.kind === "connections" ? i.text("revoke") : t.kind === "pricing" ? i.text("retire") : i.text("disable");
}
function v3(t, i) {
  return t.kind === "connections" ? { title: i.text("revokeTitle"), description: i.text("revokeDescription"), confirm: i.text("confirmRevoke") } : t.kind === "pricing" ? { title: i.text("retireTitle"), description: i.text("retireDescription"), confirm: i.text("confirmRetire") } : { title: i.text("disableTitle"), description: i.text("disableDescription"), confirm: i.text("confirmDisable") };
}
function Na(t) {
  return t === "openai_responses" ? "OpenAI Responses" : t === "openai_chat" ? "OpenAI Chat" : t === "google_generate_content" ? "Google Generate Content" : "Anthropic Messages";
}
function Ww(t, i) {
  return t === "bearer" ? i.text("bearer") : t === "x_api_key" ? i.text("xApiKey") : i.text("customHeader");
}
function Rm(t) {
  try {
    return new URL(t).host;
  } catch {
    return t;
  }
}
function ur(t) {
  return Number.isSafeInteger(t) && t >= 0;
}
function y3(t) {
  if (t instanceof Rt) return t;
  const i = t instanceof Error && "status" in t && typeof t.status == "number" ? t.status : 503;
  return new Rt(i, "request_failed");
}
function x3(t, i) {
  return t.status === 403 ? i.text("forbidden") : t.status === 409 || t.status === 412 ? i.text("conflict") : t.status === 429 ? i.text("rateLimited") : t.code === "invalid_response" ? i.text("responseInvalid") : i.text("mutationFailed");
}
const b3 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports ((-webkit-hyphens:none) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::-moz-placeholder{opacity:1}::placeholder{opacity:1}@supports (not (-webkit-appearance:-apple-pay-button)) or (contain-intrinsic-size:1px){::-moz-placeholder{color:currentColor}::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::-moz-placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.collapse{visibility:collapse}.visible{visibility:visible}.fixed{position:fixed}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.contents{display:contents}.flex{display:flex}.hidden{display:none}.inline{display:inline}.table{display:table}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}}:root{--pm-ink:var(--praxis-ink,#17243b);--pm-muted:var(--praxis-secondary,#50617a);--pm-line:var(--praxis-line,#dce3ed);--pm-soft:var(--praxis-subtle,#f7f9fc);--pm-panel:#fff;--pm-brand:var(--praxis-action,#2554ce);--pm-brand-hover:var(--praxis-hover,#1b40a6);--pm-brand-soft:var(--praxis-selection,#e9efff);--pm-focus:var(--praxis-focus,#3565df);--pm-success:var(--praxis-success,#087451);--pm-success-soft:#137a5014;--pm-warning:var(--praxis-warning,#935407);--pm-warning-soft:#f59e0b1a;--pm-danger:var(--praxis-danger,#b52c36);--pm-danger-soft:#b6362e14}.pm-page,.pm-page *,.pm-select-content,.pm-select-content *{box-sizing:border-box}.pm-page{color:var(--pm-ink);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);font-feature-settings:"kern" 1,"tnum" 1;min-width:0;max-width:1440px;margin:0 auto;padding:28px 32px}.pm-page :is(button,input){font-family:inherit}.pm-page-header{justify-content:space-between;align-items:flex-start;gap:24px;margin-bottom:20px;display:flex}.pm-title-block{max-width:720px}.pm-title-block>div{align-items:center;gap:6px;display:flex}.pm-title-block h1{letter-spacing:-.012em;margin:0 0 4px;font-size:24px;font-weight:650;line-height:32px}.pm-title-block p{color:var(--pm-muted);margin:6px 0 0;font-size:14px;line-height:22px}.pm-workspace{background:var(--pm-panel);border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);overflow:hidden}.pm-summary{border-bottom:1px solid var(--pm-line);grid-template-columns:repeat(3,minmax(0,1fr));display:grid}.pm-summary-item{min-height:68px;padding:12px 16px;position:relative}.pm-summary-item+.pm-summary-item{border-left:1px solid var(--pm-line)}.pm-summary-item span{color:var(--pm-muted);font-size:12px;display:block}.pm-summary-item strong{font-variant-numeric:tabular-nums;letter-spacing:-.025em;margin-top:2px;font-size:23px;display:block}.pm-summary-item--success strong{color:var(--pm-success)}.pm-summary-item--warning strong{color:var(--pm-warning)}.pm-toolbar{border-bottom:1px solid var(--pm-line);background:#fff;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;display:flex}.pm-search{border:1px solid var(--pm-line);color:var(--pm-muted);background:#fff;border-radius:8px;flex:320px;align-items:center;max-width:460px;padding-left:10px;display:flex}.pm-search:focus-within{border-color:#839dd3;box-shadow:0 0 0 3px #3157a41c}.pm-search .pm-input{box-shadow:none;border:0;width:100%;min-width:0}.pm-table-shell{overflow:auto}.pm-table-shell table{border-collapse:collapse;width:100%}.pm-table-shell th{background:var(--praxis-subtle,#f7f9fc);color:var(--pm-muted);letter-spacing:normal;text-align:left;white-space:nowrap;padding:10px 16px;font-size:13px;font-weight:600}.pm-table-shell td{vertical-align:middle;border-top:1px solid #ededf0;max-width:300px;padding:11px 16px;font-size:13px;line-height:20px}.pm-table-shell tbody tr:hover{background:#fafbfe}.pm-table-link,.pm-versioned{overflow-wrap:anywhere;gap:2px;display:grid}.pm-table-link small,.pm-versioned small{color:var(--pm-muted);font-size:12px;font-weight:450}.pm-table-link strong{color:var(--pm-brand);font-weight:550}.pm-workspace[data-area=pricing] :is(th,td):is(:nth-child(3),:nth-child(4)){text-align:right;font-variant-numeric:tabular-nums}.pm-table-link{color:var(--pm-ink);cursor:pointer;text-align:left;background:0 0;border:0;padding:0;font-weight:700}.pm-table-link:hover{color:var(--pm-brand);text-underline-offset:3px;text-decoration:underline}.pm-code{overflow-wrap:anywhere;font-family:SFMono-Regular,Consolas,Liberation Mono,monospace;font-size:12px}.pm-pagination{border-top:1px solid var(--pm-line);color:var(--pm-muted);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;min-height:55px;padding:8px 14px;font-size:12px;display:flex}.pm-pagination__controls{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.pm-pagination label{align-items:center;gap:7px;display:flex}.pm-pagination .pm-select{width:74px;min-height:34px}.pm-button{border-radius:var(--praxis-control-radius,8px);cursor:pointer;border:1px solid #0000;justify-content:center;align-items:center;gap:7px;min-height:40px;padding:8px 16px;font-size:14px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s,transform .15s;display:inline-flex}.pm-button:focus-visible,.pm-icon-button:focus-visible,.pm-table-link:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-button:disabled{cursor:not-allowed;opacity:.45}.pm-button--primary{background:var(--pm-brand);color:#fff;box-shadow:0 1px 1px #1c3d9126,0 2px 4px #2554ce24}.pm-button--primary:hover:not(:disabled){background:var(--pm-brand-hover)}.pm-button--secondary{border-color:var(--pm-line);color:var(--pm-ink);background:#fff;box-shadow:0 1px 2px #17191c0d}.pm-button--secondary:hover:not(:disabled){color:var(--pm-brand);background:#fff;border-color:#2457d659}.pm-button--ghost:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-ink)}.pm-button--ghost{color:var(--pm-muted);background:0 0}.pm-button--danger{background:var(--pm-danger);color:#fff}.pm-button--danger:hover:not(:disabled){background:#962a24}.pm-input{border-radius:var(--praxis-control-radius,8px);color:var(--pm-ink);background:#fff;border:1px solid #b9c5d6;width:100%;min-height:42px;padding:8px 14px;transition:border-color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0a}.pm-input:focus{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-input[aria-invalid=true]{border-color:var(--pm-danger);box-shadow:0 0 0 3px #b6362e24}.pm-select{cursor:pointer;text-align:left;justify-content:space-between;align-items:center;gap:8px;display:inline-flex}.pm-select:focus-visible{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-select[data-disabled],.pm-select:disabled{background:var(--pm-soft);color:var(--pm-muted);cursor:not-allowed;opacity:.72}.pm-toolbar .pm-select{flex:none;width:auto;min-width:170px}.pm-select-icon{color:var(--pm-muted);flex:none;align-items:center;display:inline-flex}.pm-select-content{background:var(--pm-panel);color:var(--pm-ink);font:14px/1.5 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);max-height:min(320px,var(--radix-select-content-available-height,320px));min-width:var(--radix-select-trigger-width);z-index:950;border:1px solid #17191c1f;border-radius:12px;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pm-select-viewport{padding:4px}.pm-select-item{color:var(--pm-ink);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border-radius:8px;outline:none;align-items:center;min-height:34px;padding:6px 10px 6px 28px;font-size:13px;display:flex;position:relative}.pm-select-item[data-highlighted]{background:var(--pm-brand-soft);color:var(--pm-brand)}.pm-select-item[data-disabled]{color:var(--pm-muted);opacity:.55;pointer-events:none}.pm-select-indicator{color:var(--pm-brand);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pm-badge{white-space:nowrap;border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;padding:2px 10px;font-size:12px;font-weight:600;display:inline-flex}.pm-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.pm-badge--success{background:var(--pm-success-soft);color:var(--pm-success);border-color:#137a5033}.pm-badge--warning{background:var(--pm-warning-soft);color:var(--pm-warning);border-color:#a15c0838}.pm-badge--danger{background:var(--pm-danger-soft);color:var(--pm-danger);border-color:#b6362e38}.pm-badge--neutral{background:var(--pm-soft);color:var(--pm-muted);border-color:#17191c1a}.pm-state{color:var(--pm-muted);text-align:center;justify-content:center;align-items:center;min-height:160px;display:flex}.pm-overlay{-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);z-index:80;background:#17191c73;animation:.15s ease-out pm-fade;position:fixed;top:0;right:0;bottom:0;left:0}.pm-modal,.pm-alert{z-index:81;background:#fff;border:1px solid #17191c1f;border-radius:18px;flex-direction:column;width:min(720px,100vw - 32px);max-height:min(84vh,860px);animation:.18s ease-out pm-rise;display:flex;position:fixed;top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.pm-alert{width:min(480px,100vw - 32px);padding:22px;overflow-y:auto}.pm-alert>h2{margin:0;font-size:18px}.pm-alert>p{color:var(--pm-muted);margin:7px 0 0}.pm-drawer{border-left:1px solid var(--pm-line);z-index:81;background:#fff;flex-direction:column;width:470px;max-width:92vw;animation:.2s ease-out pm-slide;display:flex;position:fixed;top:0;bottom:0;right:0;overflow:hidden;box-shadow:-16px 0 50px #0000001f}.pm-dialog-heading{border-bottom:1px solid var(--pm-line);background:#f8f9fbb8;flex:none;justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 22px 17px;display:flex}.pm-dialog-heading h2{letter-spacing:-.015em;margin:0;font-size:19px}.pm-dialog-heading p{color:var(--pm-muted);margin:5px 0 0;font-size:13px}.pm-icon-button{border-radius:var(--praxis-control-radius,8px);color:var(--pm-muted);cursor:pointer;background:0 0;border:0;justify-content:center;align-items:center;width:32px;height:32px;display:flex}.pm-icon-button:hover{background:var(--pm-soft);color:var(--pm-ink)}.pm-dialog-body{overscroll-behavior:contain;flex:auto;min-height:0;padding:20px 22px 22px;scroll-padding-bottom:84px;overflow-y:auto}.pm-form{grid-template-columns:minmax(0,1fr);gap:17px;display:grid}.pm-modal .pm-dialog-body{padding-bottom:0}.pm-alert .pm-form-actions{margin-top:16px;padding-bottom:0;position:static}.pm-form-grid h3{border-top:1px solid var(--pm-line);color:var(--pm-ink);grid-column:1/-1;padding-top:14px;font-size:14px;font-weight:600}.pm-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.pm-field{gap:6px;min-width:0;display:grid}.pm-credential{grid-column:1/-1}.pm-credential-row{grid-template-columns:minmax(0,1fr) auto;gap:8px;display:grid}.pm-credential-row .pm-input{min-width:0}.pm-credential-row .pm-button{white-space:nowrap}.pm-select-content{max-width:calc(100vw - 24px)}.pm-field>span{font-size:12px;font-weight:650}.pm-form-actions{border-top:1px solid var(--pm-line);background:#fff;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin-top:3px;padding:16px 0;display:flex;position:sticky;bottom:0}.pm-form-error{background:var(--pm-danger-soft);color:var(--pm-danger);border-radius:8px;margin:0;padding:10px 12px;font-size:12px}.pm-danger-form{margin-top:18px}.pm-detail-status{border-bottom:1px solid var(--pm-line);color:var(--pm-muted);justify-content:space-between;align-items:center;margin:-3px 0 16px;padding-bottom:14px;font-size:12px;display:flex}.pm-detail-grid{gap:0;margin:0;display:grid}.pm-detail-grid>div{border-bottom:1px solid #eeeeef;grid-template-columns:minmax(120px,38%) 1fr;gap:12px;padding:11px 0;display:grid}.pm-detail-grid dt{color:var(--pm-muted);font-size:12px}.pm-detail-grid dd{overflow-wrap:anywhere;text-align:right;min-width:0;margin:0}.pm-drawer-actions{z-index:2;border-top:1px solid var(--pm-line);background:#fff;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:22px -22px -22px;padding:14px 22px;display:flex;position:sticky;bottom:-22px}.pm-sr-only{clip:rect(0,0,0,0);white-space:nowrap;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}@keyframes pm-fade{0%{opacity:0}}@keyframes pm-rise{0%{opacity:0;transform:translate(-50%,calc(8px - 50%))}}@keyframes pm-slide{0%{opacity:.7;transform:translate(24px)}}@container not (min-width:640px){.pm-workspace[data-area=pricing] :is(th,td):is(:nth-child(3),:nth-child(4)){text-align:left}}.pm-modal,.pm-drawer,.pm-alert{overflow-wrap:anywhere;overscroll-behavior:contain;scroll-padding-bottom:84px}.pm-pagination,.pm-pagination>div{flex-wrap:wrap}@media(max-width:899px){.pm-page{padding:18px 14px}.pm-title-block{flex:208px;min-width:0}.pm-title-block h1{letter-spacing:-.012em;margin:0 0 4px;font-size:22px;font-weight:650;line-height:32px}.pm-title-block p{font-size:14px;line-height:22px}.pm-page-header{flex-wrap:wrap;gap:12px;margin-bottom:16px}.pm-page .pm-button,.pm-input,.pm-select{min-height:44px}.pm-summary-item{overflow-wrap:anywhere}.pm-detail-status{flex-wrap:wrap}.pm-page-header .pm-button{align-self:flex-start}.pm-summary-item{padding:12px}.pm-toolbar{flex-direction:column;align-items:stretch}.pm-toolbar .pm-select{width:100%}.pm-search{flex:none;min-width:0;max-width:none}.pm-form-grid{grid-template-columns:1fr}.pm-modal{width:calc(100vw - 20px);max-height:calc(100dvh - 20px)}}@media(prefers-reduced-motion:reduce){.pm-overlay,.pm-modal,.pm-alert,.pm-drawer{animation:none}}.pm-toolbar{flex-wrap:wrap;justify-content:flex-start}.pm-count{color:var(--pm-muted);margin-left:auto;font-size:13px}.pm-summary-item>span{font-size:13px;font-weight:500}.pm-summary-item strong{font-size:25px;font-weight:650;line-height:1.25}.pm-table-link{align-content:center;min-height:32px}.pm-table-link strong{font-size:14px}.pm-table-shell tr:focus-within{background:var(--pm-soft)}.pm-table-shell td code{font-size:12px;line-height:19px}@container (min-width:640px){.pm-table-shell :is([data-column=input],[data-column=output],[data-column=limit]){text-align:right;font-variant-numeric:tabular-nums}}@media(max-width:700px){.pm-count{margin:0}.pm-table-link{min-height:44px}}.pm-table-shell tbody tr{cursor:pointer}.pm-table-shell th[data-column=actions],.pm-table-shell td[data-column=actions]{text-align:right;white-space:nowrap}.pm-row-actions{white-space:nowrap;justify-content:flex-end;align-items:center;gap:6px;display:inline-flex;position:relative}.pm-row-action-btn{border:1px solid var(--pm-line);min-width:0;min-height:28px;color:var(--pm-ink);background:var(--pm-panel);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;justify-content:center;align-items:center;gap:4px;padding:0 9px;font-size:12px;font-weight:500;line-height:1;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pm-row-action-btn:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-brand);border-color:#2457d659}.pm-row-action-btn:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-row-action-btn:disabled{opacity:.45;cursor:not-allowed}.pm-row-action-btn--primary{color:var(--pm-brand);background:var(--pm-brand-soft);border-color:#2554ce4d}.pm-row-action-btn--danger{color:var(--pm-danger);background:var(--pm-danger-soft);border-color:#b6362e3d}.pm-row-action-btn--danger:hover:not(:disabled){color:var(--pm-danger);background:#b6362e24;border-color:#b6362e73}.pm-row-action-btn--icon{min-width:28px;padding:0 6px}.pm-row-actions-menu{box-sizing:border-box;max-height:var(--radix-dropdown-menu-content-available-height);z-index:160;background:var(--pm-panel);border:1px solid #17191c1f;border-radius:8px;gap:2px;min-width:132px;padding:4px;display:grid;overflow-y:auto;box-shadow:0 10px 28px #17191c24}.pm-row-actions-item{width:100%;min-width:0;min-height:30px;color:var(--pm-ink);font:inherit;text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:flex}.pm-row-actions-item[data-highlighted]{background:var(--pm-soft);color:var(--pm-brand);outline:none}.pm-row-actions-item[data-disabled]{opacity:.45;cursor:not-allowed}.pm-row-actions-item--danger{color:var(--pm-danger)}.pm-row-actions-item--danger[data-highlighted]{background:var(--pm-danger-soft);color:var(--pm-danger)}.praxis-inspector-pane.pm-inspector{top:var(--praxis-topbar-height,0px);z-index:65;width:clamp(340px,var(--praxis-inspector-width,460px),min(720px,94vw));overflow-wrap:anywhere;border-left:1px solid var(--pm-line);background:var(--pm-panel);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);color:var(--pm-ink);flex-direction:column;display:flex;position:fixed;bottom:0;right:0;overflow:hidden;box-shadow:-8px 0 28px #17191c1a}.praxis-inspector-pane.pm-inspector,.praxis-inspector-pane.pm-inspector *{box-sizing:border-box}.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer{z-index:2;cursor:col-resize;background:0 0;width:6px;transition:background-color .15s;position:absolute;top:0;bottom:0;left:0}.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer:hover,.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer[data-resizing=true]{background:#2554ce40}.pm-collapse-btn{border:1px solid var(--pm-line);min-height:30px;color:var(--pm-muted);background:var(--pm-panel);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;flex:none;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pm-collapse-btn:hover{background:var(--pm-soft);color:var(--pm-brand);border-color:#2457d659}.pm-collapse-btn:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-policy-badges{flex-wrap:wrap;align-items:center;gap:4px;display:inline-flex}.pm-probe-card,.pm-policy-detail{border:1px solid var(--pm-border,#e2e8f0);background:var(--pm-surface-subtle,#f8fafc);border-radius:10px;margin:12px 0 16px;padding:12px}.pm-probe-card__head{justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;display:flex}.pm-probe-card__note{color:var(--pm-muted,#64748b);margin:6px 0 0;font-size:13px}.pm-probe-card__error{color:#dc2626;margin:6px 0 0;font-size:13px}.pm-probe-list{flex-direction:column;gap:8px;margin:8px 0 0;padding:0;list-style:none;display:flex}.pm-probe-row{border:1px solid var(--pm-border,#e2e8f0);background:#fff;border-radius:8px;flex-direction:column;gap:4px;padding:8px 10px;display:flex}.pm-probe-row__main{flex-wrap:wrap;align-items:center;gap:6px;font-size:13px;display:flex}.pm-probe-row__model{color:var(--pm-muted,#64748b);font-size:12px}.pm-probe-row__meta{color:var(--pm-muted,#64748b);gap:10px;font-size:12px;display:flex}.pm-policy-detail__group{margin-top:8px}.pm-policy-detail__label{color:var(--pm-muted,#64748b);margin-bottom:4px;font-size:12px;font-weight:600;display:block}.pm-policy-detail ul,.pm-policy-detail ol{flex-direction:column;gap:4px;margin:0;padding-left:18px;font-size:13px;display:flex}.pm-policy-section{border:1px solid var(--pm-border,#e2e8f0);background:var(--pm-surface-subtle,#f8fafc);border-radius:10px;flex-direction:column;grid-column:1/-1;gap:10px;padding:12px;display:flex}.pm-policy-section__head{justify-content:space-between;align-items:center;gap:8px;display:flex}.pm-policy-item{border:1px solid var(--pm-border,#e2e8f0);background:#fff;border-radius:8px;flex-direction:column;gap:8px;padding:10px;display:flex}.pm-policy-item__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;display:grid}.pm-policy-item__foot{justify-content:space-between;align-items:center;gap:8px;display:flex}.pm-checkbox{color:var(--pm-text,#0f172a);cursor:pointer;align-items:center;gap:6px;font-size:13px;display:inline-flex}.pm-table-shell .pm-domain{white-space:nowrap;text-overflow:ellipsis;max-width:clamp(140px,17vw,300px);font-family:monospace;display:block;overflow:hidden}.pm-table-shell td[data-column=health]{white-space:normal;min-width:135px}.pm-table-shell .pm-check{gap:2px;line-height:1.5;display:grid}.pm-check[data-ok=true]{color:var(--pm-success)}.pm-check[data-ok=false]{color:#b42318}.pm-table-shell :is(td,th)[data-column=audience],.pm-table-shell td[data-column=linked]{white-space:normal;overflow-wrap:anywhere;min-width:120px;max-width:200px}.pm-form>[hidden]{display:none}.pm-form>[data-praxis-tabs]{border-bottom:1px solid var(--pm-line);gap:16px;display:flex;overflow:auto}.pm-form>[data-praxis-tabs] [aria-selected=true]{border-bottom:2px solid var(--pm-brand);color:var(--pm-brand);border-radius:0}.pm-price-table{border-collapse:collapse;width:100%;margin:12px 0}.pm-price-table :is(th,td){text-align:right;border-bottom:1px solid var(--pm-line);padding:8px;font-size:13px}.pm-price-table :is(th,td):first-child{text-align:left}.pm-table-shell td[data-column=route] .pm-versioned small{text-overflow:ellipsis;white-space:nowrap;max-width:175px;overflow:hidden}.pm-table-shell td[data-column=status] .pm-versioned{justify-items:start;gap:4px}.pm-table-shell td[data-column=provider] small{white-space:nowrap}.pm-table-shell td[data-column=connection] .pm-versioned{justify-items:start;gap:4px}.pm-table-shell th[data-column=cost]{white-space:normal;min-width:130px;max-width:150px}.pm-table-shell td[data-column=health]{overflow-wrap:anywhere;max-width:205px}.pm-form>[data-praxis-tabs] button{flex-shrink:0}.pm-connect .pm-form-grid{align-items:start;gap:16px}.pm-connect .pm-credential-row{gap:10px}.pm-connect .pm-credential [role=status] label{align-items:center;gap:6px;padding:4px 8px;display:flex}.pm-mode-tabs{border-bottom:1px solid var(--praxis-line,#dce3ed);gap:24px;display:flex}.pm-mode-tabs button{color:var(--praxis-secondary,#50617a);font:inherit;cursor:pointer;background:0 0;border:0;border-bottom:2px solid #0000;margin-bottom:-1px;padding:8px 2px 10px;font-size:14px;font-weight:550}.pm-mode-tabs button:hover,.pm-mode-tabs button[aria-selected=true]{color:var(--praxis-action,#0954d8)}.pm-mode-tabs button[aria-selected=true]{border-bottom-color:currentColor}.pm-auth-panel{grid-template-columns:minmax(0,1fr);gap:12px;display:grid}.pm-auth-panel [role=note]{color:var(--praxis-secondary,#50617a);margin:0;font-size:13px}.pm-connect details{border-top:1px solid var(--praxis-line,#dce3ed);padding-top:14px}.pm-connect summary{cursor:pointer;color:var(--praxis-secondary,#50617a);align-items:center;gap:9px;font-size:13px;font-weight:550;display:flex}.pm-connect summary::-webkit-details-marker{display:none}.pm-connect summary:before{content:"";border:1.5px solid;border-width:0 1.5px 1.5px 0;width:7px;height:7px;transform:rotate(-45deg)}.pm-connect details[open] summary{margin-bottom:14px}.pm-connect details[open] summary:before{transform:rotate(45deg)}.pm-connect>div>.pm-form-grid>:last-child{grid-column:1/-1}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}', Em = "praxis-llm-gateway-module-v0.2.21";
let Up = 0;
function _u(t, i, r) {
  if (!(t instanceof HTMLElement)) throw new TypeError("Praxis Model mount container is invalid");
  if (JE(i), !i.hasCapability(No[r])) throw new TypeError("Praxis Model capability is missing");
  R3(), Up += 1;
  const l = NT.createRoot(t);
  l.render(/* @__PURE__ */ h.jsx(t3, { host: i, area: r }));
  let s = !0;
  return {
    unmount() {
      var u;
      s && (s = !1, l.unmount(), Up -= 1, Up === 0 && ((u = document.querySelector(`style[data-praxis-module="${Em}"]`)) == null || u.remove()));
    }
  };
}
function S3(t, i) {
  return _u(t, i, "catalog");
}
function C3(t, i) {
  return _u(t, i, "connections");
}
function _3(t, i) {
  return _u(t, i, "pricing");
}
function w3(t, i) {
  return _u(t, i, "routes");
}
function R3() {
  if (document.querySelector(`style[data-praxis-module="${Em}"]`)) return;
  const t = document.createElement("style");
  t.dataset.praxisModule = Em, t.textContent = b3, document.head.append(t);
}
var Cb;
(Cb = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || Cb.register({
  provideChoices: Ab,
  moduleKey: "praxis-llm-gateway",
  ownerService: "praxis-llm-gateway",
  version: "0.2.21",
  exports: {
    mountPraxisModelCatalogModule: S3,
    mountPraxisModelConnectionsModule: C3,
    mountPraxisModelPricingModule: _3,
    mountPraxisModelRoutesModule: w3
  }
});
export {
  S3 as mountPraxisModelCatalogModule,
  C3 as mountPraxisModelConnectionsModule,
  _3 as mountPraxisModelPricingModule,
  w3 as mountPraxisModelRoutesModule
};
