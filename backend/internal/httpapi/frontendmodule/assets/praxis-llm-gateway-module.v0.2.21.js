var tb = (t) => {
  throw TypeError(t);
};
var nb = (t, i, r) => i.has(t) || tb("Cannot " + r);
var jt = (t, i, r) => (nb(t, i, "read from private field"), r ? r.call(t) : i.get(t)), ib = (t, i, r) => i.has(t) ? tb("Cannot add the same private member more than once") : i instanceof WeakSet ? i.add(t) : i.set(t, r), tp = (t, i, r, l) => (nb(t, i, "write to private field"), l ? l.call(t, r) : i.set(t, r), r);
function YE(t, i) {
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
function C0(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var np = { exports: {} }, xa = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ob;
function XE() {
  if (ob) return xa;
  ob = 1;
  var t = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function r(l, s, u) {
    var d = null;
    if (u !== void 0 && (d = "" + u), s.key !== void 0 && (d = "" + s.key), "key" in s) {
      u = {};
      for (var p in s)
        p !== "key" && (u[p] = s[p]);
    } else u = s;
    return s = u.ref, {
      $$typeof: t,
      type: l,
      key: d,
      ref: s !== void 0 ? s : null,
      props: u
    };
  }
  return xa.Fragment = i, xa.jsx = r, xa.jsxs = r, xa;
}
var rb;
function ZE() {
  return rb || (rb = 1, np.exports = XE()), np.exports;
}
var h = ZE();
const QE = "praxis-llm-gateway", No = {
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
const Wt = "/api/model-management/v1", WE = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/, eT = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/, lb = /^[A-Za-z0-9_-]{1,1024}$/, tT = /^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,191}$/, nT = /* @__PURE__ */ new Set([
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
]), iT = /* @__PURE__ */ new Set(["openai_responses", "openai_chat", "anthropic_messages", "google_generate_content"]), oT = /* @__PURE__ */ new Set(["bearer", "x_api_key", "custom_header"]);
function _0(t, i, r, l = 20) {
  return Qc(t, `${Wt}/catalog`, i, dT, r, l);
}
function Zc(t, i, r, l = 20) {
  return Qc(t, `${Wt}/connections`, i, w0, r, l);
}
function Em(t, i, r, l = 20) {
  return Qc(t, `${Wt}/pricing-revisions`, i, R0, r, l);
}
function Tm(t, i, r, l = 20) {
  return Qc(t, `${Wt}/routes`, i, E0, r, l);
}
async function ab(t, i, r, l) {
  const s = await bl(t, `${Wt}/connections`, {
    connection_key: i.connectionKey,
    connection_revision: i.connectionRevision,
    provider: i.provider,
    upstream: i.upstream,
    credential_secret_id: i.credentialSecretId,
    credential_grant_id: i.credentialGrantId,
    credential_purpose: i.credentialPurpose,
    auth_scheme: i.authScheme,
    ...i.authHeaderName ? { auth_header_name: i.authHeaderName } : {}
  }, void 0, r, !1, l), u = w0(s.body);
  return u.revision !== s.revision && at(), u;
}
async function rT(t, i, r) {
  Ea(i.connectionKey), Ea(i.connectionRevision);
  const l = await bl(
    t,
    `${Wt}/connections/${encodeURIComponent(i.connectionKey)}/revisions/${encodeURIComponent(i.connectionRevision)}/revoke`,
    void 0,
    i.revision,
    r
  );
  Mm(l, "revoked");
}
async function lT(t, i, r, l) {
  const s = await bl(t, `${Wt}/pricing-revisions`, gT(i), void 0, r, !1, l), u = R0(s.body);
  return u.revision !== s.revision && at(), u;
}
async function aT(t, i, r) {
  yT(i.pricingRevision);
  const l = await bl(t, `${Wt}/pricing-revisions/${encodeURIComponent(i.pricingRevision)}/retire`, void 0, i.revision, r);
  Mm(l, "retired");
}
async function sT(t, i, r, l) {
  if (!t.issueRouteGrant) throw new Rt(403, "forbidden");
  const s = i.routingPolicy, u = [i, ...(s == null ? void 0 : s.targets) ?? [], ...(s == null ? void 0 : s.fallbacks) ?? [], ...(s == null ? void 0 : s.overrides) ?? []], d = /* @__PURE__ */ new Set(), p = (y) => y.connectionKey + "\0" + y.connectionRevision;
  for (const y of u) {
    if (!it(y.connectionKey) || !it(y.connectionRevision) || !Hc(y.upstreamModel))
      throw new Rt(400, "invalid_request");
    d.add(p(y));
  }
  const g = [], b = /* @__PURE__ */ new Set();
  let C;
  do {
    const y = await Zc(t, C, r, 100);
    for (const _ of y.items)
      _.status === "active" && d.delete(p(_)) && g.push(_);
    C = y.nextCursor, C && b.has(C) && at(), C && b.add(C);
  } while (C && d.size);
  if (d.size) throw new Rt(409, "connection_unavailable");
  const v = [];
  for (const { connectionKey: y, connectionRevision: _, credentialSecretId: R } of g) {
    const S = await t.issueRouteGrant({
      requestId: l,
      secretId: R,
      routeKey: i.routeKey,
      routeRevision: i.routeRevision,
      connectionKey: y,
      connectionRevision: _
    });
    it(S) || at(), v.push({ connection_key: y, connection_revision: _, grant_id: S });
  }
  return v;
}
async function cT(t, i, r, l) {
  const s = i.routingPolicy ? mT(i.routingPolicy, i.protocol) : void 0, u = await sT(t, i, r, l), d = await bl(t, `${Wt}/routes`, {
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
  }, i.expectedRevision, r, !0, l), p = E0(d.body);
  return p.revision !== d.revision && at(), p;
}
async function uT(t, i, r) {
  Ea(i);
  const l = await Na(t, `${Wt}/routes/${encodeURIComponent(i)}/probe`, { method: "GET", signal: r }), s = await Jc(l);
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
      selection: _T(u.selection),
      latencyMs: typeof u.latency_ms == "number" ? u.latency_ms : 0,
      ...typeof u.error_class == "string" && u.error_class ? { errorClass: u.error_class } : {}
    }))
  };
}
async function fT(t, i, r, l) {
  Ea(i.routeKey), Ea(r);
  const s = await bl(t, `${Wt}/routes/${encodeURIComponent(i.routeKey)}/disable`, {
    disabled_route_revision: r
  }, i.revision, l);
  Mm(s, "disabled");
}
async function Qc(t, i, r, l, s, u = 20) {
  if (!jo(u) || u > 100) throw new Rt(400, "invalid_request");
  const d = new URLSearchParams({ limit: String(u) });
  if (r !== void 0) {
    if (!lb.test(r)) throw new Rt(400, "invalid_request");
    d.set("cursor", r);
  }
  const p = await Na(t, `${i}?${d.toString()}`, { method: "GET", signal: s }), g = await Jc(p);
  return (!$t(g) || !(dr(g, ["items"]) || dr(g, ["items", "next_cursor"])) || !Array.isArray(g.items) || g.items.length > 100 || "next_cursor" in g && (typeof g.next_cursor != "string" || !lb.test(g.next_cursor))) && at(), {
    items: g.items.map(l),
    ...typeof g.next_cursor == "string" ? { nextCursor: g.next_cursor } : {}
  };
}
async function bl(t, i, r, l, s, u = !1, d) {
  if (l !== void 0 && !(u ? ur(l) : jo(l)))
    throw new Rt(400, "invalid_request");
  const p = await Na(t, i, {
    method: "POST",
    headers: {
      "Idempotency-Key": d ?? crypto.randomUUID(),
      ...r === void 0 ? {} : { "Content-Type": "application/json" },
      ...l === void 0 ? {} : { "If-Match": `"${l}"` }
    },
    ...r === void 0 ? {} : { body: JSON.stringify(r) },
    signal: s
  });
  return { body: await Jc(p), revision: hT(p) };
}
function Na(t, i, r) {
  return t.request({
    ...i === Wt + "/connections/discover" ? { errorPresentation: "inline" } : {},
    audience: QE,
    path: i,
    init: { ...r, credentials: "omit", headers: { Accept: "application/json", ...r.headers ?? {} } }
  });
}
function dT(t) {
  return (!$t(t) || !dr(t, ["route_key", "route_revision", "protocol", "model", "max_output_tokens"]) || !it(t.route_key) || !it(t.route_revision) || !wa(t.protocol) || !Lc(t.model, 256) || !jo(t.max_output_tokens)) && at(), {
    routeKey: t.route_key,
    routeRevision: t.route_revision,
    protocol: t.protocol,
    model: t.model,
    maxOutputTokens: t.max_output_tokens
  };
}
function w0(t) {
  $t(t) || at();
  const i = ["connection_key", "connection_revision", "provider", "upstream", "credential_secret_id", "credential_grant_id", "credential_purpose", "auth_scheme", "status", "revision"], r = "auth_header_name" in t ? [...i, "auth_header_name"] : i;
  return (!dr(t, r) || !it(t.connection_key) || !it(t.connection_revision) || !it(t.provider) || !O0(t.upstream) || !it(t.credential_secret_id) || !it(t.credential_grant_id) || t.credential_purpose !== "native_model_provider" || !bT(t.auth_scheme) || t.status !== "active" && t.status !== "revoked" || !jo(t.revision) || "auth_header_name" in t && !M0(t.auth_header_name)) && at(), (t.auth_scheme === "custom_header" && !("auth_header_name" in t) || t.auth_scheme !== "custom_header" && "auth_header_name" in t) && at(), {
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
function R0(t) {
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
  return (!$t(t) || !dr(t, i) || !ja(t.pricing_revision) || t.currency !== "USD" && t.currency !== "CNY" || !i.slice(2, 10).every((r) => ur(t[r])) || t.status !== "published" && t.status !== "retired" || !jo(t.revision)) && at(), {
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
function E0(t) {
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
  (!dr(t, r) || ![t.route_key, t.route_revision, t.connection_key, t.connection_revision].every(it) || !ja(t.pricing_revision) || !wa(t.protocol) || !Lc(t.upstream_model, 256) || !i.slice(7, 12).every((s) => jo(t[s])) || t.status !== "published" && t.status !== "disabled" || !jo(t.revision)) && at();
  const l = "routing_policy" in t ? pT(t.routing_policy) : void 0;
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
function pT(t) {
  var r, l, s, u;
  if (!$t(t)) return;
  const i = {};
  if ((t.strategy === "primary" || t.strategy === "weighted" || t.strategy === "low_cost" || t.strategy === "low_latency") && (i.strategy = t.strategy), Array.isArray(t.targets) && t.targets.length > 0 && (i.targets = t.targets.filter($t).map((d) => ({
    connectionKey: String(d.connection_key ?? ""),
    connectionRevision: String(d.connection_revision ?? ""),
    pricingRevision: String(d.pricing_revision ?? ""),
    protocol: wa(d.protocol) ? d.protocol : "openai_responses",
    upstreamModel: String(d.upstream_model ?? ""),
    weight: typeof d.weight == "number" ? d.weight : 50
  }))), Array.isArray(t.fallbacks) && t.fallbacks.length > 0 && (i.fallbacks = t.fallbacks.filter($t).map((d) => ({
    connectionKey: String(d.connection_key ?? ""),
    connectionRevision: String(d.connection_revision ?? ""),
    pricingRevision: String(d.pricing_revision ?? ""),
    protocol: wa(d.protocol) ? d.protocol : "openai_responses",
    upstreamModel: String(d.upstream_model ?? ""),
    ...Array.isArray(d.on_statuses) ? { onStatuses: d.on_statuses.filter((p) => typeof p == "number") } : {},
    ...typeof d.on_timeout == "boolean" ? { onTimeout: d.on_timeout } : {}
  }))), Array.isArray(t.overrides) && t.overrides.length > 0 && (i.overrides = t.overrides.filter($t).map((d) => ({
    scopeType: d.scope_type === "organization" || d.scope_type === "role" || d.scope_type === "user" ? d.scope_type : "organization",
    scopeId: String(d.scope_id ?? ""),
    connectionKey: String(d.connection_key ?? ""),
    connectionRevision: String(d.connection_revision ?? ""),
    pricingRevision: String(d.pricing_revision ?? ""),
    protocol: wa(d.protocol) ? d.protocol : "openai_responses",
    upstreamModel: String(d.upstream_model ?? "")
  }))), Array.isArray(t.access_rules) && t.access_rules.length > 0 && (i.accessRules = t.access_rules.filter($t).map((d) => ({
    effect: d.effect === "deny" ? "deny" : "allow",
    scopeType: d.scope_type === "all" || d.scope_type === "organization" || d.scope_type === "role" || d.scope_type === "user" ? d.scope_type : "all",
    ...typeof d.scope_id == "string" && d.scope_id ? { scopeId: d.scope_id } : {},
    ...typeof d.include_sub_orgs == "boolean" ? { includeSubOrgs: d.include_sub_orgs } : {},
    ...d.status === "disabled" ? { status: "disabled" } : { status: "active" }
  }))), !(!i.strategy && !((r = i.targets) != null && r.length) && !((l = i.fallbacks) != null && l.length) && !((s = i.overrides) != null && s.length) && !((u = i.accessRules) != null && u.length)))
    return i;
}
function mT(t, i) {
  const r = t.strategy ?? "primary", l = (t.targets ?? []).filter((p) => p.connectionKey && p.connectionRevision && p.upstreamModel), s = (t.fallbacks ?? []).filter((p) => p.connectionKey && p.connectionRevision && p.upstreamModel), u = (t.overrides ?? []).filter((p) => p.scopeId && p.connectionKey && p.connectionRevision && p.upstreamModel), d = (t.accessRules ?? []).filter((p) => p.scopeType === "all" || !!p.scopeId);
  if (!(r === "primary" && l.length === 0 && s.length === 0 && u.length === 0 && d.length === 0))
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
      ...d.length > 0 ? {
        access_rules: d.map((p) => ({
          effect: p.effect,
          scope_type: p.scopeType,
          ...p.scopeType !== "all" && p.scopeId ? { scope_id: p.scopeId } : {},
          ...p.includeSubOrgs ? { include_sub_orgs: !0 } : {},
          status: p.status ?? "active"
        }))
      } : {}
    };
}
function gT(t) {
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
function Mm(t, i) {
  (!$t(t.body) || !dr(t.body, ["status", "revision"]) || t.body.status !== i || t.body.revision !== t.revision) && at();
}
function hT(t) {
  const i = t.headers.get("ETag");
  (i === null || !/^"[1-9][0-9]*"$/.test(i)) && at();
  const r = i.slice(1, -1), l = Number(r);
  return (!jo(l) || String(l) !== r) && at(), l;
}
async function Jc(t) {
  var l, s;
  if (!t.ok) throw await vT(t);
  ((s = (l = t.headers.get("Content-Type")) == null ? void 0 : l.split(";", 1)[0]) == null ? void 0 : s.trim().toLowerCase()) !== "application/json" && at();
  const r = await T0(t, 256 * 1024);
  try {
    return JSON.parse(r);
  } catch {
    at();
  }
}
async function vT(t) {
  let i = "request_failed";
  try {
    const r = JSON.parse(await T0(t, 8192));
    $t(r) && (Lc(r.error, 128) || Lc(r.code, 128)) && (i = String(r.error ?? r.code));
  } catch {
  }
  return new Rt(t.status, i);
}
async function T0(t, i) {
  const r = Number(t.headers.get("Content-Length"));
  if (Number.isFinite(r) && r > i) throw new Rt(502, "response_too_large");
  if (!t.body) return "";
  const l = t.body.getReader(), s = new TextDecoder();
  let u = 0, d = "";
  for (; ; ) {
    const { done: p, value: g } = await l.read();
    if (p) break;
    if (u += g.byteLength, u > i)
      throw await l.cancel(), new Rt(502, "response_too_large");
    d += s.decode(g, { stream: !0 });
  }
  return d + s.decode();
}
function Ea(t) {
  if (!it(t)) throw new Rt(400, "invalid_request");
}
function yT(t) {
  if (!ja(t)) throw new Rt(400, "invalid_request");
}
function it(t) {
  return typeof t == "string" && WE.test(t);
}
function ja(t) {
  return typeof t == "string" && eT.test(t);
}
function M0(t) {
  return typeof t == "string" && tT.test(t) && !nT.has(t.toLowerCase());
}
function Hc(t) {
  return /^[A-Za-z0-9][A-Za-z0-9._:/@+\-]{0,255}$/.test(t);
}
function O0(t) {
  if (typeof t != "string" || t.length > 2048) return !1;
  try {
    const i = new URL(t);
    return i.protocol === "https:" && i.username === "" && i.password === "" && i.port === "" && i.search === "" && i.hash === "" && i.pathname === "/" && xT(i.hostname);
  } catch {
    return !1;
  }
}
function xT(t) {
  const i = t.endsWith(".") ? t.slice(0, -1) : t;
  return i === "" || i.length > 253 || i.toLowerCase() === "localhost" ? !1 : i.startsWith("[") && i.endsWith("]") ? /^[0-9a-f:]+$/i.test(i.slice(1, -1)) : i.split(".").every((r) => r.length > 0 && r.length <= 63 && !r.startsWith("-") && !r.endsWith("-") && /^[a-z0-9-]+$/i.test(r));
}
function wa(t) {
  return typeof t == "string" && iT.has(t);
}
function bT(t) {
  return typeof t == "string" && oT.has(t);
}
function Lc(t, i) {
  return typeof t == "string" && t.length > 0 && t.length <= i && !/[\u0000\r\n<>]/.test(t);
}
function jo(t) {
  return typeof t == "number" && Number.isSafeInteger(t) && t > 0;
}
function ur(t) {
  return typeof t == "number" && Number.isSafeInteger(t) && t >= 0;
}
function $t(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function dr(t, i) {
  const r = Object.keys(t).sort(), l = [...i].sort();
  return r.length === l.length && r.every((s, u) => s === l[u]);
}
function at() {
  throw new Rt(502, "invalid_response");
}
async function Om(t, i, r, l, s) {
  const u = await Na(t, Wt + "/connections/discover", {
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
  const d = await u.json();
  return (!$t(d) || !Array.isArray(d.models) || d.models.some((p) => typeof p != "string" || !p) || d.next !== void 0 && (typeof d.next != "string" || d.next === s)) && at(), { models: d.models, next: d.next };
}
async function ST(t) {
  const i = ["model_discovery", t.connectionKey, t.connectionRevision, t.provider, t.upstream.trim(), t.authScheme, t.authScheme === "custom_header" ? t.authHeaderName : ""].join("\0"), r = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(i));
  return "sha256:" + Array.from(new Uint8Array(r), (l) => l.toString(16).padStart(2, "0")).join("");
}
async function CT(t, i, r, l, s, u) {
  const d = await Na(t, Wt + "/routes/" + encodeURIComponent(i.routeKey) + "/playground", {
    method: "POST",
    signal: u,
    headers: { "Content-Type": "application/json", "Idempotency-Key": crypto.randomUUID() },
    body: JSON.stringify({ protocol: i.protocol, route_revision: i.routeRevision, workspace_id: r, runtime_id: l, prompt: s, max_output_tokens: Math.min(512, i.maxOutputTokens) })
  }), p = await Jc(d);
  return (!$t(p) || !it(p.request_id) || typeof p.reply != "string" || !p.reply.trim() || !ur(p.elapsed_ms) || !ur(p.input_tokens) || !ur(p.output_tokens) || !ur(p.cache_read_tokens) || !ur(p.cache_write_tokens)) && at(), { id: p.request_id, reply: p.reply, ms: p.elapsed_ms, input: p.input_tokens, output: p.output_tokens, read: p.cache_read_tokens, write: p.cache_write_tokens };
}
function _T(t) {
  if (!$t(t)) return;
  const i = t.excluded ? "暂时排除" : `顺序 ${t.rank}`, r = t.incomparable ? "价格不可比较，按配置顺序" : `等量输入输出 ${t.cost} ${t.currency}`, l = typeof t.mean_ms == "number" && t.samples !== t.failures ? `均耗时 ${Math.round(t.mean_ms)} ms` : "暂无成功样本";
  return `${i} · ${r} · ${l} · 失败 ${t.failures}/${t.samples}`;
}
async function yc(t, i) {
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
async function D0(t, i, r) {
  if (i === "models") {
    const l = await yc((s) => _0(t, s, r), r);
    return [...new Set(l.map((s) => s.model))].map((s) => ({ value: s, label: s }));
  }
  if (i === "routes")
    return (await yc((s) => Tm(t, s, r), r)).filter((s) => s.status === "published").map((s) => ({
      value: s.routeKey,
      label: s.routeKey,
      detail: s.upstreamModel,
      meta: { routeRevision: s.routeRevision, connectionKey: s.connectionKey, connectionRevision: s.connectionRevision }
    }));
  if (i === "connections" || i === "providers") {
    const l = (await yc((s) => Zc(t, s, r), r)).filter((s) => s.status === "active");
    return i === "providers" ? [...new Set(l.map((s) => s.provider))].map((s) => ({ value: s, label: s })) : l.map((s) => ({
      value: s.connectionKey + "@" + s.connectionRevision,
      label: s.connectionKey,
      detail: [s.provider, new URL(s.upstream).hostname, ...l.some((u) => u !== s && u.connectionKey === s.connectionKey) ? [s.connectionRevision] : []].join(" · "),
      meta: { connectionKey: s.connectionKey, connectionRevision: s.connectionRevision }
    }));
  }
  if (i === "pricing")
    return (await yc((s) => Em(t, s, r), r)).filter((s) => s.status === "published").map((s) => ({
      value: s.pricingRevision,
      label: s.pricingRevision,
      detail: s.currency + " · " + s.inputProviderMicrosPerMillion / 1e6 + " / " + s.outputProviderMicrosPerMillion / 1e6
    }));
  throw new Error("unknown_choice");
}
var ip = { exports: {} }, ba = {}, op = { exports: {} }, rp = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sb;
function wT() {
  return sb || (sb = 1, (function(t) {
    function i(q, oe) {
      var W = q.length;
      q.push(oe);
      e: for (; 0 < W; ) {
        var K = W - 1 >>> 1, Z = q[K];
        if (0 < s(Z, oe))
          q[K] = oe, q[W] = Z, W = K;
        else break e;
      }
    }
    function r(q) {
      return q.length === 0 ? null : q[0];
    }
    function l(q) {
      if (q.length === 0) return null;
      var oe = q[0], W = q.pop();
      if (W !== oe) {
        q[0] = W;
        e: for (var K = 0, Z = q.length, me = Z >>> 1; K < me; ) {
          var ue = 2 * (K + 1) - 1, _e = q[ue], j = ue + 1, F = q[j];
          if (0 > s(_e, W))
            j < Z && 0 > s(F, _e) ? (q[K] = F, q[j] = W, K = j) : (q[K] = _e, q[ue] = W, K = ue);
          else if (j < Z && 0 > s(F, W))
            q[K] = F, q[j] = W, K = j;
          else break e;
        }
      }
      return oe;
    }
    function s(q, oe) {
      var W = q.sortIndex - oe.sortIndex;
      return W !== 0 ? W : q.id - oe.id;
    }
    if (t.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var u = performance;
      t.unstable_now = function() {
        return u.now();
      };
    } else {
      var d = Date, p = d.now();
      t.unstable_now = function() {
        return d.now() - p;
      };
    }
    var g = [], b = [], C = 1, v = null, y = 3, _ = !1, R = !1, S = !1, w = !1, T = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, A = typeof setImmediate < "u" ? setImmediate : null;
    function O(q) {
      for (var oe = r(b); oe !== null; ) {
        if (oe.callback === null) l(b);
        else if (oe.startTime <= q)
          l(b), oe.sortIndex = oe.expirationTime, i(g, oe);
        else break;
        oe = r(b);
      }
    }
    function N(q) {
      if (S = !1, O(q), !R)
        if (r(g) !== null)
          R = !0, z || (z = !0, ae());
        else {
          var oe = r(b);
          oe !== null && he(N, oe.startTime - q);
        }
    }
    var z = !1, $ = -1, G = 5, ee = -1;
    function ne() {
      return w ? !0 : !(t.unstable_now() - ee < G);
    }
    function le() {
      if (w = !1, z) {
        var q = t.unstable_now();
        ee = q;
        var oe = !0;
        try {
          e: {
            R = !1, S && (S = !1, D($), $ = -1), _ = !0;
            var W = y;
            try {
              t: {
                for (O(q), v = r(g); v !== null && !(v.expirationTime > q && ne()); ) {
                  var K = v.callback;
                  if (typeof K == "function") {
                    v.callback = null, y = v.priorityLevel;
                    var Z = K(
                      v.expirationTime <= q
                    );
                    if (q = t.unstable_now(), typeof Z == "function") {
                      v.callback = Z, O(q), oe = !0;
                      break t;
                    }
                    v === r(g) && l(g), O(q);
                  } else l(g);
                  v = r(g);
                }
                if (v !== null) oe = !0;
                else {
                  var me = r(b);
                  me !== null && he(
                    N,
                    me.startTime - q
                  ), oe = !1;
                }
              }
              break e;
            } finally {
              v = null, y = W, _ = !1;
            }
            oe = void 0;
          }
        } finally {
          oe ? ae() : z = !1;
        }
      }
    }
    var ae;
    if (typeof A == "function")
      ae = function() {
        A(le);
      };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), ye = ge.port2;
      ge.port1.onmessage = le, ae = function() {
        ye.postMessage(null);
      };
    } else
      ae = function() {
        T(le, 0);
      };
    function he(q, oe) {
      $ = T(function() {
        q(t.unstable_now());
      }, oe);
    }
    t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(q) {
      q.callback = null;
    }, t.unstable_forceFrameRate = function(q) {
      0 > q || 125 < q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < q ? Math.floor(1e3 / q) : 5;
    }, t.unstable_getCurrentPriorityLevel = function() {
      return y;
    }, t.unstable_next = function(q) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var oe = 3;
          break;
        default:
          oe = y;
      }
      var W = y;
      y = oe;
      try {
        return q();
      } finally {
        y = W;
      }
    }, t.unstable_requestPaint = function() {
      w = !0;
    }, t.unstable_runWithPriority = function(q, oe) {
      switch (q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          q = 3;
      }
      var W = y;
      y = q;
      try {
        return oe();
      } finally {
        y = W;
      }
    }, t.unstable_scheduleCallback = function(q, oe, W) {
      var K = t.unstable_now();
      switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? K + W : K) : W = K, q) {
        case 1:
          var Z = -1;
          break;
        case 2:
          Z = 250;
          break;
        case 5:
          Z = 1073741823;
          break;
        case 4:
          Z = 1e4;
          break;
        default:
          Z = 5e3;
      }
      return Z = W + Z, q = {
        id: C++,
        callback: oe,
        priorityLevel: q,
        startTime: W,
        expirationTime: Z,
        sortIndex: -1
      }, W > K ? (q.sortIndex = W, i(b, q), r(g) === null && q === r(b) && (S ? (D($), $ = -1) : S = !0, he(N, W - K))) : (q.sortIndex = Z, i(g, q), R || _ || (R = !0, z || (z = !0, ae()))), q;
    }, t.unstable_shouldYield = ne, t.unstable_wrapCallback = function(q) {
      var oe = y;
      return function() {
        var W = y;
        y = oe;
        try {
          return q.apply(this, arguments);
        } finally {
          y = W;
        }
      };
    };
  })(rp)), rp;
}
var cb;
function RT() {
  return cb || (cb = 1, op.exports = wT()), op.exports;
}
var lp = { exports: {} }, Oe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ub;
function ET() {
  if (ub) return Oe;
  ub = 1;
  var t = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), l = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), u = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), b = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), y = Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function R(j) {
    return j === null || typeof j != "object" ? null : (j = _ && j[_] || j["@@iterator"], typeof j == "function" ? j : null);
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
  }, w = Object.assign, T = {};
  function D(j, F, Y) {
    this.props = j, this.context = F, this.refs = T, this.updater = Y || S;
  }
  D.prototype.isReactComponent = {}, D.prototype.setState = function(j, F) {
    if (typeof j != "object" && typeof j != "function" && j != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, j, F, "setState");
  }, D.prototype.forceUpdate = function(j) {
    this.updater.enqueueForceUpdate(this, j, "forceUpdate");
  };
  function A() {
  }
  A.prototype = D.prototype;
  function O(j, F, Y) {
    this.props = j, this.context = F, this.refs = T, this.updater = Y || S;
  }
  var N = O.prototype = new A();
  N.constructor = O, w(N, D.prototype), N.isPureReactComponent = !0;
  var z = Array.isArray;
  function $() {
  }
  var G = { H: null, A: null, T: null, S: null }, ee = Object.prototype.hasOwnProperty;
  function ne(j, F, Y) {
    var re = Y.ref;
    return {
      $$typeof: t,
      type: j,
      key: F,
      ref: re !== void 0 ? re : null,
      props: Y
    };
  }
  function le(j, F) {
    return ne(j.type, F, j.props);
  }
  function ae(j) {
    return typeof j == "object" && j !== null && j.$$typeof === t;
  }
  function ge(j) {
    var F = { "=": "=0", ":": "=2" };
    return "$" + j.replace(/[=:]/g, function(Y) {
      return F[Y];
    });
  }
  var ye = /\/+/g;
  function he(j, F) {
    return typeof j == "object" && j !== null && j.key != null ? ge("" + j.key) : F.toString(36);
  }
  function q(j) {
    switch (j.status) {
      case "fulfilled":
        return j.value;
      case "rejected":
        throw j.reason;
      default:
        switch (typeof j.status == "string" ? j.then($, $) : (j.status = "pending", j.then(
          function(F) {
            j.status === "pending" && (j.status = "fulfilled", j.value = F);
          },
          function(F) {
            j.status === "pending" && (j.status = "rejected", j.reason = F);
          }
        )), j.status) {
          case "fulfilled":
            return j.value;
          case "rejected":
            throw j.reason;
        }
    }
    throw j;
  }
  function oe(j, F, Y, re, Se) {
    var be = typeof j;
    (be === "undefined" || be === "boolean") && (j = null);
    var ce = !1;
    if (j === null) ce = !0;
    else
      switch (be) {
        case "bigint":
        case "string":
        case "number":
          ce = !0;
          break;
        case "object":
          switch (j.$$typeof) {
            case t:
            case i:
              ce = !0;
              break;
            case C:
              return ce = j._init, oe(
                ce(j._payload),
                F,
                Y,
                re,
                Se
              );
          }
      }
    if (ce)
      return Se = Se(j), ce = re === "" ? "." + he(j, 0) : re, z(Se) ? (Y = "", ce != null && (Y = ce.replace(ye, "$&/") + "/"), oe(Se, F, Y, "", function(H) {
        return H;
      })) : Se != null && (ae(Se) && (Se = le(
        Se,
        Y + (Se.key == null || j && j.key === Se.key ? "" : ("" + Se.key).replace(
          ye,
          "$&/"
        ) + "/") + ce
      )), F.push(Se)), 1;
    ce = 0;
    var se = re === "" ? "." : re + ":";
    if (z(j))
      for (var de = 0; de < j.length; de++)
        re = j[de], be = se + he(re, de), ce += oe(
          re,
          F,
          Y,
          be,
          Se
        );
    else if (de = R(j), typeof de == "function")
      for (j = de.call(j), de = 0; !(re = j.next()).done; )
        re = re.value, be = se + he(re, de++), ce += oe(
          re,
          F,
          Y,
          be,
          Se
        );
    else if (be === "object") {
      if (typeof j.then == "function")
        return oe(
          q(j),
          F,
          Y,
          re,
          Se
        );
      throw F = String(j), Error(
        "Objects are not valid as a React child (found: " + (F === "[object Object]" ? "object with keys {" + Object.keys(j).join(", ") + "}" : F) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ce;
  }
  function W(j, F, Y) {
    if (j == null) return j;
    var re = [], Se = 0;
    return oe(j, re, "", "", function(be) {
      return F.call(Y, be, Se++);
    }), re;
  }
  function K(j) {
    if (j._status === -1) {
      var F = j._result, Y = F();
      Y.then(
        function(re) {
          (j._status === 0 || j._status === -1) && (j._status = 1, j._result = re, Y.status === void 0 && (Y.status = "fulfilled", Y.value = re));
        },
        function(re) {
          (j._status === 0 || j._status === -1) && (j._status = 2, j._result = re, Y.status === void 0 && (Y.status = "rejected", Y.reason = re));
        }
      ), j._status === -1 && (j._status = 0, j._result = Y);
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var Z = typeof reportError == "function" ? reportError : function(j) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var F = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof j == "object" && j !== null && typeof j.message == "string" ? String(j.message) : String(j),
        error: j
      });
      if (!window.dispatchEvent(F)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", j);
      return;
    }
    console.error(j);
  };
  function me(j) {
    var F = G.T, Y = {};
    Y.types = F !== null ? F.types : null, G.T = Y;
    try {
      var re = j(), Se = G.S;
      Se !== null && Se(Y, re), typeof re == "object" && re !== null && typeof re.then == "function" && re.then($, Z);
    } catch (be) {
      Z(be);
    } finally {
      F !== null && Y.types !== null && (F.types = Y.types), G.T = F;
    }
  }
  function ue(j) {
    var F = G.T;
    if (F !== null) {
      var Y = F.types;
      Y === null ? F.types = [j] : Y.indexOf(j) === -1 && Y.push(j);
    } else me(ue.bind(null, j));
  }
  var _e = {
    map: W,
    forEach: function(j, F, Y) {
      W(
        j,
        function() {
          F.apply(this, arguments);
        },
        Y
      );
    },
    count: function(j) {
      var F = 0;
      return W(j, function() {
        F++;
      }), F;
    },
    toArray: function(j) {
      return W(j, function(F) {
        return F;
      }) || [];
    },
    only: function(j) {
      if (!ae(j))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return j;
    }
  };
  return Oe.Activity = v, Oe.Children = _e, Oe.Component = D, Oe.Fragment = r, Oe.Profiler = s, Oe.PureComponent = O, Oe.StrictMode = l, Oe.Suspense = g, Oe.ViewTransition = y, Oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, Oe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(j) {
      return G.H.useMemoCache(j);
    }
  }, Oe.addTransitionType = ue, Oe.cache = function(j) {
    return function() {
      return j.apply(null, arguments);
    };
  }, Oe.cacheSignal = function() {
    return null;
  }, Oe.cloneElement = function(j, F, Y) {
    if (j == null)
      throw Error(
        "The argument must be a React element, but you passed " + j + "."
      );
    var re = w({}, j.props), Se = j.key;
    if (F != null)
      for (be in F.key !== void 0 && (Se = "" + F.key), F)
        !ee.call(F, be) || be === "key" || be === "__self" || be === "__source" || be === "ref" && F.ref === void 0 || (re[be] = F[be]);
    var be = arguments.length - 2;
    if (be === 1) re.children = Y;
    else if (1 < be) {
      for (var ce = Array(be), se = 0; se < be; se++)
        ce[se] = arguments[se + 2];
      re.children = ce;
    }
    return ne(j.type, Se, re);
  }, Oe.createContext = function(j) {
    return j = {
      $$typeof: d,
      _currentValue: j,
      _currentValue2: j,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, j.Provider = j, j.Consumer = {
      $$typeof: u,
      _context: j
    }, j;
  }, Oe.createElement = function(j, F, Y) {
    var re, Se = {}, be = null;
    if (F != null)
      for (re in F.key !== void 0 && (be = "" + F.key), F)
        ee.call(F, re) && re !== "key" && re !== "__self" && re !== "__source" && (Se[re] = F[re]);
    var ce = arguments.length - 2;
    if (ce === 1) Se.children = Y;
    else if (1 < ce) {
      for (var se = Array(ce), de = 0; de < ce; de++)
        se[de] = arguments[de + 2];
      Se.children = se;
    }
    if (j && j.defaultProps)
      for (re in ce = j.defaultProps, ce)
        Se[re] === void 0 && (Se[re] = ce[re]);
    return ne(j, be, Se);
  }, Oe.createRef = function() {
    return { current: null };
  }, Oe.forwardRef = function(j) {
    return { $$typeof: p, render: j };
  }, Oe.isValidElement = ae, Oe.lazy = function(j) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: j },
      _init: K
    };
  }, Oe.memo = function(j, F) {
    return {
      $$typeof: b,
      type: j,
      compare: F === void 0 ? null : F
    };
  }, Oe.startTransition = me, Oe.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, Oe.use = function(j) {
    return G.H.use(j);
  }, Oe.useActionState = function(j, F, Y) {
    return G.H.useActionState(j, F, Y);
  }, Oe.useCallback = function(j, F) {
    return G.H.useCallback(j, F);
  }, Oe.useContext = function(j) {
    return G.H.useContext(j);
  }, Oe.useDebugValue = function() {
  }, Oe.useDeferredValue = function(j, F) {
    return G.H.useDeferredValue(j, F);
  }, Oe.useEffect = function(j, F) {
    return G.H.useEffect(j, F);
  }, Oe.useEffectEvent = function(j) {
    return G.H.useEffectEvent(j);
  }, Oe.useId = function() {
    return G.H.useId();
  }, Oe.useImperativeHandle = function(j, F, Y) {
    return G.H.useImperativeHandle(j, F, Y);
  }, Oe.useInsertionEffect = function(j, F) {
    return G.H.useInsertionEffect(j, F);
  }, Oe.useLayoutEffect = function(j, F) {
    return G.H.useLayoutEffect(j, F);
  }, Oe.useMemo = function(j, F) {
    return G.H.useMemo(j, F);
  }, Oe.useOptimistic = function(j, F) {
    return G.H.useOptimistic(j, F);
  }, Oe.useReducer = function(j, F, Y) {
    return G.H.useReducer(j, F, Y);
  }, Oe.useRef = function(j) {
    return G.H.useRef(j);
  }, Oe.useState = function(j) {
    return G.H.useState(j);
  }, Oe.useSyncExternalStore = function(j, F, Y) {
    return G.H.useSyncExternalStore(
      j,
      F,
      Y
    );
  }, Oe.useTransition = function() {
    return G.H.useTransition();
  }, Oe.version = "19.3.1", Oe;
}
var fb;
function Dm() {
  return fb || (fb = 1, lp.exports = ET()), lp.exports;
}
var ap = { exports: {} }, Pt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var db;
function TT() {
  if (db) return Pt;
  db = 1;
  var t = Dm();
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
  }, s = Symbol.for("react.portal"), u = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function p(C, v, y) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: _ == null ? null : _ === d ? d : "" + _,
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
      var y = v.as, _ = b(y, v.crossOrigin), R = typeof v.integrity == "string" ? v.integrity : void 0, S = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      y === "style" ? l.d.S(
        C,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: _,
          integrity: R,
          fetchPriority: S
        }
      ) : y === "script" && l.d.X(C, {
        crossOrigin: _,
        integrity: R,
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
var pb;
function A0() {
  if (pb) return ap.exports;
  pb = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (i) {
        console.error(i);
      }
  }
  return t(), ap.exports = TT(), ap.exports;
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
var mb;
function MT() {
  if (mb) return ba;
  mb = 1;
  var t = RT(), i = Dm(), r = A0();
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
  function d(e) {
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
      var f = c.alternate;
      if (f === null) {
        if (a = c.return, a !== null) {
          o = a;
          continue;
        }
        break;
      }
      if (c.child === f.child) {
        for (f = c.child; f; ) {
          if (f === o) return g(c), e;
          if (f === a) return g(c), n;
          f = f.sibling;
        }
        throw Error(l(188));
      }
      if (o.return !== a.return) o = c, a = f;
      else {
        for (var x = !1, E = c.child; E; ) {
          if (E === o) {
            x = !0, o = c, a = f;
            break;
          }
          if (E === a) {
            x = !0, a = c, o = f;
            break;
          }
          E = E.sibling;
        }
        if (!x) {
          for (E = f.child; E; ) {
            if (E === o) {
              x = !0, o = f, a = c;
              break;
            }
            if (E === a) {
              x = !0, a = f, o = c;
              break;
            }
            E = E.sibling;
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
  function v(e, n, o, a, c, f) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && o(e, a, c, f) || (e.tag !== 22 || e.memoizedState === null) && (n || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        n,
        o,
        a,
        c,
        f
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
  function R(e) {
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
  function w(e) {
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
  var T = null, D = null;
  function A(e, n, o) {
    return e === o ? !0 : e === n ? (T = e, !0) : !1;
  }
  function O(e, n, o) {
    return e === o ? (D = e, !1) : e === n ? (D !== null && (T = e), !0) : !1;
  }
  function N(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function z(e, n, o) {
    for (var a = 0, c = e; c; c = o(c)) a++;
    c = 0;
    for (var f = n; f; f = o(f)) c++;
    for (; 0 < a - c; ) e = o(e), a--;
    for (; 0 < c - a; ) n = o(n), c--;
    for (; a--; ) {
      if (e === n || n !== null && e === n.alternate)
        return e;
      e = o(e), n = o(n);
    }
    return null;
  }
  var $ = Object.assign, G = Symbol.for("react.element"), ee = Symbol.for("react.transitional.element"), ne = Symbol.for("react.portal"), le = Symbol.for("react.fragment"), ae = Symbol.for("react.strict_mode"), ge = Symbol.for("react.profiler"), ye = Symbol.for("react.consumer"), he = Symbol.for("react.context"), q = Symbol.for("react.forward_ref"), oe = Symbol.for("react.suspense"), W = Symbol.for("react.suspense_list"), K = Symbol.for("react.memo"), Z = Symbol.for("react.lazy"), me = Symbol.for("react.activity"), ue = Symbol.for("react.legacy_hidden"), _e = Symbol.for("react.memo_cache_sentinel"), j = Symbol.for("react.view_transition"), F = Symbol.for("react.recoverable"), Y = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object" ? null : (e = Y && e[Y] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Se = Symbol.for("react.client.reference");
  function be(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Se ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case le:
        return "Fragment";
      case ge:
        return "Profiler";
      case ae:
        return "StrictMode";
      case oe:
        return "Suspense";
      case W:
        return "SuspenseList";
      case me:
        return "Activity";
      case j:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case ne:
          return "Portal";
        case he:
          return e.displayName || "Context";
        case ye:
          return (e._context.displayName || "Context") + ".Consumer";
        case q:
          var n = e.render;
          return e = e.displayName, e || (e = n.displayName || n.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case K:
          return n = e.displayName || null, n !== null ? n : be(e.type) || "Memo";
        case Z:
          n = e._payload, e = e._init;
          try {
            return be(e(n));
          } catch {
          }
      }
    return null;
  }
  var ce = Array.isArray, se = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, de = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, H = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, J = [], te = -1;
  function pe(e) {
    return { current: e };
  }
  function we(e) {
    0 > te || (e.current = J[te], J[te] = null, te--);
  }
  function Ee(e, n) {
    te++, J[te] = e.current, e.current = n;
  }
  var ft = pe(null), It = pe(null), Lt = pe(null), ze = pe(null);
  function ie(e, n) {
    switch (Ee(Lt, n), Ee(It, e), Ee(ft, null), n.nodeType) {
      case 9:
      case 11:
        e = (e = n.documentElement) && (e = e.namespaceURI) ? ux(e) : 0;
        break;
      default:
        if (e = n.tagName, n = n.namespaceURI)
          n = ux(n), e = fx(n, e);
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
    we(ft), Ee(ft, e);
  }
  function Ae() {
    we(ft), we(It), we(Lt);
  }
  function ot(e) {
    var n = e.memoizedState;
    n !== null && (ll._currentValue = n.memoizedState, Ee(ze, e)), n = ft.current;
    var o = fx(n, e.type);
    n !== o && (Ee(It, e), Ee(ft, o));
  }
  function hn(e) {
    It.current === e && (we(ft), we(It)), ze.current === e && (we(ze), ll._currentValue = H);
  }
  var ko, Ga;
  function Ji(e) {
    if (ko === void 0)
      try {
        throw Error();
      } catch (o) {
        var n = o.stack.trim().match(/\n( *(at )?)/);
        ko = n && n[1] || "", Ga = -1 < o.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < o.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ko + e + Ga;
  }
  var Cu = !1;
  function _u(e, n) {
    if (!e || Cu) return "";
    Cu = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (n) {
              var Q = function() {
                throw Error();
              };
              if (Object.defineProperty(Q.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Q, []);
                } catch (fe) {
                  var I = fe;
                }
                Reflect.construct(e, [], Q);
              } else {
                try {
                  Q.call();
                } catch (fe) {
                  I = fe;
                }
                Q = !1;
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
                  }), Q = !0, new e();
                } finally {
                  Q && (V !== void 0 ? Object.defineProperty(e.prototype, "props", V) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (fe) {
                I = fe;
              }
              (Q = e()) && typeof Q.catch == "function" && Q.catch(function() {
              });
            }
          } catch (fe) {
            if (fe && I && typeof fe.stack == "string")
              return [fe.stack, I.stack];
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
      var f = a.DetermineComponentFrameRoot(), x = f[0], E = f[1];
      if (x && E) {
        var M = x.split(`
`), k = E.split(`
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
      Cu = !1, Error.prepareStackTrace = o;
    }
    return (o = e ? e.displayName || e.name : "") ? Ji(o) : "";
  }
  function Jw(e, n) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Ji(e.type);
      case 16:
        return Ji("Lazy");
      case 13:
        return e.child !== n && n !== null ? Ji("Suspense Fallback") : Ji("Suspense");
      case 19:
        return Ji("SuspenseList");
      case 0:
      case 15:
        return _u(e.type, !1);
      case 11:
        return _u(e.type.render, !1);
      case 1:
        return _u(e.type, !0);
      case 31:
        return Ji("Activity");
      case 30:
        return Ji("ViewTransition");
      default:
        return "";
    }
  }
  function Ng(e) {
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
  var wu = Object.prototype.hasOwnProperty, Ru = t.unstable_scheduleCallback, Eu = t.unstable_cancelCallback, Ww = t.unstable_shouldYield, eR = t.unstable_requestPaint, tn = t.unstable_now, tR = t.unstable_getCurrentPriorityLevel, jg = t.unstable_ImmediatePriority, Pg = t.unstable_UserBlockingPriority, Fa = t.unstable_NormalPriority, nR = t.unstable_LowPriority, zg = t.unstable_IdlePriority, iR = t.log, oR = t.unstable_setDisableYieldValue, El = null, nn = null;
  function Wi(e) {
    if (typeof iR == "function" && oR(e), nn && typeof nn.setStrictMode == "function")
      try {
        nn.setStrictMode(El, e);
      } catch {
      }
  }
  var on = Math.clz32 ? Math.clz32 : aR, rR = Math.log, lR = Math.LN2;
  function aR(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (rR(e) / lR | 0) | 0;
  }
  var qa = 256, Ka = 262144, Ya = 4194304;
  function Ho(e) {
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
  function Xa(e, n, o) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var c = 0, f = e.suspendedLanes, x = e.pingedLanes;
    e = e.warmLanes;
    var E = a & 134217727;
    return E !== 0 ? (a = E & ~f, a !== 0 ? c = Ho(a) : (x &= E, x !== 0 ? c = Ho(x) : o || (o = E & ~e, o !== 0 && (c = Ho(o))))) : (E = a & ~f, E !== 0 ? c = Ho(E) : x !== 0 ? c = Ho(x) : o || (o = a & ~e, o !== 0 && (c = Ho(o)))), c === 0 ? 0 : n !== 0 && n !== c && (n & f) === 0 && (f = c & -c, o = n & -n, f >= o || f === 32 && (o & 4194048) !== 0) ? n : c;
  }
  function Tl(e, n) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & n) === 0;
  }
  function $g(e, n) {
    (n & 8) !== 0 && (n |= n & 32);
    var o = e.entangledLanes;
    if (o !== 0)
      for (e = e.entanglements, o &= n; 0 < o; ) {
        var a = 31 - on(o), c = 1 << a;
        n |= e[a], o &= ~c;
      }
    return n;
  }
  function sR(e, n) {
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
  function Ig() {
    var e = Ya;
    return Ya <<= 1, (Ya & 62914560) === 0 && (Ya = 4194304), e;
  }
  function Tu(e) {
    for (var n = [], o = 0; 31 > o; o++) n.push(e);
    return n;
  }
  function Ml(e, n) {
    e.pendingLanes |= n, n !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function cR(e, n, o, a, c, f) {
    var x = e.pendingLanes;
    e.pendingLanes = o, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= o, e.entangledLanes &= o, e.errorRecoveryDisabledLanes &= o, e.shellSuspendCounter = 0;
    var E = e.entanglements, M = e.expirationTimes, k = e.hiddenUpdates;
    for (o = x & ~o; 0 < o; ) {
      var B = 31 - on(o), Q = 1 << B;
      E[B] = 0, M[B] = -1;
      var I = k[B];
      if (I !== null)
        for (k[B] = null, B = 0; B < I.length; B++) {
          var V = I[B];
          V !== null && (V.lane &= -536870913);
        }
      o &= ~Q;
    }
    a !== 0 && Ug(e, a, 0), f !== 0 && c === 0 && e.tag !== 0 && (e.suspendedLanes |= f & ~(x & ~n));
  }
  function Ug(e, n, o) {
    e.pendingLanes |= n, e.suspendedLanes &= ~n;
    var a = 31 - on(n);
    e.entangledLanes |= n, e.entanglements[a] = e.entanglements[a] | 1073741824 | o & 261930;
  }
  function kg(e, n) {
    var o = e.entangledLanes |= n;
    for (e = e.entanglements; o; ) {
      var a = 31 - on(o), c = 1 << a;
      c & n | e[a] & n && (e[a] |= n), o &= ~c;
    }
  }
  function Hg(e, n) {
    var o = n & -n;
    return o = (o & 42) !== 0 ? 1 : Mu(o), (o & (e.suspendedLanes | n)) !== 0 ? 0 : o;
  }
  function Mu(e) {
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
  function Ou(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Lg() {
    var e = de.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Yx(e.type));
  }
  function Vg(e, n) {
    var o = de.p;
    try {
      return de.p = e, n();
    } finally {
      de.p = o;
    }
  }
  var Ci = Math.random().toString(36).slice(2), Tt = "__reactFiber$" + Ci, qt = "__reactProps$" + Ci, br = "__reactContainer$" + Ci, Bg = "__reactEvents$" + Ci, uR = "__reactListeners$" + Ci, fR = "__reactHandles$" + Ci, Gg = "__reactResources$" + Ci, Ol = "__reactMarker$" + Ci, Za = "__reactLoad$" + Ci;
  function Qa(e) {
    delete e[Tt], delete e[qt], delete e[uR], delete e[fR];
  }
  function Lo(e) {
    var n;
    if (n = e[Tt]) return n;
    for (var o = e.parentNode; o; ) {
      if (n = o[br] || o[Tt]) {
        if (o = n.alternate, n.child !== null || o !== null && o.child !== null)
          for (e = Mx(e); e !== null; ) {
            if (o = e[Tt]) return o;
            e = Mx(e);
          }
        return n;
      }
      e = o, o = e.parentNode;
    }
    return null;
  }
  function Sr(e) {
    if (e = e[Tt] || e[br]) {
      var n = e.tag;
      if (n === 5 || n === 6 || n === 13 || n === 31 || n === 26 || n === 27 || n === 3)
        return e;
    }
    return null;
  }
  function Dl(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e.stateNode;
    throw Error(l(33));
  }
  function Cr(e) {
    var n = e[Gg];
    return n || (n = e[Gg] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), n;
  }
  function St(e) {
    e[Ol] = !0;
  }
  function Fg(e) {
    e[Za] = void 0;
  }
  var qg = /* @__PURE__ */ new Set(), Kg = {};
  function Vo(e, n) {
    _r(e, n), _r(e + "Capture", n);
  }
  function _r(e, n) {
    for (Kg[e] = n, e = 0; e < n.length; e++)
      qg.add(n[e]);
  }
  var dR = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Yg = {}, Xg = {};
  function pR(e) {
    return wu.call(Xg, e) ? !0 : wu.call(Yg, e) ? !1 : dR.test(e) ? Xg[e] = !0 : (Yg[e] = !0, !1);
  }
  var Ve = !1;
  function Zg() {
    var e = Ve;
    return Ve = !1, e;
  }
  function Ja(e, n, o) {
    if (pR(n))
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
  function Wa(e, n, o) {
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
  function Qg(e) {
    var n = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (n === "checkbox" || n === "radio");
  }
  function mR(e, n, o) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      n
    );
    if (!e.hasOwnProperty(n) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var c = a.get, f = a.set;
      return Object.defineProperty(e, n, {
        configurable: !0,
        get: function() {
          return c.call(this);
        },
        set: function(x) {
          o = "" + x, f.call(this, x);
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
  function Du(e) {
    if (!e._valueTracker) {
      var n = Qg(e) ? "checked" : "value";
      e._valueTracker = mR(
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
    return e && (a = Qg(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== o ? (n.setValue(e), !0) : !1;
  }
  var gR = /[\n"\\]/g;
  function vn(e) {
    return e.replace(
      gR,
      function(n) {
        return "\\" + n.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Au(e, n, o, a, c, f, x, E) {
    e.name = "", x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.type = x : e.removeAttribute("type"), n != null ? x === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + rn(n)) : e.value !== "" + rn(n) && (e.value = "" + rn(n)) : x !== "submit" && x !== "reset" || e.removeAttribute("value"), n != null ? x === "number" && e.value == n ? Nu(e, rn(e.value)) : Nu(e, rn(n)) : o != null ? Nu(e, rn(o)) : a != null && e.removeAttribute("value"), c == null && f != null && (e.defaultChecked = !!f), c != null && (e.checked = c && typeof c != "function" && typeof c != "symbol"), E != null && typeof E != "function" && typeof E != "symbol" && typeof E != "boolean" ? e.name = "" + rn(E) : e.removeAttribute("name");
  }
  function Wg(e, n, o, a, c, f, x, E) {
    if (f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.type = f), n != null || o != null) {
      if (!(f !== "submit" && f !== "reset" || n != null)) {
        Du(e);
        return;
      }
      o = o != null ? "" + rn(o) : "", n = n != null ? "" + rn(n) : o, E || n === e.value || (e.value = n), e.defaultValue = n;
    }
    a = a ?? c, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = E ? e.checked : !!a, e.defaultChecked = !!a, x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" && (e.name = x), Du(e);
  }
  function Nu(e, n) {
    e.defaultValue !== "" + n && (e.defaultValue = "" + n);
  }
  function wr(e, n, o, a) {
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
  function eh(e, n, o) {
    if (n != null && (n = "" + rn(n), n !== e.value && (e.value = n), o == null)) {
      e.defaultValue !== n && (e.defaultValue = n);
      return;
    }
    e.defaultValue = o != null ? "" + rn(o) : "";
  }
  function th(e, n, o, a) {
    if (n == null) {
      if (a != null) {
        if (o != null) throw Error(l(92));
        if (ce(a)) {
          if (1 < a.length) throw Error(l(93));
          a = a[0];
        }
        o = a;
      }
      o == null && (o = ""), n = o;
    }
    o = rn(n), e.defaultValue = o, a = e.textContent, a === o && a !== "" && a !== null && (e.value = a), Du(e);
  }
  function Rr(e, n) {
    if (n) {
      var o = e.firstChild;
      if (o && o === e.lastChild && o.nodeType === 3) {
        o.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var hR = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function nh(e, n, o) {
    var a = n.indexOf("--") === 0;
    o == null || typeof o == "boolean" || o === "" ? a ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "" : a ? e.setProperty(n, o) : typeof o != "number" || o === 0 || hR.has(n) ? n === "float" ? e.cssFloat = o : e[n] = ("" + o).trim() : e[n] = o + "px";
  }
  function ih(e, n, o) {
    if (n != null && typeof n != "object")
      throw Error(l(62));
    if (e = e.style, o != null) {
      for (var a in o)
        !o.hasOwnProperty(a) || n != null && n.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ve = !0);
      for (var c in n)
        a = n[c], n.hasOwnProperty(c) && o[c] !== a && (nh(e, c, a), Ve = !0);
    } else
      for (var f in n)
        n.hasOwnProperty(f) && nh(e, f, n[f]);
  }
  function ju(e) {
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
  var vR = /* @__PURE__ */ new Map([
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
  ]), yR = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function es(e) {
    return yR.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function qn() {
  }
  var Pu = null;
  function zu(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Er = null, Tr = null;
  function oh(e) {
    var n = Sr(e);
    if (n && (e = n.stateNode)) {
      var o = e[qt] || null;
      e: switch (e = n.stateNode, n.type) {
        case "input":
          if (Au(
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
                Au(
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
          eh(e, o.value, o.defaultValue);
          break e;
        case "select":
          n = o.value, n != null && wr(e, !!o.multiple, n, !1);
      }
    }
  }
  var $u = !1;
  function rh(e, n, o) {
    if ($u) return e(n, o);
    $u = !0;
    try {
      var a = e(n);
      return a;
    } finally {
      if ($u = !1, (Er !== null || Tr !== null) && (ec(), Er && (n = Er, e = Tr, Tr = Er = null, oh(n), e)))
        for (n = 0; n < e.length; n++) oh(e[n]);
    }
  }
  function Al(e, n) {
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
  var wi = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Iu = !1;
  if (wi)
    try {
      var Nl = {};
      Object.defineProperty(Nl, "passive", {
        get: function() {
          Iu = !0;
        }
      }), window.addEventListener("test", Nl, Nl), window.removeEventListener("test", Nl, Nl);
    } catch {
      Iu = !1;
    }
  var eo = null, Uu = null, ts = null;
  function lh() {
    if (ts) return ts;
    var e, n = Uu, o = n.length, a, c = "value" in eo ? eo.value : eo.textContent, f = c.length;
    for (e = 0; e < o && n[e] === c[e]; e++) ;
    var x = o - e;
    for (a = 1; a <= x && n[o - a] === c[f - a]; a++) ;
    return ts = c.slice(e, 1 < a ? 1 - a : void 0);
  }
  function ns(e) {
    var n = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && n === 13 && (e = 13)) : e = n, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function is() {
    return !0;
  }
  function ah() {
    return !1;
  }
  function Vt(e) {
    function n(o, a, c, f, x) {
      this._reactName = o, this._targetInst = c, this.type = a, this.nativeEvent = f, this.target = x, this.currentTarget = null;
      for (var E in e)
        e.hasOwnProperty(E) && (o = e[E], this[E] = o ? o(f) : f[E]);
      return this.isDefaultPrevented = (f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1) ? is : ah, this.isPropagationStopped = ah, this;
    }
    return $(n.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var o = this.nativeEvent;
        o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = is);
      },
      stopPropagation: function() {
        var o = this.nativeEvent;
        o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = is);
      },
      persist: function() {
      },
      isPersistent: is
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
  }, os = Vt(to), jl = $({}, to, { view: 0, detail: 0 }), xR = Vt(jl), ku, Hu, Pl, rs = $({}, jl, {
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
    getModifierState: Vu,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Pl && (Pl && e.type === "mousemove" ? (ku = e.screenX - Pl.screenX, Hu = e.screenY - Pl.screenY) : Hu = ku = 0, Pl = e), ku);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Hu;
    }
  }), sh = Vt(rs), bR = $({}, rs, { dataTransfer: 0 }), SR = Vt(bR), CR = $({}, jl, { relatedTarget: 0 }), Lu = Vt(CR), _R = $({}, to, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), wR = Vt(_R), RR = $({}, to, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), ER = Vt(RR), TR = $({}, to, { data: 0 }), ch = Vt(TR), MR = {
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
  }, OR = {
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
  }, DR = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function AR(e) {
    var n = this.nativeEvent;
    return n.getModifierState ? n.getModifierState(e) : (e = DR[e]) ? !!n[e] : !1;
  }
  function Vu() {
    return AR;
  }
  var NR = $({}, jl, {
    key: function(e) {
      if (e.key) {
        var n = MR[e.key] || e.key;
        if (n !== "Unidentified") return n;
      }
      return e.type === "keypress" ? (e = ns(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? OR[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Vu,
    charCode: function(e) {
      return e.type === "keypress" ? ns(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? ns(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), jR = Vt(NR), PR = $({}, rs, {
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
  }), uh = Vt(PR), zR = $({}, to, { submitter: 0 }), $R = Vt(zR), IR = $({}, jl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Vu
  }), UR = Vt(IR), kR = $({}, to, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), HR = Vt(kR), LR = $({}, rs, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), VR = Vt(LR), BR = $({}, to, {
    newState: 0,
    oldState: 0,
    source: 0
  }), GR = Vt(BR), FR = [9, 13, 27, 32], Bu = wi && "CompositionEvent" in window, zl = null;
  wi && "documentMode" in document && (zl = document.documentMode);
  var qR = wi && "TextEvent" in window && !zl, fh = wi && (!Bu || zl && 8 < zl && 11 >= zl), dh = " ", ph = !1;
  function mh(e, n) {
    switch (e) {
      case "keyup":
        return FR.indexOf(n.keyCode) !== -1;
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
  function gh(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Mr = !1;
  function KR(e, n) {
    switch (e) {
      case "compositionend":
        return gh(n);
      case "keypress":
        return n.which !== 32 ? null : (ph = !0, dh);
      case "textInput":
        return e = n.data, e === dh && ph ? null : e;
      default:
        return null;
    }
  }
  function YR(e, n) {
    if (Mr)
      return e === "compositionend" || !Bu && mh(e, n) ? (e = lh(), ts = Uu = eo = null, Mr = !1, e) : null;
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
  var XR = {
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
  function hh(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!XR[e.type] : n === "textarea";
  }
  function vh(e, n, o, a) {
    Er ? Tr ? Tr.push(a) : Tr = [a] : Er = a, n = lc(n, "onChange"), 0 < n.length && (o = new os(
      "onChange",
      "change",
      null,
      o,
      a
    ), e.push({ event: o, listeners: n }));
  }
  var $l = null, Il = null;
  function ZR(e) {
    ox(e, 0);
  }
  function ls(e) {
    var n = Dl(e);
    if (Jg(n)) return e;
  }
  function yh(e, n) {
    if (e === "change") return n;
  }
  var xh = !1;
  if (wi) {
    var Gu;
    if (wi) {
      var Fu = "oninput" in document;
      if (!Fu) {
        var bh = document.createElement("div");
        bh.setAttribute("oninput", "return;"), Fu = typeof bh.oninput == "function";
      }
      Gu = Fu;
    } else Gu = !1;
    xh = Gu && (!document.documentMode || 9 < document.documentMode);
  }
  function Sh() {
    $l && ($l.detachEvent("onpropertychange", Ch), Il = $l = null);
  }
  function Ch(e) {
    if (e.propertyName === "value" && ls(Il)) {
      var n = [];
      vh(
        n,
        Il,
        e,
        zu(e)
      ), rh(ZR, n);
    }
  }
  function QR(e, n, o) {
    e === "focusin" ? (Sh(), $l = n, Il = o, $l.attachEvent("onpropertychange", Ch)) : e === "focusout" && Sh();
  }
  function JR(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ls(Il);
  }
  function WR(e, n) {
    if (e === "click") return ls(n);
  }
  function e1(e, n) {
    if (e === "input" || e === "change")
      return ls(n);
  }
  function t1(e, n) {
    return e === n && (e !== 0 || 1 / e === 1 / n) || e !== e && n !== n;
  }
  var ln = typeof Object.is == "function" ? Object.is : t1;
  function Ul(e, n) {
    if (ln(e, n)) return !0;
    if (typeof e != "object" || e === null || typeof n != "object" || n === null)
      return !1;
    var o = Object.keys(e), a = Object.keys(n);
    if (o.length !== a.length) return !1;
    for (a = 0; a < o.length; a++) {
      var c = o[a];
      if (!wu.call(n, c) || !ln(e[c], n[c]))
        return !1;
    }
    return !0;
  }
  function qu(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function _h(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function wh(e, n) {
    var o = _h(e);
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
      o = _h(o);
    }
  }
  function Rh(e, n) {
    return e && n ? e === n ? !0 : e && e.nodeType === 3 ? !1 : n && n.nodeType === 3 ? Rh(e, n.parentNode) : "contains" in e ? e.contains(n) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(n) & 16) : !1 : !1;
  }
  function Eh(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var n = qu(e.document); n instanceof e.HTMLIFrameElement; ) {
      try {
        var o = typeof n.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) e = n.contentWindow;
      else break;
      n = qu(e.document);
    }
    return n;
  }
  function Ku(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n && (n === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || n === "textarea" || e.contentEditable === "true");
  }
  var n1 = wi && "documentMode" in document && 11 >= document.documentMode, Or = null, Yu = null, kl = null, Xu = !1;
  function Th(e, n, o) {
    var a = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    Xu || Or == null || Or !== qu(a) || (a = Or, "selectionStart" in a && Ku(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), kl && Ul(kl, a) || (kl = a, a = lc(Yu, "onSelect"), 0 < a.length && (n = new os(
      "onSelect",
      "select",
      null,
      n,
      o
    ), e.push({ event: n, listeners: a }), n.target = Or)));
  }
  function Bo(e, n) {
    var o = {};
    return o[e.toLowerCase()] = n.toLowerCase(), o["Webkit" + e] = "webkit" + n, o["Moz" + e] = "moz" + n, o;
  }
  var Dr = {
    animationend: Bo("Animation", "AnimationEnd"),
    animationiteration: Bo("Animation", "AnimationIteration"),
    animationstart: Bo("Animation", "AnimationStart"),
    transitionrun: Bo("Transition", "TransitionRun"),
    transitionstart: Bo("Transition", "TransitionStart"),
    transitioncancel: Bo("Transition", "TransitionCancel"),
    transitionend: Bo("Transition", "TransitionEnd")
  }, Zu = {}, Mh = {};
  wi && (Mh = document.createElement("div").style, "AnimationEvent" in window || (delete Dr.animationend.animation, delete Dr.animationiteration.animation, delete Dr.animationstart.animation), "TransitionEvent" in window || delete Dr.transitionend.transition);
  function Go(e) {
    if (Zu[e]) return Zu[e];
    if (!Dr[e]) return e;
    var n = Dr[e], o;
    for (o in n)
      if (n.hasOwnProperty(o) && o in Mh)
        return Zu[e] = n[o];
    return e;
  }
  var Oh = Go("animationend"), Dh = Go("animationiteration"), Ah = Go("animationstart"), i1 = Go("transitionrun"), o1 = Go("transitionstart"), r1 = Go("transitioncancel"), Nh = Go("transitionend"), jh = /* @__PURE__ */ new Map(), Qu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Qu.push("scrollEnd");
  function $n(e, n) {
    jh.set(e, n), Vo(n, [e]);
  }
  var l1 = 0;
  function Ri(e, n) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (n.autoName !== null) return n.autoName;
    e = Hn.identifierPrefix;
    var o = l1++;
    return e = "_" + e + "t_" + o.toString(32) + "_", n.autoName = e;
  }
  function Ph(e) {
    if (e == null || typeof e == "string")
      return e;
    var n = null, o = Zr;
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
    return e = Ph(e), n = Ph(n), n == null ? e === "auto" ? null : e : n === "auto" ? null : n;
  }
  var as = typeof reportError == "function" ? reportError : function(e) {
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
  }, yn = [], Ar = 0, Ju = 0;
  function ss() {
    for (var e = Ar, n = Ju = Ar = 0; n < e; ) {
      var o = yn[n];
      yn[n++] = null;
      var a = yn[n];
      yn[n++] = null;
      var c = yn[n];
      yn[n++] = null;
      var f = yn[n];
      if (yn[n++] = null, a !== null && c !== null) {
        var x = a.pending;
        x === null ? c.next = c : (c.next = x.next, x.next = c), a.pending = c;
      }
      f !== 0 && zh(o, c, f);
    }
  }
  function cs(e, n, o, a) {
    yn[Ar++] = e, yn[Ar++] = n, yn[Ar++] = o, yn[Ar++] = a, Ju |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Wu(e, n, o, a) {
    return cs(e, n, o, a), us(e);
  }
  function Fo(e, n) {
    return cs(e, null, null, n), us(e);
  }
  function zh(e, n, o) {
    e.lanes |= o;
    var a = e.alternate;
    a !== null && (a.lanes |= o);
    for (var c = !1, f = e.return; f !== null; )
      f.childLanes |= o, a = f.alternate, a !== null && (a.childLanes |= o), f.tag === 22 && (e = f.stateNode, e === null || e._visibility & 1 || (c = !0)), e = f, f = f.return;
    return e.tag === 3 ? (f = e.stateNode, c && n !== null && (c = 31 - on(o), e = f.hiddenUpdates, a = e[c], a === null ? e[c] = [n] : a.push(n), n.lane = o | 536870912), f) : null;
  }
  function us(e) {
    if (50 < aa)
      throw aa = 0, Ws = null, Error(l(185));
    for (var n = e.return; n !== null; )
      e = n, n = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Nr = {};
  function a1(e, n, o, a) {
    this.tag = e, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Kt(e, n, o, a) {
    return new a1(e, n, o, a);
  }
  function ef(e) {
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
  function $h(e, n) {
    e.flags &= 1206910978;
    var o = e.alternate;
    return o === null ? (e.childLanes = 0, e.lanes = n, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = o.childLanes, e.lanes = o.lanes, e.child = o.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = o.memoizedProps, e.memoizedState = o.memoizedState, e.updateQueue = o.updateQueue, e.type = o.type, n = o.dependencies, e.dependencies = n === null ? null : {
      lanes: n.lanes,
      firstContext: n.firstContext
    }), e;
  }
  function fs(e, n, o, a, c, f) {
    var x = 0;
    if (a = e, typeof a == "function") ef(a) && (x = 1);
    else if (typeof a == "string")
      x = zE(
        e,
        o,
        ft.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case me:
          return e = Kt(31, o, n, c), e.elementType = me, e.lanes = f, e;
        case le:
          return qo(o.children, c, f, n);
        case ae:
          x = 8, c |= 24;
          break;
        case ge:
          return e = Kt(12, o, n, c | 2), e.elementType = ge, e.lanes = f, e;
        case oe:
          return e = Kt(13, o, n, c), e.elementType = oe, e.lanes = f, e;
        case W:
          return e = Kt(19, o, n, c), e.elementType = W, e.lanes = f, e;
        case ue:
        case j:
          return e = c | 32, e = Kt(30, o, n, e), e.elementType = j, e.lanes = f, e.stateNode = {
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
              case q:
                x = 11;
                break e;
              case K:
                x = 14;
                break e;
              case Z:
                x = 16, a = null;
                break e;
            }
          x = 29, o = Error(
            l(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return n = Kt(x, o, n, c), n.elementType = e, n.type = a, n.lanes = f, n;
  }
  function qo(e, n, o, a) {
    return e = Kt(7, e, a, n), e.lanes = o, e;
  }
  function tf(e, n, o) {
    return e = Kt(6, e, null, n), e.lanes = o, e;
  }
  function Ih(e) {
    var n = Kt(18, null, null, 0);
    return n.stateNode = e, n;
  }
  function nf(e, n, o) {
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
  var Uh = /* @__PURE__ */ new WeakMap();
  function xn(e, n) {
    if (typeof e == "object" && e !== null) {
      var o = Uh.get(e);
      return o !== void 0 ? o : (n = {
        value: e,
        source: n,
        stack: Ng(n)
      }, Uh.set(e, n), n);
    }
    return {
      value: e,
      source: n,
      stack: Ng(n)
    };
  }
  var jr = [], Pr = 0, ds = null, Hl = 0, bn = [], Sn = 0, no = null, Kn = 1, Yn = "";
  function Mi(e, n) {
    jr[Pr++] = Hl, jr[Pr++] = ds, ds = e, Hl = n;
  }
  function kh(e, n, o) {
    bn[Sn++] = Kn, bn[Sn++] = Yn, bn[Sn++] = no, no = e;
    var a = Kn;
    e = Yn;
    var c = 32 - on(a) - 1;
    a &= ~(1 << c), o += 1;
    var f = 32 - on(n) + c;
    if (30 < f) {
      var x = c - c % 5;
      f = (a & (1 << x) - 1).toString(32), a >>= x, c -= x, Kn = 1 << 32 - on(n) + c | o << c | a, Yn = f + e;
    } else
      Kn = 1 << f | o << c | a, Yn = e;
  }
  function ps(e) {
    e.return !== null && (Mi(e, 1), kh(e, 1, 0));
  }
  function of(e) {
    for (; e === ds; )
      ds = jr[--Pr], jr[Pr] = null, Hl = jr[--Pr], jr[Pr] = null;
    for (; e === no; )
      no = bn[--Sn], bn[Sn] = null, Yn = bn[--Sn], bn[Sn] = null, Kn = bn[--Sn], bn[Sn] = null;
  }
  function Hh(e, n) {
    bn[Sn++] = Kn, bn[Sn++] = Yn, bn[Sn++] = no, Kn = n.id, Yn = n.overflow, no = e;
  }
  var Ct = null, Qe = null, Pe = !1, io = null, Cn = !1, rf = Error(l(519));
  function oo(e) {
    var n = Error(
      l(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ll(xn(n, e)), rf;
  }
  function Lh(e) {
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
        for (o = 0; o < ca.length; o++)
          Ie(ca[o], n);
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
        Ie("invalid", n), Wg(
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
        Ie("invalid", n), th(n, a.value, a.defaultValue, a.children);
    }
    o = a.children, typeof o != "string" && typeof o != "number" && typeof o != "bigint" || n.textContent === "" + o || a.suppressHydrationWarning === !0 || sx(n.textContent, o) ? (a.popover != null && (Ie("beforetoggle", n), Ie("toggle", n)), a.onScroll != null && Ie("scroll", n), a.onScrollEnd != null && Ie("scrollend", n), a.onClick != null && (n.onclick = qn), n = !0) : n = !1, n || oo(e, !0);
  }
  function ms(e) {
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
  function zr(e) {
    if (e !== Ct) return !1;
    if (!Pe) return ms(e), Pe = !0, !1;
    var n = e.tag, o;
    if ((o = n !== 3 && n !== 27) && ((o = n === 5) && (o = e.type, o = !(o !== "form" && o !== "button") || zd(e.type, e.memoizedProps)), o = !o), o && Qe && oo(e), ms(e), n === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      Qe = Tx(e);
    } else if (n === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(317));
      Qe = Tx(e);
    } else
      n === 27 ? (n = Qe, So(e.type) ? (e = Gd, Gd = null, Qe = e) : Qe = n) : Qe = Ct ? wn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ko() {
    Qe = Ct = null, Pe = !1;
  }
  function lf() {
    var e = io;
    return e !== null && (Zt === null ? Zt = e : Zt.push.apply(
      Zt,
      e
    ), io = null), e;
  }
  function Ll(e) {
    io === null ? io = [e] : io.push(e);
  }
  var af = pe(null), Yo = null, Oi = null;
  function ro(e, n, o) {
    Ee(af, n._currentValue), n._currentValue = o;
  }
  function Di(e) {
    e._currentValue = af.current, we(af);
  }
  function gs(e, n, o) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & n) !== n ? (e.childLanes |= n, a !== null && (a.childLanes |= n)) : a !== null && (a.childLanes & n) !== n && (a.childLanes |= n), e === o) break;
      e = e.return;
    }
  }
  function sf(e, n, o, a) {
    var c = e.child;
    for (c !== null && (c.return = e); c !== null; ) {
      var f = c.dependencies;
      if (f !== null) {
        var x = c.child;
        f = f.firstContext;
        e: for (; f !== null; ) {
          var E = f;
          f = c;
          for (var M = 0; M < n.length; M++)
            if (E.context === n[M]) {
              f.lanes |= o, E = f.alternate, E !== null && (E.lanes |= o), gs(
                f.return,
                o,
                e
              ), a || (x = null);
              break e;
            }
          f = E.next;
        }
      } else if (c.tag === 18) {
        if (x = c.return, x === null) throw Error(l(341));
        x.lanes |= o, f = x.alternate, f !== null && (f.lanes |= o), gs(x, o, e), x = null;
      } else
        c.tag === 13 && c.memoizedState !== null && c.memoizedState.dehydrated === null ? (c.lanes |= o, x = c.alternate, x !== null && (x.lanes |= o), gs(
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
    for (var c = n, f = !1; c !== null; ) {
      if (!f) {
        if ((c.flags & 524288) !== 0) f = !0;
        else if ((c.flags & 262144) !== 0) break;
      }
      if (c.tag === 10) {
        var x = c.alternate;
        if (x === null) throw Error(l(387));
        if (x = x.memoizedProps, x !== null) {
          var E = c.type;
          ln(c.pendingProps.value, x.value) || (e !== null ? e.push(E) : e = [E]);
        }
      } else if (c === ze.current) {
        if (x = c.alternate, x === null) throw Error(l(387));
        x.memoizedState.memoizedState !== c.memoizedState.memoizedState && (e !== null ? e.push(ll) : e = [ll]);
      }
      c = c.return;
    }
    return e !== null && sf(
      n,
      e,
      o,
      a
    ), n.flags |= 262144, e !== null;
  }
  function hs(e) {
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
    return Vh(Yo, e);
  }
  function vs(e, n) {
    return Yo === null && Zo(e), Vh(e, n);
  }
  function Vh(e, n) {
    var o = n._currentValue;
    if (n = { context: n, memoizedValue: o, next: null }, Oi === null) {
      if (e === null) throw Error(l(308));
      Oi = n, e.dependencies = { lanes: 0, firstContext: n }, e.flags |= 524288;
    } else Oi = Oi.next = n;
    return o;
  }
  var s1 = typeof AbortController < "u" ? AbortController : function() {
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
  }, c1 = t.unstable_scheduleCallback, u1 = t.unstable_NormalPriority, dt = {
    $$typeof: he,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function cf() {
    return {
      controller: new s1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Vl(e) {
    e.refCount--, e.refCount === 0 && c1(u1, function() {
      e.controller.abort();
    });
  }
  function Bh(e, n) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var o = e.transitionTypes;
      for (o === null && (o = e.transitionTypes = []), e = 0; e < n.length; e++) {
        var a = n[e];
        o.indexOf(a) === -1 && o.push(a);
      }
    }
  }
  var Bl = null;
  function f1(e) {
    var n = e.transitionTypes;
    return e.transitionTypes = null, n;
  }
  var Gl = null, uf = 0, Qo = 0, $r = null;
  function d1(e, n) {
    if (Gl === null) {
      var o = Gl = [];
      uf = 0, Qo = Ed(), $r = {
        status: "pending",
        value: void 0,
        then: function(a) {
          o.push(a);
        }
      };
    }
    return uf++, n.then(Gh, Gh), n;
  }
  function Gh() {
    if (--uf === 0 && (Bl = null, Gl !== null)) {
      $r !== null && ($r.status = "fulfilled");
      var e = Gl;
      Gl = null, Qo = 0, $r = null;
      for (var n = 0; n < e.length; n++) (0, e[n])();
    }
  }
  function p1(e, n) {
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
  var Fh = se.S;
  se.S = function(e, n) {
    if (Iy = tn(), typeof n == "object" && n !== null && typeof n.then == "function" && d1(e, n), Bl !== null)
      for (var o = el; o !== null; )
        Bh(o, Bl), o = o.next;
    if (o = e.types, o !== null) {
      for (var a = el; a !== null; )
        Bh(a, o), a = a.next;
      if (Qo !== 0) {
        a = Bl, a === null && (a = Bl = []);
        for (var c = 0; c < o.length; c++) {
          var f = o[c];
          a.indexOf(f) === -1 && a.push(f);
        }
      }
    }
    Fh !== null && Fh(e, n);
  };
  var Jo = pe(null);
  function ff() {
    var e = Jo.current;
    return e !== null ? e : Ze.pooledCache;
  }
  function ys(e, n) {
    n === null ? Ee(Jo, Jo.current) : Ee(Jo, n.pool);
  }
  function qh() {
    var e = ff();
    return e === null ? null : { parent: dt._currentValue, pool: e };
  }
  var Ir = Error(l(460)), df = Error(l(474)), xs = Error(l(542)), bs = { then: function() {
  } };
  function Kh(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Yh(e, n, o) {
    switch (o = e[o], o === void 0 ? e.push(n) : o !== n && (n.then(qn, qn), n = o), n.status) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw e = n.reason, Zh(e), e === void 0 && !("reason" in n) ? Error(l(600)) : e;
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
            throw e = n.reason, Zh(e), e;
        }
        throw er = n, Ir;
    }
  }
  function Wo(e) {
    try {
      var n = e._init;
      return n(e._payload);
    } catch (o) {
      throw o !== null && typeof o == "object" && typeof o.then == "function" ? (er = o, Ir) : o;
    }
  }
  var er = null;
  function Xh() {
    if (er === null) throw Error(l(459));
    var e = er;
    return er = null, e;
  }
  function Zh(e) {
    if (e === Ir || e === xs)
      throw Error(l(483));
  }
  var Ur = null, Fl = 0;
  function Ss(e) {
    var n = Fl;
    return Fl += 1, Ur === null && (Ur = []), Yh(Ur, e, n);
  }
  function lo(e, n) {
    n = n.props.ref, e.ref = n !== void 0 ? n : null;
  }
  function Cs(e, n) {
    throw n.$$typeof === G ? Error(l(525)) : (e = Object.prototype.toString.call(n), Error(
      l(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : e
      )
    ));
  }
  function Qh(e) {
    function n(U, P) {
      if (e) {
        var L = U.deletions;
        L === null ? (U.deletions = [P], U.flags |= 16) : L.push(P);
      }
    }
    function o(U, P) {
      if (!e) return null;
      for (; P !== null; )
        n(U, P), P = P.sibling;
      return null;
    }
    function a(U) {
      for (var P = /* @__PURE__ */ new Map(); U !== null; )
        U.key === null ? P.set(U.index, U) : P.set(U.key, U), U = U.sibling;
      return P;
    }
    function c(U, P) {
      return U = Ti(U, P), U.index = 0, U.sibling = null, U;
    }
    function f(U, P, L) {
      return U.index = L, e ? (L = U.alternate, L !== null ? (L = L.index, L < P ? (U.flags |= 2, P) : L) : (U.flags |= 134217730, P)) : (U.flags |= 1048576, P);
    }
    function x(U) {
      return e && U.alternate === null && (U.flags |= 134217730), U;
    }
    function E(U, P, L, X) {
      return P === null || P.tag !== 6 ? (P = tf(L, U.mode, X), P.return = U, P) : (P = c(P, L), P.return = U, P);
    }
    function M(U, P, L, X) {
      var ve = L.type;
      return ve === le ? (U = B(
        U,
        P,
        L.props.children,
        X,
        L.key
      ), lo(U, L), U) : P !== null && (P.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === Z && Wo(ve) === P.type) ? (P = c(P, L.props), lo(P, L), P.return = U, P) : (P = fs(
        L.type,
        L.key,
        L.props,
        null,
        U.mode,
        X
      ), lo(P, L), P.return = U, P);
    }
    function k(U, P, L, X) {
      return P === null || P.tag !== 4 || P.stateNode.containerInfo !== L.containerInfo || P.stateNode.implementation !== L.implementation ? (P = nf(L, U.mode, X), P.return = U, P) : (P = c(P, L.children || []), P.return = U, P);
    }
    function B(U, P, L, X, ve) {
      return P === null || P.tag !== 7 ? (P = qo(
        L,
        U.mode,
        X,
        ve
      ), P.return = U, P) : (P = c(P, L), P.return = U, P);
    }
    function Q(U, P, L) {
      if (typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint")
        return P = tf(
          "" + P,
          U.mode,
          L
        ), P.return = U, P;
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case ee:
            return L = fs(
              P.type,
              P.key,
              P.props,
              null,
              U.mode,
              L
            ), lo(L, P), L.return = U, L;
          case ne:
            return P = nf(
              P,
              U.mode,
              L
            ), P.return = U, P;
          case Z:
            return P = Wo(P), Q(U, P, L);
        }
        if (ce(P) || re(P))
          return P = qo(
            P,
            U.mode,
            L,
            null
          ), P.return = U, P;
        if (typeof P.then == "function")
          return Q(U, Ss(P), L);
        if (P.$$typeof === he)
          return Q(
            U,
            vs(U, P),
            L
          );
        Cs(U, P);
      }
      return null;
    }
    function I(U, P, L, X) {
      var ve = P !== null ? P.key : null;
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return ve !== null ? null : E(U, P, "" + L, X);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case ee:
            return L.key === ve ? M(U, P, L, X) : null;
          case ne:
            return L.key === ve ? k(U, P, L, X) : null;
          case Z:
            return L = Wo(L), I(U, P, L, X);
        }
        if (ce(L) || re(L))
          return ve !== null ? null : B(U, P, L, X, null);
        if (typeof L.then == "function")
          return I(
            U,
            P,
            Ss(L),
            X
          );
        if (L.$$typeof === he)
          return I(
            U,
            P,
            vs(U, L),
            X
          );
        Cs(U, L);
      }
      return null;
    }
    function V(U, P, L, X, ve) {
      if (typeof X == "string" && X !== "" || typeof X == "number" || typeof X == "bigint")
        return U = U.get(L) || null, E(P, U, "" + X, ve);
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case ee:
            return U = U.get(
              X.key === null ? L : X.key
            ) || null, M(P, U, X, ve);
          case ne:
            return U = U.get(
              X.key === null ? L : X.key
            ) || null, k(P, U, X, ve);
          case Z:
            return X = Wo(X), V(
              U,
              P,
              L,
              X,
              ve
            );
        }
        if (ce(X) || re(X))
          return U = U.get(L) || null, B(P, U, X, ve, null);
        if (typeof X.then == "function")
          return V(
            U,
            P,
            L,
            Ss(X),
            ve
          );
        if (X.$$typeof === he)
          return V(
            U,
            P,
            L,
            vs(P, X),
            ve
          );
        Cs(P, X);
      }
      return null;
    }
    function fe(U, P, L, X) {
      for (var ve = null, He = null, Ce = P, Re = P = 0, gt = null; Ce !== null && Re < L.length; Re++) {
        Ce.index > Re ? (gt = Ce, Ce = null) : gt = Ce.sibling;
        var Le = I(
          U,
          Ce,
          L[Re],
          X
        );
        if (Le === null) {
          Ce === null && (Ce = gt);
          break;
        }
        e && Ce && Le.alternate === null && n(U, Ce), P = f(Le, P, Re), He === null ? ve = Le : He.sibling = Le, He = Le, Ce = gt;
      }
      if (Re === L.length)
        return o(U, Ce), Pe && Mi(U, Re), ve;
      if (Ce === null) {
        for (; Re < L.length; Re++)
          Ce = Q(U, L[Re], X), Ce !== null && (P = f(
            Ce,
            P,
            Re
          ), He === null ? ve = Ce : He.sibling = Ce, He = Ce);
        return Pe && Mi(U, Re), ve;
      }
      for (Ce = a(Ce); Re < L.length; Re++)
        gt = V(
          Ce,
          U,
          Re,
          L[Re],
          X
        ), gt !== null && (e && (Le = gt.alternate, Le !== null && Ce.delete(Le.key === null ? Re : Le.key)), P = f(
          gt,
          P,
          Re
        ), He === null ? ve = gt : He.sibling = gt, He = gt);
      return e && Ce.forEach(function(Eo) {
        return n(U, Eo);
      }), Pe && Mi(U, Re), ve;
    }
    function xe(U, P, L, X) {
      if (L == null) throw Error(l(151));
      for (var ve = null, He = null, Ce = P, Re = P = 0, gt = null, Le = L.next(); Ce !== null && !Le.done; Re++, Le = L.next()) {
        Ce.index > Re ? (gt = Ce, Ce = null) : gt = Ce.sibling;
        var Eo = I(U, Ce, Le.value, X);
        if (Eo === null) {
          Ce === null && (Ce = gt);
          break;
        }
        e && Ce && Eo.alternate === null && n(U, Ce), P = f(Eo, P, Re), He === null ? ve = Eo : He.sibling = Eo, He = Eo, Ce = gt;
      }
      if (Le.done)
        return o(U, Ce), Pe && Mi(U, Re), ve;
      if (Ce === null) {
        for (; !Le.done; Re++, Le = L.next())
          Le = Q(U, Le.value, X), Le !== null && (P = f(Le, P, Re), He === null ? ve = Le : He.sibling = Le, He = Le);
        return Pe && Mi(U, Re), ve;
      }
      for (Ce = a(Ce); !Le.done; Re++, Le = L.next())
        Le = V(Ce, U, Re, Le.value, X), Le !== null && (e && (gt = Le.alternate, gt !== null && Ce.delete(
          gt.key === null ? Re : gt.key
        )), P = f(Le, P, Re), He === null ? ve = Le : He.sibling = Le, He = Le);
      return e && Ce.forEach(function(KE) {
        return n(U, KE);
      }), Pe && Mi(U, Re), ve;
    }
    function je(U, P, L, X) {
      if (typeof L == "object" && L !== null && L.type === le && L.key === null && L.props.ref === void 0 && (L = L.props.children), typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case ee:
            e: {
              for (var ve = L.key; P !== null; ) {
                if (P.key === ve) {
                  if (ve = L.type, ve === le) {
                    if (P.tag === 7) {
                      o(
                        U,
                        P.sibling
                      ), X = c(
                        P,
                        L.props.children
                      ), lo(X, L), X.return = U, U = X;
                      break e;
                    }
                  } else if (P.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === Z && Wo(ve) === P.type) {
                    o(
                      U,
                      P.sibling
                    ), X = c(P, L.props), lo(X, L), X.return = U, U = X;
                    break e;
                  }
                  o(U, P);
                  break;
                } else n(U, P);
                P = P.sibling;
              }
              L.type === le ? (X = qo(
                L.props.children,
                U.mode,
                X,
                L.key
              ), lo(X, L), X.return = U, U = X) : (X = fs(
                L.type,
                L.key,
                L.props,
                null,
                U.mode,
                X
              ), lo(X, L), X.return = U, U = X);
            }
            return x(U);
          case ne:
            e: {
              for (ve = L.key; P !== null; ) {
                if (P.key === ve)
                  if (P.tag === 4 && P.stateNode.containerInfo === L.containerInfo && P.stateNode.implementation === L.implementation) {
                    o(
                      U,
                      P.sibling
                    ), X = c(P, L.children || []), X.return = U, U = X;
                    break e;
                  } else {
                    o(U, P);
                    break;
                  }
                else n(U, P);
                P = P.sibling;
              }
              X = nf(L, U.mode, X), X.return = U, U = X;
            }
            return x(U);
          case Z:
            return L = Wo(L), je(
              U,
              P,
              L,
              X
            );
        }
        if (ce(L))
          return fe(
            U,
            P,
            L,
            X
          );
        if (re(L)) {
          if (ve = re(L), typeof ve != "function") throw Error(l(150));
          return L = ve.call(L), xe(
            U,
            P,
            L,
            X
          );
        }
        if (typeof L.then == "function")
          return je(
            U,
            P,
            Ss(L),
            X
          );
        if (L.$$typeof === he)
          return je(
            U,
            P,
            vs(U, L),
            X
          );
        Cs(U, L);
      }
      return typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint" ? (L = "" + L, P !== null && P.tag === 6 ? (o(U, P.sibling), X = c(P, L), X.return = U, U = X) : (o(U, P), X = tf(L, U.mode, X), X.return = U, U = X), x(U)) : o(U, P);
    }
    return function(U, P, L, X) {
      try {
        Fl = 0;
        var ve = je(
          U,
          P,
          L,
          X
        );
        return Ur = null, ve;
      } catch (Ce) {
        if (Ce === Ir || Ce === xs) throw Ce;
        var He = Kt(29, Ce, null, U.mode);
        return He.lanes = X, He.return = U, He;
      } finally {
      }
    };
  }
  var tr = Qh(!0), Jh = Qh(!1), ao = !1;
  function pf(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function mf(e, n) {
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
      return c === null ? n.next = n : (n.next = c.next, c.next = n), a.pending = n, n = us(e), zh(e, null, o), n;
    }
    return cs(e, a, n, o), us(e);
  }
  function ql(e, n, o) {
    if (n = n.updateQueue, n !== null && (n = n.shared, (o & 4194048) !== 0)) {
      var a = n.lanes;
      a &= e.pendingLanes, o |= a, n.lanes = o, kg(e, o);
    }
  }
  function gf(e, n) {
    var o = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, o === a)) {
      var c = null, f = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var x = {
            lane: o.lane,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null
          };
          f === null ? c = f = x : f = f.next = x, o = o.next;
        } while (o !== null);
        f === null ? c = f = n : f = f.next = n;
      } else c = f = n;
      o = {
        baseState: a.baseState,
        firstBaseUpdate: c,
        lastBaseUpdate: f,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = o;
      return;
    }
    e = o.lastBaseUpdate, e === null ? o.firstBaseUpdate = n : e.next = n, o.lastBaseUpdate = n;
  }
  var hf = !1;
  function Kl() {
    if (hf) {
      var e = $r;
      if (e !== null) throw e;
    }
  }
  function Yl(e, n, o, a) {
    hf = !1;
    var c = e.updateQueue;
    ao = !1;
    var f = c.firstBaseUpdate, x = c.lastBaseUpdate, E = c.shared.pending;
    if (E !== null) {
      c.shared.pending = null;
      var M = E, k = M.next;
      M.next = null, x === null ? f = k : x.next = k, x = M;
      var B = e.alternate;
      B !== null && (B = B.updateQueue, E = B.lastBaseUpdate, E !== x && (E === null ? B.firstBaseUpdate = k : E.next = k, B.lastBaseUpdate = M));
    }
    if (f !== null) {
      var Q = c.baseState;
      x = 0, B = k = M = null, E = f;
      do {
        var I = E.lane & -536870913, V = I !== E.lane;
        if (V ? (ke & I) === I : (a & I) === I) {
          I !== 0 && I === Qo && (hf = !0), B !== null && (B = B.next = {
            lane: 0,
            tag: E.tag,
            payload: E.payload,
            callback: null,
            next: null
          });
          e: {
            var fe = e, xe = E;
            I = n;
            var je = o;
            switch (xe.tag) {
              case 1:
                if (fe = xe.payload, typeof fe == "function") {
                  Q = fe.call(je, Q, I);
                  break e;
                }
                Q = fe;
                break e;
              case 3:
                fe.flags = fe.flags & -65537 | 128;
              case 0:
                if (fe = xe.payload, I = typeof fe == "function" ? fe.call(je, Q, I) : fe, I == null) break e;
                Q = $({}, Q, I);
                break e;
              case 2:
                ao = !0;
            }
          }
          I = E.callback, I !== null && (e.flags |= 64, V && (e.flags |= 8192), V = c.callbacks, V === null ? c.callbacks = [I] : V.push(I));
        } else
          V = {
            lane: I,
            tag: E.tag,
            payload: E.payload,
            callback: E.callback,
            next: null
          }, B === null ? (k = B = V, M = Q) : B = B.next = V, x |= I;
        if (E = E.next, E === null) {
          if (E = c.shared.pending, E === null)
            break;
          V = E, E = V.next, V.next = null, c.lastBaseUpdate = V, c.shared.pending = null;
        }
      } while (!0);
      B === null && (M = Q), c.baseState = M, c.firstBaseUpdate = k, c.lastBaseUpdate = B, f === null && (c.shared.lanes = 0), vo |= x, e.lanes = x, e.memoizedState = Q;
    }
  }
  function Wh(e, n) {
    if (typeof e != "function")
      throw Error(l(191, e));
    e.call(n);
  }
  function ev(e, n) {
    var o = e.callbacks;
    if (o !== null)
      for (e.callbacks = null, e = 0; e < o.length; e++)
        Wh(o[e], n);
  }
  var uo = pe(null), _s = pe(0);
  function tv(e, n) {
    e = zi, Ee(_s, e), Ee(uo, n), zi = e | n.baseLanes;
  }
  function vf() {
    Ee(_s, zi), Ee(uo, uo.current);
  }
  function yf() {
    zi = _s.current, we(uo), we(_s);
  }
  var Ot = pe(null), Ut = null;
  function fo(e) {
    var n = e.alternate;
    Ee(Dt, Dt.current & 1), Ee(Ot, e), Ut === null && (n === null || uo.current !== null || n.memoizedState !== null) && (Ut = e);
  }
  function xf(e) {
    Ee(Dt, Dt.current), Ee(Ot, e), Ut === null && (Ut = e);
  }
  function nv(e) {
    e.tag === 22 ? (Ee(Dt, Dt.current), Ee(Ot, e), Ut === null && (Ut = e)) : po();
  }
  function po() {
    Ee(Dt, Dt.current), Ee(Ot, Ot.current);
  }
  function an(e) {
    we(Ot), Ut === e && (Ut = null), we(Dt);
  }
  var Dt = pe(0);
  function Xl(e, n) {
    Ee(Ot, Ot.current), Ee(Dt, n);
  }
  function bf(e) {
    we(Dt), we(Ot), Ut === e && (Ut = null);
  }
  function ws(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var o = n.memoizedState;
        if (o !== null && (o = o.dehydrated, o === null || Vd(o) || Bd(o)))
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
  var Ai = 0, Ne = null, Xe = null, pt = null, Rs = !1, kr = !1, nr = !1, Es = 0, Zl = 0, Hr = null, m1 = 0;
  function rt() {
    throw Error(l(321));
  }
  function Sf(e, n) {
    if (n === null) return !1;
    for (var o = 0; o < n.length && o < e.length; o++)
      if (!ln(e[o], n[o])) return !1;
    return !0;
  }
  function Cf(e, n, o, a, c, f) {
    return Ai = f, Ne = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, se.H = e === null || e.memoizedState === null ? kv : Hv, nr = !1, f = o(a, c), nr = !1, kr && (f = ov(
      n,
      o,
      a,
      c
    )), iv(e), f;
  }
  function iv(e) {
    se.H = js;
    var n = Xe !== null && Xe.next !== null;
    if (Ai = 0, pt = Xe = Ne = null, Rs = !1, Zl = 0, Hr = null, n) throw Error(l(300));
    e === null || mt || (e = e.dependencies, e !== null && hs(e) && (mt = !0));
  }
  function ov(e, n, o, a) {
    Ne = e;
    var c = 0;
    do {
      if (kr && (Hr = null), Zl = 0, kr = !1, 25 <= c) throw Error(l(301));
      if (c += 1, pt = Xe = null, e.updateQueue != null) {
        var f = e.updateQueue;
        f.lastEffect = null, f.events = null, f.stores = null, f.memoCache != null && (f.memoCache.index = 0);
      }
      se.H = C1, f = n(o, a);
    } while (kr);
    return f;
  }
  function g1() {
    var e = se.H, n = e.useState()[0];
    return n = typeof n.then == "function" ? Ql(n) : n, e = e.useState()[0], (Xe !== null ? Xe.memoizedState : null) !== e && (Ne.flags |= 1024), n;
  }
  function _f() {
    var e = Es !== 0;
    return Es = 0, e;
  }
  function wf(e, n, o) {
    n.updateQueue = e.updateQueue, n.flags &= -2053, e.lanes &= ~o;
  }
  function Rf(e) {
    if (Rs) {
      for (e = e.memoizedState; e !== null; ) {
        var n = e.queue;
        n !== null && (n.pending = null), e = e.next;
      }
      Rs = !1;
    }
    Ai = 0, pt = Xe = Ne = null, kr = !1, Zl = Es = 0, Hr = null;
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
  function Ts() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ql(e) {
    var n = Zl;
    return Zl += 1, Hr === null && (Hr = []), e = Yh(Hr, e, n), n = Ne, (pt === null ? n.memoizedState : pt.next) === null && (n = n.alternate, se.H = n === null || n.memoizedState === null ? kv : Hv), e;
  }
  function Ms(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ql(e);
      if (e.$$typeof === F) return;
      if (e.$$typeof === he) return Mt(e);
    }
    throw Error(l(438, String(e)));
  }
  function Ef(e) {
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
    if (n == null && (n = { data: [], index: 0 }), o === null && (o = Ts(), Ne.updateQueue = o), o.memoCache = n, o = n.data[n.index], o === void 0)
      for (o = n.data[n.index] = Array(e), a = 0; a < e; a++)
        o[a] = _e;
    return n.index++, o;
  }
  function Ni(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function Os(e) {
    var n = ct();
    return Tf(n, Xe, e);
  }
  function Tf(e, n, o) {
    var a = e.queue;
    if (a === null) throw Error(l(311));
    a.lastRenderedReducer = o;
    var c = e.baseQueue, f = a.pending;
    if (f !== null) {
      if (c !== null) {
        var x = c.next;
        c.next = f.next, f.next = x;
      }
      n.baseQueue = c = f, a.pending = null;
    }
    if (f = e.baseState, c === null) e.memoizedState = f;
    else {
      n = c.next;
      var E = x = null, M = null, k = n, B = !1;
      do {
        var Q = k.lane & -536870913;
        if (Q !== k.lane ? (ke & Q) === Q : (Ai & Q) === Q) {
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
            }), Q === Qo && (B = !0);
          else if ((Ai & I) === I) {
            k = k.next, I === Qo && (B = !0);
            continue;
          } else
            Q = {
              lane: 0,
              revertLane: k.revertLane,
              gesture: null,
              action: k.action,
              hasEagerState: k.hasEagerState,
              eagerState: k.eagerState,
              next: null
            }, M === null ? (E = M = Q, x = f) : M = M.next = Q, Ne.lanes |= I, vo |= I;
          Q = k.action, nr && o(f, Q), f = k.hasEagerState ? k.eagerState : o(f, Q);
        } else
          I = {
            lane: Q,
            revertLane: k.revertLane,
            gesture: k.gesture,
            action: k.action,
            hasEagerState: k.hasEagerState,
            eagerState: k.eagerState,
            next: null
          }, M === null ? (E = M = I, x = f) : M = M.next = I, Ne.lanes |= Q, vo |= Q;
        k = k.next;
      } while (k !== null && k !== n);
      if (M === null ? x = f : M.next = E, !ln(f, e.memoizedState) && (mt = !0, B && (o = $r, o !== null)))
        throw o;
      e.memoizedState = f, e.baseState = x, e.baseQueue = M, a.lastRenderedState = f;
    }
    return c === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Mf(e) {
    var n = ct(), o = n.queue;
    if (o === null) throw Error(l(311));
    o.lastRenderedReducer = e;
    var a = o.dispatch, c = o.pending, f = n.memoizedState;
    if (c !== null) {
      o.pending = null;
      var x = c = c.next;
      do
        f = e(f, x.action), x = x.next;
      while (x !== c);
      ln(f, n.memoizedState) || (mt = !0), n.memoizedState = f, n.baseQueue === null && (n.baseState = f), o.lastRenderedState = f;
    }
    return [f, a];
  }
  function rv(e, n, o) {
    var a = Ne, c = ct(), f = Pe;
    if (f) {
      if (o === void 0) throw Error(l(407));
      o = o();
    } else o = n();
    var x = !ln(
      (Xe || c).memoizedState,
      o
    );
    if (x && (c.memoizedState = o, mt = !0), c = c.queue, Af(sv.bind(null, a, c, e), [
      e
    ]), e = c.getSnapshot !== n || x || pt !== null && (pt.memoizedState.tag & 1) !== 0, Lr(
      e ? 9 : 8,
      { destroy: void 0 },
      av.bind(null, a, c, o, n),
      null
    ), e) {
      if (a.flags |= 2048, Ze === null) throw Error(l(349));
      f || (Ai & 127) !== 0 || lv(a, n, o);
    }
    return o;
  }
  function lv(e, n, o) {
    e.flags |= 16384, e = { getSnapshot: n, value: o }, n = Ne.updateQueue, n === null ? (n = Ts(), Ne.updateQueue = n, n.stores = [e]) : (o = n.stores, o === null ? n.stores = [e] : o.push(e));
  }
  function av(e, n, o, a) {
    n.value = o, n.getSnapshot = a, cv(n) && uv(e);
  }
  function sv(e, n, o) {
    return o(function() {
      cv(n) && uv(e);
    });
  }
  function cv(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var o = n();
      return !ln(e, o);
    } catch {
      return !0;
    }
  }
  function uv(e) {
    var n = Fo(e, 2);
    n !== null && Qt(n, e, 2);
  }
  function Of(e) {
    var n = Bt();
    if (typeof e == "function") {
      var o = e;
      if (e = o(), nr) {
        Wi(!0);
        try {
          o();
        } finally {
          Wi(!1);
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
    return e.baseState = o, Tf(
      e,
      Xe,
      typeof a == "function" ? a : Ni
    );
  }
  function h1(e, n, o, a, c) {
    if (Ns(e)) throw Error(l(485));
    if (e = n.action, e !== null) {
      var f = {
        payload: c,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(x) {
          f.listeners.push(x);
        }
      };
      se.T !== null ? o(!0) : f.isTransition = !1, a(f), o = n.pending, o === null ? (f.next = n.pending = f, dv(n, f)) : (f.next = o.next, n.pending = o.next = f);
    }
  }
  function dv(e, n) {
    var o = n.action, a = n.payload, c = e.state;
    if (n.isTransition) {
      var f = se.T, x = {};
      x.types = f !== null ? f.types : null, se.T = x;
      try {
        var E = o(c, a), M = se.S;
        M !== null && M(x, E), pv(e, n, E);
      } catch (k) {
        Df(e, n, k);
      } finally {
        f !== null && x.types !== null && (f.types = x.types), se.T = f;
      }
    } else
      try {
        f = o(c, a), pv(e, n, f);
      } catch (k) {
        Df(e, n, k);
      }
  }
  function pv(e, n, o) {
    o !== null && typeof o == "object" && typeof o.then == "function" ? o.then(
      function(a) {
        mv(e, n, a);
      },
      function(a) {
        return Df(e, n, a);
      }
    ) : mv(e, n, o);
  }
  function mv(e, n, o) {
    n.status = "fulfilled", n.value = o, gv(n), e.state = o, n = e.pending, n !== null && (o = n.next, o === n ? e.pending = null : (o = o.next, n.next = o, dv(e, o)));
  }
  function Df(e, n, o) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        n.status = "rejected", n.reason = o, gv(n), n = n.next;
      while (n !== a);
    }
    e.action = null;
  }
  function gv(e) {
    e = e.listeners;
    for (var n = 0; n < e.length; n++) (0, e[n])();
  }
  function hv(e, n) {
    return n;
  }
  function vv(e, n) {
    if (Pe) {
      var o = Ze.formState;
      if (o !== null) {
        e: {
          var a = Ne;
          if (Pe) {
            if (Qe) {
              t: {
                for (var c = Qe, f = Cn; c.nodeType !== 8; ) {
                  if (!f) {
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
                f = c.data, c = f === "F!" || f === "F" ? c : null;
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
      lastRenderedReducer: hv,
      lastRenderedState: n
    }, o.queue = a, o = $v.bind(
      null,
      Ne,
      a
    ), a.dispatch = o, a = Of(!1), f = $f.bind(
      null,
      Ne,
      !1,
      a.queue
    ), a = Bt(), c = {
      state: n,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = c, o = h1.bind(
      null,
      Ne,
      c,
      f,
      o
    ), c.dispatch = o, a.memoizedState = e, [n, o, !1];
  }
  function yv(e) {
    var n = ct();
    return xv(n, Xe, e);
  }
  function xv(e, n, o) {
    if (n = Tf(
      e,
      n,
      hv
    )[0], e = Os(Ni)[0], typeof n == "object" && n !== null && typeof n.then == "function")
      try {
        var a = Ql(n);
      } catch (x) {
        throw x === Ir ? xs : x;
      }
    else a = n;
    n = ct();
    var c = n.queue, f = c.dispatch;
    return o !== n.memoizedState && (Ne.flags |= 2048, Lr(
      9,
      { destroy: void 0 },
      v1.bind(null, c, o),
      null
    )), [a, f, e];
  }
  function v1(e, n) {
    e.action = n;
  }
  function bv(e) {
    var n = ct(), o = Xe;
    if (o !== null)
      return xv(n, o, e);
    ct(), n = n.memoizedState, o = ct();
    var a = o.queue.dispatch;
    return o.memoizedState = e, [n, a, !1];
  }
  function Lr(e, n, o, a) {
    return e = { tag: e, create: o, deps: a, inst: n, next: null }, n = Ne.updateQueue, n === null && (n = Ts(), Ne.updateQueue = n), o = n.lastEffect, o === null ? n.lastEffect = e.next = e : (a = o.next, o.next = e, e.next = a, n.lastEffect = e), e;
  }
  function Sv() {
    return ct().memoizedState;
  }
  function Ds(e, n, o, a) {
    var c = Bt();
    Ne.flags |= e, c.memoizedState = Lr(
      1 | n,
      { destroy: void 0 },
      o,
      a === void 0 ? null : a
    );
  }
  function As(e, n, o, a) {
    var c = ct();
    a = a === void 0 ? null : a;
    var f = c.memoizedState.inst;
    Xe !== null && a !== null && Sf(a, Xe.memoizedState.deps) ? c.memoizedState = Lr(n, f, o, a) : (Ne.flags |= e, c.memoizedState = Lr(
      1 | n,
      f,
      o,
      a
    ));
  }
  function Cv(e, n) {
    Ds(8390656, 8, e, n);
  }
  function Af(e, n) {
    As(2048, 8, e, n);
  }
  function y1(e) {
    Ne.flags |= 4;
    var n = Ne.updateQueue;
    if (n === null)
      n = Ts(), Ne.updateQueue = n, n.events = [e];
    else {
      var o = n.events;
      o === null ? n.events = [e] : o.push(e);
    }
  }
  function _v(e) {
    var n = ct().memoizedState;
    return y1({ ref: n, nextImpl: e }), function() {
      if ((Be & 2) !== 0) throw Error(l(440));
      return n.impl.apply(void 0, arguments);
    };
  }
  function wv(e, n) {
    return As(4, 2, e, n);
  }
  function Rv(e, n) {
    return As(4, 4, e, n);
  }
  function Ev(e, n) {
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
  function Tv(e, n, o) {
    o = o != null ? o.concat([e]) : null, As(4, 4, Ev.bind(null, n, e), o);
  }
  function Nf() {
  }
  function Mv(e, n) {
    var o = ct();
    n = n === void 0 ? null : n;
    var a = o.memoizedState;
    return n !== null && Sf(n, a[1]) ? a[0] : (o.memoizedState = [e, n], e);
  }
  function Ov(e, n) {
    var o = ct();
    n = n === void 0 ? null : n;
    var a = o.memoizedState;
    if (n !== null && Sf(n, a[1]))
      return a[0];
    if (a = e(), nr) {
      Wi(!0);
      try {
        e();
      } finally {
        Wi(!1);
      }
    }
    return o.memoizedState = [a, n], a;
  }
  function jf(e, n, o) {
    return o === void 0 || (Ai & 1073741824) !== 0 && (ke & 261930) === 0 ? e.memoizedState = n : (e.memoizedState = o, e = ky(), Ne.lanes |= e, vo |= e, o);
  }
  function Dv(e, n, o, a) {
    return ln(o, n) ? o : uo.current !== null ? (e = jf(e, o, a), ln(e, n) || (mt = !0), e) : (Ai & 106) === 0 || (Ai & 1073741824) !== 0 && (ke & 261930) === 0 ? (mt = !0, e.memoizedState = o) : (e = ky(), Ne.lanes |= e, vo |= e, n);
  }
  function Av(e, n, o, a, c) {
    var f = de.p;
    de.p = f !== 0 && 8 > f ? f : 8;
    var x = se.T, E = {};
    E.types = x !== null ? x.types : null, se.T = E, $f(e, !1, n, o);
    try {
      var M = c(), k = se.S;
      if (k !== null && k(E, M), M !== null && typeof M == "object" && typeof M.then == "function") {
        var B = p1(
          M,
          a
        );
        Jl(
          e,
          n,
          B,
          fn(e)
        );
      } else
        Jl(
          e,
          n,
          a,
          fn(e)
        );
    } catch (Q) {
      Jl(
        e,
        n,
        { then: function() {
        }, status: "rejected", reason: Q },
        fn()
      );
    } finally {
      de.p = f, x !== null && E.types !== null && (x.types = E.types), se.T = x;
    }
  }
  function x1() {
  }
  function Pf(e, n, o, a) {
    if (e.tag !== 5) throw Error(l(476));
    var c = Nv(e).queue;
    Av(
      e,
      c,
      n,
      H,
      o === null ? x1 : function() {
        return jv(e), o(a);
      }
    );
  }
  function Nv(e) {
    var n = e.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: H,
      baseState: H,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ni,
        lastRenderedState: H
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
  function jv(e) {
    var n = Nv(e);
    n.next === null && (n = e.alternate.memoizedState), Jl(
      e,
      n.next.queue,
      {},
      fn()
    );
  }
  function zf() {
    return Mt(ll);
  }
  function Pv() {
    return ct().memoizedState;
  }
  function zv() {
    return ct().memoizedState;
  }
  function b1(e) {
    for (var n = e.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var o = fn();
          e = so(o);
          var a = co(n, e, o);
          a !== null && (Qt(a, n, o), ql(a, n, o)), n = { cache: cf() }, e.payload = n;
          return;
      }
      n = n.return;
    }
  }
  function S1(e, n, o) {
    var a = fn();
    o = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ns(e) ? Iv(n, o) : (o = Wu(e, n, o, a), o !== null && (Qt(o, e, a), Uv(o, n, a)));
  }
  function $v(e, n, o) {
    var a = fn();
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
    if (Ns(e)) Iv(n, c);
    else {
      var f = e.alternate;
      if (e.lanes === 0 && (f === null || f.lanes === 0) && (f = n.lastRenderedReducer, f !== null))
        try {
          var x = n.lastRenderedState, E = f(x, o);
          if (c.hasEagerState = !0, c.eagerState = E, ln(E, x))
            return cs(e, n, c, 0), Ze === null && ss(), !1;
        } catch {
        } finally {
        }
      if (o = Wu(e, n, c, a), o !== null)
        return Qt(o, e, a), Uv(o, n, a), !0;
    }
    return !1;
  }
  function $f(e, n, o, a) {
    if (a = {
      lane: 2,
      revertLane: Ed(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ns(e)) {
      if (n) throw Error(l(479));
    } else
      n = Wu(
        e,
        o,
        a,
        2
      ), n !== null && Qt(n, e, 2);
  }
  function Ns(e) {
    var n = e.alternate;
    return e === Ne || n !== null && n === Ne;
  }
  function Iv(e, n) {
    kr = Rs = !0;
    var o = e.pending;
    o === null ? n.next = n : (n.next = o.next, o.next = n), e.pending = n;
  }
  function Uv(e, n, o) {
    if ((o & 4194048) !== 0) {
      var a = n.lanes;
      a &= e.pendingLanes, o |= a, n.lanes = o, kg(e, o);
    }
  }
  var js = {
    readContext: Mt,
    use: Ms,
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
  }, kv = {
    readContext: Mt,
    use: Ms,
    useCallback: function(e, n) {
      return Bt().memoizedState = [
        e,
        n === void 0 ? null : n
      ], e;
    },
    useContext: Mt,
    useEffect: Cv,
    useImperativeHandle: function(e, n, o) {
      o = o != null ? o.concat([e]) : null, Ds(
        4194308,
        4,
        Ev.bind(null, n, e),
        o
      );
    },
    useLayoutEffect: function(e, n) {
      return Ds(4194308, 4, e, n);
    },
    useInsertionEffect: function(e, n) {
      Ds(4, 2, e, n);
    },
    useMemo: function(e, n) {
      var o = Bt();
      n = n === void 0 ? null : n;
      var a = e();
      if (nr) {
        Wi(!0);
        try {
          e();
        } finally {
          Wi(!1);
        }
      }
      return o.memoizedState = [a, n], a;
    },
    useReducer: function(e, n, o) {
      var a = Bt();
      if (o !== void 0) {
        var c = o(n);
        if (nr) {
          Wi(!0);
          try {
            o(n);
          } finally {
            Wi(!1);
          }
        }
      } else c = n;
      return a.memoizedState = a.baseState = c, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: c
      }, a.queue = e, e = e.dispatch = S1.bind(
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
      e = Of(e);
      var n = e.queue, o = $v.bind(null, Ne, n);
      return n.dispatch = o, [e.memoizedState, o];
    },
    useDebugValue: Nf,
    useDeferredValue: function(e, n) {
      var o = Bt();
      return jf(o, e, n);
    },
    useTransition: function() {
      var e = Of(!1);
      return e = Av.bind(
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
        (ke & 127) !== 0 || lv(a, n, o);
      }
      c.memoizedState = o;
      var f = { value: o, getSnapshot: n };
      return c.queue = f, Cv(sv.bind(null, a, f, e), [
        e
      ]), a.flags |= 2048, Lr(
        9,
        { destroy: void 0 },
        av.bind(
          null,
          a,
          f,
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
        o = (a & ~(1 << 32 - on(a) - 1)).toString(32) + o, n = "_" + n + "R_" + o, o = Es++, 0 < o && (n += "H" + o.toString(32)), n += "_";
      } else
        o = m1++, n = "_" + n + "r_" + o.toString(32) + "_";
      return e.memoizedState = n;
    },
    useHostTransitionStatus: zf,
    useFormState: vv,
    useActionState: vv,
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
      return n.queue = o, n = $f.bind(
        null,
        Ne,
        !0,
        o
      ), o.dispatch = n, [e, n];
    },
    useMemoCache: Ef,
    useCacheRefresh: function() {
      return Bt().memoizedState = b1.bind(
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
    use: Ms,
    useCallback: Mv,
    useContext: Mt,
    useEffect: Af,
    useImperativeHandle: Tv,
    useInsertionEffect: wv,
    useLayoutEffect: Rv,
    useMemo: Ov,
    useReducer: Os,
    useRef: Sv,
    useState: function() {
      return Os(Ni);
    },
    useDebugValue: Nf,
    useDeferredValue: function(e, n) {
      var o = ct();
      return Dv(
        o,
        Xe.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = Os(Ni)[0], n = ct().memoizedState;
      return [
        typeof e == "boolean" ? e : Ql(e),
        n
      ];
    },
    useSyncExternalStore: rv,
    useId: Pv,
    useHostTransitionStatus: zf,
    useFormState: yv,
    useActionState: yv,
    useOptimistic: function(e, n) {
      var o = ct();
      return fv(o, Xe, e, n);
    },
    useMemoCache: Ef,
    useCacheRefresh: zv,
    useEffectEvent: _v
  }, C1 = {
    readContext: Mt,
    use: Ms,
    useCallback: Mv,
    useContext: Mt,
    useEffect: Af,
    useImperativeHandle: Tv,
    useInsertionEffect: wv,
    useLayoutEffect: Rv,
    useMemo: Ov,
    useReducer: Mf,
    useRef: Sv,
    useState: function() {
      return Mf(Ni);
    },
    useDebugValue: Nf,
    useDeferredValue: function(e, n) {
      var o = ct();
      return Xe === null ? jf(o, e, n) : Dv(
        o,
        Xe.memoizedState,
        e,
        n
      );
    },
    useTransition: function() {
      var e = Mf(Ni)[0], n = ct().memoizedState;
      return [
        typeof e == "boolean" ? e : Ql(e),
        n
      ];
    },
    useSyncExternalStore: rv,
    useId: Pv,
    useHostTransitionStatus: zf,
    useFormState: bv,
    useActionState: bv,
    useOptimistic: function(e, n) {
      var o = ct();
      return Xe !== null ? fv(o, Xe, e, n) : (o.baseState = e, [e, o.queue.dispatch]);
    },
    useMemoCache: Ef,
    useCacheRefresh: zv,
    useEffectEvent: _v
  };
  function If(e, n, o, a) {
    n = e.memoizedState, o = o(a, n), o = o == null ? n : $({}, n, o), e.memoizedState = o, e.lanes === 0 && (e.updateQueue.baseState = o);
  }
  var Uf = {
    enqueueSetState: function(e, n, o) {
      e = e._reactInternals;
      var a = fn(), c = so(a);
      c.payload = n, o != null && (c.callback = o), n = co(e, c, a), n !== null && (Qt(n, e, a), ql(n, e, a));
    },
    enqueueReplaceState: function(e, n, o) {
      e = e._reactInternals;
      var a = fn(), c = so(a);
      c.tag = 1, c.payload = n, o != null && (c.callback = o), n = co(e, c, a), n !== null && (Qt(n, e, a), ql(n, e, a));
    },
    enqueueForceUpdate: function(e, n) {
      e = e._reactInternals;
      var o = fn(), a = so(o);
      a.tag = 2, n != null && (a.callback = n), n = co(e, a, o), n !== null && (Qt(n, e, o), ql(n, e, o));
    }
  };
  function Lv(e, n, o, a, c, f, x) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, f, x) : n.prototype && n.prototype.isPureReactComponent ? !Ul(o, a) || !Ul(c, f) : !0;
  }
  function Vv(e, n, o, a) {
    e = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(o, a), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(o, a), n.state !== e && Uf.enqueueReplaceState(n, n.state, null);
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
  function Bv(e) {
    as(e);
  }
  function Gv(e) {
    console.error(e);
  }
  function Fv(e) {
    as(e);
  }
  function Ps(e, n) {
    try {
      var o = e.onUncaughtError;
      o(n.value, { componentStack: n.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function qv(e, n, o) {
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
  function kf(e, n, o) {
    return o = so(o), o.tag = 3, o.payload = { element: null }, o.callback = function() {
      Ps(e, n);
    }, o;
  }
  function Kv(e) {
    return e = so(e), e.tag = 3, e;
  }
  function Yv(e, n, o, a) {
    var c = o.type.getDerivedStateFromError;
    if (typeof c == "function") {
      var f = a.value;
      e.payload = function() {
        return c(f);
      }, e.callback = function() {
        qv(n, o, a);
      };
    }
    var x = o.stateNode;
    x !== null && typeof x.componentDidCatch == "function" && (e.callback = function() {
      qv(n, o, a), typeof c != "function" && (yo === null ? yo = /* @__PURE__ */ new Set([this]) : yo.add(this));
      var E = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: E !== null ? E : ""
      });
    });
  }
  function _1(e, n, o, a, c) {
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
            return Ut === null ? tc() : o.alternate === null && lt === 0 && (lt = 3), o.flags &= -257, o.flags |= 65536, o.lanes = c, a === bs ? o.flags |= 16384 : (n = o.updateQueue, n === null ? o.updateQueue = /* @__PURE__ */ new Set([a]) : n.add(a), _d(e, a, c)), !1;
          case 22:
            return o.flags |= 65536, a === bs ? o.flags |= 16384 : (n = o.updateQueue, n === null ? (n = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, o.updateQueue = n) : (o = n.retryQueue, o === null ? n.retryQueue = /* @__PURE__ */ new Set([a]) : o.add(a)), _d(e, a, c)), !1;
        }
        throw Error(l(435, o.tag));
      }
      return _d(e, a, c), tc(), !1;
    }
    if (Pe)
      return n = Ot.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = c, a !== rf && (e = Error(l(422), { cause: a }), Ll(xn(e, o)))) : (a !== rf && (n = Error(l(423), {
        cause: a
      }), Ll(
        xn(n, o)
      )), e = e.current.alternate, e.flags |= 65536, c &= -c, e.lanes |= c, a = xn(a, o), c = kf(
        e.stateNode,
        a,
        c
      ), gf(e, c), lt !== 4 && (lt = 2)), !1;
    var f = Error(l(520), { cause: a });
    if (f = xn(f, o), la === null ? la = [f] : la.push(f), lt !== 4 && (lt = 2), n === null) return !0;
    a = xn(a, o), o = n;
    do {
      switch (o.tag) {
        case 3:
          return o.flags |= 65536, e = c & -c, o.lanes |= e, e = kf(o.stateNode, a, e), gf(o, e), !1;
        case 1:
          if (n = o.type, f = o.stateNode, (o.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (yo === null || !yo.has(f))))
            return o.flags |= 65536, c &= -c, o.lanes |= c, c = Kv(c), Yv(
              c,
              e,
              o,
              a
            ), gf(o, c), !1;
          break;
        case 22:
          if (o.memoizedState !== null)
            return o.flags |= 65536, !1;
      }
      o = o.return;
    } while (o !== null);
    return !1;
  }
  var Hf = Error(l(461)), mt = !1;
  function vt(e, n, o, a) {
    n.child = e === null ? Jh(n, null, o, a) : tr(
      n,
      e.child,
      o,
      a
    );
  }
  function Xv(e, n, o, a, c) {
    o = o.render;
    var f = n.ref;
    if ("ref" in a) {
      var x = {};
      for (var E in a)
        E !== "ref" && (x[E] = a[E]);
    } else x = a;
    return Zo(n), a = Cf(
      e,
      n,
      o,
      x,
      f,
      c
    ), E = _f(), e !== null && !mt ? (wf(e, n, c), ji(e, n, c)) : (Pe && E && ps(n), n.flags |= 1, vt(e, n, a, c), n.child);
  }
  function Zv(e, n, o, a, c) {
    if (e === null) {
      var f = o.type;
      return typeof f == "function" && !ef(f) && f.defaultProps === void 0 && o.compare === null ? (n.tag = 15, n.type = f, Qv(
        e,
        n,
        f,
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
    if (f = e.child, !Yf(e, c)) {
      var x = f.memoizedProps;
      if (o = o.compare, o = o !== null ? o : Ul, o(x, a) && e.ref === n.ref)
        return ji(e, n, c);
    }
    return n.flags |= 1, e = Ti(f, a), e.ref = n.ref, e.return = n, n.child = e;
  }
  function Qv(e, n, o, a, c) {
    if (e !== null) {
      var f = e.memoizedProps;
      if (Ul(f, a) && e.ref === n.ref)
        if (mt = !1, n.pendingProps = a = f, Yf(e, c))
          (e.flags & 131072) !== 0 && (mt = !0);
        else
          return n.lanes = e.lanes, ji(e, n, c);
    }
    return Lf(
      e,
      n,
      o,
      a,
      c
    );
  }
  function Jv(e, n, o, a) {
    var c = a.children, f = e !== null ? e.memoizedState : null;
    if (e === null && n.stateNode === null && (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (f = f !== null ? f.baseLanes | o : o, e !== null) {
          for (a = n.child = e.child, c = 0; a !== null; )
            c = c | a.lanes | a.childLanes, a = a.sibling;
          a = c & ~f;
        } else a = 0, n.child = null;
        return Wv(
          e,
          n,
          f,
          o,
          a
        );
      }
      if ((o & 536870912) !== 0)
        n.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ys(
          n,
          f !== null ? f.cachePool : null
        ), f !== null ? tv(n, f) : vf(), nv(n);
      else
        return a = n.lanes = 536870912, Wv(
          e,
          n,
          f !== null ? f.baseLanes | o : o,
          o,
          a
        );
    } else
      f !== null ? (ys(n, f.cachePool), tv(n, f), po(), n.memoizedState = null) : (e !== null && ys(n, null), vf(), po());
    return vt(e, n, c, o), n.child;
  }
  function Wl(e, n) {
    return e !== null && e.tag === 22 || n.stateNode !== null || (n.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.sibling;
  }
  function Wv(e, n, o, a, c) {
    var f = ff();
    return f = f === null ? null : { parent: dt._currentValue, pool: f }, n.memoizedState = {
      baseLanes: o,
      cachePool: f
    }, e !== null && ys(n, null), vf(), nv(n), e !== null && Xo(e, n, a, !0), n.childLanes = c, null;
  }
  function zs(e, n) {
    return n = $s(
      { mode: n.mode, children: n.children },
      e.mode
    ), n.ref = e.ref, e.child = n, n.return = e, n;
  }
  function ey(e, n, o) {
    return tr(n, e.child, null, o), e = zs(n, n.pendingProps), e.flags |= 2, an(n), n.memoizedState = null, e;
  }
  function w1(e, n, o) {
    var a = n.pendingProps, c = (n.flags & 128) !== 0;
    if (n.flags &= -129, e === null) {
      if (Pe) {
        if (a.mode === "hidden")
          return e = zs(n, a), n.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Wl(null, e);
        if (xf(n), (e = Qe) ? (e = Ex(
          e,
          Cn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: no !== null ? { id: Kn, overflow: Yn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, o = Ih(e), o.return = n, n.child = o, Ct = n, Qe = null)) : e = null, e === null) throw oo(n);
        return n.lanes = 536870912, null;
      }
      return zs(n, a);
    }
    var f = e.memoizedState;
    if (f !== null) {
      var x = f.dehydrated;
      if (xf(n), c)
        if (n.flags & 256)
          n.flags &= -257, n = ey(
            e,
            n,
            o
          );
        else if (n.memoizedState !== null)
          n.child = e.child, n.flags |= 128, n = null;
        else throw Error(l(558));
      else if (mt || Xo(e, n, o, !1), c = (o & e.childLanes) !== 0, mt || c) {
        if (uo.current === null) {
          if (a = Ze, a !== null && (x = Hg(a, o), x !== 0 && x !== f.retryLane))
            throw f.retryLane = x, Fo(e, x), Qt(a, e, x), Hf;
          tc();
        }
        n = ey(
          e,
          n,
          o
        );
      } else
        e = f.treeContext, Qe = wn(x.nextSibling), Ct = n, Pe = !0, io = null, Cn = !1, e !== null && Hh(n, e), n = zs(n, a), n.flags |= 134221824;
      return n;
    }
    return e = Ti(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = n.ref, n.child = e, e.return = n, e;
  }
  function Vr(e, n) {
    var o = n.ref;
    if (o === null)
      e !== null && e.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof o != "function" && typeof o != "object")
        throw Error(l(284));
      (e === null || e.ref !== o) && (n.flags |= 4194816);
    }
  }
  function Lf(e, n, o, a, c) {
    return Zo(n), o = Cf(
      e,
      n,
      o,
      a,
      void 0,
      c
    ), a = _f(), e !== null && !mt ? (wf(e, n, c), ji(e, n, c)) : (Pe && a && ps(n), n.flags |= 1, vt(e, n, o, c), n.child);
  }
  function ty(e, n, o, a, c, f) {
    return Zo(n), n.updateQueue = null, o = ov(
      n,
      a,
      o,
      c
    ), iv(e), a = _f(), e !== null && !mt ? (wf(e, n, f), ji(e, n, f)) : (Pe && a && ps(n), n.flags |= 1, vt(e, n, o, f), n.child);
  }
  function ny(e, n, o, a, c) {
    if (Zo(n), n.stateNode === null) {
      var f = Nr, x = o.contextType;
      typeof x == "object" && x !== null && (f = Mt(x)), f = new o(a, f), n.memoizedState = f.state !== null && f.state !== void 0 ? f.state : null, f.updater = Uf, n.stateNode = f, f._reactInternals = n, f = n.stateNode, f.props = a, f.state = n.memoizedState, f.refs = {}, pf(n), x = o.contextType, f.context = typeof x == "object" && x !== null ? Mt(x) : Nr, f.state = n.memoizedState, x = o.getDerivedStateFromProps, typeof x == "function" && (If(
        n,
        o,
        x,
        a
      ), f.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof f.getSnapshotBeforeUpdate == "function" || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (x = f.state, typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount(), x !== f.state && Uf.enqueueReplaceState(f, f.state, null), Yl(n, a, f, c), Kl(), f.state = n.memoizedState), typeof f.componentDidMount == "function" && (n.flags |= 4194308), a = !0;
    } else if (e === null) {
      f = n.stateNode;
      var E = n.memoizedProps, M = ir(o, E);
      f.props = M;
      var k = f.context, B = o.contextType;
      x = Nr, typeof B == "object" && B !== null && (x = Mt(B));
      var Q = o.getDerivedStateFromProps;
      B = typeof Q == "function" || typeof f.getSnapshotBeforeUpdate == "function", E = n.pendingProps !== E, B || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (E || k !== x) && Vv(
        n,
        f,
        a,
        x
      ), ao = !1;
      var I = n.memoizedState;
      f.state = I, Yl(n, a, f, c), Kl(), k = n.memoizedState, E || I !== k || ao ? (typeof Q == "function" && (If(
        n,
        o,
        Q,
        a
      ), k = n.memoizedState), (M = ao || Lv(
        n,
        o,
        M,
        a,
        I,
        k,
        x
      )) ? (B || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof f.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = a, n.memoizedState = k), f.props = a, f.state = k, f.context = x, a = M) : (typeof f.componentDidMount == "function" && (n.flags |= 4194308), a = !1);
    } else {
      f = n.stateNode, mf(e, n), x = n.memoizedProps, B = ir(o, x), f.props = B, Q = n.pendingProps, I = f.context, k = o.contextType, M = Nr, typeof k == "object" && k !== null && (M = Mt(k)), E = o.getDerivedStateFromProps, (k = typeof E == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (x !== Q || I !== M) && Vv(
        n,
        f,
        a,
        M
      ), ao = !1, I = n.memoizedState, f.state = I, Yl(n, a, f, c), Kl();
      var V = n.memoizedState;
      x !== Q || I !== V || ao || e !== null && e.dependencies !== null && hs(e.dependencies) ? (typeof E == "function" && (If(
        n,
        o,
        E,
        a
      ), V = n.memoizedState), (B = ao || Lv(
        n,
        o,
        B,
        a,
        I,
        V,
        M
      ) || e !== null && e.dependencies !== null && hs(e.dependencies)) ? (k || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(a, V, M), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(
        a,
        V,
        M
      )), typeof f.componentDidUpdate == "function" && (n.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (n.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (n.flags |= 1024), n.memoizedProps = a, n.memoizedState = V), f.props = a, f.state = V, f.context = M, a = B) : (typeof f.componentDidUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (n.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || x === e.memoizedProps && I === e.memoizedState || (n.flags |= 1024), a = !1);
    }
    return f = a, Vr(e, n), a = (n.flags & 128) !== 0, f || a ? (f = n.stateNode, o = a && typeof o.getDerivedStateFromError != "function" ? null : f.render(), n.flags |= 1, e !== null && a ? (n.child = tr(
      n,
      e.child,
      null,
      c
    ), n.child = tr(
      n,
      null,
      o,
      c
    )) : vt(e, n, o, c), n.memoizedState = f.state, e = n.child) : e = ji(
      e,
      n,
      c
    ), e;
  }
  function iy(e, n, o, a) {
    return Ko(), n.flags |= 256, vt(e, n, o, a), n.child;
  }
  var Vf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Bf(e) {
    return { baseLanes: e, cachePool: qh() };
  }
  function Gf(e, n, o) {
    return e = e !== null ? e.childLanes & ~o : 0, n && (e |= un), e;
  }
  function oy(e, n, o) {
    var a = n.pendingProps, c = !1, f = (n.flags & 128) !== 0, x;
    if ((x = f) || (x = e !== null && e.memoizedState === null ? !1 : (Dt.current & 2) !== 0), x && (c = !0, n.flags &= -129), x = (n.flags & 32) !== 0, n.flags &= -33, e === null) {
      if (Pe) {
        if (c ? fo(n) : po(), (e = Qe) ? (e = Ex(
          e,
          Cn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (n.memoizedState = {
          dehydrated: e,
          treeContext: no !== null ? { id: Kn, overflow: Yn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, o = Ih(e), o.return = n, n.child = o, Ct = n, Qe = null)) : e = null, e === null) throw oo(n);
        return Bd(e) ? n.lanes = 32 : n.lanes = 536870912, null;
      }
      return f = a.children, a = a.fallback, c ? (po(), c = n.mode, f = $s(
        { mode: "hidden", children: f },
        c
      ), a = qo(
        a,
        c,
        o,
        null
      ), f.return = n, a.return = n, f.sibling = a, n.child = f, a = n.child, a.memoizedState = Bf(o), a.childLanes = Gf(
        e,
        x,
        o
      ), n.memoizedState = Vf, Wl(null, a)) : (fo(n), Ff(n, f));
    }
    var E = e.memoizedState;
    if (E !== null) {
      var M = E.dehydrated;
      if (M !== null)
        return R1(
          e,
          n,
          f,
          x,
          a,
          M,
          E,
          o
        );
    }
    return c ? (po(), c = a.fallback, f = n.mode, E = e.child, M = E.sibling, a = Ti(E, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = E.subtreeFlags & 1206910976, M !== null ? c = Ti(M, c) : (c = qo(
      c,
      f,
      o,
      null
    ), c.flags |= 2), c.return = n, a.return = n, a.sibling = c, n.child = a, Wl(null, a), a = n.child, c = e.child.memoizedState, c === null ? c = Bf(o) : (f = c.cachePool, f !== null ? (E = dt._currentValue, f = f.parent !== E ? { parent: E, pool: E } : f) : f = qh(), c = {
      baseLanes: c.baseLanes | o,
      cachePool: f
    }), a.memoizedState = c, a.childLanes = Gf(
      e,
      x,
      o
    ), n.memoizedState = Vf, Wl(e.child, a)) : (fo(n), o = e.child, e = o.sibling, o = Ti(o, {
      mode: "visible",
      children: a.children
    }), o.return = n, o.sibling = null, e !== null && (x = n.deletions, x === null ? (n.deletions = [e], n.flags |= 16) : x.push(e)), n.child = o, n.memoizedState = null, o);
  }
  function Ff(e, n) {
    return n = $s(
      { mode: "visible", children: n },
      e.mode
    ), n.return = e, e.child = n;
  }
  function $s(e, n) {
    return e = Kt(22, e, null, n), e.lanes = 0, e;
  }
  function Is(e, n, o) {
    return tr(n, e.child, null, o), e = Ff(
      n,
      n.pendingProps.children
    ), e.flags |= 2, n.memoizedState = null, e;
  }
  function R1(e, n, o, a, c, f, x, E) {
    if (o)
      return n.flags & 256 ? (fo(n), n.flags &= -257, Is(
        e,
        n,
        E
      )) : n.memoizedState !== null ? (po(), n.child = e.child, n.flags |= 128, null) : (po(), f = c.fallback, x = n.mode, c = $s(
        { mode: "visible", children: c.children },
        x
      ), f = qo(
        f,
        x,
        E,
        null
      ), f.flags |= 2, c.return = n, f.return = n, c.sibling = f, n.child = c, tr(n, e.child, null, E), c = n.child, c.memoizedState = Bf(E), c.childLanes = Gf(
        e,
        a,
        E
      ), n.memoizedState = Vf, Wl(null, c));
    if (fo(n), Bd(f)) {
      if (a = f.nextSibling && f.nextSibling.dataset, a) var M = a.dgst;
      return a = M, a !== "" && (c = Error(l(419)), c.stack = "", c.digest = a, Ll({ value: c, source: null, stack: null })), Is(
        e,
        n,
        E
      );
    }
    if (mt || Xo(e, n, E, !1), a = (E & e.childLanes) !== 0, mt || a) {
      if (uo.current !== null)
        return Is(
          e,
          n,
          E
        );
      if (a = Ze, a !== null && (c = Hg(
        a,
        E
      ), c !== 0 && c !== x.retryLane))
        throw x.retryLane = c, Fo(e, c), Qt(a, e, c), Hf;
      return Vd(f) || tc(), Is(
        e,
        n,
        E
      );
    }
    return Vd(f) ? (n.flags |= 192, n.child = e.child, null) : (e = x.treeContext, Qe = wn(f.nextSibling), Ct = n, Pe = !0, io = null, Cn = !1, e !== null && Hh(n, e), n = Ff(
      n,
      c.children
    ), n.flags |= 134221824, n);
  }
  function ry(e, n, o) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n), gs(e.return, n, o);
  }
  function ly(e) {
    for (var n = null; e !== null; ) {
      var o = e.alternate;
      o !== null && ws(o) === null && (n = e), e = e.sibling;
    }
    return n;
  }
  function Us(e, n, o, a, c, f) {
    var x = e.memoizedState;
    x === null ? e.memoizedState = {
      isBackwards: n,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: o,
      tailMode: c,
      treeForkCount: f
    } : (x.isBackwards = n, x.rendering = null, x.renderingStartTime = 0, x.last = a, x.tail = o, x.tailMode = c, x.treeForkCount = f);
  }
  function qf(e) {
    var n = e.child;
    for (e.child = null; n !== null; ) {
      var o = n.sibling;
      n.sibling = e.child, e.child = n, n = o;
    }
  }
  function Kf(e, n, o) {
    var a = n.pendingProps, c = a.revealOrder, f = a.tail;
    a = a.children;
    var x = Dt.current;
    if (n.flags & 128)
      return Xl(n, x), null;
    var E = (x & 2) !== 0;
    if (E ? (x = x & 1 | 2, n.flags |= 128) : x &= 1, Xl(n, x), c === "backwards" && e !== null ? (qf(e), vt(e, n, a, o), qf(e)) : vt(e, n, a, o), a = Pe ? Hl : 0, !E && e !== null && (e.flags & 128) !== 0)
      e: for (e = n.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && ry(e, o, n);
        else if (e.tag === 19)
          ry(e, o, n);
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
        o = ly(n.child), o === null ? (c = n.child, n.child = null) : (c = o.sibling, o.sibling = null, qf(n)), Us(
          n,
          !0,
          c,
          null,
          f,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (o = null, c = n.child, n.child = null; c !== null; ) {
          if (e = c.alternate, e !== null && ws(e) === null) {
            n.child = c;
            break;
          }
          e = c.sibling, c.sibling = o, o = c, c = e;
        }
        Us(
          n,
          !0,
          o,
          null,
          f,
          a
        );
        break;
      case "together":
        Us(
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
        o = ly(n.child), o === null ? (c = n.child, n.child = null) : (c = o.sibling, o.sibling = null), Us(
          n,
          !1,
          c,
          o,
          f,
          a
        );
    }
    return n.child;
  }
  function ay(e, n, o) {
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
  function Yf(e, n) {
    return (e.lanes & n) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && hs(e)));
  }
  function E1(e, n, o) {
    switch (n.tag) {
      case 3:
        ie(n, n.stateNode.containerInfo), ro(n, dt, e.memoizedState.cache), Ko();
        break;
      case 27:
      case 5:
        ot(n);
        break;
      case 4:
        ie(n, n.stateNode.containerInfo);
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
          return n.flags |= 128, xf(n), null;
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
          return a || (o & c) !== 0 ? oy(e, n, o) : (fo(n), e = ji(
            e,
            n,
            o
          ), e !== null ? e.sibling : null);
        }
        fo(n);
        break;
      case 19:
        if (n.flags & 128)
          return Kf(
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
            return Kf(
              e,
              n,
              o
            );
          n.flags |= 128;
        }
        if (c = n.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), Xl(n, Dt.current), a) break;
        return null;
      case 22:
        return n.lanes = 0, Jv(
          e,
          n,
          o,
          n.pendingProps
        );
      case 24:
        ro(n, dt, e.memoizedState.cache);
    }
    return ji(e, n, o);
  }
  function sy(e, n, o) {
    if (e !== null)
      if (e.memoizedProps !== n.pendingProps)
        mt = !0;
      else {
        if (!Yf(e, o) && (n.flags & 128) === 0)
          return mt = !1, E1(
            e,
            n,
            o
          );
        mt = (e.flags & 131072) !== 0;
      }
    else
      mt = !1, Pe && (n.flags & 1048576) !== 0 && kh(n, Hl, n.index);
    switch (n.lanes = 0, n.tag) {
      case 16:
        e: {
          var a = n.pendingProps;
          if (e = Wo(n.elementType), n.type = e, typeof e == "function")
            ef(e) ? (a = ir(e, a), n.tag = 1, n = ny(
              null,
              n,
              e,
              a,
              o
            )) : (n.tag = 0, n = Lf(
              null,
              n,
              e,
              a,
              o
            ));
          else {
            if (e != null) {
              var c = e.$$typeof;
              if (c === q) {
                n.tag = 11, n = Xv(
                  null,
                  n,
                  e,
                  a,
                  o
                );
                break e;
              } else if (c === K) {
                n.tag = 14, n = Zv(
                  null,
                  n,
                  e,
                  a,
                  o
                );
                break e;
              } else if (c === he) {
                n.tag = 10, n.type = e, n = ay(
                  null,
                  n,
                  o
                );
                break e;
              }
            }
            throw n = be(e) || e, Error(l(306, n, ""));
          }
        }
        return n;
      case 0:
        return Lf(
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
        ), ny(
          e,
          n,
          a,
          c,
          o
        );
      case 3:
        e: {
          if (ie(
            n,
            n.stateNode.containerInfo
          ), e === null) throw Error(l(387));
          a = n.pendingProps;
          var f = n.memoizedState;
          c = f.element, mf(e, n), Yl(n, a, null, o);
          var x = n.memoizedState;
          if (a = x.cache, ro(n, dt, a), a !== f.cache && sf(
            n,
            [dt],
            o,
            !0
          ), Kl(), a = x.element, f.isDehydrated)
            if (f = {
              element: a,
              isDehydrated: !1,
              cache: x.cache
            }, n.updateQueue.baseState = f, n.memoizedState = f, n.flags & 256) {
              n = iy(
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
              ), Ll(c), n = iy(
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
        return Vr(e, n), e === null ? (o = jx(
          n.type,
          null,
          n.pendingProps,
          null
        )) ? n.memoizedState = o : Pe || (n.stateNode = dx(
          n.type,
          n.pendingProps,
          Lt.current,
          n
        )) : n.memoizedState = jx(
          n.type,
          e.memoizedProps,
          n.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ot(n), e === null && Pe && (a = n.stateNode = Ox(
          n.type,
          n.pendingProps,
          Lt.current
        ), Ct = n, Cn = !0, c = Qe, So(n.type) ? (Gd = c, Qe = wn(a.firstChild)) : Qe = c), vt(
          e,
          n,
          n.pendingProps.children,
          o
        ), Vr(e, n), e === null && (n.flags |= 4194304), n.child;
      case 5:
        return e === null && Pe && ((c = a = Qe) && (a = bE(
          a,
          n.type,
          n.pendingProps,
          Cn
        ), a !== null ? (n.stateNode = a, Ct = n, Qe = wn(a.firstChild), Cn = !1, c = !0) : c = !1), c || oo(n)), ot(n), c = n.type, f = n.pendingProps, x = e !== null ? e.memoizedProps : null, a = f.children, zd(c, f) ? a = null : x !== null && zd(c, x) && (n.flags |= 32), n.memoizedState !== null && (c = Cf(
          e,
          n,
          g1,
          null,
          null,
          o
        ), ll._currentValue = c), Vr(e, n), vt(e, n, a, o), n.child;
      case 6:
        return e === null && Pe && ((e = o = Qe) && (o = SE(
          o,
          n.pendingProps,
          Cn
        ), o !== null ? (n.stateNode = o, Ct = n, Qe = null, e = !0) : e = !1), e || oo(n)), null;
      case 13:
        return oy(e, n, o);
      case 4:
        return ie(
          n,
          n.stateNode.containerInfo
        ), a = n.pendingProps, e === null ? n.child = tr(
          n,
          null,
          a,
          o
        ) : vt(e, n, a, o), n.child;
      case 11:
        return Xv(
          e,
          n,
          n.type,
          n.pendingProps,
          o
        );
      case 7:
        return a = n.pendingProps, Vr(e, n), vt(e, n, a, o), n.child;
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
        return ay(e, n, o);
      case 9:
        return c = n.type._context, a = n.pendingProps.children, Zo(n), c = Mt(c), a = a(c), n.flags |= 1, vt(e, n, a, o), n.child;
      case 14:
        return Zv(
          e,
          n,
          n.type,
          n.pendingProps,
          o
        );
      case 15:
        return Qv(
          e,
          n,
          n.type,
          n.pendingProps,
          o
        );
      case 19:
        return Kf(e, n, o);
      case 31:
        return w1(e, n, o);
      case 22:
        return Jv(
          e,
          n,
          o,
          n.pendingProps
        );
      case 24:
        return Zo(n), a = Mt(dt), e === null ? (c = ff(), c === null && (c = Ze, f = cf(), c.pooledCache = f, f.refCount++, f !== null && (c.pooledCacheLanes |= o), c = f), n.memoizedState = { parent: a, cache: c }, pf(n), ro(n, dt, c)) : ((e.lanes & o) !== 0 && (mf(e, n), Yl(n, null, null, o), Kl()), c = e.memoizedState, f = n.memoizedState, c.parent !== a ? (c = { parent: a, cache: a }, n.memoizedState = c, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = c), ro(n, dt, a)) : (a = f.cache, ro(n, dt, a), a !== c.cache && sf(
          n,
          [dt],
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
        }), a = n.pendingProps, a.name != null && a.name !== "auto" ? n.flags |= e === null ? 18882560 : 18874368 : Pe && ps(n), e !== null && e.memoizedProps.name !== a.name ? n.flags |= 4194816 : Vr(e, n), vt(e, n, a.children, o), n.child;
      case 29:
        throw n.pendingProps;
    }
    throw Error(l(156, n.tag));
  }
  function Pi(e) {
    e.flags |= 4;
  }
  function Xf(e, n, o, a, c) {
    var f;
    if ((f = (e.mode & 32) !== 0) && (f = o === null ? Ix(n, a) : Ix(n, a) && (a.src !== o.src || a.srcSet !== o.srcSet)), f) {
      if (e.flags |= 16777216, (c & 335544128) === c)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (By()) e.flags |= 8192;
        else
          throw er = bs, df;
    } else e.flags &= -16777217;
  }
  function cy(e, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Ux(n))
      if (By()) e.flags |= 8192;
      else
        throw er = bs, df;
  }
  function ks(e, n) {
    n !== null && (e.flags |= 4), e.flags & 16384 && (n = e.tag !== 22 ? Ig() : 536870912, e.lanes |= n, Kr |= n);
  }
  function ea(e, n) {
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
  function Je(e) {
    var n = e.alternate !== null && e.alternate.child === e.child, o = 0, a = 0;
    if (n)
      for (var c = e.child; c !== null; )
        o |= c.lanes | c.childLanes, a |= c.subtreeFlags & 1206910976, a |= c.flags & 1206910976, c.return = e, c = c.sibling;
    else
      for (c = e.child; c !== null; )
        o |= c.lanes | c.childLanes, a |= c.subtreeFlags, a |= c.flags, c.return = e, c = c.sibling;
    return e.subtreeFlags |= a, e.childLanes = o, n;
  }
  function T1(e, n, o) {
    var a = n.pendingProps;
    switch (of(n), n.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Je(n), null;
      case 1:
        return Je(n), null;
      case 3:
        return o = n.stateNode, a = null, e !== null && (a = e.memoizedState.cache), n.memoizedState.cache !== a && (n.flags |= 2048), Di(dt), Ae(), o.pendingContext && (o.context = o.pendingContext, o.pendingContext = null), (e === null || e.child === null) && (zr(n) ? Pi(n) : e === null || e.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, lf())), Je(n), null;
      case 26:
        var c = n.type, f = n.memoizedState;
        return e === null ? (Pi(n), f !== null ? (Je(n), cy(n, f)) : (Je(n), Xf(
          n,
          c,
          null,
          a,
          o
        ))) : f ? f !== e.memoizedState ? (Pi(n), Je(n), cy(n, f)) : (Je(n), n.flags &= -16777217) : (e = e.memoizedProps, e !== a && Pi(n), Je(n), Xf(
          n,
          c,
          e,
          a,
          o
        )), null;
      case 27:
        if (hn(n), o = Lt.current, c = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== a && Pi(n);
        else {
          if (!a) {
            if (n.stateNode === null)
              throw Error(l(166));
            return Je(n), n.subtreeFlags &= -33554433, null;
          }
          e = ft.current, zr(n) ? Lh(n) : (e = Ox(c, a, o), n.stateNode = e, Pi(n));
        }
        return Je(n), n.subtreeFlags &= -33554433, null;
      case 5:
        if (hn(n), c = n.type, e !== null && n.stateNode != null)
          e.memoizedProps !== a && Pi(n);
        else {
          if (!a) {
            if (n.stateNode === null)
              throw Error(l(166));
            return Je(n), n.subtreeFlags &= -33554433, null;
          }
          if (f = ft.current, zr(n))
            Lh(n);
          else {
            var x = fa(
              Lt.current
            );
            switch (f) {
              case 1:
                f = x.createElementNS(
                  "http://www.w3.org/2000/svg",
                  c
                );
                break;
              case 2:
                f = x.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  c
                );
                break;
              default:
                switch (c) {
                  case "svg":
                    f = x.createElementNS(
                      "http://www.w3.org/2000/svg",
                      c
                    );
                    break;
                  case "math":
                    f = x.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      c
                    );
                    break;
                  case "script":
                    f = x.createElement("div"), f.innerHTML = "<script><\/script>", f = f.removeChild(
                      f.firstChild
                    );
                    break;
                  case "select":
                    f = typeof a.is == "string" ? x.createElement("select", {
                      is: a.is
                    }) : x.createElement("select"), a.multiple ? f.multiple = !0 : a.size && (f.size = a.size);
                    break;
                  default:
                    f = typeof a.is == "string" ? x.createElement(c, { is: a.is }) : x.createElement(c);
                }
            }
            f[Tt] = n, f[qt] = a;
            e: for (x = n.child; x !== null; ) {
              if (x.tag === 5 || x.tag === 6)
                f.appendChild(x.stateNode);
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
            n.stateNode = f;
            e: switch (Nt(f, c, a), c) {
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
        return Je(n), n.subtreeFlags &= -33554433, Xf(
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
          if (e = Lt.current, zr(n)) {
            if (e = n.stateNode, o = n.memoizedProps, a = null, c = Ct, c !== null)
              switch (c.tag) {
                case 27:
                case 5:
                  a = c.memoizedProps;
              }
            e[Tt] = n, e = !!(e.nodeValue === o || a !== null && a.suppressHydrationWarning === !0 || sx(e.nodeValue, o)), e || oo(n, !0);
          } else
            e = fa(e).createTextNode(
              a
            ), e[Tt] = n, n.stateNode = e;
        }
        return Je(n), null;
      case 31:
        if (o = n.memoizedState, e === null || e.memoizedState !== null) {
          if (a = zr(n), o !== null) {
            if (e === null) {
              if (!a) throw Error(l(318));
              if (e = n.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(l(557));
              e[Tt] = n;
            } else
              Ko(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            Je(n), e = !1;
          } else
            o = lf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), e = !0;
          if (!e)
            return n.flags & 256 ? (an(n), n) : (an(n), null);
          if ((n.flags & 128) !== 0)
            throw Error(l(558));
        }
        return Je(n), null;
      case 13:
        if (a = n.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (c = zr(n), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!c) throw Error(l(318));
              if (c = n.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(l(317));
              c[Tt] = n;
            } else
              Ko(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
            Je(n), c = !1;
          } else
            c = lf(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = c), c = !0;
          if (!c)
            return n.flags & 256 ? (an(n), n) : (an(n), null);
        }
        return an(n), (n.flags & 128) !== 0 ? (n.lanes = o, n) : (o = a !== null, e = e !== null && e.memoizedState !== null, o && (a = n.child, c = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (c = a.alternate.memoizedState.cachePool.pool), f = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (f = a.memoizedState.cachePool.pool), f !== c && (a.flags |= 2048)), o !== e && o && (n.child.flags |= 8192), ks(n, n.updateQueue), Je(n), null);
      case 4:
        return Ae(), e === null && Dd(n.stateNode.containerInfo), n.flags |= 67108864, Je(n), null;
      case 10:
        return Di(n.type), Je(n), null;
      case 19:
        if (bf(n), a = n.memoizedState, a === null) return Je(n), null;
        if (c = (n.flags & 128) !== 0, f = a.rendering, f === null)
          if (c) ea(a, !1);
          else {
            if (lt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = n.child; e !== null; ) {
                if (f = ws(e), f !== null) {
                  for (n.flags |= 128, ea(a, !1), e = f.updateQueue, n.updateQueue = e, ks(n, e), n.subtreeFlags = 0, e = o, o = n.child; o !== null; )
                    $h(o, e), o = o.sibling;
                  return Xl(
                    n,
                    Dt.current & 1 | 2
                  ), Pe && Mi(n, a.treeForkCount), n.child;
                }
                e = e.sibling;
              }
            a.tail !== null && tn() > Qs && (n.flags |= 128, c = !0, ea(a, !1), n.lanes = 4194304);
          }
        else {
          if (!c)
            if (e = ws(f), e !== null) {
              if (n.flags |= 128, c = !0, e = e.updateQueue, n.updateQueue = e, ks(n, e), ea(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !f.alternate && !Pe)
                return Je(n), null;
            } else
              2 * tn() - a.renderingStartTime > Qs && o !== 536870912 && (n.flags |= 128, c = !0, ea(a, !1), n.lanes = 4194304);
          a.isBackwards ? (f.sibling = n.child, n.child = f) : (e = a.last, e !== null ? e.sibling = f : n.child = f, a.last = f);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = tn(), e.sibling = null, f = Dt.current, f = c ? f & 1 | 2 : f & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !o || Pe ? Xl(n, f) : (o = f, Ee(Ot, n), Ee(Dt, o), Ut === null && (Ut = n)), Pe && Mi(n, a.treeForkCount), e;
        }
        return Je(n), null;
      case 22:
      case 23:
        return an(n), yf(), a = n.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (n.flags |= 8192) : a && (n.flags |= 8192), a ? (o & 536870912) !== 0 && (n.flags & 128) === 0 && (Je(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : Je(n), o = n.updateQueue, o !== null && ks(n, o.retryQueue), o = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (o = e.memoizedState.cachePool.pool), a = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (a = n.memoizedState.cachePool.pool), a !== o && (n.flags |= 2048), e !== null && we(Jo), null;
      case 24:
        return o = null, e !== null && (o = e.memoizedState.cache), n.memoizedState.cache !== o && (n.flags |= 2048), Di(dt), Je(n), null;
      case 25:
        return null;
      case 30:
        return n.flags |= 33554432, Je(n), null;
    }
    throw Error(l(156, n.tag));
  }
  function M1(e, n) {
    switch (of(n), n.tag) {
      case 1:
        return e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 3:
        return Di(dt), Ae(), e = n.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (n.flags = e & -65537 | 128, n) : null;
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
        return bf(n), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, e = n.memoizedState, e !== null && (e.rendering = null, e.tail = null), n.flags |= 4, n) : null;
      case 4:
        return Ae(), null;
      case 10:
        return Di(n.type), null;
      case 22:
      case 23:
        return an(n), yf(), e !== null && we(Jo), e = n.flags, e & 65536 ? (n.flags = e & -65537 | 128, n) : null;
      case 24:
        return Di(dt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function uy(e, n) {
    switch (of(n), n.tag) {
      case 3:
        Di(dt), Ae();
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
        bf(n);
        break;
      case 10:
        Di(n.type);
        break;
      case 22:
      case 23:
        an(n), yf(), e !== null && we(Jo);
        break;
      case 24:
        Di(dt);
    }
  }
  function ta(e, n) {
    try {
      var o = n.updateQueue, a = o !== null ? o.lastEffect : null;
      if (a !== null) {
        var c = a.next;
        o = c;
        do {
          if ((o.tag & e) === e) {
            a = void 0;
            var f = o.create, x = o.inst;
            a = f(), x.destroy = a;
          }
          o = o.next;
        } while (o !== c);
      }
    } catch (E) {
      qe(n, n.return, E);
    }
  }
  function mo(e, n, o) {
    try {
      var a = n.updateQueue, c = a !== null ? a.lastEffect : null;
      if (c !== null) {
        var f = c.next;
        a = f;
        do {
          if ((a.tag & e) === e) {
            var x = a.inst, E = x.destroy;
            if (E !== void 0) {
              x.destroy = void 0, c = n;
              var M = o, k = E;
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
        } while (a !== f);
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
        ev(n, o);
      } catch (a) {
        qe(e, e.return, a);
      }
    }
  }
  function dy(e, n, o) {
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
            var c = e.stateNode, f = Ri(e.memoizedProps, c);
            (c.ref === null || c.ref.name !== f) && (c.ref = xx(f)), a = c.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var x = new dn(e);
              v(
                e.child,
                !1,
                yE,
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
    } catch (E) {
      qe(e, n, E);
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
        Rx(
          e.stateNode,
          n[o]
        );
  }
  function py(e) {
    for (var n = e.return; n !== null && (Qf(n) && Rx(e.stateNode, n.stateNode), !Zf(n)); )
      n = n.return;
  }
  function na(e) {
    for (var n = e.return; n !== null && (Qf(n) && xE(e.stateNode, n.stateNode), !Zf(n)); )
      n = n.return;
  }
  function Zf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Qf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Jf(e) {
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
  function Wf(e, n, o) {
    try {
      var a = e.stateNode;
      eE(a, e.type, o, n), a[qt] = n;
    } catch (c) {
      qe(e, e.return, c);
    }
  }
  function my(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && So(e.type) || e.tag === 4;
  }
  function ed(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || my(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && So(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function td(e, n, o, a) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, n ? (o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o).insertBefore(c, n) : (n = o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o, n.appendChild(c), o = o._reactRootContainer, o != null || n.onclick !== null || (n.onclick = qn)), Hs(e, a), Ve = !0;
    else if (c !== 4 && (c === 27 && (Hs(e, a), a = null, So(e.type) && (o = e.stateNode, n = null)), e = e.child, e !== null))
      for (td(
        e,
        n,
        o,
        a
      ), e = e.sibling; e !== null; )
        td(
          e,
          n,
          o,
          a
        ), e = e.sibling;
  }
  function Ls(e, n, o, a) {
    var c = e.tag;
    if (c === 5 || c === 6)
      c = e.stateNode, n ? o.insertBefore(c, n) : o.appendChild(c), Hs(e, a), Ve = !0;
    else if (c !== 4 && (c === 27 && (Hs(e, a), a = null, So(e.type) && (o = e.stateNode)), e = e.child, e !== null))
      for (Ls(
        e,
        n,
        o,
        a
      ), e = e.sibling; e !== null; )
        Ls(
          e,
          n,
          o,
          a
        ), e = e.sibling;
  }
  function gy(e) {
    var n = e.stateNode, o = e.memoizedProps;
    try {
      for (var a = e.type, c = n.attributes; c.length; )
        n.removeAttributeNode(c[0]);
      Nt(n, a, o), n[Tt] = e, n[qt] = o;
    } catch (f) {
      qe(e, e.return, f);
    }
  }
  var Vs = !1, sn = null;
  function hy(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Vs = !0);
  }
  var Zn = null;
  function vy() {
    var e = Zn;
    return Zn = null, e;
  }
  var Yt = 0;
  function Br(e, n, o, a, c) {
    return Yt = 0, yy(
      e.child,
      n,
      o,
      a,
      c
    );
  }
  function yy(e, n, o, a, c) {
    for (var f = !1; e !== null; ) {
      if (e.tag === 5) {
        var x = e.stateNode;
        if (a !== null) {
          var E = Ud(x);
          a.push(E), E.view && (f = !0);
        } else
          f || Ud(x).view && (f = !0);
        Vs = !0, vx(
          x,
          Yt === 0 ? n : n + "_" + Yt,
          o
        ), Yt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c || yy(
        e.child,
        n,
        o,
        a,
        c
      ) && (f = !0));
      e = e.sibling;
    }
    return f;
  }
  function Qn(e, n) {
    for (; e !== null; )
      e.tag === 5 ? yx(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || Qn(
        e.child,
        n
      )), e = e.sibling;
  }
  function Bs(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Bs(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var n = e.memoizedProps;
          if (n.name == null || n.name === "auto")
            throw Error(l(544));
          var o = n.name;
          n = Ei(n.default, n.share), n !== "none" && (Br(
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
  function nd(e, n) {
    if (e.tag === 30) {
      var o = e.stateNode, a = e.memoizedProps, c = Ri(a, o), f = Ei(
        a.default,
        o.paired ? a.share : a.enter
      );
      f !== "none" ? Br(e, c, f, null, !1) ? (Bs(e), o.paired || n || Qr(e, a.onEnter)) : Qn(e.child, !1) : Bs(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        nd(e, n), e = e.sibling;
    else Bs(e);
  }
  function id(e) {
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
                  var f = Ei(
                    o.default,
                    o.share
                  );
                  if (f !== "none" && (Br(
                    e,
                    a,
                    f,
                    null,
                    !1
                  ) ? (f = e.stateNode, c.paired = f, f.paired = c, Qr(e, o.onShare)) : Qn(e.child, !1)), n.delete(a), n.size === 0) break;
                }
              }
            }
            id(e);
          }
          e = e.sibling;
        }
    }
  }
  function od(e) {
    if (e.tag === 30) {
      var n = e.memoizedProps, o = Ri(n, e.stateNode), a = sn !== null ? sn.get(o) : void 0, c = Ei(
        n.default,
        a !== void 0 ? n.share : n.exit
      );
      c !== "none" && (Br(e, o, c, null, !1) ? a !== void 0 ? (c = e.stateNode, a.paired = c, c.paired = a, sn.delete(o), Qr(e, n.onShare)) : Qr(e, n.onExit) : Qn(e.child, !1)), sn !== null && id(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        od(e), e = e.sibling;
    else
      sn !== null && id(e);
  }
  function xy(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, o = Ri(n, e.stateNode);
        n = Ei(n.default, n.update), e.flags &= -5, n !== "none" && Br(
          e,
          o,
          n,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && xy(e);
      e = e.sibling;
    }
  }
  function rd(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var n = e.stateNode;
            n.paired !== null && (n.paired = null, Qn(e.child, !1));
          }
          rd(e);
        }
        e = e.sibling;
      }
  }
  function Gs(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Qn(e.child, !1), rd(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Gs(e), e = e.sibling;
    else rd(e);
  }
  function by(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Qn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && by(e), e = e.sibling;
  }
  function ld(e, n, o, a, c, f, x) {
    for (var E = !1; n !== null; ) {
      if (n.tag === 5) {
        var M = n.stateNode;
        if (f !== null && Yt < f.length) {
          var k = f[Yt], B = Ud(M);
          (k.view || B.view) && (E = !0);
          var Q;
          if (Q = (e.flags & 4) === 0)
            if (B.clip) Q = !0;
            else {
              Q = k.rect;
              var I = B.rect;
              Q = Q.y !== I.y || Q.x !== I.x || Q.height !== I.height || Q.width !== I.width;
            }
          Q && (e.flags |= 4), B.abs ? B = !k.abs : (k = k.rect, B = B.rect, B = k.height !== B.height || k.width !== B.width), B && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && vx(
          M,
          Yt === 0 ? o : o + "_" + Yt,
          c
        ), E && (e.flags & 4) !== 0 || (Zn === null && (Zn = []), Zn.push(
          M,
          Yt === 0 ? a : a + "_" + Yt,
          n.memoizedProps
        )), Yt++;
      } else (n.tag !== 22 || n.memoizedState === null) && (n.tag === 30 && x ? e.flags |= n.flags & 32 : ld(
        e,
        n.child,
        o,
        a,
        c,
        f,
        x
      ) && (E = !0));
      n = n.sibling;
    }
    return E;
  }
  function Sy(e, n) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var o = e.memoizedProps, a = e.stateNode, c = Ri(o, a), f = Ei(o.default, o.update), x;
        x = e.memoizedState, e.memoizedState = null, a = e;
        var E = e.child;
        Yt = 0, c = ld(
          a,
          E,
          c,
          c,
          f,
          x,
          !1
        ), (e.flags & 4) !== 0 && c && Qr(e, o.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Sy(e);
      e = e.sibling;
    }
  }
  var _t = !1, Ge = !1, Jn = !1, ad = !1, Cy = typeof WeakSet == "function" ? WeakSet : Set, wt = null, Wn = !1, ia = !1, Fs = !1, sd = !1;
  function O1(e, n, o) {
    if (e = e.containerInfo, jd = al, e = Eh(e), Ku(e)) {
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
            var f = c.anchorOffset, x = c.focusNode;
            c = c.focusOffset;
            try {
              a.nodeType, x.nodeType;
            } catch {
              a = null;
              break e;
            }
            var E = 0, M = -1, k = -1, B = 0, Q = 0, I = e, V = null;
            t: for (; ; ) {
              for (var fe; I !== a || f !== 0 && I.nodeType !== 3 || (M = E + f), I !== x || c !== 0 && I.nodeType !== 3 || (k = E + c), I.nodeType === 3 && (E += I.nodeValue.length), (fe = I.firstChild) !== null; )
                V = I, I = fe;
              for (; ; ) {
                if (I === e) break t;
                if (V === a && ++B === f && (M = E), V === x && ++Q === c && (k = E), (fe = I.nextSibling) !== null) break;
                I = V, V = I.parentNode;
              }
              I = fe;
            }
            a = M === -1 || k === -1 ? null : { start: M, end: k };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Pd = { focusedElem: e, selectionRange: a }, al = !1, o = (o & 335544064) === o, wt = n, n = o ? 9270 : 1024; wt !== null; ) {
      if (e = wt, o && (a = e.deletions, a !== null))
        for (f = 0; f < a.length; f++)
          o && od(a[f]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        o && hy(e), qs(o);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && o && od(a), qs(o);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            o && hy(e), qs(o);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & n) !== 0 && a !== null ? (a.return = e, wt = a) : (o && xy(e), qs(o));
      }
    }
    sn = null;
  }
  function qs(e) {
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
            var f = n.stateNode;
            try {
              var x = ir(
                n.type,
                c
              );
              o = f.getSnapshotBeforeUpdate(
                x,
                a
              ), f.__reactInternalSnapshotBeforeUpdate = o;
            } catch (E) {
              qe(n, n.return, E);
            }
          }
          break;
        case 3:
          if ((c & 1024) !== 0) {
            if (a = n.stateNode.containerInfo, o = a.nodeType, o === 9)
              Ld(a);
            else if (o === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ld(a);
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
          ), c = n.memoizedProps, c = Ei(c.default, c.update), c !== "none" && Br(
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
  function _y(e, n, o) {
    var a = o.flags;
    switch (o.tag) {
      case 0:
      case 11:
      case 15:
        ei(e, o), a & 4 && ta(5, o);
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
            ev(e, n);
          } catch (x) {
            qe(o, o.return, x);
          }
        }
        break;
      case 27:
        n === null && a & 4 && gy(o);
      case 26:
      case 5:
        ei(e, o), n === null && a & 4 && Jf(o), a & 512 && Xn(o, o.return);
        break;
      case 12:
        ei(e, o);
        break;
      case 31:
        ei(e, o), a & 4 && Ty(e, o);
        break;
      case 13:
        ei(e, o), a & 4 && My(e, o), a & 64 && (e = o.memoizedState, e !== null && (e = e.dehydrated, e !== null && (o = L1.bind(
          null,
          o
        ), CE(e, o))));
        break;
      case 22:
        if (a = o.memoizedState !== null || _t, !a) {
          var f = n !== null && n.memoizedState !== null || Ge;
          n = _t, c = Ge, _t = a, (Ge = f) && !c ? (a = 2, (o.subtreeFlags & 8772) !== 0 && (a |= 1), kn(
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
  function cd(e, n) {
    for (e = e.child; e !== null; )
      wy(e, n), e = e.sibling;
  }
  function wy(e, n) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var o = e.stateNode;
          if (n) {
            var a = o.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var c = e.stateNode, f = e.memoizedProps.style, x = f != null && f.hasOwnProperty("display") ? f.display : null;
            c.style.display = x == null || typeof x == "boolean" ? "" : ("" + x).trim();
          }
        } catch (M) {
          qe(e, e.return, M);
        }
        ud(e, n);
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
          var E = e.stateNode;
          n ? hx(E, !0) : hx(e.stateNode, !1);
        } catch (M) {
          qe(e, e.return, M);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && cd(e, n);
        break;
      default:
        cd(e, n);
    }
  }
  function ud(e, n) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var o = e, a = n;
          switch (o.tag) {
            case 4:
              wy(o, a);
              break e;
            case 22:
              o.memoizedState === null && ud(o, a);
              break e;
            default:
              ud(o, a);
          }
        }
        e = e.sibling;
      }
  }
  function Ry(e) {
    var n = e.alternate;
    n !== null && (e.alternate = null, Ry(n)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (n = e.stateNode, n !== null && Qa(n)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var et = null, Xt = !1;
  function In(e, n, o) {
    for (o = o.child; o !== null; )
      Ey(e, n, o), o = o.sibling;
  }
  function Ey(e, n, o) {
    if (nn && typeof nn.onCommitFiberUnmount == "function")
      try {
        nn.onCommitFiberUnmount(El, o);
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
        Ge || At(o, n), na(o);
        var a = et, c = Xt;
        So(o.type) && (et = o.stateNode, Xt = !1), In(
          e,
          n,
          o
        ), Dx(
          o.stateNode,
          o.type,
          o.memoizedProps
        ), et = a, Xt = c;
        break;
      case 5:
        Ge || At(o, n), na(o);
      case 6:
        if (o.tag === 6 && na(o), a = et, c = Xt, et = null, In(
          e,
          n,
          o
        ), et = a, Xt = c, et !== null)
          if (Xt)
            try {
              (et.nodeType === 9 ? et.body : et.nodeName === "HTML" ? et.ownerDocument.body : et).removeChild(o.stateNode), Ve = !0;
            } catch (f) {
              qe(
                o,
                n,
                f
              );
            }
          else
            try {
              et.removeChild(o.stateNode), Ve = !0;
            } catch (f) {
              qe(
                o,
                n,
                f
              );
            }
        break;
      case 18:
        et !== null && (Xt ? (e = et, gx(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          o.stateNode
        ), sl(e)) : gx(et, o.stateNode));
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
        Ge || (At(o, n), a = o.stateNode, typeof a.componentWillUnmount == "function" && dy(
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
  function Ty(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        sl(e);
      } catch (o) {
        qe(n, n.return, o);
      }
    }
  }
  function My(e, n) {
    if (n.memoizedState === null && (e = n.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        sl(e);
      } catch (o) {
        qe(n, n.return, o);
      }
  }
  function D1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var n = e.stateNode;
        return n === null && (n = e.stateNode = new Cy()), n;
      case 22:
        return e = e.stateNode, n = e._retryCache, n === null && (n = e._retryCache = new Cy()), n;
      default:
        throw Error(l(435, e.tag));
    }
  }
  function Ks(e, n) {
    var o = D1(e);
    n.forEach(function(a) {
      if (!o.has(a)) {
        o.add(a);
        var c = V1.bind(null, e, a);
        a.then(c, c);
      }
    });
  }
  function Gt(e, n, o) {
    var a = n.deletions;
    if (a !== null)
      for (var c = 0; c < a.length; c++) {
        var f = a[c], x = e, E = n, M = E;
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
        Ey(x, E, f), et = null, Xt = !1, x = f.alternate, x !== null && (x.return = null), f.return = null;
      }
    if (n.subtreeFlags & 13886)
      for (n = n.child; n !== null; )
        Oy(n, e, o), n = n.sibling;
  }
  var Un = null;
  function Oy(e, n, o) {
    var a = e.alternate, c = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (c & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var f = 0; f < a.length; f++) {
            var x = a[f];
            x.ref.impl = x.nextImpl;
          }
        Gt(n, e, o), Ft(e), c & 4 && (mo(3, e, e.return), ta(3, e), mo(5, e, e.return));
        break;
      case 1:
        Gt(n, e, o), Ft(e), c & 512 && (Ge || a === null || At(a, a.return)), c & 64 && _t && (e = e.updateQueue, e !== null && (n = e.callbacks, n !== null && (o = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = o === null ? n : o.concat(n))));
        break;
      case 26:
        if (f = Un, Gt(n, e, o), Ft(e), c & 512 && (Ge || a === null || At(a, a.return)), c & 4)
          if (c = a !== null ? a.memoizedState : null, o = e.memoizedState, a === null)
            if (o === null)
              if (e.stateNode === null)
                if (_t)
                  e.stateNode = dx(
                    e.type,
                    e.memoizedProps,
                    n.containerInfo,
                    e
                  );
                else {
                  e: {
                    n = e.type, o = e.memoizedProps, c = f.ownerDocument || f;
                    t: switch (n) {
                      case "title":
                        a = c.getElementsByTagName("title")[0], (!a || a[Ol] || a[Tt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = c.createElement(n), c.head.insertBefore(
                          a,
                          c.querySelector("head > title")
                        )), Nt(a, n, o), a[Tt] = e, St(a), n = a;
                        break e;
                      case "link":
                        if (f = $x(
                          "link",
                          "href",
                          c
                        ).get(n + (o.href || ""))) {
                          for (x = 0; x < f.length; x++)
                            if (a = f[x], a.getAttribute("href") === (o.href == null || o.href === "" ? null : o.href) && a.getAttribute("rel") === (o.rel == null ? null : o.rel) && a.getAttribute("title") === (o.title == null ? null : o.title) && a.getAttribute("crossorigin") === (o.crossOrigin == null ? null : o.crossOrigin)) {
                              f.splice(x, 1);
                              break t;
                            }
                        }
                        a = c.createElement(n), Nt(a, n, o), c.head.appendChild(a);
                        break;
                      case "meta":
                        if (f = $x(
                          "meta",
                          "content",
                          c
                        ).get(n + (o.content || ""))) {
                          for (x = 0; x < f.length; x++)
                            if (a = f[x], a.getAttribute("content") === (o.content == null ? null : "" + o.content) && a.getAttribute("name") === (o.name == null ? null : o.name) && a.getAttribute("property") === (o.property == null ? null : o.property) && a.getAttribute("http-equiv") === (o.httpEquiv == null ? null : o.httpEquiv) && a.getAttribute("charset") === (o.charSet == null ? null : o.charSet)) {
                              f.splice(x, 1);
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
                _t || Yd(f, e.type, e.stateNode);
            else
              e.stateNode = zx(
                f,
                o,
                e.memoizedProps
              );
          else
            c !== o ? (c === null ? (n = a.stateNode, n === null || Ge || n.parentNode.removeChild(n)) : c.count--, o === null ? _t || Yd(f, e.type, e.stateNode) : zx(f, o, e.memoizedProps)) : o === null && e.stateNode !== null && Wf(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Gt(n, e, o), Ft(e), c & 512 && (Ge || a === null || At(a, a.return)), a !== null && c & 4 && Wf(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (f = Jn, Jn = !1, Gt(n, e, o), Jn = f, Ft(e), c & 512 && (Ge || a === null || At(a, a.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            Rr(n, ""), Ve = !0;
          } catch (B) {
            qe(e, e.return, B);
          }
        }
        c & 4 && e.stateNode != null && (n = e.memoizedProps, Wf(
          e,
          n,
          a !== null ? a.memoizedProps : n
        )), c & 1024 && (ad = !0);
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
        if (Ve = !1, sc = null, f = Un, Un = da(n.containerInfo), Gt(n, e, o), Un = f, Ft(e), c & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            sl(n.containerInfo);
          } catch (B) {
            qe(e, e.return, B);
          }
        ad && (ad = !1, Dy(e)), Ve = !1;
        break;
      case 4:
        c = Jn, Jn = _t, a = Zg(), f = Un, Un = da(
          e.stateNode.containerInfo
        ), Gt(n, e, o), Ft(e), Un = f, Ve && ia && (Fs = !0), Ve = a, Jn = c;
        break;
      case 12:
        Gt(n, e, o), Ft(e);
        break;
      case 31:
        Gt(n, e, o), Ft(e), c & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Ks(e, n)));
        break;
      case 13:
        Gt(n, e, o), Ft(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Zs = tn()), c & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Ks(e, n)));
        break;
      case 22:
        f = e.memoizedState !== null, x = a !== null && a.memoizedState !== null;
        var E = _t, M = Ge, k = Jn;
        _t = E || f, Jn = k || f, Ge = M || x, Gt(n, e, o), Ge = M, Jn = k, _t = E, Ft(e), c & 8192 && (n = e.stateNode, n._visibility = f ? n._visibility & -2 : n._visibility | 1, !f || a === null || x || _t || Ge || (n = x || Ge, o = _t, a = Ge, _t = f || _t, Ge = n, go(e, 2), _t = o, Ge = a), !f && Jn || cd(e, f)), c & 4 && (n = e.updateQueue, n !== null && (o = n.retryQueue, o !== null && (n.retryQueue = null, Ks(e, o))));
        break;
      case 19:
        Gt(n, e, o), Ft(e), c & 4 && (n = e.updateQueue, n !== null && (e.updateQueue = null, Ks(e, n)));
        break;
      case 30:
        c & 512 && (Ge || a === null || At(a, a.return)), c = Zg(), f = ia, x = (o & 335544064) === o, E = e.memoizedProps, ia = x && Ei(
          E.default,
          E.update
        ) !== "none", Gt(n, e, o), Ft(e), x && a !== null && Ve && (e.flags |= 4), ia = f, Ve = c;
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
          if (my(a)) {
            o = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var c = e.return; c !== null; ) {
          if (Qf(c)) {
            var f = c.stateNode;
            a === null ? a = [f] : a.push(f);
          }
          if (Zf(c)) break;
          c = c.return;
        }
        var x = a;
        if (o == null) throw Error(l(160));
        switch (o.tag) {
          case 27:
            var E = o.stateNode, M = ed(e);
            Ls(
              e,
              M,
              E,
              x
            );
            break;
          case 5:
            var k = o.stateNode;
            o.flags & 32 && (Rr(k, ""), o.flags &= -33);
            var B = ed(e);
            Ls(
              e,
              B,
              k,
              x
            );
            break;
          case 3:
          case 4:
            var Q = o.stateNode.containerInfo, I = ed(e);
            td(
              e,
              I,
              Q,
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
  function Dy(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var n = e;
        Dy(n), n.tag === 5 && n.flags & 1024 && (n = n.stateNode, al = !0, n.reset(), al = !1), e = e.sibling;
      }
  }
  function Gr(e, n) {
    if (n.subtreeFlags & 9270)
      for (n = n.child; n !== null; )
        Ay(n, e), n = n.sibling;
    else Sy(n);
  }
  function Ay(e, n) {
    var o = e.alternate;
    if (o === null) nd(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (sd = Wn = !1, vy(), Gr(n, e), !Wn && !Fs) {
            if (e = Zn, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                o = e[a];
                var c = e[a + 1];
                yx(o, e[a + 2]), o = o.ownerDocument.documentElement, o !== null && o.animate(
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
            )), sd = !0;
          }
          Zn = null;
          break;
        case 5:
          Gr(n, e);
          break;
        case 4:
          a = Wn, Wn = !1, Gr(n, e), Wn && (Fs = !0), Wn = a;
          break;
        case 22:
          e.memoizedState === null && (o.memoizedState !== null ? nd(e, !1) : Gr(n, e));
          break;
        case 30:
          a = Wn, c = vy(), Wn = !1, Gr(n, e), Wn && (e.flags |= 4);
          var f = e.memoizedProps, x = e.stateNode;
          n = Ri(f, x), x = Ri(o.memoizedProps, x);
          var E = Ei(f.default, f.update);
          E === "none" ? n = !1 : (f = o.memoizedState, o.memoizedState = null, o = e.child, Yt = 0, n = ld(
            e,
            o,
            n,
            x,
            E,
            f,
            !0
          ), Yt !== (f === null ? 0 : f.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && n ? (Qr(
            e,
            e.memoizedProps.onUpdate
          ), Zn = c) : c !== null && (c.push.apply(c, Zn), Zn = c), Wn = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Gr(n, e);
      }
  }
  function ei(e, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; )
        _y(e, n.alternate, n), n = n.sibling;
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
          typeof c.componentWillUnmount == "function" && dy(
            o,
            o.return,
            c
          ), go(
            o,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Dx(
            o.stateNode,
            o.type,
            o.memoizedProps
          );
        case 5:
          At(o, o.return), o.tag !== 5 && o.tag !== 27 || na(o), go(
            o,
            a
          );
          break;
        case 6:
          na(o);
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
      var a = n.alternate, c = e, f = n, x = f.flags, E = (o & 1) !== 0;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          kn(
            c,
            f,
            o
          ), ta(4, f);
          break;
        case 1:
          if (kn(
            c,
            f,
            o
          ), a = f, c = a.stateNode, typeof c.componentDidMount == "function")
            try {
              c.componentDidMount();
            } catch (B) {
              qe(a, a.return, B);
            }
          if (a = f, c = a.updateQueue, c !== null) {
            var M = a.stateNode;
            try {
              var k = c.shared.hiddenCallbacks;
              if (k !== null)
                for (c.shared.hiddenCallbacks = null, c = 0; c < k.length; c++)
                  Wh(k[c], M);
            } catch (B) {
              qe(a, a.return, B);
            }
          }
          E && x & 64 && fy(f), Xn(f, f.return);
          break;
        case 27:
          (o & 2) !== 0 && gy(f);
        case 5:
          f.tag !== 5 && f.tag !== 27 || py(f), kn(
            c,
            f,
            o
          ), E && a === null && x & 4 && Jf(f), Xn(f, f.return);
          break;
        case 6:
          py(f);
          break;
        case 26:
          M = f.stateNode, f.memoizedState !== null || M === null || _t || Yd(
            da(M.ownerDocument),
            f.type,
            M
          ), kn(
            c,
            f,
            o
          ), E && a === null && x & 4 && Jf(f), Xn(f, f.return);
          break;
        case 12:
          kn(
            c,
            f,
            o
          );
          break;
        case 31:
          kn(
            c,
            f,
            o
          ), E && x & 4 && Ty(c, f);
          break;
        case 13:
          kn(
            c,
            f,
            o
          ), E && x & 4 && My(c, f);
          break;
        case 22:
          f.memoizedState === null && kn(
            c,
            f,
            o
          ), Xn(f, f.return);
          break;
        case 30:
          kn(
            c,
            f,
            o
          ), Xn(f, f.return);
          break;
        case 7:
          Xn(f, f.return);
        default:
          kn(
            c,
            f,
            o
          );
      }
      n = n.sibling;
    }
  }
  function fd(e, n) {
    var o = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (o = e.memoizedState.cachePool.pool), e = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (e = n.memoizedState.cachePool.pool), e !== o && (e != null && e.refCount++, o != null && Vl(o));
  }
  function dd(e, n) {
    e = null, n.alternate !== null && (e = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== e && (n.refCount++, e != null && Vl(e));
  }
  function _n(e, n, o, a) {
    var c = (o & 335544064) === o;
    if (n.subtreeFlags & (c ? 10262 : 10256))
      for (n = n.child; n !== null; )
        Ny(
          e,
          n,
          o,
          a
        ), n = n.sibling;
    else c && by(n);
  }
  function Ny(e, n, o, a) {
    var c = (o & 335544064) === o;
    c && n.alternate === null && n.return !== null && n.return.alternate !== null && Gs(n);
    var f = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        _n(
          e,
          n,
          o,
          a
        ), f & 2048 && ta(9, n);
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
        ), c && sd && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), f & 2048 && (f = null, n.alternate !== null && (f = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== f && (n.refCount++, f != null && Vl(f)));
        break;
      case 12:
        if (f & 2048) {
          _n(
            e,
            n,
            o,
            a
          ), f = n.stateNode;
          try {
            var x = n.memoizedProps, E = x.id, M = x.onPostCommit;
            typeof M == "function" && M(
              E,
              n.alternate === null ? "mount" : "update",
              f.passiveEffectDuration,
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
        x = n.stateNode, E = n.alternate, n.memoizedState !== null ? (c && E !== null && E.memoizedState === null && Gs(E), x._visibility & 2 ? _n(
          e,
          n,
          o,
          a
        ) : oa(
          e,
          n
        )) : (c && E !== null && E.memoizedState !== null && Gs(n), x._visibility & 2 ? _n(
          e,
          n,
          o,
          a
        ) : (x._visibility |= 2, Fr(
          e,
          n,
          o,
          a,
          (n.subtreeFlags & 10256) !== 0 || !1
        ))), f & 2048 && fd(E, n);
        break;
      case 24:
        _n(
          e,
          n,
          o,
          a
        ), f & 2048 && dd(n.alternate, n);
        break;
      case 30:
        c && (f = n.alternate, f !== null && (Qn(f.child, !0), Qn(n.child, !0))), _n(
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
  function Fr(e, n, o, a, c) {
    for (c = c && ((n.subtreeFlags & 10256) !== 0 || !1), n = n.child; n !== null; ) {
      var f = e, x = n, E = o, M = a, k = x.flags;
      switch (x.tag) {
        case 0:
        case 11:
        case 15:
          Fr(
            f,
            x,
            E,
            M,
            c
          ), ta(8, x);
          break;
        case 23:
          break;
        case 22:
          var B = x.stateNode;
          x.memoizedState !== null ? B._visibility & 2 ? Fr(
            f,
            x,
            E,
            M,
            c
          ) : oa(
            f,
            x
          ) : (B._visibility |= 2, Fr(
            f,
            x,
            E,
            M,
            c
          )), c && k & 2048 && fd(
            x.alternate,
            x
          );
          break;
        case 24:
          Fr(
            f,
            x,
            E,
            M,
            c
          ), c && k & 2048 && dd(x.alternate, x);
          break;
        default:
          Fr(
            f,
            x,
            E,
            M,
            c
          );
      }
      n = n.sibling;
    }
  }
  function oa(e, n) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) {
        var o = e, a = n, c = a.flags;
        switch (a.tag) {
          case 22:
            oa(o, a), c & 2048 && fd(
              a.alternate,
              a
            );
            break;
          case 24:
            oa(o, a), c & 2048 && dd(a.alternate, a);
            break;
          default:
            oa(o, a);
        }
        n = n.sibling;
      }
  }
  var or = 8192;
  function rr(e, n, o) {
    if (e.subtreeFlags & or)
      for (e = e.child; e !== null; )
        jy(
          e,
          n,
          o
        ), e = e.sibling;
  }
  function jy(e, n, o) {
    switch (e.tag) {
      case 26:
        rr(
          e,
          n,
          o
        ), e.flags & or && (e.memoizedState !== null ? $E(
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
        Un = da(e.stateNode.containerInfo), rr(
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
  function Py(e) {
    var n = e.alternate;
    if (n !== null && (e = n.child, e !== null)) {
      n.child = null;
      do
        n = e.sibling, e.sibling = null, e = n;
      while (e !== null);
    }
  }
  function ra(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var o = 0; o < n.length; o++) {
          var a = n[o];
          wt = a, $y(
            a,
            e
          );
        }
      Py(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        zy(e), e = e.sibling;
  }
  function zy(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ra(e), e.flags & 2048 && mo(9, e, e.return);
        break;
      case 3:
        ra(e);
        break;
      case 12:
        ra(e);
        break;
      case 22:
        var n = e.stateNode;
        e.memoizedState !== null && n._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (n._visibility &= -3, Ys(e)) : ra(e);
        break;
      default:
        ra(e);
    }
  }
  function Ys(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var o = 0; o < n.length; o++) {
          var a = n[o];
          wt = a, $y(
            a,
            e
          );
        }
      Py(e);
    }
    for (e = e.child; e !== null; ) {
      switch (n = e, n.tag) {
        case 0:
        case 11:
        case 15:
          mo(8, n, n.return), Ys(n);
          break;
        case 22:
          o = n.stateNode, o._visibility & 2 && (o._visibility &= -3, Ys(n));
          break;
        default:
          Ys(n);
      }
      e = e.sibling;
    }
  }
  function $y(e, n) {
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
          Vl(o.memoizedState.cache);
      }
      if (a = o.child, a !== null) a.return = o, wt = a;
      else
        e: for (o = e; wt !== null; ) {
          a = wt;
          var c = a.sibling, f = a.return;
          if (Ry(a), a === o) {
            wt = null;
            break e;
          }
          if (c !== null) {
            c.return = f, wt = c;
            break e;
          }
          wt = f;
        }
    }
  }
  var A1 = {
    getCacheForType: function(e) {
      var n = Mt(dt), o = n.data.get(e);
      return o === void 0 && (o = e(), n.data.set(e, o)), o;
    },
    cacheSignal: function() {
      return Mt(dt).controller.signal;
    }
  }, N1 = typeof WeakMap == "function" ? WeakMap : Map, Be = 0, Ze = null, $e = null, ke = 0, Fe = 0, cn = null, ho = !1, qr = !1, pd = !1, zi = 0, lt = 0, vo = 0, lr = 0, Xs = 0, un = 0, Kr = 0, la = null, Zt = null, md = !1, Zs = 0, Iy = 0, Qs = 1 / 0, Js = null, yo = null, nt = 0, Hn = null, ar = null, ti = 0, gd = 0, hd = null, Uy = null, Yr = null, Xr = null, Zr = null, aa = 0, Ws = null;
  function fn() {
    return (Be & 2) !== 0 && ke !== 0 ? ke & -ke : se.T !== null ? Ed() : Lg();
  }
  function ky() {
    if (un === 0)
      if ((ke & 536870912) === 0 || Pe) {
        var e = Ka;
        Ka <<= 1, (Ka & 3932160) === 0 && (Ka = 262144), un = e;
      } else un = 536870912;
    return e = Ot.current, e !== null && (e.flags |= 32), un;
  }
  function Qr(e, n) {
    if (n != null) {
      var o = e.stateNode, a = o.ref;
      a === null && (a = o.ref = xx(
        Ri(e.memoizedProps, o)
      )), Xr === null && (Xr = []), Xr.push(n.bind(null, a));
    }
  }
  function Qt(e, n, o) {
    (e === Ze && (Fe === 2 || Fe === 9) || e.cancelPendingCommit !== null) && (Jr(e, 0), xo(
      e,
      ke,
      un,
      !1
    )), Ml(e, o), ((Be & 2) === 0 || e !== Ze) && (e === Ze && ((Be & 2) === 0 && (lr |= o), lt === 4 && xo(
      e,
      ke,
      un,
      !1
    )), ni(e));
  }
  function Hy(e, n, o) {
    if ((Be & 6) !== 0) throw Error(l(327));
    var a = !o && (n & 127) === 0 && (n & e.expiredLanes) === 0 || Tl(e, n), c = a ? z1(e, n) : yd(e, n, !0), f = a;
    do {
      if (c === 0) {
        qr && !a && xo(e, n, 0, !1);
        break;
      } else {
        if (o = e.current.alternate, f && !j1(o)) {
          c = yd(e, n, !1), f = !1;
          continue;
        }
        if (c === 2) {
          if (f = n, e.errorRecoveryDisabledLanes & f)
            var x = 0;
          else
            x = e.pendingLanes & -536870913, x = x !== 0 ? x : x & 536870912 ? 536870912 : 0;
          if (x !== 0) {
            n = x;
            e: {
              var E = e;
              c = la;
              var M = E.current.memoizedState.isDehydrated;
              if (M && (Jr(E, x).flags |= 256), x = yd(
                E,
                x,
                !1
              ), x !== 2 && x !== 6) {
                if (pd && !M) {
                  E.errorRecoveryDisabledLanes |= f, lr |= f, c = 4;
                  break e;
                }
                f = Zt, Zt = c, f !== null && (Zt === null ? Zt = f : Zt.push.apply(
                  Zt,
                  f
                ));
              }
              c = x;
            }
            if (f = !1, c !== 2) continue;
          }
        }
        if (c === 1) {
          Jr(e, 0), xo(e, n, 0, !0);
          break;
        }
        e: {
          switch (a = e, f = c, f) {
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
          if ((n & 62914560) === n && (c = Zs + 300 - tn(), 10 < c)) {
            if (xo(
              a,
              n,
              un,
              !ho
            ), Xa(a, 0, !0) !== 0) break e;
            ti = n, a.timeoutHandle = Id(
              Ly.bind(
                null,
                a,
                o,
                Zt,
                Js,
                md,
                n,
                un,
                lr,
                Kr,
                ho,
                f,
                "Throttled",
                -0,
                0
              ),
              c
            );
            break e;
          }
          Ly(
            a,
            o,
            Zt,
            Js,
            md,
            n,
            un,
            lr,
            Kr,
            ho,
            f,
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
  function Ly(e, n, o, a, c, f, x, E, M, k, B, Q, I, V) {
    e.timeoutHandle = -1;
    var fe = n.subtreeFlags, xe = (f & 335544064) === f;
    if (Q = null, (xe || fe & 8192 || (fe & 16785408) === 16785408) && (Q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: qn
    }, sn = null, jy(
      n,
      f,
      Q
    ), xe && (fe = Q, xe = e.containerInfo, xe = (xe.nodeType === 9 ? xe : xe.ownerDocument).__reactViewTransition, xe != null && (fe.count++, fe.waitingForViewTransition = !0, fe = ga.bind(fe), xe.finished.then(fe, fe))), fe = (f & 62914560) === f ? Zs - tn() : (f & 4194048) === f ? Iy - tn() : 0, fe = IE(
      Q,
      fe
    ), fe !== null)) {
      ti = f, e.cancelPendingCommit = fe(
        Xy.bind(
          null,
          e,
          n,
          f,
          o,
          a,
          c,
          x,
          E,
          M,
          k,
          B,
          Q,
          null,
          I,
          V
        )
      ), xo(e, f, x, !k);
      return;
    }
    Xy(
      e,
      n,
      f,
      o,
      a,
      c,
      x,
      E,
      M,
      k,
      B,
      Q
    );
  }
  function j1(e) {
    for (var n = e; ; ) {
      var o = n.tag;
      if ((o === 0 || o === 11 || o === 15) && n.flags & 16384 && (o = n.updateQueue, o !== null && (o = o.stores, o !== null)))
        for (var a = 0; a < o.length; a++) {
          var c = o[a], f = c.getSnapshot;
          c = c.value;
          try {
            if (!ln(f(), c)) return !1;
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
    n = $g(e, n), n &= ~Xs, n &= ~lr, e.suspendedLanes |= n, e.pingedLanes &= ~n, a && (e.warmLanes |= n), a = e.expirationTimes;
    for (var c = n; 0 < c; ) {
      var f = 31 - on(c), x = 1 << f;
      a[f] = -1, c &= ~x;
    }
    o !== 0 && Ug(e, o, n);
  }
  function ec() {
    return (Be & 6) === 0 ? (sa(0), !1) : !0;
  }
  function vd() {
    if ($e !== null) {
      if (Fe === 0)
        var e = $e.return;
      else
        e = $e, Oi = Yo = null, Rf(e), Ur = null, Fl = 0, e = $e;
      for (; e !== null; )
        uy(e.alternate, e), e = e.return;
      $e = null;
    }
  }
  function Jr(e, n) {
    var o = e.timeoutHandle;
    return o !== -1 && (e.timeoutHandle = -1, iE(o)), o = e.cancelPendingCommit, o !== null && (e.cancelPendingCommit = null, o()), ti = 0, vd(), Ze = e, $e = o = Ti(e.current, null), ke = n, Fe = 0, cn = null, ho = !1, qr = Tl(e, n), pd = !1, Kr = un = Xs = lr = vo = lt = 0, Zt = la = null, md = !1, zi = $g(e, n), ss(), o;
  }
  function Vy(e, n) {
    Ne = null, se.H = js, n === Ir || n === xs ? (n = Xh(), Fe = 3) : n === df ? (n = Xh(), Fe = 4) : Fe = n === Hf ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, cn = n, $e === null && (lt = 1, Ps(
      e,
      xn(n, e.current)
    ));
  }
  function By() {
    var e = Ot.current;
    return e === null ? !0 : (ke & 4194048) === ke ? Ut === null : (ke & 62914560) === ke || (ke & 536870912) !== 0 ? e === Ut : !1;
  }
  function Gy() {
    var e = se.H;
    return se.H = js, e === null ? js : e;
  }
  function Fy() {
    var e = se.A;
    return se.A = A1, e;
  }
  function tc() {
    lt = 4, ho || (ke & 4194048) !== ke && Ot.current !== null || (qr = !0), (vo & 134217727) === 0 && (lr & 134217727) === 0 || Ze === null || xo(
      Ze,
      ke,
      un,
      !1
    );
  }
  function yd(e, n, o) {
    var a = Be;
    Be |= 2;
    var c = Gy(), f = Fy();
    (Ze !== e || ke !== n) && (Js = null, Jr(e, n)), n = !1;
    var x = lt;
    e: do
      try {
        if (Fe !== 0 && $e !== null) {
          var E = $e, M = cn;
          switch (Fe) {
            case 8:
              vd(), x = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Ot.current === null && (n = !0);
              var k = Fe;
              if (Fe = 0, cn = null, Wr(e, E, M, k), o && qr) {
                x = 0;
                break e;
              }
              break;
            default:
              k = Fe, Fe = 0, cn = null, Wr(e, E, M, k);
          }
        }
        P1(), x = lt;
        break;
      } catch (B) {
        Vy(e, B);
      }
    while (!0);
    return n && e.shellSuspendCounter++, Oi = Yo = null, Be = a, se.H = c, se.A = f, $e === null && (Ze = null, ke = 0, ss()), x;
  }
  function P1() {
    for (; $e !== null; ) qy($e);
  }
  function z1(e, n) {
    var o = Be;
    Be |= 2;
    var a = Gy(), c = Fy();
    Ze !== e || ke !== n ? (Js = null, Qs = tn() + 500, Jr(e, n)) : qr = Tl(
      e,
      n
    );
    e: do
      try {
        if (Fe !== 0 && $e !== null) {
          n = $e;
          var f = cn;
          t: switch (Fe) {
            case 1:
              Fe = 0, cn = null, Wr(e, n, f, 1);
              break;
            case 2:
            case 9:
              if (Kh(f)) {
                Fe = 0, cn = null, Ky(n);
                break;
              }
              n = function() {
                Fe !== 2 && Fe !== 9 || Ze !== e || (Fe = 7), ni(e);
              }, f.then(n, n);
              break e;
            case 3:
              Fe = 7;
              break e;
            case 4:
              Fe = 5;
              break e;
            case 7:
              Kh(f) ? (Fe = 0, cn = null, Ky(n)) : (Fe = 0, cn = null, Wr(e, n, f, 7));
              break;
            case 5:
              var x = null;
              switch ($e.tag) {
                case 26:
                  x = $e.memoizedState;
                case 5:
                case 27:
                  var E = $e;
                  if (x ? Ux(x) : E.stateNode.complete) {
                    Fe = 0, cn = null;
                    var M = E.sibling;
                    if (M !== null) $e = M;
                    else {
                      var k = E.return;
                      k !== null ? ($e = k, nc(k)) : $e = null;
                    }
                    break t;
                  }
              }
              Fe = 0, cn = null, Wr(e, n, f, 5);
              break;
            case 6:
              Fe = 0, cn = null, Wr(e, n, f, 6);
              break;
            case 8:
              vd(), lt = 6;
              break e;
            default:
              throw Error(l(462));
          }
        }
        $1();
        break;
      } catch (B) {
        Vy(e, B);
      }
    while (!0);
    return Oi = Yo = null, se.H = a, se.A = c, Be = o, $e !== null ? 0 : (Ze = null, ke = 0, ss(), lt);
  }
  function $1() {
    for (; $e !== null && !Ww(); )
      qy($e);
  }
  function qy(e) {
    var n = sy(e.alternate, e, zi);
    e.memoizedProps = e.pendingProps, n === null ? nc(e) : $e = n;
  }
  function Ky(e) {
    var n = e, o = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = ty(
          o,
          n,
          n.pendingProps,
          n.type,
          void 0,
          ke
        );
        break;
      case 11:
        n = ty(
          o,
          n,
          n.pendingProps,
          n.type.render,
          n.ref,
          ke
        );
        break;
      case 5:
        Rf(n);
        var a = n;
        a === Ct && (Pe ? (ms(a), a.tag === 5 && a.stateNode != null && (Qe = a.stateNode)) : (ms(a), Pe = !0));
      default:
        uy(o, n), n = $e = $h(n, zi), n = sy(o, n, zi);
    }
    e.memoizedProps = e.pendingProps, n === null ? nc(e) : $e = n;
  }
  function Wr(e, n, o, a) {
    Oi = Yo = null, Rf(n), Ur = null, Fl = 0;
    var c = n.return;
    try {
      if (_1(
        e,
        c,
        n,
        o,
        ke
      )) {
        lt = 1, Ps(
          e,
          xn(o, e.current)
        ), $e = null;
        return;
      }
    } catch (f) {
      if (c !== null) throw $e = c, f;
      lt = 1, Ps(
        e,
        xn(o, e.current)
      ), $e = null;
      return;
    }
    n.flags & 32768 ? (Pe || a === 1 ? e = !0 : qr || (ke & 536870912) !== 0 ? e = !1 : (ho = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Ot.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Yy(n, e)) : nc(n);
  }
  function nc(e) {
    var n = e;
    do {
      if ((n.flags & 32768) !== 0) {
        Yy(
          n,
          ho
        );
        return;
      }
      e = n.return;
      var o = T1(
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
  function Yy(e, n) {
    do {
      var o = M1(e.alternate, e);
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
  function Xy(e, n, o, a, c, f, x, E, M, k, B, Q) {
    e.cancelPendingCommit = null;
    do
      ic();
    while (nt !== 0);
    if ((Be & 6) !== 0) throw Error(l(327));
    if (n !== null) {
      if (n === e.current) throw Error(l(177));
      e === Ze && ($e = Ze = null, ke = 0), ar = n, Hn = e, ti = o, hd = c, Uy = a, I1(
        e,
        n,
        o,
        x,
        E,
        M,
        Q
      );
    }
  }
  function I1(e, n, o, a, c, f, x) {
    var E = n.lanes | n.childLanes;
    if (gd = E, E |= Ju, cR(
      e,
      o,
      E,
      a,
      c,
      f
    ), Xr = null, (o & 335544064) === o ? (Zr = f1(e), a = 10262) : (Zr = null, a = 10256), (n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, B1(Fa, function() {
      return Cd(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Vs = !1, a = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || a) {
      a = se.T, se.T = null, c = de.p, de.p = 2, f = Be, Be |= 4;
      try {
        O1(e, n, o);
      } finally {
        Be = f, de.p = c, se.T = a;
      }
    }
    nt = 1, Vs ? Yr = cE(
      x,
      e.containerInfo,
      Zr,
      xd,
      bd,
      k1,
      Sd,
      Cd,
      U1
    ) : (xd(), bd(), Sd());
  }
  function U1(e) {
    if (nt !== 0) {
      var n = Hn.onRecoverableError;
      n(e, { componentStack: null });
    }
  }
  function k1() {
    nt === 3 && (nt = 0, Ay(ar, Hn), nt = 4);
  }
  function xd() {
    if (nt === 1) {
      nt = 0;
      var e = Hn, n = ar, o = ti, a = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || a) {
        a = se.T, se.T = null;
        var c = de.p;
        de.p = 2;
        var f = Be;
        Be |= 4;
        try {
          ia = Fs = !1, Oy(n, e, o), o = Pd;
          var x = Eh(e.containerInfo), E = o.focusedElem, M = o.selectionRange;
          if (x !== E && E && E.ownerDocument && Rh(
            E.ownerDocument.documentElement,
            E
          )) {
            if (M !== null && Ku(E)) {
              var k = M.start, B = M.end;
              if (B === void 0 && (B = k), "selectionStart" in E)
                E.selectionStart = k, E.selectionEnd = Math.min(
                  B,
                  E.value.length
                );
              else {
                var Q = E.ownerDocument || document, I = Q && Q.defaultView || window;
                if (I.getSelection) {
                  var V = I.getSelection(), fe = E.textContent.length, xe = Math.min(M.start, fe), je = M.end === void 0 ? xe : Math.min(M.end, fe);
                  !V.extend && xe > je && (x = je, je = xe, xe = x);
                  var U = wh(
                    E,
                    xe
                  ), P = wh(
                    E,
                    je
                  );
                  if (U && P && (V.rangeCount !== 1 || V.anchorNode !== U.node || V.anchorOffset !== U.offset || V.focusNode !== P.node || V.focusOffset !== P.offset)) {
                    var L = Q.createRange();
                    L.setStart(U.node, U.offset), V.removeAllRanges(), xe > je ? (V.addRange(L), V.extend(P.node, P.offset)) : (L.setEnd(P.node, P.offset), V.addRange(L));
                  }
                }
              }
            }
            for (Q = [], V = E; V = V.parentNode; )
              V.nodeType === 1 && Q.push({
                element: V,
                left: V.scrollLeft,
                top: V.scrollTop
              });
            for (typeof E.focus == "function" && E.focus(), E = 0; E < Q.length; E++) {
              var X = Q[E];
              X.element.scrollLeft = X.left, X.element.scrollTop = X.top;
            }
          }
          al = !!jd, Pd = jd = null;
        } finally {
          Be = f, de.p = c, se.T = a;
        }
      }
      e.current = n, nt = 2;
    }
  }
  function bd() {
    if (nt === 2) {
      nt = 0;
      var e = Hn, n = ar, o = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || o) {
        o = se.T, se.T = null;
        var a = de.p;
        de.p = 2;
        var c = Be;
        Be |= 4;
        try {
          _y(e, n.alternate, n);
        } finally {
          Be = c, de.p = a, se.T = o;
        }
      }
      nt = 3;
    }
  }
  function Sd() {
    if (nt === 4 || nt === 3) {
      nt = 0;
      var e = Yr;
      Yr = null, eR();
      var n = Hn, o = ar, a = ti, c = Uy, f = (a & 335544064) === a ? 10262 : 10256;
      if ((o.subtreeFlags & f) !== 0 || (o.flags & f) !== 0 ? nt = 5 : (nt = 0, ar = Hn = null, Zy(n, n.pendingLanes)), f = n.pendingLanes, f === 0 && (yo = null), Ou(a), o = o.stateNode, nn && typeof nn.onCommitFiberRoot == "function")
        try {
          nn.onCommitFiberRoot(
            El,
            o,
            void 0,
            (o.current.flags & 128) === 128
          );
        } catch {
        }
      if (c !== null) {
        o = se.T, f = de.p, de.p = 2, se.T = null;
        try {
          for (var x = n.onRecoverableError, E = 0; E < c.length; E++) {
            var M = c[E];
            x(M.value, {
              componentStack: M.stack
            });
          }
        } finally {
          se.T = o, de.p = f;
        }
      }
      if (c = Xr, x = Zr, Zr = null, c !== null && (Xr = null, x === null && (x = []), e !== null))
        for (M = 0; M < c.length; M++)
          o = (0, c[M])(
            x
          ), o !== void 0 && e.finished.finally(o);
      (ti & 3) !== 0 && ic(), ni(n), f = n.pendingLanes, (a & 261930) !== 0 && (f & 42) !== 0 ? n === Ws ? aa++ : (aa = 0, Ws = n) : (aa = 0, Ws = null), sa(0);
    }
  }
  function Zy(e, n) {
    (e.pooledCacheLanes &= n) === 0 && (n = e.pooledCache, n != null && (e.pooledCache = null, Vl(n)));
  }
  function ic() {
    return Yr !== null && (Yr.skipTransition(), Yr = null), xd(), bd(), Sd(), Cd();
  }
  function Cd() {
    if (nt !== 5) return !1;
    var e = Hn, n = gd;
    gd = 0;
    var o = Ou(ti), a = se.T, c = de.p;
    try {
      de.p = 32 > o ? 32 : o, se.T = null, o = hd, hd = null;
      var f = Hn, x = ti;
      if (nt = 0, ar = Hn = null, ti = 0, (Be & 6) !== 0) throw Error(l(331));
      var E = Be;
      if (Be |= 4, zy(f.current), Ny(
        f,
        f.current,
        x,
        o
      ), Be = E, sa(0, !1), nn && typeof nn.onPostCommitFiberRoot == "function")
        try {
          nn.onPostCommitFiberRoot(El, f);
        } catch {
        }
      return !0;
    } finally {
      de.p = c, se.T = a, Zy(e, n);
    }
  }
  function Qy(e, n, o) {
    n = xn(o, n), n = kf(e.stateNode, n, 2), e = co(e, n, 2), e !== null && (Ml(e, 2), ni(e));
  }
  function qe(e, n, o) {
    if (e.tag === 3)
      Qy(e, e, o);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          Qy(
            n,
            e,
            o
          );
          break;
        } else if (n.tag === 1) {
          var a = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (yo === null || !yo.has(a))) {
            e = xn(o, e), o = Kv(2), a = co(n, o, 2), a !== null && (Yv(
              o,
              a,
              n,
              e
            ), Ml(a, 2), ni(a));
            break;
          }
        }
        n = n.return;
      }
  }
  function _d(e, n, o) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new N1();
      var c = /* @__PURE__ */ new Set();
      a.set(n, c);
    } else
      c = a.get(n), c === void 0 && (c = /* @__PURE__ */ new Set(), a.set(n, c));
    c.has(o) || (pd = !0, c.add(o), e = H1.bind(null, e, n, o), n.then(e, e));
  }
  function H1(e, n, o) {
    var a = e.pingCache;
    a !== null && a.delete(n), e.pingedLanes |= e.suspendedLanes & o, e.warmLanes &= ~o, Ze === e && (ke & o) === o && ((lt === 4 || lt === 3 && (ke & 62914560) === ke && 300 > tn() - Zs) && (Be & 2) === 0 ? Jr(e, 0) : Xs |= o, Kr === ke && (Kr = 0)), ni(e);
  }
  function Jy(e, n) {
    n === 0 && (n = Ig()), e = Fo(e, n), e !== null && (Ml(e, n), ni(e));
  }
  function L1(e) {
    var n = e.memoizedState, o = 0;
    n !== null && (o = n.retryLane), Jy(e, o);
  }
  function V1(e, n) {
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
  function B1(e, n) {
    return Ru(e, n);
  }
  var el = null, tl = null, wd = !1, oc = !1, Rd = !1, bo = 0;
  function ni(e) {
    e !== tl && e.next === null && (tl === null ? el = tl = e : tl = tl.next = e), oc = !0, wd || (wd = !0, F1());
  }
  function sa(e, n) {
    if (!Rd && oc) {
      Rd = !0;
      do
        for (var o = !1, a = el; a !== null; ) {
          if (e !== 0) {
            var c = a.pendingLanes;
            if (c === 0) var f = 0;
            else {
              var x = a.suspendedLanes, E = a.pingedLanes;
              f = (1 << 31 - on(42 | e) + 1) - 1, f &= c & ~(x & ~E), f = f & 201326741 ? f & 201326741 | 1 : f ? f | 2 : 0;
            }
            f !== 0 && (o = !0, nx(a, f));
          } else
            f = ke, f = Xa(
              a,
              a === Ze ? f : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (f & 3) === 0 || Tl(a, f) || (o = !0, nx(a, f));
          a = a.next;
        }
      while (o);
      Rd = !1;
    }
  }
  function G1() {
    Wy();
  }
  function Wy() {
    oc = wd = !1;
    var e = 0;
    bo !== 0 && nE() && (e = bo);
    for (var n = tn(), o = null, a = el; a !== null; ) {
      var c = a.next, f = ex(a, n);
      f === 0 ? (a.next = null, o === null ? el = c : o.next = c, c === null && (tl = o)) : (o = a, (e !== 0 || (f & 3) !== 0) && (oc = !0)), a = c;
    }
    nt !== 0 && nt !== 5 || sa(e), bo !== 0 && (bo = 0);
  }
  function ex(e, n) {
    for (var o = e.suspendedLanes, a = e.pingedLanes, c = e.expirationTimes, f = e.pendingLanes & -62914561; 0 < f; ) {
      var x = 31 - on(f), E = 1 << x, M = c[x];
      M === -1 ? ((E & o) === 0 || (E & a) !== 0) && (c[x] = sR(E, n)) : M <= n && (e.expiredLanes |= E), f &= ~E;
    }
    if (n = Ze, o = ke, o = Xa(
      e,
      e === n ? o : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, o === 0 || e === n && (Fe === 2 || Fe === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Eu(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((o & 3) === 0 || Tl(e, o)) {
      if (n = o & -o, n === e.callbackPriority) return n;
      switch (a !== null && Eu(a), Ou(o)) {
        case 2:
        case 8:
          o = Pg;
          break;
        case 32:
          o = Fa;
          break;
        case 268435456:
          o = zg;
          break;
        default:
          o = Fa;
      }
      return a = tx.bind(null, e), o = Ru(o, a), e.callbackPriority = n, e.callbackNode = o, n;
    }
    return a !== null && a !== null && Eu(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function tx(e, n) {
    if (nt !== 0 && nt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var o = e.callbackNode;
    if (ic() && e.callbackNode !== o)
      return null;
    var a = ke;
    return a = Xa(
      e,
      e === Ze ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Hy(e, a, n), ex(e, tn()), e.callbackNode != null && e.callbackNode === o ? tx.bind(null, e) : null);
  }
  function nx(e, n) {
    if (ic()) return null;
    Hy(e, n, !0);
  }
  function F1() {
    oE(function() {
      (Be & 6) !== 0 ? Ru(
        jg,
        G1
      ) : Wy();
    });
  }
  function Ed() {
    if (bo === 0) {
      var e = Qo;
      e === 0 && (e = qa, qa <<= 1, (qa & 261888) === 0 && (qa = 256)), bo = e;
    }
    return bo;
  }
  function ix(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : es(e);
  }
  function q1(e, n, o, a, c) {
    if (n === "submit" && o && o.stateNode === c) {
      var f = ix(
        (c[qt] || null).action
      ), x = a.submitter;
      x && (n = (n = x[qt] || null) ? ix(n.formAction) : x.getAttribute("formAction"), n !== null && (f = n, x = null));
      var E = new os(
        "action",
        "action",
        null,
        a,
        c
      );
      e.push({
        event: E,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (bo !== 0) {
                  var M = new FormData(c, x);
                  Pf(
                    o,
                    {
                      pending: !0,
                      data: M,
                      method: c.method,
                      action: f
                    },
                    null,
                    M
                  );
                }
              } else
                typeof f == "function" && (E.preventDefault(), M = new FormData(c, x), Pf(
                  o,
                  {
                    pending: !0,
                    data: M,
                    method: c.method,
                    action: f
                  },
                  f,
                  M
                ));
            },
            currentTarget: c
          }
        ]
      });
    }
  }
  for (var Td = 0; Td < Qu.length; Td++) {
    var Md = Qu[Td], K1 = Md.toLowerCase(), Y1 = Md[0].toUpperCase() + Md.slice(1);
    $n(
      K1,
      "on" + Y1
    );
  }
  $n(Oh, "onAnimationEnd"), $n(Dh, "onAnimationIteration"), $n(Ah, "onAnimationStart"), $n("dblclick", "onDoubleClick"), $n("focusin", "onFocus"), $n("focusout", "onBlur"), $n(i1, "onTransitionRun"), $n(o1, "onTransitionStart"), $n(r1, "onTransitionCancel"), $n(Nh, "onTransitionEnd"), _r("onMouseEnter", ["mouseout", "mouseover"]), _r("onMouseLeave", ["mouseout", "mouseover"]), _r("onPointerEnter", ["pointerout", "pointerover"]), _r("onPointerLeave", ["pointerout", "pointerover"]), Vo(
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
  var ca = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), X1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ca)
  );
  function ox(e, n) {
    n = (n & 4) !== 0;
    for (var o = 0; o < e.length; o++) {
      var a = e[o], c = a.event;
      a = a.listeners;
      e: {
        var f = void 0;
        if (n)
          for (var x = a.length - 1; 0 <= x; x--) {
            var E = a[x], M = E.instance, k = E.currentTarget;
            if (E = E.listener, M !== f && c.isPropagationStopped())
              break e;
            f = E, c.currentTarget = k;
            try {
              f(c);
            } catch (B) {
              as(B);
            }
            c.currentTarget = null, f = M;
          }
        else
          for (x = 0; x < a.length; x++) {
            if (E = a[x], M = E.instance, k = E.currentTarget, E = E.listener, M !== f && c.isPropagationStopped())
              break e;
            f = E, c.currentTarget = k;
            try {
              f(c);
            } catch (B) {
              as(B);
            }
            c.currentTarget = null, f = M;
          }
      }
    }
  }
  function Ie(e, n) {
    var o = n[Bg];
    o === void 0 && (o = n[Bg] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    o.has(a) || (rx(n, e, 2, !1), o.add(a));
  }
  function Od(e, n, o) {
    var a = 0;
    n && (a |= 4), rx(
      o,
      e,
      a,
      n
    );
  }
  var rc = "_reactListening" + Math.random().toString(36).slice(2);
  function Dd(e) {
    if (!e[rc]) {
      e[rc] = !0, qg.forEach(function(o) {
        o !== "selectionchange" && (X1.has(o) || Od(o, !1, e), Od(o, !0, e));
      });
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[rc] || (n[rc] = !0, Od("selectionchange", !1, n));
    }
  }
  function rx(e, n, o, a) {
    switch (Yx(n)) {
      case 2:
        var c = LE;
        break;
      case 8:
        c = VE;
        break;
      default:
        c = Zd;
    }
    o = c.bind(
      null,
      n,
      o,
      e
    ), c = void 0, !Iu || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (c = !0), a ? c !== void 0 ? e.addEventListener(n, o, {
      capture: !0,
      passive: c
    }) : e.addEventListener(n, o, !0) : c !== void 0 ? e.addEventListener(n, o, {
      passive: c
    }) : e.addEventListener(n, o, !1);
  }
  function Ad(e, n, o, a, c) {
    var f = a;
    if ((n & 1) === 0 && (n & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var x = a.tag;
        if (x === 3 || x === 4) {
          var E = a.stateNode.containerInfo;
          if (E === c) break;
          if (x === 4)
            for (x = a.return; x !== null; ) {
              var M = x.tag;
              if ((M === 3 || M === 4) && x.stateNode.containerInfo === c)
                return;
              x = x.return;
            }
          for (; E !== null; ) {
            if (x = Lo(E), x === null) return;
            if (M = x.tag, M === 5 || M === 6 || M === 26 || M === 27) {
              a = f = x;
              continue e;
            }
            E = E.parentNode;
          }
        }
        a = a.return;
      }
    rh(function() {
      var k = f, B = zu(o), Q = [];
      e: {
        var I = jh.get(e);
        if (I !== void 0) {
          var V = os, fe = e;
          switch (e) {
            case "keypress":
              if (ns(o) === 0) break e;
            case "keydown":
            case "keyup":
              V = jR;
              break;
            case "focusin":
              fe = "focus", V = Lu;
              break;
            case "focusout":
              fe = "blur", V = Lu;
              break;
            case "beforeblur":
            case "afterblur":
              V = Lu;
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
              V = sh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              V = SR;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              V = UR;
              break;
            case Oh:
            case Dh:
            case Ah:
              V = wR;
              break;
            case Nh:
              V = HR;
              break;
            case "scroll":
            case "scrollend":
              V = xR;
              break;
            case "wheel":
              V = VR;
              break;
            case "copy":
            case "cut":
            case "paste":
              V = ER;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              V = uh;
              break;
            case "submit":
              V = $R;
              break;
            case "toggle":
            case "beforetoggle":
              V = GR;
          }
          var xe = (n & 4) !== 0, je = !xe && (e === "scroll" || e === "scrollend"), U = xe ? I !== null ? I + "Capture" : null : I;
          xe = [];
          for (var P = k, L; P !== null; ) {
            var X = P;
            if (L = X.stateNode, X = X.tag, X !== 5 && X !== 26 && X !== 27 || L === null || U === null || (X = Al(P, U), X != null && xe.push(
              ua(P, X, L)
            )), je) break;
            P = P.return;
          }
          0 < xe.length && (I = new V(
            I,
            fe,
            null,
            o,
            B
          ), Q.push({ event: I, listeners: xe }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (V = e === "mouseover" || e === "pointerover", I = e === "mouseout" || e === "pointerout", V && o !== Pu && (fe = o.relatedTarget || o.fromElement) && (Lo(fe) || fe[br]))
            break e;
          (I || V) && (fe = B.window === B ? B : (V = B.ownerDocument) ? V.defaultView || V.parentWindow : window, I ? (V = o.relatedTarget || o.toElement, I = k, V = V ? Lo(V) : null, V !== null && (je = u(V), xe = V.tag, V !== je || xe !== 5 && xe !== 27 && xe !== 6) && (V = null)) : (I = null, V = k), I !== V && (xe = sh, X = "onMouseLeave", U = "onMouseEnter", P = "mouse", (e === "pointerout" || e === "pointerover") && (xe = uh, X = "onPointerLeave", U = "onPointerEnter", P = "pointer"), je = I == null ? fe : Dl(I), L = V == null ? fe : Dl(V), fe = new xe(
            X,
            P + "leave",
            I,
            o,
            B
          ), fe.target = je, fe.relatedTarget = L, X = null, Lo(B) === k && (xe = new xe(
            U,
            P + "enter",
            V,
            o,
            B
          ), xe.target = L, xe.relatedTarget = je, X = xe), je = X, xe = I && V ? z(
            I,
            V,
            Z1
          ) : null, I !== null && lx(
            Q,
            fe,
            I,
            xe,
            !1
          ), V !== null && je !== null && lx(
            Q,
            je,
            V,
            xe,
            !0
          )));
        }
        e: {
          if (I = k ? Dl(k) : window, V = I.nodeName && I.nodeName.toLowerCase(), V === "select" || V === "input" && I.type === "file")
            var ve = yh;
          else if (hh(I))
            if (xh)
              ve = e1;
            else {
              ve = JR;
              var He = QR;
            }
          else
            V = I.nodeName, !V || V.toLowerCase() !== "input" || I.type !== "checkbox" && I.type !== "radio" ? k && ju(k.elementType) && (ve = yh) : ve = WR;
          if (ve && (ve = ve(e, k))) {
            vh(
              Q,
              ve,
              o,
              B
            );
            break e;
          }
          He && He(e, I, k);
        }
        switch (He = k ? Dl(k) : window, e) {
          case "focusin":
            (hh(He) || He.contentEditable === "true") && (Or = He, Yu = k, kl = null);
            break;
          case "focusout":
            kl = Yu = Or = null;
            break;
          case "mousedown":
            Xu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Xu = !1, Th(Q, o, B);
            break;
          case "selectionchange":
            if (n1) break;
          case "keydown":
          case "keyup":
            Th(Q, o, B);
        }
        var Ce;
        if (Bu)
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
          Mr ? mh(e, o) && (Re = "onCompositionEnd") : e === "keydown" && o.keyCode === 229 && (Re = "onCompositionStart");
        Re && (fh && o.locale !== "ko" && (Mr || Re !== "onCompositionStart" ? Re === "onCompositionEnd" && Mr && (Ce = lh()) : (eo = B, Uu = "value" in eo ? eo.value : eo.textContent, Mr = !0)), He = lc(k, Re), 0 < He.length && (Re = new ch(
          Re,
          e,
          null,
          o,
          B
        ), Q.push({ event: Re, listeners: He }), Ce ? Re.data = Ce : (Ce = gh(o), Ce !== null && (Re.data = Ce)))), (Ce = qR ? KR(e, o) : YR(e, o)) && (Re = lc(k, "onBeforeInput"), 0 < Re.length && (He = new ch(
          "onBeforeInput",
          "beforeinput",
          null,
          o,
          B
        ), Q.push({
          event: He,
          listeners: Re
        }), He.data = Ce)), q1(
          Q,
          e,
          k,
          o,
          B
        );
      }
      ox(Q, n);
    });
  }
  function ua(e, n, o) {
    return {
      instance: e,
      listener: n,
      currentTarget: o
    };
  }
  function lc(e, n) {
    for (var o = n + "Capture", a = []; e !== null; ) {
      var c = e, f = c.stateNode;
      if (c = c.tag, c !== 5 && c !== 26 && c !== 27 || f === null || (c = Al(e, o), c != null && a.unshift(
        ua(e, c, f)
      ), c = Al(e, n), c != null && a.push(
        ua(e, c, f)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function Z1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function lx(e, n, o, a, c) {
    for (var f = n._reactName, x = []; o !== null && o !== a; ) {
      var E = o, M = E.alternate, k = E.stateNode;
      if (E = E.tag, M !== null && M === a) break;
      E !== 5 && E !== 26 && E !== 27 || k === null || (M = k, c ? (k = Al(o, f), k != null && x.unshift(
        ua(o, k, M)
      )) : c || (k = Al(o, f), k != null && x.push(
        ua(o, k, M)
      ))), o = o.return;
    }
    x.length !== 0 && e.push({ event: n, listeners: x });
  }
  var Q1 = /\r\n?/g, J1 = /\u0000|\uFFFD/g;
  function ax(e) {
    return (typeof e == "string" ? e : "" + e).replace(Q1, `
`).replace(J1, "");
  }
  function sx(e, n) {
    return n = ax(n), ax(e) === n;
  }
  function Ke(e, n, o, a, c, f) {
    switch (o) {
      case "children":
        if (typeof a == "string")
          n === "body" || n === "textarea" && a === "" || Rr(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          n !== "body" && Rr(e, "" + a);
        else return;
        break;
      case "className":
        Wa(e, "class", a);
        break;
      case "tabIndex":
        Wa(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Wa(e, o, a);
        break;
      case "style":
        ih(e, a, f);
        return;
      case "data":
        if (n !== "object") {
          Wa(e, "data", a);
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
        a = es(a), e.setAttribute(o, a);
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
          typeof f == "function" && (o === "formAction" ? (n !== "input" && Ke(e, n, "name", c.name, c, null), Ke(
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
        a = es(a), e.setAttribute(o, a);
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
            (f != null ? f.__html : void 0) !== o && (e.innerHTML = o);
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
        o = es(a), e.setAttributeNS(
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
          o = vR.get(o) || o, Ja(e, o, a);
        else return;
    }
    Ve = !0;
  }
  function Nd(e, n, o, a, c, f) {
    switch (o) {
      case "style":
        ih(e, a, f);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(l(61));
          if (o = a.__html, o != null) {
            if (c.children != null) throw Error(l(60));
            (f != null ? f.__html : void 0) !== o && (e.innerHTML = o);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Rr(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Rr(e, "" + a);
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
        if (!Kg.hasOwnProperty(o))
          e: {
            if (o[0] === "o" && o[1] === "n" && (c = o.endsWith("Capture"), f = o.slice(2, c ? o.length - 7 : void 0), n = e[qt] || null, n = n != null ? n[o] : null, typeof n == "function" && e.removeEventListener(f, n, c), typeof a == "function")) {
              typeof n != "function" && n !== null && (o in e ? e[o] = null : e.hasAttribute(o) && e.removeAttribute(o)), e.addEventListener(f, a, c);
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
        var a = !1, c = !1, f;
        for (f in o)
          if (o.hasOwnProperty(f)) {
            var x = o[f];
            if (x != null)
              switch (f) {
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
                  Ke(e, n, f, x, o, null);
              }
          }
        c && Ke(e, n, "srcSet", o.srcSet, o, null), a && Ke(e, n, "src", o.src, o, null);
        return;
      case "input":
        Ie("invalid", e);
        var E = f = x = c = null, M = null, k = null;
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
                  f = B;
                  break;
                case "defaultValue":
                  E = B;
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
        Wg(
          e,
          f,
          E,
          M,
          k,
          x,
          c,
          !1
        );
        return;
      case "select":
        Ie("invalid", e), a = x = f = null;
        for (c in o)
          if (o.hasOwnProperty(c) && (E = o[c], E != null))
            switch (c) {
              case "value":
                f = E;
                break;
              case "defaultValue":
                x = E;
                break;
              case "multiple":
                a = E;
              default:
                Ke(e, n, c, E, o, null);
            }
        n = f, o = x, e.multiple = !!a, n != null ? wr(e, !!a, n, !1) : o != null && wr(e, !!a, o, !0);
        return;
      case "textarea":
        Ie("invalid", e), f = c = a = null;
        for (x in o)
          if (o.hasOwnProperty(x) && (E = o[x], E != null))
            switch (x) {
              case "value":
                a = E;
                break;
              case "defaultValue":
                c = E;
                break;
              case "children":
                f = E;
                break;
              case "dangerouslySetInnerHTML":
                if (E != null) throw Error(l(91));
                break;
              default:
                Ke(e, n, x, E, o, null);
            }
        th(e, a, c, f);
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
        for (a = 0; a < ca.length; a++)
          Ie(ca[a], e);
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
        if (ju(n)) {
          for (B in o)
            o.hasOwnProperty(B) && (a = o[B], a !== void 0 && Nd(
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
    for (E in o)
      o.hasOwnProperty(E) && (a = o[E], a != null && Ke(e, n, E, a, o, null));
  }
  var W1 = {};
  function eE(e, n, o, a) {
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
        var c = null, f = null, x = null, E = null, M = null, k = null, B = null;
        for (V in o) {
          var Q = o[V];
          if (o.hasOwnProperty(V) && Q != null)
            switch (V) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                M = Q;
              default:
                a.hasOwnProperty(V) || Ke(e, n, V, null, a, Q);
            }
        }
        for (var I in a) {
          var V = a[I];
          if (Q = o[I], a.hasOwnProperty(I) && (V != null || Q != null))
            switch (I) {
              case "type":
                V !== Q && (Ve = !0), f = V;
                break;
              case "name":
                V !== Q && (Ve = !0), c = V;
                break;
              case "checked":
                V !== Q && (Ve = !0), k = V;
                break;
              case "defaultChecked":
                V !== Q && (Ve = !0), B = V;
                break;
              case "value":
                V !== Q && (Ve = !0), x = V;
                break;
              case "defaultValue":
                V !== Q && (Ve = !0), E = V;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (V != null)
                  throw Error(l(137, n));
                break;
              default:
                V !== Q && Ke(
                  e,
                  n,
                  I,
                  V,
                  a,
                  Q
                );
            }
        }
        Au(
          e,
          x,
          E,
          M,
          k,
          B,
          f,
          c
        );
        return;
      case "select":
        V = x = E = I = null;
        for (f in o)
          if (M = o[f], o.hasOwnProperty(f) && M != null)
            switch (f) {
              case "value":
                break;
              case "multiple":
                V = M;
              default:
                a.hasOwnProperty(f) || Ke(
                  e,
                  n,
                  f,
                  null,
                  a,
                  M
                );
            }
        for (c in a)
          if (f = a[c], M = o[c], a.hasOwnProperty(c) && (f != null || M != null))
            switch (c) {
              case "value":
                f !== M && (Ve = !0), I = f;
                break;
              case "defaultValue":
                f !== M && (Ve = !0), E = f;
                break;
              case "multiple":
                f !== M && (Ve = !0), x = f;
              default:
                f !== M && Ke(
                  e,
                  n,
                  c,
                  f,
                  a,
                  M
                );
            }
        n = E, o = x, a = V, I != null ? wr(e, !!o, I, !1) : !!a != !!o && (n != null ? wr(e, !!o, n, !0) : wr(e, !!o, o ? [] : "", !1));
        return;
      case "textarea":
        V = I = null;
        for (E in o)
          if (c = o[E], o.hasOwnProperty(E) && c != null && !a.hasOwnProperty(E))
            switch (E) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ke(e, n, E, null, a, c);
            }
        for (x in a)
          if (c = a[x], f = o[x], a.hasOwnProperty(x) && (c != null || f != null))
            switch (x) {
              case "value":
                c !== f && (Ve = !0), I = c;
                break;
              case "defaultValue":
                c !== f && (Ve = !0), V = c;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(l(91));
                break;
              default:
                c !== f && Ke(e, n, x, c, a, f);
            }
        eh(e, I, V);
        return;
      case "option":
        for (var fe in o)
          if (I = o[fe], o.hasOwnProperty(fe) && I != null && !a.hasOwnProperty(fe))
            switch (fe) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ke(
                  e,
                  n,
                  fe,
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
        if (ju(n)) {
          for (var je in o)
            I = o[je], o.hasOwnProperty(je) && I !== void 0 && !a.hasOwnProperty(je) && Nd(
              e,
              n,
              je,
              void 0,
              a,
              I
            );
          for (B in a)
            I = a[B], V = o[B], !a.hasOwnProperty(B) || I === V || I === void 0 && V === void 0 || Nd(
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
    for (Q in a)
      I = a[Q], V = o[Q], !a.hasOwnProperty(Q) || I === V || I == null && V == null || Ke(e, n, Q, I, a, V);
  }
  function cx(e) {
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
  function tE() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, n = 0, o = performance.getEntriesByType("resource"), a = 0; a < o.length; a++) {
        var c = o[a], f = c.transferSize, x = c.initiatorType, E = c.duration;
        if (f && E && cx(x)) {
          for (x = 0, E = c.responseEnd, a += 1; a < o.length; a++) {
            var M = o[a], k = M.startTime;
            if (k > E) break;
            var B = M.transferSize, Q = M.initiatorType;
            B && cx(Q) && (M = M.responseEnd, x += B * (M < E ? 1 : (E - k) / (M - k)));
          }
          if (--a, n += 8 * (f + x) / (c.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return n / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var jd = null, Pd = null;
  function fa(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ux(e) {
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
  function dx(e, n, o, a) {
    return o = fa(
      o
    ).createElement(e), o[Tt] = a, o[qt] = n, Nt(o, e, n), St(o), o;
  }
  function zd(e, n) {
    return e === "textarea" || e === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null;
  }
  var $d = null;
  function nE() {
    var e = window.event;
    return e && e.type === "popstate" ? e === $d ? !1 : ($d = e, !0) : ($d = null, !1);
  }
  var Id = typeof setTimeout == "function" ? setTimeout : void 0, iE = typeof clearTimeout == "function" ? clearTimeout : void 0, px = typeof Promise == "function" ? Promise : void 0, mx = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Id, oE = typeof queueMicrotask == "function" ? queueMicrotask : typeof px < "u" ? function(e) {
    return px.resolve(null).then(e).catch(rE);
  } : Id;
  function rE(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function So(e) {
    return e === "head";
  }
  function gx(e, n) {
    var o = n, a = 0;
    do {
      var c = o.nextSibling;
      if (e.removeChild(o), c && c.nodeType === 8)
        if (o = c.data, o === "/$" || o === "/&") {
          if (a === 0) {
            e.removeChild(c), sl(n);
            return;
          }
          a--;
        } else if (o === "$" || o === "$?" || o === "$~" || o === "$!" || o === "&")
          a++;
        else if (o === "html")
          Fd(
            e.ownerDocument.documentElement
          );
        else if (o === "head") {
          o = e.ownerDocument.head, Fd(o);
          for (var f = o.firstChild; f; ) {
            var x = f.nextSibling, E = f.nodeName;
            f[Ol] || E === "SCRIPT" || E === "STYLE" || E === "LINK" && f.rel.toLowerCase() === "stylesheet" || o.removeChild(f), f = x;
          }
        } else
          o === "body" && Fd(e.ownerDocument.body);
      o = c;
    } while (o);
    sl(n);
  }
  function hx(e, n) {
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
  function vx(e, n, o) {
    if (n = CSS.escape(n) !== n ? "r-" + btoa(n).replace(/=/g, "") : n, e.style.viewTransitionName = n, o != null && (e.style.viewTransitionClass = o), o = getComputedStyle(e), o.display === "inline") {
      if (n = e.getClientRects(), n.length === 1) var a = 1;
      else
        for (var c = a = 0; c < n.length; c++) {
          var f = n[c];
          0 < f.width && 0 < f.height && a++;
        }
      a === 1 && (e = e.style, e.display = n.length === 1 ? "inline-block" : "block", e.marginTop = "-" + o.paddingTop, e.marginBottom = "-" + o.paddingBottom);
    }
  }
  function yx(e, n) {
    e = e.style, n = n.style;
    var o = n != null ? n.hasOwnProperty("viewTransitionName") ? n.viewTransitionName : n.hasOwnProperty("view-transition-name") ? n["view-transition-name"] : null : null;
    e.viewTransitionName = o == null || typeof o == "boolean" ? "" : ("" + o).trim(), o = n != null ? n.hasOwnProperty("viewTransitionClass") ? n.viewTransitionClass : n.hasOwnProperty("view-transition-class") ? n["view-transition-class"] : null : null, e.viewTransitionClass = o == null || typeof o == "boolean" ? "" : ("" + o).trim(), e.display === "inline-block" && (n == null ? e.display = e.margin = "" : (o = n.display, e.display = o == null || typeof o == "boolean" ? "" : o, o = n.margin, o != null ? e.margin = o : (o = n.hasOwnProperty("marginTop") ? n.marginTop : n["margin-top"], e.marginTop = o == null || typeof o == "boolean" ? "" : o, n = n.hasOwnProperty("marginBottom") ? n.marginBottom : n["margin-bottom"], e.marginBottom = n == null || typeof n == "boolean" ? "" : n)));
  }
  function lE(e, n, o) {
    return o = o.ownerDocument.defaultView, {
      rect: e,
      abs: n.position === "absolute" || n.position === "fixed",
      clip: n.clipPath !== "none" || n.overflow !== "visible" || n.filter !== "none" || n.mask !== "none" || n.mask !== "none" || n.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= o.innerHeight && e.left <= o.innerWidth
    };
  }
  function Ud(e) {
    var n = e.getBoundingClientRect(), o = getComputedStyle(e);
    return lE(n, o, e);
  }
  function aE(e) {
    return e.documentElement.clientHeight;
  }
  function sE(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function cE(e, n, o, a, c, f, x, E, M) {
    var k = n.nodeType === 9 ? n : n.ownerDocument;
    try {
      var B = k.startViewTransition({
        update: function() {
          var I = k.defaultView, V = I.navigation && I.navigation.transition, fe = k.fonts.status;
          a();
          var xe = [];
          if (fe === "loaded" && (aE(k), k.fonts.status === "loading" && xe.push(k.fonts.ready)), fe = xe.length, e !== null)
            for (var je = e.suspenseyImages, U = 0, P = 0; P < je.length; P++) {
              var L = je[P];
              if (!L.complete) {
                var X = L.getBoundingClientRect();
                if (0 < X.bottom && 0 < X.right && X.top < I.innerHeight && X.left < I.innerWidth) {
                  if (U += kx(L), U > cc) {
                    xe.length = fe;
                    break;
                  }
                  L = new Promise(
                    sE.bind(L)
                  ), xe.push(L);
                }
              }
            }
          if (0 < xe.length)
            return I = Promise.race([
              Promise.all(xe),
              new Promise(function(ve) {
                return setTimeout(ve, 500);
              })
            ]).then(c, c), (V ? Promise.allSettled([V.finished, I]) : I).then(f, f);
          if (c(), V)
            return V.finished.then(
              f,
              f
            );
          f();
        },
        types: o
      });
      k.__reactViewTransition = B;
      var Q = [];
      return B.ready.then(
        function() {
          for (var I = k.documentElement.getAnimations({
            subtree: !0
          }), V = 0; V < I.length; V++) {
            var fe = I[V], xe = fe.effect, je = xe.pseudoElement;
            if (je != null && je.startsWith("::view-transition")) {
              Q.push(fe), fe = xe.getKeyframes();
              for (var U = je = void 0, P = !0, L = 0; L < fe.length; L++) {
                var X = fe[L], ve = X.width;
                if (je === void 0) je = ve;
                else if (je !== ve) {
                  P = !1;
                  break;
                }
                if (ve = X.height, U === void 0) U = ve;
                else if (U !== ve) {
                  P = !1;
                  break;
                }
                delete X.width, delete X.height, X.transform === "none" && delete X.transform;
              }
              P && je !== void 0 && U !== void 0 && (xe.setKeyframes(fe), P = getComputedStyle(
                xe.target,
                xe.pseudoElement
              ), P.width !== je || P.height !== U) && (P = fe[0], P.width = je, P.height = U, P = fe[fe.length - 1], P.width = je, P.height = U, xe.setKeyframes(fe));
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
        for (var I = 0; I < Q.length; I++)
          Q[I].cancel();
        k.__reactViewTransition === B && (k.__reactViewTransition = null), E();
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
      var f = o[c].effect;
      f !== null && f.target === e && f.pseudoElement === n && a.push(o[c]);
    }
    return a;
  }, sr.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function xx(e) {
    return {
      name: e,
      group: new sr("group", e),
      imagePair: new sr("image-pair", e),
      old: new sr("old", e),
      new: new sr("new", e)
    };
  }
  function dn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  dn.prototype.addEventListener = function(e, n, o) {
    var a = null, c = null;
    if (!(o != null && typeof o != "boolean" && (a = o.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var f = this._eventListeners;
      if (Sx(f, e, n, o) === -1) {
        var x = this, E = n;
        o != null && typeof o != "boolean" && o.once === !0 && (E = function(M) {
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
        ), a.addEventListener("abort", c, { once: !0 }), c = a.removeEventListener.bind(a, "abort", c)), a = nl(o), f.push({
          type: e,
          listener: n,
          optionsOrUseCapture: o,
          attachedListener: E,
          cleanup: c
        }), v(
          this._fragmentFiber.child,
          !1,
          uE,
          e,
          E,
          a
        );
      }
      this._eventListeners = f;
    }
  };
  function uE(e, n, o, a) {
    return w(e).addEventListener(
      n,
      o,
      a
    ), !1;
  }
  dn.prototype.removeEventListener = function(e, n, o) {
    var a = this._eventListeners;
    if (a !== null && (n = Sx(
      a,
      e,
      n,
      o
    ), n !== -1)) {
      var c = a[n];
      o = c.attachedListener;
      var f = c.cleanup;
      c = nl(c.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        fE,
        e,
        o,
        c
      ), a.splice(n, 1), f !== null && f();
    }
  };
  function fE(e, n, o, a) {
    return w(e).removeEventListener(
      n,
      o,
      a
    ), !1;
  }
  function nl(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function bx(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Sx(e, n, o, a) {
    if (e.length === 0) return -1;
    a = bx(a);
    for (var c = 0; c < e.length; c++) {
      var f = e[c];
      if (f.type === n && f.listener === o && bx(f.optionsOrUseCapture) === a)
        return c;
    }
    return -1;
  }
  dn.prototype.dispatchEvent = function(e) {
    var n = y(
      this._fragmentFiber
    );
    if (n === null) return !0;
    n = w(n);
    var o = this._eventListeners;
    if (o !== null && 0 < o.length || !e.bubbles) {
      var a = n.nodeType === 9 ? n.createComment("") : document.createTextNode("");
      if (o)
        for (var c = 0; c < o.length; c++) {
          var f = o[c];
          a.addEventListener(
            f.type,
            f.attachedListener,
            nl(f.optionsOrUseCapture)
          );
        }
      if (n.appendChild(a), e = a.dispatchEvent(e), o)
        for (c = 0; c < o.length; c++)
          f = o[c], a.removeEventListener(
            f.type,
            f.attachedListener,
            nl(f.optionsOrUseCapture)
          );
      return n.removeChild(a), e;
    }
    return n.dispatchEvent(e);
  }, dn.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      Cx,
      e,
      void 0,
      void 0
    );
  };
  function Cx(e, n) {
    return e.tag === 6 ? !1 : (e = w(e), _E(e, n));
  }
  dn.prototype.focusLast = function(e) {
    var n = [];
    v(
      this._fragmentFiber.child,
      !0,
      kd,
      n,
      void 0,
      void 0
    );
    for (var o = n.length - 1; 0 <= o && !Cx(n[o], e); o--) ;
  };
  function kd(e, n) {
    return n.push(e), !1;
  }
  dn.prototype.blur = function() {
    var e = y(
      this._fragmentFiber
    );
    e !== null && (e = w(e), e = fa(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      dE,
      e,
      void 0,
      void 0
    ));
  };
  function dE(e, n) {
    return e.tag === 6 ? !1 : (e = w(e), e === n || e.contains(n) ? (n.blur(), !0) : !1);
  }
  dn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      pE,
      e,
      void 0,
      void 0
    );
  };
  function pE(e, n) {
    return e.tag === 6 || (e = w(e), n.observe(e)), !1;
  }
  dn.prototype.unobserveUsing = function(e) {
    var n = this._observers;
    if (n !== null && n.has(e)) {
      n.delete(e), v(
        this._fragmentFiber.child,
        !1,
        mE,
        e,
        void 0,
        void 0
      );
      for (var o = n = 0; o < Ln.length; o++) {
        var a = Ln[o];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Ln[n++] = a;
      }
      Ln.length = n;
    }
  };
  function mE(e, n) {
    return e.tag === 6 || (e = w(e), n.unobserve(e)), !1;
  }
  var Ln = [], Hd = !1;
  function gE(e, n, o) {
    Ln.push({
      fragmentInstance: e,
      observer: n,
      instance: o
    }), Hd || (Hd = !0, wE(function() {
      Hd = !1;
      var a = Ln;
      Ln = [];
      for (var c = 0; c < a.length; c++) {
        var f = a[c];
        f.observer.unobserve(f.instance);
      }
    }));
  }
  dn.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      hE,
      e,
      void 0,
      void 0
    ), e;
  };
  function hE(e, n) {
    if (e.tag === 6) {
      e = e.stateNode;
      var o = e.ownerDocument.createRange();
      o.selectNodeContents(e), n.push.apply(n, o.getClientRects());
    } else
      e = w(e), n.push.apply(n, e.getClientRects());
    return !1;
  }
  dn.prototype.getRootNode = function(e) {
    var n = y(
      this._fragmentFiber
    );
    return n === null ? this : w(n).getRootNode(e);
  }, dn.prototype.compareDocumentPosition = function(e) {
    var n = y(
      this._fragmentFiber
    );
    if (n === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var o = [];
    v(
      this._fragmentFiber.child,
      !1,
      kd,
      o,
      void 0,
      void 0
    );
    var a = w(n);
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
      return o === e ? c = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (o = R(n)[1], o === null ? c = Node.DOCUMENT_POSITION_PRECEDING : (e = w(o).compareDocumentPosition(
        e
      ), c = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), c |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    n = w(o[0]), c = w(o[o.length - 1]);
    var f = _(this._fragmentFiber) ? n.parentElement : a;
    if (f == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = f.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY, f = f.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var x = n.compareDocumentPosition(e), E = c.compareDocumentPosition(e), M = x & Node.DOCUMENT_POSITION_CONTAINED_BY || E & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return E = a && f && x & Node.DOCUMENT_POSITION_FOLLOWING && E & Node.DOCUMENT_POSITION_PRECEDING, n = a && n === e || f && c === e || M || E ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && n === e || !f && c === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : x, n & Node.DOCUMENT_POSITION_DISCONNECTED || n & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || vE(
      n,
      this._fragmentFiber,
      o[0],
      o[o.length - 1],
      e
    ) ? n : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function vE(e, n, o, a, c) {
    var f = Lo(c);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (o = !!f)
        e: {
          for (; f !== null; ) {
            if (f.tag === 7 && (f === n || f.alternate === n)) {
              o = !0;
              break e;
            }
            f = f.return;
          }
          o = !1;
        }
      return o;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (f === null)
        return f = c.ownerDocument, c === f || c === f.documentElement || c === f.body;
      e: {
        for (f = n, n = y(n); f !== null; ) {
          if (!(f.tag !== 5 && f.tag !== 3 && f.tag !== 27 || f !== n && f.alternate !== n)) {
            f = !0;
            break e;
          }
          f = f.return;
        }
        f = !1;
      }
      return f;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((n = !!f) && !(n = f === o) && (n = z(
      o,
      f,
      N
    ), n === null ? n = !1 : (v(
      n,
      !0,
      A,
      f,
      o
    ), f = T, T = null, n = f !== null)), n) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((n = !!f) && !(n = f === a) && (n = z(
      a,
      f,
      N
    ), n === null ? n = !1 : (v(
      n,
      !0,
      O,
      f,
      a
    ), f = T, D = T = null, n = f !== null)), n) : !1;
  }
  function _x(e, n) {
    var o = e.ownerDocument.createRange();
    o.selectNodeContents(e), e = o.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      n ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  dn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(l(566));
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      kd,
      n,
      void 0,
      void 0
    );
    var o = e !== !1;
    if (n.length === 0) {
      var a = R(
        this._fragmentFiber
      );
      if (a = o ? a[1] || a[0] || y(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = w(a), _x(e, o);
        return;
      }
      if (a = w(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          o = "host" in a ? a.host : null, o !== null && o.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = o ? n.length - 1 : 0; a !== (o ? -1 : n.length); ) {
      var c = n[a];
      c.tag === 6 ? (c = w(c), _x(c, o)) : w(c).scrollIntoView(e), a += o ? -1 : 1;
    }
  };
  function yE(e, n) {
    return e = w(e), wx(e, n), !1;
  }
  function wx(e, n) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(n);
  }
  function Rx(e, n) {
    var o = n._eventListeners;
    if (o !== null)
      for (var a = 0; a < o.length; a++) {
        var c = o[a];
        e.addEventListener(
          c.type,
          c.attachedListener,
          nl(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (o = n._observers, o !== null && o.forEach(function(f) {
      for (var x = 0, E = 0; E < Ln.length; E++) {
        var M = Ln[E];
        (M.fragmentInstance !== n || M.observer !== f || M.instance !== e) && (Ln[x++] = M);
      }
      Ln.length = x, f.observe(e);
    }), wx(e, n));
  }
  function xE(e, n) {
    var o = n._eventListeners;
    if (o !== null)
      for (var a = 0; a < o.length; a++) {
        var c = o[a];
        e.removeEventListener(
          c.type,
          c.attachedListener,
          nl(c.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (o = n._observers, o !== null && o.forEach(function(f) {
      typeof f.rootMargin == "string" ? gE(
        n,
        f,
        e
      ) : f.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(n));
  }
  function Ld(e) {
    var n = e.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var o = n;
      switch (n = n.nextSibling, o.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ld(o), Qa(o);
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
  function bE(e, n, o, a) {
    for (; e.nodeType === 1; ) {
      var c = o;
      if (e.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Ol])
          switch (n) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (f = e.getAttribute("rel"), f === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (f !== c.rel || e.getAttribute("href") !== (c.href == null || c.href === "" ? null : c.href) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin) || e.getAttribute("title") !== (c.title == null ? null : c.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (f = e.getAttribute("src"), (f !== (c.src == null ? null : c.src) || e.getAttribute("type") !== (c.type == null ? null : c.type) || e.getAttribute("crossorigin") !== (c.crossOrigin == null ? null : c.crossOrigin)) && f && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (n === "input" && e.type === "hidden") {
        var f = c.name == null ? null : "" + c.name;
        if (c.type === "hidden" && e.getAttribute("name") === f)
          return e;
      } else return e;
      if (e = wn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function SE(e, n, o) {
    if (n === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !o || (e = wn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ex(e, n) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = wn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Vd(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Bd(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function CE(e, n) {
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
  var Gd = null;
  function Tx(e) {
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
  function Mx(e) {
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
  function _E(e, n) {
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
  function wE(e) {
    mx(function() {
      mx(function(n) {
        return e(n);
      });
    });
  }
  function Ox(e, n, o) {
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
  function Dx(e, n, o) {
    for (var a in o) {
      var c = o[a];
      o.hasOwnProperty(a) && c != null && Ke(e, n, a, null, W1, c);
    }
    o.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === qn && (e.onclick = null), Qa(e);
  }
  function Fd(e) {
    for (var n = e.attributes; n.length; )
      e.removeAttributeNode(n[0]);
    Qa(e);
  }
  var Rn = /* @__PURE__ */ new Map(), Ax = /* @__PURE__ */ new Set();
  function da(e) {
    if (typeof e.getRootNode == "function") {
      var n = e.getRootNode();
      if (n.nodeType === 9 || n.nodeType === 11) return n;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var $i = de.d;
  de.d = {
    f: RE,
    r: EE,
    D: TE,
    C: ME,
    L: OE,
    m: DE,
    X: NE,
    S: AE,
    M: jE
  };
  function RE() {
    var e = $i.f(), n = ec();
    return e || n;
  }
  function EE(e) {
    var n = Sr(e);
    n !== null && n.tag === 5 && n.type === "form" ? jv(n) : $i.r(e);
  }
  var il = typeof document > "u" ? null : document;
  function Nx(e, n, o) {
    var a = il;
    if (a && typeof n == "string" && n) {
      var c = vn(n);
      c = 'link[rel="' + e + '"][href="' + c + '"]', typeof o == "string" && (c += '[crossorigin="' + o + '"]'), Ax.has(c) || (Ax.add(c), e = { rel: e, crossOrigin: o, href: n }, a.querySelector(c) === null && (n = a.createElement("link"), Nt(n, "link", e), St(n), a.head.appendChild(n)));
    }
  }
  function TE(e) {
    $i.D(e), Nx("dns-prefetch", e, null);
  }
  function ME(e, n) {
    $i.C(e, n), Nx("preconnect", e, n);
  }
  function OE(e, n, o) {
    $i.L(e, n, o);
    var a = il;
    if (a && e && n) {
      var c = 'link[rel="preload"][as="' + vn(n) + '"]';
      n === "image" && o && o.imageSrcSet ? (c += '[imagesrcset="' + vn(
        o.imageSrcSet
      ) + '"]', typeof o.imageSizes == "string" && (c += '[imagesizes="' + vn(
        o.imageSizes
      ) + '"]')) : c += '[href="' + vn(e) + '"]';
      var f = c;
      switch (n) {
        case "style":
          f = ol(e);
          break;
        case "script":
          f = rl(e);
      }
      if (!(Rn.has(f) || (e = $(
        {
          rel: "preload",
          href: n === "image" && o && o.imageSrcSet ? void 0 : e,
          as: n
        },
        o
      ), Rn.set(f, e), a.querySelector(c) !== null || n === "style" && a.querySelector(pa(f)) || n === "script" && a.querySelector(ma(f))))) {
        var x = a.createElement("link");
        Nt(x, "link", e), n === "style" && (x[Za] = !0, x.onload = x.onerror = function() {
          Fg(x);
        }), St(x), a.head.appendChild(x);
      }
    }
  }
  function DE(e, n) {
    $i.m(e, n);
    var o = il;
    if (o && e) {
      var a = n && typeof n.as == "string" ? n.as : "script", c = 'link[rel="modulepreload"][as="' + vn(a) + '"][href="' + vn(e) + '"]', f = c;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          f = rl(e);
      }
      if (!Rn.has(f) && (e = $({ rel: "modulepreload", href: e }, n), Rn.set(f, e), o.querySelector(c) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (o.querySelector(ma(f)))
              return;
        }
        a = o.createElement("link"), Nt(a, "link", e), St(a), o.head.appendChild(a);
      }
    }
  }
  function AE(e, n, o) {
    $i.S(e, n, o);
    var a = il;
    if (a && e) {
      var c = Cr(a).hoistableStyles, f = ol(e);
      n = n || "default";
      var x = c.get(f);
      if (!x) {
        var E = { loading: 0, preload: null };
        if (x = a.querySelector(
          pa(f)
        ))
          E.loading = 5;
        else {
          e = $(
            { rel: "stylesheet", href: e, "data-precedence": n },
            o
          ), (o = Rn.get(f)) && qd(e, o);
          var M = x = a.createElement("link");
          St(M), Nt(M, "link", e), M._p = new Promise(function(k, B) {
            M.onload = k, M.onerror = B;
          }), M.addEventListener("load", function() {
            E.loading |= 1;
          }), M.addEventListener("error", function() {
            E.loading |= 2;
          }), E.loading |= 4, ac(x, n, a);
        }
        x = {
          type: "stylesheet",
          instance: x,
          count: 1,
          state: E
        }, c.set(f, x);
      }
    }
  }
  function NE(e, n) {
    $i.X(e, n);
    var o = il;
    if (o && e) {
      var a = Cr(o).hoistableScripts, c = rl(e), f = a.get(c);
      f || (f = o.querySelector(ma(c)), f || (e = $({ src: e, async: !0 }, n), (n = Rn.get(c)) && Kd(e, n), f = o.createElement("script"), St(f), Nt(f, "link", e), o.head.appendChild(f)), f = {
        type: "script",
        instance: f,
        count: 1,
        state: null
      }, a.set(c, f));
    }
  }
  function jE(e, n) {
    $i.M(e, n);
    var o = il;
    if (o && e) {
      var a = Cr(o).hoistableScripts, c = rl(e), f = a.get(c);
      f || (f = o.querySelector(ma(c)), f || (e = $({ src: e, async: !0, type: "module" }, n), (n = Rn.get(c)) && Kd(e, n), f = o.createElement("script"), St(f), Nt(f, "link", e), o.head.appendChild(f)), f = {
        type: "script",
        instance: f,
        count: 1,
        state: null
      }, a.set(c, f));
    }
  }
  function jx(e, n, o, a) {
    var c = (c = Lt.current) ? da(c) : null;
    if (!c) throw Error(l(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof o.precedence == "string" && typeof o.href == "string" ? (o = ol(o.href), n = Cr(
          c
        ).hoistableStyles, a = n.get(o), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, n.set(o, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (o.rel === "stylesheet" && typeof o.href == "string" && typeof o.precedence == "string") {
          e = ol(o.href);
          var f = Cr(
            c
          ).hoistableStyles, x = f.get(e);
          if (x || (c = c.ownerDocument || c, x = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, f.set(e, x), (f = c.querySelector(
            pa(e)
          )) ? f._p || (x.instance = f, x.state.loading = 5) : (f = Rn.get(e), f || (f = {
            rel: "preload",
            as: "style",
            href: o.href,
            crossOrigin: o.crossOrigin,
            integrity: o.integrity,
            media: o.media,
            hrefLang: o.hrefLang,
            referrerPolicy: o.referrerPolicy
          }, Rn.set(e, f)), PE(
            c,
            e,
            f,
            x.state
          ))), n && a === null)
            throw Error(l(528, ""));
          return x;
        }
        if (n && a !== null)
          throw Error(l(529, ""));
        return null;
      case "script":
        return n = o.async, o = o.src, typeof o == "string" && n && typeof n != "function" && typeof n != "symbol" ? (o = rl(o), n = Cr(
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
  function ol(e) {
    return 'href="' + vn(e) + '"';
  }
  function pa(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Px(e) {
    return $({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function PE(e, n, o, a) {
    if (n = e.querySelector(
      'link[rel="preload"][as="style"][' + n + "]"
    )) {
      if (n[Za] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      n = e.createElement("link"), n[Za] = !0, n.onload = n.onerror = Fg.bind(null, n), Nt(n, "link", o), St(n), e.head.appendChild(n);
    a.preload = n, n.addEventListener("load", function() {
      return a.loading |= 1;
    }), n.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function rl(e) {
    return '[src="' + vn(e) + '"]';
  }
  function ma(e) {
    return "script[async]" + e;
  }
  function zx(e, n, o) {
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
          ), St(a), Nt(a, "style", c), ac(a, o.precedence, e), n.instance = a;
        case "stylesheet":
          c = ol(o.href);
          var f = e.querySelector(
            pa(c)
          );
          if (f)
            return n.state.loading |= 4, n.instance = f, St(f), f;
          a = Px(o), (c = Rn.get(c)) && qd(a, c), f = (e.ownerDocument || e).createElement("link"), St(f);
          var x = f;
          return x._p = new Promise(function(E, M) {
            x.onload = E, x.onerror = M;
          }), Nt(f, "link", a), n.state.loading |= 4, ac(f, o.precedence, e), n.instance = f;
        case "script":
          return f = rl(o.src), (c = e.querySelector(
            ma(f)
          )) ? (n.instance = c, St(c), c) : (a = o, (c = Rn.get(f)) && (a = $({}, o), Kd(a, c)), e = e.ownerDocument || e, c = e.createElement("script"), St(c), Nt(c, "link", a), e.head.appendChild(c), n.instance = c);
        case "void":
          return null;
        default:
          throw Error(l(443, n.type));
      }
    else
      n.type === "stylesheet" && (n.state.loading & 4) === 0 && (a = n.instance, n.state.loading |= 4, ac(a, o.precedence, e));
    return n.instance;
  }
  function ac(e, n, o) {
    for (var a = o.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), c = a.length ? a[a.length - 1] : null, f = c, x = 0; x < a.length; x++) {
      var E = a[x];
      if (E.dataset.precedence === n) f = E;
      else if (f !== c) break;
    }
    f ? f.parentNode.insertBefore(e, f.nextSibling) : (n = o.nodeType === 9 ? o.head : o, n.insertBefore(e, n.firstChild));
  }
  function qd(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.title == null && (e.title = n.title);
  }
  function Kd(e, n) {
    e.crossOrigin == null && (e.crossOrigin = n.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy), e.integrity == null && (e.integrity = n.integrity);
  }
  var sc = null;
  function $x(e, n, o) {
    if (sc === null) {
      var a = /* @__PURE__ */ new Map(), c = sc = /* @__PURE__ */ new Map();
      c.set(o, a);
    } else
      c = sc, a = c.get(o), a || (a = /* @__PURE__ */ new Map(), c.set(o, a));
    if (a.has(e)) return a;
    for (a.set(e, null), o = o.getElementsByTagName(e), c = 0; c < o.length; c++) {
      var f = o[c];
      if (!(f[Ol] || f[Tt] || e === "link" && f.getAttribute("rel") === "stylesheet") && f.namespaceURI !== "http://www.w3.org/2000/svg") {
        var x = f.getAttribute(n) || "";
        x = e + x;
        var E = a.get(x);
        E ? E.push(f) : a.set(x, [f]);
      }
    }
    return a;
  }
  function Yd(e, n, o) {
    e = e.ownerDocument || e, e.head.insertBefore(
      o,
      n === "title" ? e.querySelector("head > title") : null
    );
  }
  function zE(e, n, o) {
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
  function Ix(e, n) {
    return e === "img" && n.src != null && n.src !== "" && n.onLoad == null && n.loading !== "lazy";
  }
  function Ux(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function kx(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Hx(e, n) {
    typeof n.decode == "function" && (e.imgCount++, n.complete || (e.imgBytes += kx(n), e.suspenseyImages.push(n)), e = UE.bind(e), n.decode().then(e, e));
  }
  function $E(e, n, o, a) {
    if (o.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (o.state.loading & 4) === 0) {
      if (o.instance === null) {
        var c = ol(a.href), f = n.querySelector(
          pa(c)
        );
        if (f) {
          n = f._p, n !== null && typeof n == "object" && typeof n.then == "function" && (e.count++, e = ga.bind(e), n.then(e, e)), o.state.loading |= 4, o.instance = f, St(f);
          return;
        }
        f = n.ownerDocument || n, a = Px(a), (c = Rn.get(c)) && qd(a, c), f = f.createElement("link"), St(f);
        var x = f;
        x._p = new Promise(function(E, M) {
          x.onload = E, x.onerror = M;
        }), Nt(f, "link", a), o.instance = f;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(o, n), (n = o.state.preload) && (o.state.loading & 3) === 0 && (e.count++, o = ga.bind(e), n.addEventListener("load", o), n.addEventListener("error", o));
    }
  }
  var cc = 0;
  function IE(e, n) {
    return e.stylesheets && e.count === 0 && fc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(o) {
      var a = setTimeout(function() {
        if (e.stylesheets && fc(e, e.stylesheets), e.unsuspend) {
          var f = e.unsuspend;
          e.unsuspend = null, f();
        }
      }, 6e4 + n);
      0 < e.imgBytes && cc === 0 && (cc = 62500 * tE());
      var c = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && fc(e, e.stylesheets), e.unsuspend)) {
            var f = e.unsuspend;
            e.unsuspend = null, f();
          }
        },
        (e.imgBytes > cc ? 50 : 800) + n
      );
      return e.unsuspend = o, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(c);
      };
    } : null;
  }
  function Lx(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) fc(e, e.stylesheets);
      else if (e.unsuspend) {
        var n = e.unsuspend;
        e.unsuspend = null, n();
      }
    }
  }
  function ga() {
    this.count--, Lx(this);
  }
  function UE() {
    this.imgCount--, Lx(this);
  }
  var uc = null;
  function fc(e, n) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, uc = /* @__PURE__ */ new Map(), n.forEach(kE, e), uc = null, ga.call(e));
  }
  function kE(e, n) {
    if (!(n.state.loading & 4)) {
      var o = uc.get(e);
      if (o) var a = o.get(null);
      else {
        o = /* @__PURE__ */ new Map(), uc.set(e, o);
        for (var c = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), f = 0; f < c.length; f++) {
          var x = c[f];
          (x.nodeName === "LINK" || x.getAttribute("media") !== "not all") && (o.set(x.dataset.precedence, x), a = x);
        }
        a && o.set(null, a);
      }
      c = n.instance, x = c.getAttribute("data-precedence"), f = o.get(x) || a, f === a && o.set(null, c), o.set(x, c), this.count++, a = ga.bind(this), c.addEventListener("load", a), c.addEventListener("error", a), f ? f.parentNode.insertBefore(c, f.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(c, e.firstChild)), n.state.loading |= 4;
    }
  }
  var ll = {
    $$typeof: he,
    Provider: null,
    Consumer: null,
    _currentValue: H,
    _currentValue2: H,
    _threadCount: 0
  };
  function HE(e, n, o, a, c, f, x, E, M) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Tu(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Tu(0), this.hiddenUpdates = Tu(null), this.identifierPrefix = a, this.onUncaughtError = c, this.onCaughtError = f, this.onRecoverableError = x, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = M, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Vx(e, n, o, a, c, f, x, E, M, k, B, Q) {
    return e = new HE(
      e,
      n,
      o,
      x,
      M,
      k,
      B,
      Q,
      E
    ), n = 1, f === !0 && (n |= 24), f = Kt(3, null, null, n), e.current = f, f.stateNode = e, n = cf(), n.refCount++, e.pooledCache = n, n.refCount++, f.memoizedState = {
      element: a,
      isDehydrated: o,
      cache: n
    }, pf(f), e;
  }
  function Bx(e) {
    return e ? (e = Nr, e) : Nr;
  }
  function Gx(e, n, o, a, c, f) {
    c = Bx(c), a.context === null ? a.context = c : a.pendingContext = c, a = so(n), a.payload = { element: o }, f = f === void 0 ? null : f, f !== null && (a.callback = f), o = co(e, a, n), o !== null && (Qt(o, e, n), ql(o, e, n));
  }
  function Fx(e, n) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var o = e.retryLane;
      e.retryLane = o !== 0 && o < n ? o : n;
    }
  }
  function Xd(e, n) {
    Fx(e, n), (e = e.alternate) && Fx(e, n);
  }
  function qx(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = Fo(e, 67108864);
      n !== null && Qt(n, e, 67108864), Xd(e, 67108864);
    }
  }
  function Kx(e) {
    if (e.tag === 13 || e.tag === 31) {
      var n = fn();
      n = Mu(n);
      var o = Fo(e, n);
      o !== null && Qt(o, e, n), Xd(e, n);
    }
  }
  var al = !0;
  function LE(e, n, o, a) {
    var c = se.T;
    se.T = null;
    var f = de.p;
    try {
      de.p = 2, Zd(e, n, o, a);
    } finally {
      de.p = f, se.T = c;
    }
  }
  function VE(e, n, o, a) {
    var c = se.T;
    se.T = null;
    var f = de.p;
    try {
      de.p = 8, Zd(e, n, o, a);
    } finally {
      de.p = f, se.T = c;
    }
  }
  function Zd(e, n, o, a) {
    if (al) {
      var c = Qd(a);
      if (c === null)
        Ad(
          e,
          n,
          a,
          dc,
          o
        ), Xx(e, a);
      else if (GE(
        c,
        e,
        n,
        o,
        a
      ))
        a.stopPropagation();
      else if (Xx(e, a), n & 4 && -1 < BE.indexOf(e)) {
        for (; c !== null; ) {
          var f = Sr(c);
          if (f !== null)
            switch (f.tag) {
              case 3:
                if (f = f.stateNode, f.current.memoizedState.isDehydrated) {
                  var x = Ho(f.pendingLanes);
                  if (x !== 0) {
                    var E = f;
                    for (E.pendingLanes |= 2, E.entangledLanes |= 2; x; ) {
                      var M = 1 << 31 - on(x);
                      E.entanglements[1] |= M, x &= ~M;
                    }
                    ni(f), (Be & 6) === 0 && (Qs = tn() + 500, sa(0));
                  }
                }
                break;
              case 31:
              case 13:
                E = Fo(f, 2), E !== null && Qt(E, f, 2), ec(), Xd(f, 2);
            }
          if (f = Qd(a), f === null && Ad(
            e,
            n,
            a,
            dc,
            o
          ), f === c) break;
          c = f;
        }
        c !== null && a.stopPropagation();
      } else
        Ad(
          e,
          n,
          a,
          null,
          o
        );
    }
  }
  function Qd(e) {
    return e = zu(e), Jd(e);
  }
  var dc = null;
  function Jd(e) {
    if (dc = null, e = Lo(e), e !== null) {
      var n = u(e);
      if (n === null) e = null;
      else {
        var o = n.tag;
        if (o === 13) {
          if (e = d(n), e !== null) return e;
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
    return dc = e, null;
  }
  function Yx(e) {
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
        switch (tR()) {
          case jg:
            return 2;
          case Pg:
            return 8;
          case Fa:
          case nR:
            return 32;
          case zg:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Wd = !1, Co = null, _o = null, wo = null, ha = /* @__PURE__ */ new Map(), va = /* @__PURE__ */ new Map(), Ro = [], BE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Xx(e, n) {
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
        ha.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        va.delete(n.pointerId);
    }
  }
  function ya(e, n, o, a, c, f) {
    return e === null || e.nativeEvent !== f ? (e = {
      blockedOn: n,
      domEventName: o,
      eventSystemFlags: a,
      nativeEvent: f,
      targetContainers: [c]
    }, n !== null && (n = Sr(n), n !== null && qx(n)), e) : (e.eventSystemFlags |= a, n = e.targetContainers, c !== null && n.indexOf(c) === -1 && n.push(c), e);
  }
  function GE(e, n, o, a, c) {
    switch (n) {
      case "focusin":
        return Co = ya(
          Co,
          e,
          n,
          o,
          a,
          c
        ), !0;
      case "dragenter":
        return _o = ya(
          _o,
          e,
          n,
          o,
          a,
          c
        ), !0;
      case "mouseover":
        return wo = ya(
          wo,
          e,
          n,
          o,
          a,
          c
        ), !0;
      case "pointerover":
        var f = c.pointerId;
        return ha.set(
          f,
          ya(
            ha.get(f) || null,
            e,
            n,
            o,
            a,
            c
          )
        ), !0;
      case "gotpointercapture":
        return f = c.pointerId, va.set(
          f,
          ya(
            va.get(f) || null,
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
  function Zx(e) {
    var n = Lo(e.target);
    if (n !== null) {
      var o = u(n);
      if (o !== null) {
        if (n = o.tag, n === 13) {
          if (n = d(o), n !== null) {
            e.blockedOn = n, Vg(e.priority, function() {
              Kx(o);
            });
            return;
          }
        } else if (n === 31) {
          if (n = p(o), n !== null) {
            e.blockedOn = n, Vg(e.priority, function() {
              Kx(o);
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
  function pc(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var o = Qd(e.nativeEvent);
      if (o === null) {
        o = e.nativeEvent;
        var a = new o.constructor(
          o.type,
          o
        );
        Pu = a, o.target.dispatchEvent(a), Pu = null;
      } else
        return n = Sr(o), n !== null && qx(n), e.blockedOn = o, !1;
      n.shift();
    }
    return !0;
  }
  function Qx(e, n, o) {
    pc(e) && o.delete(n);
  }
  function FE() {
    Wd = !1, Co !== null && pc(Co) && (Co = null), _o !== null && pc(_o) && (_o = null), wo !== null && pc(wo) && (wo = null), ha.forEach(Qx), va.forEach(Qx);
  }
  function mc(e, n) {
    e.blockedOn === n && (e.blockedOn = null, Wd || (Wd = !0, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      FE
    )));
  }
  var gc = null;
  function Jx(e) {
    gc !== e && (gc = e, t.unstable_scheduleCallback(
      t.unstable_NormalPriority,
      function() {
        gc === e && (gc = null);
        for (var n = 0; n < e.length; n += 3) {
          var o = e[n], a = e[n + 1], c = e[n + 2];
          if (typeof a != "function") {
            if (Jd(a || o) === null)
              continue;
            break;
          }
          var f = Sr(o);
          f !== null && (e.splice(n, 3), n -= 3, Pf(
            f,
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
  function sl(e) {
    function n(M) {
      return mc(M, e);
    }
    Co !== null && mc(Co, e), _o !== null && mc(_o, e), wo !== null && mc(wo, e), ha.forEach(n), va.forEach(n);
    for (var o = 0; o < Ro.length; o++) {
      var a = Ro[o];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Ro.length && (o = Ro[0], o.blockedOn === null); )
      Zx(o), o.blockedOn === null && Ro.shift();
    if (o = (e.ownerDocument || e).$$reactFormReplay, o != null)
      for (a = 0; a < o.length; a += 3) {
        var c = o[a], f = o[a + 1], x = c[qt] || null;
        if (typeof f == "function")
          x || Jx(o);
        else if (x) {
          var E = null;
          if (f && f.hasAttribute("formAction")) {
            if (c = f, x = f[qt] || null)
              E = x.formAction;
            else if (Jd(c) !== null) continue;
          } else E = x.action;
          typeof E == "function" ? o[a + 1] = E : (o.splice(a, 3), a -= 3), Jx(o);
        }
      }
  }
  function Wx() {
    function e(f) {
      f.canIntercept && f.info === "react-transition" && f.intercept({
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
        var f = navigation.currentEntry;
        f && f.url != null && navigation.navigate(f.url, {
          state: f.getState(),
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
  function ep(e) {
    this._internalRoot = e;
  }
  hc.prototype.render = ep.prototype.render = function(e) {
    var n = this._internalRoot;
    if (n === null) throw Error(l(409));
    var o = n.current, a = fn();
    Gx(o, a, e, n, null, null);
  }, hc.prototype.unmount = ep.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var n = e.containerInfo;
      Gx(e.current, 2, null, e, null, null), ec(), n[br] = null;
    }
  };
  function hc(e) {
    this._internalRoot = e;
  }
  hc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var n = Lg();
      e = { blockedOn: null, target: e, priority: n };
      for (var o = 0; o < Ro.length && n !== 0 && n < Ro[o].priority; o++) ;
      Ro.splice(o, 0, e), o === 0 && Zx(e);
    }
  };
  var eb = i.version;
  if (eb !== "19.3.1")
    throw Error(
      l(
        527,
        eb,
        "19.3.1"
      )
    );
  de.findDOMNode = function(e) {
    var n = e._reactInternals;
    if (n === void 0)
      throw typeof e.render == "function" ? Error(l(188)) : (e = Object.keys(e).join(","), Error(l(268, e)));
    return e = b(n), e = e !== null ? C(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var qE = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: se,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var vc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!vc.isDisabled && vc.supportsFiber)
      try {
        El = vc.inject(
          qE
        ), nn = vc;
      } catch {
      }
  }
  return ba.createRoot = function(e, n) {
    if (!s(e)) throw Error(l(299));
    var o = !1, a = "", c = Bv, f = Gv, x = Fv;
    return n != null && (n.unstable_strictMode === !0 && (o = !0), n.identifierPrefix !== void 0 && (a = n.identifierPrefix), n.onUncaughtError !== void 0 && (c = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError)), n = Vx(
      e,
      1,
      !1,
      null,
      null,
      o,
      a,
      null,
      c,
      f,
      x,
      Wx
    ), e[br] = n.current, Dd(e), new ep(n);
  }, ba.hydrateRoot = function(e, n, o) {
    if (!s(e)) throw Error(l(299));
    var a = !1, c = "", f = Bv, x = Gv, E = Fv, M = null;
    return o != null && (o.unstable_strictMode === !0 && (a = !0), o.identifierPrefix !== void 0 && (c = o.identifierPrefix), o.onUncaughtError !== void 0 && (f = o.onUncaughtError), o.onCaughtError !== void 0 && (x = o.onCaughtError), o.onRecoverableError !== void 0 && (E = o.onRecoverableError), o.formState !== void 0 && (M = o.formState)), n = Vx(
      e,
      1,
      !0,
      n,
      o ?? null,
      a,
      c,
      M,
      f,
      x,
      E,
      Wx
    ), n.context = Bx(null), o = n.current, a = fn(), a = Mu(a), c = so(a), c.callback = null, co(o, c, a), o = a, n.current.lanes = o, Ml(n, o), ni(n), e[br] = n.current, Dd(e), new hc(n);
  }, ba.version = "19.3.1", ba;
}
var gb;
function OT() {
  if (gb) return ip.exports;
  gb = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (i) {
        console.error(i);
      }
  }
  return t(), ip.exports = MT(), ip.exports;
}
var DT = OT(), m = Dm();
const pl = /* @__PURE__ */ C0(m), Et = /* @__PURE__ */ YE({
  __proto__: null,
  default: pl
}, [m]);
async function Up(t, i) {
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
function N0(t, i) {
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
function Vc(t, i, r) {
  const [l, s] = m.useState({});
  return m.useEffect(() => {
    const u = new AbortController(), d = u.signal;
    return s({}), (i === "connections" || i === "pricing") && t.hasCapability(No.routes) ? Up((p) => Tm(t, p, d, 100), d).then((p) => {
      d.aborted || s({ routes: p.filter((g) => g.status === "published") });
    }).catch(() => {
      d.aborted || s({ failed: !0 });
    }) : i === "routes" && t.hasCapability(No.pricing) && Up((p) => Em(t, p, d, 100), d).then((p) => {
      d.aborted || s({ prices: p });
    }).catch(() => {
      d.aborted || s({ failed: !0 });
    }), () => u.abort();
  }, [i, r, t]), l;
}
function kp(t, i) {
  const r = /* @__PURE__ */ new Set();
  for (const l of t) {
    const s = l.routingPolicy;
    for (const u of [l, ...(s == null ? void 0 : s.targets) ?? [], ...(s == null ? void 0 : s.fallbacks) ?? [], ...(s == null ? void 0 : s.overrides) ?? []])
      ("pricingRevision" in i ? i.pricingRevision === u.pricingRevision : zt(i) === zt(u)) && r.add(u.upstreamModel);
  }
  return [...r];
}
function AT(t, i) {
  const r = m.createContext(i), l = (u) => {
    const { children: d, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: d });
  };
  l.displayName = t + "Provider";
  function s(u) {
    const d = m.useContext(r);
    if (d) return d;
    if (i !== void 0) return i;
    throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return [l, s];
}
function j0(t, i = []) {
  let r = [];
  function l(u, d) {
    const p = m.createContext(d), g = r.length;
    r = [...r, d];
    const b = (v) => {
      var T;
      const { scope: y, children: _, ...R } = v, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useMemo(() => R, Object.values(R));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: w, children: _ });
    };
    b.displayName = u + "Provider";
    function C(v, y) {
      var S;
      const _ = ((S = y == null ? void 0 : y[t]) == null ? void 0 : S[g]) || p, R = m.useContext(_);
      if (R) return R;
      if (d !== void 0) return d;
      throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return [b, C];
  }
  const s = () => {
    const u = r.map((d) => m.createContext(d));
    return function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    };
  };
  return s.scopeName = t, [l, NT(s, ...i)];
}
function NT(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = () => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return function(u) {
      const d = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    };
  };
  return r.scopeName = i.scopeName, r;
}
function hb(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
function P0(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = hb(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : hb(t[s], null);
        }
      };
  };
}
function Fi(...t) {
  return m.useCallback(P0(...t), t);
}
function ki(t, i, { checkForDefaultPrevented: r = !0 } = {}) {
  return function(s) {
    if (t == null || t(s), r === !1 || !s.defaultPrevented)
      return i == null ? void 0 : i(s);
  };
}
var Bc = globalThis != null && globalThis.document ? m.useLayoutEffect : () => {
}, jT = Et[" useId ".trim().toString()] || (() => {
}), PT = 0;
function sp(t) {
  const [i, r] = m.useState(jT());
  return Bc(() => {
    r((l) => l ?? String(PT++));
  }, [t]), t || (i ? `radix-${i}` : "");
}
function vl(t) {
  const i = m.useRef(t);
  return m.useEffect(() => {
    i.current = t;
  }), m.useMemo(() => (...r) => {
    var l;
    return (l = i.current) == null ? void 0 : l.call(i, ...r);
  }, []);
}
function zT({
  prop: t,
  defaultProp: i,
  onChange: r = () => {
  }
}) {
  const [l, s] = $T({ defaultProp: i, onChange: r }), u = t !== void 0, d = u ? t : l, p = vl(r), g = m.useCallback(
    (b) => {
      if (u) {
        const v = typeof b == "function" ? b(t) : b;
        v !== t && p(v);
      } else
        s(b);
    },
    [u, t, s, p]
  );
  return [d, g];
}
function $T({
  defaultProp: t,
  onChange: i
}) {
  const r = m.useState(t), [l] = r, s = m.useRef(l), u = vl(i);
  return m.useEffect(() => {
    s.current !== l && (u(l), s.current = l);
  }, [l, s, u]), r;
}
var Ht = A0();
const IT = /* @__PURE__ */ C0(Ht);
// @__NO_SIDE_EFFECTS__
function z0(t) {
  const i = /* @__PURE__ */ UT(t), r = m.forwardRef((l, s) => {
    const { children: u, ...d } = l, p = m.Children.toArray(u), g = p.find(HT);
    if (g) {
      const b = g.props.children, C = p.map((v) => v === g ? m.Children.count(b) > 1 ? m.Children.only(null) : m.isValidElement(b) ? b.props.children : null : v);
      return /* @__PURE__ */ h.jsx(i, { ...d, ref: s, children: m.isValidElement(b) ? m.cloneElement(b, void 0, C) : null });
    }
    return /* @__PURE__ */ h.jsx(i, { ...d, ref: s, children: u });
  });
  return r.displayName = `${t}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function UT(t) {
  const i = m.forwardRef((r, l) => {
    const { children: s, ...u } = r;
    if (m.isValidElement(s)) {
      const d = VT(s), p = LT(u, s.props);
      return s.type !== m.Fragment && (p.ref = l ? P0(l, d) : d), m.cloneElement(s, p);
    }
    return m.Children.count(s) > 1 ? m.Children.only(null) : null;
  });
  return i.displayName = `${t}.SlotClone`, i;
}
var $0 = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function kT(t) {
  const i = ({ children: r }) => /* @__PURE__ */ h.jsx(h.Fragment, { children: r });
  return i.displayName = `${t}.Slottable`, i.__radixId = $0, i;
}
function HT(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === $0;
}
function LT(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      u(...p), s(...p);
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" && (r[l] = [s, u].filter(Boolean).join(" "));
  }
  return { ...t, ...r };
}
function VT(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
var BT = [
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
], qi = BT.reduce((t, i) => {
  const r = /* @__PURE__ */ z0(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: d, ...p } = s, g = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function GT(t, i) {
  t && Ht.flushSync(() => t.dispatchEvent(i));
}
function FT(t) {
  const i = m.useRef(t);
  return m.useEffect(() => {
    i.current = t;
  }), m.useMemo(() => (...r) => {
    var l;
    return (l = i.current) == null ? void 0 : l.call(i, ...r);
  }, []);
}
function qT(t, i = globalThis == null ? void 0 : globalThis.document) {
  const r = FT(t);
  m.useEffect(() => {
    const l = (s) => {
      s.key === "Escape" && r(s);
    };
    return i.addEventListener("keydown", l, { capture: !0 }), () => i.removeEventListener("keydown", l, { capture: !0 });
  }, [r, i]);
}
var KT = "DismissableLayer", Hp = "dismissableLayer.update", YT = "dismissableLayer.pointerDownOutside", XT = "dismissableLayer.focusOutside", vb, I0 = m.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), U0 = m.forwardRef(
  (t, i) => {
    const {
      disableOutsidePointerEvents: r = !1,
      onEscapeKeyDown: l,
      onPointerDownOutside: s,
      onFocusOutside: u,
      onInteractOutside: d,
      onDismiss: p,
      ...g
    } = t, b = m.useContext(I0), [C, v] = m.useState(null), y = (C == null ? void 0 : C.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = m.useState({}), R = Fi(i, ($) => v($)), S = Array.from(b.layers), [w] = [...b.layersWithOutsidePointerEventsDisabled].slice(-1), T = S.indexOf(w), D = C ? S.indexOf(C) : -1, A = b.layersWithOutsidePointerEventsDisabled.size > 0, O = D >= T, N = JT(($) => {
      const G = $.target, ee = [...b.branches].some((ne) => ne.contains(G));
      !O || ee || (s == null || s($), d == null || d($), $.defaultPrevented || p == null || p());
    }, y), z = WT(($) => {
      const G = $.target;
      [...b.branches].some((ne) => ne.contains(G)) || (u == null || u($), d == null || d($), $.defaultPrevented || p == null || p());
    }, y);
    return qT(($) => {
      D === b.layers.size - 1 && (l == null || l($), !$.defaultPrevented && p && ($.preventDefault(), p()));
    }, y), m.useEffect(() => {
      if (C)
        return r && (b.layersWithOutsidePointerEventsDisabled.size === 0 && (vb = y.body.style.pointerEvents, y.body.style.pointerEvents = "none"), b.layersWithOutsidePointerEventsDisabled.add(C)), b.layers.add(C), yb(), () => {
          r && b.layersWithOutsidePointerEventsDisabled.size === 1 && (y.body.style.pointerEvents = vb);
        };
    }, [C, y, r, b]), m.useEffect(() => () => {
      C && (b.layers.delete(C), b.layersWithOutsidePointerEventsDisabled.delete(C), yb());
    }, [C, b]), m.useEffect(() => {
      const $ = () => _({});
      return document.addEventListener(Hp, $), () => document.removeEventListener(Hp, $);
    }, []), /* @__PURE__ */ h.jsx(
      qi.div,
      {
        ...g,
        ref: R,
        style: {
          pointerEvents: A ? O ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: ki(t.onFocusCapture, z.onFocusCapture),
        onBlurCapture: ki(t.onBlurCapture, z.onBlurCapture),
        onPointerDownCapture: ki(
          t.onPointerDownCapture,
          N.onPointerDownCapture
        )
      }
    );
  }
);
U0.displayName = KT;
var ZT = "DismissableLayerBranch", QT = m.forwardRef((t, i) => {
  const r = m.useContext(I0), l = m.useRef(null), s = Fi(i, l);
  return m.useEffect(() => {
    const u = l.current;
    if (u)
      return r.branches.add(u), () => {
        r.branches.delete(u);
      };
  }, [r.branches]), /* @__PURE__ */ h.jsx(qi.div, { ...t, ref: s });
});
QT.displayName = ZT;
function JT(t, i = globalThis == null ? void 0 : globalThis.document) {
  const r = vl(t), l = m.useRef(!1), s = m.useRef(() => {
  });
  return m.useEffect(() => {
    const u = (p) => {
      if (p.target && !l.current) {
        let g = function() {
          k0(
            YT,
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
    }, d = window.setTimeout(() => {
      i.addEventListener("pointerdown", u);
    }, 0);
    return () => {
      window.clearTimeout(d), i.removeEventListener("pointerdown", u), i.removeEventListener("click", s.current);
    };
  }, [i, r]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => l.current = !0
  };
}
function WT(t, i = globalThis == null ? void 0 : globalThis.document) {
  const r = vl(t), l = m.useRef(!1);
  return m.useEffect(() => {
    const s = (u) => {
      u.target && !l.current && k0(XT, r, { originalEvent: u }, {
        discrete: !1
      });
    };
    return i.addEventListener("focusin", s), () => i.removeEventListener("focusin", s);
  }, [i, r]), {
    onFocusCapture: () => l.current = !0,
    onBlurCapture: () => l.current = !1
  };
}
function yb() {
  const t = new CustomEvent(Hp);
  document.dispatchEvent(t);
}
function k0(t, i, r, { discrete: l }) {
  const s = r.originalEvent.target, u = new CustomEvent(t, { bubbles: !1, cancelable: !0, detail: r });
  i && s.addEventListener(t, i, { once: !0 }), l ? GT(s, u) : s.dispatchEvent(u);
}
var cp = "focusScope.autoFocusOnMount", up = "focusScope.autoFocusOnUnmount", xb = { bubbles: !1, cancelable: !0 }, eM = "FocusScope", H0 = m.forwardRef((t, i) => {
  const {
    loop: r = !1,
    trapped: l = !1,
    onMountAutoFocus: s,
    onUnmountAutoFocus: u,
    ...d
  } = t, [p, g] = m.useState(null), b = vl(s), C = vl(u), v = m.useRef(null), y = Fi(i, (S) => g(S)), _ = m.useRef({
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
      let S = function(A) {
        if (_.paused || !p) return;
        const O = A.target;
        p.contains(O) ? v.current = O : To(v.current, { select: !0 });
      }, w = function(A) {
        if (_.paused || !p) return;
        const O = A.relatedTarget;
        O !== null && (p.contains(O) || To(v.current, { select: !0 }));
      }, T = function(A) {
        if (document.activeElement === document.body)
          for (const N of A)
            N.removedNodes.length > 0 && To(p);
      };
      document.addEventListener("focusin", S), document.addEventListener("focusout", w);
      const D = new MutationObserver(T);
      return p && D.observe(p, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", S), document.removeEventListener("focusout", w), D.disconnect();
      };
    }
  }, [l, p, _.paused]), m.useEffect(() => {
    if (p) {
      Sb.add(_);
      const S = document.activeElement;
      if (!p.contains(S)) {
        const T = new CustomEvent(cp, xb);
        p.addEventListener(cp, b), p.dispatchEvent(T), T.defaultPrevented || (tM(lM(L0(p)), { select: !0 }), document.activeElement === S && To(p));
      }
      return () => {
        p.removeEventListener(cp, b), setTimeout(() => {
          const T = new CustomEvent(up, xb);
          p.addEventListener(up, C), p.dispatchEvent(T), T.defaultPrevented || To(S ?? document.body, { select: !0 }), p.removeEventListener(up, C), Sb.remove(_);
        }, 0);
      };
    }
  }, [p, b, C, _]);
  const R = m.useCallback(
    (S) => {
      if (!r && !l || _.paused) return;
      const w = S.key === "Tab" && !S.altKey && !S.ctrlKey && !S.metaKey, T = document.activeElement;
      if (w && T) {
        const D = S.currentTarget, [A, O] = nM(D);
        A && O ? !S.shiftKey && T === O ? (S.preventDefault(), r && To(A, { select: !0 })) : S.shiftKey && T === A && (S.preventDefault(), r && To(O, { select: !0 })) : T === D && S.preventDefault();
      }
    },
    [r, l, _.paused]
  );
  return /* @__PURE__ */ h.jsx(qi.div, { tabIndex: -1, ...d, ref: y, onKeyDown: R });
});
H0.displayName = eM;
function tM(t, { select: i = !1 } = {}) {
  const r = document.activeElement;
  for (const l of t)
    if (To(l, { select: i }), document.activeElement !== r) return;
}
function nM(t) {
  const i = L0(t), r = bb(i, t), l = bb(i.reverse(), t);
  return [r, l];
}
function L0(t) {
  const i = [], r = document.createTreeWalker(t, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (l) => {
      const s = l.tagName === "INPUT" && l.type === "hidden";
      return l.disabled || l.hidden || s ? NodeFilter.FILTER_SKIP : l.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; r.nextNode(); ) i.push(r.currentNode);
  return i;
}
function bb(t, i) {
  for (const r of t)
    if (!iM(r, { upTo: i })) return r;
}
function iM(t, { upTo: i }) {
  if (getComputedStyle(t).visibility === "hidden") return !0;
  for (; t; ) {
    if (i !== void 0 && t === i) return !1;
    if (getComputedStyle(t).display === "none") return !0;
    t = t.parentElement;
  }
  return !1;
}
function oM(t) {
  return t instanceof HTMLInputElement && "select" in t;
}
function To(t, { select: i = !1 } = {}) {
  if (t && t.focus) {
    const r = document.activeElement;
    t.focus({ preventScroll: !0 }), t !== r && oM(t) && i && t.select();
  }
}
var Sb = rM();
function rM() {
  let t = [];
  return {
    add(i) {
      const r = t[0];
      i !== r && (r == null || r.pause()), t = Cb(t, i), t.unshift(i);
    },
    remove(i) {
      var r;
      t = Cb(t, i), (r = t[0]) == null || r.resume();
    }
  };
}
function Cb(t, i) {
  const r = [...t], l = r.indexOf(i);
  return l !== -1 && r.splice(l, 1), r;
}
function lM(t) {
  return t.filter((i) => i.tagName !== "A");
}
var aM = "Portal", V0 = m.forwardRef((t, i) => {
  var p;
  const { container: r, ...l } = t, [s, u] = m.useState(!1);
  Bc(() => u(!0), []);
  const d = r || s && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
  return d ? IT.createPortal(/* @__PURE__ */ h.jsx(qi.div, { ...l, ref: i }), d) : null;
});
V0.displayName = aM;
function sM(t, i) {
  return m.useReducer((r, l) => i[r][l] ?? r, t);
}
var Wc = (t) => {
  const { present: i, children: r } = t, l = cM(i), s = typeof r == "function" ? r({ present: l.isPresent }) : m.Children.only(r), u = Fi(l.ref, uM(s));
  return typeof r == "function" || l.isPresent ? m.cloneElement(s, { ref: u }) : null;
};
Wc.displayName = "Presence";
function cM(t) {
  const [i, r] = m.useState(), l = m.useRef({}), s = m.useRef(t), u = m.useRef("none"), d = t ? "mounted" : "unmounted", [p, g] = sM(d, {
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
    const b = xc(l.current);
    u.current = p === "mounted" ? b : "none";
  }, [p]), Bc(() => {
    const b = l.current, C = s.current;
    if (C !== t) {
      const y = u.current, _ = xc(b);
      t ? g("MOUNT") : _ === "none" || (b == null ? void 0 : b.display) === "none" ? g("UNMOUNT") : g(C && y !== _ ? "ANIMATION_OUT" : "UNMOUNT"), s.current = t;
    }
  }, [t, g]), Bc(() => {
    if (i) {
      let b;
      const C = i.ownerDocument.defaultView ?? window, v = (_) => {
        const S = xc(l.current).includes(_.animationName);
        if (_.target === i && S && (g("ANIMATION_END"), !s.current)) {
          const w = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", b = C.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = w);
          });
        }
      }, y = (_) => {
        _.target === i && (u.current = xc(l.current));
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
function xc(t) {
  return (t == null ? void 0 : t.animationName) || "none";
}
function uM(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
var fp = 0;
function fM() {
  m.useEffect(() => {
    const t = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", t[0] ?? _b()), document.body.insertAdjacentElement("beforeend", t[1] ?? _b()), fp++, () => {
      fp === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((i) => i.remove()), fp--;
    };
  }, []);
}
function _b() {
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
function B0(t, i) {
  var r = {};
  for (var l in t) Object.prototype.hasOwnProperty.call(t, l) && i.indexOf(l) < 0 && (r[l] = t[l]);
  if (t != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, l = Object.getOwnPropertySymbols(t); s < l.length; s++)
      i.indexOf(l[s]) < 0 && Object.prototype.propertyIsEnumerable.call(t, l[s]) && (r[l[s]] = t[l[s]]);
  return r;
}
function dM(t, i, r) {
  if (r || arguments.length === 2) for (var l = 0, s = i.length, u; l < s; l++)
    (u || !(l in i)) && (u || (u = Array.prototype.slice.call(i, 0, l)), u[l] = i[l]);
  return t.concat(u || Array.prototype.slice.call(i));
}
var Pc = "right-scroll-bar-position", zc = "width-before-scroll-bar", pM = "with-scroll-bars-hidden", mM = "--removed-body-scroll-bar-size";
function dp(t, i) {
  return typeof t == "function" ? t(i) : t && (t.current = i), t;
}
function gM(t, i) {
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
var hM = typeof window < "u" ? m.useLayoutEffect : m.useEffect, wb = /* @__PURE__ */ new WeakMap();
function vM(t, i) {
  var r = gM(null, function(l) {
    return t.forEach(function(s) {
      return dp(s, l);
    });
  });
  return hM(function() {
    var l = wb.get(r);
    if (l) {
      var s = new Set(l), u = new Set(t), d = r.current;
      s.forEach(function(p) {
        u.has(p) || dp(p, null);
      }), u.forEach(function(p) {
        s.has(p) || dp(p, d);
      });
    }
    wb.set(r, t);
  }, [t]), r;
}
function yM(t) {
  return t;
}
function xM(t, i) {
  i === void 0 && (i = yM);
  var r = [], l = !1, s = {
    read: function() {
      if (l)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return r.length ? r[r.length - 1] : t;
    },
    useMedium: function(u) {
      var d = i(u, l);
      return r.push(d), function() {
        r = r.filter(function(p) {
          return p !== d;
        });
      };
    },
    assignSyncMedium: function(u) {
      for (l = !0; r.length; ) {
        var d = r;
        r = [], d.forEach(u);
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
      var d = [];
      if (r.length) {
        var p = r;
        r = [], p.forEach(u), d = r;
      }
      var g = function() {
        var C = d;
        d = [], C.forEach(u);
      }, b = function() {
        return Promise.resolve().then(g);
      };
      b(), r = {
        push: function(C) {
          d.push(C), b();
        },
        filter: function(C) {
          return d = d.filter(C), r;
        }
      };
    }
  };
  return s;
}
function bM(t) {
  t === void 0 && (t = {});
  var i = xM(null);
  return i.options = ri({ async: !0, ssr: !1 }, t), i;
}
var G0 = function(t) {
  var i = t.sideCar, r = B0(t, ["sideCar"]);
  if (!i)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var l = i.read();
  if (!l)
    throw new Error("Sidecar medium not found");
  return m.createElement(l, ri({}, r));
};
G0.isSideCarExport = !0;
function SM(t, i) {
  return t.useMedium(i), G0;
}
var F0 = bM(), pp = function() {
}, eu = m.forwardRef(function(t, i) {
  var r = m.useRef(null), l = m.useState({
    onScrollCapture: pp,
    onWheelCapture: pp,
    onTouchMoveCapture: pp
  }), s = l[0], u = l[1], d = t.forwardProps, p = t.children, g = t.className, b = t.removeScrollBar, C = t.enabled, v = t.shards, y = t.sideCar, _ = t.noRelative, R = t.noIsolation, S = t.inert, w = t.allowPinchZoom, T = t.as, D = T === void 0 ? "div" : T, A = t.gapMode, O = B0(t, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = y, z = vM([r, i]), $ = ri(ri({}, O), s);
  return m.createElement(
    m.Fragment,
    null,
    C && m.createElement(N, { sideCar: F0, removeScrollBar: b, shards: v, noRelative: _, noIsolation: R, inert: S, setCallbacks: u, allowPinchZoom: !!w, lockRef: r, gapMode: A }),
    d ? m.cloneElement(m.Children.only(p), ri(ri({}, $), { ref: z })) : m.createElement(D, ri({}, $, { className: g, ref: z }), p)
  );
});
eu.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
eu.classNames = {
  fullWidth: zc,
  zeroRight: Pc
};
var CM = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function _M() {
  if (!document)
    return null;
  var t = document.createElement("style");
  t.type = "text/css";
  var i = CM();
  return i && t.setAttribute("nonce", i), t;
}
function wM(t, i) {
  t.styleSheet ? t.styleSheet.cssText = i : t.appendChild(document.createTextNode(i));
}
function RM(t) {
  var i = document.head || document.getElementsByTagName("head")[0];
  i.appendChild(t);
}
var EM = function() {
  var t = 0, i = null;
  return {
    add: function(r) {
      t == 0 && (i = _M()) && (wM(i, r), RM(i)), t++;
    },
    remove: function() {
      t--, !t && i && (i.parentNode && i.parentNode.removeChild(i), i = null);
    }
  };
}, TM = function() {
  var t = EM();
  return function(i, r) {
    m.useEffect(function() {
      return t.add(i), function() {
        t.remove();
      };
    }, [i && r]);
  };
}, q0 = function() {
  var t = TM(), i = function(r) {
    var l = r.styles, s = r.dynamic;
    return t(l, s), null;
  };
  return i;
}, MM = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, mp = function(t) {
  return parseInt(t || "", 10) || 0;
}, OM = function(t) {
  var i = window.getComputedStyle(document.body), r = i[t === "padding" ? "paddingLeft" : "marginLeft"], l = i[t === "padding" ? "paddingTop" : "marginTop"], s = i[t === "padding" ? "paddingRight" : "marginRight"];
  return [mp(r), mp(l), mp(s)];
}, DM = function(t) {
  if (t === void 0 && (t = "margin"), typeof window > "u")
    return MM;
  var i = OM(t), r = document.documentElement.clientWidth, l = window.innerWidth;
  return {
    left: i[0],
    top: i[1],
    right: i[2],
    gap: Math.max(0, l - r + i[2] - i[0])
  };
}, AM = q0(), ml = "data-scroll-locked", NM = function(t, i, r, l) {
  var s = t.left, u = t.top, d = t.right, p = t.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(pM, ` {
   overflow: hidden `).concat(l, `;
   padding-right: `).concat(p, "px ").concat(l, `;
  }
  body[`).concat(ml, `] {
    overflow: hidden `).concat(l, `;
    overscroll-behavior: contain;
    `).concat([
    i && "position: relative ".concat(l, ";"),
    r === "margin" && `
    padding-left: `.concat(s, `px;
    padding-top: `).concat(u, `px;
    padding-right: `).concat(d, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p, "px ").concat(l, `;
    `),
    r === "padding" && "padding-right: ".concat(p, "px ").concat(l, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Pc, ` {
    right: `).concat(p, "px ").concat(l, `;
  }
  
  .`).concat(zc, ` {
    margin-right: `).concat(p, "px ").concat(l, `;
  }
  
  .`).concat(Pc, " .").concat(Pc, ` {
    right: 0 `).concat(l, `;
  }
  
  .`).concat(zc, " .").concat(zc, ` {
    margin-right: 0 `).concat(l, `;
  }
  
  body[`).concat(ml, `] {
    `).concat(mM, ": ").concat(p, `px;
  }
`);
}, Rb = function() {
  var t = parseInt(document.body.getAttribute(ml) || "0", 10);
  return isFinite(t) ? t : 0;
}, jM = function() {
  m.useEffect(function() {
    return document.body.setAttribute(ml, (Rb() + 1).toString()), function() {
      var t = Rb() - 1;
      t <= 0 ? document.body.removeAttribute(ml) : document.body.setAttribute(ml, t.toString());
    };
  }, []);
}, PM = function(t) {
  var i = t.noRelative, r = t.noImportant, l = t.gapMode, s = l === void 0 ? "margin" : l;
  jM();
  var u = m.useMemo(function() {
    return DM(s);
  }, [s]);
  return m.createElement(AM, { styles: NM(u, !i, s, r ? "" : "!important") });
}, Lp = !1;
if (typeof window < "u")
  try {
    var bc = Object.defineProperty({}, "passive", {
      get: function() {
        return Lp = !0, !0;
      }
    });
    window.addEventListener("test", bc, bc), window.removeEventListener("test", bc, bc);
  } catch {
    Lp = !1;
  }
var cl = Lp ? { passive: !1 } : !1, zM = function(t) {
  return t.tagName === "TEXTAREA";
}, K0 = function(t, i) {
  if (!(t instanceof Element))
    return !1;
  var r = window.getComputedStyle(t);
  return (
    // not-not-scrollable
    r[i] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !zM(t) && r[i] === "visible")
  );
}, $M = function(t) {
  return K0(t, "overflowY");
}, IM = function(t) {
  return K0(t, "overflowX");
}, Eb = function(t, i) {
  var r = i.ownerDocument, l = i;
  do {
    typeof ShadowRoot < "u" && l instanceof ShadowRoot && (l = l.host);
    var s = Y0(t, l);
    if (s) {
      var u = X0(t, l), d = u[1], p = u[2];
      if (d > p)
        return !0;
    }
    l = l.parentNode;
  } while (l && l !== r.body);
  return !1;
}, UM = function(t) {
  var i = t.scrollTop, r = t.scrollHeight, l = t.clientHeight;
  return [
    i,
    r,
    l
  ];
}, kM = function(t) {
  var i = t.scrollLeft, r = t.scrollWidth, l = t.clientWidth;
  return [
    i,
    r,
    l
  ];
}, Y0 = function(t, i) {
  return t === "v" ? $M(i) : IM(i);
}, X0 = function(t, i) {
  return t === "v" ? UM(i) : kM(i);
}, HM = function(t, i) {
  return t === "h" && i === "rtl" ? -1 : 1;
}, LM = function(t, i, r, l, s) {
  var u = HM(t, window.getComputedStyle(i).direction), d = u * l, p = r.target, g = i.contains(p), b = !1, C = d > 0, v = 0, y = 0;
  do {
    if (!p)
      break;
    var _ = X0(t, p), R = _[0], S = _[1], w = _[2], T = S - w - u * R;
    (R || T) && Y0(t, p) && (v += T, y += R);
    var D = p.parentNode;
    p = D && D.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? D.host : D;
  } while (
    // portaled content
    !g && p !== document.body || // self content
    g && (i.contains(p) || i === p)
  );
  return (C && Math.abs(v) < 1 || !C && Math.abs(y) < 1) && (b = !0), b;
}, Sc = function(t) {
  return "changedTouches" in t ? [t.changedTouches[0].clientX, t.changedTouches[0].clientY] : [0, 0];
}, Tb = function(t) {
  return [t.deltaX, t.deltaY];
}, Mb = function(t) {
  return t && "current" in t ? t.current : t;
}, VM = function(t, i) {
  return t[0] === i[0] && t[1] === i[1];
}, BM = function(t) {
  return `
  .block-interactivity-`.concat(t, ` {pointer-events: none;}
  .allow-interactivity-`).concat(t, ` {pointer-events: all;}
`);
}, GM = 0, ul = [];
function FM(t) {
  var i = m.useRef([]), r = m.useRef([0, 0]), l = m.useRef(), s = m.useState(GM++)[0], u = m.useState(q0)[0], d = m.useRef(t);
  m.useEffect(function() {
    d.current = t;
  }, [t]), m.useEffect(function() {
    if (t.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var S = dM([t.lockRef.current], (t.shards || []).map(Mb), !0).filter(Boolean);
      return S.forEach(function(w) {
        return w.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), S.forEach(function(w) {
          return w.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [t.inert, t.lockRef.current, t.shards]);
  var p = m.useCallback(function(S, w) {
    if ("touches" in S && S.touches.length === 2 || S.type === "wheel" && S.ctrlKey)
      return !d.current.allowPinchZoom;
    var T = Sc(S), D = r.current, A = "deltaX" in S ? S.deltaX : D[0] - T[0], O = "deltaY" in S ? S.deltaY : D[1] - T[1], N, z = S.target, $ = Math.abs(A) > Math.abs(O) ? "h" : "v";
    if ("touches" in S && $ === "h" && z.type === "range")
      return !1;
    var G = window.getSelection(), ee = G && G.anchorNode, ne = ee ? ee === z || ee.contains(z) : !1;
    if (ne)
      return !1;
    var le = Eb($, z);
    if (!le)
      return !0;
    if (le ? N = $ : (N = $ === "v" ? "h" : "v", le = Eb($, z)), !le)
      return !1;
    if (!l.current && "changedTouches" in S && (A || O) && (l.current = N), !N)
      return !0;
    var ae = l.current || N;
    return LM(ae, w, S, ae === "h" ? A : O);
  }, []), g = m.useCallback(function(S) {
    var w = S;
    if (!(!ul.length || ul[ul.length - 1] !== u)) {
      var T = "deltaY" in w ? Tb(w) : Sc(w), D = i.current.filter(function(N) {
        return N.name === w.type && (N.target === w.target || w.target === N.shadowParent) && VM(N.delta, T);
      })[0];
      if (D && D.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!D) {
        var A = (d.current.shards || []).map(Mb).filter(Boolean).filter(function(N) {
          return N.contains(w.target);
        }), O = A.length > 0 ? p(w, A[0]) : !d.current.noIsolation;
        O && w.cancelable && w.preventDefault();
      }
    }
  }, []), b = m.useCallback(function(S, w, T, D) {
    var A = { name: S, delta: w, target: T, should: D, shadowParent: qM(T) };
    i.current.push(A), setTimeout(function() {
      i.current = i.current.filter(function(O) {
        return O !== A;
      });
    }, 1);
  }, []), C = m.useCallback(function(S) {
    r.current = Sc(S), l.current = void 0;
  }, []), v = m.useCallback(function(S) {
    b(S.type, Tb(S), S.target, p(S, t.lockRef.current));
  }, []), y = m.useCallback(function(S) {
    b(S.type, Sc(S), S.target, p(S, t.lockRef.current));
  }, []);
  m.useEffect(function() {
    return ul.push(u), t.setCallbacks({
      onScrollCapture: v,
      onWheelCapture: v,
      onTouchMoveCapture: y
    }), document.addEventListener("wheel", g, cl), document.addEventListener("touchmove", g, cl), document.addEventListener("touchstart", C, cl), function() {
      ul = ul.filter(function(S) {
        return S !== u;
      }), document.removeEventListener("wheel", g, cl), document.removeEventListener("touchmove", g, cl), document.removeEventListener("touchstart", C, cl);
    };
  }, []);
  var _ = t.removeScrollBar, R = t.inert;
  return m.createElement(
    m.Fragment,
    null,
    R ? m.createElement(u, { styles: BM(s) }) : null,
    _ ? m.createElement(PM, { noRelative: t.noRelative, gapMode: t.gapMode }) : null
  );
}
function qM(t) {
  for (var i = null; t !== null; )
    t instanceof ShadowRoot && (i = t.host, t = t.host), t = t.parentNode;
  return i;
}
const KM = SM(F0, FM);
var Pa = m.forwardRef(function(t, i) {
  return m.createElement(eu, ri({}, t, { ref: i, sideCar: KM }));
});
Pa.classNames = eu.classNames;
var YM = function(t) {
  if (typeof document > "u")
    return null;
  var i = Array.isArray(t) ? t[0] : t;
  return i.ownerDocument.body;
}, fl = /* @__PURE__ */ new WeakMap(), Cc = /* @__PURE__ */ new WeakMap(), _c = {}, gp = 0, Z0 = function(t) {
  return t && (t.host || Z0(t.parentNode));
}, XM = function(t, i) {
  return i.map(function(r) {
    if (t.contains(r))
      return r;
    var l = Z0(r);
    return l && t.contains(l) ? l : (console.error("aria-hidden", r, "in not contained inside", t, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, ZM = function(t, i, r, l) {
  var s = XM(i, Array.isArray(t) ? t : [t]);
  _c[r] || (_c[r] = /* @__PURE__ */ new WeakMap());
  var u = _c[r], d = [], p = /* @__PURE__ */ new Set(), g = new Set(s), b = function(v) {
    !v || p.has(v) || (p.add(v), b(v.parentNode));
  };
  s.forEach(b);
  var C = function(v) {
    !v || g.has(v) || Array.prototype.forEach.call(v.children, function(y) {
      if (p.has(y))
        C(y);
      else
        try {
          var _ = y.getAttribute(l), R = _ !== null && _ !== "false", S = (fl.get(y) || 0) + 1, w = (u.get(y) || 0) + 1;
          fl.set(y, S), u.set(y, w), d.push(y), S === 1 && R && Cc.set(y, !0), w === 1 && y.setAttribute(r, "true"), R || y.setAttribute(l, "true");
        } catch (T) {
          console.error("aria-hidden: cannot operate on ", y, T);
        }
    });
  };
  return C(i), p.clear(), gp++, function() {
    d.forEach(function(v) {
      var y = fl.get(v) - 1, _ = u.get(v) - 1;
      fl.set(v, y), u.set(v, _), y || (Cc.has(v) || v.removeAttribute(l), Cc.delete(v)), _ || v.removeAttribute(r);
    }), gp--, gp || (fl = /* @__PURE__ */ new WeakMap(), fl = /* @__PURE__ */ new WeakMap(), Cc = /* @__PURE__ */ new WeakMap(), _c = {});
  };
}, QM = function(t, i, r) {
  r === void 0 && (r = "data-aria-hidden");
  var l = Array.from(Array.isArray(t) ? t : [t]), s = YM(t);
  return s ? (l.push.apply(l, Array.from(s.querySelectorAll("[aria-live], script"))), ZM(l, s, r, "aria-hidden")) : function() {
    return null;
  };
}, Am = "Dialog", [Q0, J0] = j0(Am), [JM, Gn] = Q0(Am), W0 = (t) => {
  const {
    __scopeDialog: i,
    children: r,
    open: l,
    defaultOpen: s,
    onOpenChange: u,
    modal: d = !0
  } = t, p = m.useRef(null), g = m.useRef(null), [b = !1, C] = zT({
    prop: l,
    defaultProp: s,
    onChange: u
  });
  return /* @__PURE__ */ h.jsx(
    JM,
    {
      scope: i,
      triggerRef: p,
      contentRef: g,
      contentId: sp(),
      titleId: sp(),
      descriptionId: sp(),
      open: b,
      onOpenChange: C,
      onOpenToggle: m.useCallback(() => C((v) => !v), [C]),
      modal: d,
      children: r
    }
  );
};
W0.displayName = Am;
var eS = "DialogTrigger", tS = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, ...l } = t, s = Gn(eS, r), u = Fi(i, s.triggerRef);
    return /* @__PURE__ */ h.jsx(
      qi.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": s.open,
        "aria-controls": s.contentId,
        "data-state": Pm(s.open),
        ...l,
        ref: u,
        onClick: ki(t.onClick, s.onOpenToggle)
      }
    );
  }
);
tS.displayName = eS;
var Nm = "DialogPortal", [WM, nS] = Q0(Nm, {
  forceMount: void 0
}), iS = (t) => {
  const { __scopeDialog: i, forceMount: r, children: l, container: s } = t, u = Gn(Nm, i);
  return /* @__PURE__ */ h.jsx(WM, { scope: i, forceMount: r, children: m.Children.map(l, (d) => /* @__PURE__ */ h.jsx(Wc, { present: r || u.open, children: /* @__PURE__ */ h.jsx(V0, { asChild: !0, container: s, children: d }) })) });
};
iS.displayName = Nm;
var Gc = "DialogOverlay", oS = m.forwardRef(
  (t, i) => {
    const r = nS(Gc, t.__scopeDialog), { forceMount: l = r.forceMount, ...s } = t, u = Gn(Gc, t.__scopeDialog);
    return u.modal ? /* @__PURE__ */ h.jsx(Wc, { present: l || u.open, children: /* @__PURE__ */ h.jsx(tO, { ...s, ref: i }) }) : null;
  }
);
oS.displayName = Gc;
var eO = /* @__PURE__ */ z0("DialogOverlay.RemoveScroll"), tO = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, ...l } = t, s = Gn(Gc, r);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ h.jsx(Pa, { as: eO, allowPinchZoom: !0, shards: [s.contentRef], children: /* @__PURE__ */ h.jsx(
        qi.div,
        {
          "data-state": Pm(s.open),
          ...l,
          ref: i,
          style: { pointerEvents: "auto", ...l.style }
        }
      ) })
    );
  }
), pr = "DialogContent", rS = m.forwardRef(
  (t, i) => {
    const r = nS(pr, t.__scopeDialog), { forceMount: l = r.forceMount, ...s } = t, u = Gn(pr, t.__scopeDialog);
    return /* @__PURE__ */ h.jsx(Wc, { present: l || u.open, children: u.modal ? /* @__PURE__ */ h.jsx(nO, { ...s, ref: i }) : /* @__PURE__ */ h.jsx(iO, { ...s, ref: i }) });
  }
);
rS.displayName = pr;
var nO = m.forwardRef(
  (t, i) => {
    const r = Gn(pr, t.__scopeDialog), l = m.useRef(null), s = Fi(i, r.contentRef, l);
    return m.useEffect(() => {
      const u = l.current;
      if (u) return QM(u);
    }, []), /* @__PURE__ */ h.jsx(
      lS,
      {
        ...t,
        ref: s,
        trapFocus: r.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: ki(t.onCloseAutoFocus, (u) => {
          var d;
          u.preventDefault(), (d = r.triggerRef.current) == null || d.focus();
        }),
        onPointerDownOutside: ki(t.onPointerDownOutside, (u) => {
          const d = u.detail.originalEvent, p = d.button === 0 && d.ctrlKey === !0;
          (d.button === 2 || p) && u.preventDefault();
        }),
        onFocusOutside: ki(
          t.onFocusOutside,
          (u) => u.preventDefault()
        )
      }
    );
  }
), iO = m.forwardRef(
  (t, i) => {
    const r = Gn(pr, t.__scopeDialog), l = m.useRef(!1), s = m.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      lS,
      {
        ...t,
        ref: i,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (u) => {
          var d, p;
          (d = t.onCloseAutoFocus) == null || d.call(t, u), u.defaultPrevented || (l.current || (p = r.triggerRef.current) == null || p.focus(), u.preventDefault()), l.current = !1, s.current = !1;
        },
        onInteractOutside: (u) => {
          var g, b;
          (g = t.onInteractOutside) == null || g.call(t, u), u.defaultPrevented || (l.current = !0, u.detail.originalEvent.type === "pointerdown" && (s.current = !0));
          const d = u.target;
          ((b = r.triggerRef.current) == null ? void 0 : b.contains(d)) && u.preventDefault(), u.detail.originalEvent.type === "focusin" && s.current && u.preventDefault();
        }
      }
    );
  }
), lS = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, trapFocus: l, onOpenAutoFocus: s, onCloseAutoFocus: u, ...d } = t, p = Gn(pr, r), g = m.useRef(null), b = Fi(i, g);
    return fM(), /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(
        H0,
        {
          asChild: !0,
          loop: !0,
          trapped: l,
          onMountAutoFocus: s,
          onUnmountAutoFocus: u,
          children: /* @__PURE__ */ h.jsx(
            U0,
            {
              role: "dialog",
              id: p.contentId,
              "aria-describedby": p.descriptionId,
              "aria-labelledby": p.titleId,
              "data-state": Pm(p.open),
              ...d,
              ref: b,
              onDismiss: () => p.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
        /* @__PURE__ */ h.jsx(rO, { titleId: p.titleId }),
        /* @__PURE__ */ h.jsx(aO, { contentRef: g, descriptionId: p.descriptionId })
      ] })
    ] });
  }
), jm = "DialogTitle", aS = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, ...l } = t, s = Gn(jm, r);
    return /* @__PURE__ */ h.jsx(qi.h2, { id: s.titleId, ...l, ref: i });
  }
);
aS.displayName = jm;
var sS = "DialogDescription", cS = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, ...l } = t, s = Gn(sS, r);
    return /* @__PURE__ */ h.jsx(qi.p, { id: s.descriptionId, ...l, ref: i });
  }
);
cS.displayName = sS;
var uS = "DialogClose", fS = m.forwardRef(
  (t, i) => {
    const { __scopeDialog: r, ...l } = t, s = Gn(uS, r);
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
fS.displayName = uS;
function Pm(t) {
  return t ? "open" : "closed";
}
var dS = "DialogTitleWarning", [oO, pS] = AT(dS, {
  contentName: pr,
  titleName: jm,
  docsSlug: "dialog"
}), rO = ({ titleId: t }) => {
  const i = pS(dS), r = `\`${i.contentName}\` requires a \`${i.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${i.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${i.docsSlug}`;
  return m.useEffect(() => {
    t && (document.getElementById(t) || console.error(r));
  }, [r, t]), null;
}, lO = "DialogDescriptionWarning", aO = ({ contentRef: t, descriptionId: i }) => {
  const l = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${pS(lO).contentName}}.`;
  return m.useEffect(() => {
    var u;
    const s = (u = t.current) == null ? void 0 : u.getAttribute("aria-describedby");
    i && s && (document.getElementById(i) || console.warn(l));
  }, [l, t, i]), null;
}, sO = W0, cO = tS, uO = iS, fO = oS, dO = rS, pO = aS, mO = cS, mS = fS, gS = "AlertDialog", [gO] = j0(gS, [
  J0
]), Ki = J0(), hS = (t) => {
  const { __scopeAlertDialog: i, ...r } = t, l = Ki(i);
  return /* @__PURE__ */ h.jsx(sO, { ...l, ...r, modal: !0 });
};
hS.displayName = gS;
var hO = "AlertDialogTrigger", vO = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, ...l } = t, s = Ki(r);
    return /* @__PURE__ */ h.jsx(cO, { ...s, ...l, ref: i });
  }
);
vO.displayName = hO;
var yO = "AlertDialogPortal", vS = (t) => {
  const { __scopeAlertDialog: i, ...r } = t, l = Ki(i);
  return /* @__PURE__ */ h.jsx(uO, { ...l, ...r });
};
vS.displayName = yO;
var xO = "AlertDialogOverlay", yS = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, ...l } = t, s = Ki(r);
    return /* @__PURE__ */ h.jsx(fO, { ...s, ...l, ref: i });
  }
);
yS.displayName = xO;
var gl = "AlertDialogContent", [bO, SO] = gO(gl), CO = /* @__PURE__ */ kT("AlertDialogContent"), xS = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, children: l, ...s } = t, u = Ki(r), d = m.useRef(null), p = Fi(i, d), g = m.useRef(null);
    return /* @__PURE__ */ h.jsx(
      oO,
      {
        contentName: gl,
        titleName: bS,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ h.jsx(bO, { scope: r, cancelRef: g, children: /* @__PURE__ */ h.jsxs(
          dO,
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
              /* @__PURE__ */ h.jsx(CO, { children: l }),
              /* @__PURE__ */ h.jsx(RO, { contentRef: d })
            ]
          }
        ) })
      }
    );
  }
);
xS.displayName = gl;
var bS = "AlertDialogTitle", SS = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, ...l } = t, s = Ki(r);
    return /* @__PURE__ */ h.jsx(pO, { ...s, ...l, ref: i });
  }
);
SS.displayName = bS;
var CS = "AlertDialogDescription", _S = m.forwardRef((t, i) => {
  const { __scopeAlertDialog: r, ...l } = t, s = Ki(r);
  return /* @__PURE__ */ h.jsx(mO, { ...s, ...l, ref: i });
});
_S.displayName = CS;
var _O = "AlertDialogAction", wO = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, ...l } = t, s = Ki(r);
    return /* @__PURE__ */ h.jsx(mS, { ...s, ...l, ref: i });
  }
);
wO.displayName = _O;
var wS = "AlertDialogCancel", RS = m.forwardRef(
  (t, i) => {
    const { __scopeAlertDialog: r, ...l } = t, { cancelRef: s } = SO(wS, r), u = Ki(r), d = Fi(i, s);
    return /* @__PURE__ */ h.jsx(mS, { ...u, ...l, ref: d });
  }
);
RS.displayName = wS;
var RO = ({ contentRef: t }) => {
  const i = `\`${gl}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${gl}\` by passing a \`${CS}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${gl}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return m.useEffect(() => {
    var l;
    document.getElementById(
      (l = t.current) == null ? void 0 : l.getAttribute("aria-describedby")
    ) || console.warn(i);
  }, [i, t]), null;
}, EO = hS, TO = vS, MO = yS, OO = xS, DO = RS, AO = SS, NO = _S, ES = !!(typeof window < "u" && window.document && window.document.createElement), jO = Object.defineProperty, Sl = (t, i) => jO(t, "name", { value: i, configurable: !0 });
function De(t, i, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ Sl(function(s) {
    if (t == null || t(s), r === !1 || !s || !s.defaultPrevented)
      return i == null ? void 0 : i(s);
  }, "handleEvent");
}
Sl(De, "composeEventHandlers");
function PO(t) {
  var i;
  if (!ES)
    throw new Error("Cannot access window outside of the DOM");
  return ((i = t == null ? void 0 : t.ownerDocument) == null ? void 0 : i.defaultView) ?? window;
}
Sl(PO, "getOwnerWindow");
function Vp(t) {
  if (!ES)
    throw new Error("Cannot access document outside of the DOM");
  return (t == null ? void 0 : t.ownerDocument) ?? document;
}
Sl(Vp, "getOwnerDocument");
function TS(t, i = !1) {
  const { activeElement: r } = Vp(t);
  if (!(r != null && r.nodeName))
    return null;
  if (MS(r) && r.contentDocument)
    return TS(r.contentDocument.body, i);
  if (i) {
    const l = r.getAttribute("aria-activedescendant");
    if (l) {
      const s = Vp(r).getElementById(l);
      if (s)
        return s;
    }
  }
  return r;
}
Sl(TS, "getActiveElement");
function MS(t) {
  return t.tagName === "IFRAME";
}
Sl(MS, "isFrame");
var zO = Object.defineProperty, zm = (t, i) => zO(t, "name", { value: i, configurable: !0 });
function Bp(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
zm(Bp, "setRef");
function OS(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = Bp(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : Bp(t[s], null);
        }
      };
  };
}
zm(OS, "composeRefs");
function tu(...t) {
  return m.useCallback(OS(...t), t);
}
zm(tu, "useComposedRefs");
var $O = Object.defineProperty, En = (t, i) => $O(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function IO(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ En((u) => {
    const { children: d, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, d = {}) {
    const { optional: p = !1 } = d, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return En(s, "useContext"), [l, s];
}
En(IO, "createContext");
// @__NO_SIDE_EFFECTS__
function DS(t, i = []) {
  let r = [];
  function l(u, d) {
    const p = m.createContext(d);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, d];
    const b = /* @__PURE__ */ En((v) => {
      var T;
      const { scope: y, children: _, ...R } = v, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useMemo(() => R, Object.values(R));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: w, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var T;
      const { optional: R = !1 } = _, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useContext(S);
      if (w) return w;
      if (d !== void 0) return d;
      if (!R)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return En(C, "useContext"), [b, C];
  }
  En(l, "createContext");
  const s = /* @__PURE__ */ En(() => {
    const u = r.map((d) => m.createContext(d));
    return /* @__PURE__ */ En(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, AS(s, ...i)];
}
En(DS, "createContextScope");
function AS(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ En(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ En(function(u) {
      const d = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
En(AS, "composeContextScopes");
var st = globalThis != null && globalThis.document ? m.useLayoutEffect : () => {
}, UO = Object.defineProperty, kO = (t, i) => UO(t, "name", { value: i, configurable: !0 }), HO = Et[" useId ".trim().toString()] || (() => {
}), LO = 0;
function Vi(t) {
  const [i, r] = m.useState(HO());
  return st(() => {
    t || r((l) => l ?? String(LO++));
  }, [t]), t || (i ? `radix-${i}` : "");
}
kO(Vi, "useId");
var VO = Object.defineProperty, BO = (t, i) => VO(t, "name", { value: i, configurable: !0 }), Ob = Et[" useEffectEvent ".trim().toString()], Db = Et[" useInsertionEffect ".trim().toString()];
function NS(t) {
  if (typeof Ob == "function")
    return Ob(t);
  const i = m.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Db == "function" ? Db(() => {
    i.current = t;
  }) : st(() => {
    i.current = t;
  }), m.useMemo(() => ((...r) => {
    var l;
    return (l = i.current) == null ? void 0 : l.call(i, ...r);
  }), []);
}
BO(NS, "useEffectEvent");
var GO = Object.defineProperty, za = (t, i) => GO(t, "name", { value: i, configurable: !0 }), FO = Et[" useInsertionEffect ".trim().toString()] || st;
function yl({
  prop: t,
  defaultProp: i,
  onChange: r = /* @__PURE__ */ za(() => {
  }, "onChange"),
  caller: l
}) {
  const [s, u, d] = jS({
    defaultProp: i,
    onChange: r
  }), p = t !== void 0, g = p ? t : s, b = m.useCallback(
    (C) => {
      var v;
      if (p) {
        const y = PS(C) ? C(t) : C;
        y !== t && ((v = d.current) == null || v.call(d, y));
      } else
        u(C);
    },
    [p, t, u, d]
  );
  return [g, b];
}
za(yl, "useControllableState");
function jS({
  defaultProp: t,
  onChange: i
}) {
  const [r, l] = m.useState(t), s = m.useRef(r), u = m.useRef(i);
  return FO(() => {
    u.current = i;
  }, [i]), m.useEffect(() => {
    var d;
    s.current !== r && ((d = u.current) == null || d.call(u, r), s.current = r);
  }, [r, s]), [r, l, u];
}
za(jS, "useUncontrolledState");
function PS(t) {
  return typeof t == "function";
}
za(PS, "isFunction");
var Ab = Symbol("RADIX:SYNC_STATE");
function qO(t, i, r, l) {
  const { prop: s, defaultProp: u, onChange: d, caller: p } = i, g = s !== void 0, b = NS(d), C = [{ ...r, state: u }];
  l && C.push(l);
  const [v, y] = m.useReducer(
    (w, T) => {
      if (T.type === Ab)
        return { ...w, state: T.state };
      const D = t(w, T);
      return g && !Object.is(D.state, w.state) && b(D.state), D;
    },
    ...C
  ), _ = v.state, R = m.useRef(_);
  m.useEffect(() => {
    R.current !== _ && (R.current = _, g || b(_));
  }, [_, R, g]);
  const S = m.useMemo(() => s !== void 0 ? { ...v, state: s } : v, [v, s]);
  return m.useEffect(() => {
    g && !Object.is(s, v.state) && y({ type: Ab, state: s });
  }, [s, v.state, g]), [S, y];
}
za(qO, "useControllableStateReducer");
var KO = Object.defineProperty, $m = (t, i) => KO(t, "name", { value: i, configurable: !0 });
function Gp(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
$m(Gp, "setRef");
function zS(...t) {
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
$m(zS, "composeRefs");
function Im(...t) {
  return m.useCallback(zS(...t), t);
}
$m(Im, "useComposedRefs");
var YO = Object.defineProperty, $S = (t, i) => YO(t, "name", { value: i, configurable: !0 });
function XO(t) {
  return !(!t || {}.toString.call(t) !== "[object Function]");
}
$S(XO, "isFunction");
function IS(t) {
  return typeof t == "object" && t !== null && "then" in t;
}
$S(IS, "isPromiseLike");
var ZO = Object.defineProperty, US = (t, i) => ZO(t, "name", { value: i, configurable: !0 }), Nb = Et[" use ".trim().toString()], QO = Symbol.for("react.lazy");
function zn(t) {
  return t != null && typeof t == "object" && "$$typeof" in t && t.$$typeof === QO && "_payload" in t && IS(t._payload);
}
US(zn, "isLazyComponent");
function Fn(t) {
  let i = t;
  for (; zn(i) && typeof Nb == "function"; )
    i = Nb(i._payload);
  return i;
}
US(Fn, "useUnwrappedLazy");
var JO = Object.defineProperty, ui = (t, i) => JO(t, "name", { value: i, configurable: !0 }), jb = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function kS(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, d = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (BS(y)) {
        p = !0;
        const R = y;
        let S = "child" in R.props ? R.props.child : R.props.children;
        for (; zn(S) && typeof jb == "function"; )
          S = jb(S._payload);
        d = eD(R, S), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), d ? d = m.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (d = s)
    );
    const b = d ? VS(d) : void 0, C = Im(l, b);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? nD(t) : tD(t)
        );
      return s;
    }
    const v = LS(u, d.props ?? {});
    return d.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(d, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
ui(kS, "createSlot");
var HS = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function WO(t) {
  const i = /* @__PURE__ */ ui((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = HS, i;
}
ui(WO, "createSlottable");
var eD = /* @__PURE__ */ ui((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function LS(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = GS(u, s));
  }
  return { ...t, ...r };
}
ui(LS, "mergeProps");
function VS(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
ui(VS, "getElementRef");
function BS(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === HS;
}
ui(BS, "isSlottable");
function GS(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
ui(GS, "concatAriaDescribedby");
var tD = /* @__PURE__ */ ui((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), nD = /* @__PURE__ */ ui((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), iD = Object.defineProperty, oD = (t, i) => iD(t, "name", { value: i, configurable: !0 }), rD = [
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
], lD = rD.reduce((t, i) => {
  const r = /* @__PURE__ */ kS(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: d, ...p } = s, g = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function FS(t, i) {
  t && Ht.flushSync(() => t.dispatchEvent(i));
}
oD(FS, "dispatchDiscreteCustomEvent");
var aD = Object.defineProperty, sD = (t, i) => aD(t, "name", { value: i, configurable: !0 }), Pb = Et[" useInsertionEffect ".trim().toString()];
function Pn(t) {
  const i = m.useRef(t);
  return typeof Pb == "function" ? Pb(() => {
    i.current = t;
  }) : st(() => {
    i.current = t;
  }), m.useMemo(() => ((...r) => {
    var l;
    return (l = i.current) == null ? void 0 : l.call(i, ...r);
  }), []);
}
sD(Pn, "useCallbackRef");
var cD = Object.defineProperty, xt = (t, i) => cD(t, "name", { value: i, configurable: !0 }), Fp = "dismissableLayer.update", uD = "dismissableLayer.pointerDownOutside", fD = "dismissableLayer.focusOutside", zb, qS = m.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), Um = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ xt(function(i, r) {
    const {
      disableOutsidePointerEvents: l = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: u,
      onPointerDownOutside: d,
      onFocusOutside: p,
      onInteractOutside: g,
      onDismiss: b,
      ...C
    } = i, v = m.useContext(qS), [y, _] = m.useState(null), R = (y == null ? void 0 : y.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, S] = m.useState({}), w = Im(r, _), T = Array.from(v.layers), [D] = [
      ...v.layersWithOutsidePointerEventsDisabled
    ].slice(-1), A = D ? T.indexOf(D) : -1, O = y ? T.indexOf(y) : -1, N = v.layersWithOutsidePointerEventsDisabled.size > 0 || l, z = O >= A, $ = m.useRef(!1), G = YS(
      (ae) => {
        d == null || d(ae), g == null || g(ae), ae.defaultPrevented || b == null || b();
      },
      {
        ownerDocument: R,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: $,
        dismissableSurfaces: v.dismissableSurfaces,
        shouldHandlePointerDownOutside: m.useCallback(
          (ae) => {
            if (!(ae instanceof Node))
              return !1;
            const ge = [...v.branches].some(
              (ye) => ye.contains(ae)
            );
            return z && !ge;
          },
          [v.branches, z]
        )
      }
    ), ee = XS((ae) => {
      if (s && $.current)
        return;
      const ge = ae.target;
      [...v.branches].some((he) => he.contains(ge)) || (p == null || p(ae), g == null || g(ae), ae.defaultPrevented || b == null || b());
    }, R), ne = y ? O === T.length - 1 : !1, le = Pn((ae) => {
      ae.key === "Escape" && (ae.isComposing || ae.keyCode === 229 || (u == null || u(ae), !ae.defaultPrevented && b && (ae.preventDefault(), b())));
    });
    return m.useEffect(() => {
      if (ne)
        return R.addEventListener("keydown", le, { capture: !0 }), () => R.removeEventListener("keydown", le, { capture: !0 });
    }, [R, ne, le]), m.useEffect(() => {
      if (y)
        return l && (v.layersWithOutsidePointerEventsDisabled.size === 0 && (zb = R.body.style.pointerEvents, R.body.style.pointerEvents = "none"), v.layersWithOutsidePointerEventsDisabled.add(y)), v.layers.add(y), qp(), () => {
          l && (v.layersWithOutsidePointerEventsDisabled.delete(y), v.layersWithOutsidePointerEventsDisabled.size === 0 && (R.body.style.pointerEvents = zb));
        };
    }, [y, R, l, v]), m.useEffect(() => () => {
      y && (v.layers.delete(y), v.layersWithOutsidePointerEventsDisabled.delete(y), qp());
    }, [y, v]), m.useEffect(() => {
      const ae = /* @__PURE__ */ xt(() => S({}), "handleUpdate");
      return document.addEventListener(Fp, ae), () => document.removeEventListener(Fp, ae);
    }, []), /* @__PURE__ */ h.jsx(
      lD.div,
      {
        ...C,
        ref: w,
        style: {
          pointerEvents: N ? z ? "auto" : "none" : void 0,
          ...i.style
        },
        onFocusCapture: De(i.onFocusCapture, ee.onFocusCapture),
        onBlurCapture: De(i.onBlurCapture, ee.onBlurCapture),
        onPointerDownCapture: De(
          i.onPointerDownCapture,
          G.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), $b = /* @__PURE__ */ xt(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function KS() {
  const t = m.useContext(qS), [i, r] = m.useState(null);
  return m.useEffect(() => {
    if (i)
      return t.dismissableSurfaces.add(i), i.addEventListener("click", $b), () => {
        t.dismissableSurfaces.delete(i), i.removeEventListener("click", $b);
      };
  }, [i, t.dismissableSurfaces]), r;
}
xt(KS, "useDismissableLayerSurface");
var dD = /* @__PURE__ */ xt(() => !0, "IS_TRUE");
function YS(t, i) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: l = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: u,
    shouldHandlePointerDownOutside: d = dD
  } = i, p = Pn(t), g = m.useRef(!1), b = m.useRef(!1), C = m.useRef(/* @__PURE__ */ new Map()), v = m.useRef((y) => {
  });
  return m.useEffect(() => {
    let y = !0;
    const _ = /* @__PURE__ */ new Set();
    function R() {
      b.current = !1, s.current = !1, C.current.clear();
    }
    xt(R, "resetOutsideInteraction");
    function S() {
      return Array.from(C.current.values()).some(Boolean);
    }
    xt(S, "isOutsideInteractionIntercepted");
    function w(N) {
      if (!b.current)
        return;
      const z = N.target;
      if (z instanceof Node && [...u].some((G) => G.contains(z)) || C.current.set(N.type, !0), N.type === "click") {
        const G = window.setTimeout(() => {
          _.delete(G), b.current && v.current(N);
        }, 0);
        _.add(G);
      }
    }
    xt(w, "handleInteractionCapture");
    function T(N) {
      b.current && C.current.set(N.type, !1);
    }
    xt(T, "handleInteractionBubble");
    const D = /* @__PURE__ */ xt((N) => {
      if (N.target && !g.current) {
        let z = function() {
          r.removeEventListener("click", v.current);
          const G = S();
          R(), G || km(
            uD,
            p,
            $,
            { discrete: !0 }
          );
        };
        if (xt(z, "handleAndDispatchPointerDownOutsideEvent"), !d(N.target)) {
          r.removeEventListener("click", v.current), R(), g.current = !1;
          return;
        }
        const $ = { originalEvent: N };
        b.current = !0, s.current = l && N.button === 0, C.current.clear(), !l || N.button !== 0 ? z() : (r.removeEventListener("click", v.current), v.current = (G) => {
          if (G.isTrusted) {
            z();
            return;
          }
          queueMicrotask(() => {
            y && b.current && z();
          });
        }, r.addEventListener("click", v.current, { once: !0 }));
      } else
        r.removeEventListener("click", v.current), R();
      g.current = !1;
    }, "handlePointerDown"), A = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const N of A)
      r.addEventListener(N, w, !0), r.addEventListener(N, T);
    const O = window.setTimeout(() => {
      _.delete(O), r.addEventListener("pointerdown", D);
    }, 0);
    return _.add(O), () => {
      y = !1, R();
      for (const N of _)
        window.clearTimeout(N);
      r.removeEventListener("pointerdown", D), r.removeEventListener("click", v.current);
      for (const N of A)
        r.removeEventListener(N, w, !0), r.removeEventListener(N, T);
    };
  }, [
    r,
    p,
    l,
    s,
    u,
    d
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ xt(() => g.current = !0, "onPointerDownCapture")
  };
}
xt(YS, "usePointerDownOutside");
function XS(t, i = globalThis == null ? void 0 : globalThis.document) {
  const r = Pn(t), l = m.useRef(!1);
  return m.useEffect(() => {
    const s = /* @__PURE__ */ xt((u) => {
      u.target && !l.current && km(fD, r, { originalEvent: u }, {
        discrete: !1
      });
    }, "handleFocus");
    return i.addEventListener("focusin", s), () => i.removeEventListener("focusin", s);
  }, [i, r]), {
    onFocusCapture: /* @__PURE__ */ xt(() => l.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ xt(() => l.current = !1, "onBlurCapture")
  };
}
xt(XS, "useFocusOutside");
function qp() {
  const t = new CustomEvent(Fp);
  document.dispatchEvent(t);
}
xt(qp, "dispatchUpdate");
function km(t, i, r, { discrete: l }) {
  const s = r.originalEvent.target, u = new CustomEvent(t, { bubbles: !1, cancelable: !0, detail: r });
  i && s.addEventListener(t, i, { once: !0 }), l ? FS(s, u) : s.dispatchEvent(u);
}
xt(km, "handleAndDispatchCustomEvent");
var pD = Object.defineProperty, Hm = (t, i) => pD(t, "name", { value: i, configurable: !0 });
function Kp(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
Hm(Kp, "setRef");
function ZS(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = Kp(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : Kp(t[s], null);
        }
      };
  };
}
Hm(ZS, "composeRefs");
function Lm(...t) {
  return m.useCallback(ZS(...t), t);
}
Hm(Lm, "useComposedRefs");
var mD = Object.defineProperty, fi = (t, i) => mD(t, "name", { value: i, configurable: !0 }), Ib = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function QS(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, d = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (tC(y)) {
        p = !0;
        const R = y;
        let S = "child" in R.props ? R.props.child : R.props.children;
        for (; zn(S) && typeof Ib == "function"; )
          S = Ib(S._payload);
        d = hD(R, S), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), d ? d = m.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (d = s)
    );
    const b = d ? eC(d) : void 0, C = Lm(l, b);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? yD(t) : vD(t)
        );
      return s;
    }
    const v = WS(u, d.props ?? {});
    return d.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(d, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
fi(QS, "createSlot");
var JS = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function gD(t) {
  const i = /* @__PURE__ */ fi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = JS, i;
}
fi(gD, "createSlottable");
var hD = /* @__PURE__ */ fi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function WS(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = nC(u, s));
  }
  return { ...t, ...r };
}
fi(WS, "mergeProps");
function eC(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
fi(eC, "getElementRef");
function tC(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === JS;
}
fi(tC, "isSlottable");
function nC(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
fi(nC, "concatAriaDescribedby");
var vD = /* @__PURE__ */ fi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), yD = /* @__PURE__ */ fi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), xD = Object.defineProperty, bD = (t, i) => xD(t, "name", { value: i, configurable: !0 }), SD = [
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
], CD = SD.reduce((t, i) => {
  const r = /* @__PURE__ */ QS(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: d, ...p } = s, g = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function _D(t, i) {
  t && Ht.flushSync(() => t.dispatchEvent(i));
}
bD(_D, "dispatchDiscreteCustomEvent");
var wD = Object.defineProperty, ht = (t, i) => wD(t, "name", { value: i, configurable: !0 }), hp = "focusScope.autoFocusOnMount", vp = "focusScope.autoFocusOnUnmount", Ub = { bubbles: !1, cancelable: !0 }, Vm = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ ht(function(i, r) {
    const {
      loop: l = !1,
      trapped: s = !1,
      branches: u,
      onMountAutoFocus: d,
      onUnmountAutoFocus: p,
      ...g
    } = i, [b, C] = m.useState(null), v = Pn(d), y = Pn(p), _ = m.useRef(null), R = Lm(r, C), S = m.useRef(u);
    m.useEffect(() => {
      S.current = u;
    });
    const w = m.useCallback(
      (A) => {
        if (!A)
          return !1;
        if (b != null && b.contains(A))
          return !0;
        const O = S.current;
        return O ? O.some((N) => N.contains(A)) : !1;
      },
      [b]
    ), T = m.useRef({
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
      function A($) {
        if (T.paused || !b)
          return;
        const G = $.target;
        w(G) ? _.current = G : Ii(_.current, { select: !0 });
      }
      ht(A, "handleFocusIn");
      function O($) {
        if (T.paused || !b)
          return;
        const G = $.relatedTarget;
        G !== null && (w(G) || Ii(_.current, { select: !0 }));
      }
      ht(O, "handleFocusOut");
      function N($) {
        if (document.activeElement === document.body && !w(_.current)) {
          for (const ee of $)
            if (ee.removedNodes.length > 0) {
              Ii(b);
              return;
            }
        }
      }
      ht(N, "handleMutations"), document.addEventListener("focusin", A), document.addEventListener("focusout", O);
      const z = new MutationObserver(N);
      return b && z.observe(b, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", A), document.removeEventListener("focusout", O), z.disconnect();
      };
    }, [s, b, T.paused, w]), m.useEffect(() => {
      if (b) {
        kb.add(T);
        const A = document.activeElement;
        if (!b.contains(A)) {
          const N = new CustomEvent(hp, Ub);
          b.addEventListener(hp, v), b.dispatchEvent(N), N.defaultPrevented || (rC(uC(Fm(b)), { select: !0 }), document.activeElement === A && Ii(b));
        }
        return () => {
          b.removeEventListener(hp, v);
          const N = b.ownerDocument, z = CustomEvent;
          setTimeout(() => {
            const $ = new z(vp, Ub);
            b.addEventListener(vp, y), b.dispatchEvent($), $.defaultPrevented || Ii(A ?? N.body, { select: !0 }), b.removeEventListener(vp, y), kb.remove(T);
          }, 0);
        };
      }
    }, [b, v, y, T]);
    const D = m.useCallback(
      (A) => {
        if (!l && !s || T.paused || A.nativeEvent.isComposing || A.keyCode === 229)
          return;
        const O = A.key === "Tab" && !A.altKey && !A.ctrlKey && !A.metaKey, N = document.activeElement;
        if (O && N) {
          const z = A.currentTarget, [$, G] = lC(z);
          $ && G ? !A.shiftKey && N === G ? (A.preventDefault(), l && Ii($, { select: !0 })) : A.shiftKey && N === $ && (A.preventDefault(), l && Ii(G, { select: !0 })) : N === z && A.preventDefault();
        }
      },
      [l, s, T.paused]
    );
    return /* @__PURE__ */ h.jsx(CD.div, { tabIndex: -1, ...g, ref: R, onKeyDown: D });
  }, "FocusScope")
), iC = m.createContext(null);
function Bm({ registry: t, children: i }) {
  return t ? /* @__PURE__ */ h.jsx(iC.Provider, { value: t, children: i }) : i;
}
ht(Bm, "FocusScopeBranchProvider");
function Gm() {
  const [t, i] = m.useState([]), r = m.useMemo(
    () => ({
      add: /* @__PURE__ */ ht((l) => i((s) => s.includes(l) ? s : [...s, l]), "add"),
      remove: /* @__PURE__ */ ht((l) => i((s) => s.filter((u) => u !== l)), "remove")
    }),
    []
  );
  return { nodes: t, registry: r };
}
ht(Gm, "useFocusScopeBranchRegistry");
function oC(t) {
  const i = m.useContext(iC);
  m.useEffect(() => {
    if (!(!t || !i))
      return i.add(t), () => i.remove(t);
  }, [t, i]);
}
ht(oC, "useFocusScopeBranch");
function rC(t, { select: i = !1 } = {}) {
  const r = document.activeElement;
  for (const l of t)
    if (Ii(l, { select: i }), document.activeElement !== r) return;
}
ht(rC, "focusFirst");
function lC(t) {
  const i = Fm(t), r = Yp(i, t), l = Yp(i.reverse(), t);
  return [r, l];
}
ht(lC, "getTabbableEdges");
function Fm(t) {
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
ht(Fm, "getTabbableCandidates");
function Yp(t, i) {
  const r = typeof i.checkVisibility == "function" && i.checkVisibility({ checkVisibilityCSS: !0 });
  for (const l of t)
    if (!(r ? !l.checkVisibility({ checkVisibilityCSS: !0 }) : aC(l, { upTo: i })))
      return l;
}
ht(Yp, "findVisible");
function aC(t, { upTo: i }) {
  if (getComputedStyle(t).visibility === "hidden") return !0;
  for (; t; ) {
    if (i !== void 0 && t === i) return !1;
    if (getComputedStyle(t).display === "none") return !0;
    t = t.parentElement;
  }
  return !1;
}
ht(aC, "isHidden");
function sC(t) {
  return t.tagName === "INPUT" && typeof t.select == "function";
}
ht(sC, "isSelectableInput");
function Ii(t, { select: i = !1 } = {}) {
  if (t && t.focus) {
    const l = (t.ownerDocument ?? document).activeElement;
    t.focus({ preventScroll: !0 }), t !== l && sC(t) && i && t.select();
  }
}
ht(Ii, "focus");
var kb = cC();
function cC() {
  let t = [];
  return {
    add(i) {
      const r = t[0];
      i !== r && (r == null || r.pause()), t = Xp(t, i), t.unshift(i);
    },
    remove(i) {
      var r;
      t = Xp(t, i), (r = t[0]) == null || r.resume();
    }
  };
}
ht(cC, "createFocusScopesStack");
function Xp(t, i) {
  const r = [...t], l = r.indexOf(i);
  return l !== -1 && r.splice(l, 1), r;
}
ht(Xp, "arrayRemove");
function uC(t) {
  return t.filter((i) => i.tagName !== "A");
}
ht(uC, "removeLinks");
var RD = Object.defineProperty, qm = (t, i) => RD(t, "name", { value: i, configurable: !0 });
function Zp(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
qm(Zp, "setRef");
function fC(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = Zp(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : Zp(t[s], null);
        }
      };
  };
}
qm(fC, "composeRefs");
function dC(...t) {
  return m.useCallback(fC(...t), t);
}
qm(dC, "useComposedRefs");
var ED = Object.defineProperty, di = (t, i) => ED(t, "name", { value: i, configurable: !0 }), Hb = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function pC(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, d = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (vC(y)) {
        p = !0;
        const R = y;
        let S = "child" in R.props ? R.props.child : R.props.children;
        for (; zn(S) && typeof Hb == "function"; )
          S = Hb(S._payload);
        d = MD(R, S), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), d ? d = m.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (d = s)
    );
    const b = d ? hC(d) : void 0, C = dC(l, b);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? DD(t) : OD(t)
        );
      return s;
    }
    const v = gC(u, d.props ?? {});
    return d.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(d, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
di(pC, "createSlot");
var mC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function TD(t) {
  const i = /* @__PURE__ */ di((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = mC, i;
}
di(TD, "createSlottable");
var MD = /* @__PURE__ */ di((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function gC(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = yC(u, s));
  }
  return { ...t, ...r };
}
di(gC, "mergeProps");
function hC(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
di(hC, "getElementRef");
function vC(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === mC;
}
di(vC, "isSlottable");
function yC(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
di(yC, "concatAriaDescribedby");
var OD = /* @__PURE__ */ di((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), DD = /* @__PURE__ */ di((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), AD = Object.defineProperty, ND = (t, i) => AD(t, "name", { value: i, configurable: !0 }), jD = [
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
], PD = jD.reduce((t, i) => {
  const r = /* @__PURE__ */ pC(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: d, ...p } = s, g = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function zD(t, i) {
  t && Ht.flushSync(() => t.dispatchEvent(i));
}
ND(zD, "dispatchDiscreteCustomEvent");
var $D = Object.defineProperty, ID = (t, i) => $D(t, "name", { value: i, configurable: !0 }), Km = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ ID(function(i, r) {
    var g;
    const { container: l, ...s } = i, [u, d] = m.useState(!1);
    st(() => d(!0), []);
    const p = l || u && ((g = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : g.body);
    return p ? Ht.createPortal(/* @__PURE__ */ h.jsx(PD.div, { ...s, ref: r }), p) : null;
  }, "Portal")
), UD = Object.defineProperty, Bi = (t, i) => UD(t, "name", { value: i, configurable: !0 });
function xC(t, i) {
  return m.useReducer((r, l) => i[r][l] ?? r, t);
}
Bi(xC, "useStateMachine");
var Cl = /* @__PURE__ */ Bi((t) => {
  const { present: i, children: r } = t, l = bC(i), s = typeof r == "function" ? r({ present: l.isPresent }) : m.Children.only(r), u = SC(l.ref, CC(s));
  return typeof r == "function" || l.isPresent ? m.cloneElement(s, { ref: u }) : null;
}, "Presence");
function bC(t) {
  const [i, r] = m.useState(), l = m.useRef(null), s = m.useRef(t), u = m.useRef("none"), d = m.useRef(void 0), p = t ? "mounted" : "unmounted", [g, b] = xC(p, {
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
    g === "mounted" ? (u.current = d.current ?? dl(l.current), d.current = void 0) : u.current = "none";
  }, [g]), st(() => {
    const C = l.current, v = s.current;
    if (v !== t) {
      const _ = u.current, R = dl(C);
      t ? (d.current = R, b("MOUNT")) : R === "none" || (C == null ? void 0 : C.display) === "none" ? b("UNMOUNT") : b(v && _ !== R ? "ANIMATION_OUT" : "UNMOUNT"), s.current = t;
    }
  }, [t, b]), st(() => {
    if (i) {
      let C;
      const v = i.ownerDocument.defaultView ?? window, y = /* @__PURE__ */ Bi((R) => {
        const w = dl(l.current).includes(CSS.escape(R.animationName));
        if (R.target === i && w && (b("ANIMATION_END"), !s.current)) {
          const T = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", C = v.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = T);
          });
        }
      }, "handleAnimationEnd"), _ = /* @__PURE__ */ Bi((R) => {
        R.target === i && (u.current = dl(l.current));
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
        l.current = v, d.current = dl(v);
      } else
        l.current = null;
      r(C);
    }, [])
  };
}
Bi(bC, "usePresence");
function Qp(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
Bi(Qp, "setRef");
function SC(...t) {
  const i = m.useRef(t);
  return i.current = t, m.useCallback((r) => {
    const l = i.current;
    let s = !1;
    const u = l.map((d) => {
      const p = Qp(d, r);
      return !s && typeof p == "function" && (s = !0), p;
    });
    if (s)
      return () => {
        for (let d = 0; d < u.length; d++) {
          const p = u[d];
          typeof p == "function" ? p() : Qp(l[d], null);
        }
      };
  }, []);
}
Bi(SC, "useStableComposedRefs");
function dl(t) {
  return (t == null ? void 0 : t.animationName) || "none";
}
Bi(dl, "getAnimationName");
function CC(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
Bi(CC, "getElementRef");
var kD = Object.defineProperty, pi = (t, i) => kD(t, "name", { value: i, configurable: !0 }), Lb = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Ym(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, d = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (EC(y)) {
        p = !0;
        const R = y;
        let S = "child" in R.props ? R.props.child : R.props.children;
        for (; zn(S) && typeof Lb == "function"; )
          S = Lb(S._payload);
        d = LD(R, S), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), d ? d = m.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (d = s)
    );
    const b = d ? RC(d) : void 0, C = tu(l, b);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? BD(t) : VD(t)
        );
      return s;
    }
    const v = wC(u, d.props ?? {});
    return d.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(d, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
pi(Ym, "createSlot");
var _C = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function HD(t) {
  const i = /* @__PURE__ */ pi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = _C, i;
}
pi(HD, "createSlottable");
var LD = /* @__PURE__ */ pi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function wC(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = TC(u, s));
  }
  return { ...t, ...r };
}
pi(wC, "mergeProps");
function RC(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
pi(RC, "getElementRef");
function EC(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === _C;
}
pi(EC, "isSlottable");
function TC(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
pi(TC, "concatAriaDescribedby");
var VD = /* @__PURE__ */ pi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), BD = /* @__PURE__ */ pi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), GD = Object.defineProperty, FD = (t, i) => GD(t, "name", { value: i, configurable: !0 }), qD = [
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
], nu = qD.reduce((t, i) => {
  const r = /* @__PURE__ */ Ym(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: d, ...p } = s, g = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function KD(t, i) {
  t && Ht.flushSync(() => t.dispatchEvent(i));
}
FD(KD, "dispatchDiscreteCustomEvent");
var YD = Object.defineProperty, Xm = (t, i) => YD(t, "name", { value: i, configurable: !0 }), wc = 0, ii = null;
function XD(t) {
  return $a(), t.children;
}
Xm(XD, "FocusGuards");
function $a() {
  m.useEffect(() => {
    ii || (ii = { start: Jp(), end: Jp() });
    const { start: t, end: i } = ii;
    return document.body.firstElementChild !== t && document.body.insertAdjacentElement("afterbegin", t), document.body.lastElementChild !== i && document.body.insertAdjacentElement("beforeend", i), wc++, () => {
      wc === 1 && (ii == null || ii.start.remove(), ii == null || ii.end.remove(), ii = null), wc = Math.max(0, wc - 1);
    };
  }, []);
}
Xm($a, "useFocusGuards");
function Jp() {
  const t = document.createElement("span");
  return t.setAttribute("data-radix-focus-guard", ""), t.tabIndex = 0, t.style.outline = "none", t.style.opacity = "0", t.style.position = "fixed", t.style.pointerEvents = "none", t;
}
Xm(Jp, "createFocusGuard");
var ZD = Object.defineProperty, Yi = (t, i) => ZD(t, "name", { value: i, configurable: !0 }), Sa = /* @__PURE__ */ new WeakMap(), Rc = /* @__PURE__ */ new WeakMap(), yp = 0, xp = /* @__PURE__ */ new Map(), QD = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), JD = "[aria-live], [data-radix-aria-hidden-exclude]", Wp = "radix-aria-hidden-exclude-mount", em = "radix-aria-hidden-exclude-unmount";
function WD(t) {
  t.dispatchEvent(new Event(Wp, { bubbles: !0, composed: !0 }));
}
Yi(WD, "notifyExcludedElementMounted");
function eA(t) {
  t.dispatchEvent(
    new Event(em, { bubbles: !0, composed: !0 })
  );
}
Yi(eA, "notifyExcludedElementUnmounting");
function Zm(t) {
  return t && (t.host || Zm(t.parentNode));
}
Yi(Zm, "unwrapHost");
function MC(t, i) {
  const r = /* @__PURE__ */ new Set();
  for (const l of i)
    if (t.contains(l))
      r.add(l);
    else {
      const s = Zm(l);
      s && t.contains(s) && r.add(s);
    }
  return r;
}
Yi(MC, "correctTargets");
function Qm(t, i, r, l) {
  const s = MC(i, t), u = xp.get(r) ?? /* @__PURE__ */ new WeakMap();
  xp.set(r, u);
  const d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), g = new Set(s);
  for (const N of i.querySelectorAll(JD))
    g.add(N);
  let b = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), v = !1;
  return y(i, g), yp++, i.addEventListener(Wp, T), i.addEventListener(em, D), () => {
    v = !0, i.removeEventListener(Wp, T), i.removeEventListener(em, D);
    for (const N of d)
      R(N);
    yp--, yp || (Sa = /* @__PURE__ */ new WeakMap(), Rc = /* @__PURE__ */ new WeakMap(), xp.clear());
  };
  function y(N, z) {
    b = /* @__PURE__ */ new Set(), C = new Set(g);
    for (const $ of z)
      A($);
    O(N), b.clear(), C.clear();
  }
  function _(N) {
    const z = N.getAttribute(l), $ = l === "inert" ? z !== null : z !== null && z !== "false", G = (Sa.get(N) || 0) + 1, ee = (u.get(N) || 0) + 1;
    Sa.set(N, G), u.set(N, ee), d.add(N), G === 1 && $ && Rc.set(N, !0), ee === 1 && N.setAttribute(r, "true"), $ || N.setAttribute(l, "true");
  }
  function R(N) {
    const z = Sa.get(N) - 1, $ = u.get(N) - 1;
    Sa.set(N, z), u.set(N, $), d.delete(N), z || (Rc.has(N) || N.removeAttribute(l), Rc.delete(N)), $ || N.removeAttribute(r);
  }
  function S(N) {
    for (const z of g)
      if (N.contains(z))
        return !0;
    return !1;
  }
  function w(N) {
    for (const z of g)
      if (z.contains(N))
        return !0;
    return !1;
  }
  function T(N) {
    const z = N.target;
    let $ = null, G = !1, ee = z;
    for (; ee && ee !== i; ) {
      if (d.has(ee)) {
        $ = ee;
        break;
      }
      p.has(ee) && (G = !0), ee = ee.parentElement;
    }
    $ ? (g.add(z), R($), y($, [z])) : G && g.add(z);
  }
  function D(N) {
    const z = N.target;
    if (!g.has(z))
      return;
    const $ = [];
    let G = z.parentElement;
    for (; G && G !== i; )
      $.push(G), G = G.parentElement;
    queueMicrotask(() => {
      if (v || z.isConnected)
        return;
      g.delete(z);
      let ee = null;
      for (const ne of $)
        if (ne.isConnected) {
          if (S(ne) || w(ne))
            break;
          p.has(ne) && (ee = ne);
        }
      if (ee) {
        for (const ne of d)
          ee.contains(ne) && R(ne);
        _(ee);
      }
    });
  }
  function A(N) {
    !N || b.has(N) || (b.add(N), A(N.parentNode));
  }
  function O(N) {
    if (!(!N || C.has(N))) {
      p.add(N);
      for (const z of N.children)
        if (!QD.has(z.localName))
          if (b.has(z))
            O(z);
          else
            try {
              _(z);
            } catch {
            }
    }
  }
}
Yi(Qm, "applyAttributeToOthers");
function Ia(t, i, r = "data-aria-hidden") {
  return Qm(t, i, r, "aria-hidden");
}
Yi(Ia, "hideOthers");
function OC(t, i, r = "data-inert-ed") {
  return Qm(t, i, r, "inert");
}
Yi(OC, "inertOthers");
function DC() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
Yi(DC, "supportsInert");
function tA(t, i, r = "data-suppressed") {
  return (DC() ? OC : Ia)(t, i, r);
}
Yi(tA, "suppressOthers");
var nA = Object.defineProperty, en = (t, i) => nA(t, "name", { value: i, configurable: !0 }), Jm = "Dialog", [AC, w3] = /* @__PURE__ */ DS(Jm), [iA, mi] = AC(Jm), oA = /* @__PURE__ */ en((t) => {
  const {
    __scopeDialog: i,
    children: r,
    open: l,
    defaultOpen: s,
    onOpenChange: u,
    modal: d = !0
  } = t, p = m.useRef(null), g = m.useRef(null), { nodes: b, registry: C } = Gm(), [v, y] = yl({
    prop: l,
    defaultProp: s ?? !1,
    onChange: u,
    caller: Jm
  }), _ = Vi(), R = Vi(), [S, w] = m.useState(_), [T, D] = m.useState(R), [A, O] = m.useState(() => /* @__PURE__ */ new Set()), [N, z] = m.useState(0);
  return /* @__PURE__ */ h.jsx(
    iA,
    {
      scope: i,
      triggerRef: p,
      contentRef: g,
      contentId: T || R,
      setContentId: D,
      titleId: S || _,
      setTitleId: w,
      descriptionIds: A,
      setDescriptionIds: O,
      titlePresent: N > 0,
      descriptionPresent: A.size > 0,
      setTitleCount: z,
      open: v,
      onOpenChange: y,
      onOpenToggle: m.useCallback(() => y(($) => !$), [y]),
      modal: d,
      branchNodes: b,
      branchRegistry: C,
      children: r
    }
  );
}, "Dialog"), NC = "DialogPortal", [rA, jC] = AC(NC, {
  forceMount: void 0
}), lA = /* @__PURE__ */ en((t) => {
  const { __scopeDialog: i, forceMount: r, children: l, container: s } = t, u = mi(NC, i);
  return /* @__PURE__ */ h.jsx(rA, { scope: i, forceMount: r, children: m.Children.map(l, (d) => /* @__PURE__ */ h.jsx(Cl, { present: r || u.open, children: /* @__PURE__ */ h.jsx(Km, { asChild: !0, container: s, children: d }) })) });
}, "DialogPortal"), tm = "DialogOverlay", aA = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(i, r) {
    const l = jC(tm, i.__scopeDialog), { forceMount: s = l.forceMount, ...u } = i, d = mi(tm, i.__scopeDialog);
    return d.modal ? /* @__PURE__ */ h.jsx(Cl, { present: s || d.open, children: /* @__PURE__ */ h.jsx(cA, { ...u, ref: r }) }) : null;
  }, "DialogOverlay")
), sA = /* @__PURE__ */ Ym("DialogOverlay.RemoveScroll"), cA = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, r) {
    const { __scopeDialog: l, ...s } = i, u = mi(tm, l), d = KS(), p = tu(r, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ h.jsx(
        Pa,
        {
          as: sA,
          allowPinchZoom: !0,
          shards: m.useMemo(
            () => [u.contentRef, ...u.branchNodes.map((g) => ({ current: g }))],
            [u.contentRef, u.branchNodes]
          ),
          children: /* @__PURE__ */ h.jsx(
            nu.div,
            {
              "data-state": Wm(u.open),
              ...s,
              ref: p,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Ta = "DialogContent", uA = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(i, r) {
    const l = jC(Ta, i.__scopeDialog), { forceMount: s = l.forceMount, ...u } = i, d = mi(Ta, i.__scopeDialog);
    return /* @__PURE__ */ h.jsx(Cl, { present: s || d.open, children: d.modal ? /* @__PURE__ */ h.jsx(fA, { ...u, ref: r }) : /* @__PURE__ */ h.jsx(dA, { ...u, ref: r }) });
  }, "DialogContent")
), fA = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, r) {
    const l = mi(Ta, i.__scopeDialog), s = m.useRef(null), u = tu(r, l.contentRef, s);
    return m.useEffect(() => {
      const d = s.current;
      if (d) {
        const p = d.ownerDocument;
        return Ia(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ h.jsx(
      PC,
      {
        ...i,
        ref: u,
        trapFocus: l.open,
        disableOutsidePointerEvents: l.open,
        onCloseAutoFocus: De(i.onCloseAutoFocus, (d) => {
          var p;
          d.preventDefault(), (p = l.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: De(i.onPointerDownOutside, (d) => {
          const p = d.detail.originalEvent, g = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || g) && d.preventDefault();
        }),
        onFocusOutside: De(
          i.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), dA = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, r) {
    const l = mi(Ta, i.__scopeDialog), s = m.useRef(!1), u = m.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      PC,
      {
        ...i,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var p, g;
          (p = i.onCloseAutoFocus) == null || p.call(i, d), d.defaultPrevented || (s.current || (g = l.triggerRef.current) == null || g.focus(), d.preventDefault()), s.current = !1, u.current = !1;
        },
        onInteractOutside: (d) => {
          var b, C;
          (b = i.onInteractOutside) == null || b.call(i, d), d.defaultPrevented || (s.current = !0, d.detail.originalEvent.type === "pointerdown" && (u.current = !0));
          const p = d.target;
          ((C = l.triggerRef.current) == null ? void 0 : C.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && u.current && d.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), PC = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, r) {
    const {
      __scopeDialog: l,
      trapFocus: s,
      onOpenAutoFocus: u,
      onCloseAutoFocus: d,
      "aria-describedby": p,
      children: g,
      id: b,
      ...C
    } = i, v = mi(Ta, l);
    $a();
    const { setContentId: y } = v;
    return st(() => (y(iu(b) || void 0), () => y(void 0)), [b, y]), /* @__PURE__ */ h.jsx(Bm, { registry: v.branchRegistry, children: /* @__PURE__ */ h.jsx(
      Vm,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: v.branchNodes,
        onMountAutoFocus: u,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ h.jsx(
          Um,
          {
            role: "dialog",
            id: v.contentId,
            "aria-labelledby": v.titlePresent ? v.titleId : void 0,
            "aria-describedby": v.descriptionPresent ? zC(p, ...v.descriptionIds) : p,
            "data-state": Wm(v.open),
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
), pA = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(i, r) {
    const { __scopeDialog: l, id: s, ...u } = i, d = mi("DialogTitle", l), { setTitleCount: p, setTitleId: g } = d;
    return st(() => (p((b) => b + 1), () => p((b) => b - 1)), [p]), st(() => (g(iu(s) || void 0), () => g(void 0)), [s, g]), /* @__PURE__ */ h.jsx(nu.h2, { id: d.titleId, ...u, ref: r });
  }, "DialogTitle")
), mA = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ en(function(i, r) {
    const { __scopeDialog: l, id: s, ...u } = i, d = mi("DialogDescription", l), { setDescriptionIds: p } = d, g = Vi(), b = iu(s) || g;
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
    }), [p, b]), /* @__PURE__ */ h.jsx(nu.p, { id: b, ...u, ref: r });
  }, "DialogDescription")
), gA = "DialogClose", hA = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ en(function(i, r) {
    const { __scopeDialog: l, ...s } = i, u = mi(gA, l);
    return /* @__PURE__ */ h.jsx(
      nu.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: De(i.onClick, () => u.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function zC(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of r.trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
en(zC, "concatAriaDescribedby");
function Wm(t) {
  return t ? "open" : "closed";
}
en(Wm, "getState");
function iu(t) {
  return typeof t == "number" ? String(t) : t;
}
en(iu, "toValidId");
var vA = Object.defineProperty, eg = (t, i) => vA(t, "name", { value: i, configurable: !0 });
function nm(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
eg(nm, "setRef");
function $C(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = nm(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : nm(t[s], null);
        }
      };
  };
}
eg($C, "composeRefs");
function tg(...t) {
  return m.useCallback($C(...t), t);
}
eg(tg, "useComposedRefs");
var yA = Object.defineProperty, Tn = (t, i) => yA(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function xA(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ Tn((u) => {
    const { children: d, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, d = {}) {
    const { optional: p = !1 } = d, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return Tn(s, "useContext"), [l, s];
}
Tn(xA, "createContext");
// @__NO_SIDE_EFFECTS__
function IC(t, i = []) {
  let r = [];
  function l(u, d) {
    const p = m.createContext(d);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, d];
    const b = /* @__PURE__ */ Tn((v) => {
      var T;
      const { scope: y, children: _, ...R } = v, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useMemo(() => R, Object.values(R));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: w, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var T;
      const { optional: R = !1 } = _, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useContext(S);
      if (w) return w;
      if (d !== void 0) return d;
      if (!R)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return Tn(C, "useContext"), [b, C];
  }
  Tn(l, "createContext");
  const s = /* @__PURE__ */ Tn(() => {
    const u = r.map((d) => m.createContext(d));
    return /* @__PURE__ */ Tn(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, UC(s, ...i)];
}
Tn(IC, "createContextScope");
function UC(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ Tn(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Tn(function(u) {
      const d = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
Tn(UC, "composeContextScopes");
var bA = Object.defineProperty, gi = (t, i) => bA(t, "name", { value: i, configurable: !0 }), Vb = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function kC(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, d = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (BC(y)) {
        p = !0;
        const R = y;
        let S = "child" in R.props ? R.props.child : R.props.children;
        for (; zn(S) && typeof Vb == "function"; )
          S = Vb(S._payload);
        d = CA(R, S), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), d ? d = m.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (d = s)
    );
    const b = d ? VC(d) : void 0, C = tg(l, b);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? wA(t) : _A(t)
        );
      return s;
    }
    const v = LC(u, d.props ?? {});
    return d.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(d, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
gi(kC, "createSlot");
var HC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function SA(t) {
  const i = /* @__PURE__ */ gi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = HC, i;
}
gi(SA, "createSlottable");
var CA = /* @__PURE__ */ gi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function LC(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = GC(u, s));
  }
  return { ...t, ...r };
}
gi(LC, "mergeProps");
function VC(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
gi(VC, "getElementRef");
function BC(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === HC;
}
gi(BC, "isSlottable");
function GC(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
gi(GC, "concatAriaDescribedby");
var _A = /* @__PURE__ */ gi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), wA = /* @__PURE__ */ gi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), RA = Object.defineProperty, EA = (t, i) => RA(t, "name", { value: i, configurable: !0 }), TA = [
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
], MA = TA.reduce((t, i) => {
  const r = /* @__PURE__ */ kC(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: d, ...p } = s, g = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function OA(t, i) {
  t && Ht.flushSync(() => t.dispatchEvent(i));
}
EA(OA, "dispatchDiscreteCustomEvent");
var DA = Object.defineProperty, Mn = (t, i) => DA(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function AA(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ Mn((u) => {
    const { children: d, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, d = {}) {
    const { optional: p = !1 } = d, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return Mn(s, "useContext"), [l, s];
}
Mn(AA, "createContext");
// @__NO_SIDE_EFFECTS__
function ng(t, i = []) {
  let r = [];
  function l(u, d) {
    const p = m.createContext(d);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, d];
    const b = /* @__PURE__ */ Mn((v) => {
      var T;
      const { scope: y, children: _, ...R } = v, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useMemo(() => R, Object.values(R));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: w, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var T;
      const { optional: R = !1 } = _, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useContext(S);
      if (w) return w;
      if (d !== void 0) return d;
      if (!R)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return Mn(C, "useContext"), [b, C];
  }
  Mn(l, "createContext");
  const s = /* @__PURE__ */ Mn(() => {
    const u = r.map((d) => m.createContext(d));
    return /* @__PURE__ */ Mn(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, FC(s, ...i)];
}
Mn(ng, "createContextScope");
function FC(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ Mn(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Mn(function(u) {
      const d = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
Mn(FC, "composeContextScopes");
var NA = Object.defineProperty, ig = (t, i) => NA(t, "name", { value: i, configurable: !0 });
function im(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
ig(im, "setRef");
function qC(...t) {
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
ig(qC, "composeRefs");
function fr(...t) {
  return m.useCallback(qC(...t), t);
}
ig(fr, "useComposedRefs");
var jA = Object.defineProperty, hi = (t, i) => jA(t, "name", { value: i, configurable: !0 }), Bb = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Ma(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, d = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (ZC(y)) {
        p = !0;
        const R = y;
        let S = "child" in R.props ? R.props.child : R.props.children;
        for (; zn(S) && typeof Bb == "function"; )
          S = Bb(S._payload);
        d = zA(R, S), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), d ? d = m.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (d = s)
    );
    const b = d ? XC(d) : void 0, C = fr(l, b);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? IA(t) : $A(t)
        );
      return s;
    }
    const v = YC(u, d.props ?? {});
    return d.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(d, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
hi(Ma, "createSlot");
var KC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function PA(t) {
  const i = /* @__PURE__ */ hi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = KC, i;
}
hi(PA, "createSlottable");
var zA = /* @__PURE__ */ hi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function YC(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = QC(u, s));
  }
  return { ...t, ...r };
}
hi(YC, "mergeProps");
function XC(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
hi(XC, "getElementRef");
function ZC(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === KC;
}
hi(ZC, "isSlottable");
function QC(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
hi(QC, "concatAriaDescribedby");
var $A = /* @__PURE__ */ hi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), IA = /* @__PURE__ */ hi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), UA = Object.defineProperty, bt = (t, i) => UA(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function ou(t) {
  const i = t + "CollectionProvider", [r, l] = /* @__PURE__ */ ng(i), [s, u] = r(
    i,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ bt((S) => {
    const { scope: w, children: T } = S, D = m.useRef(null), A = m.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ h.jsx(s, { scope: w, itemMap: A, collectionRef: D, children: T });
  }, "CollectionProvider");
  d.displayName = i;
  const p = t + "CollectionSlot", g = /* @__PURE__ */ Ma(p), b = m.forwardRef(
    (S, w) => {
      const { scope: T, children: D } = S, A = u(p, T), O = fr(w, A.collectionRef);
      return /* @__PURE__ */ h.jsx(g, { ref: O, children: D });
    }
  );
  b.displayName = p;
  const C = t + "CollectionItemSlot", v = "data-radix-collection-item", y = /* @__PURE__ */ Ma(C), _ = m.forwardRef(
    (S, w) => {
      const { scope: T, children: D, ...A } = S, O = m.useRef(null), N = fr(w, O), z = u(C, T);
      return m.useEffect(() => (z.itemMap.set(O, { ref: O, ...A }), () => void z.itemMap.delete(O))), /* @__PURE__ */ h.jsx(y, { [v]: "", ref: N, children: D });
    }
  );
  _.displayName = C;
  function R(S) {
    const w = u(t + "CollectionConsumer", S);
    return m.useCallback(() => {
      const D = w.collectionRef.current;
      if (!D) return [];
      const A = Array.from(D.querySelectorAll(`[${v}]`));
      return Array.from(w.itemMap.values()).sort(
        (z, $) => A.indexOf(z.ref.current) - A.indexOf($.ref.current)
      );
    }, [w.collectionRef, w.itemMap]);
  }
  return bt(R, "useCollection"), [
    { Provider: d, Slot: b, ItemSlot: _ },
    R,
    l
  ];
}
bt(ou, "createCollection");
var Gb = /* @__PURE__ */ new WeakMap(), ut, pn, Ec = (pn = class extends Map {
  constructor(r) {
    super(r);
    ib(this, ut);
    tp(this, ut, [...super.keys()]), Gb.set(this, !0);
  }
  set(r, l) {
    return Gb.get(this) && !this.has(r) && jt(this, ut).push(r), super.set(r, l), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, l, s) {
    const u = this.has(l), d = u ? this.size : this.size + 1, p = og(r), g = p >= 0 ? Math.min(p, d - 1) : Math.max(d + p, 0);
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
    const d = jt(this, ut).indexOf(l), p = d !== -1 && d < u ? u - 1 : u;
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
    const d = jt(this, ut).indexOf(l), p = d !== -1 && d <= u ? u : u + 1;
    return this.insert(p, l, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return tp(this, ut, []), super.clear();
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
    const l = $c(jt(this, ut), r);
    if (l !== void 0)
      return this.get(l);
  }
  entryAt(r) {
    const l = $c(jt(this, ut), r);
    if (l !== void 0)
      return [l, this.get(l)];
  }
  indexOf(r) {
    return jt(this, ut).indexOf(r);
  }
  keyAt(r) {
    return $c(jt(this, ut), r);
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
    for (const d of this)
      Reflect.apply(r, l, [d, u, this]) && s.push(d), u++;
    return new pn(s);
  }
  map(r, l) {
    const s = [];
    let u = 0;
    for (const d of this)
      s.push([d[0], Reflect.apply(r, l, [d, u, this])]), u++;
    return new pn(s);
  }
  reduce(...r) {
    const [l, s] = r, u = r.length > 1;
    if (!u && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, p = s;
    for (const g of this)
      d === 0 && !u ? p = g : p = Reflect.apply(l, this, [p, g, d, this]), d++;
    return p;
  }
  reduceRight(...r) {
    const [l, s] = r, u = r.length > 1;
    if (!u && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = s;
    for (let p = this.size - 1; p >= 0; p--) {
      const g = this.entryAt(p);
      p === this.size - 1 && !u ? d = g : d = Reflect.apply(l, this, [d, g, p, this]);
    }
    return d;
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
function $c(t, i) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(t, i);
  const r = JC(t, i);
  return r === -1 ? void 0 : t[r];
}
bt($c, "at");
function JC(t, i) {
  const r = t.length, l = og(i), s = l >= 0 ? l : r + l;
  return s < 0 || s >= r ? -1 : s;
}
bt(JC, "toSafeIndex");
function og(t) {
  return t !== t || t === 0 ? 0 : Math.trunc(t);
}
bt(og, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function kA(t) {
  const i = t + "CollectionProvider", [r, l] = /* @__PURE__ */ ng(i), [s, u] = r(i);
  s.displayName = t + "CollectionStableContextProvider";
  const [d, p] = r(i);
  d.displayName = t + "CollectionStatefulContextProvider";
  const g = /* @__PURE__ */ bt(({ state: z, ...$ }) => z ? /* @__PURE__ */ h.jsx(C, { ...$, state: z }) : /* @__PURE__ */ h.jsx(b, { ...$ }), "CollectionProvider");
  g.displayName = i;
  const b = /* @__PURE__ */ bt((z) => {
    const $ = D();
    return /* @__PURE__ */ h.jsx(C, { ...z, state: $ });
  }, "CollectionInit");
  b.displayName = t + "CollectionInit";
  const C = /* @__PURE__ */ bt((z) => {
    const { scope: $, children: G, state: ee } = z, ne = m.useRef(null), [le, ae] = m.useState(
      null
    ), ge = fr(ne, ae), [ye, he] = ee, q = m.useRef(
      new Ec()
    ), oe = m.useCallback(() => {
      const W = q.current;
      return t_(W) || W.sort(Ic), W;
    }, []);
    return m.useEffect(() => {
      if (!le)
        return;
      const W = n_(() => {
        he((K) => {
          const Z = K.toSorted(Ic);
          return Z.some(([ue], _e) => K.keyAt(_e) !== ue) ? Z : K;
        });
      });
      return W.observe(le, {
        childList: !0,
        subtree: !0
      }), () => {
        W.disconnect();
      };
    }, [le, he]), /* @__PURE__ */ h.jsx(
      s,
      {
        scope: $,
        collectionElementRef: ge,
        collectionElementRefObject: ne,
        getCollection: oe,
        setCollection: he,
        registryRef: q,
        children: /* @__PURE__ */ h.jsx(
          d,
          {
            scope: $,
            collectionElement: le,
            collection: ye,
            children: G
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  C.displayName = t + "CollectionProviderImpl";
  const v = t + "CollectionSlot", y = /* @__PURE__ */ Ma(v), _ = m.forwardRef(
    (z, $) => {
      const { scope: G, children: ee } = z, ne = u(v, G), le = fr($, ne.collectionElementRef);
      return /* @__PURE__ */ h.jsx(y, { ref: le, children: ee });
    }
  );
  _.displayName = v;
  const R = t + "CollectionItemSlot", S = "data-radix-collection-item", w = /* @__PURE__ */ Ma(R), T = m.forwardRef(
    (z, $) => {
      const { scope: G, children: ee, ...ne } = z, le = m.useRef(null), ae = u(R, G), { setCollection: ge, registryRef: ye } = ae, he = m.useRef(ne);
      WC(he.current, ne) || (he.current = ne);
      const q = he.current, oe = m.useCallback(
        (Z) => {
          const me = ye.current;
          Z ? me.set(Z, {
            ...he.current,
            element: Z
          }) : le.current && me.delete(le.current);
        },
        [ye]
      ), W = fr($, oe, le);
      st(() => {
        const Z = le.current, me = ye.current;
        Z && me.has(Z) && me.set(Z, { ...q, element: Z });
      }, [q, ye]);
      const K = m.useRef(null);
      return m.useEffect(() => {
        const Z = le.current, me = K.current;
        ((me == null ? void 0 : me.element) ?? null) === Z && (!Z || (me == null ? void 0 : me.itemData) === q) || (K.current = Z ? { element: Z, itemData: q } : null, ge((ue) => {
          const _e = new Ec(ue);
          return me && me.element !== Z && _e.delete(me.element), Z && _e.set(Z, { ...q, element: Z }), _e.sort(Ic);
        }));
      }), m.useEffect(() => () => {
        const Z = K.current;
        K.current = null, Z && ge((me) => {
          if (!me.has(Z.element))
            return me;
          const ue = new Ec(me);
          return ue.delete(Z.element), ue;
        });
      }, [ge]), /* @__PURE__ */ h.jsx(w, { [S]: "", ref: W, children: ee });
    }
  );
  T.displayName = R;
  function D() {
    return m.useState(new Ec());
  }
  bt(D, "useInitCollection");
  function A(z) {
    const { collection: $ } = p(t + "CollectionConsumer", z);
    return $;
  }
  bt(A, "useCollection");
  function O(z) {
    const { getCollection: $ } = u(t + "CollectionConsumer", z);
    return $;
  }
  return bt(O, "useGetCollection"), [
    { Provider: g, Slot: _, ItemSlot: T },
    {
      createCollectionScope: l,
      useCollection: A,
      useGetCollection: O,
      useInitCollection: D
    }
  ];
}
bt(kA, "createCollection");
function WC(t, i) {
  if (t === i) return !0;
  if (typeof t != "object" || typeof i != "object" || t == null || i == null) return !1;
  const r = Object.keys(t), l = Object.keys(i);
  if (r.length !== l.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(i, s) || t[s] !== i[s]) return !1;
  return !0;
}
bt(WC, "shallowEqual");
function e_(t, i) {
  return !!(i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING);
}
bt(e_, "isElementPreceding");
function t_(t) {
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
bt(t_, "isInDocumentOrder");
function Ic(t, i) {
  return !t[1].element || !i[1].element ? 0 : e_(t[1].element, i[1].element) ? -1 : 1;
}
bt(Ic, "sortByDocumentPosition");
function n_(t) {
  return new MutationObserver((r) => {
    for (const l of r)
      if (l.type === "childList") {
        t();
        return;
      }
  });
}
bt(n_, "getChildListObserver");
var HA = Object.defineProperty, rg = (t, i) => HA(t, "name", { value: i, configurable: !0 });
function om(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
rg(om, "setRef");
function i_(...t) {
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
rg(i_, "composeRefs");
function _l(...t) {
  return m.useCallback(i_(...t), t);
}
rg(_l, "useComposedRefs");
var LA = Object.defineProperty, On = (t, i) => LA(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function VA(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ On((u) => {
    const { children: d, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, d = {}) {
    const { optional: p = !1 } = d, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return On(s, "useContext"), [l, s];
}
On(VA, "createContext");
// @__NO_SIDE_EFFECTS__
function o_(t, i = []) {
  let r = [];
  function l(u, d) {
    const p = m.createContext(d);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, d];
    const b = /* @__PURE__ */ On((v) => {
      var T;
      const { scope: y, children: _, ...R } = v, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useMemo(() => R, Object.values(R));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: w, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var T;
      const { optional: R = !1 } = _, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useContext(S);
      if (w) return w;
      if (d !== void 0) return d;
      if (!R)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return On(C, "useContext"), [b, C];
  }
  On(l, "createContext");
  const s = /* @__PURE__ */ On(() => {
    const u = r.map((d) => m.createContext(d));
    return /* @__PURE__ */ On(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, r_(s, ...i)];
}
On(o_, "createContextScope");
function r_(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ On(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ On(function(u) {
      const d = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
On(r_, "composeContextScopes");
var BA = Object.defineProperty, GA = (t, i) => BA(t, "name", { value: i, configurable: !0 }), FA = {
  LTR: "ltr"
}, qA = m.createContext(void 0);
function ru(t) {
  const i = m.useContext(qA);
  return t || i || FA.LTR;
}
GA(ru, "useDirection");
const KA = ["top", "right", "bottom", "left"], Po = Math.min, Hi = Math.max, Fc = Math.round, Tc = Math.floor, Li = (t) => ({
  x: t,
  y: t
}), YA = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function l_(t, i, r) {
  return Hi(t, Po(i, r));
}
function Gi(t, i) {
  return typeof t == "function" ? t(i) : t;
}
function zo(t) {
  return t.split("-")[0];
}
function wl(t) {
  return t.split("-")[1];
}
function lg(t) {
  return t === "x" ? "y" : "x";
}
function ag(t) {
  return t === "y" ? "height" : "width";
}
function li(t) {
  const i = t[0];
  return i === "t" || i === "b" ? "y" : "x";
}
function sg(t) {
  return lg(li(t));
}
function XA(t, i, r) {
  r === void 0 && (r = !1);
  const l = wl(t), s = sg(t), u = ag(s);
  let d = s === "x" ? l === (r ? "end" : "start") ? "right" : "left" : l === "start" ? "bottom" : "top";
  return i.reference[u] > i.floating[u] && (d = qc(d)), [d, qc(d)];
}
function ZA(t) {
  const i = qc(t);
  return [rm(t), i, rm(i)];
}
function rm(t) {
  return t.includes("start") ? t.replace("start", "end") : t.replace("end", "start");
}
const Fb = ["left", "right"], qb = ["right", "left"], QA = ["top", "bottom"], JA = ["bottom", "top"];
function WA(t, i, r) {
  switch (t) {
    case "top":
    case "bottom":
      return r ? i ? qb : Fb : i ? Fb : qb;
    case "left":
    case "right":
      return i ? QA : JA;
    default:
      return [];
  }
}
function e2(t, i, r, l) {
  const s = wl(t);
  let u = WA(zo(t), r === "start", l);
  return s && (u = u.map((d) => d + "-" + s), i && (u = u.concat(u.map(rm)))), u;
}
function qc(t) {
  const i = zo(t);
  return YA[i] + t.slice(i.length);
}
function t2(t) {
  var i, r, l, s;
  return {
    top: (i = t.top) != null ? i : 0,
    right: (r = t.right) != null ? r : 0,
    bottom: (l = t.bottom) != null ? l : 0,
    left: (s = t.left) != null ? s : 0
  };
}
function a_(t) {
  return typeof t != "number" ? t2(t) : {
    top: t,
    right: t,
    bottom: t,
    left: t
  };
}
function Kc(t) {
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
function Kb(t, i, r) {
  let {
    reference: l,
    floating: s
  } = t;
  const u = li(i), d = sg(i), p = ag(d), g = zo(i), b = u === "y", C = l.x + l.width / 2 - s.width / 2, v = l.y + l.height / 2 - s.height / 2, y = l[p] / 2 - s[p] / 2;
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
  const R = wl(i);
  return R && (_[d] += y * (R === "end" ? 1 : -1) * (r && b ? -1 : 1)), _;
}
async function n2(t, i) {
  var r;
  i === void 0 && (i = {});
  const {
    x: l,
    y: s,
    platform: u,
    rects: d,
    elements: p,
    strategy: g
  } = t, {
    boundary: b = "clippingAncestors",
    rootBoundary: C = "viewport",
    elementContext: v = "floating",
    altBoundary: y = !1,
    padding: _ = 0
  } = Gi(i, t), R = a_(_), w = p[y ? v === "floating" ? "reference" : "floating" : v], T = Kc(await u.getClippingRect({
    element: (r = await (u.isElement == null ? void 0 : u.isElement(w))) == null || r ? w : w.contextElement || await (u.getDocumentElement == null ? void 0 : u.getDocumentElement(p.floating)),
    boundary: b,
    rootBoundary: C,
    strategy: g
  })), D = v === "floating" ? {
    x: l,
    y: s,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, A = await (u.getOffsetParent == null ? void 0 : u.getOffsetParent(p.floating)), O = await (u.isElement == null ? void 0 : u.isElement(A)) && await (u.getScale == null ? void 0 : u.getScale(A)) || {
    x: 1,
    y: 1
  }, N = Kc(u.convertOffsetParentRelativeRectToViewportRelativeRect ? await u.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: D,
    offsetParent: A,
    strategy: g
  }) : D);
  return {
    top: (T.top - N.top + R.top) / O.y,
    bottom: (N.bottom - T.bottom + R.bottom) / O.y,
    left: (T.left - N.left + R.left) / O.x,
    right: (N.right - T.right + R.right) / O.x
  };
}
const i2 = 50, o2 = async (t, i, r) => {
  const {
    placement: l = "bottom",
    strategy: s = "absolute",
    middleware: u = [],
    platform: d
  } = r, p = d.detectOverflow ? d : {
    ...d,
    detectOverflow: n2
  }, g = await (d.isRTL == null ? void 0 : d.isRTL(i));
  let b = await d.getElementRects({
    reference: t,
    floating: i,
    strategy: s
  }), {
    x: C,
    y: v
  } = Kb(b, l, g), y = l, _ = 0;
  const R = {};
  for (let S = 0; S < u.length; S++) {
    const w = u[S];
    if (!w)
      continue;
    const {
      name: T,
      fn: D
    } = w, {
      x: A,
      y: O,
      data: N,
      reset: z
    } = await D({
      x: C,
      y: v,
      initialPlacement: l,
      placement: y,
      strategy: s,
      middlewareData: R,
      rects: b,
      platform: p,
      elements: {
        reference: t,
        floating: i
      }
    });
    C = A ?? C, v = O ?? v, R[T] = {
      ...R[T],
      ...N
    }, z && _ < i2 && (_++, typeof z == "object" && (z.placement && (y = z.placement), z.rects && (b = z.rects === !0 ? await d.getElementRects({
      reference: t,
      floating: i,
      strategy: s
    }) : z.rects), {
      x: C,
      y: v
    } = Kb(b, y, g)), S = -1);
  }
  return {
    x: C,
    y: v,
    placement: y,
    strategy: s,
    middlewareData: R
  };
}, r2 = (t) => ({
  name: "arrow",
  options: t,
  async fn(i) {
    const {
      x: r,
      y: l,
      placement: s,
      rects: u,
      platform: d,
      elements: p,
      middlewareData: g
    } = i, {
      element: b,
      padding: C = 0
    } = Gi(t, i) || {};
    if (b == null)
      return {};
    const v = a_(C), y = {
      x: r,
      y: l
    }, _ = sg(s), R = ag(_), S = await d.getDimensions(b), w = _ === "y", T = w ? "top" : "left", D = w ? "bottom" : "right", A = w ? "clientHeight" : "clientWidth", O = u.reference[R] + u.reference[_] - y[_] - u.floating[R], N = y[_] - u.reference[_], z = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(b));
    let $ = z ? z[A] : 0;
    (!$ || !await (d.isElement == null ? void 0 : d.isElement(z))) && ($ = p.floating[A] || u.floating[R]);
    const G = O / 2 - N / 2, ee = $ / 2 - S[R] / 2 - 1, ne = Po(v[T], ee), le = Po(v[D], ee), ae = $ - S[R] - le, ge = $ / 2 - S[R] / 2 + G, ye = l_(ne, ge, ae), he = !g.arrow && wl(s) != null && ge !== ye && u.reference[R] / 2 - (ge < ne ? ne : le) - S[R] / 2 < 0, q = he ? ge < ne ? ge - ne : ge - ae : 0;
    return {
      [_]: y[_] + q,
      data: {
        [_]: ye,
        centerOffset: ge - ye - q,
        ...he && {
          alignmentOffset: q
        }
      },
      reset: he
    };
  }
}), l2 = function(t) {
  return t === void 0 && (t = {}), {
    name: "flip",
    options: t,
    async fn(i) {
      var r, l;
      const {
        placement: s,
        middlewareData: u,
        rects: d,
        initialPlacement: p,
        platform: g,
        elements: b
      } = i, {
        mainAxis: C = !0,
        crossAxis: v = !0,
        fallbackPlacements: y,
        fallbackStrategy: _ = "bestFit",
        fallbackAxisSideDirection: R = "none",
        flipAlignment: S = !0,
        ...w
      } = Gi(t, i);
      if ((r = u.arrow) != null && r.alignmentOffset)
        return {};
      const T = zo(s), D = li(p), A = zo(p) === p, O = await (g.isRTL == null ? void 0 : g.isRTL(b.floating)), N = y || (A || !S ? [qc(p)] : ZA(p)), z = R !== "none";
      !y && z && N.push(...e2(p, S, R, O));
      const $ = [p, ...N], G = await g.detectOverflow(i, w), ee = [];
      let ne = ((l = u.flip) == null ? void 0 : l.overflows) || [];
      if (C && ee.push(G[T]), v) {
        const ye = XA(s, d, O);
        ee.push(G[ye[0]], G[ye[1]]);
      }
      if (ne = [...ne, {
        placement: s,
        overflows: ee
      }], !ee.every((ye) => ye <= 0)) {
        var le, ae;
        const ye = (((le = u.flip) == null ? void 0 : le.index) || 0) + 1, he = $[ye];
        if (he && (!(v === "alignment" ? D !== li(he) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        ne.every((W) => li(W.placement) === D ? W.overflows[0] > 0 : !0)))
          return {
            data: {
              index: ye,
              overflows: ne
            },
            reset: {
              placement: he
            }
          };
        let q = (ae = ne.filter((oe) => oe.overflows[0] <= 0).sort((oe, W) => oe.overflows[1] - W.overflows[1])[0]) == null ? void 0 : ae.placement;
        if (!q)
          switch (_) {
            case "bestFit": {
              var ge;
              const oe = (ge = ne.filter((W) => {
                if (z) {
                  const K = li(W.placement);
                  return K === D || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  K === "y";
                }
                return !0;
              }).map((W) => [W.placement, W.overflows.filter((K) => K > 0).reduce((K, Z) => K + Z, 0)]).sort((W, K) => W[1] - K[1])[0]) == null ? void 0 : ge[0];
              oe && (q = oe);
              break;
            }
            case "initialPlacement":
              q = p;
              break;
          }
        if (s !== q)
          return {
            reset: {
              placement: q
            }
          };
      }
      return {};
    }
  };
};
function Yb(t, i) {
  return {
    top: t.top - i.height,
    right: t.right - i.width,
    bottom: t.bottom - i.height,
    left: t.left - i.width
  };
}
function Xb(t) {
  return KA.some((i) => t[i] >= 0);
}
const a2 = function(t) {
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
          const d = await l.detectOverflow(i, {
            ...u,
            elementContext: "reference"
          }), p = Yb(d, r.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: Xb(p)
            }
          };
        }
        case "escaped": {
          const d = await l.detectOverflow(i, {
            ...u,
            altBoundary: !0
          }), p = Yb(d, r.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: Xb(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, s_ = /* @__PURE__ */ new Set(["left", "top"]);
async function s2(t, i) {
  const {
    placement: r,
    platform: l,
    elements: s
  } = t, u = await (l.isRTL == null ? void 0 : l.isRTL(s.floating)), d = zo(r), p = wl(r), g = li(r) === "y", b = s_.has(d) ? -1 : 1, C = u && g ? -1 : 1, v = Gi(i, t);
  let {
    mainAxis: y,
    crossAxis: _,
    alignmentAxis: R
  } = typeof v == "number" ? {
    mainAxis: v,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: v.mainAxis || 0,
    crossAxis: v.crossAxis || 0,
    alignmentAxis: v.alignmentAxis
  };
  return p && typeof R == "number" && (_ = p === "end" ? R * -1 : R), g ? {
    x: _ * C,
    y: y * b
  } : {
    x: y * b,
    y: _ * C
  };
}
const c2 = function(t) {
  return t === void 0 && (t = 0), {
    name: "offset",
    options: t,
    async fn(i) {
      var r, l;
      const {
        x: s,
        y: u,
        placement: d,
        middlewareData: p
      } = i, g = await s2(i, t);
      return d === ((r = p.offset) == null ? void 0 : r.placement) && (l = p.arrow) != null && l.alignmentOffset ? {} : {
        x: s + g.x,
        y: u + g.y,
        data: {
          ...g,
          placement: d
        }
      };
    }
  };
}, u2 = function(t) {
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
        mainAxis: d = !0,
        crossAxis: p = !1,
        limiter: g = {
          fn: (D) => {
            let {
              x: A,
              y: O
            } = D;
            return {
              x: A,
              y: O
            };
          }
        },
        ...b
      } = Gi(t, i), C = {
        x: r,
        y: l
      }, v = await u.detectOverflow(i, b), y = li(s), _ = lg(y);
      let R = C[_], S = C[y];
      const w = (D, A) => l_(A + v[D === "y" ? "top" : "left"], A, A - v[D === "y" ? "bottom" : "right"]);
      d && (R = w(_, R)), p && (S = w(y, S));
      const T = g.fn({
        ...i,
        [_]: R,
        [y]: S
      });
      return {
        ...T,
        data: {
          x: T.x - r,
          y: T.y - l,
          enabled: {
            [_]: d,
            [y]: p
          }
        }
      };
    }
  };
}, f2 = function(t) {
  return t === void 0 && (t = {}), {
    options: t,
    fn(i) {
      var r, l;
      const {
        x: s,
        y: u,
        placement: d,
        rects: p,
        middlewareData: g
      } = i, {
        offset: b = 0,
        mainAxis: C = !0,
        crossAxis: v = !0
      } = Gi(t, i), y = {
        x: s,
        y: u
      }, _ = li(d), R = lg(_);
      let S = y[R], w = y[_];
      const T = Gi(b, i), D = typeof T == "number" ? {
        mainAxis: T,
        crossAxis: 0
      } : {
        mainAxis: (r = T.mainAxis) != null ? r : 0,
        crossAxis: (l = T.crossAxis) != null ? l : 0
      };
      if (C) {
        const N = R === "y" ? "height" : "width", z = p.reference[R] - p.floating[N] + D.mainAxis, $ = p.reference[R] + p.reference[N] - D.mainAxis;
        S < z ? S = z : S > $ && (S = $);
      }
      if (v) {
        var A, O;
        const N = R === "y" ? "width" : "height", z = s_.has(zo(d)), $ = p.reference[_] - p.floating[N] + (z && ((A = g.offset) == null ? void 0 : A[_]) || 0) + (z ? 0 : D.crossAxis), G = p.reference[_] + p.reference[N] + (z ? 0 : ((O = g.offset) == null ? void 0 : O[_]) || 0) - (z ? D.crossAxis : 0);
        w < $ ? w = $ : w > G && (w = G);
      }
      return {
        [R]: S,
        [_]: w
      };
    }
  };
}, d2 = function(t) {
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
        apply: d = () => {
        },
        ...p
      } = Gi(t, i), g = await s.detectOverflow(i, p), b = zo(r), C = wl(r), v = li(r) === "y", {
        width: y,
        height: _
      } = l.floating;
      let R, S;
      b === "top" || b === "bottom" ? (R = b, S = C === (await (s.isRTL == null ? void 0 : s.isRTL(u.floating)) ? "start" : "end") ? "left" : "right") : (S = b, R = C === "end" ? "top" : "bottom");
      const w = _ - g.top - g.bottom, T = y - g.left - g.right, D = Po(_ - g[R], w), A = Po(y - g[S], T), O = i.middlewareData.shift, N = !O;
      let z = D, $ = A;
      O != null && O.enabled.x && ($ = T), O != null && O.enabled.y && (z = w), N && !C && (v ? $ = y - 2 * Hi(g.left, g.right) : z = _ - 2 * Hi(g.top, g.bottom)), await d({
        ...i,
        availableWidth: $,
        availableHeight: z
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
function lu() {
  return typeof window < "u";
}
function Rl(t) {
  return c_(t) ? (t.nodeName || "").toLowerCase() : "#document";
}
function Jt(t) {
  var i;
  return (t == null || (i = t.ownerDocument) == null ? void 0 : i.defaultView) || window;
}
function Xi(t) {
  var i;
  return (i = (c_(t) ? t.ownerDocument : t.document) || window.document) == null ? void 0 : i.documentElement;
}
function c_(t) {
  return lu() ? t instanceof Node || t instanceof Jt(t).Node : !1;
}
function si(t) {
  return lu() ? t instanceof Element || t instanceof Jt(t).Element : !1;
}
function Io(t) {
  return lu() ? t instanceof HTMLElement || t instanceof Jt(t).HTMLElement : !1;
}
function Zb(t) {
  return !lu() || typeof ShadowRoot > "u" ? !1 : t instanceof ShadowRoot || t instanceof Jt(t).ShadowRoot;
}
function au(t) {
  const {
    overflow: i,
    overflowX: r,
    overflowY: l,
    display: s
  } = ci(t);
  return /auto|scroll|overlay|hidden|clip/.test(i + l + r) && s !== "inline" && s !== "contents";
}
function p2(t) {
  return /^(table|td|th)$/.test(Rl(t));
}
function su(t) {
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
const m2 = /transform|translate|scale|rotate|perspective|filter/, g2 = /paint|layout|strict|content/, cr = (t) => !!t && t !== "none";
let bp;
function cg(t) {
  const i = si(t) ? ci(t) : t;
  return cr(i.transform) || cr(i.translate) || cr(i.scale) || cr(i.rotate) || cr(i.perspective) || !ug() && (cr(i.backdropFilter) || cr(i.filter)) || m2.test(i.willChange || "") || g2.test(i.contain || "");
}
function h2(t) {
  let i = mr(t);
  for (; Io(i) && !Oa(i); ) {
    if (cg(i))
      return i;
    if (su(i))
      return null;
    i = mr(i);
  }
  return null;
}
function ug() {
  return bp == null && (bp = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), bp;
}
function Oa(t) {
  return /^(html|body|#document)$/.test(Rl(t));
}
function ci(t) {
  return Jt(t).getComputedStyle(t);
}
function cu(t) {
  return si(t) ? {
    scrollLeft: t.scrollLeft,
    scrollTop: t.scrollTop
  } : {
    scrollLeft: t.scrollX,
    scrollTop: t.scrollY
  };
}
function mr(t) {
  if (Rl(t) === "html")
    return t;
  const i = (
    // Step into the shadow DOM of the parent of a slotted node.
    t.assignedSlot || // DOM Element detected.
    t.parentNode || // ShadowRoot detected.
    Zb(t) && t.host || // Fallback.
    Xi(t)
  );
  return Zb(i) ? i.host : i;
}
function u_(t) {
  const i = mr(t);
  return Oa(i) ? (t.ownerDocument || t).body : Io(i) && au(i) ? i : u_(i);
}
function Da(t, i, r) {
  var l;
  i === void 0 && (i = []), r === void 0 && (r = !0);
  const s = u_(t), u = s === ((l = t.ownerDocument) == null ? void 0 : l.body), d = Jt(s);
  if (u) {
    const p = lm(d);
    return i.concat(d, d.visualViewport || [], au(s) ? s : [], p && r ? Da(p) : []);
  } else
    return i.concat(s, Da(s, [], r));
}
function lm(t) {
  return t.parent && Object.getPrototypeOf(t.parent) ? t.frameElement : null;
}
function f_(t) {
  const i = ci(t);
  let r = parseFloat(i.width) || 0, l = parseFloat(i.height) || 0;
  const s = Io(t), u = s ? t.offsetWidth : r, d = s ? t.offsetHeight : l, p = Fc(r) !== u || Fc(l) !== d;
  return p && (r = u, l = d), {
    width: r,
    height: l,
    $: p
  };
}
function fg(t) {
  return si(t) ? t : t.contextElement;
}
function hl(t) {
  const i = fg(t);
  if (!Io(i))
    return Li(1);
  const r = i.getBoundingClientRect(), {
    width: l,
    height: s,
    $: u
  } = f_(i);
  let d = (u ? Fc(r.width) : r.width) / l, p = (u ? Fc(r.height) : r.height) / s;
  return (!d || !Number.isFinite(d)) && (d = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: d,
    y: p
  };
}
const v2 = /* @__PURE__ */ Li(0);
function d_(t) {
  const i = Jt(t);
  return !ug() || !i.visualViewport ? v2 : {
    x: i.visualViewport.offsetLeft,
    y: i.visualViewport.offsetTop
  };
}
function y2(t, i, r) {
  return i === void 0 && (i = !1), !!r && i && r === Jt(t);
}
function gr(t, i, r, l) {
  i === void 0 && (i = !1), r === void 0 && (r = !1);
  const s = t.getBoundingClientRect(), u = fg(t);
  let d = Li(1);
  i && (l ? si(l) && (d = hl(l)) : d = hl(t));
  const p = y2(u, r, l) ? d_(u) : Li(0);
  let g = (s.left + p.x) / d.x, b = (s.top + p.y) / d.y, C = s.width / d.x, v = s.height / d.y;
  if (u && l) {
    const y = Jt(u), _ = si(l) ? Jt(l) : l;
    let R = y, S = lm(R);
    for (; S && _ !== R; ) {
      const w = hl(S), T = S.getBoundingClientRect(), D = ci(S), A = T.left + (S.clientLeft + parseFloat(D.paddingLeft)) * w.x, O = T.top + (S.clientTop + parseFloat(D.paddingTop)) * w.y;
      g *= w.x, b *= w.y, C *= w.x, v *= w.y, g += A, b += O, R = Jt(S), S = lm(R);
    }
  }
  return Kc({
    width: C,
    height: v,
    x: g,
    y: b
  });
}
function uu(t, i) {
  const r = cu(t).scrollLeft;
  return i ? i.left + r : gr(Xi(t)).left + r;
}
function p_(t, i) {
  const r = t.getBoundingClientRect(), l = r.left + i.scrollLeft - uu(t, r), s = r.top + i.scrollTop;
  return {
    x: l,
    y: s
  };
}
function x2(t) {
  let {
    elements: i,
    rect: r,
    offsetParent: l,
    strategy: s
  } = t;
  const u = s === "fixed", d = Xi(l), p = i ? su(i.floating) : !1;
  if (l === d || p && u)
    return r;
  let g = {
    scrollLeft: 0,
    scrollTop: 0
  }, b = Li(1);
  const C = Li(0), v = Io(l);
  if ((v || !u) && ((Rl(l) !== "body" || au(d)) && (g = cu(l)), v)) {
    const _ = gr(l);
    b = hl(l), C.x = _.x + l.clientLeft, C.y = _.y + l.clientTop;
  }
  const y = d && !v && !u ? p_(d, g) : Li(0);
  return {
    width: r.width * b.x,
    height: r.height * b.y,
    x: r.x * b.x - g.scrollLeft * b.x + C.x + y.x,
    y: r.y * b.y - g.scrollTop * b.y + C.y + y.y
  };
}
function b2(t) {
  return t.getClientRects ? Array.from(t.getClientRects()) : [];
}
function S2(t) {
  const i = cu(t), r = t.ownerDocument.body, l = Hi(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), s = Hi(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let u = -i.scrollLeft + uu(t);
  const d = -i.scrollTop;
  return ci(r).direction === "rtl" && (u += Hi(t.clientWidth, r.clientWidth) - l), {
    width: l,
    height: s,
    x: u,
    y: d
  };
}
const C2 = 25;
function _2(t, i, r) {
  r === void 0 && (r = "viewport");
  const l = r === "layoutViewport", s = Jt(t), u = Xi(t), d = s.visualViewport;
  let p = u.clientWidth, g = u.clientHeight, b = 0, C = 0;
  if (d) {
    const y = !ug() || i === "fixed";
    l ? y || (b = -d.offsetLeft, C = -d.offsetTop) : (p = d.width, g = d.height, y && (b = d.offsetLeft, C = d.offsetTop));
  }
  if (uu(u) <= 0) {
    const y = u.ownerDocument, _ = y.body, R = getComputedStyle(_), S = y.compatMode === "CSS1Compat" && parseFloat(R.marginLeft) + parseFloat(R.marginRight) || 0, w = Math.abs(u.clientWidth - _.clientWidth - S), T = getComputedStyle(u).scrollbarGutter === "stable both-edges" ? w / 2 : w;
    T <= C2 && (p -= T);
  }
  return {
    width: p,
    height: g,
    x: b,
    y: C
  };
}
function w2(t, i) {
  const r = gr(t, !0, i === "fixed"), l = r.top + t.clientTop, s = r.left + t.clientLeft, u = hl(t), d = t.clientWidth * u.x, p = t.clientHeight * u.y, g = s * u.x, b = l * u.y;
  return {
    width: d,
    height: p,
    x: g,
    y: b
  };
}
function Qb(t, i, r) {
  let l;
  if (i === "viewport" || i === "layoutViewport")
    l = _2(t, r, i);
  else if (i === "document")
    l = S2(Xi(t));
  else if (si(i))
    l = w2(i, r);
  else {
    const s = d_(t);
    l = {
      x: i.x - s.x,
      y: i.y - s.y,
      width: i.width,
      height: i.height
    };
  }
  return Kc(l);
}
function R2(t, i) {
  const r = i.get(t);
  if (r)
    return r;
  let l = Da(t, [], !1).filter((p) => si(p) && Rl(p) !== "body"), s = null;
  const u = ci(t).position === "fixed";
  let d = u ? mr(t) : t;
  for (; si(d) && !Oa(d); ) {
    const p = ci(d), g = cg(d), b = s ? s.position : u ? "fixed" : "";
    !g && (b === "fixed" || b === "absolute" && p.position === "static") ? l = l.filter((v) => v !== d) : s = p, d = mr(d);
  }
  return i.set(t, l), l;
}
function E2(t) {
  let {
    element: i,
    boundary: r,
    rootBoundary: l,
    strategy: s
  } = t;
  const d = [...r === "clippingAncestors" ? su(i) ? [] : R2(i, this._c) : [].concat(r), l], p = Qb(i, d[0], s);
  let g = p.top, b = p.right, C = p.bottom, v = p.left;
  for (let y = 1; y < d.length; y++) {
    const _ = Qb(i, d[y], s);
    g = Hi(_.top, g), b = Po(_.right, b), C = Po(_.bottom, C), v = Hi(_.left, v);
  }
  return {
    width: b - v,
    height: C - g,
    x: v,
    y: g
  };
}
function T2(t) {
  const {
    width: i,
    height: r
  } = f_(t);
  return {
    width: i,
    height: r
  };
}
function M2(t, i, r) {
  const l = Io(i), s = Xi(i), u = r === "fixed", d = gr(t, !0, u, i);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const g = Li(0);
  if ((l || !u) && ((Rl(i) !== "body" || au(s)) && (p = cu(i)), l)) {
    const y = gr(i, !0, u, i);
    g.x = y.x + i.clientLeft, g.y = y.y + i.clientTop;
  }
  !l && s && (g.x = uu(s));
  const b = s && !l && !u ? p_(s, p) : Li(0), C = d.left + p.scrollLeft - g.x - b.x, v = d.top + p.scrollTop - g.y - b.y;
  return {
    x: C,
    y: v,
    width: d.width,
    height: d.height
  };
}
function Sp(t) {
  return ci(t).position === "static";
}
function Jb(t, i) {
  if (!Io(t) || ci(t).position === "fixed")
    return null;
  if (i)
    return i(t);
  let r = t.offsetParent;
  return Xi(t) === r && (r = r.ownerDocument.body), r;
}
function m_(t, i) {
  const r = Jt(t);
  if (su(t))
    return r;
  if (!Io(t)) {
    let s = mr(t);
    for (; s && !Oa(s); ) {
      if (si(s) && !Sp(s))
        return s;
      s = mr(s);
    }
    return r;
  }
  let l = Jb(t, i);
  for (; l && p2(l) && Sp(l); )
    l = Jb(l, i);
  return l && Oa(l) && Sp(l) && !cg(l) ? r : l || h2(t) || r;
}
const O2 = async function(t) {
  const i = this.getOffsetParent || m_, r = this.getDimensions, l = await r(t.floating);
  return {
    reference: M2(t.reference, await i(t.floating), t.strategy),
    floating: {
      x: 0,
      y: 0,
      width: l.width,
      height: l.height
    }
  };
};
function D2(t) {
  return ci(t).direction === "rtl";
}
const A2 = {
  convertOffsetParentRelativeRectToViewportRelativeRect: x2,
  getDocumentElement: Xi,
  getClippingRect: E2,
  getOffsetParent: m_,
  getElementRects: O2,
  getClientRects: b2,
  getDimensions: T2,
  getScale: hl,
  isElement: si,
  isRTL: D2
};
function g_(t, i) {
  return t.x === i.x && t.y === i.y && t.width === i.width && t.height === i.height;
}
function N2(t, i, r) {
  let l = null, s;
  const u = Xi(t);
  function d() {
    var C;
    clearTimeout(s), (C = l) == null || C.disconnect(), l = null;
  }
  function p(C, v) {
    C === void 0 && (C = !1), v === void 0 && (v = 1), d();
    const y = t.getBoundingClientRect(), {
      left: _,
      top: R,
      width: S,
      height: w
    } = y;
    if (C || i(), !S || !w)
      return;
    const T = Tc(R), D = Tc(u.clientWidth - (_ + S)), A = Tc(u.clientHeight - (R + w)), O = Tc(_), z = {
      rootMargin: -T + "px " + -D + "px " + -A + "px " + -O + "px",
      threshold: Hi(0, Po(1, v)) || 1
    };
    let $ = !0;
    function G(ee) {
      const ne = ee[0].intersectionRatio;
      if (!g_(y, t.getBoundingClientRect()))
        return p();
      if (ne !== v) {
        if (!$)
          return p();
        ne ? p(!1, ne) : s = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      $ = !1;
    }
    try {
      l = new IntersectionObserver(G, {
        ...z,
        // Handle <iframe>s
        root: u.ownerDocument
      });
    } catch {
      l = new IntersectionObserver(G, z);
    }
    l.observe(t);
  }
  const g = Jt(t), b = () => p(r);
  return g.addEventListener("resize", b), p(!0), () => {
    g.removeEventListener("resize", b), d();
  };
}
function j2(t, i, r, l) {
  l === void 0 && (l = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: u = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: g = !1
  } = l, b = fg(t), C = s || u ? [...b ? Da(b) : [], ...i ? Da(i) : []] : [];
  C.forEach((T) => {
    s && T.addEventListener("scroll", r), u && T.addEventListener("resize", r);
  });
  const v = b && p ? N2(b, r, u) : null;
  let y = -1, _ = null;
  d && (_ = new ResizeObserver((T) => {
    let [D] = T;
    D && D.target === b && _ && i && (_.unobserve(i), cancelAnimationFrame(y), y = requestAnimationFrame(() => {
      var A;
      (A = _) == null || A.observe(i);
    })), r();
  }), b && !g && _.observe(b), i && _.observe(i));
  let R, S = g ? gr(t) : null;
  g && w();
  function w() {
    const T = gr(t);
    S && !g_(S, T) && r(), S = T, R = requestAnimationFrame(w);
  }
  return r(), () => {
    var T;
    C.forEach((D) => {
      s && D.removeEventListener("scroll", r), u && D.removeEventListener("resize", r);
    }), v == null || v(), (T = _) == null || T.disconnect(), _ = null, g && cancelAnimationFrame(R);
  };
}
const P2 = c2, z2 = u2, $2 = l2, I2 = d2, U2 = a2, Wb = r2, k2 = f2, H2 = (t, i, r) => {
  const l = /* @__PURE__ */ new Map(), s = r ?? {}, u = {
    ...A2,
    ...s.platform,
    _c: l
  };
  return o2(t, i, {
    ...s,
    platform: u
  });
};
var L2 = typeof document < "u", V2 = function() {
}, Uc = L2 ? m.useLayoutEffect : V2;
function Yc(t, i) {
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
        if (!Yc(t[l], i[l]))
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
      if (!(u === "_owner" && t.$$typeof) && !Yc(t[u], i[u]))
        return !1;
    }
    return !0;
  }
  return t !== t && i !== i;
}
function h_(t) {
  return typeof window > "u" ? 1 : (t.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function e0(t, i) {
  const r = h_(t);
  return Math.round(i * r) / r;
}
function Cp(t) {
  const i = m.useRef(t);
  return Uc(() => {
    i.current = t;
  }), i;
}
function B2(t) {
  t === void 0 && (t = {});
  const {
    placement: i = "bottom",
    strategy: r = "absolute",
    middleware: l = [],
    platform: s,
    elements: {
      reference: u,
      floating: d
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
  Yc(y, l) || _(l);
  const [R, S] = m.useState(null), [w, T] = m.useState(null), D = m.useCallback((W) => {
    W !== z.current && (z.current = W, S(W));
  }, []), A = m.useCallback((W) => {
    W !== $.current && ($.current = W, T(W));
  }, []), O = u || R, N = d || w, z = m.useRef(null), $ = m.useRef(null), G = m.useRef(C), ee = g != null, ne = Cp(g), le = Cp(s), ae = Cp(b), ge = m.useCallback(() => {
    if (!z.current || !$.current)
      return;
    const W = {
      placement: i,
      strategy: r,
      middleware: y
    };
    le.current && (W.platform = le.current), H2(z.current, $.current, W).then((K) => {
      const Z = {
        ...K,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ae.current !== !1
      };
      ye.current && !Yc(G.current, Z) && (G.current = Z, Ht.flushSync(() => {
        v(Z);
      }));
    });
  }, [y, i, r, le, ae]);
  Uc(() => {
    b === !1 && G.current.isPositioned && (G.current.isPositioned = !1, v((W) => ({
      ...W,
      isPositioned: !1
    })));
  }, [b]);
  const ye = m.useRef(!1);
  Uc(() => (ye.current = !0, () => {
    ye.current = !1;
  }), []), Uc(() => {
    if (O && (z.current = O), N && ($.current = N), O && N) {
      if (ne.current)
        return ne.current(O, N, ge);
      ge();
    }
  }, [O, N, ge, ne, ee]);
  const he = m.useMemo(() => ({
    reference: z,
    floating: $,
    setReference: D,
    setFloating: A
  }), [D, A]), q = m.useMemo(() => ({
    reference: O,
    floating: N
  }), [O, N]), oe = m.useMemo(() => {
    const W = {
      position: r,
      left: 0,
      top: 0
    };
    if (!q.floating)
      return W;
    const K = e0(q.floating, C.x), Z = e0(q.floating, C.y);
    return p ? {
      ...W,
      transform: "translate(" + K + "px, " + Z + "px)",
      ...h_(q.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: K,
      top: Z
    };
  }, [r, p, q.floating, C.x, C.y]);
  return m.useMemo(() => ({
    ...C,
    update: ge,
    refs: he,
    elements: q,
    floatingStyles: oe
  }), [C, ge, he, q, oe]);
}
const G2 = (t) => {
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
      return l && i(l) ? l.current != null ? Wb({
        element: l.current,
        padding: s
      }).fn(r) : {} : l ? Wb({
        element: l,
        padding: s
      }).fn(r) : {};
    }
  };
}, F2 = (t, i) => {
  const r = P2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
}, q2 = (t, i) => {
  const r = z2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
}, K2 = (t, i) => ({
  fn: k2(t).fn,
  options: [t, i]
}), Y2 = (t, i) => {
  const r = $2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
}, X2 = (t, i) => {
  const r = I2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
}, Z2 = (t, i) => {
  const r = U2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
}, Q2 = (t, i) => {
  const r = G2(t);
  return {
    name: r.name,
    fn: r.fn,
    options: [t, i]
  };
};
var J2 = Object.defineProperty, dg = (t, i) => J2(t, "name", { value: i, configurable: !0 });
function am(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
dg(am, "setRef");
function v_(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = am(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : am(t[s], null);
        }
      };
  };
}
dg(v_, "composeRefs");
function fu(...t) {
  return m.useCallback(v_(...t), t);
}
dg(fu, "useComposedRefs");
var W2 = Object.defineProperty, Dn = (t, i) => W2(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function eN(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ Dn((u) => {
    const { children: d, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, d = {}) {
    const { optional: p = !1 } = d, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return Dn(s, "useContext"), [l, s];
}
Dn(eN, "createContext");
// @__NO_SIDE_EFFECTS__
function y_(t, i = []) {
  let r = [];
  function l(u, d) {
    const p = m.createContext(d);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, d];
    const b = /* @__PURE__ */ Dn((v) => {
      var T;
      const { scope: y, children: _, ...R } = v, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useMemo(() => R, Object.values(R));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: w, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var T;
      const { optional: R = !1 } = _, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useContext(S);
      if (w) return w;
      if (d !== void 0) return d;
      if (!R)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return Dn(C, "useContext"), [b, C];
  }
  Dn(l, "createContext");
  const s = /* @__PURE__ */ Dn(() => {
    const u = r.map((d) => m.createContext(d));
    return /* @__PURE__ */ Dn(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, x_(s, ...i)];
}
Dn(y_, "createContextScope");
function x_(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ Dn(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Dn(function(u) {
      const d = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
Dn(x_, "composeContextScopes");
var tN = Object.defineProperty, vi = (t, i) => tN(t, "name", { value: i, configurable: !0 }), t0 = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function b_(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, d = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (w_(y)) {
        p = !0;
        const R = y;
        let S = "child" in R.props ? R.props.child : R.props.children;
        for (; zn(S) && typeof t0 == "function"; )
          S = t0(S._payload);
        d = iN(R, S), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), d ? d = m.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (d = s)
    );
    const b = d ? __(d) : void 0, C = fu(l, b);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? rN(t) : oN(t)
        );
      return s;
    }
    const v = C_(u, d.props ?? {});
    return d.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(d, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
vi(b_, "createSlot");
var S_ = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function nN(t) {
  const i = /* @__PURE__ */ vi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = S_, i;
}
vi(nN, "createSlottable");
var iN = /* @__PURE__ */ vi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function C_(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = R_(u, s));
  }
  return { ...t, ...r };
}
vi(C_, "mergeProps");
function __(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
vi(__, "getElementRef");
function w_(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === S_;
}
vi(w_, "isSlottable");
function R_(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
vi(R_, "concatAriaDescribedby");
var oN = /* @__PURE__ */ vi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), rN = /* @__PURE__ */ vi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), lN = Object.defineProperty, aN = (t, i) => lN(t, "name", { value: i, configurable: !0 }), sN = [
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
], E_ = sN.reduce((t, i) => {
  const r = /* @__PURE__ */ b_(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: d, ...p } = s, g = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function cN(t, i) {
  t && Ht.flushSync(() => t.dispatchEvent(i));
}
aN(cN, "dispatchDiscreteCustomEvent");
var uN = Object.defineProperty, fN = (t, i) => uN(t, "name", { value: i, configurable: !0 });
function T_(t) {
  const [i, r] = m.useState(void 0);
  return st(() => {
    if (t) {
      r({ width: t.offsetWidth, height: t.offsetHeight });
      let l = 0;
      const s = new ResizeObserver((u) => {
        if (!Array.isArray(u) || !u.length)
          return;
        const d = u[0];
        window.cancelAnimationFrame(l), l = window.requestAnimationFrame(() => {
          let p, g;
          if ("borderBoxSize" in d) {
            const b = d.borderBoxSize, C = Array.isArray(b) ? b[0] : b;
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
fN(T_, "useSize");
var dN = Object.defineProperty, Do = (t, i) => dN(t, "name", { value: i, configurable: !0 }), n0 = {
  Partial: "partial"
}, i0 = {
  Optimized: "optimized",
  Always: "always"
}, M_ = "Popper", [O_, du] = /* @__PURE__ */ y_(M_), [pN, D_] = O_(M_), A_ = /* @__PURE__ */ Do((t) => {
  const { __scopePopper: i, children: r } = t, [l, s] = m.useState(null), [u, d] = m.useState(void 0);
  return /* @__PURE__ */ h.jsx(
    pN,
    {
      scope: i,
      anchor: l,
      onAnchorChange: s,
      placementState: u,
      setPlacementState: d,
      children: r
    }
  );
}, "Popper"), mN = "PopperAnchor", N_ = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Do(function(i, r) {
    const { __scopePopper: l, virtualRef: s, ...u } = i, d = D_(mN, l), p = m.useRef(null), g = d.onAnchorChange, b = m.useCallback(
      (S) => {
        p.current = S, S && g(S);
      },
      [g]
    ), C = fu(r, b), v = m.useRef(null);
    m.useEffect(() => {
      if (!s)
        return;
      const S = v.current;
      v.current = s.current, S !== v.current && g(v.current);
    });
    const y = d.placementState && pu(d.placementState), _ = y == null ? void 0 : y[0], R = y == null ? void 0 : y[1];
    return s ? null : /* @__PURE__ */ h.jsx(
      E_.div,
      {
        "data-radix-popper-side": _,
        "data-radix-popper-align": R,
        ...u,
        ref: C
      }
    );
  }, "PopperAnchor")
), j_ = "PopperContent", [gN, R3] = O_(j_), P_ = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Do(function(i, r) {
    var be, ce, se, de, H, J, te;
    const {
      __scopePopper: l,
      side: s = "bottom",
      sideOffset: u = 0,
      align: d = "center",
      alignOffset: p = 0,
      arrowPadding: g = 0,
      avoidCollisions: b = !0,
      collisionBoundary: C = [],
      collisionPadding: v = 0,
      sticky: y = n0.Partial,
      hideWhenDetached: _ = !1,
      updatePositionStrategy: R = i0.Optimized,
      onPlaced: S,
      ...w
    } = i, T = D_(j_, l), [D, A] = m.useState(null), O = fu(r, A), [N, z] = m.useState(null), $ = T_(N), G = ($ == null ? void 0 : $.width) ?? 0, ee = ($ == null ? void 0 : $.height) ?? 0, ne = s + (d !== "center" ? "-" + d : ""), le = typeof v == "number" ? v : { top: 0, right: 0, bottom: 0, left: 0, ...v }, ae = Array.isArray(C) ? C : [C], ge = ae.length > 0, ye = {
      padding: le,
      boundary: ae.filter(z_),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: ge
    }, { refs: he, floatingStyles: q, placement: oe, isPositioned: W, middlewareData: K } = B2({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: ne,
      whileElementsMounted: /* @__PURE__ */ Do((...pe) => j2(...pe, {
        animationFrame: R === i0.Always
      }), "whileElementsMounted"),
      elements: {
        reference: T.anchor
      },
      middleware: [
        F2({ mainAxis: u + ee, alignmentAxis: p }),
        b && q2({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...y === n0.Partial ? { limiter: K2() } : {},
          ...ye
        }),
        b && Y2({ ...ye }),
        X2({
          ...ye,
          apply: /* @__PURE__ */ Do(({ elements: pe, rects: we, availableWidth: Ee, availableHeight: ft }) => {
            const { width: It, height: Lt } = we.reference, ze = pe.floating.style;
            ze.setProperty("--radix-popper-available-width", `${Ee}px`), ze.setProperty("--radix-popper-available-height", `${ft}px`), ze.setProperty("--radix-popper-anchor-width", `${It}px`), ze.setProperty("--radix-popper-anchor-height", `${Lt}px`);
          }, "apply")
        }),
        N && Q2({ element: N, padding: g }),
        hN({ arrowWidth: G, arrowHeight: ee }),
        _ && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        Z2(
          ge ? { strategy: "referenceHidden", ...ye } : {
            strategy: "referenceHidden",
            padding: ye.padding,
            altBoundary: ye.altBoundary
          }
        )
      ]
    }), Z = T.setPlacementState;
    st(() => (Z(oe), () => {
      Z(void 0);
    }), [oe, Z]);
    const [me, ue] = pu(oe), _e = Pn(S);
    st(() => {
      W && (_e == null || _e());
    }, [W, _e]);
    const j = (be = K.arrow) == null ? void 0 : be.x, F = (ce = K.arrow) == null ? void 0 : ce.y, Y = ((se = K.arrow) == null ? void 0 : se.centerOffset) !== 0, [re, Se] = m.useState();
    return st(() => {
      D && Se(window.getComputedStyle(D).zIndex);
    }, [D]), /* @__PURE__ */ h.jsx(
      "div",
      {
        ref: he.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...q,
          transform: W ? q.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: re,
          "--radix-popper-transform-origin": [
            (de = K.transformOrigin) == null ? void 0 : de.x,
            (H = K.transformOrigin) == null ? void 0 : H.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((J = K.hide) == null ? void 0 : J.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: i.dir,
        children: /* @__PURE__ */ h.jsx(
          gN,
          {
            scope: l,
            placedSide: me,
            placedAlign: ue,
            onArrowChange: z,
            arrowX: j,
            arrowY: F,
            shouldHideArrow: Y,
            children: /* @__PURE__ */ h.jsx(
              E_.div,
              {
                "data-side": me,
                "data-align": ue,
                ...w,
                ref: O,
                style: {
                  ...w.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: W ? (te = w.style) == null ? void 0 : te.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function z_(t) {
  return t !== null;
}
Do(z_, "isNotNull");
var hN = /* @__PURE__ */ Do((t) => ({
  name: "transformOrigin",
  options: t,
  fn(i) {
    var w, T, D;
    const { placement: r, rects: l, middlewareData: s } = i, d = ((w = s.arrow) == null ? void 0 : w.centerOffset) !== 0, p = d ? 0 : t.arrowWidth, g = d ? 0 : t.arrowHeight, [b, C] = pu(r), v = { start: "0%", center: "50%", end: "100%" }[C], y = (((T = s.arrow) == null ? void 0 : T.x) ?? 0) + p / 2, _ = (((D = s.arrow) == null ? void 0 : D.y) ?? 0) + g / 2;
    let R = "", S = "";
    return b === "bottom" ? (R = d ? v : `${y}px`, S = `${-g}px`) : b === "top" ? (R = d ? v : `${y}px`, S = `${l.floating.height + g}px`) : b === "right" ? (R = `${-g}px`, S = d ? v : `${_}px`) : b === "left" && (R = `${l.floating.width + g}px`, S = d ? v : `${_}px`), { data: { x: R, y: S } };
  }
}), "transformOrigin");
function pu(t) {
  const [i, r = "center"] = t.split("-");
  return [i, r];
}
Do(pu, "getSideAndAlignFromPlacement");
var vN = Object.defineProperty, yi = (t, i) => vN(t, "name", { value: i, configurable: !0 }), o0 = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function pg(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, d = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (k_(y)) {
        p = !0;
        const R = y;
        let S = "child" in R.props ? R.props.child : R.props.children;
        for (; zn(S) && typeof o0 == "function"; )
          S = o0(S._payload);
        d = xN(R, S), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), d ? d = m.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (d = s)
    );
    const b = d ? U_(d) : void 0, C = _l(l, b);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? SN(t) : bN(t)
        );
      return s;
    }
    const v = I_(u, d.props ?? {});
    return d.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(d, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
yi(pg, "createSlot");
var $_ = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function yN(t) {
  const i = /* @__PURE__ */ yi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = $_, i;
}
yi(yN, "createSlottable");
var xN = /* @__PURE__ */ yi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function I_(t, i) {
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
yi(I_, "mergeProps");
function U_(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
yi(U_, "getElementRef");
function k_(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === $_;
}
yi(k_, "isSlottable");
function H_(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
yi(H_, "concatAriaDescribedby");
var bN = /* @__PURE__ */ yi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), SN = /* @__PURE__ */ yi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), CN = Object.defineProperty, _N = (t, i) => CN(t, "name", { value: i, configurable: !0 }), wN = [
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
], RN = wN.reduce((t, i) => {
  const r = /* @__PURE__ */ pg(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: d, ...p } = s, g = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function L_(t, i) {
  t && Ht.flushSync(() => t.dispatchEvent(i));
}
_N(L_, "dispatchDiscreteCustomEvent");
var EN = Object.defineProperty, mg = (t, i) => EN(t, "name", { value: i, configurable: !0 });
function sm(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
mg(sm, "setRef");
function V_(...t) {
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
mg(V_, "composeRefs");
function gg(...t) {
  return m.useCallback(V_(...t), t);
}
mg(gg, "useComposedRefs");
var TN = Object.defineProperty, An = (t, i) => TN(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function MN(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ An((u) => {
    const { children: d, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, d = {}) {
    const { optional: p = !1 } = d, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return An(s, "useContext"), [l, s];
}
An(MN, "createContext");
// @__NO_SIDE_EFFECTS__
function B_(t, i = []) {
  let r = [];
  function l(u, d) {
    const p = m.createContext(d);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, d];
    const b = /* @__PURE__ */ An((v) => {
      var T;
      const { scope: y, children: _, ...R } = v, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useMemo(() => R, Object.values(R));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: w, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var T;
      const { optional: R = !1 } = _, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useContext(S);
      if (w) return w;
      if (d !== void 0) return d;
      if (!R)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return An(C, "useContext"), [b, C];
  }
  An(l, "createContext");
  const s = /* @__PURE__ */ An(() => {
    const u = r.map((d) => m.createContext(d));
    return /* @__PURE__ */ An(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, G_(s, ...i)];
}
An(B_, "createContextScope");
function G_(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ An(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ An(function(u) {
      const d = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
An(G_, "composeContextScopes");
var ON = Object.defineProperty, xi = (t, i) => ON(t, "name", { value: i, configurable: !0 }), r0 = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function F_(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, d = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (X_(y)) {
        p = !0;
        const R = y;
        let S = "child" in R.props ? R.props.child : R.props.children;
        for (; zn(S) && typeof r0 == "function"; )
          S = r0(S._payload);
        d = AN(R, S), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), d ? d = m.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (d = s)
    );
    const b = d ? Y_(d) : void 0, C = gg(l, b);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? jN(t) : NN(t)
        );
      return s;
    }
    const v = K_(u, d.props ?? {});
    return d.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(d, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
xi(F_, "createSlot");
var q_ = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function DN(t) {
  const i = /* @__PURE__ */ xi((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = q_, i;
}
xi(DN, "createSlottable");
var AN = /* @__PURE__ */ xi((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function K_(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = Z_(u, s));
  }
  return { ...t, ...r };
}
xi(K_, "mergeProps");
function Y_(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
xi(Y_, "getElementRef");
function X_(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === q_;
}
xi(X_, "isSlottable");
function Z_(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
xi(Z_, "concatAriaDescribedby");
var NN = /* @__PURE__ */ xi((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), jN = /* @__PURE__ */ xi((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), PN = Object.defineProperty, zN = (t, i) => PN(t, "name", { value: i, configurable: !0 }), $N = [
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
], Q_ = $N.reduce((t, i) => {
  const r = /* @__PURE__ */ F_(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: d, ...p } = s, g = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function IN(t, i) {
  t && Ht.flushSync(() => t.dispatchEvent(i));
}
zN(IN, "dispatchDiscreteCustomEvent");
var UN = Object.defineProperty, hg = (t, i) => UN(t, "name", { value: i, configurable: !0 }), _p = !1;
function J_() {
  const [t, i] = m.useState(_p);
  return m.useEffect(() => {
    _p || (_p = !0, i(!0));
  }, []), t;
}
hg(J_, "useIsHydrated");
var W_ = Et[" useSyncExternalStore ".trim().toString()];
function ew() {
  return () => {
  };
}
hg(ew, "subscribe");
function tw() {
  return W_(
    ew,
    () => !0,
    () => !1
  );
}
hg(tw, "useIsHydratedModern");
var kN = typeof W_ == "function" ? tw : J_, HN = Object.defineProperty, vr = (t, i) => HN(t, "name", { value: i, configurable: !0 }), wp = "rovingFocusGroup.onEntryFocus", LN = { bubbles: !1, cancelable: !0 }, mu = "RovingFocusGroup", [cm, nw, VN] = /* @__PURE__ */ ou(mu), [BN, iw] = /* @__PURE__ */ B_(
  mu,
  [VN]
), l0 = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, GN = {
  RTL: "rtl"
}, [FN, qN] = BN(mu), KN = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ vr(function(i, r) {
    return /* @__PURE__ */ h.jsx(cm.Provider, { scope: i.__scopeRovingFocusGroup, children: /* @__PURE__ */ h.jsx(cm.Slot, { scope: i.__scopeRovingFocusGroup, children: /* @__PURE__ */ h.jsx(YN, { ...i, ref: r }) }) });
  }, "RovingFocusGroup")
), YN = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ vr(function(i, r) {
  const {
    __scopeRovingFocusGroup: l,
    orientation: s,
    loop: u = !1,
    dir: d,
    currentTabStopId: p,
    defaultCurrentTabStopId: g,
    onCurrentTabStopIdChange: b,
    onEntryFocus: C,
    preventScrollOnEntryFocus: v = !1,
    ...y
  } = i, _ = m.useRef(null), R = gg(r, _), S = ru(d), [w, T] = yl({
    prop: p,
    defaultProp: g ?? null,
    onChange: b,
    caller: mu
  }), [D, A] = m.useState(!1), O = Pn(C), N = nw(l), z = m.useRef(!1), [$, G] = m.useState(0);
  return m.useEffect(() => {
    const ee = _.current;
    if (ee)
      return ee.addEventListener(wp, O), () => ee.removeEventListener(wp, O);
  }, [O]), /* @__PURE__ */ h.jsx(
    FN,
    {
      scope: l,
      orientation: s,
      dir: S,
      loop: u,
      currentTabStopId: w,
      onItemFocus: m.useCallback(
        (ee) => T(ee),
        [T]
      ),
      onItemShiftTab: m.useCallback(() => A(!0), []),
      onFocusableItemAdd: m.useCallback(
        () => G((ee) => ee + 1),
        []
      ),
      onFocusableItemRemove: m.useCallback(
        () => G((ee) => ee - 1),
        []
      ),
      children: /* @__PURE__ */ h.jsx(
        Q_.div,
        {
          tabIndex: D || $ === 0 ? -1 : 0,
          "data-orientation": s,
          ...y,
          ref: R,
          style: { outline: "none", ...i.style },
          onMouseDown: De(i.onMouseDown, () => {
            z.current = !0;
          }),
          onFocus: De(i.onFocus, (ee) => {
            const ne = !z.current;
            if (ee.target === ee.currentTarget && ne && !D) {
              const le = new CustomEvent(wp, LN);
              if (ee.currentTarget.dispatchEvent(le), !le.defaultPrevented) {
                const ae = N().filter((oe) => oe.focusable), ge = ae.find((oe) => oe.active), ye = ae.find((oe) => oe.id === w), q = [ge, ye, ...ae].filter(
                  Boolean
                ).map((oe) => oe.ref.current);
                vg(q, v);
              }
            }
            z.current = !1;
          }),
          onBlur: De(i.onBlur, () => A(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), XN = "RovingFocusGroupItem", ZN = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ vr(function(i, r) {
    const {
      __scopeRovingFocusGroup: l,
      focusable: s = !0,
      active: u = !1,
      tabStopId: d,
      children: p,
      ...g
    } = i, b = Vi(), C = d || b, v = qN(XN, l), y = v.currentTabStopId === C, _ = nw(l), { onFocusableItemAdd: R, onFocusableItemRemove: S, currentTabStopId: w } = v, T = kN();
    return st(() => {
      if (!(!T || !s))
        return R(), () => S();
    }, [T, s, R, S]), m.useEffect(() => {
      if (!(T || !s))
        return R(), () => S();
    }, [T, s, R, S]), /* @__PURE__ */ h.jsx(
      cm.ItemSlot,
      {
        scope: l,
        id: C,
        focusable: s,
        active: u,
        children: /* @__PURE__ */ h.jsx(
          Q_.span,
          {
            tabIndex: y ? 0 : -1,
            "data-orientation": v.orientation,
            ...g,
            ref: r,
            onMouseDown: De(i.onMouseDown, (D) => {
              s ? v.onItemFocus(C) : D.preventDefault();
            }),
            onFocus: De(i.onFocus, () => v.onItemFocus(C)),
            onKeyDown: De(i.onKeyDown, (D) => {
              if (D.key === "Tab" && D.shiftKey) {
                v.onItemShiftTab();
                return;
              }
              if (D.target !== D.currentTarget) return;
              const A = rw(D, v.orientation, v.dir);
              if (A !== void 0) {
                if (D.metaKey || D.ctrlKey || D.altKey || D.shiftKey) return;
                D.preventDefault();
                let N = _().filter((z) => z.focusable).map((z) => z.ref.current);
                if (A === "last") N.reverse();
                else if (A === "prev" || A === "next") {
                  A === "prev" && N.reverse();
                  const z = N.indexOf(D.currentTarget);
                  N = v.loop ? lw(N, z + 1) : N.slice(z + 1);
                }
                setTimeout(() => vg(N));
              }
            }),
            children: typeof p == "function" ? p({ isCurrentTabStop: y, hasTabStop: w != null }) : p
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), QN = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function ow(t, i) {
  return i !== GN.RTL ? t : t === "ArrowLeft" ? "ArrowRight" : t === "ArrowRight" ? "ArrowLeft" : t;
}
vr(ow, "getDirectionAwareKey");
function rw(t, i, r) {
  const l = ow(t.key, r);
  if (!(i === l0.Vertical && ["ArrowLeft", "ArrowRight"].includes(l)) && !(i === l0.Horizontal && ["ArrowUp", "ArrowDown"].includes(l)))
    return QN[l];
}
vr(rw, "getFocusIntent");
function vg(t, i = !1) {
  const r = document.activeElement;
  for (const l of t)
    if (l === r || (l.focus({ preventScroll: i }), document.activeElement !== r)) return;
}
vr(vg, "focusFirst");
function lw(t, i) {
  return t.map((r, l) => t[(i + l) % t.length]);
}
vr(lw, "wrapArray");
var JN = Object.defineProperty, We = (t, i) => JN(t, "name", { value: i, configurable: !0 }), WN = ["Enter", " "], ej = ["ArrowDown", "PageUp", "Home"], aw = ["ArrowUp", "PageDown", "End"], tj = [...ej, ...aw], gu = "Menu", [um, nj, ij] = /* @__PURE__ */ ou(gu), [yr, sw] = /* @__PURE__ */ o_(gu, [
  ij,
  du,
  iw
]), yg = du(), cw = iw(), [oj, Ua] = yr(gu), [rj, xg] = yr(gu), lj = /* @__PURE__ */ We((t) => {
  const { __scopeMenu: i, open: r = !1, children: l, dir: s, onOpenChange: u, modal: d = !0 } = t, p = yg(i), [g, b] = m.useState(null), C = m.useRef(!1), v = Pn(u), y = ru(s);
  return m.useEffect(() => {
    const _ = /* @__PURE__ */ We(() => {
      C.current = !0, document.addEventListener("pointerdown", R, { capture: !0, once: !0 }), document.addEventListener("pointermove", R, { capture: !0, once: !0 });
    }, "handleKeyDown"), R = /* @__PURE__ */ We(() => C.current = !1, "handlePointer");
    return document.addEventListener("keydown", _, { capture: !0 }), () => {
      document.removeEventListener("keydown", _, { capture: !0 }), document.removeEventListener("pointerdown", R, { capture: !0 }), document.removeEventListener("pointermove", R, { capture: !0 });
    };
  }, []), m.useEffect(() => {
    if (!r)
      return;
    const _ = /* @__PURE__ */ We(() => v(!1), "handleBlur");
    return window.addEventListener("blur", _), () => window.removeEventListener("blur", _);
  }, [r, v]), /* @__PURE__ */ h.jsx(A_, { ...p, children: /* @__PURE__ */ h.jsx(
    oj,
    {
      scope: i,
      open: r,
      onOpenChange: v,
      content: g,
      onContentChange: b,
      children: /* @__PURE__ */ h.jsx(
        rj,
        {
          scope: i,
          onClose: m.useCallback(() => v(!1), [v]),
          isUsingKeyboardRef: C,
          dir: y,
          modal: d,
          children: l
        }
      )
    }
  ) });
}, "Menu"), aj = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ We(function(i, r) {
    const { __scopeMenu: l, ...s } = i, u = yg(l);
    return /* @__PURE__ */ h.jsx(N_, { ...u, ...s, ref: r });
  }, "MenuAnchor")
), uw = "MenuPortal", [sj, cj] = yr(uw, {
  forceMount: void 0
}), uj = /* @__PURE__ */ We((t) => {
  const { __scopeMenu: i, forceMount: r, children: l, container: s } = t, u = Ua(uw, i);
  return /* @__PURE__ */ h.jsx(sj, { scope: i, forceMount: r, children: /* @__PURE__ */ h.jsx(Cl, { present: r || u.open, children: /* @__PURE__ */ h.jsx(Km, { asChild: !0, container: s, children: l }) }) });
}, "MenuPortal"), Ao = "MenuContent", [fj, fw] = yr(Ao), dj = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ We(function(i, r) {
    const l = cj(Ao, i.__scopeMenu), { forceMount: s = l.forceMount, ...u } = i, d = Ua(Ao, i.__scopeMenu), p = xg(Ao, i.__scopeMenu);
    return /* @__PURE__ */ h.jsx(um.Provider, { scope: i.__scopeMenu, children: /* @__PURE__ */ h.jsx(Cl, { present: s || d.open, children: /* @__PURE__ */ h.jsx(um.Slot, { scope: i.__scopeMenu, children: p.modal ? /* @__PURE__ */ h.jsx(pj, { ...u, ref: r }) : /* @__PURE__ */ h.jsx(mj, { ...u, ref: r }) }) }) });
  }, "MenuContent")
), pj = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ We(function(i, r) {
    const l = Ua(Ao, i.__scopeMenu), s = m.useRef(null), u = _l(r, s);
    return m.useEffect(() => {
      const d = s.current;
      if (d) {
        const p = d.ownerDocument;
        return Ia(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ h.jsx(
      dw,
      {
        ...i,
        ref: u,
        trapFocus: l.open,
        disableOutsidePointerEvents: l.open,
        disableOutsideScroll: !0,
        onFocusOutside: De(
          i.onFocusOutside,
          (d) => d.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => l.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), mj = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ We(function(i, r) {
  const l = Ua(Ao, i.__scopeMenu);
  return /* @__PURE__ */ h.jsx(
    dw,
    {
      ...i,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => l.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), gj = /* @__PURE__ */ pg("MenuContent.ScrollLock"), dw = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ We(function(i, r) {
    const {
      __scopeMenu: l,
      loop: s = !1,
      trapFocus: u,
      onOpenAutoFocus: d,
      onCloseAutoFocus: p,
      disableOutsidePointerEvents: g,
      onEntryFocus: b,
      onEscapeKeyDown: C,
      onPointerDownOutside: v,
      onFocusOutside: y,
      onInteractOutside: _,
      onDismiss: R,
      disableOutsideScroll: S,
      ...w
    } = i, T = Ua(Ao, l), D = xg(Ao, l), A = yg(l), O = cw(l), N = nj(l), [z, $] = m.useState(null), G = m.useRef(null), [ee, ne] = m.useState(null);
    oC(ee);
    const { nodes: le, registry: ae } = Gm(), ge = !!(u || S), ye = _l(
      r,
      G,
      T.onContentChange,
      ne
    ), he = m.useRef(0), q = m.useRef(""), oe = m.useRef(0), W = m.useRef(null), K = m.useRef("right"), Z = m.useRef(0), me = m.useMemo(
      () => S ? [G, ...le.map((Y) => ({ current: Y }))] : [],
      [G, le, S]
    ), ue = S ? Pa : m.Fragment, _e = S ? {
      as: gj,
      allowPinchZoom: !0,
      shards: me
    } : void 0, j = /* @__PURE__ */ We((Y) => {
      var te, pe;
      const re = q.current + Y, Se = N().filter((we) => !we.disabled), be = document.activeElement, ce = (te = Se.find((we) => we.ref.current === be)) == null ? void 0 : te.textValue, se = Se.map((we) => we.textValue), de = vw(se, re, ce), H = (pe = Se.find((we) => we.textValue === de)) == null ? void 0 : pe.ref.current;
      function J(we) {
        q.current = we, window.clearTimeout(he.current), we !== "" && (he.current = window.setTimeout(() => J(""), 1e3));
      }
      We(J, "updateSearch"), J(re), H && setTimeout(() => H.focus());
    }, "handleTypeaheadSearch");
    m.useEffect(() => () => window.clearTimeout(he.current), []), $a();
    const F = m.useCallback((Y) => {
      var be, ce;
      let re = K.current;
      return Y.type === "pointerleave" && Y.clientX !== Z.current && (re = Y.clientX > Z.current ? "right" : "left"), re === ((be = W.current) == null ? void 0 : be.side) && xw(Y, (ce = W.current) == null ? void 0 : ce.area);
    }, []);
    return /* @__PURE__ */ h.jsx(
      fj,
      {
        scope: l,
        searchRef: q,
        onItemEnter: m.useCallback(
          (Y) => {
            (!T.open || F(Y)) && Y.preventDefault();
          },
          [T.open, F]
        ),
        onItemLeave: m.useCallback(
          (Y) => {
            var re;
            !T.open || F(Y) || ((re = G.current) == null || re.focus(), $(null));
          },
          [T.open, F]
        ),
        onTriggerLeave: m.useCallback(
          (Y) => {
            F(Y) && Y.preventDefault();
          },
          [F]
        ),
        pointerGraceTimerRef: oe,
        onPointerGraceIntentChange: m.useCallback((Y) => {
          W.current = Y;
        }, []),
        children: /* @__PURE__ */ h.jsx(Bm, { registry: ge ? ae : null, children: /* @__PURE__ */ h.jsx(ue, { ..._e, children: /* @__PURE__ */ h.jsx(
          Vm,
          {
            asChild: !0,
            trapped: u,
            branches: le,
            onMountAutoFocus: De(d, (Y) => {
              var re;
              Y.preventDefault(), (re = G.current) == null || re.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: p,
            children: /* @__PURE__ */ h.jsx(
              Um,
              {
                asChild: !0,
                disableOutsidePointerEvents: g,
                onEscapeKeyDown: C,
                onPointerDownOutside: v,
                onFocusOutside: y,
                onInteractOutside: _,
                onDismiss: R,
                children: /* @__PURE__ */ h.jsx(
                  KN,
                  {
                    asChild: !0,
                    ...O,
                    dir: D.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: z,
                    onCurrentTabStopIdChange: $,
                    onEntryFocus: De(b, (Y) => {
                      D.isUsingKeyboardRef.current || Y.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ h.jsx(
                      P_,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": pw(T.open),
                        "data-radix-menu-content": "",
                        dir: D.dir,
                        ...A,
                        ...w,
                        ref: ye,
                        style: { outline: "none", ...w.style },
                        onKeyDown: De(w.onKeyDown, (Y) => {
                          const Se = Y.target.closest("[data-radix-menu-content]") === Y.currentTarget, be = Y.ctrlKey || Y.altKey || Y.metaKey, ce = Y.key.length === 1;
                          Se && (Y.key === "Tab" && Y.preventDefault(), !be && ce && j(Y.key));
                          const se = G.current;
                          if (Y.target !== se || !tj.includes(Y.key)) return;
                          Y.preventDefault();
                          const H = N().filter((J) => !J.disabled).map((J) => J.ref.current);
                          aw.includes(Y.key) && H.reverse(), gw(H);
                        }),
                        onBlur: De(i.onBlur, (Y) => {
                          Y.currentTarget.contains(Y.target) || (window.clearTimeout(he.current), q.current = "");
                        }),
                        onPointerMove: De(
                          i.onPointerMove,
                          Xc((Y) => {
                            const re = Y.target, Se = Z.current !== Y.clientX;
                            if (Y.currentTarget.contains(re) && Se) {
                              const be = Y.clientX > Z.current ? "right" : "left";
                              K.current = be, Z.current = Y.clientX;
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
), fm = "MenuItem", a0 = "menu.itemSelect", hj = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ We(function(i, r) {
    const { disabled: l = !1, onSelect: s, ...u } = i, d = m.useRef(null), p = xg(fm, i.__scopeMenu), g = fw(fm, i.__scopeMenu), b = _l(r, d), C = m.useRef(!1), v = /* @__PURE__ */ We(() => {
      const y = d.current;
      if (!l && y) {
        const _ = new CustomEvent(a0, { bubbles: !0, cancelable: !0 });
        y.addEventListener(a0, (R) => s == null ? void 0 : s(R), { once: !0 }), L_(y, _), _.defaultPrevented ? C.current = !1 : p.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ h.jsx(
      vj,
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
          l || y.target !== y.currentTarget || g.searchRef.current !== "" && y.key === " " || WN.includes(y.key) && (y.currentTarget.click(), y.preventDefault());
        })
      }
    );
  }, "MenuItem")
), vj = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ We(function(i, r) {
    const { __scopeMenu: l, disabled: s = !1, textValue: u, ...d } = i, p = fw(fm, l), g = cw(l), b = m.useRef(null), C = _l(r, b), [v, y] = m.useState(!1), [_, R] = m.useState("");
    return m.useEffect(() => {
      const S = b.current;
      S && R((S.textContent ?? "").trim());
    }, [d.children]), /* @__PURE__ */ h.jsx(
      um.ItemSlot,
      {
        scope: l,
        disabled: s,
        textValue: u ?? _,
        children: /* @__PURE__ */ h.jsx(ZN, { asChild: !0, ...g, focusable: !s, children: /* @__PURE__ */ h.jsx(
          RN.div,
          {
            role: "menuitem",
            "data-highlighted": v ? "" : void 0,
            "aria-disabled": s || void 0,
            "data-disabled": s ? "" : void 0,
            ...d,
            ref: C,
            onPointerMove: De(
              i.onPointerMove,
              Xc((S) => {
                s ? p.onItemLeave(S) : (p.onItemEnter(S), S.defaultPrevented || S.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: De(
              i.onPointerLeave,
              Xc((S) => p.onItemLeave(S))
            ),
            onFocus: De(i.onFocus, () => y(!0)),
            onBlur: De(i.onBlur, () => y(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), yj = "MenuRadioGroup", [E3, T3] = yr(
  yj,
  { value: void 0, onValueChange: /* @__PURE__ */ We(() => {
  }, "onValueChange") }
), xj = "MenuItemIndicator", [M3, O3] = yr(
  xj,
  { checked: !1 }
), bj = "MenuSub", [D3, A3] = yr(bj);
function pw(t) {
  return t ? "open" : "closed";
}
We(pw, "getOpenState");
function mw(t) {
  return t === "indeterminate";
}
We(mw, "isIndeterminate");
function Sj(t) {
  return mw(t) ? "indeterminate" : t ? "checked" : "unchecked";
}
We(Sj, "getCheckedState");
function gw(t) {
  const i = document.activeElement;
  for (const r of t)
    if (r === i || (r.focus(), document.activeElement !== i)) return;
}
We(gw, "focusFirst");
function hw(t, i) {
  return t.map((r, l) => t[(i + l) % t.length]);
}
We(hw, "wrapArray");
function vw(t, i, r) {
  const s = i.length > 1 && Array.from(i).every((b) => b === i[0]) ? i[0] : i, u = r ? t.indexOf(r) : -1;
  let d = hw(t, Math.max(u, 0));
  s.length === 1 && (d = d.filter((b) => b !== r));
  const g = d.find(
    (b) => b.toLowerCase().startsWith(s.toLowerCase())
  );
  return g !== r ? g : void 0;
}
We(vw, "getNextMatch");
function yw(t, i) {
  const { x: r, y: l } = t;
  let s = !1;
  for (let u = 0, d = i.length - 1; u < i.length; d = u++) {
    const p = i[u], g = i[d], b = p.x, C = p.y, v = g.x, y = g.y;
    C > l != y > l && r < (v - b) * (l - C) / (y - C) + b && (s = !s);
  }
  return s;
}
We(yw, "isPointInPolygon");
function xw(t, i) {
  if (!i) return !1;
  const r = { x: t.clientX, y: t.clientY };
  return yw(r, i);
}
We(xw, "isPointerInGraceArea");
function Xc(t) {
  return (i) => i.pointerType === "mouse" ? t(i) : void 0;
}
We(Xc, "whenMouse");
var Cj = Object.defineProperty, ka = (t, i) => Cj(t, "name", { value: i, configurable: !0 }), bg = "DropdownMenu", [_j, N3] = /* @__PURE__ */ IC(
  bg,
  [sw]
), Ha = sw(), [wj, bw] = _j(bg), Rj = /* @__PURE__ */ ka((t) => {
  const {
    __scopeDropdownMenu: i,
    children: r,
    dir: l,
    open: s,
    defaultOpen: u,
    onOpenChange: d,
    modal: p = !0
  } = t, g = Ha(i), b = m.useRef(null), [C, v] = yl({
    prop: s,
    defaultProp: u ?? !1,
    onChange: d,
    caller: bg
  });
  return /* @__PURE__ */ h.jsx(
    wj,
    {
      scope: i,
      triggerId: Vi(),
      triggerRef: b,
      contentId: Vi(),
      open: C,
      onOpenChange: v,
      onOpenToggle: m.useCallback(() => v((y) => !y), [v]),
      modal: p,
      children: /* @__PURE__ */ h.jsx(lj, { ...g, open: C, onOpenChange: v, dir: l, modal: p, children: r })
    }
  );
}, "DropdownMenu"), Ej = "DropdownMenuTrigger", Tj = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ka(function(i, r) {
    const { __scopeDropdownMenu: l, disabled: s = !1, ...u } = i, d = bw(Ej, l), p = Ha(l), g = tg(r, d.triggerRef);
    return /* @__PURE__ */ h.jsx(aj, { asChild: !0, ...p, children: /* @__PURE__ */ h.jsx(
      MA.button,
      {
        type: "button",
        id: d.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": d.open,
        "aria-controls": d.open ? d.contentId : void 0,
        "data-state": d.open ? "open" : "closed",
        "data-disabled": s ? "" : void 0,
        disabled: s,
        ...u,
        ref: g,
        onPointerDown: De(i.onPointerDown, (b) => {
          !s && b.button === 0 && b.ctrlKey === !1 && (d.onOpenToggle(), d.open || b.preventDefault());
        }),
        onKeyDown: De(i.onKeyDown, (b) => {
          s || (["Enter", " "].includes(b.key) && d.onOpenToggle(), b.key === "ArrowDown" && d.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(b.key) && b.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), Mj = /* @__PURE__ */ ka((t) => {
  const { __scopeDropdownMenu: i, ...r } = t, l = Ha(i);
  return /* @__PURE__ */ h.jsx(uj, { ...l, ...r });
}, "DropdownMenuPortal"), Oj = "DropdownMenuContent", Dj = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ka(function(i, r) {
    const { __scopeDropdownMenu: l, ...s } = i, u = bw(Oj, l), d = Ha(l), p = m.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      dj,
      {
        id: u.contentId,
        "aria-labelledby": u.triggerId,
        ...d,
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
), Aj = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ka(function(i, r) {
    const { __scopeDropdownMenu: l, ...s } = i, u = Ha(l);
    return /* @__PURE__ */ h.jsx(hj, { ...u, ...s, ref: r });
  }, "DropdownMenuItem")
), Nj = Object.defineProperty, Sg = (t, i) => Nj(t, "name", { value: i, configurable: !0 });
function dm(t, i) {
  if (typeof t == "function")
    return t(i);
  t != null && (t.current = i);
}
Sg(dm, "setRef");
function Sw(...t) {
  return (i) => {
    let r = !1;
    const l = t.map((s) => {
      const u = dm(s, i);
      return !r && typeof u == "function" && (r = !0), u;
    });
    if (r)
      return () => {
        for (let s = 0; s < l.length; s++) {
          const u = l[s];
          typeof u == "function" ? u() : dm(t[s], null);
        }
      };
  };
}
Sg(Sw, "composeRefs");
function bi(...t) {
  return m.useCallback(Sw(...t), t);
}
Sg(bi, "useComposedRefs");
var jj = Object.defineProperty, Nn = (t, i) => jj(t, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Pj(t, i) {
  const r = m.createContext(i);
  r.displayName = t + "Context";
  const l = /* @__PURE__ */ Nn((u) => {
    const { children: d, ...p } = u, g = m.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: g, children: d });
  }, "Provider");
  l.displayName = t + "Provider";
  function s(u, d = {}) {
    const { optional: p = !1 } = d, g = m.useContext(r);
    if (g) return g;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${u}\` must be used within \`${t}\``);
  }
  return Nn(s, "useContext"), [l, s];
}
Nn(Pj, "createContext");
// @__NO_SIDE_EFFECTS__
function Cw(t, i = []) {
  let r = [];
  function l(u, d) {
    const p = m.createContext(d);
    p.displayName = u + "Context";
    const g = r.length;
    r = [...r, d];
    const b = /* @__PURE__ */ Nn((v) => {
      var T;
      const { scope: y, children: _, ...R } = v, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useMemo(() => R, Object.values(R));
      return /* @__PURE__ */ h.jsx(S.Provider, { value: w, children: _ });
    }, "Provider");
    b.displayName = u + "Provider";
    function C(v, y, _ = {}) {
      var T;
      const { optional: R = !1 } = _, S = ((T = y == null ? void 0 : y[t]) == null ? void 0 : T[g]) || p, w = m.useContext(S);
      if (w) return w;
      if (d !== void 0) return d;
      if (!R)
        throw new Error(`\`${v}\` must be used within \`${u}\``);
    }
    return Nn(C, "useContext"), [b, C];
  }
  Nn(l, "createContext");
  const s = /* @__PURE__ */ Nn(() => {
    const u = r.map((d) => m.createContext(d));
    return /* @__PURE__ */ Nn(function(p) {
      const g = (p == null ? void 0 : p[t]) || u;
      return m.useMemo(
        () => ({ [`__scope${t}`]: { ...p, [t]: g } }),
        [p, g]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = t, [l, _w(s, ...i)];
}
Nn(Cw, "createContextScope");
function _w(...t) {
  const i = t[0];
  if (t.length === 1) return i;
  const r = /* @__PURE__ */ Nn(() => {
    const l = t.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Nn(function(u) {
      const d = l.reduce((p, { useScope: g, scopeName: b }) => {
        const v = g(u)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return m.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
Nn(_w, "composeContextScopes");
var zj = Object.defineProperty, Si = (t, i) => zj(t, "name", { value: i, configurable: !0 }), s0 = Et[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Cg(t) {
  const i = m.forwardRef((r, l) => {
    let { children: s, ...u } = r, d = null, p = !1;
    const g = [];
    s = Fn(s), m.Children.forEach(s, (y) => {
      var _;
      if (Tw(y)) {
        p = !0;
        const R = y;
        let S = "child" in R.props ? R.props.child : R.props.children;
        for (; zn(S) && typeof s0 == "function"; )
          S = s0(S._payload);
        d = Ij(R, S), g.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        g.push(y);
    }), d ? d = m.cloneElement(d, void 0, g) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && m.Children.count(s) === 1 && m.isValidElement(s) && (d = s)
    );
    const b = d ? Ew(d) : void 0, C = bi(l, b);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? kj(t) : Uj(t)
        );
      return s;
    }
    const v = Rw(u, d.props ?? {});
    return d.type !== m.Fragment && (v.ref = l ? C : b), m.cloneElement(d, v);
  });
  return i.displayName = `${t}.Slot`, i;
}
Si(Cg, "createSlot");
var ww = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function $j(t) {
  const i = /* @__PURE__ */ Si((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${t}.Slottable`, i.__radixId = ww, i;
}
Si($j, "createSlottable");
var Ij = /* @__PURE__ */ Si((t, i) => "child" in t.props ? m.isValidElement(i) ? m.cloneElement(i, void 0, t.props.children(i.props.children)) : null : m.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Rw(t, i) {
  const r = { ...i };
  for (const l in i) {
    const s = t[l], u = i[l];
    /^on[A-Z]/.test(l) ? s && u ? r[l] = (...p) => {
      const g = u(...p);
      return s(...p), g;
    } : s && (r[l] = s) : l === "style" ? r[l] = { ...s, ...u } : l === "className" ? r[l] = [s, u].filter(Boolean).join(" ") : l === "aria-describedby" && (r[l] = Mw(u, s));
  }
  return { ...t, ...r };
}
Si(Rw, "mergeProps");
function Ew(t) {
  var l, s;
  let i = (l = Object.getOwnPropertyDescriptor(t.props, "ref")) == null ? void 0 : l.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? t.ref : (i = (s = Object.getOwnPropertyDescriptor(t, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? t.props.ref : t.props.ref || t.ref);
}
Si(Ew, "getElementRef");
function Tw(t) {
  return m.isValidElement(t) && typeof t.type == "function" && "__radixId" in t.type && t.type.__radixId === ww;
}
Si(Tw, "isSlottable");
function Mw(...t) {
  const i = /* @__PURE__ */ new Set();
  for (const r of t)
    if (typeof r == "string")
      for (const l of String(r).trim().split(/\s+/))
        l && i.add(l);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Si(Mw, "concatAriaDescribedby");
var Uj = /* @__PURE__ */ Si((t) => `${t} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), kj = /* @__PURE__ */ Si((t) => `${t} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), Hj = Object.defineProperty, Lj = (t, i) => Hj(t, "name", { value: i, configurable: !0 }), Vj = [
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
], Zi = Vj.reduce((t, i) => {
  const r = /* @__PURE__ */ Cg(`Primitive.${i}`), l = m.forwardRef((s, u) => {
    const { asChild: d, ...p } = s, g = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(g, { ...p, ref: u });
  });
  return l.displayName = `Primitive.${i}`, { ...t, [i]: l };
}, {});
function Bj(t, i) {
  t && Ht.flushSync(() => t.dispatchEvent(i));
}
Lj(Bj, "dispatchDiscreteCustomEvent");
var Gj = Object.freeze({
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
}), Fj = Object.defineProperty, Ow = (t, i) => Fj(t, "name", { value: i, configurable: !0 });
function qj(t, i) {
  return t.width === i.width && t.height === i.height && t.top === i.top && t.right === i.right && t.bottom === i.bottom && t.left === i.left;
}
Ow(qj, "rectEquals");
function pm(t, [i, r]) {
  return Math.min(r, Math.max(i, t));
}
Ow(pm, "clamp");
var Kj = Object.defineProperty, Ye = (t, i) => Kj(t, "name", { value: i, configurable: !0 }), c0 = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, Yj = {
  RTL: "rtl"
}, Xj = [" ", "Enter", "ArrowUp", "ArrowDown"], Zj = [" ", "Enter"], xl = "Select", [hu, _g, Qj] = /* @__PURE__ */ ou(xl), [xr, j3] = /* @__PURE__ */ Cw(xl, [
  Qj,
  du
]), wg = du(), [Jj, Uo] = xr(xl), [Wj, eP] = xr(xl);
function Dw(t) {
  const {
    __scopeSelect: i,
    children: r,
    open: l,
    defaultOpen: s,
    onOpenChange: u,
    value: d,
    defaultValue: p,
    onValueChange: g,
    dir: b,
    name: C,
    autoComplete: v,
    disabled: y,
    required: _,
    form: R,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: S
  } = t, w = wg(i), [T, D] = m.useState(null), [A, O] = m.useState(null), [N, z] = m.useState(!1), $ = ru(b), [G, ee] = yl({
    prop: l,
    defaultProp: s ?? !1,
    onChange: u,
    caller: xl
  }), [ne, le] = yl({
    prop: d,
    defaultProp: p,
    onChange: g,
    caller: xl
  }), ae = m.useRef(null), ge = m.useRef(!1), [ye, he] = m.useState(null), q = /* @__PURE__ */ Ye((Y) => {
    he({
      value: Y,
      hasConsumerStoppedPropagation: ge.current
    }), le(Y);
  }, "handleUserSelect"), oe = m.useRef(ne);
  m.useEffect(() => {
    const Y = R ? T == null ? void 0 : T.ownerDocument.getElementById(R) : T == null ? void 0 : T.form;
    if (Y instanceof HTMLFormElement) {
      const re = /* @__PURE__ */ Ye(() => le(oe.current), "reset");
      return Y.addEventListener("reset", re), () => Y.removeEventListener("reset", re);
    }
  }, [R, T, le]);
  const W = T ? !!R || !!T.closest("form") : !0, [K, Z] = m.useState(/* @__PURE__ */ new Set()), me = Vi(), ue = Array.from(K).map((Y) => Y.props.value).join(";"), _e = m.useCallback((Y) => {
    Z((re) => new Set(re).add(Y));
  }, []), j = m.useCallback((Y) => {
    Z((re) => {
      const Se = new Set(re);
      return Se.delete(Y), Se;
    });
  }, []), F = {
    required: _,
    trigger: T,
    onTriggerChange: D,
    valueNode: A,
    onValueNodeChange: O,
    valueNodeHasChildren: N,
    onValueNodeHasChildrenChange: z,
    contentId: me,
    value: ne,
    onValueChange: le,
    hasConsumerStoppedPropagationRef: ge,
    userSelection: ye,
    onUserSelect: q,
    open: G,
    onOpenChange: ee,
    dir: $,
    triggerPointerDownPosRef: ae,
    disabled: y,
    name: C,
    autoComplete: v,
    form: R,
    nativeOptions: K,
    nativeSelectKey: ue,
    isFormControl: W
  };
  return /* @__PURE__ */ h.jsx(A_, { ...w, children: /* @__PURE__ */ h.jsx(Jj, { scope: i, ...F, children: /* @__PURE__ */ h.jsx(hu.Provider, { scope: i, children: /* @__PURE__ */ h.jsx(
    Wj,
    {
      scope: i,
      onNativeOptionAdd: _e,
      onNativeOptionRemove: j,
      children: jw(S) ? S(F) : r
    }
  ) }) }) });
}
Ye(Dw, "SelectProvider");
var tP = /* @__PURE__ */ Ye((t) => {
  const { __scopeSelect: i, children: r, ...l } = t;
  return /* @__PURE__ */ h.jsx(
    Dw,
    {
      __scopeSelect: i,
      ...l,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ h.jsx(
          EP,
          {
            __scopeSelect: i
          }
        ) : null
      ] })
    }
  );
}, "Select"), nP = "SelectTrigger", iP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, disabled: s = !1, ...u } = i, d = wg(l), p = Uo(nP, l), g = p.disabled || s, b = bi(r, p.onTriggerChange), C = _g(l), v = m.useRef("touch"), [y, _, R] = Rg((w) => {
      const T = C().filter((O) => !O.disabled), D = T.find((O) => O.value === p.value), A = Eg(T, w, D);
      A !== void 0 && p.onUserSelect(A.value);
    }), S = /* @__PURE__ */ Ye((w) => {
      g || (p.onOpenChange(!0), R()), w && (p.triggerPointerDownPosRef.current = {
        x: Math.round(w.pageX),
        y: Math.round(w.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ h.jsx(N_, { asChild: !0, ...d, children: /* @__PURE__ */ h.jsx(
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
        "data-placeholder": La(p.value) ? "" : void 0,
        ...u,
        ref: b,
        onClick: De(u.onClick, (w) => {
          w.currentTarget.focus(), v.current !== "mouse" && S(w);
        }),
        onPointerDown: De(u.onPointerDown, (w) => {
          v.current = w.pointerType;
          const T = w.target;
          T.hasPointerCapture(w.pointerId) && T.releasePointerCapture(w.pointerId), w.button === 0 && w.ctrlKey === !1 && w.pointerType === "mouse" && (S(w), w.preventDefault());
        }),
        onKeyDown: De(u.onKeyDown, (w) => {
          const T = y.current !== "";
          !(w.ctrlKey || w.altKey || w.metaKey) && w.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = w.isPropagationStopped(), _(w.key)), !(T && w.key === " ") && Xj.includes(w.key) && (S(), w.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), oP = "SelectValue", rP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, className: s, style: u, children: d, placeholder: p = "", ...g } = i, b = Uo(oP, l), { onValueNodeHasChildrenChange: C } = b, v = d !== void 0, y = bi(r, b.onValueNodeChange);
    st(() => {
      C(v);
    }, [C, v]);
    const _ = La(b.value);
    return /* @__PURE__ */ h.jsx(
      Zi.span,
      {
        ...g,
        asChild: _ ? !1 : g.asChild,
        ref: y,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ h.jsx(m.Fragment, { children: _ ? p : d }, _ ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), lP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, children: s, ...u } = i;
    return /* @__PURE__ */ h.jsx(Zi.span, { "aria-hidden": !0, ...u, ref: r, children: s || "▼" });
  }, "SelectIcon")
), aP = "SelectPortal", [sP, cP] = xr(aP, {
  forceMount: void 0
}), uP = /* @__PURE__ */ Ye((t) => {
  const { __scopeSelect: i, forceMount: r, ...l } = t;
  return /* @__PURE__ */ h.jsx(sP, { scope: t.__scopeSelect, forceMount: r, children: /* @__PURE__ */ h.jsx(Km, { asChild: !0, ...l }) });
}, "SelectPortal"), hr = "SelectContent", fP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const l = cP(hr, i.__scopeSelect), { forceMount: s = l.forceMount, ...u } = i, d = Uo(hr, i.__scopeSelect), [p, g] = m.useState();
    return st(() => {
      g(new DocumentFragment());
    }, []), /* @__PURE__ */ h.jsx(Cl, { present: s || d.open, children: ({ present: b }) => b ? /* @__PURE__ */ h.jsx(mP, { ...u, ref: r }) : /* @__PURE__ */ h.jsx(dP, { ...u, fragment: p }) });
  }, "SelectContent")
), dP = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ye(function(i, r) {
  const { __scopeSelect: l, children: s, fragment: u } = i;
  return u ? Ht.createPortal(
    /* @__PURE__ */ h.jsx(Aw, { scope: l, children: /* @__PURE__ */ h.jsx(hu.Slot, { scope: l, children: /* @__PURE__ */ h.jsx("div", { ref: r, children: s }) }) }),
    u
  ) : null;
}, "SelectContentFragment")), Vn = 10, [Aw, vu] = xr(hr), pP = /* @__PURE__ */ Cg("SelectContent.RemoveScroll"), mP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l } = i, {
      position: s = c0.ItemAligned,
      onCloseAutoFocus: u,
      onEscapeKeyDown: d,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: g,
      sideOffset: b,
      align: C,
      alignOffset: v,
      arrowPadding: y,
      collisionBoundary: _,
      collisionPadding: R,
      sticky: S,
      hideWhenDetached: w,
      avoidCollisions: T,
      //
      ...D
    } = i, A = Uo(hr, l), [O, N] = m.useState(null), [z, $] = m.useState(null), G = bi(r, N), [ee, ne] = m.useState(null), [le, ae] = m.useState(
      null
    ), ge = _g(l), [ye, he] = m.useState(!1), q = m.useRef(!1), oe = m.useRef(!1), W = m.useRef(!1);
    m.useEffect(() => {
      if (O) {
        const ce = O.ownerDocument;
        return Ia(/* @__PURE__ */ new Set([O]), ce.body);
      }
    }, [O]), $a();
    const K = m.useCallback(
      (ce) => {
        const [se, ...de] = ge().map((te) => te.ref.current), [H] = de.slice(-1), J = document.activeElement;
        for (const te of ce)
          if (te === J || (te == null || te.scrollIntoView({ block: "nearest" }), te === se && z && (z.scrollTop = 0), te === H && z && (z.scrollTop = z.scrollHeight), te == null || te.focus(), document.activeElement !== J)) return;
      },
      [ge, z]
    ), Z = m.useCallback(
      () => K([ee, O]),
      [K, ee, O]
    );
    m.useEffect(() => {
      ye && Z();
    }, [ye, Z]);
    const { onOpenChange: me, triggerPointerDownPosRef: ue } = A;
    m.useEffect(() => {
      if (O) {
        let ce = { x: 0, y: 0 };
        const se = /* @__PURE__ */ Ye((H) => {
          var J, te;
          ce = {
            x: Math.abs(Math.round(H.pageX) - (((J = ue.current) == null ? void 0 : J.x) ?? 0)),
            y: Math.abs(Math.round(H.pageY) - (((te = ue.current) == null ? void 0 : te.y) ?? 0))
          };
        }, "handlePointerMove"), de = /* @__PURE__ */ Ye((H) => {
          ce.x <= 10 && ce.y <= 10 ? H.preventDefault() : H.composedPath().includes(O) || me(!1), document.removeEventListener("pointermove", se), ue.current = null;
        }, "handlePointerUp");
        return ue.current !== null && (document.addEventListener("pointermove", se), document.addEventListener("pointerup", de, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", se), document.removeEventListener("pointerup", de, { capture: !0 });
        };
      }
    }, [O, me, ue]), m.useEffect(() => {
      const ce = /* @__PURE__ */ Ye(() => me(!1), "close");
      return window.addEventListener("blur", ce), window.addEventListener("resize", ce), () => {
        window.removeEventListener("blur", ce), window.removeEventListener("resize", ce);
      };
    }, [me]);
    const [_e, j] = Rg((ce) => {
      const se = ge().filter((J) => !J.disabled), de = se.find((J) => J.ref.current === document.activeElement), H = Eg(se, ce, de);
      H && setTimeout(() => {
        var J;
        return (J = H.ref.current) == null ? void 0 : J.focus();
      });
    }), F = m.useCallback(
      (ce, se, de) => {
        const H = !oe.current;
        H && (oe.current = !0);
        const J = !q.current && !de;
        A.value !== void 0 && A.value === se || J ? (ne(ce), J && (q.current = !0)) : H && ne(ce);
      },
      [A.value]
    ), Y = m.useCallback(() => O == null ? void 0 : O.focus(), [O]), re = m.useCallback(
      (ce, se, de) => {
        if (!ce) return;
        const H = !W.current;
        H && (W.current = !0);
        const J = !q.current && !de;
        (A.value !== void 0 && A.value === se || J || H) && ae(ce);
      },
      [A.value]
    ), Se = s === c0.Popper ? u0 : gP, be = Se === u0 ? {
      side: g,
      sideOffset: b,
      align: C,
      alignOffset: v,
      arrowPadding: y,
      collisionBoundary: _,
      collisionPadding: R,
      sticky: S,
      hideWhenDetached: w,
      avoidCollisions: T
    } : {};
    return /* @__PURE__ */ h.jsx(
      Aw,
      {
        scope: l,
        content: O,
        viewport: z,
        onViewportChange: $,
        itemRefCallback: F,
        selectedItem: ee,
        onItemLeave: Y,
        itemTextRefCallback: re,
        focusSelectedItem: Z,
        selectedItemText: le,
        position: s,
        isPositioned: ye,
        searchRef: _e,
        children: /* @__PURE__ */ h.jsx(Pa, { as: pP, allowPinchZoom: !0, children: /* @__PURE__ */ h.jsx(
          Vm,
          {
            asChild: !0,
            trapped: A.open,
            onMountAutoFocus: (ce) => {
              ce.preventDefault();
            },
            onUnmountAutoFocus: De(u, (ce) => {
              var se;
              (se = A.trigger) == null || se.focus({ preventScroll: !0 }), ce.preventDefault();
            }),
            children: /* @__PURE__ */ h.jsx(
              Um,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: p,
                onFocusOutside: (ce) => ce.preventDefault(),
                onDismiss: () => A.onOpenChange(!1),
                children: /* @__PURE__ */ h.jsx(
                  Se,
                  {
                    role: "listbox",
                    id: A.contentId,
                    "data-state": A.open ? "open" : "closed",
                    dir: A.dir,
                    onContextMenu: (ce) => ce.preventDefault(),
                    ...D,
                    ...be,
                    onPlaced: () => he(!0),
                    ref: G,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...D.style
                    },
                    onKeyDown: De(D.onKeyDown, (ce) => {
                      const se = ce.ctrlKey || ce.altKey || ce.metaKey;
                      if (ce.key === "Tab" && ce.preventDefault(), !se && ce.key.length === 1 && j(ce.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ce.key)) {
                        let H = ge().filter((J) => !J.disabled).map((J) => J.ref.current);
                        if (["ArrowUp", "End"].includes(ce.key) && (H = H.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(ce.key)) {
                          const J = ce.target, te = H.indexOf(J);
                          H = H.slice(te + 1);
                        }
                        setTimeout(() => K(H)), ce.preventDefault();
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
), gP = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ye(function(i, r) {
  const { __scopeSelect: l, onPlaced: s, ...u } = i, d = Uo(hr, l), p = vu(hr, l), [g, b] = m.useState(null), [C, v] = m.useState(null), y = bi(r, v), _ = _g(l), R = m.useRef(!1), S = m.useRef(!0), { viewport: w, selectedItem: T, selectedItemText: D, focusSelectedItem: A } = p, O = m.useCallback(() => {
    if (d.trigger && d.valueNode && g && C && w && T && D) {
      const G = d.trigger.getBoundingClientRect(), ee = C.getBoundingClientRect(), ne = d.valueNode.getBoundingClientRect(), le = D.getBoundingClientRect();
      if (d.dir !== Yj.RTL) {
        const de = le.left - ee.left, H = ne.left - de, J = G.left - H, te = G.width + J, pe = Math.max(te, ee.width), we = window.innerWidth - Vn, Ee = pm(H, [
          Vn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Vn, we - pe)
        ]);
        g.style.minWidth = te + "px", g.style.left = Ee + "px";
      } else {
        const de = ee.right - le.right, H = window.innerWidth - ne.right - de, J = window.innerWidth - G.right - H, te = G.width + J, pe = Math.max(te, ee.width), we = window.innerWidth - Vn, Ee = pm(H, [
          Vn,
          Math.max(Vn, we - pe)
        ]);
        g.style.minWidth = te + "px", g.style.right = Ee + "px";
      }
      const ae = _(), ge = window.innerHeight - Vn * 2, ye = w.scrollHeight, he = window.getComputedStyle(C), q = parseInt(he.borderTopWidth, 10), oe = parseInt(he.paddingTop, 10), W = parseInt(he.borderBottomWidth, 10), K = parseInt(he.paddingBottom, 10), Z = q + oe + ye + K + W, me = Math.min(T.offsetHeight * 5, Z), ue = window.getComputedStyle(w), _e = parseInt(ue.paddingTop, 10), j = parseInt(ue.paddingBottom, 10), F = G.top + G.height / 2 - Vn, Y = ge - F, re = T.offsetHeight / 2, Se = T.offsetTop + re, be = q + oe + Se, ce = Z - be;
      if (be <= F) {
        const de = ae.length > 0 && T === ae[ae.length - 1].ref.current;
        g.style.bottom = "0px";
        const H = C.clientHeight - w.offsetTop - w.offsetHeight, J = Math.max(
          Y,
          re + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (de ? j : 0) + H + W
        ), te = be + J;
        g.style.height = te + "px";
      } else {
        const de = ae.length > 0 && T === ae[0].ref.current;
        g.style.top = "0px";
        const J = Math.max(
          F,
          q + w.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (de ? _e : 0) + re
        ) + ce;
        g.style.height = J + "px", w.scrollTop = be - F + w.offsetTop;
      }
      g.style.margin = `${Vn}px 0`, g.style.minHeight = me + "px", g.style.maxHeight = ge + "px", s == null || s(), requestAnimationFrame(() => R.current = !0);
    }
  }, [
    _,
    d.trigger,
    d.valueNode,
    g,
    C,
    w,
    T,
    D,
    d.dir,
    s
  ]);
  st(() => O(), [O]);
  const [N, z] = m.useState();
  st(() => {
    C && z(window.getComputedStyle(C).zIndex);
  }, [C]);
  const $ = m.useCallback(
    (G) => {
      G && S.current === !0 && (O(), A == null || A(), S.current = !1);
    },
    [O, A]
  );
  return /* @__PURE__ */ h.jsx(
    hP,
    {
      scope: l,
      contentWrapper: g,
      shouldExpandOnScrollRef: R,
      onScrollButtonChange: $,
      children: /* @__PURE__ */ h.jsx(
        "div",
        {
          ref: b,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: N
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
}, "SelectItemAlignedPosition")), u0 = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ Ye(function(i, r) {
  const {
    __scopeSelect: l,
    align: s = "start",
    collisionPadding: u = Vn,
    ...d
  } = i, p = wg(l);
  return /* @__PURE__ */ h.jsx(
    P_,
    {
      ...p,
      ...d,
      ref: r,
      align: s,
      collisionPadding: u,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...d.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [hP, vP] = xr(hr, {}), f0 = "SelectViewport", yP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, nonce: s, ...u } = i, d = vu(f0, l), p = vP(f0, l), g = bi(r, d.onViewportChange), b = m.useRef(0);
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
      /* @__PURE__ */ h.jsx(hu.Slot, { scope: l, children: /* @__PURE__ */ h.jsx(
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
              const R = Math.abs(b.current - v.scrollTop);
              if (R > 0) {
                const S = window.innerHeight - Vn * 2, w = parseFloat(y.style.minHeight), T = parseFloat(y.style.height), D = Math.max(w, T);
                if (D < S) {
                  const A = D + R, O = Math.min(S, A), N = A - O;
                  y.style.height = O + "px", y.style.bottom === "0px" && (v.scrollTop = N > 0 ? N : 0, y.style.justifyContent = "flex-end");
                }
              }
            }
            b.current = v.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), xP = "SelectGroup", [P3, z3] = xr(xP), mm = "SelectItem", [bP, Nw] = xr(mm), SP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const {
      __scopeSelect: l,
      value: s,
      disabled: u = !1,
      textValue: d,
      ...p
    } = i, g = Uo(mm, l), b = vu(mm, l), C = g.value === s, [v, y] = m.useState(d ?? ""), [_, R] = m.useState(!1), S = Pn(
      (O) => {
        var N;
        return (N = b.itemRefCallback) == null ? void 0 : N.call(b, O, s, u);
      }
    ), w = bi(r, S), T = Vi(), D = m.useRef("touch");
    function A(O) {
      g.hasConsumerStoppedPropagationRef.current = O.isPropagationStopped(), g.onUserSelect(s), g.onOpenChange(!1);
    }
    return Ye(A, "handleSelect"), /* @__PURE__ */ h.jsx(
      bP,
      {
        scope: l,
        value: s,
        disabled: u,
        textId: T,
        isSelected: C,
        onItemTextChange: m.useCallback((O) => {
          y((N) => N || ((O == null ? void 0 : O.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ h.jsx(
          hu.ItemSlot,
          {
            scope: l,
            value: s,
            disabled: u,
            textValue: v,
            children: /* @__PURE__ */ h.jsx(
              Zi.div,
              {
                role: "option",
                "aria-labelledby": T,
                "data-highlighted": _ ? "" : void 0,
                "aria-selected": C && _,
                "data-state": C ? "checked" : "unchecked",
                "aria-disabled": u || void 0,
                "data-disabled": u ? "" : void 0,
                tabIndex: u ? void 0 : -1,
                ...p,
                ref: w,
                onFocus: De(p.onFocus, () => R(!0)),
                onBlur: De(p.onBlur, () => R(!1)),
                onClick: De(p.onClick, (O) => {
                  u || D.current !== "mouse" && A(O);
                }),
                onPointerUp: De(p.onPointerUp, (O) => {
                  u || D.current === "mouse" && A(O);
                }),
                onPointerDown: De(p.onPointerDown, (O) => {
                  D.current = O.pointerType;
                }),
                onPointerMove: De(p.onPointerMove, (O) => {
                  var N;
                  D.current = O.pointerType, u ? (N = b.onItemLeave) == null || N.call(b) : D.current === "mouse" && O.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: De(p.onPointerLeave, (O) => {
                  var N;
                  O.currentTarget === document.activeElement && ((N = b.onItemLeave) == null || N.call(b));
                }),
                onKeyDown: De(p.onKeyDown, (O) => {
                  var z;
                  u || O.target !== O.currentTarget || ((z = b.searchRef) == null ? void 0 : z.current) !== "" && O.key === " " || (Zj.includes(O.key) && A(O), O.key === " " && O.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Mc = "SelectItemText", CP = /* @__PURE__ */ m.forwardRef(
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, className: s, style: u, ...d } = i, p = Uo(Mc, l), g = vu(Mc, l), b = Nw(Mc, l), C = eP(Mc, l), [v, y] = m.useState(null), _ = Pn(
      (A) => {
        var O;
        return (O = g.itemTextRefCallback) == null ? void 0 : O.call(g, A, b.value, b.disabled);
      }
    ), R = bi(
      r,
      y,
      b.onItemTextChange,
      _
    ), S = v == null ? void 0 : v.textContent, w = m.useMemo(
      () => /* @__PURE__ */ h.jsx("option", { value: b.value, disabled: b.disabled, children: S }, b.value),
      [b.disabled, b.value, S]
    ), { onNativeOptionAdd: T, onNativeOptionRemove: D } = C;
    return st(() => (T(w), () => D(w)), [T, D, w]), /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(Zi.span, { id: b.textId, ...d, ref: R }),
      b.isSelected && p.valueNode && !p.valueNodeHasChildren && !La(p.value) ? Ht.createPortal(d.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), _P = "SelectItemIndicator", wP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ye(function(i, r) {
    const { __scopeSelect: l, ...s } = i;
    return Nw(_P, l).isSelected ? /* @__PURE__ */ h.jsx(Zi.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), RP = "SelectBubbleInput", EP = /* @__PURE__ */ m.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ye(function({ __scopeSelect: i, ...r }, l) {
    const s = Uo(RP, i), { value: u, onValueChange: d, required: p, disabled: g, name: b, autoComplete: C, form: v, userSelection: y } = s, { nativeOptions: _, nativeSelectKey: R } = s, S = m.useRef(null), w = bi(l, S), T = u ?? "", D = m.useRef(T), A = m.useRef(y), O = m.useRef(!1), N = Array.from(_).some(
      (z) => (z.props.value ?? "") === ""
    );
    return m.useEffect(() => {
      const z = S.current;
      if (!z) return;
      const $ = window.HTMLSelectElement.prototype, ee = Object.getOwnPropertyDescriptor(
        $,
        "value"
      ).set, ne = y !== null && y !== A.current;
      A.current = y;
      const le = D.current !== T;
      D.current = T;
      const ae = ne && le;
      if (ne && !le && y.value !== T && !y.hasConsumerStoppedPropagation && ee) {
        O.current = !0;
        try {
          ee.call(z, y.value), z.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          O.current = !1, ee.call(z, T);
        }
        return;
      }
      const ge = ae && !y.hasConsumerStoppedPropagation;
      if (le && ee) {
        const ye = new Event("change", { bubbles: ge });
        ee.call(z, T), z.dispatchEvent(ye);
      }
    }, [T, y]), /* @__PURE__ */ h.jsxs(
      Zi.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: b,
        autoComplete: C,
        disabled: g,
        form: v,
        onChange: (z) => {
          O.current || d(z.target.value);
        },
        ...r,
        style: { ...Gj, ...r.style },
        ref: w,
        defaultValue: T,
        children: [
          La(u) && !N ? /* @__PURE__ */ h.jsx("option", { value: "" }) : null,
          Array.from(_)
        ]
      },
      R
    );
  }, "SelectBubbleInput")
);
function jw(t) {
  return typeof t == "function";
}
Ye(jw, "isFunction");
function La(t) {
  return t === "" || t === void 0;
}
Ye(La, "shouldShowPlaceholder");
function Rg(t) {
  const i = Pn(t), r = m.useRef(""), l = m.useRef(0), s = m.useCallback(
    (d) => {
      const p = r.current + d;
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
Ye(Rg, "useTypeaheadSearch");
function Eg(t, i, r) {
  const s = i.length > 1 && Array.from(i).every((b) => b === i[0]) ? i[0] : i, u = r ? t.indexOf(r) : -1;
  let d = Pw(t, Math.max(u, 0));
  s.length === 1 && (d = d.filter((b) => b !== r));
  const g = d.find(
    (b) => b.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return g !== r ? g : void 0;
}
Ye(Eg, "findNextItem");
function Pw(t, i) {
  return t.map((r, l) => t[(i + l) % t.length]);
}
Ye(Pw, "wrapArray");
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const TP = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), zw = (...t) => t.filter((i, r, l) => !!i && i.trim() !== "" && l.indexOf(i) === r).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var MP = {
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
const OP = m.forwardRef(
  ({
    color: t = "currentColor",
    size: i = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: l,
    className: s = "",
    children: u,
    iconNode: d,
    ...p
  }, g) => m.createElement(
    "svg",
    {
      ref: g,
      ...MP,
      width: i,
      height: i,
      stroke: t,
      strokeWidth: l ? Number(r) * 24 / Number(i) : r,
      className: zw("lucide", s),
      ...p
    },
    [
      ...d.map(([b, C]) => m.createElement(b, C)),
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
    ({ className: l, ...s }, u) => m.createElement(OP, {
      ref: u,
      iconNode: i,
      className: zw(`lucide-${TP(t)}`, l),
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
const d0 = Qi("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const DP = Qi("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const AP = Qi("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const NP = Qi("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jP = Qi("Ellipsis", [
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
const PP = Qi("PanelRightClose", [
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
const _a = Qi("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zP = Qi("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $P = Qi("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), Tg = "__praxis_empty__";
function IP(t) {
  return null;
}
function Rp(t) {
  if (t === void 0) return;
  const i = Array.isArray(t) ? String(t[0] ?? "") : String(t);
  return i === "" ? Tg : i;
}
function UP(t) {
  return t === Tg ? "" : t;
}
function $w(t, i) {
  if (t && t.length > 0)
    return t.map((l) => ({
      value: String(l.value),
      label: l.label,
      disabled: l.disabled
    }));
  const r = [];
  return pl.Children.forEach(i, (l) => {
    if (pl.isValidElement(l)) {
      if (l.type === pl.Fragment) {
        const s = l.props;
        r.push(...$w(void 0, s.children));
        return;
      }
      if (l.type === "option" || l.type === IP) {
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
const Ue = pl.forwardRef(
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
  required: d,
  name: p,
  id: g,
  placeholder: b,
  options: C,
  children: v,
  "aria-label": y,
  "aria-labelledby": _,
  "aria-describedby": R,
  "aria-invalid": S,
  title: w,
  tabIndex: T,
  autoFocus: D
}) {
  const A = $w(C, v), O = Rp(i), N = Rp(r);
  function z($) {
    const G = UP($);
    s == null || s(G), l && l({
      target: { value: G, name: p ?? "" },
      currentTarget: { value: G, name: p ?? "" }
    });
  }
  return /* @__PURE__ */ h.jsxs(
    tP,
    {
      value: O,
      defaultValue: N,
      onValueChange: z,
      disabled: u,
      required: d,
      name: p,
      children: [
        /* @__PURE__ */ h.jsxs(
          iP,
          {
            id: g,
            className: `pm-input pm-select ${t}`.trim(),
            "aria-label": y,
            "aria-labelledby": _,
            "aria-describedby": R,
            "aria-invalid": S,
            title: w,
            tabIndex: T,
            autoFocus: D,
            children: [
              /* @__PURE__ */ h.jsx(rP, { placeholder: b }),
              /* @__PURE__ */ h.jsx(lP, { className: "pm-select-icon", children: /* @__PURE__ */ h.jsx(NP, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ h.jsx(uP, { children: /* @__PURE__ */ h.jsx(fP, { className: "pm-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ h.jsx(yP, { className: "pm-select-viewport", children: A.map(($, G) => {
          const ee = Rp($.value) ?? Tg;
          return /* @__PURE__ */ h.jsxs(
            SP,
            {
              value: ee,
              disabled: $.disabled,
              className: "pm-select-item",
              children: [
                /* @__PURE__ */ h.jsx(wP, { className: "pm-select-indicator", children: /* @__PURE__ */ h.jsx(AP, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ h.jsx(CP, { children: $.label })
              ]
            },
            `${ee}-${G}`
          );
        }) }) }) })
      ]
    }
  );
}
function Mo({ tone: t, children: i }) {
  return /* @__PURE__ */ h.jsx("span", { className: `pm-badge pm-badge--${t}`, children: i });
}
function p0({ children: t, onClick: i }) {
  return /* @__PURE__ */ h.jsx("button", { type: "button", className: "pm-table-link", onClick: i, children: t });
}
const Va = oA, kP = EO, HP = DO;
function Ba({ title: t, description: i, closeLabel: r, kind: l = "modal", children: s }) {
  return /* @__PURE__ */ h.jsxs(lA, { children: [
    /* @__PURE__ */ h.jsx(aA, { className: "pm-overlay" }),
    /* @__PURE__ */ h.jsxs(uA, { className: l === "drawer" ? "pm-drawer" : "pm-modal", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pm-dialog-heading", children: [
        /* @__PURE__ */ h.jsxs("div", { children: [
          /* @__PURE__ */ h.jsx(pA, { children: t }),
          /* @__PURE__ */ h.jsx(mA, { children: i })
        ] }),
        /* @__PURE__ */ h.jsx(hA, { className: "pm-icon-button", "aria-label": r, children: /* @__PURE__ */ h.jsx($P, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "pm-dialog-body", children: s })
    ] })
  ] });
}
function LP({ title: t, description: i, children: r }) {
  return /* @__PURE__ */ h.jsxs(TO, { children: [
    /* @__PURE__ */ h.jsx(MO, { className: "pm-overlay" }),
    /* @__PURE__ */ h.jsxs(OO, { className: "pm-alert", children: [
      /* @__PURE__ */ h.jsx(AO, { children: t }),
      /* @__PURE__ */ h.jsx(NO, { children: i }),
      r
    ] })
  ] });
}
let Oc = 0;
const Iw = "praxis.console.inspectorWidth";
function m0() {
  try {
    const t = window.localStorage.getItem(Iw);
    if (!t) return;
    const i = Number(t);
    if (Number.isFinite(i)) return Math.min(720, Math.max(340, Math.round(i)));
  } catch {
  }
}
function g0(t) {
  try {
    window.localStorage.setItem(Iw, String(t));
  } catch {
  }
}
function VP({ open: t, title: i, description: r, collapseLabel: l, onClose: s, children: u }) {
  const d = m.useRef(null), [p, g] = m.useState(!1);
  m.useEffect(() => {
    if (!t) return;
    Oc += 1, document.documentElement.dataset.praxisInspectorOpen = "true";
    const v = m0();
    v && document.documentElement.style.setProperty("--praxis-inspector-width", `${v}px`);
    function y(_) {
      _.key === "Escape" && (document.querySelector('[role="dialog"], [role="alertdialog"]') || s());
    }
    return window.addEventListener("keydown", y), () => {
      window.removeEventListener("keydown", y), Oc = Math.max(0, Oc - 1), Oc === 0 && delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [t, s]);
  function b(v) {
    var T;
    v.preventDefault();
    const y = v.clientX, _ = ((T = d.current) == null ? void 0 : T.getBoundingClientRect().width) || m0() || 460;
    let R = _;
    g(!0);
    function S(D) {
      R = Math.min(720, Math.max(340, Math.round(_ + (y - D.clientX)))), document.documentElement.style.setProperty("--praxis-inspector-width", `${R}px`);
    }
    function w() {
      g(!1), g0(R), window.removeEventListener("mousemove", S), window.removeEventListener("mouseup", w);
    }
    window.addEventListener("mousemove", S), window.addEventListener("mouseup", w);
  }
  function C() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px"), g0(460);
  }
  return !t || typeof document > "u" ? null : Ht.createPortal(
    /* @__PURE__ */ h.jsxs("aside", { ref: d, className: "praxis-inspector-pane pm-inspector", role: "complementary", "aria-label": i, children: [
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
          /* @__PURE__ */ h.jsx(PP, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ h.jsx("span", { children: l })
        ] })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "pm-dialog-body", children: u })
    ] }),
    document.body
  );
}
function BP({ actions: t, moreLabel: i, maxInline: r = 3 }) {
  const [l, s] = m.useState(!1), u = t.slice(0, r), d = t.slice(r);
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
        d.length > 0 && /* @__PURE__ */ h.jsxs(Rj, { modal: !1, open: l, onOpenChange: s, children: [
          /* @__PURE__ */ h.jsx(Tj, { asChild: !0, children: /* @__PURE__ */ h.jsx("button", { type: "button", className: "pm-row-action-btn pm-row-action-btn--icon", "aria-label": i, children: /* @__PURE__ */ h.jsx(jP, { "aria-hidden": "true", size: 15 }) }) }),
          /* @__PURE__ */ h.jsx(Mj, { children: /* @__PURE__ */ h.jsx(Dj, { className: "pm-row-actions-menu", align: "end", sideOffset: 4, collisionPadding: 8, children: d.map((p) => /* @__PURE__ */ h.jsx(
            Aj,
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
function gm({ className: t = "", ...i }) {
  return /* @__PURE__ */ h.jsx("input", { ...i, type: "checkbox", className: `praxis-check ${t}`.trim() });
}
function GP({ className: t = "", ...i }) {
  return /* @__PURE__ */ h.jsx("textarea", { ...i, className: `pm-input ${t}`.trim() });
}
function FP(t) {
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
function qP({
  host: t,
  route: i,
  t: r,
  close: l
}) {
  var ee;
  const [s, u] = m.useState([]), [d, p] = m.useState(""), [g, b] = m.useState(!0), [C, v] = m.useState(0), [y, _] = m.useState(""), [R, S] = m.useState(!1), [w, T] = m.useState(""), [D, A] = m.useState(), O = m.useRef(null), N = (ee = t.choices) == null ? void 0 : ee.playgroundWorkspaces;
  m.useEffect(() => {
    const ne = new AbortController();
    if (b(!0), T(""), u([]), p(""), !N) {
      b(!1), T(r.text("playAccess"));
      return;
    }
    return N(ne.signal).then((le) => {
      var ge;
      if (ne.signal.aborted) return;
      const ae = le.filter((ye) => {
        var he;
        return (he = ye.meta) == null ? void 0 : he.runtimeId;
      });
      u(ae), p(((ge = ae[0]) == null ? void 0 : ge.value) ?? ""), ae.length || T(r.text("playEmpty"));
    }).catch(() => {
      ne.signal.aborted || T(r.text("playAccess"));
    }).finally(() => {
      ne.signal.aborted || b(!1);
    }), () => {
      var le;
      ne.abort(), (le = O.current) == null || le.abort();
    };
  }, [C, N, r]);
  const z = s.find((ne) => ne.value === d), $ = new TextEncoder().encode(y).length > 8192;
  async function G() {
    var le;
    if (!((le = z == null ? void 0 : z.meta) != null && le.runtimeId) || !y.trim() || $ || O.current) return;
    const ne = new AbortController();
    O.current = ne, S(!0), T(""), A(void 0);
    try {
      const ae = await CT(
        t,
        i,
        z.value,
        z.meta.runtimeId,
        y,
        ne.signal
      );
      ne.signal.aborted || A(ae);
    } catch (ae) {
      ne.signal.aborted || T(r.text(FP(ae)));
    } finally {
      O.current = null, ne.signal.aborted || S(!1);
    }
  }
  return /* @__PURE__ */ h.jsx(
    Va,
    {
      open: !0,
      onOpenChange: (ne) => {
        !ne && !R && l();
      },
      children: /* @__PURE__ */ h.jsx(
        Ba,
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
                  disabled: R,
                  value: d,
                  onChange: (ne) => {
                    p(ne.target.value), A(void 0), T("");
                  },
                  children: s.map((ne) => /* @__PURE__ */ h.jsx("option", { value: ne.value, children: ne.label }, ne.value))
                }
              )
            ] }) : N && /* @__PURE__ */ h.jsx(Ue, { onClick: () => v(C + 1), children: r.text("retry") }),
            /* @__PURE__ */ h.jsxs("label", { className: "pm-field", children: [
              "Prompt",
              /* @__PURE__ */ h.jsx(
                GP,
                {
                  rows: 5,
                  value: y,
                  disabled: R,
                  autoComplete: "off",
                  onChange: (ne) => {
                    _(ne.target.value), A(void 0), z && T("");
                  }
                }
              )
            ] }),
            (w || $) && /* @__PURE__ */ h.jsx("p", { className: "pm-form-error", role: "alert", children: $ ? r.text("playLength") : w }),
            D && /* @__PURE__ */ h.jsxs("section", { role: "status", children: [
              /* @__PURE__ */ h.jsx("p", { style: { whiteSpace: "pre-wrap", overflowWrap: "anywhere" }, children: D.reply }),
              /* @__PURE__ */ h.jsxs("p", { children: [
                D.ms,
                " ms · ",
                r.text("playTokens", D)
              ] }),
              /* @__PURE__ */ h.jsx("small", { style: { overflowWrap: "anywhere" }, children: D.id })
            ] }),
            /* @__PURE__ */ h.jsxs("div", { className: "pm-form-actions", children: [
              /* @__PURE__ */ h.jsx(Ue, { variant: "ghost", disabled: R, onClick: l, children: r.text("close") }),
              /* @__PURE__ */ h.jsx(
                Ue,
                {
                  variant: "primary",
                  disabled: !z || R || !y.trim() || $,
                  onClick: () => void G(),
                  children: r.text(R ? "batchBusy" : "playSend")
                }
              )
            ] })
          ] })
        }
      )
    }
  );
}
const KP = "2026-12-16", h0 = "https://platform.claude.com/docs/en/about-claude/pricing", v0 = "https://api-docs.deepseek.com/quick_start/pricing", YP = [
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
    source: h0,
    condition: "cache5",
    currency: "USD",
    rates: ["3", "15", "0.3", "3.75"]
  },
  {
    provider: "anthropic",
    model: "claude-sonnet-4-6",
    source: h0,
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
    source: v0,
    condition: "peak",
    currency: "USD",
    rates: ["0.3", "1.2", "0.006", "0"]
  },
  {
    provider: "deepseek",
    model: "deepseek-flash",
    source: v0,
    condition: "offpeak",
    currency: "USD",
    rates: ["0.15", "0.6", "0.003", "0"]
  }
];
function Uw(t) {
  if (!/^\d+(\.\d{1,6})?$/.test(t)) return NaN;
  const [i, r = ""] = t.split("."), l = Number(i + r.padEnd(6, "0"));
  return Number.isSafeInteger(l) ? l : NaN;
}
function XP(t) {
  const [i = NaN, r = NaN, l = NaN, s = NaN] = t.map(Uw);
  return {
    inputProviderMicrosPerMillion: i,
    outputProviderMicrosPerMillion: r,
    cacheReadProviderMicrosPerMillion: l,
    cacheWriteProviderMicrosPerMillion: s
  };
}
function ZP(t, i) {
  const r = (l) => {
    const s = Uw(l);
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
function QP({
  t,
  provider: i,
  model: r,
  rates: l,
  currency: s,
  apply: u
}) {
  const d = YP.filter((v) => !r || v.model === r && v.provider === i), [p, g] = m.useState(), b = p && d.includes(p) && s === p.currency && p.rates.every((v, y) => v === l[y]) ? p : void 0;
  if (!d.length) return /* @__PURE__ */ h.jsx("small", { children: t.text("manualPrice") });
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
          ...d.map((v) => ({ value: C(v), label: [v.model, t.text(v.condition), v.currency + " " + v.rates.join(" / ")].join(" · ") }))
        ],
        onValueChange: (v) => {
          const y = d.find((_) => C(_) === v);
          y && (g(y), u(y));
        }
      }
    ),
    /* @__PURE__ */ h.jsxs("small", { children: [
      t.text("verifiedPrice"),
      " ",
      KP,
      " ",
      b && /* @__PURE__ */ h.jsx("a", { href: b.source, target: "_blank", rel: "noopener noreferrer", children: t.text("officialSource") })
    ] })
  ] });
}
const kw = (t) => t.hasCapability(No.connections);
async function Hw(t, i, r) {
  const l = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  let u;
  do {
    r.throwIfAborted();
    const d = await Om(t, i, void 0, r, u);
    for (const p of d.models) l.add(p);
    if (u = d.next, u && (s.has(u) || s.size >= 50)) throw new Error("invalid_cursor");
    u && s.add(u);
  } while (u);
  return [...l].sort();
}
function JP(t, i) {
  const [r, l] = m.useState(), [s, u] = m.useState(!1);
  return m.useEffect(() => {
    if (!i) return;
    const d = new AbortController();
    return Up((p) => Zc(t, p, d.signal, 100), d.signal).then((p) => {
      d.signal.aborted || l(p.filter((g) => g.status === "active"));
    }).catch(() => {
      d.signal.aborted || u(!0);
    }), () => d.abort();
  }, [t, i]), { items: r, failed: s };
}
function WP(t, i) {
  const r = /* @__PURE__ */ new Map();
  for (const l of t) {
    const s = l.routingPolicy, u = (s == null ? void 0 : s.strategy) === "weighted" ? s.targets ?? [] : [l];
    for (const d of [...u, ...(s == null ? void 0 : s.fallbacks) ?? [], ...(s == null ? void 0 : s.overrides) ?? []]) {
      if (zt(d) !== zt(i)) continue;
      const p = r.get(d.upstreamModel) ?? /* @__PURE__ */ new Set();
      p.add(d.pricingRevision), r.set(d.upstreamModel, p);
    }
  }
  return r;
}
function ez({ host: t, connection: i }) {
  var w;
  const r = t.locale === "zh-CN", [l, s] = m.useState(""), [u, d] = m.useState(0), [p, g] = m.useState(!1), b = Vc(t, p ? "routes" : "catalog", 0), [C, v] = m.useState(), y = Vc(t, "connections", 0);
  m.useEffect(() => {
    if (!i) return;
    const T = new AbortController();
    return v(void 0), Hw(t, i, T.signal).then((D) => {
      T.signal.aborted || v({ connection: i, models: D });
    }).catch((D) => {
      T.signal.aborted || v({ connection: i, models: [], error: N0(D, r) });
    }), () => T.abort();
  }, [t, i, u, r]);
  const _ = (C == null ? void 0 : C.connection) === i ? C : void 0, R = WP(y.routes ?? [], i), S = (_ != null && _.error ? [...R.keys()] : (_ == null ? void 0 : _.models) ?? []).filter((T) => T.toLowerCase().includes(l.trim().toLowerCase()));
  return /* @__PURE__ */ h.jsxs("div", { className: "pm-form", children: [
    /* @__PURE__ */ h.jsxs("div", { "data-praxis-tabs": !0, role: "tablist", "aria-label": i.connectionKey, children: [
      /* @__PURE__ */ h.jsx(Ue, { role: "tab", variant: "ghost", "aria-selected": !p, onClick: () => g(!1), children: r ? "模型基础配置" : "Models" }),
      t.hasCapability(No.pricing) && /* @__PURE__ */ h.jsx(Ue, { role: "tab", variant: "ghost", "aria-selected": p, onClick: () => g(!0), children: r ? "计价方案" : "Pricing" })
    ] }),
    /* @__PURE__ */ h.jsxs("section", { className: "pm-workspace", "aria-busy": !_, children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pm-toolbar", children: [
        /* @__PURE__ */ h.jsx(mn, { type: "search", style: { maxWidth: 320 }, placeholder: r ? "搜索供应商模型" : "Search provider models", value: l, onChange: (T) => s(T.target.value) }),
        p && ((w = t.availablePages) == null ? void 0 : w.includes("/models/pricing")) && /* @__PURE__ */ h.jsx(Ue, { onClick: () => {
          var T;
          return (T = t.openModelPage) == null ? void 0 : T.call(t, "/models/pricing");
        }, children: r ? "管理计价方案" : "Manage pricing" }),
        /* @__PURE__ */ h.jsx(Ue, { disabled: !_, onClick: () => d((T) => T + 1), children: r ? "刷新模型" : "Refresh models" })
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
          S.map((T) => /* @__PURE__ */ h.jsxs("tr", { children: [
            /* @__PURE__ */ h.jsxs("td", { children: [
              T,
              !Hc(T) && (r ? "（标识不支持）" : " (unsupported ID)")
            ] }),
            /* @__PURE__ */ h.jsx("td", { children: p ? y.routes ? R.has(T) ? [...R.get(T) ?? []].map((D) => {
              var O;
              const A = (O = b.prices) == null ? void 0 : O.find((N) => N.pricingRevision === D);
              return /* @__PURE__ */ h.jsxs("div", { className: "pm-versioned", children: [
                D,
                A && /* @__PURE__ */ h.jsxs("small", { children: [
                  A.currency,
                  " ",
                  A.inputProviderMicrosPerMillion / 1e6,
                  " / ",
                  A.outputProviderMicrosPerMillion / 1e6,
                  " ",
                  r ? "（输入 / 输出，每百万 Token）" : "per 1M input / output"
                ] })
              ] }, D);
            }) : r ? "未关联" : "Unassigned" : "—" : i.provider + " · " + i.connectionKey })
          ] }, T)),
          !S.length && /* @__PURE__ */ h.jsx("tr", { children: /* @__PURE__ */ h.jsx("td", { colSpan: 2, children: _ ? r ? "没有匹配的模型" : "No matching models" : r ? "正在获取供应商模型…" : "Loading models…" }) })
        ] })
      ] }) })
    ] })
  ] });
}
function tz({ host: t, source: i, t: r, close: l }) {
  return /* @__PURE__ */ h.jsx(Va, { open: !0, onOpenChange: (s) => {
    s || l();
  }, children: /* @__PURE__ */ h.jsx(Ba, { title: i.connection.connectionKey, description: t.locale === "zh-CN" ? "模型列表由供应商接口提供。请在模型列表中配置调用规则和使用权限。" : "Configure access in Models.", closeLabel: r.text("close"), children: /* @__PURE__ */ h.jsx(ez, { host: t, connection: i.connection }) }) });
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
function yu(t) {
  return t instanceof Function;
}
function nz(t) {
  return Array.isArray(t) && t.every((i) => typeof i == "number");
}
function iz(t, i) {
  const r = [], l = (s) => {
    s.forEach((u) => {
      r.push(u);
      const d = i(u);
      d != null && d.length && l(d);
    });
  };
  return l(t), r;
}
function Te(t, i, r) {
  let l = [], s;
  return (u) => {
    let d;
    r.key && r.debug && (d = Date.now());
    const p = t(u);
    if (!(p.length !== l.length || p.some((C, v) => l[v] !== C)))
      return s;
    l = p;
    let b;
    if (r.key && r.debug && (b = Date.now()), s = i(...p), r == null || r.onChange == null || r.onChange(s), r.key && r.debug && r != null && r.debug()) {
      const C = Math.round((Date.now() - d) * 100) / 100, v = Math.round((Date.now() - b) * 100) / 100, y = v / 16, _ = (R, S) => {
        for (R = String(R); R.length < S; )
          R = " " + R;
        return R;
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
function oz(t, i, r, l) {
  const s = () => {
    var d;
    return (d = u.getValue()) != null ? d : t.options.renderFallbackValue;
  }, u = {
    id: `${i.id}_${r.id}`,
    row: i,
    column: r,
    getValue: () => i.getValue(l),
    renderValue: s,
    getContext: Te(() => [t, r, i, u], (d, p, g, b) => ({
      table: d,
      column: p,
      row: g,
      cell: b,
      getValue: b.getValue,
      renderValue: b.renderValue
    }), Me(t.options, "debugCells"))
  };
  return t._features.forEach((d) => {
    d.createCell == null || d.createCell(u, r, i, t);
  }, {}), u;
}
function rz(t, i, r, l) {
  var s, u;
  const p = {
    ...t._getDefaultColumnDef(),
    ...i
  }, g = p.accessorKey;
  let b = (s = (u = p.id) != null ? u : g ? typeof String.prototype.replaceAll == "function" ? g.replaceAll(".", "_") : g.replace(/\./g, "_") : void 0) != null ? s : typeof p.header == "string" ? p.header : void 0, C;
  if (p.accessorFn ? C = p.accessorFn : g && (g.includes(".") ? C = (y) => {
    let _ = y;
    for (const S of g.split(".")) {
      var R;
      _ = (R = _) == null ? void 0 : R[S];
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
        let R = v.columns.flatMap((S) => S.getLeafColumns());
        return y(R);
      }
      return [v];
    }, Me(t.options, "debugColumns"))
  };
  for (const y of t._features)
    y.createColumn == null || y.createColumn(v, t);
  return v;
}
const kt = "debugHeaders";
function y0(t, i, r) {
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
      const d = [], p = (g) => {
        g.subHeaders && g.subHeaders.length && g.subHeaders.map(p), d.push(g);
      };
      return p(u), d;
    },
    getContext: () => ({
      table: t,
      header: u,
      column: i
    })
  };
  return t._features.forEach((d) => {
    d.createHeader == null || d.createHeader(u, t);
  }), u;
}
const lz = {
  createTable: (t) => {
    t.getHeaderGroups = Te(() => [t.getAllColumns(), t.getVisibleLeafColumns(), t.getState().columnPinning.left, t.getState().columnPinning.right], (i, r, l, s) => {
      var u, d;
      const p = (u = l == null ? void 0 : l.map((v) => r.find((y) => y.id === v)).filter(Boolean)) != null ? u : [], g = (d = s == null ? void 0 : s.map((v) => r.find((y) => y.id === v)).filter(Boolean)) != null ? d : [], b = r.filter((v) => !(l != null && l.includes(v.id)) && !(s != null && s.includes(v.id)));
      return Dc(i, [...p, ...b, ...g], t);
    }, Me(t.options, kt)), t.getCenterHeaderGroups = Te(() => [t.getAllColumns(), t.getVisibleLeafColumns(), t.getState().columnPinning.left, t.getState().columnPinning.right], (i, r, l, s) => (r = r.filter((u) => !(l != null && l.includes(u.id)) && !(s != null && s.includes(u.id))), Dc(i, r, t, "center")), Me(t.options, kt)), t.getLeftHeaderGroups = Te(() => [t.getAllColumns(), t.getVisibleLeafColumns(), t.getState().columnPinning.left], (i, r, l) => {
      var s;
      const u = (s = l == null ? void 0 : l.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? s : [];
      return Dc(i, u, t, "left");
    }, Me(t.options, kt)), t.getRightHeaderGroups = Te(() => [t.getAllColumns(), t.getVisibleLeafColumns(), t.getState().columnPinning.right], (i, r, l) => {
      var s;
      const u = (s = l == null ? void 0 : l.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? s : [];
      return Dc(i, u, t, "right");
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
      var s, u, d, p, g, b;
      return [...(s = (u = i[0]) == null ? void 0 : u.headers) != null ? s : [], ...(d = (p = r[0]) == null ? void 0 : p.headers) != null ? d : [], ...(g = (b = l[0]) == null ? void 0 : b.headers) != null ? g : []].map((C) => C.getLeafHeaders()).flat();
    }, Me(t.options, kt));
  }
};
function Dc(t, i, r, l) {
  var s, u;
  let d = 0;
  const p = function(y, _) {
    _ === void 0 && (_ = 1), d = Math.max(d, _), y.filter((R) => R.getIsVisible()).forEach((R) => {
      var S;
      (S = R.columns) != null && S.length && p(R.columns, _ + 1);
    }, 0);
  };
  p(t);
  let g = [];
  const b = (y, _) => {
    const R = {
      depth: _,
      id: [l, `${_}`].filter(Boolean).join("_"),
      headers: []
    }, S = [];
    y.forEach((w) => {
      const T = [...S].reverse()[0], D = w.column.depth === R.depth;
      let A, O = !1;
      if (D && w.column.parent ? A = w.column.parent : (A = w.column, O = !0), T && (T == null ? void 0 : T.column) === A)
        T.subHeaders.push(w);
      else {
        const N = y0(r, A, {
          id: [l, _, A.id, w == null ? void 0 : w.id].filter(Boolean).join("_"),
          isPlaceholder: O,
          placeholderId: O ? `${S.filter((z) => z.column === A).length}` : void 0,
          depth: _,
          index: S.length
        });
        N.subHeaders.push(w), S.push(N);
      }
      R.headers.push(w), w.headerGroup = R;
    }), g.push(R), _ > 0 && b(S, _ - 1);
  }, C = i.map((y, _) => y0(r, y, {
    depth: d,
    index: _
  }));
  b(C, d - 1), g.reverse();
  const v = (y) => y.filter((R) => R.column.getIsVisible()).map((R) => {
    let S = 0, w = 0, T = [0];
    R.subHeaders && R.subHeaders.length ? (T = [], v(R.subHeaders).forEach((A) => {
      let {
        colSpan: O,
        rowSpan: N
      } = A;
      S += O, T.push(N);
    })) : S = 1;
    const D = Math.min(...T);
    return w = w + D, R.colSpan = S, R.rowSpan = w, {
      colSpan: S,
      rowSpan: w
    };
  });
  return v((s = (u = g[0]) == null ? void 0 : u.headers) != null ? s : []), g;
}
const az = (t, i, r, l, s, u, d) => {
  let p = {
    id: i,
    index: l,
    original: r,
    depth: s,
    parentId: d,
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
    getLeafRows: () => iz(p.subRows, (g) => g.subRows),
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
    getAllCells: Te(() => [t.getAllLeafColumns()], (g) => g.map((b) => oz(t, p, b, b.id)), Me(t.options, "debugRows")),
    _getAllCellsByColumnId: Te(() => [p.getAllCells()], (g) => g.reduce((b, C) => (b[C.column.id] = C, b), {}), Me(t.options, "debugRows"))
  };
  for (let g = 0; g < t._features.length; g++) {
    const b = t._features[g];
    b == null || b.createRow == null || b.createRow(p, t);
  }
  return p;
}, sz = {
  createColumn: (t, i) => {
    t._getFacetedRowModel = i.options.getFacetedRowModel && i.options.getFacetedRowModel(i, t.id), t.getFacetedRowModel = () => t._getFacetedRowModel ? t._getFacetedRowModel() : i.getPreFilteredRowModel(), t._getFacetedUniqueValues = i.options.getFacetedUniqueValues && i.options.getFacetedUniqueValues(i, t.id), t.getFacetedUniqueValues = () => t._getFacetedUniqueValues ? t._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), t._getFacetedMinMaxValues = i.options.getFacetedMinMaxValues && i.options.getFacetedMinMaxValues(i, t.id), t.getFacetedMinMaxValues = () => {
      if (t._getFacetedMinMaxValues)
        return t._getFacetedMinMaxValues();
    };
  }
}, Lw = (t, i, r) => {
  var l, s;
  const u = r == null || (l = r.toString()) == null ? void 0 : l.toLowerCase();
  return !!(!((s = t.getValue(i)) == null || (s = s.toString()) == null || (s = s.toLowerCase()) == null) && s.includes(u));
};
Lw.autoRemove = (t) => Bn(t);
const Vw = (t, i, r) => {
  var l;
  return !!(!((l = t.getValue(i)) == null || (l = l.toString()) == null) && l.includes(r));
};
Vw.autoRemove = (t) => Bn(t);
const Bw = (t, i, r) => {
  var l;
  return ((l = t.getValue(i)) == null || (l = l.toString()) == null ? void 0 : l.toLowerCase()) === (r == null ? void 0 : r.toLowerCase());
};
Bw.autoRemove = (t) => Bn(t);
const Gw = (t, i, r) => {
  var l;
  return (l = t.getValue(i)) == null ? void 0 : l.includes(r);
};
Gw.autoRemove = (t) => Bn(t);
const Fw = (t, i, r) => !r.some((l) => {
  var s;
  return !((s = t.getValue(i)) != null && s.includes(l));
});
Fw.autoRemove = (t) => Bn(t) || !(t != null && t.length);
const qw = (t, i, r) => r.some((l) => {
  var s;
  return (s = t.getValue(i)) == null ? void 0 : s.includes(l);
});
qw.autoRemove = (t) => Bn(t) || !(t != null && t.length);
const Kw = (t, i, r) => t.getValue(i) === r;
Kw.autoRemove = (t) => Bn(t);
const Yw = (t, i, r) => t.getValue(i) == r;
Yw.autoRemove = (t) => Bn(t);
const Mg = (t, i, r) => {
  let [l, s] = r;
  const u = t.getValue(i);
  return u >= l && u <= s;
};
Mg.resolveFilterValue = (t) => {
  let [i, r] = t, l = typeof i != "number" ? parseFloat(i) : i, s = typeof r != "number" ? parseFloat(r) : r, u = i === null || Number.isNaN(l) ? -1 / 0 : l, d = r === null || Number.isNaN(s) ? 1 / 0 : s;
  if (u > d) {
    const p = u;
    u = d, d = p;
  }
  return [u, d];
};
Mg.autoRemove = (t) => Bn(t) || Bn(t[0]) && Bn(t[1]);
const Ui = {
  includesString: Lw,
  includesStringSensitive: Vw,
  equalsString: Bw,
  arrIncludes: Gw,
  arrIncludesAll: Fw,
  arrIncludesSome: qw,
  equals: Kw,
  weakEquals: Yw,
  inNumberRange: Mg
};
function Bn(t) {
  return t == null || t === "";
}
const cz = {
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
      return yu(t.columnDef.filterFn) ? t.columnDef.filterFn : t.columnDef.filterFn === "auto" ? t.getAutoFilterFn() : (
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
        const s = t.getFilterFn(), u = l == null ? void 0 : l.find((C) => C.id === t.id), d = Oo(r, u ? u.value : void 0);
        if (x0(s, d, t)) {
          var p;
          return (p = l == null ? void 0 : l.filter((C) => C.id !== t.id)) != null ? p : [];
        }
        const g = {
          id: t.id,
          value: d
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
        return (u = Oo(i, s)) == null ? void 0 : u.filter((d) => {
          const p = r.find((g) => g.id === d.id);
          if (p) {
            const g = p.getFilterFn();
            if (x0(g, d.value, p))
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
function x0(t, i, r) {
  return (t && t.autoRemove ? t.autoRemove(i, r) : !1) || typeof i > "u" || typeof i == "string" && !i;
}
const uz = (t, i, r) => r.reduce((l, s) => {
  const u = s.getValue(t);
  return l + (typeof u == "number" ? u : 0);
}, 0), fz = (t, i, r) => {
  let l;
  return r.forEach((s) => {
    const u = s.getValue(t);
    u != null && (l > u || l === void 0 && u >= u) && (l = u);
  }), l;
}, dz = (t, i, r) => {
  let l;
  return r.forEach((s) => {
    const u = s.getValue(t);
    u != null && (l < u || l === void 0 && u >= u) && (l = u);
  }), l;
}, pz = (t, i, r) => {
  let l, s;
  return r.forEach((u) => {
    const d = u.getValue(t);
    d != null && (l === void 0 ? d >= d && (l = s = d) : (l > d && (l = d), s < d && (s = d)));
  }), [l, s];
}, mz = (t, i) => {
  let r = 0, l = 0;
  if (i.forEach((s) => {
    let u = s.getValue(t);
    u != null && (u = +u) >= u && (++r, l += u);
  }), r) return l / r;
}, gz = (t, i) => {
  if (!i.length)
    return;
  const r = i.map((u) => u.getValue(t));
  if (!nz(r))
    return;
  if (r.length === 1)
    return r[0];
  const l = Math.floor(r.length / 2), s = r.sort((u, d) => u - d);
  return r.length % 2 !== 0 ? s[l] : (s[l - 1] + s[l]) / 2;
}, hz = (t, i) => Array.from(new Set(i.map((r) => r.getValue(t))).values()), vz = (t, i) => new Set(i.map((r) => r.getValue(t))).size, yz = (t, i) => i.length, Ep = {
  sum: uz,
  min: fz,
  max: dz,
  extent: pz,
  mean: mz,
  median: gz,
  unique: hz,
  uniqueCount: vz,
  count: yz
}, xz = {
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
        return Ep.sum;
      if (Object.prototype.toString.call(l) === "[object Date]")
        return Ep.extent;
    }, t.getAggregationFn = () => {
      var r, l;
      if (!t)
        throw new Error();
      return yu(t.columnDef.aggregationFn) ? t.columnDef.aggregationFn : t.columnDef.aggregationFn === "auto" ? t.getAutoAggregationFn() : (r = (l = i.options.aggregationFns) == null ? void 0 : l[t.columnDef.aggregationFn]) != null ? r : Ep[t.columnDef.aggregationFn];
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
function bz(t, i, r) {
  if (!(i != null && i.length) || !r)
    return t;
  const l = t.filter((u) => !i.includes(u.id));
  return r === "remove" ? l : [...i.map((u) => t.find((d) => d.id === u)).filter(Boolean), ...l];
}
const Sz = {
  getInitialState: (t) => ({
    columnOrder: [],
    ...t
  }),
  getDefaultOptions: (t) => ({
    onColumnOrderChange: gn("columnOrder", t)
  }),
  createColumn: (t, i) => {
    t.getIndex = Te((r) => [Ra(i, r)], (r) => r.findIndex((l) => l.id === t.id), Me(i.options, "debugColumns")), t.getIsFirstColumn = (r) => {
      var l;
      return ((l = Ra(i, r)[0]) == null ? void 0 : l.id) === t.id;
    }, t.getIsLastColumn = (r) => {
      var l;
      const s = Ra(i, r);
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
        const d = [...i], p = [...s];
        for (; p.length && d.length; ) {
          const g = d.shift(), b = p.findIndex((C) => C.id === g);
          b > -1 && u.push(p.splice(b, 1)[0]);
        }
        u = [...u, ...p];
      }
      return bz(u, r, l);
    }, Me(t.options, "debugTable"));
  }
}, Tp = () => ({
  left: [],
  right: []
}), Cz = {
  getInitialState: (t) => ({
    columnPinning: Tp(),
    ...t
  }),
  getDefaultOptions: (t) => ({
    onColumnPinningChange: gn("columnPinning", t)
  }),
  createColumn: (t, i) => {
    t.pin = (r) => {
      const l = t.getLeafColumns().map((s) => s.id).filter(Boolean);
      i.setColumnPinning((s) => {
        var u, d;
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
          right: ((d = s == null ? void 0 : s.right) != null ? d : []).filter((v) => !(l != null && l.includes(v)))
        };
      });
    }, t.getCanPin = () => t.getLeafColumns().some((l) => {
      var s, u, d;
      return ((s = l.columnDef.enablePinning) != null ? s : !0) && ((u = (d = i.options.enableColumnPinning) != null ? d : i.options.enablePinning) != null ? u : !0);
    }), t.getIsPinned = () => {
      const r = t.getLeafColumns().map((p) => p.id), {
        left: l,
        right: s
      } = i.getState().columnPinning, u = r.some((p) => l == null ? void 0 : l.includes(p)), d = r.some((p) => s == null ? void 0 : s.includes(p));
      return u ? "left" : d ? "right" : !1;
    }, t.getPinnedIndex = () => {
      var r, l;
      const s = t.getIsPinned();
      return s ? (r = (l = i.getState().columnPinning) == null || (l = l[s]) == null ? void 0 : l.indexOf(t.id)) != null ? r : -1 : 0;
    };
  },
  createRow: (t, i) => {
    t.getCenterVisibleCells = Te(() => [t._getAllVisibleCells(), i.getState().columnPinning.left, i.getState().columnPinning.right], (r, l, s) => {
      const u = [...l ?? [], ...s ?? []];
      return r.filter((d) => !u.includes(d.column.id));
    }, Me(i.options, "debugRows")), t.getLeftVisibleCells = Te(() => [t._getAllVisibleCells(), i.getState().columnPinning.left], (r, l) => (l ?? []).map((u) => r.find((d) => d.column.id === u)).filter(Boolean).map((u) => ({
      ...u,
      position: "left"
    })), Me(i.options, "debugRows")), t.getRightVisibleCells = Te(() => [t._getAllVisibleCells(), i.getState().columnPinning.right], (r, l) => (l ?? []).map((u) => r.find((d) => d.column.id === u)).filter(Boolean).map((u) => ({
      ...u,
      position: "right"
    })), Me(i.options, "debugRows"));
  },
  createTable: (t) => {
    t.setColumnPinning = (i) => t.options.onColumnPinningChange == null ? void 0 : t.options.onColumnPinningChange(i), t.resetColumnPinning = (i) => {
      var r, l;
      return t.setColumnPinning(i ? Tp() : (r = (l = t.initialState) == null ? void 0 : l.columnPinning) != null ? r : Tp());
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
function _z(t) {
  return t || (typeof document < "u" ? document : null);
}
const Ac = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, Mp = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), wz = {
  getDefaultColumnDef: () => Ac,
  getInitialState: (t) => ({
    columnSizing: {},
    columnSizingInfo: Mp(),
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
      return Math.min(Math.max((r = t.columnDef.minSize) != null ? r : Ac.minSize, (l = u ?? t.columnDef.size) != null ? l : Ac.size), (s = t.columnDef.maxSize) != null ? s : Ac.maxSize);
    }, t.getStart = Te((r) => [r, Ra(i, r), i.getState().columnSizing], (r, l) => l.slice(0, t.getIndex(r)).reduce((s, u) => s + u.getSize(), 0), Me(i.options, "debugColumns")), t.getAfter = Te((r) => [r, Ra(i, r), i.getState().columnSizing], (r, l) => l.slice(t.getIndex(r) + 1).reduce((s, u) => s + u.getSize(), 0), Me(i.options, "debugColumns")), t.resetSize = () => {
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
        if (!l || !s || (u.persist == null || u.persist(), Op(u) && u.touches && u.touches.length > 1))
          return;
        const d = t.getSize(), p = t ? t.getLeafHeaders().map((T) => [T.column.id, T.column.getSize()]) : [[l.id, l.getSize()]], g = Op(u) ? Math.round(u.touches[0].clientX) : u.clientX, b = {}, C = (T, D) => {
          typeof D == "number" && (i.setColumnSizingInfo((A) => {
            var O, N;
            const z = i.options.columnResizeDirection === "rtl" ? -1 : 1, $ = (D - ((O = A == null ? void 0 : A.startOffset) != null ? O : 0)) * z, G = Math.max($ / ((N = A == null ? void 0 : A.startSize) != null ? N : 0), -0.999999);
            return A.columnSizingStart.forEach((ee) => {
              let [ne, le] = ee;
              b[ne] = Math.round(Math.max(le + le * G, 0) * 100) / 100;
            }), {
              ...A,
              deltaOffset: $,
              deltaPercentage: G
            };
          }), (i.options.columnResizeMode === "onChange" || T === "end") && i.setColumnSizing((A) => ({
            ...A,
            ...b
          })));
        }, v = (T) => C("move", T), y = (T) => {
          C("end", T), i.setColumnSizingInfo((D) => ({
            ...D,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, _ = _z(r), R = {
          moveHandler: (T) => v(T.clientX),
          upHandler: (T) => {
            _ == null || _.removeEventListener("mousemove", R.moveHandler), _ == null || _.removeEventListener("mouseup", R.upHandler), y(T.clientX);
          }
        }, S = {
          moveHandler: (T) => (T.cancelable && (T.preventDefault(), T.stopPropagation()), v(T.touches[0].clientX), !1),
          upHandler: (T) => {
            var D;
            _ == null || _.removeEventListener("touchmove", S.moveHandler), _ == null || _.removeEventListener("touchend", S.upHandler), T.cancelable && (T.preventDefault(), T.stopPropagation()), y((D = T.touches[0]) == null ? void 0 : D.clientX);
          }
        }, w = Rz() ? {
          passive: !1
        } : !1;
        Op(u) ? (_ == null || _.addEventListener("touchmove", S.moveHandler, w), _ == null || _.addEventListener("touchend", S.upHandler, w)) : (_ == null || _.addEventListener("mousemove", R.moveHandler, w), _ == null || _.addEventListener("mouseup", R.upHandler, w)), i.setColumnSizingInfo((T) => ({
          ...T,
          startOffset: g,
          startSize: d,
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
      t.setColumnSizingInfo(i ? Mp() : (r = t.initialState.columnSizingInfo) != null ? r : Mp());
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
let Nc = null;
function Rz() {
  if (typeof Nc == "boolean") return Nc;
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
  return Nc = t, Nc;
}
function Op(t) {
  return t.type === "touchstart";
}
const Ez = {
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
function Ra(t, i) {
  return i ? i === "center" ? t.getCenterVisibleLeafColumns() : i === "left" ? t.getLeftVisibleLeafColumns() : t.getRightVisibleLeafColumns() : t.getVisibleLeafColumns();
}
const Tz = {
  createTable: (t) => {
    t._getGlobalFacetedRowModel = t.options.getFacetedRowModel && t.options.getFacetedRowModel(t, "__global__"), t.getGlobalFacetedRowModel = () => t.options.manualFiltering || !t._getGlobalFacetedRowModel ? t.getPreFilteredRowModel() : t._getGlobalFacetedRowModel(), t._getGlobalFacetedUniqueValues = t.options.getFacetedUniqueValues && t.options.getFacetedUniqueValues(t, "__global__"), t.getGlobalFacetedUniqueValues = () => t._getGlobalFacetedUniqueValues ? t._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), t._getGlobalFacetedMinMaxValues = t.options.getFacetedMinMaxValues && t.options.getFacetedMinMaxValues(t, "__global__"), t.getGlobalFacetedMinMaxValues = () => {
      if (t._getGlobalFacetedMinMaxValues)
        return t._getGlobalFacetedMinMaxValues();
    };
  }
}, Mz = {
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
      return yu(l) ? l : l === "auto" ? t.getGlobalAutoFilterFn() : (i = (r = t.options.filterFns) == null ? void 0 : r[l]) != null ? i : Ui[l];
    }, t.setGlobalFilter = (i) => {
      t.options.onGlobalFilterChange == null || t.options.onGlobalFilterChange(i);
    }, t.resetGlobalFilter = (i) => {
      t.setGlobalFilter(i ? void 0 : t.initialState.globalFilter);
    };
  }
}, Oz = {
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
        const d = u.split(".");
        l = Math.max(l, d.length);
      }), l;
    }, t.getPreExpandedRowModel = () => t.getSortedRowModel(), t.getExpandedRowModel = () => (!t._getExpandedRowModel && t.options.getExpandedRowModel && (t._getExpandedRowModel = t.options.getExpandedRowModel(t)), t.options.manualExpanding || !t._getExpandedRowModel ? t.getPreExpandedRowModel() : t._getExpandedRowModel());
  },
  createRow: (t, i) => {
    t.toggleExpanded = (r) => {
      i.setExpanded((l) => {
        var s;
        const u = l === !0 ? !0 : !!(l != null && l[t.id]);
        let d = {};
        if (l === !0 ? Object.keys(i.getRowModel().rowsById).forEach((p) => {
          d[p] = !0;
        }) : d = l, r = (s = r) != null ? s : !u, !u && r)
          return {
            ...d,
            [t.id]: !0
          };
        if (u && !r) {
          const {
            [t.id]: p,
            ...g
          } = d;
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
}, hm = 0, vm = 10, Dp = () => ({
  pageIndex: hm,
  pageSize: vm
}), Dz = {
  getInitialState: (t) => ({
    ...t,
    pagination: {
      ...Dp(),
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
      t.setPagination(l ? Dp() : (s = t.initialState.pagination) != null ? s : Dp());
    }, t.setPageIndex = (l) => {
      t.setPagination((s) => {
        let u = Oo(l, s.pageIndex);
        const d = typeof t.options.pageCount > "u" || t.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : t.options.pageCount - 1;
        return u = Math.max(0, Math.min(u, d)), {
          ...s,
          pageIndex: u
        };
      });
    }, t.resetPageIndex = (l) => {
      var s, u;
      t.setPageIndex(l ? hm : (s = (u = t.initialState) == null || (u = u.pagination) == null ? void 0 : u.pageIndex) != null ? s : hm);
    }, t.resetPageSize = (l) => {
      var s, u;
      t.setPageSize(l ? vm : (s = (u = t.initialState) == null || (u = u.pagination) == null ? void 0 : u.pageSize) != null ? s : vm);
    }, t.setPageSize = (l) => {
      t.setPagination((s) => {
        const u = Math.max(1, Oo(l, s.pageSize)), d = s.pageSize * s.pageIndex, p = Math.floor(d / u);
        return {
          ...s,
          pageIndex: p,
          pageSize: u
        };
      });
    }, t.setPageCount = (l) => t.setPagination((s) => {
      var u;
      let d = Oo(l, (u = t.options.pageCount) != null ? u : -1);
      return typeof d == "number" && (d = Math.max(-1, d)), {
        ...s,
        pageCount: d
      };
    }), t.getPageOptions = Te(() => [t.getPageCount()], (l) => {
      let s = [];
      return l && l > 0 && (s = [...new Array(l)].fill(null).map((u, d) => d)), s;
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
}, Ap = () => ({
  top: [],
  bottom: []
}), Az = {
  getInitialState: (t) => ({
    rowPinning: Ap(),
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
      }) : [], d = s ? t.getParentRows().map((g) => {
        let {
          id: b
        } = g;
        return b;
      }) : [], p = /* @__PURE__ */ new Set([...d, t.id, ...u]);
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
          var _, R;
          return {
            top: [...((_ = g == null ? void 0 : g.top) != null ? _ : []).filter((S) => !(p != null && p.has(S))), ...Array.from(p)],
            bottom: ((R = g == null ? void 0 : g.bottom) != null ? R : []).filter((S) => !(p != null && p.has(S)))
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
      } = i.getState().rowPinning, u = r.some((p) => l == null ? void 0 : l.includes(p)), d = r.some((p) => s == null ? void 0 : s.includes(p));
      return u ? "top" : d ? "bottom" : !1;
    }, t.getPinnedIndex = () => {
      var r, l;
      const s = t.getIsPinned();
      if (!s) return -1;
      const u = (r = s === "top" ? i.getTopRows() : i.getBottomRows()) == null ? void 0 : r.map((d) => {
        let {
          id: p
        } = d;
        return p;
      });
      return (l = u == null ? void 0 : u.indexOf(t.id)) != null ? l : -1;
    };
  },
  createTable: (t) => {
    t.setRowPinning = (i) => t.options.onRowPinningChange == null ? void 0 : t.options.onRowPinningChange(i), t.resetRowPinning = (i) => {
      var r, l;
      return t.setRowPinning(i ? Ap() : (r = (l = t.initialState) == null ? void 0 : l.rowPinning) != null ? r : Ap());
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
        (r ?? []).map((d) => {
          const p = t.getRow(d, !0);
          return p.getIsAllParentsExpanded() ? p : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (r ?? []).map((d) => i.find((p) => p.id === d))
      )).filter(Boolean).map((d) => ({
        ...d,
        position: l
      }));
    }, t.getTopRows = Te(() => [t.getRowModel().rows, t.getState().rowPinning.top], (i, r) => t._getPinnedRows(i, r, "top"), Me(t.options, "debugRows")), t.getBottomRows = Te(() => [t.getRowModel().rows, t.getState().rowPinning.bottom], (i, r) => t._getPinnedRows(i, r, "bottom"), Me(t.options, "debugRows")), t.getCenterRows = Te(() => [t.getRowModel().rows, t.getState().rowPinning.top, t.getState().rowPinning.bottom], (i, r, l) => {
      const s = /* @__PURE__ */ new Set([...r ?? [], ...l ?? []]);
      return i.filter((u) => !s.has(u.id));
    }, Me(t.options, "debugRows"));
  }
}, Nz = {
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
        ym(s, u.id, l, !0, t);
      }), s;
    }), t.getPreSelectedRowModel = () => t.getCoreRowModel(), t.getSelectedRowModel = Te(() => [t.getState().rowSelection, t.getCoreRowModel()], (i, r) => Object.keys(i).length ? Np(t, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, Me(t.options, "debugTable")), t.getFilteredSelectedRowModel = Te(() => [t.getState().rowSelection, t.getFilteredRowModel()], (i, r) => Object.keys(i).length ? Np(t, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, Me(t.options, "debugTable")), t.getGroupedSelectedRowModel = Te(() => [t.getState().rowSelection, t.getSortedRowModel()], (i, r) => Object.keys(i).length ? Np(t, r) : {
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
        var d;
        if (r = typeof r < "u" ? r : !s, t.getCanSelect() && s === r)
          return u;
        const p = {
          ...u
        };
        return ym(p, t.id, r, (d = l == null ? void 0 : l.selectChildren) != null ? d : !0, i), p;
      });
    }, t.getIsSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return Og(t, r);
    }, t.getIsSomeSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return xm(t, r) === "some";
    }, t.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return xm(t, r) === "all";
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
}, ym = (t, i, r, l, s) => {
  var u;
  const d = s.getRow(i, !0);
  r ? (d.getCanMultiSelect() || Object.keys(t).forEach((p) => delete t[p]), d.getCanSelect() && (t[i] = !0)) : delete t[i], l && (u = d.subRows) != null && u.length && d.getCanSelectSubRows() && d.subRows.forEach((p) => ym(t, p.id, r, l, s));
};
function Np(t, i) {
  const r = t.getState().rowSelection, l = [], s = {}, u = function(d, p) {
    return d.map((g) => {
      var b;
      const C = Og(g, r);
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
function Og(t, i) {
  var r;
  return (r = i[t.id]) != null ? r : !1;
}
function xm(t, i, r) {
  var l;
  if (!((l = t.subRows) != null && l.length)) return !1;
  let s = !0, u = !1;
  return t.subRows.forEach((d) => {
    if (!(u && !s) && (d.getCanSelect() && (Og(d, i) ? u = !0 : s = !1), d.subRows && d.subRows.length)) {
      const p = xm(d, i);
      p === "all" ? u = !0 : (p === "some" && (u = !0), s = !1);
    }
  }), s ? "all" : u ? "some" : !1;
}
const bm = /([0-9]+)/gm, jz = (t, i, r) => Xw($o(t.getValue(r)).toLowerCase(), $o(i.getValue(r)).toLowerCase()), Pz = (t, i, r) => Xw($o(t.getValue(r)), $o(i.getValue(r))), zz = (t, i, r) => Dg($o(t.getValue(r)).toLowerCase(), $o(i.getValue(r)).toLowerCase()), $z = (t, i, r) => Dg($o(t.getValue(r)), $o(i.getValue(r))), Iz = (t, i, r) => {
  const l = t.getValue(r), s = i.getValue(r);
  return l > s ? 1 : l < s ? -1 : 0;
}, Uz = (t, i, r) => Dg(t.getValue(r), i.getValue(r));
function Dg(t, i) {
  return t === i ? 0 : t > i ? 1 : -1;
}
function $o(t) {
  return typeof t == "number" ? isNaN(t) || t === 1 / 0 || t === -1 / 0 ? "" : String(t) : typeof t == "string" ? t : "";
}
function Xw(t, i) {
  const r = t.split(bm).filter(Boolean), l = i.split(bm).filter(Boolean);
  for (; r.length && l.length; ) {
    const s = r.shift(), u = l.shift(), d = parseInt(s, 10), p = parseInt(u, 10), g = [d, p].sort();
    if (isNaN(g[0])) {
      if (s > u)
        return 1;
      if (u > s)
        return -1;
      continue;
    }
    if (isNaN(g[1]))
      return isNaN(d) ? -1 : 1;
    if (d > p)
      return 1;
    if (p > d)
      return -1;
  }
  return r.length - l.length;
}
const Ca = {
  alphanumeric: jz,
  alphanumericCaseSensitive: Pz,
  text: zz,
  textCaseSensitive: $z,
  datetime: Iz,
  basic: Uz
}, kz = {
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
          return Ca.datetime;
        if (typeof u == "string" && (l = !0, u.split(bm).length > 1))
          return Ca.alphanumeric;
      }
      return l ? Ca.text : Ca.basic;
    }, t.getAutoSortDir = () => {
      const r = i.getFilteredRowModel().flatRows[0];
      return typeof (r == null ? void 0 : r.getValue(t.id)) == "string" ? "asc" : "desc";
    }, t.getSortingFn = () => {
      var r, l;
      if (!t)
        throw new Error();
      return yu(t.columnDef.sortingFn) ? t.columnDef.sortingFn : t.columnDef.sortingFn === "auto" ? t.getAutoSortingFn() : (r = (l = i.options.sortingFns) == null ? void 0 : l[t.columnDef.sortingFn]) != null ? r : Ca[t.columnDef.sortingFn];
    }, t.toggleSorting = (r, l) => {
      const s = t.getNextSortingOrder(), u = typeof r < "u" && r !== null;
      i.setSorting((d) => {
        const p = d == null ? void 0 : d.find((_) => _.id === t.id), g = d == null ? void 0 : d.findIndex((_) => _.id === t.id);
        let b = [], C, v = u ? r : s === "desc";
        if (d != null && d.length && t.getCanMultiSort() && l ? p ? C = "toggle" : C = "add" : d != null && d.length && g !== d.length - 1 ? C = "replace" : p ? C = "toggle" : C = "replace", C === "toggle" && (u || s || (C = "remove")), C === "add") {
          var y;
          b = [...d, {
            id: t.id,
            desc: v
          }], b.splice(0, b.length - ((y = i.options.maxMultiSortColCount) != null ? y : Number.MAX_SAFE_INTEGER));
        } else C === "toggle" ? b = d.map((_) => _.id === t.id ? {
          ..._,
          desc: v
        } : _) : C === "remove" ? b = d.filter((_) => _.id !== t.id) : b = [{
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
      const u = t.getFirstSortDir(), d = t.getIsSorted();
      return d ? d !== u && ((l = i.options.enableSortingRemoval) == null || l) && // If enableSortRemove, enable in general
      (!(r && (s = i.options.enableMultiRemove) != null) || s) ? !1 : d === "desc" ? "asc" : "desc" : u;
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
}, Hz = [
  lz,
  Ez,
  Sz,
  Cz,
  sz,
  cz,
  Tz,
  //depends on ColumnFaceting
  Mz,
  //depends on ColumnFiltering
  kz,
  xz,
  //depends on RowSorting
  Oz,
  Dz,
  Az,
  Nz,
  wz
];
function Lz(t) {
  var i, r;
  const l = [...Hz, ...(i = t._features) != null ? i : []];
  let s = {
    _features: l
  };
  const u = s._features.reduce((y, _) => Object.assign(y, _.getDefaultOptions == null ? void 0 : _.getDefaultOptions(s)), {}), d = (y) => s.options.mergeOptions ? s.options.mergeOptions(u, y) : {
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
      s.options = d(_);
    },
    getState: () => s.options.state,
    setState: (y) => {
      s.options.onStateChange == null || s.options.onStateChange(y);
    },
    _getRowId: (y, _, R) => {
      var S;
      return (S = s.options.getRowId == null ? void 0 : s.options.getRowId(y, _, R)) != null ? S : `${R ? [R.id, _].join(".") : _}`;
    },
    getCoreRowModel: () => (s._getCoreRowModel || (s._getCoreRowModel = s.options.getCoreRowModel(s)), s._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => s.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (y, _) => {
      let R = (_ ? s.getPrePaginationRowModel() : s.getRowModel()).rowsById[y];
      if (!R && (R = s.getCoreRowModel().rowsById[y], !R))
        throw new Error();
      return R;
    },
    _getDefaultColumnDef: Te(() => [s.options.defaultColumn], (y) => {
      var _;
      return y = (_ = y) != null ? _ : {}, {
        header: (R) => {
          const S = R.header.column.columnDef;
          return S.accessorKey ? S.accessorKey : S.accessorFn ? S.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (R) => {
          var S, w;
          return (S = (w = R.renderValue()) == null || w.toString == null ? void 0 : w.toString()) != null ? S : null;
        },
        ...s._features.reduce((R, S) => Object.assign(R, S.getDefaultColumnDef == null ? void 0 : S.getDefaultColumnDef()), {}),
        ...y
      };
    }, Me(t, "debugColumns")),
    _getColumnDefs: () => s.options.columns,
    getAllColumns: Te(() => [s._getColumnDefs()], (y) => {
      const _ = function(R, S, w) {
        return w === void 0 && (w = 0), R.map((T) => {
          const D = rz(s, T, w, S), A = T;
          return D.columns = A.columns ? _(A.columns, D, w + 1) : [], D;
        });
      };
      return _(y);
    }, Me(t, "debugColumns")),
    getAllFlatColumns: Te(() => [s.getAllColumns()], (y) => y.flatMap((_) => _.getFlatColumns()), Me(t, "debugColumns")),
    _getAllFlatColumnsById: Te(() => [s.getAllFlatColumns()], (y) => y.reduce((_, R) => (_[R.id] = R, _), {}), Me(t, "debugColumns")),
    getAllLeafColumns: Te(() => [s.getAllColumns(), s._getOrderColumnsFn()], (y, _) => {
      let R = y.flatMap((S) => S.getLeafColumns());
      return _(R);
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
function Vz() {
  return (t) => Te(() => [t.options.data], (i) => {
    const r = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, l = function(s, u, d) {
      u === void 0 && (u = 0);
      const p = [];
      for (let b = 0; b < s.length; b++) {
        const C = az(t, t._getRowId(s[b], b, d), s[b], b, u, void 0, d == null ? void 0 : d.id);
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
function b0(t, i) {
  return t ? Bz(t) ? /* @__PURE__ */ m.createElement(t, i) : t : null;
}
function Bz(t) {
  return Gz(t) || typeof t == "function" || Fz(t);
}
function Gz(t) {
  return typeof t == "function" && (() => {
    const i = Object.getPrototypeOf(t);
    return i.prototype && i.prototype.isReactComponent;
  })();
}
function Fz(t) {
  return typeof t == "object" && typeof t.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(t.$$typeof.description);
}
function qz(t) {
  const i = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...t
  }, [r] = m.useState(() => ({
    current: Lz(i)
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
    onStateChange: (d) => {
      s(d), t.onStateChange == null || t.onStateChange(d);
    }
  })), r.current;
}
const Kz = {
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
}, Yz = {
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
}, Xz = {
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
}, Zz = { "en-US": Kz, "zh-CN": Xz, "ja-JP": Yz };
function Qz(t) {
  const i = t.trim().toLowerCase();
  return i === "zh" || i.startsWith("zh-") ? "zh-CN" : i === "ja" || i.startsWith("ja-") ? "ja-JP" : "en-US";
}
function Jz(t) {
  const i = Qz(t), r = Zz[i], l = new Intl.NumberFormat(i);
  return {
    locale: i,
    text(s, u = {}) {
      return Object.entries(u).reduce((d, [p, g]) => d.replaceAll(`{${p}}`, String(g)), r[s]);
    },
    number(s) {
      return l.format(s);
    }
  };
}
function Wz({ host: t, area: i }) {
  const r = m.useMemo(() => Jz(t.locale), [t.locale]), [l, s] = m.useState({ items: [] }), [u, d] = m.useState(!0), [p, g] = m.useState(!1), [b, C] = m.useState(0), [v, y] = m.useState(0), [_, R] = m.useState([""]), [S, w] = m.useState(20), [T, D] = m.useState(""), [A, O] = m.useState(""), [N, z] = m.useState(""), $ = !!(T.trim() || A || N);
  function G() {
    D(""), O(""), z("");
  }
  const [ee, ne] = m.useState(), le = r.locale === "zh-CN", ae = i !== "catalog", ge = Vc(t, i === "routes" ? "catalog" : i, b), ye = (ie) => t.hasCapability(No[ie]) && (!t.availablePages || t.availablePages.includes("/models/" + ie)), he = ye("connections") ? "connections" : "pricing", [q, oe] = m.useState({}), W = m.useRef(/* @__PURE__ */ new Set());
  m.useEffect(() => () => {
    for (const ie of W.current) ie.abort();
  }, [t]);
  async function K(ie) {
    const Ae = zt(ie), ot = new AbortController();
    W.current.add(ot), oe((hn) => ({ ...hn, [Ae]: { message: le ? "检测中…" : "Checking…" } }));
    try {
      await Om(t, ie, void 0, ot.signal), ot.signal.aborted || oe((hn) => ({ ...hn, [Ae]: { message: le ? "模型列表可读取" : "Discovery OK", time: (/* @__PURE__ */ new Date()).toLocaleTimeString(r.locale), ok: !0 } }));
    } catch (hn) {
      ot.signal.aborted || oe((ko) => ({ ...ko, [Ae]: { message: N0(hn, le), time: (/* @__PURE__ */ new Date()).toLocaleTimeString(r.locale), ok: !1 } }));
    } finally {
      W.current.delete(ot);
    }
  }
  const [Z, me] = m.useState(), [ue, _e] = m.useState(), [j, F] = m.useState(!1), [Y, re] = m.useState(), [Se, be] = m.useState(), [ce, se] = m.useState({});
  async function de(ie) {
    _e({ kind: "routes", value: ie }), se((Ae) => {
      var ot;
      return { ...Ae, [ie.routeKey]: { loading: !0, result: (ot = Ae[ie.routeKey]) == null ? void 0 : ot.result } };
    });
    try {
      const Ae = await uT(t, ie.routeKey);
      se((ot) => ({ ...ot, [ie.routeKey]: { loading: !1, result: Ae } }));
    } catch {
      se((Ae) => ({ ...Ae, [ie.routeKey]: { loading: !1, error: !0 } }));
    }
  }
  m.useEffect(() => {
    const ie = new AbortController();
    return d(!0), g(!1), e3(t, i, _[v] || void 0, ie.signal, S).then((Ae) => {
      ie.signal.aborted || s(Ae);
    }).catch(() => {
      ie.signal.aborted || g(!0);
    }).finally(() => {
      ie.signal.aborted || d(!1);
    }), () => ie.abort();
  }, [t, i, v, _, S, b]);
  const H = m.useMemo(() => {
    const ie = T.trim().toLowerCase();
    return l.items.filter((Ae) => {
      const ot = ie === "" || f3(Ae).includes(ie) || Ae.kind === "pricing" && kp(ge.routes ?? [], Ae.value).some((Ga) => Ga.toLowerCase().includes(ie)), hn = A === "" || Sm(Ae) === A, ko = !N || Ae.kind === "catalog" && Ae.value.protocol === N;
      return ot && hn && ko;
    });
  }, [T, l.items, A, N, ge]), J = Array.from(new Set(l.items.flatMap((ie) => ie.kind === "catalog" ? [ie.value.protocol] : []))), te = l.items.filter((ie) => ["revoked", "retired", "disabled"].includes(Sm(ie))).length, pe = m.useMemo(
    () => n3(i, r, ge, q, K, t, _e, be, (ie) => {
      re(ie), F(!0);
    }, de, (ie) => me({ connection: ie }), t.hasCapability("model.invoke") ? ne : void 0),
    [i, r, t, q, ge]
  ), we = qz({ data: H, columns: pe, getCoreRowModel: Vz() }), Ee = t3(i, r), ft = { catalog: "emptyCatalog", connections: "emptyConnections", pricing: "emptyPricing", routes: "emptyRoutes" };
  function It() {
    F(!1), re(void 0), be(void 0), _e(void 0), C((ie) => ie + 1);
  }
  function Lt(ie) {
    w(ie), y(0), R([""]);
  }
  function ze() {
    l.nextCursor && (R((ie) => [...ie.slice(0, v + 1), l.nextCursor ?? ""]), y((ie) => ie + 1));
  }
  return /* @__PURE__ */ h.jsxs("main", { className: "pm-page", children: [
    /* @__PURE__ */ h.jsxs("header", { className: "pm-page-header", children: [
      /* @__PURE__ */ h.jsx("div", { className: "pm-title-block", children: /* @__PURE__ */ h.jsxs("div", { className: "praxis-title", children: [
        /* @__PURE__ */ h.jsx("h1", { children: ae ? r.text("routesTitle") : Ee.title }),
        /* @__PURE__ */ h.jsx("praxis-tip", { label: Ee.title || Ee.boundaryTitle, text: [Ee.description, Ee.boundaryDescription].filter(Boolean).join(`

`) })
      ] }) }),
      /* @__PURE__ */ h.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        i === "connections" && ye("pricing") && /* @__PURE__ */ h.jsx(Ue, { onClick: () => {
          var ie;
          return (ie = t.openModelPage) == null ? void 0 : ie.call(t, "/models/pricing");
        }, children: le ? "计价方案" : "Pricing" }),
        i === "pricing" && ye("connections") && /* @__PURE__ */ h.jsxs(Ue, { variant: "ghost", onClick: () => {
          var ie;
          return (ie = t.openModelPage) == null ? void 0 : ie.call(t, "/models/connections");
        }, children: [
          /* @__PURE__ */ h.jsx(d0, { size: 16 }),
          le ? "返回供应商" : "Providers"
        ] }),
        Ee.action && /* @__PURE__ */ h.jsxs(Ue, { variant: "primary", onClick: () => {
          re(void 0), F(!0);
        }, children: [
          /* @__PURE__ */ h.jsx(_a, { size: 16 }),
          i === "routes" ? le ? "新建模型" : "New model" : Ee.action
        ] })
      ] })
    ] }),
    ae && /* @__PURE__ */ h.jsxs("div", { "data-praxis-tabs": !0, role: "tablist", "aria-label": r.text("routesTitle"), children: [
      ye("routes") && /* @__PURE__ */ h.jsx(Ue, { role: "tab", variant: "ghost", "aria-selected": i === "routes", onClick: () => {
        var ie;
        return (ie = t.openModelPage) == null ? void 0 : ie.call(t, "/models/routes");
      }, children: le ? "模型列表" : "Models" }),
      ye(he) && /* @__PURE__ */ h.jsx(Ue, { role: "tab", variant: "ghost", "aria-selected": i !== "routes", onClick: () => {
        var ie;
        return (ie = t.openModelPage) == null ? void 0 : ie.call(t, "/models/" + he);
      }, children: le ? "模型供应商" : "Providers" })
    ] }),
    i === "pricing" && /* @__PURE__ */ h.jsx("h2", { children: le ? "计价方案" : "Pricing" }),
    ge.failed && /* @__PURE__ */ h.jsxs("p", { role: "alert", children: [
      le ? "关联数据加载失败。" : "Related data unavailable.",
      /* @__PURE__ */ h.jsx(Ue, { variant: "ghost", onClick: () => C((ie) => ie + 1), children: r.text("retry") })
    ] }),
    /* @__PURE__ */ h.jsxs("section", { className: "pm-workspace", "data-area": i, "aria-busy": u, children: [
      !p && !u && i !== "catalog" && /* @__PURE__ */ h.jsxs("div", { className: "pm-summary", "aria-label": r.text("total"), children: [
        /* @__PURE__ */ h.jsx(zp, { label: r.text("total"), value: l.items.length }),
        /* @__PURE__ */ h.jsx(zp, { label: r.text(i === "connections" ? "active" : "published"), value: l.items.length - te, tone: "success" }),
        /* @__PURE__ */ h.jsx(zp, { label: r.text(i === "connections" ? "revoked" : i === "pricing" ? "retired" : "disabled"), value: te, tone: te > 0 ? "warning" : void 0 })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "pm-toolbar", children: [
        /* @__PURE__ */ h.jsxs("label", { className: "pm-search", children: [
          /* @__PURE__ */ h.jsx("span", { className: "pm-sr-only", children: r.text("search") }),
          /* @__PURE__ */ h.jsx(zP, { size: 16, "aria-hidden": "true" }),
          /* @__PURE__ */ h.jsx(mn, { type: "search", value: T, onChange: (ie) => D(ie.target.value), placeholder: Ee.searchPlaceholder })
        ] }),
        i === "catalog" && /* @__PURE__ */ h.jsx(
          jn,
          {
            "aria-label": r.text("protocol"),
            value: N,
            onChange: (ie) => z(ie.target.value),
            options: [{ value: "", label: r.text("allProtocols") }, ...J.map((ie) => ({ value: ie, label: Aa(ie) }))]
          }
        ),
        i !== "catalog" ? /* @__PURE__ */ h.jsx(
          jn,
          {
            "aria-label": r.text("status"),
            value: A,
            onChange: (ie) => O(ie.target.value),
            options: [
              { value: "", label: r.text("allStatuses") },
              ...u3(i).map((ie) => ({ value: ie, label: r.text(ie) }))
            ]
          }
        ) : null,
        $ && H.length > 0 && /* @__PURE__ */ h.jsx(Ue, { variant: "ghost", onClick: G, children: r.text("filterReset") }),
        $ && !u && !p && /* @__PURE__ */ h.jsx("span", { role: "status", className: "pm-count", children: r.text("matching", { count: H.length }) })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "pm-table-shell", "data-praxis-records": !0, children: /* @__PURE__ */ h.jsxs("table", { children: [
        /* @__PURE__ */ h.jsx("thead", { children: we.getHeaderGroups().map((ie) => /* @__PURE__ */ h.jsx("tr", { children: ie.headers.map((Ae) => /* @__PURE__ */ h.jsx("th", { "data-column": Ae.column.id, children: b0(Ae.column.columnDef.header, Ae.getContext()) }, Ae.id)) }, ie.id)) }),
        /* @__PURE__ */ h.jsxs("tbody", { children: [
          u ? /* @__PURE__ */ h.jsx($p, { columns: pe.length, text: r.text("loading") }) : null,
          !u && p ? /* @__PURE__ */ h.jsx($p, { columns: pe.length, text: r.text("loadFailed"), action: r.text("retry"), onAction: () => C((ie) => ie + 1) }) : null,
          !u && !p && we.getRowModel().rows.length === 0 ? /* @__PURE__ */ h.jsx($p, { columns: pe.length, text: r.text($ ? "noMatch" : ft[i]), action: $ ? r.text("filterReset") : void 0, onAction: G }) : null,
          !u && !p ? we.getRowModel().rows.map((ie) => /* @__PURE__ */ h.jsx("tr", { onClick: (Ae) => {
            if (!(Ae.target instanceof Element && Ae.target.closest("button,a,input,select,textarea,[role=button]"))) {
              if (ie.original.kind === "routes") {
                re(ie.original.value), F(!0);
                return;
              }
              _e((ot) => ot && _m(ot) === _m(ie.original) && Cm(ot) === Cm(ie.original) ? void 0 : ie.original);
            }
          }, children: ie.getVisibleCells().map((Ae) => /* @__PURE__ */ h.jsx("td", { "data-column": Ae.column.id, "data-label": typeof Ae.column.columnDef.header == "string" ? Ae.column.columnDef.header : void 0, children: b0(Ae.column.columnDef.cell, Ae.getContext()) }, Ae.id)) }, ie.id)) : null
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
                onChange: (ie) => Lt(Number(ie.target.value)),
                options: [
                  { value: "10", label: "10" },
                  { value: "20", label: "20" },
                  { value: "50", label: "50" },
                  { value: "100", label: "100" }
                ]
              }
            )
          ] }),
          /* @__PURE__ */ h.jsxs(Ue, { variant: "ghost", disabled: v === 0 || u, onClick: () => y((ie) => ie - 1), children: [
            /* @__PURE__ */ h.jsx(d0, { size: 16, "aria-hidden": "true" }),
            r.text("previous")
          ] }),
          /* @__PURE__ */ h.jsxs(Ue, { variant: "ghost", disabled: !l.nextCursor || u, onClick: ze, children: [
            r.text("next"),
            /* @__PURE__ */ h.jsx(DP, { size: 16, "aria-hidden": "true" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ h.jsx(
      o3,
      {
        item: ue,
        t: r,
        probeState: (ue == null ? void 0 : ue.kind) === "routes" ? ce[ue.value.routeKey] : void 0,
        onProbe: (ue == null ? void 0 : ue.kind) === "routes" ? () => void de(ue.value) : void 0,
        onOpenChange: (ie) => {
          ie || _e(void 0);
        },
        onSync: kw(t) && (ue == null ? void 0 : ue.kind) === "connections" && ue.value.status === "active" ? () => {
          me({ connection: ue.value }), _e(void 0);
        } : void 0,
        onDanger: be
      }
    ),
    ee && /* @__PURE__ */ h.jsx(qP, { route: ee, host: t, t: r, close: () => ne(void 0) }),
    Z && /* @__PURE__ */ h.jsx(tz, { host: t, source: Z, t: r, close: () => {
      me(void 0), C((ie) => ie + 1);
    } }),
    /* @__PURE__ */ h.jsx(
      r3,
      {
        area: i,
        open: j,
        initialRoute: Y,
        host: t,
        t: r,
        onOpenChange: (ie) => {
          F(ie), ie || re(void 0);
        },
        onComplete: It
      }
    ),
    /* @__PURE__ */ h.jsx(c3, { target: Se, host: t, t: r, onOpenChange: (ie) => {
      ie || be(void 0);
    }, onComplete: It })
  ] });
}
async function e3(t, i, r, l, s) {
  let u;
  switch (i) {
    case "catalog":
      u = await _0(t, r, l, s);
      break;
    case "connections":
      u = await Zc(t, r, l, s);
      break;
    case "pricing":
      u = await Em(t, r, l, s);
      break;
    case "routes":
      u = await Tm(t, r, l, s);
      break;
  }
  return { items: u.items.map((d) => ({ kind: i, value: d })), ...u.nextCursor ? { nextCursor: u.nextCursor } : {} };
}
function t3(t, i) {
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
function n3(t, i, r, l, s, u, d, p, g, b, C, v) {
  const y = (S, w) => /* @__PURE__ */ h.jsx(p0, { onClick: () => d(S), children: /* @__PURE__ */ h.jsx("strong", { children: w }) }), _ = i.locale === "zh-CN", R = {
    id: "actions",
    header: i.text("actions"),
    cell: ({ row: S }) => {
      var D;
      const w = S.original, T = [];
      return w.kind === "connections" ? (T.push({ key: "check", label: _ ? "检测连接" : "Check connection", disabled: w.value.status !== "active" || ((D = l[zt(w.value)]) == null ? void 0 : D.ok) === void 0 && !!l[zt(w.value)], onClick: () => s(w.value) }), kw(u) && T.push({ key: "sync", label: i.text("batchSync"), disabled: w.value.status !== "active", onClick: () => C(w.value) }), T.push({ key: "revoke", label: i.text("revoke"), variant: "danger", disabled: w.value.status !== "active", onClick: () => p(w) })) : w.kind === "pricing" ? T.push({ key: "retire", label: i.text("retire"), variant: "danger", disabled: w.value.status !== "published", onClick: () => p(w) }) : w.kind === "routes" && (T.push({ key: "edit", label: _ ? "管理" : "Manage", onClick: () => g(w.value) }), v && w.value.status === "published" && T.push({ key: "playground", label: _ ? "试用" : "Playground", onClick: () => v(w.value) }), T.push(
        { key: "probe", label: i.text("probeRoute"), disabled: w.value.status !== "published", onClick: () => b(w.value) },
        { key: "disable", label: i.text("disable"), variant: "danger", disabled: w.value.status !== "published", onClick: () => p(w) }
      )), /* @__PURE__ */ h.jsx(BP, { moreLabel: i.text("moreActions"), actions: T });
    }
  };
  return t === "catalog" ? [
    { id: "route", header: i.text("routeKey"), cell: ({ row: S }) => y(S.original, S.original.kind === "catalog" ? S.original.value.routeKey : "") },
    { id: "model", header: i.text("model"), cell: ({ row: S }) => S.original.kind === "catalog" ? /* @__PURE__ */ h.jsx(yt, { children: S.original.value.model }) : null },
    { id: "protocol", header: i.text("protocol"), cell: ({ row: S }) => S.original.kind === "catalog" ? Aa(S.original.value.protocol) : null },
    { id: "limit", header: i.text("maxOutputTokens"), cell: ({ row: S }) => S.original.kind === "catalog" ? i.number(S.original.value.maxOutputTokens) : null }
  ] : t === "connections" ? [
    { id: "connection", header: i.text("connectionKey"), cell: ({ row: S }) => S.original.kind === "connections" ? /* @__PURE__ */ h.jsxs("span", { className: "pm-versioned", children: [
      y(S.original, S.original.value.connectionKey),
      /* @__PURE__ */ h.jsx(kc, { status: S.original.value.status, t: i })
    ] }) : null },
    { id: "provider", header: i.text("provider"), cell: ({ row: S }) => S.original.kind === "connections" ? /* @__PURE__ */ h.jsxs("span", { className: "pm-versioned", children: [
      S.original.value.provider,
      /* @__PURE__ */ h.jsx("small", { children: Zw(S.original.value.authScheme, i) })
    ] }) : null },
    { id: "upstream", header: i.text("upstream"), cell: ({ row: S }) => S.original.kind === "connections" ? /* @__PURE__ */ h.jsx("span", { className: "pm-domain", title: wm(S.original.value.upstream), children: wm(S.original.value.upstream) }) : null },
    ...u.hasCapability(No.routes) ? [{ id: "count", header: _ ? "路由使用的模型" : "Models", cell: ({ row: S }) => S.original.kind === "connections" && r.routes ? kp(r.routes, S.original.value).length : "—" }] : [],
    { id: "health", header: _ ? "连接检测" : "Connection check", cell: ({ row: S }) => {
      if (S.original.kind !== "connections" || S.original.value.status !== "active") return "—";
      const w = l[zt(S.original.value)];
      return w ? /* @__PURE__ */ h.jsxs("span", { role: "status", className: "pm-check", "data-ok": w.ok, title: w.message, children: [
        w.ok === !1 ? _ ? "检测失败" : "Failed" : w.message,
        /* @__PURE__ */ h.jsx("small", { children: w.time }),
        w.ok === !1 && /* @__PURE__ */ h.jsx("small", { children: w.message })
      ] }) : _ ? "未检测" : "Unchecked";
    } },
    R
  ] : t === "pricing" ? [
    { id: "pricing", header: i.text("pricingRevision"), cell: ({ row: S }) => y(S.original, S.original.kind === "pricing" ? S.original.value.pricingRevision : "") },
    ...u.hasCapability(No.routes) ? [{ id: "linked", header: _ ? "关联模型" : "Models", cell: ({ row: S }) => S.original.kind === "pricing" && r.routes ? kp(r.routes, S.original.value).join("、") || (_ ? "未关联" : "Unassigned") : "—" }] : [],
    { id: "currency", header: i.text("currency"), cell: ({ row: S }) => S.original.kind === "pricing" ? S.original.value.currency : null },
    { id: "input", header: i.text("inputPrice"), cell: ({ row: S }) => S.original.kind === "pricing" ? ai(S.original.value.inputProviderMicrosPerMillion, i) : null },
    { id: "output", header: i.text("outputPrice"), cell: ({ row: S }) => S.original.kind === "pricing" ? ai(S.original.value.outputProviderMicrosPerMillion, i) : null },
    { id: "status", header: i.text("status"), cell: ({ row: S }) => S.original.kind === "pricing" ? /* @__PURE__ */ h.jsx(kc, { status: S.original.value.status, t: i }) : null },
    R
  ] : [
    { id: "route", header: _ ? "模型名称（Agent 调用）" : "Model name (Agent)", cell: ({ row: S }) => {
      const w = S.original;
      return w.kind === "routes" ? /* @__PURE__ */ h.jsx(p0, { onClick: () => g(w.value), children: w.value.routeKey }) : null;
    } },
    { id: "connection", header: _ ? "供应商连接 · 模型" : "Provider connection · model", cell: ({ row: S }) => {
      var D;
      const w = S.original;
      if (w.kind !== "routes") return null;
      const T = w.value.routingPolicy;
      return (T == null ? void 0 : T.strategy) === "weighted" ? (D = T.targets) == null ? void 0 : D.map((A, O) => /* @__PURE__ */ h.jsxs("div", { children: [
        A.connectionKey,
        " · ",
        A.upstreamModel,
        " (",
        A.weight,
        "%)"
      ] }, O)) : /* @__PURE__ */ h.jsxs("span", { children: [
        w.value.connectionKey,
        " · ",
        w.value.upstreamModel
      ] });
    } },
    { id: "strategy", header: i.text("routingStrategy"), cell: ({ row: S }) => S.original.kind === "routes" ? /* @__PURE__ */ h.jsx(i3, { policy: S.original.value.routingPolicy, t: i }) : null },
    { id: "audience", header: _ ? "使用范围" : "Access", cell: ({ row: S }) => {
      var D, A;
      if (S.original.kind !== "routes") return null;
      const w = ((A = (D = S.original.value.routingPolicy) == null ? void 0 : D.accessRules) == null ? void 0 : A.filter((O) => O.status !== "disabled")) ?? [], T = { all: "全体成员", organization: "部门", user: "成员", role: "角色" };
      return w.map((O) => (O.effect === "deny" ? _ ? "拒绝 " : "Deny " : "") + (_ ? T[O.scopeType] : O.scopeType) + (O.scopeId ? " · " + O.scopeId : "")).join("、") || (_ ? "未授权" : "No access");
    } },
    { id: "status", header: i.text("status"), cell: ({ row: S }) => S.original.kind === "routes" ? /* @__PURE__ */ h.jsx(kc, { status: S.original.value.status, t: i }) : null },
    R
  ];
}
function i3({ policy: t, t: i }) {
  var u, d, p;
  const r = (t == null ? void 0 : t.strategy) === "weighted" ? ((u = t.targets) == null ? void 0 : u.length) ?? 0 : 0, l = ((d = t == null ? void 0 : t.fallbacks) == null ? void 0 : d.length) ?? 0, s = ((p = t == null ? void 0 : t.overrides) == null ? void 0 : p.length) ?? 0;
  return r === 0 && l === 0 && s === 0 ? /* @__PURE__ */ h.jsx(Mo, { tone: "neutral", children: i.text("routingDirectBadge") }) : /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-badges", children: [
    (t == null ? void 0 : t.strategy) === "low_cost" || (t == null ? void 0 : t.strategy) === "low_latency" ? /* @__PURE__ */ h.jsx(Mo, { tone: "success", children: t.strategy === "low_cost" ? "低成本优先" : "低延迟优先" }) : null,
    r > 0 ? /* @__PURE__ */ h.jsx(Mo, { tone: "success", children: i.text("routingWeightedBadge", { count: r }) }) : null,
    l > 0 ? /* @__PURE__ */ h.jsx(Mo, { tone: "warning", children: i.text("routingFallbackBadge", { count: l }) }) : null,
    s > 0 ? /* @__PURE__ */ h.jsx(Mo, { tone: "neutral", children: i.text("routingOverrideBadge", { count: s }) }) : null
  ] });
}
function o3({
  item: t,
  t: i,
  probeState: r,
  onProbe: l,
  onSync: s,
  onOpenChange: u,
  onDanger: d
}) {
  const [p, g] = m.useState(!1);
  if (!t) return null;
  const b = d3(t, i), C = t.kind === "connections" ? t.value.status === "active" : t.kind === "pricing" || t.kind === "routes" ? t.value.status === "published" : !1, v = () => {
    var R;
    if (t.kind !== "routes") return;
    const _ = `curl -X POST "${typeof window < "u" ? window.location.origin : "http://127.0.0.1:31800"}/api/llm/routes/${t.value.routeKey}/v1/chat/completions" \\
  -H "Authorization: Bearer <YOUR_TOKEN>" \\
  -H "Content-Type: application/json" \\
  -d '{"model":"${t.value.routeKey}","messages":[{"role":"user","content":"Hello"}]}'`;
    (R = navigator.clipboard) == null || R.writeText(_).then(() => {
      g(!0), window.setTimeout(() => g(!1), 1800);
    });
  };
  return /* @__PURE__ */ h.jsxs(VP, { open: !0, title: _m(t), description: i.text("detailsDescription"), collapseLabel: i.text("collapse"), onClose: () => u(!1), children: [
    /* @__PURE__ */ h.jsxs("div", { className: "pm-detail-status", children: [
      /* @__PURE__ */ h.jsx(kc, { status: Sm(t), t: i }),
      /* @__PURE__ */ h.jsxs("span", { children: [
        i.text("revision"),
        ": ",
        Cm(t)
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
    C ? /* @__PURE__ */ h.jsx("div", { className: "pm-drawer-actions", children: /* @__PURE__ */ h.jsx(Ue, { variant: "danger", onClick: () => d(t), children: p3(t, i) }) }) : null
  ] });
}
function r3({ area: t, open: i, initialRoute: r, host: l, t: s, onOpenChange: u, onComplete: d }) {
  return t === "catalog" ? null : t === "connections" ? /* @__PURE__ */ h.jsx(l3, { open: i, host: l, t: s, onOpenChange: u, onComplete: d }) : t === "pricing" ? /* @__PURE__ */ h.jsx(a3, { open: i, host: l, t: s, onOpenChange: u, onComplete: d }) : i && /* @__PURE__ */ h.jsx(s3, { open: i, initialRoute: r, host: l, t: s, onOpenChange: u, onComplete: d });
}
const jp = [
  { label: "OpenAI", provider: "openai", upstream: "https://api.openai.com", authScheme: "bearer", connectionKey: "openai-main" },
  { label: "Anthropic", provider: "anthropic", upstream: "https://api.anthropic.com", authScheme: "x_api_key", connectionKey: "anthropic-main" },
  { label: "Google Gemini", provider: "google", upstream: "https://generativelanguage.googleapis.com", authScheme: "bearer", connectionKey: "gemini-main" },
  { label: "DeepSeek", provider: "deepseek", upstream: "https://api.deepseek.com", authScheme: "bearer", connectionKey: "deepseek-main" },
  { label: "OpenRouter", provider: "openrouter", upstream: "https://openrouter.ai", authScheme: "bearer", connectionKey: "openrouter-main" },
  { label: "通义千问", provider: "qwen", upstream: "https://dashscope.aliyuncs.com", authScheme: "bearer", connectionKey: "qwen-main" }
];
function l3({ open: t, host: i, t: r, onOpenChange: l, onComplete: s }) {
  var le, ae, ge, ye, he, q, oe, W;
  const u = !!i.provisionSecretGrant, d = { connectionKey: "", connectionRevision: "v1", provider: "", upstream: "", credentialSecretId: "", credentialGrantId: "", credentialPurpose: "native_model_provider", authScheme: "bearer" }, p = pl.useId(), g = u, [b, C] = m.useState(u ? "quick" : "existing"), [v, y] = m.useState(d), [_, R] = m.useState(""), S = m.useRef(null), [w, T] = m.useState(""), [D, A] = m.useState(!1), [O, N] = m.useState(), z = xu();
  m.useEffect(() => {
    t || (S.current = null, T(""), y(d), R(""), N(void 0), z.reset());
  }, [t]);
  const $ = m.useRef(null);
  m.useEffect(() => (N(void 0), A(!1), () => {
    var K;
    return (K = $.current) == null ? void 0 : K.abort();
  }), [t, _, b, v.provider, v.upstream, v.authScheme, v.authHeaderName]);
  async function G(K) {
    if (!v.upstream.trim() || !_.trim() || D) return;
    const Z = new AbortController();
    $.current = Z, A(!0);
    const me = performance.now();
    try {
      const ue = await Om(i, v, _.trim(), Z.signal, K);
      if (Z.signal.aborted) return;
      const _e = Math.round(performance.now() - me), j = [.../* @__PURE__ */ new Set([...K ? (O == null ? void 0 : O.models) ?? [] : [], ...ue.models])];
      N({ ok: !0, models: j, next: ue.next, text: j.length || ue.next ? `已加载 ${j.length} 个模型（本页 ${_e}ms）` : "连接成功，当前凭据没有可用模型。" });
    } catch (ue) {
      if (Z.signal.aborted) return;
      const _e = ue instanceof Rt ? ue.status : 0;
      N({ ok: !1, text: _e === 422 ? "凭据无效或无权读取模型，请检查 API Key 和权限。" : _e === 400 ? "请检查供应商、认证方式和上游 HTTPS 地址。" : _e === 403 ? "没有管理供应商连接的权限。" : "模型列表加载失败，请稍后重试。", models: K ? O == null ? void 0 : O.models : void 0, next: K });
    } finally {
      Z.signal.aborted || A(!1);
    }
  }
  const ee = (K, Z) => y((me) => ({ ...me, [K]: Z }));
  async function ne(K) {
    var ue;
    K.preventDefault();
    const Z = v.authScheme !== "custom_header" ? !v.authHeaderName : M0(v.authHeaderName);
    if (!it(v.connectionKey) || !it(v.connectionRevision) || !it(v.provider) || !O0(v.upstream) || !Z) {
      z.markInvalid();
      return;
    }
    if (D) return;
    if (i.provisionSecretGrant) {
      if (b === "existing" && !it(v.credentialSecretId)) {
        z.markInvalid();
        return;
      }
      if (b === "quick" && !_.trim() && !((ue = S.current) != null && ue.savedSecretId)) {
        z.markInvalid();
        return;
      }
      await z.run(async () => {
        const _e = S.current ?? (S.current = { id: crypto.randomUUID() });
        b === "existing" && (_e.savedSecretId = v.credentialSecretId);
        const j = await ST(v);
        _e.refs || T(r.text(_e.savedSecretId ? "setupGrant" : "setupSecret"));
        const F = _e.refs ?? await i.provisionSecretGrant({
          setupId: _e.id,
          savedSecretId: _e.savedSecretId,
          onSecretCreated: (re) => {
            _e.savedSecretId = re, R(""), T(r.text("setupGrant"));
          },
          name: `llm-${v.connectionKey}`,
          kind: "provider_api_key",
          secretValue: b === "quick" ? _.trim() : "",
          purpose: "model_discovery",
          connectionKey: v.connectionKey,
          connectionRevision: j,
          routeKey: v.connectionKey,
          routeRevision: j
        });
        _e.refs = F, R(""), T(r.text("setupConnection"));
        const Y = {
          ...v,
          credentialSecretId: F.secretId,
          credentialGrantId: F.grantId,
          ...v.authScheme === "custom_header" ? {} : { authHeaderName: void 0 }
        };
        await ab(i, Y, void 0, _e.id);
      }, s);
      return;
    }
    if (!it(v.credentialSecretId) || !it(v.credentialGrantId)) {
      z.markInvalid();
      return;
    }
    const me = { ...v, ...v.authScheme === "custom_header" ? {} : { authHeaderName: void 0 } };
    await z.run(() => ab(i, me), s);
  }
  return /* @__PURE__ */ h.jsx(Va, { open: t, onOpenChange: (K) => {
    z.loading || l(K);
  }, children: /* @__PURE__ */ h.jsx(Ba, { title: r.text("connectionDialogTitle"), description: r.text("connectionDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ h.jsxs("form", { className: "pm-form pm-connect", onSubmit: ne, children: [
    /* @__PURE__ */ h.jsxs("div", { inert: !!w, style: { display: "contents" }, children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pm-form-grid", children: [
        /* @__PURE__ */ h.jsx(tt, { label: r.text("provider"), children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
          label: r.text("provider"),
          value: v.provider,
          custom: !0,
          required: !0,
          load: async (K) => {
            const Z = jp.map((ue) => ({ value: ue.provider, label: ue.label })), me = await D0(i, "providers", K).catch(() => []);
            return [...Z, ...me.filter((ue) => !Z.some((_e) => _e.value === ue.value))];
          },
          onPick: (K) => {
            if (K === v.provider) return;
            const Z = jp.find((ue) => ue.provider === K), me = jp.find((ue) => ue.provider === v.provider);
            R(""), S.current = null, y((ue) => ({
              ...ue,
              provider: K,
              credentialSecretId: "",
              credentialGrantId: "",
              connectionKey: !ue.connectionKey || ue.connectionKey === (me == null ? void 0 : me.connectionKey) ? (Z == null ? void 0 : Z.connectionKey) ?? "" : ue.connectionKey,
              upstream: (Z == null ? void 0 : Z.upstream) ?? (me ? "" : ue.upstream),
              authScheme: (Z == null ? void 0 : Z.authScheme) ?? (me ? "bearer" : ue.authScheme),
              authHeaderName: Z || me ? void 0 : ue.authHeaderName
            }));
          }
        } }) }),
        /* @__PURE__ */ h.jsx(tt, { label: r.text("connectionKey"), children: /* @__PURE__ */ h.jsx(mn, { value: v.connectionKey, onChange: (K) => y({ ...v, connectionKey: K.target.value, credentialGrantId: "" }), required: !0, autoFocus: !0 }) }),
        /* @__PURE__ */ h.jsx(tt, { label: r.text("upstream"), children: /* @__PURE__ */ h.jsx(mn, { type: "url", value: v.upstream, onChange: (K) => {
          R(""), ee("upstream", K.target.value);
        }, placeholder: "https://", required: !0 }) })
      ] }),
      g && /* @__PURE__ */ h.jsx(
        "div",
        {
          className: "pm-mode-tabs",
          role: "tablist",
          "aria-label": r.text("credentialMode"),
          onKeyDown: (K) => {
            var ue;
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(K.key)) return;
            K.preventDefault();
            const me = K.key === "Home" ? "quick" : K.key === "End" || b === "quick" ? "existing" : "quick";
            C(me), (ue = K.currentTarget.querySelector(`[data-mode="${me}"]`)) == null || ue.focus();
          },
          children: ["quick", "existing"].map((K) => /* @__PURE__ */ h.jsx(
            "button",
            {
              type: "button",
              role: "tab",
              "data-mode": K,
              id: `${p}-${K}`,
              "aria-controls": p,
              "aria-selected": b === K,
              tabIndex: b === K ? 0 : -1,
              onClick: () => C(K),
              children: r.text(K === "quick" ? "quickMode" : "existingMode")
            },
            K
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
                /* @__PURE__ */ h.jsx(mn, { "aria-label": r.text("providerApiKey"), type: "password", autoComplete: "new-password", placeholder: "sk-…", value: _, onChange: (K) => R(K.target.value), required: !((le = S.current) != null && le.savedSecretId) }),
                /* @__PURE__ */ h.jsx(Ue, { type: "button", disabled: D || !_.trim() || !v.upstream.trim(), onClick: () => void G(), children: r.text(D ? "testingConnection" : "testConnection") })
              ] }),
              O ? /* @__PURE__ */ h.jsxs("div", { style: { marginTop: "6px", fontSize: "12px", color: O.ok ? "#047857" : "#b45309" }, role: "status", children: [
                /* @__PURE__ */ h.jsx("div", { children: O.text }),
                O.next && /* @__PURE__ */ h.jsx(Ue, { type: "button", disabled: D, onClick: () => void G(O.next), children: "加载更多模型" }),
                (ae = O.models) != null && ae.length ? /* @__PURE__ */ h.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "4px", maxHeight: "200px", overflowY: "auto" }, children: O.models.map((K) => /* @__PURE__ */ h.jsx(yt, { children: K }, K)) }) : null
              ] }) : null
            ] }) : /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
              /* @__PURE__ */ h.jsx(tt, { label: r.text("credentialSecretId"), children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
                label: r.text("credentialSecretId"),
                value: v.credentialSecretId,
                required: !0,
                emptyText: (ge = i.choices) != null && ge.modelSecrets ? r.text("noSecrets") : void 0,
                load: (ye = i.choices) == null ? void 0 : ye.modelSecrets,
                custom: !((he = i.choices) != null && he.modelSecrets),
                onPick: (K) => y((Z) => ({ ...Z, credentialSecretId: K, credentialGrantId: "" }))
              } }) }),
              !u && /* @__PURE__ */ h.jsx(tt, { label: r.text("credentialGrantId"), children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
                label: r.text("credentialGrantId"),
                value: v.credentialGrantId,
                required: !0,
                disabled: !v.credentialSecretId,
                parent: v.credentialSecretId,
                emptyText: (q = i.choices) != null && q.modelGrants ? r.text("noModelGrants") : void 0,
                load: (oe = i.choices) == null ? void 0 : oe.modelGrants,
                custom: !((W = i.choices) != null && W.modelGrants),
                onPick: (K, Z) => y((me) => {
                  var ue, _e;
                  return {
                    ...me,
                    credentialGrantId: K,
                    connectionKey: ((ue = Z == null ? void 0 : Z.meta) == null ? void 0 : ue.connectionKey) ?? me.connectionKey,
                    connectionRevision: ((_e = Z == null ? void 0 : Z.meta) == null ? void 0 : _e.connectionRevision) ?? me.connectionRevision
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
          /* @__PURE__ */ h.jsx(tt, { label: r.text("connectionRevision"), children: /* @__PURE__ */ h.jsx(mn, { value: v.connectionRevision, onChange: (K) => y({ ...v, connectionRevision: K.target.value, credentialGrantId: "" }), required: !0 }) }),
          /* @__PURE__ */ h.jsx(tt, { label: r.text("authScheme"), children: /* @__PURE__ */ h.jsx(jn, { value: v.authScheme, onChange: (K) => y({ ...v, authScheme: K.target.value, authHeaderName: void 0 }), options: [{ value: "bearer", label: r.text("bearer") }, { value: "x_api_key", label: r.text("xApiKey") }, { value: "custom_header", label: r.text("customHeader") }] }) }),
          v.authScheme === "custom_header" ? /* @__PURE__ */ h.jsx(tt, { label: r.text("authHeaderName"), children: /* @__PURE__ */ h.jsx(mn, { value: v.authHeaderName ?? "", onChange: (K) => ee("authHeaderName", K.target.value), required: !0 }) }) : null
        ] })
      ] })
    ] }),
    w && /* @__PURE__ */ h.jsxs("p", { role: "status", children: [
      w,
      " ",
      z.error && r.text("setupRetry")
    ] }),
    /* @__PURE__ */ h.jsx(bu, { mutation: z, t: r }),
    /* @__PURE__ */ h.jsx(Ag, { mutation: z, t: r, onCancel: () => l(!1) })
  ] }) }) });
}
function a3({ open: t, host: i, t: r, onOpenChange: l, onComplete: s }) {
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
  }), [d, p] = m.useState(u), [g, b] = m.useState(["", "", "0", "0"]), [C, v] = m.useState(!1), y = xu();
  m.useEffect(() => {
    t || (p(u), b(["", "", "0", "0"]), v(!1), y.reset());
  }, [t]);
  const _ = (S, w) => {
    v(!1), p((T) => ({ ...T, [S]: w }));
  };
  async function R(S) {
    S.preventDefault();
    const w = { ...d, ...XP(g) }, T = [
      w.inputProviderMicrosPerMillion,
      w.outputProviderMicrosPerMillion,
      w.cacheReadProviderMicrosPerMillion,
      w.cacheWriteProviderMicrosPerMillion,
      d.inputCreditUnitsPerMillion,
      d.outputCreditUnitsPerMillion,
      d.cacheReadCreditUnitsPerMillion,
      d.cacheWriteCreditUnitsPerMillion
    ];
    if (!C || !ja(d.pricingRevision) || !T.every(Qw) || d.outputCreditUnitsPerMillion < 1) {
      y.markInvalid();
      return;
    }
    await y.run(() => lT(i, w), s);
  }
  return /* @__PURE__ */ h.jsx(Va, { open: t, onOpenChange: (S) => {
    y.loading || l(S);
  }, children: /* @__PURE__ */ h.jsx(Ba, { title: r.text("pricingDialogTitle"), description: r.text("pricingDialogDescription"), closeLabel: r.text("close"), children: /* @__PURE__ */ h.jsxs("form", { className: "pm-form", onSubmit: R, children: [
    /* @__PURE__ */ h.jsx(QP, { t: r, rates: g, currency: d.currency, apply: (S) => {
      b(S.rates), v(!1), p({
        ...d,
        pricingRevision: "price-" + S.model + "-" + S.condition + "-" + crypto.randomUUID().slice(0, 8),
        currency: S.currency,
        ...ZP(S.rates, 1e3)
      });
    } }),
    /* @__PURE__ */ h.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ h.jsx(tt, { label: r.text("currency"), children: /* @__PURE__ */ h.jsx(jn, { value: d.currency, onChange: (S) => {
        v(!1), p({ ...d, currency: S.target.value, inputCreditUnitsPerMillion: 0, outputCreditUnitsPerMillion: 0, cacheReadCreditUnitsPerMillion: 0, cacheWriteCreditUnitsPerMillion: 0 });
      }, options: [{ value: "USD", label: r.text("usd") }, { value: "CNY", label: r.text("cny") }] }) }),
      /* @__PURE__ */ h.jsx("h3", { children: r.text("providerRates") }),
      ["inputProviderRate", "outputProviderRate", "cacheReadProviderRate", "cacheWriteProviderRate"].map((S, w) => /* @__PURE__ */ h.jsx(tt, { label: r.text(S), children: /* @__PURE__ */ h.jsx(mn, { value: g[w], required: !0, inputMode: "decimal", onChange: (T) => {
        v(!1), b(g.map((D, A) => A === w ? T.target.value : D));
      } }) }, S)),
      /* @__PURE__ */ h.jsx("h3", { children: r.text("creditRates") }),
      /* @__PURE__ */ h.jsx("p", { style: { gridColumn: "1/-1" }, children: r.locale === "zh-CN" ? "内部额度和供应商成本分别设置。预设美元价格按 1 USD = 1,000 额度建议，切换币种后请重新填写额度。" : "Credit rates are independent of cost. USD presets suggest 1,000 credits per USD." }),
      /* @__PURE__ */ h.jsx(oi, { label: r.text("inputCreditRate"), value: d.inputCreditUnitsPerMillion, onChange: (S) => _("inputCreditUnitsPerMillion", S) }),
      /* @__PURE__ */ h.jsx(oi, { label: r.text("outputCreditRate"), value: d.outputCreditUnitsPerMillion, onChange: (S) => _("outputCreditUnitsPerMillion", S), min: 1 }),
      /* @__PURE__ */ h.jsx(oi, { label: r.text("cacheReadCreditRate"), value: d.cacheReadCreditUnitsPerMillion, onChange: (S) => _("cacheReadCreditUnitsPerMillion", S) }),
      /* @__PURE__ */ h.jsx(oi, { label: r.text("cacheWriteCreditRate"), value: d.cacheWriteCreditUnitsPerMillion, onChange: (S) => _("cacheWriteCreditUnitsPerMillion", S) }),
      /* @__PURE__ */ h.jsxs("details", { style: { gridColumn: "1 / -1" }, children: [
        /* @__PURE__ */ h.jsx("summary", { style: { cursor: "pointer", paddingBlock: 8 }, children: i.locale === "zh-CN" ? "高级设置" : i.locale === "ja-JP" ? "詳細設定" : "Advanced settings" }),
        /* @__PURE__ */ h.jsx(tt, { label: r.text("pricingRevision"), children: /* @__PURE__ */ h.jsx(mn, { value: d.pricingRevision, onChange: (S) => _("pricingRevision", S.target.value), required: !0 }) })
      ] })
    ] }),
    /* @__PURE__ */ h.jsxs("label", { children: [
      /* @__PURE__ */ h.jsx(gm, { required: !0, checked: C, onChange: (S) => v(S.target.checked) }),
      " ",
      r.text("priceConfirm")
    ] }),
    /* @__PURE__ */ h.jsx(bu, { mutation: y, t: r }),
    /* @__PURE__ */ h.jsx(Ag, { mutation: y, t: r, onCancel: () => l(!1) })
  ] }) }) });
}
function Pp(t) {
  return `rev-v${t}-${Date.now().toString(36).slice(-4)}`;
}
function jc(t) {
  const { connectionKey: i, connectionRevision: r, upstreamModel: l, pricingRevision: s } = t;
  return { connectionKey: i, connectionRevision: r, upstreamModel: l, pricingRevision: s };
}
function s3({ open: t, initialRoute: i, host: r, t: l, onOpenChange: s, onComplete: u }) {
  var F, Y, re, Se, be, ce, se, de;
  const d = l.locale === "zh-CN", [p, g] = m.useState("basic"), b = JP(r, t), C = Vc(r, "routes", 0), v = (H) => {
    if (!H) return {
      routeKey: "",
      routeRevision: Pp(1),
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
    const { status: J, revision: te, routingPolicy: pe, ...we } = H;
    return {
      ...we,
      routeRevision: Pp(te + 1),
      expectedRevision: te,
      routingPolicy: pe ? {
        strategy: pe.strategy ?? "primary",
        targets: pe.targets ? [...pe.targets] : [],
        fallbacks: pe.fallbacks ? [...pe.fallbacks] : [],
        overrides: pe.overrides ? [...pe.overrides] : [],
        accessRules: pe.accessRules ? [...pe.accessRules] : []
      } : { strategy: "primary", targets: [], fallbacks: [], overrides: [], accessRules: [] }
    };
  }, [y, _] = m.useState(() => v(i)), R = xu(), S = (H, J) => _((te) => ({ ...te, [H]: J })), w = y.routingPolicy ?? { strategy: "primary", targets: [], fallbacks: [], overrides: [] }, T = (H) => _((J) => ({ ...J, routingPolicy: { ...J.routingPolicy ?? { strategy: "primary" }, ...H } }));
  function D() {
    var pe, we;
    const H = {
      connectionKey: "",
      connectionRevision: "",
      pricingRevision: "",
      protocol: y.protocol,
      upstreamModel: "",
      weight: (((pe = w.targets) == null ? void 0 : pe.length) ?? 0) === 0 ? 80 : 20
    }, J = w.targets ?? [], te = J.length === 1 && ((we = J[0]) == null ? void 0 : we.weight) === 100 ? [{ ...J[0], weight: 80 }] : J;
    T({ strategy: "weighted", targets: [...te, H] });
  }
  function A(H, J) {
    T({ targets: (w.targets ?? []).map((te, pe) => pe === H ? { ...te, ...J } : te) });
  }
  function O(H) {
    const J = (w.targets ?? []).filter((te, pe) => pe !== H);
    T({ targets: J.length === 1 ? J.map((te) => ({ ...te, weight: 100 })) : J });
  }
  function N() {
    const H = {
      connectionKey: "",
      connectionRevision: "",
      pricingRevision: "",
      protocol: y.protocol,
      upstreamModel: "",
      onStatuses: [429, 500, 502, 503, 504],
      onTimeout: !0
    };
    T({ fallbacks: [...w.fallbacks ?? [], H] });
  }
  function z(H, J) {
    T({ fallbacks: (w.fallbacks ?? []).map((te, pe) => pe === H ? { ...te, ...J } : te) });
  }
  function $(H) {
    T({ fallbacks: (w.fallbacks ?? []).filter((J, te) => te !== H) });
  }
  function G() {
    const H = {
      scopeType: "organization",
      scopeId: "",
      connectionKey: y.connectionKey,
      connectionRevision: y.connectionRevision,
      pricingRevision: y.pricingRevision,
      protocol: y.protocol,
      upstreamModel: y.upstreamModel
    };
    T({ overrides: [...w.overrides ?? [], H] });
  }
  function ee(H, J) {
    T({ overrides: (w.overrides ?? []).map((te, pe) => pe === H ? { ...te, ...J } : te) });
  }
  function ne(H) {
    T({ overrides: (w.overrides ?? []).filter((J, te) => te !== H) });
  }
  function le() {
    const H = { effect: "allow", scopeType: "user", scopeId: "", status: "active" };
    T({ accessRules: [...w.accessRules ?? [], H] });
  }
  function ae(H, J) {
    T({ accessRules: (w.accessRules ?? []).map((te, pe) => pe === H ? { ...te, ...J } : te) });
  }
  function ge(H) {
    T({ accessRules: (w.accessRules ?? []).filter((J, te) => te !== H) });
  }
  async function ye(H) {
    var Ee, ft;
    H.preventDefault();
    const J = y.routeRevision.trim() || Pp(y.expectedRevision + 1), te = w.strategy === "weighted" ? (Ee = w.targets) == null ? void 0 : Ee[0] : y;
    if (!it(y.routeKey)) {
      g("basic"), R.markInvalid();
      return;
    }
    if (!te || K || me || Z) {
      g("pool"), R.markInvalid();
      return;
    }
    const we = [y.routeKey, J, te.connectionKey, te.connectionRevision].every(it) && ja(te.pricingRevision) && Hc(te.upstreamModel) && y.maxRequestBytes > 0 && y.maxRequestBytes <= 16 * 1024 * 1024 && y.maxOutputTokens > 0 && y.maxRequestsPerMinute > 0 && y.maxRequestsPerMinute <= 1e5 && y.maxConcurrentInvocations > 0 && y.maxConcurrentInvocations <= 1e3 && y.maxInvocationDurationMillis >= 1e3 && y.maxInvocationDurationMillis <= 3e5 && Qw(y.expectedRevision);
    if ((ft = w.accessRules) != null && ft.some((It) => It.scopeType !== "all" && !it(It.scopeId))) {
      g("access"), R.markInvalid();
      return;
    }
    if (!we || K) {
      g("limits"), R.markInvalid();
      return;
    }
    await R.run(() => cT(r, { ...y, ...jc(te), routeRevision: J }), u);
  }
  const he = (w.targets ?? []).reduce((H, J) => H + (Number.isFinite(J.weight) ? J.weight : 0), 0), q = w.strategy === "low_cost" || w.strategy === "low_latency", oe = w.strategy !== "weighted" ? [y] : w.targets ?? [], W = [...oe, ...w.fallbacks ?? []], K = ((F = w.overrides) == null ? void 0 : F.some((H) => !H.connectionKey || !H.upstreamModel || !H.pricingRevision || !H.scopeId.trim())) || q && !((Y = w.fallbacks) != null && Y.length) || !oe.length || W.some((H) => !H.connectionKey || !H.connectionRevision || !H.pricingRevision || !H.upstreamModel.trim()) || new Set(W.map((H) => JSON.stringify([H.connectionKey.trim(), H.upstreamModel.trim()]))).size !== W.length, Z = b.items && [...W, ...w.overrides ?? []].some((H) => {
    var J;
    return !((J = b.items) != null && J.some((te) => zt(te) === zt(H)));
  }), me = w.strategy === "weighted" && (he !== 100 || ((re = w.targets) == null ? void 0 : re.some((H) => !Number.isInteger(H.weight) || H.weight < 1)));
  function ue(H, J) {
    var Ee, ft, It, Lt;
    const te = (Ee = b.items) == null ? void 0 : Ee.find((ze) => zt(ze) === zt(H)), pe = d ? "供应商模型" : "Provider model", we = (ft = C.prices) == null ? void 0 : ft.find((ze) => ze.pricingRevision === H.pricingRevision);
    return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(tt, { label: d ? "供应商连接" : "Connection", children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
        label: d ? "供应商连接" : "Connection",
        required: !0,
        value: H.connectionKey ? zt(H) : "",
        displayValue: te ? te.provider + " · " + te.connectionKey : H.connectionKey,
        options: ((It = b.items) == null ? void 0 : It.map((ze) => ({ value: zt(ze), label: ze.provider + " · " + ze.connectionKey, detail: wm(ze.upstream) }))) ?? [],
        onPick: (ze) => {
          var Ae;
          const ie = (Ae = b.items) == null ? void 0 : Ae.find((ot) => zt(ot) === ze);
          ze !== zt(H) && J({ connectionKey: (ie == null ? void 0 : ie.connectionKey) ?? "", connectionRevision: (ie == null ? void 0 : ie.connectionRevision) ?? "", upstreamModel: "", pricingRevision: "" });
        }
      } }) }),
      H.connectionKey && b.items && !te && /* @__PURE__ */ h.jsx("p", { role: "alert", children: d ? "此供应商连接已不可用，请重新选择。" : "Select an active provider connection." }),
      /* @__PURE__ */ h.jsx(tt, { label: pe, children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
        label: pe,
        required: !0,
        value: H.upstreamModel,
        disabled: !te,
        placeholder: te ? void 0 : d ? "先选择供应商连接" : "Choose a connection",
        load: te ? async (ze) => (await Hw(r, te, ze)).filter(Hc).map((ie) => ({ value: ie, label: ie })) : void 0,
        onPick: (ze) => J({ ...jc(H), upstreamModel: ze, pricingRevision: ze === H.upstreamModel ? H.pricingRevision : "" })
      } }) }, zt(H)),
      /* @__PURE__ */ h.jsx(tt, { label: l.text("pricingRevision"), children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
        label: l.text("pricingRevision"),
        required: !0,
        value: H.pricingRevision,
        disabled: !H.upstreamModel,
        options: ((Lt = C.prices) == null ? void 0 : Lt.filter((ze) => ze.status === "published").map((ze) => ({
          value: ze.pricingRevision,
          label: ze.pricingRevision,
          detail: ze.currency + " · " + ai(ze.inputProviderMicrosPerMillion, l) + " / " + ai(ze.outputProviderMicrosPerMillion, l)
        }))) ?? [],
        emptyText: d ? "请先在模型供应商中创建计价方案" : "Create a price plan first",
        onPick: (ze) => J({ ...jc(H), pricingRevision: ze })
      } }) }),
      we && /* @__PURE__ */ h.jsxs("small", { children: [
        d ? "每百万 Token 输入 / 输出" : "Input / output per 1M",
        " · ",
        we.currency,
        " ",
        ai(we.inputProviderMicrosPerMillion, l),
        " / ",
        ai(we.outputProviderMicrosPerMillion, l)
      ] })
    ] });
  }
  const _e = i ? d ? "管理模型" : "Manage model" : d ? "新建模型" : "New model", j = (i == null ? void 0 : i.routeKey) ?? (d ? "Agent 使用此名称调用模型。请在路由规则中选择供应商和上游模型。" : "Agents call this name. Select provider models in Routing.");
  return /* @__PURE__ */ h.jsx(Va, { open: t, onOpenChange: (H) => {
    R.loading || s(H);
  }, children: /* @__PURE__ */ h.jsx(Ba, { title: _e, description: j, closeLabel: l.text("close"), children: /* @__PURE__ */ h.jsxs("form", { className: "pm-form", noValidate: !0, onSubmit: ye, children: [
    /* @__PURE__ */ h.jsx("div", { "data-praxis-tabs": !0, role: "tablist", "aria-label": l.text("details"), children: ["basic", "pool", "access", "limits"].map((H, J) => /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", role: "tab", "aria-selected": p === H, onClick: () => g(H), children: (l.locale === "zh-CN" ? ["基本信息", "路由规则", "使用权限", "调用限制"] : ["General", "Routing", "Access", "Limits"])[J] }, H)) }),
    /* @__PURE__ */ h.jsx("div", { hidden: p !== "basic", children: /* @__PURE__ */ h.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ h.jsx(tt, { label: d ? "模型名称（Agent 调用）" : "Model name (Agent)", children: /* @__PURE__ */ h.jsx(mn, { value: y.routeKey, readOnly: !!i, required: !0, placeholder: "coding-pro", onChange: (H) => S("routeKey", H.target.value) }) }),
      /* @__PURE__ */ h.jsx(tt, { label: l.text("protocol"), children: /* @__PURE__ */ h.jsx(jn, { value: y.protocol, disabled: !!i, options: ["openai_chat", "openai_responses", "anthropic_messages", "google_generate_content"].map((H) => ({ value: H, label: Aa(H) })), onChange: (H) => {
        const J = H.target.value;
        _((te) => {
          var pe;
          return { ...te, protocol: J, routingPolicy: { strategy: "primary", accessRules: (pe = te.routingPolicy) == null ? void 0 : pe.accessRules }, connectionKey: "", connectionRevision: "", pricingRevision: "", upstreamModel: "" };
        });
      } }) }),
      /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ h.jsx("strong", { children: d ? "路由目标" : "Route targets" }),
          /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", onClick: () => g("pool"), children: d ? "选择模型" : "Select models" })
        ] }),
        oe.map((H, J) => /* @__PURE__ */ h.jsx("div", { children: H.upstreamModel ? H.connectionKey + " · " + H.upstreamModel : d ? "尚未选择模型" : "No model selected" }, J)),
        /* @__PURE__ */ h.jsx("small", { children: d ? "各供应商需支持所选协议。" : "All providers must support the selected protocol." }),
        !((Se = w.accessRules) != null && Se.some((H) => H.effect === "allow" && H.status !== "disabled")) && /* @__PURE__ */ h.jsx("small", { children: d ? "尚未授权，发布后成员无法调用。" : "No members have access yet." })
      ] })
    ] }) }),
    /* @__PURE__ */ h.jsxs("div", { hidden: p !== "access", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ h.jsx("strong", { children: "使用权限 · 拒绝规则优先" }),
          /* @__PURE__ */ h.jsxs(Ue, { type: "button", variant: "ghost", onClick: le, children: [
            /* @__PURE__ */ h.jsx(_a, { size: 14, "aria-hidden": "true" }),
            "添加权限规则"
          ] })
        ] }),
        (w.accessRules ?? []).map((H, J) => {
          var te;
          return /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item", children: [
            /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item__grid", children: [
              /* @__PURE__ */ h.jsx(tt, { label: "动作", children: /* @__PURE__ */ h.jsx(jn, { value: H.effect, onChange: (pe) => ae(J, { effect: pe.target.value }), options: [{ value: "allow", label: "允许 (Allow)" }, { value: "deny", label: "显式拒绝 (Deny)" }] }) }),
              /* @__PURE__ */ h.jsx(tt, { label: l.text("scopeType"), children: /* @__PURE__ */ h.jsx(jn, { value: H.scopeType, onChange: (pe) => ae(J, { scopeType: pe.target.value, scopeId: "", includeSubOrgs: !1 }), options: [{ value: "all", label: "全员" }, { value: "organization", label: l.text("scopeOrganization") }, { value: "role", label: l.text("scopeRole") }, { value: "user", label: l.text("scopeUser") }] }) }),
              H.scopeType !== "all" ? /* @__PURE__ */ h.jsx(tt, { label: "适用对象", children: /* @__PURE__ */ h.jsx("praxis-choice", { config: {
                label: "适用对象",
                value: H.scopeId ?? "",
                custom: !0,
                load: (te = r.choices) == null ? void 0 : te[H.scopeType === "organization" ? "organizations" : H.scopeType === "role" ? "roles" : "members"],
                onPick: (pe) => ae(J, { scopeId: pe })
              } }) }, H.scopeType) : null,
              H.scopeType === "organization" ? /* @__PURE__ */ h.jsxs("label", { className: "pm-checkbox", children: [
                /* @__PURE__ */ h.jsx(gm, { checked: !!H.includeSubOrgs, onChange: (pe) => ae(J, { includeSubOrgs: pe.target.checked }) }),
                /* @__PURE__ */ h.jsx("span", { children: "包含下级组织" })
              ] }) : null
            ] }),
            /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", onClick: () => ge(J), children: l.text("removeItem") })
          ] }, J);
        })
      ] }),
      !((be = w.accessRules) != null && be.length) && /* @__PURE__ */ h.jsx("p", { children: "未授权时，成员无法调用此模型。" })
    ] }),
    /* @__PURE__ */ h.jsx("div", { hidden: p !== "limits", children: /* @__PURE__ */ h.jsxs("div", { className: "pm-form-grid", children: [
      /* @__PURE__ */ h.jsx(oi, { label: l.text("maxRequestBytes"), value: y.maxRequestBytes, onChange: (H) => S("maxRequestBytes", H), min: 1 }),
      /* @__PURE__ */ h.jsx(oi, { label: l.text("maxOutputTokens"), value: y.maxOutputTokens, onChange: (H) => S("maxOutputTokens", H), min: 1 }),
      /* @__PURE__ */ h.jsx(oi, { label: l.text("maxRequestsPerMinute"), value: y.maxRequestsPerMinute, onChange: (H) => S("maxRequestsPerMinute", H), min: 1 }),
      /* @__PURE__ */ h.jsx(oi, { label: l.text("maxConcurrentInvocations"), value: y.maxConcurrentInvocations, onChange: (H) => S("maxConcurrentInvocations", H), min: 1 }),
      /* @__PURE__ */ h.jsx(oi, { label: l.text("maxInvocationDuration"), value: y.maxInvocationDurationMillis, onChange: (H) => S("maxInvocationDurationMillis", H), min: 1e3 })
    ] }) }),
    /* @__PURE__ */ h.jsx("div", { hidden: p !== "pool", children: /* @__PURE__ */ h.jsxs("div", { className: "pm-form-grid", children: [
      (b.failed || C.failed) && /* @__PURE__ */ h.jsx("p", { role: "alert", children: d ? "无法读取连接或计价方案，请检查权限。" : "Connections or prices unavailable." }),
      w.strategy !== "weighted" && /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsx("strong", { children: d ? "主模型" : "Primary model" }),
        /* @__PURE__ */ h.jsx("div", { className: "pm-policy-item__grid", children: ue(y, (H) => _((J) => ({ ...J, ...H }))) })
      ] }),
      /* @__PURE__ */ h.jsx(tt, { label: l.text("routingStrategy"), children: /* @__PURE__ */ h.jsx(
        jn,
        {
          value: w.strategy ?? "primary",
          onChange: (H) => {
            var te, pe;
            const J = H.target.value;
            if (J === "weighted" && (((te = w.targets) == null ? void 0 : te.length) ?? 0) === 0)
              T({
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
              const we = (pe = w.targets) == null ? void 0 : pe[0];
              we && _((Ee) => ({ ...Ee, ...jc(we) })), T({ strategy: J, targets: [] });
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
      q ? /* @__PURE__ */ h.jsxs("p", { style: { gridColumn: "1/-1" }, children: [
        "请添加至少一个备用目标，与主目标一起排序。",
        w.strategy === "low_cost" ? "比较输入、输出各百万 Token 的合计价格，币种不同按配置顺序。" : "未采样时按配置顺序各试一次，再按成功请求平均耗时排序。",
        "本实例取近 5 分钟最多 20 次调用。全部失败或至少 4 次且失败率 ≥ 50% 时暂停 30 秒。同次重试限相同定价，跨价在下次请求重新选择。探测可查看当前排序。"
      ] }) : null,
      K && W.length > 1 && !((ce = w.overrides) != null && ce.some((H) => !H.scopeId.trim())) ? /* @__PURE__ */ h.jsx("p", { role: "alert", children: "请选择供应商模型，分流和备用目标中的连接与模型组合不能重复。" }) : null,
      w.strategy === "weighted" ? /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ h.jsxs("strong", { children: [
            l.text("weightedTargetsGroup"),
            " (",
            he,
            "%)"
          ] }),
          me && /* @__PURE__ */ h.jsx("span", { role: "alert", children: d ? "权重总和须为 100%" : "Weights must total 100%" }),
          /* @__PURE__ */ h.jsxs(Ue, { type: "button", variant: "ghost", disabled: (((se = w.targets) == null ? void 0 : se.length) ?? 0) >= 10, onClick: D, children: [
            /* @__PURE__ */ h.jsx(_a, { size: 14, "aria-hidden": "true" }),
            l.text("addWeightedTarget")
          ] })
        ] }),
        (w.targets ?? []).map((H, J) => {
          var te;
          return /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item", children: [
            /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item__grid", children: [
              ue(H, (pe) => A(J, pe)),
              /* @__PURE__ */ h.jsx(oi, { label: l.text("weightPercent"), value: H.weight, onChange: (pe) => A(J, { weight: pe }), min: 1 })
            ] }),
            /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", disabled: ((te = w.targets) == null ? void 0 : te.length) === 1, onClick: () => O(J), children: l.text("removeItem") })
          ] }, J);
        })
      ] }) : null,
      /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ h.jsxs("span", { className: "praxis-title", children: [
            /* @__PURE__ */ h.jsx("strong", { children: l.text("fallbackChainGroup") }),
            /* @__PURE__ */ h.jsx("praxis-tip", { label: l.text("fallbackChainGroup"), text: l.text("fallbackHint") })
          ] }),
          /* @__PURE__ */ h.jsxs(Ue, { type: "button", variant: "ghost", disabled: (((de = w.fallbacks) == null ? void 0 : de.length) ?? 0) >= 5, onClick: () => N(), children: [
            /* @__PURE__ */ h.jsx(_a, { size: 14, "aria-hidden": "true" }),
            l.text("addFallbackTarget")
          ] })
        ] }),
        (w.fallbacks ?? []).map((H, J) => /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item", children: [
          /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item__grid", children: [
            ue(H, (te) => z(J, te)),
            /* @__PURE__ */ h.jsx(tt, { label: l.text("retryStatuses"), children: /* @__PURE__ */ h.jsx(mn, { value: (H.onStatuses ?? [429, 500, 502, 503, 504]).join(","), onChange: (te) => z(J, { onStatuses: te.target.value.split(",").map((pe) => Number(pe.trim())).filter((pe) => Number.isInteger(pe) && pe >= 400 && pe <= 599) }) }) })
          ] }),
          /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item__foot", children: [
            /* @__PURE__ */ h.jsxs("label", { className: "pm-checkbox", children: [
              /* @__PURE__ */ h.jsx(gm, { checked: H.onTimeout !== !1, onChange: (te) => z(J, { onTimeout: te.target.checked }) }),
              /* @__PURE__ */ h.jsx("span", { children: l.text("retryOnTimeout") })
            ] }),
            /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", onClick: () => $(J), children: l.text("removeItem") })
          ] })
        ] }, J))
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-section__head", children: [
          /* @__PURE__ */ h.jsxs("span", { className: "praxis-title", children: [
            /* @__PURE__ */ h.jsx("strong", { children: l.text("overridesGroup") }),
            /* @__PURE__ */ h.jsx("praxis-tip", { label: l.text("overridesGroup"), text: l.text("overrideHint") })
          ] }),
          /* @__PURE__ */ h.jsxs(Ue, { type: "button", variant: "ghost", onClick: G, children: [
            /* @__PURE__ */ h.jsx(_a, { size: 14, "aria-hidden": "true" }),
            l.text("addOverrideTarget")
          ] })
        ] }),
        (w.overrides ?? []).map((H, J) => /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item", children: [
          /* @__PURE__ */ h.jsxs("div", { className: "pm-policy-item__grid", children: [
            /* @__PURE__ */ h.jsx(tt, { label: l.text("scopeType"), children: /* @__PURE__ */ h.jsx(jn, { value: H.scopeType, onChange: (te) => ee(J, { scopeType: te.target.value }), options: [{ value: "organization", label: l.text("scopeOrganization") }, { value: "role", label: l.text("scopeRole") }, { value: "user", label: l.text("scopeUser") }] }) }),
            /* @__PURE__ */ h.jsx(tt, { label: l.text("scopeId"), children: /* @__PURE__ */ h.jsx(mn, { value: H.scopeId, onChange: (te) => ee(J, { scopeId: te.target.value }), placeholder: "org-rd / role-admin / user-1" }) }),
            ue(H, (te) => ee(J, te))
          ] }),
          /* @__PURE__ */ h.jsx(Ue, { type: "button", variant: "ghost", onClick: () => ne(J), children: l.text("removeItem") })
        ] }, J))
      ] })
    ] }) }),
    /* @__PURE__ */ h.jsx(bu, { mutation: R, t: l }),
    /* @__PURE__ */ h.jsx(Ag, { mutation: R, t: l, onCancel: () => s(!1) })
  ] }) }) });
}
function c3({ target: t, host: i, t: r, onOpenChange: l, onComplete: s }) {
  const u = xu(), [d, p] = m.useState("");
  if (m.useEffect(() => {
    if (!t) {
      p(""), u.reset();
      return;
    }
    t.kind === "routes" && p("off-" + crypto.randomUUID());
  }, [t]), !t || t.kind === "catalog") return null;
  const g = t, b = m3(g, r);
  async function C(v) {
    if (v.preventDefault(), g.kind === "routes" && !it(d)) {
      u.markInvalid();
      return;
    }
    const y = g.kind === "connections" ? rT(i, g.value) : g.kind === "pricing" ? aT(i, g.value) : fT(i, g.value, d);
    await u.run(() => y, s);
  }
  return /* @__PURE__ */ h.jsx(kP, { open: !0, onOpenChange: (v) => {
    u.loading || l(v);
  }, children: /* @__PURE__ */ h.jsx(LP, { title: b.title, description: b.description, children: /* @__PURE__ */ h.jsxs("form", { className: "pm-form pm-danger-form", onSubmit: C, children: [
    /* @__PURE__ */ h.jsx(bu, { mutation: u, t: r }),
    /* @__PURE__ */ h.jsxs("div", { className: "pm-form-actions", children: [
      /* @__PURE__ */ h.jsx(HP, { asChild: !0, children: /* @__PURE__ */ h.jsx(Ue, { type: "button", disabled: u.loading, children: r.text("cancel") }) }),
      /* @__PURE__ */ h.jsx(Ue, { variant: "danger", disabled: u.loading, children: u.loading ? r.text("working") : b.confirm })
    ] })
  ] }) }) });
}
function xu() {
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
        r.current && i({ loading: !1, error: g3(u) });
      }
    },
    markInvalid() {
      i({ loading: !1, invalid: !0 });
    },
    reset() {
      i({ loading: !1 });
    }
  };
}
function bu({ mutation: t, t: i }) {
  return t.invalid ? /* @__PURE__ */ h.jsx("p", { className: "pm-form-error", role: "alert", children: i.text("invalidForm") }) : t.error ? /* @__PURE__ */ h.jsx("p", { className: "pm-form-error", role: "alert", children: h3(t.error, i) }) : null;
}
function Ag({ mutation: t, t: i, onCancel: r }) {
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
function oi({ label: t, value: i, onChange: r, min: l = 0 }) {
  return /* @__PURE__ */ h.jsx(tt, { label: t, children: /* @__PURE__ */ h.jsx(mn, { type: "number", inputMode: "numeric", min: l, step: 1, value: i, onChange: (s) => r(Number(s.target.value)), required: !0 }) });
}
function zp({ label: t, value: i, tone: r }) {
  return /* @__PURE__ */ h.jsxs("div", { className: `pm-summary-item ${r ? `pm-summary-item--${r}` : ""}`, children: [
    /* @__PURE__ */ h.jsx("span", { children: t }),
    /* @__PURE__ */ h.jsx("strong", { children: i })
  ] });
}
function $p({ columns: t, text: i, action: r, onAction: l }) {
  return /* @__PURE__ */ h.jsx("tr", { children: /* @__PURE__ */ h.jsx("td", { colSpan: t, children: /* @__PURE__ */ h.jsxs("div", { className: "pm-state", children: [
    i,
    r && l ? /* @__PURE__ */ h.jsx(Ue, { variant: "ghost", onClick: l, children: r }) : null
  ] }) }) });
}
function yt({ children: t }) {
  return /* @__PURE__ */ h.jsx("span", { className: "pm-code", children: t });
}
function kc({ status: t, t: i }) {
  if (t === "catalog") return /* @__PURE__ */ h.jsx(Mo, { tone: "neutral", children: i.text("published") });
  const r = t, l = t === "active" || t === "published" ? "success" : t === "retired" || t === "disabled" ? "warning" : "danger";
  return /* @__PURE__ */ h.jsx(Mo, { tone: l, children: i.text(r) });
}
function u3(t) {
  return t === "connections" ? ["active", "revoked"] : t === "pricing" ? ["published", "retired"] : t === "routes" ? ["published", "disabled"] : [];
}
function Sm(t) {
  return t.kind === "catalog" ? "catalog" : t.value.status;
}
function Cm(t) {
  return t.kind === "catalog" ? t.value.routeRevision : String(t.value.revision);
}
function _m(t) {
  return t.kind === "catalog" || t.kind === "routes" ? t.value.routeKey : t.kind === "connections" ? t.value.connectionKey : t.value.pricingRevision;
}
function f3(t) {
  return (t.kind === "catalog" ? [t.value.routeKey, t.value.routeRevision, t.value.model, t.value.protocol] : t.kind === "connections" ? [t.value.connectionKey, t.value.connectionRevision, t.value.provider, t.value.upstream, t.value.status] : t.kind === "pricing" ? [t.value.pricingRevision, t.value.currency, t.value.status] : [t.value.routeKey, t.value.routeRevision, t.value.upstreamModel, t.value.connectionKey, t.value.pricingRevision, t.value.status]).join(" ").toLowerCase();
}
function d3(t, i) {
  return t.kind === "catalog" ? [[i.text("routeKey"), /* @__PURE__ */ h.jsx(yt, { children: t.value.routeKey })], [i.text("routeRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.routeRevision })], [i.text("model"), /* @__PURE__ */ h.jsx(yt, { children: t.value.model })], [i.text("protocol"), Aa(t.value.protocol)], [i.text("maxOutputTokens"), i.number(t.value.maxOutputTokens)]] : t.kind === "connections" ? [[i.text("connectionKey"), /* @__PURE__ */ h.jsx(yt, { children: t.value.connectionKey })], [i.text("connectionRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.connectionRevision })], [i.text("provider"), t.value.provider], [i.text("upstream"), /* @__PURE__ */ h.jsx(yt, { children: t.value.upstream })], [i.text("credentialSecretId"), /* @__PURE__ */ h.jsx(yt, { children: t.value.credentialSecretId })], [i.text("credentialGrantId"), /* @__PURE__ */ h.jsx(yt, { children: t.value.credentialGrantId })], [i.text("authScheme"), Zw(t.value.authScheme, i)], ...t.value.authHeaderName ? [[i.text("authHeaderName"), /* @__PURE__ */ h.jsx(yt, { children: t.value.authHeaderName })]] : []] : t.kind === "pricing" ? [[i.text("pricingRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.pricingRevision })], [i.text("currency"), t.value.currency], [i.text("inputProviderRate"), ai(t.value.inputProviderMicrosPerMillion, i)], [i.text("outputProviderRate"), ai(t.value.outputProviderMicrosPerMillion, i)], [i.text("cacheReadProviderRate"), ai(t.value.cacheReadProviderMicrosPerMillion, i)], [i.text("cacheWriteProviderRate"), ai(t.value.cacheWriteProviderMicrosPerMillion, i)], [i.text("inputCreditRate"), i.number(t.value.inputCreditUnitsPerMillion)], [i.text("outputCreditRate"), i.number(t.value.outputCreditUnitsPerMillion)], [i.text("cacheReadCreditRate"), i.number(t.value.cacheReadCreditUnitsPerMillion)], [i.text("cacheWriteCreditRate"), i.number(t.value.cacheWriteCreditUnitsPerMillion)]] : [[i.text("routeKey"), /* @__PURE__ */ h.jsx(yt, { children: t.value.routeKey })], [i.text("routeRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.routeRevision })], [i.text("connectionKey"), /* @__PURE__ */ h.jsx(yt, { children: t.value.connectionKey })], [i.text("connectionRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.connectionRevision })], [i.text("pricingRevision"), /* @__PURE__ */ h.jsx(yt, { children: t.value.pricingRevision })], [i.text("protocol"), Aa(t.value.protocol)], [i.text("upstreamModel"), /* @__PURE__ */ h.jsx(yt, { children: t.value.upstreamModel })], [i.text("maxRequestBytes"), i.number(t.value.maxRequestBytes)], [i.text("maxOutputTokens"), i.number(t.value.maxOutputTokens)], [i.text("maxRequestsPerMinute"), i.number(t.value.maxRequestsPerMinute)], [i.text("maxConcurrentInvocations"), i.number(t.value.maxConcurrentInvocations)], [i.text("maxInvocationDuration"), i.number(t.value.maxInvocationDurationMillis)]];
}
function p3(t, i) {
  return t.kind === "connections" ? i.text("revoke") : t.kind === "pricing" ? i.text("retire") : i.text("disable");
}
function m3(t, i) {
  return t.kind === "connections" ? { title: i.text("revokeTitle"), description: i.text("revokeDescription"), confirm: i.text("confirmRevoke") } : t.kind === "pricing" ? { title: i.text("retireTitle"), description: i.text("retireDescription"), confirm: i.text("confirmRetire") } : { title: i.text("disableTitle"), description: i.text("disableDescription"), confirm: i.text("confirmDisable") };
}
function Aa(t) {
  return t === "openai_responses" ? "OpenAI Responses" : t === "openai_chat" ? "OpenAI Chat" : t === "google_generate_content" ? "Google Generate Content" : "Anthropic Messages";
}
function Zw(t, i) {
  return t === "bearer" ? i.text("bearer") : t === "x_api_key" ? i.text("xApiKey") : i.text("customHeader");
}
function wm(t) {
  try {
    return new URL(t).host;
  } catch {
    return t;
  }
}
function Qw(t) {
  return Number.isSafeInteger(t) && t >= 0;
}
function g3(t) {
  if (t instanceof Rt) return t;
  const i = t instanceof Error && "status" in t && typeof t.status == "number" ? t.status : 503;
  return new Rt(i, "request_failed");
}
function h3(t, i) {
  return t.status === 403 ? i.text("forbidden") : t.status === 409 || t.status === 412 ? i.text("conflict") : t.status === 429 ? i.text("rateLimited") : t.code === "invalid_response" ? i.text("responseInvalid") : i.text("mutationFailed");
}
const v3 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports ((-webkit-hyphens:none) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::-moz-placeholder{opacity:1}::placeholder{opacity:1}@supports (not (-webkit-appearance:-apple-pay-button)) or (contain-intrinsic-size:1px){::-moz-placeholder{color:currentColor}::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::-moz-placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.collapse{visibility:collapse}.visible{visibility:visible}.fixed{position:fixed}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.contents{display:contents}.flex{display:flex}.hidden{display:none}.inline{display:inline}.table{display:table}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal, ) var(--tw-slashed-zero, ) var(--tw-numeric-figure, ) var(--tw-numeric-spacing, ) var(--tw-numeric-fraction, )}}:root{--pm-ink:var(--praxis-ink,#17243b);--pm-muted:var(--praxis-secondary,#50617a);--pm-line:var(--praxis-line,#dce3ed);--pm-soft:var(--praxis-subtle,#f7f9fc);--pm-panel:#fff;--pm-brand:var(--praxis-action,#2554ce);--pm-brand-hover:var(--praxis-hover,#1b40a6);--pm-brand-soft:var(--praxis-selection,#e9efff);--pm-focus:var(--praxis-focus,#3565df);--pm-success:var(--praxis-success,#087451);--pm-success-soft:#137a5014;--pm-warning:var(--praxis-warning,#935407);--pm-warning-soft:#f59e0b1a;--pm-danger:var(--praxis-danger,#b52c36);--pm-danger-soft:#b6362e14}.pm-page,.pm-page *,.pm-select-content,.pm-select-content *{box-sizing:border-box}.pm-page{color:var(--pm-ink);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);font-feature-settings:"kern" 1,"tnum" 1;min-width:0;max-width:1440px;margin:0 auto;padding:28px 32px}.pm-page :is(button,input){font-family:inherit}.pm-page-header{justify-content:space-between;align-items:flex-start;gap:24px;margin-bottom:20px;display:flex}.pm-title-block{max-width:720px}.pm-title-block>div{align-items:center;gap:6px;display:flex}.pm-title-block h1{letter-spacing:-.012em;margin:0 0 4px;font-size:24px;font-weight:650;line-height:32px}.pm-title-block p{color:var(--pm-muted);margin:6px 0 0;font-size:14px;line-height:22px}.pm-workspace{background:var(--pm-panel);border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);overflow:hidden}.pm-summary{border-bottom:1px solid var(--pm-line);grid-template-columns:repeat(3,minmax(0,1fr));display:grid}.pm-summary-item{min-height:68px;padding:12px 16px;position:relative}.pm-summary-item+.pm-summary-item{border-left:1px solid var(--pm-line)}.pm-summary-item span{color:var(--pm-muted);font-size:12px;display:block}.pm-summary-item strong{font-variant-numeric:tabular-nums;letter-spacing:-.025em;margin-top:2px;font-size:23px;display:block}.pm-summary-item--success strong{color:var(--pm-success)}.pm-summary-item--warning strong{color:var(--pm-warning)}.pm-toolbar{border-bottom:1px solid var(--pm-line);background:#fff;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;display:flex}.pm-search{border:1px solid var(--pm-line);color:var(--pm-muted);background:#fff;border-radius:8px;flex:320px;align-items:center;max-width:460px;padding-left:10px;display:flex}.pm-search:focus-within{border-color:#839dd3;box-shadow:0 0 0 3px #3157a41c}.pm-search .pm-input{box-shadow:none;border:0;width:100%;min-width:0}.pm-table-shell{overflow:auto}.pm-table-shell table{border-collapse:collapse;width:100%}.pm-table-shell th{background:var(--praxis-subtle,#f7f9fc);color:var(--pm-muted);letter-spacing:normal;text-align:left;white-space:nowrap;padding:10px 16px;font-size:13px;font-weight:600}.pm-table-shell td{vertical-align:middle;border-top:1px solid #ededf0;max-width:300px;padding:11px 16px;font-size:13px;line-height:20px}.pm-table-shell tbody tr:hover{background:#fafbfe}.pm-table-link,.pm-versioned{overflow-wrap:anywhere;gap:2px;display:grid}.pm-table-link small,.pm-versioned small{color:var(--pm-muted);font-size:12px;font-weight:450}.pm-table-link strong{color:var(--pm-brand);font-weight:550}.pm-workspace[data-area=pricing] :is(th,td):is(:nth-child(3),:nth-child(4)){text-align:right;font-variant-numeric:tabular-nums}.pm-table-link{color:var(--pm-ink);cursor:pointer;text-align:left;background:0 0;border:0;padding:0;font-weight:700}.pm-table-link:hover{color:var(--pm-brand);text-underline-offset:3px;text-decoration:underline}.pm-code{overflow-wrap:anywhere;font-family:SFMono-Regular,Consolas,Liberation Mono,monospace;font-size:12px}.pm-pagination{border-top:1px solid var(--pm-line);color:var(--pm-muted);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;min-height:55px;padding:8px 14px;font-size:12px;display:flex}.pm-pagination__controls{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.pm-pagination label{align-items:center;gap:7px;display:flex}.pm-pagination .pm-select{width:74px;min-height:34px}.pm-button{border-radius:var(--praxis-control-radius,8px);cursor:pointer;border:1px solid #0000;justify-content:center;align-items:center;gap:7px;min-height:40px;padding:8px 16px;font-size:14px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s,transform .15s;display:inline-flex}.pm-button:focus-visible,.pm-icon-button:focus-visible,.pm-table-link:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-button:disabled{cursor:not-allowed;opacity:.45}.pm-button--primary{background:var(--pm-brand);color:#fff;box-shadow:0 1px 1px #1c3d9126,0 2px 4px #2554ce24}.pm-button--primary:hover:not(:disabled){background:var(--pm-brand-hover)}.pm-button--secondary{border-color:var(--pm-line);color:var(--pm-ink);background:#fff;box-shadow:0 1px 2px #17191c0d}.pm-button--secondary:hover:not(:disabled){color:var(--pm-brand);background:#fff;border-color:#2457d659}.pm-button--ghost:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-ink)}.pm-button--ghost{color:var(--pm-muted);background:0 0}.pm-button--danger{background:var(--pm-danger);color:#fff}.pm-button--danger:hover:not(:disabled){background:#962a24}.pm-input{border-radius:var(--praxis-control-radius,8px);color:var(--pm-ink);background:#fff;border:1px solid #b9c5d6;width:100%;min-height:42px;padding:8px 14px;transition:border-color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0a}.pm-input:focus{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-select{cursor:pointer;text-align:left;justify-content:space-between;align-items:center;gap:8px;display:inline-flex}.pm-select:focus-visible{border-color:var(--pm-brand);outline:0;box-shadow:0 0 0 3px #7ea2ff38}.pm-select[data-disabled],.pm-select:disabled{background:var(--pm-soft);color:var(--pm-muted);cursor:not-allowed;opacity:.72}.pm-toolbar .pm-select{flex:none;width:auto;min-width:170px}.pm-select-icon{color:var(--pm-muted);flex:none;align-items:center;display:inline-flex}.pm-select-content{background:var(--pm-panel);color:var(--pm-ink);font:14px/1.5 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);max-height:min(320px,var(--radix-select-content-available-height,320px));min-width:var(--radix-select-trigger-width);z-index:950;border:1px solid #17191c1f;border-radius:12px;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pm-select-viewport{padding:4px}.pm-select-item{color:var(--pm-ink);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border-radius:8px;outline:none;align-items:center;min-height:34px;padding:6px 10px 6px 28px;font-size:13px;display:flex;position:relative}.pm-select-item[data-highlighted]{background:var(--pm-brand-soft);color:var(--pm-brand)}.pm-select-item[data-disabled]{color:var(--pm-muted);opacity:.55;pointer-events:none}.pm-select-indicator{color:var(--pm-brand);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pm-badge{white-space:nowrap;border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;padding:2px 10px;font-size:12px;font-weight:600;display:inline-flex}.pm-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.pm-badge--success{background:var(--pm-success-soft);color:var(--pm-success);border-color:#137a5033}.pm-badge--warning{background:var(--pm-warning-soft);color:var(--pm-warning);border-color:#a15c0838}.pm-badge--danger{background:var(--pm-danger-soft);color:var(--pm-danger);border-color:#b6362e38}.pm-badge--neutral{background:var(--pm-soft);color:var(--pm-muted);border-color:#17191c1a}.pm-state{color:var(--pm-muted);text-align:center;justify-content:center;align-items:center;min-height:160px;display:flex}.pm-overlay{-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);z-index:80;background:#17191c73;animation:.15s ease-out pm-fade;position:fixed;top:0;right:0;bottom:0;left:0}.pm-modal,.pm-alert{z-index:81;background:#fff;border:1px solid #17191c1f;border-radius:18px;flex-direction:column;width:min(720px,100vw - 32px);max-height:min(84vh,860px);animation:.18s ease-out pm-rise;display:flex;position:fixed;top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.pm-alert{width:min(480px,100vw - 32px);padding:22px;overflow-y:auto}.pm-alert>h2{margin:0;font-size:18px}.pm-alert>p{color:var(--pm-muted);margin:7px 0 0}.pm-drawer{border-left:1px solid var(--pm-line);z-index:81;background:#fff;flex-direction:column;width:470px;max-width:92vw;animation:.2s ease-out pm-slide;display:flex;position:fixed;top:0;bottom:0;right:0;overflow:hidden;box-shadow:-16px 0 50px #0000001f}.pm-dialog-heading{border-bottom:1px solid var(--pm-line);background:#f8f9fbb8;flex:none;justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 22px 17px;display:flex}.pm-dialog-heading h2{letter-spacing:-.015em;margin:0;font-size:19px}.pm-dialog-heading p{color:var(--pm-muted);margin:5px 0 0;font-size:13px}.pm-icon-button{border-radius:var(--praxis-control-radius,8px);color:var(--pm-muted);cursor:pointer;background:0 0;border:0;justify-content:center;align-items:center;width:32px;height:32px;display:flex}.pm-icon-button:hover{background:var(--pm-soft);color:var(--pm-ink)}.pm-dialog-body{overscroll-behavior:contain;flex:auto;min-height:0;padding:20px 22px 22px;scroll-padding-bottom:84px;overflow-y:auto}.pm-form{grid-template-columns:minmax(0,1fr);gap:17px;display:grid}.pm-modal .pm-dialog-body{padding-bottom:0}.pm-alert .pm-form-actions{margin-top:16px;padding-bottom:0;position:static}.pm-form-grid h3{border-top:1px solid var(--pm-line);color:var(--pm-ink);grid-column:1/-1;padding-top:14px;font-size:14px;font-weight:600}.pm-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.pm-field{gap:6px;min-width:0;display:grid}.pm-credential{grid-column:1/-1}.pm-credential-row{grid-template-columns:minmax(0,1fr) auto;gap:8px;display:grid}.pm-credential-row .pm-input{min-width:0}.pm-credential-row .pm-button{white-space:nowrap}.pm-select-content{max-width:calc(100vw - 24px)}.pm-field>span{font-size:12px;font-weight:650}.pm-form-actions{border-top:1px solid var(--pm-line);background:#fff;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin-top:3px;padding:16px 0;display:flex;position:sticky;bottom:0}.pm-form-error{background:var(--pm-danger-soft);color:var(--pm-danger);border-radius:8px;margin:0;padding:10px 12px;font-size:12px}.pm-danger-form{margin-top:18px}.pm-detail-status{border-bottom:1px solid var(--pm-line);color:var(--pm-muted);justify-content:space-between;align-items:center;margin:-3px 0 16px;padding-bottom:14px;font-size:12px;display:flex}.pm-detail-grid{gap:0;margin:0;display:grid}.pm-detail-grid>div{border-bottom:1px solid #eeeeef;grid-template-columns:minmax(120px,38%) 1fr;gap:12px;padding:11px 0;display:grid}.pm-detail-grid dt{color:var(--pm-muted);font-size:12px}.pm-detail-grid dd{overflow-wrap:anywhere;text-align:right;min-width:0;margin:0}.pm-drawer-actions{z-index:2;border-top:1px solid var(--pm-line);background:#fff;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:22px -22px -22px;padding:14px 22px;display:flex;position:sticky;bottom:-22px}.pm-sr-only{clip:rect(0,0,0,0);white-space:nowrap;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}@keyframes pm-fade{0%{opacity:0}}@keyframes pm-rise{0%{opacity:0;transform:translate(-50%,calc(8px - 50%))}}@keyframes pm-slide{0%{opacity:.7;transform:translate(24px)}}@container not (min-width:640px){.pm-workspace[data-area=pricing] :is(th,td):is(:nth-child(3),:nth-child(4)){text-align:left}}.pm-modal,.pm-drawer,.pm-alert{overflow-wrap:anywhere;overscroll-behavior:contain;scroll-padding-bottom:84px}.pm-pagination,.pm-pagination>div{flex-wrap:wrap}@media(max-width:899px){.pm-page{padding:18px 14px}.pm-title-block{flex:208px;min-width:0}.pm-title-block h1{letter-spacing:-.012em;margin:0 0 4px;font-size:22px;font-weight:650;line-height:32px}.pm-title-block p{font-size:14px;line-height:22px}.pm-page-header{flex-wrap:wrap;gap:12px;margin-bottom:16px}.pm-page .pm-button,.pm-input,.pm-select{min-height:44px}.pm-summary-item{overflow-wrap:anywhere}.pm-detail-status{flex-wrap:wrap}.pm-page-header .pm-button{align-self:flex-start}.pm-summary-item{padding:12px}.pm-toolbar{flex-direction:column;align-items:stretch}.pm-toolbar .pm-select{width:100%}.pm-search{flex:none;min-width:0;max-width:none}.pm-form-grid{grid-template-columns:1fr}.pm-modal{width:calc(100vw - 20px);max-height:calc(100dvh - 20px)}}@media(prefers-reduced-motion:reduce){.pm-overlay,.pm-modal,.pm-alert,.pm-drawer{animation:none}}.pm-toolbar{flex-wrap:wrap;justify-content:flex-start}.pm-count{color:var(--pm-muted);margin-left:auto;font-size:13px}.pm-summary-item>span{font-size:13px;font-weight:500}.pm-summary-item strong{font-size:25px;font-weight:650;line-height:1.25}.pm-table-link{align-content:center;min-height:32px}.pm-table-link strong{font-size:14px}.pm-table-shell tr:focus-within{background:var(--pm-soft)}.pm-table-shell td code{font-size:12px;line-height:19px}@container (min-width:640px){.pm-table-shell :is([data-column=input],[data-column=output],[data-column=limit]){text-align:right;font-variant-numeric:tabular-nums}}@media(max-width:700px){.pm-count{margin:0}.pm-table-link{min-height:44px}}.pm-table-shell tbody tr{cursor:pointer}.pm-table-shell th[data-column=actions],.pm-table-shell td[data-column=actions]{text-align:right;white-space:nowrap}.pm-row-actions{white-space:nowrap;justify-content:flex-end;align-items:center;gap:6px;display:inline-flex;position:relative}.pm-row-action-btn{border:1px solid var(--pm-line);min-width:0;min-height:28px;color:var(--pm-ink);background:var(--pm-panel);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;justify-content:center;align-items:center;gap:4px;padding:0 9px;font-size:12px;font-weight:500;line-height:1;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pm-row-action-btn:hover:not(:disabled){background:var(--pm-soft);color:var(--pm-brand);border-color:#2457d659}.pm-row-action-btn:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-row-action-btn:disabled{opacity:.45;cursor:not-allowed}.pm-row-action-btn--primary{color:var(--pm-brand);background:var(--pm-brand-soft);border-color:#2554ce4d}.pm-row-action-btn--danger{color:var(--pm-danger);background:var(--pm-danger-soft);border-color:#b6362e3d}.pm-row-action-btn--danger:hover:not(:disabled){color:var(--pm-danger);background:#b6362e24;border-color:#b6362e73}.pm-row-action-btn--icon{min-width:28px;padding:0 6px}.pm-row-actions-menu{box-sizing:border-box;max-height:var(--radix-dropdown-menu-content-available-height);z-index:160;background:var(--pm-panel);border:1px solid #17191c1f;border-radius:8px;gap:2px;min-width:132px;padding:4px;display:grid;overflow-y:auto;box-shadow:0 10px 28px #17191c24}.pm-row-actions-item{width:100%;min-width:0;min-height:30px;color:var(--pm-ink);font:inherit;text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:flex}.pm-row-actions-item[data-highlighted]{background:var(--pm-soft);color:var(--pm-brand);outline:none}.pm-row-actions-item[data-disabled]{opacity:.45;cursor:not-allowed}.pm-row-actions-item--danger{color:var(--pm-danger)}.pm-row-actions-item--danger[data-highlighted]{background:var(--pm-danger-soft);color:var(--pm-danger)}.praxis-inspector-pane.pm-inspector{top:var(--praxis-topbar-height,0px);z-index:65;width:clamp(340px,var(--praxis-inspector-width,460px),min(720px,94vw));overflow-wrap:anywhere;border-left:1px solid var(--pm-line);background:var(--pm-panel);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);color:var(--pm-ink);flex-direction:column;display:flex;position:fixed;bottom:0;right:0;overflow:hidden;box-shadow:-8px 0 28px #17191c1a}.praxis-inspector-pane.pm-inspector,.praxis-inspector-pane.pm-inspector *{box-sizing:border-box}.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer{z-index:2;cursor:col-resize;background:0 0;width:6px;transition:background-color .15s;position:absolute;top:0;bottom:0;left:0}.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer:hover,.praxis-inspector-pane.pm-inspector .praxis-inspector-resizer[data-resizing=true]{background:#2554ce40}.pm-collapse-btn{border:1px solid var(--pm-line);min-height:30px;color:var(--pm-muted);background:var(--pm-panel);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;flex:none;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pm-collapse-btn:hover{background:var(--pm-soft);color:var(--pm-brand);border-color:#2457d659}.pm-collapse-btn:focus-visible{outline:2px solid var(--pm-focus);outline-offset:2px}.pm-policy-badges{flex-wrap:wrap;align-items:center;gap:4px;display:inline-flex}.pm-probe-card,.pm-policy-detail{border:1px solid var(--pm-border,#e2e8f0);background:var(--pm-surface-subtle,#f8fafc);border-radius:10px;margin:12px 0 16px;padding:12px}.pm-probe-card__head{justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;display:flex}.pm-probe-card__note{color:var(--pm-muted,#64748b);margin:6px 0 0;font-size:13px}.pm-probe-card__error{color:#dc2626;margin:6px 0 0;font-size:13px}.pm-probe-list{flex-direction:column;gap:8px;margin:8px 0 0;padding:0;list-style:none;display:flex}.pm-probe-row{border:1px solid var(--pm-border,#e2e8f0);background:#fff;border-radius:8px;flex-direction:column;gap:4px;padding:8px 10px;display:flex}.pm-probe-row__main{flex-wrap:wrap;align-items:center;gap:6px;font-size:13px;display:flex}.pm-probe-row__model{color:var(--pm-muted,#64748b);font-size:12px}.pm-probe-row__meta{color:var(--pm-muted,#64748b);gap:10px;font-size:12px;display:flex}.pm-policy-detail__group{margin-top:8px}.pm-policy-detail__label{color:var(--pm-muted,#64748b);margin-bottom:4px;font-size:12px;font-weight:600;display:block}.pm-policy-detail ul,.pm-policy-detail ol{flex-direction:column;gap:4px;margin:0;padding-left:18px;font-size:13px;display:flex}.pm-policy-section{border:1px solid var(--pm-border,#e2e8f0);background:var(--pm-surface-subtle,#f8fafc);border-radius:10px;flex-direction:column;grid-column:1/-1;gap:10px;padding:12px;display:flex}.pm-policy-section__head{justify-content:space-between;align-items:center;gap:8px;display:flex}.pm-policy-item{border:1px solid var(--pm-border,#e2e8f0);background:#fff;border-radius:8px;flex-direction:column;gap:8px;padding:10px;display:flex}.pm-policy-item__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;display:grid}.pm-policy-item__foot{justify-content:space-between;align-items:center;gap:8px;display:flex}.pm-checkbox{color:var(--pm-text,#0f172a);cursor:pointer;align-items:center;gap:6px;font-size:13px;display:inline-flex}.pm-table-shell .pm-domain{white-space:nowrap;text-overflow:ellipsis;max-width:clamp(140px,17vw,300px);font-family:monospace;display:block;overflow:hidden}.pm-table-shell td[data-column=health]{white-space:normal;min-width:135px}.pm-table-shell .pm-check{gap:2px;line-height:1.5;display:grid}.pm-check[data-ok=true]{color:var(--pm-success)}.pm-check[data-ok=false]{color:#b42318}.pm-table-shell :is(td,th)[data-column=audience],.pm-table-shell td[data-column=linked]{white-space:normal;overflow-wrap:anywhere;min-width:120px;max-width:200px}.pm-form>[hidden]{display:none}.pm-form>[data-praxis-tabs]{border-bottom:1px solid var(--pm-line);gap:16px;display:flex;overflow:auto}.pm-form>[data-praxis-tabs] [aria-selected=true]{border-bottom:2px solid var(--pm-brand);color:var(--pm-brand);border-radius:0}.pm-price-table{border-collapse:collapse;width:100%;margin:12px 0}.pm-price-table :is(th,td){text-align:right;border-bottom:1px solid var(--pm-line);padding:8px;font-size:13px}.pm-price-table :is(th,td):first-child{text-align:left}.pm-table-shell td[data-column=route] .pm-versioned small{text-overflow:ellipsis;white-space:nowrap;max-width:175px;overflow:hidden}.pm-table-shell td[data-column=status] .pm-versioned{justify-items:start;gap:4px}.pm-table-shell td[data-column=provider] small{white-space:nowrap}.pm-table-shell td[data-column=connection] .pm-versioned{justify-items:start;gap:4px}.pm-table-shell th[data-column=cost]{white-space:normal;min-width:130px;max-width:150px}.pm-table-shell td[data-column=health]{overflow-wrap:anywhere;max-width:205px}.pm-form>[data-praxis-tabs] button{flex-shrink:0}.pm-connect .pm-form-grid{align-items:start;gap:16px}.pm-connect .pm-credential-row{gap:10px}.pm-connect .pm-credential [role=status] label{align-items:center;gap:6px;padding:4px 8px;display:flex}.pm-mode-tabs{border-bottom:1px solid var(--praxis-line,#dce3ed);gap:24px;display:flex}.pm-mode-tabs button{color:var(--praxis-secondary,#50617a);font:inherit;cursor:pointer;background:0 0;border:0;border-bottom:2px solid #0000;margin-bottom:-1px;padding:8px 2px 10px;font-size:14px;font-weight:550}.pm-mode-tabs button:hover,.pm-mode-tabs button[aria-selected=true]{color:var(--praxis-action,#0954d8)}.pm-mode-tabs button[aria-selected=true]{border-bottom-color:currentColor}.pm-auth-panel{grid-template-columns:minmax(0,1fr);gap:12px;display:grid}.pm-auth-panel [role=note]{color:var(--praxis-secondary,#50617a);margin:0;font-size:13px}.pm-connect details{border-top:1px solid var(--praxis-line,#dce3ed);padding-top:14px}.pm-connect summary{cursor:pointer;color:var(--praxis-secondary,#50617a);align-items:center;gap:9px;font-size:13px;font-weight:550;display:flex}.pm-connect summary::-webkit-details-marker{display:none}.pm-connect summary:before{content:"";border:1.5px solid;border-width:0 1.5px 1.5px 0;width:7px;height:7px;transform:rotate(-45deg)}.pm-connect details[open] summary{margin-bottom:14px}.pm-connect details[open] summary:before{transform:rotate(45deg)}.pm-connect>div>.pm-form-grid>:last-child{grid-column:1/-1}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}', Rm = "praxis-llm-gateway-module-v0.2.21";
let Ip = 0;
function Su(t, i, r) {
  if (!(t instanceof HTMLElement)) throw new TypeError("Praxis Model mount container is invalid");
  if (JE(i), !i.hasCapability(No[r])) throw new TypeError("Praxis Model capability is missing");
  C3(), Ip += 1;
  const l = DT.createRoot(t);
  l.render(/* @__PURE__ */ h.jsx(Wz, { host: i, area: r }));
  let s = !0;
  return {
    unmount() {
      var u;
      s && (s = !1, l.unmount(), Ip -= 1, Ip === 0 && ((u = document.querySelector(`style[data-praxis-module="${Rm}"]`)) == null || u.remove()));
    }
  };
}
function y3(t, i) {
  return Su(t, i, "catalog");
}
function x3(t, i) {
  return Su(t, i, "connections");
}
function b3(t, i) {
  return Su(t, i, "pricing");
}
function S3(t, i) {
  return Su(t, i, "routes");
}
function C3() {
  if (document.querySelector(`style[data-praxis-module="${Rm}"]`)) return;
  const t = document.createElement("style");
  t.dataset.praxisModule = Rm, t.textContent = v3, document.head.append(t);
}
var S0;
(S0 = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || S0.register({
  provideChoices: D0,
  moduleKey: "praxis-llm-gateway",
  ownerService: "praxis-llm-gateway",
  version: "0.2.21",
  exports: {
    mountPraxisModelCatalogModule: y3,
    mountPraxisModelConnectionsModule: x3,
    mountPraxisModelPricingModule: b3,
    mountPraxisModelRoutesModule: S3
  }
});
export {
  y3 as mountPraxisModelCatalogModule,
  x3 as mountPraxisModelConnectionsModule,
  b3 as mountPraxisModelPricingModule,
  S3 as mountPraxisModelRoutesModule
};
