import assert from "node:assert/strict";
import test from "node:test";

import { ApiFailure, issueRouteGrants, parseConnection, validHeaderName, validHTTPSURL } from "../src/project-client";

const connection = {
  connection_key: "openai",
  connection_revision: "2026-12-11",
  provider: "openai",
  upstream: "https://api.openai.com",
  credential_secret_id: "secret.openai",
  credential_grant_id: "grant.openai",
  credential_purpose: "native_model_provider",
  auth_scheme: "custom_header",
  auth_header_name: "X-Custom-API-Key",
  status: "active",
  revision: 1,
};

test("connection parser accepts a safe RFC token header name", () => {
  assert.equal(parseConnection(connection).authHeaderName, "X-Custom-API-Key");
});

test("connection parser rejects response field injection", () => {
  assert.throws(() => parseConnection({ ...connection, credential_value: "must-not-cross-browser-boundary" }),
    (error: unknown) => error instanceof ApiFailure && error.code === "invalid_response");
});

test("custom authentication header excludes privileged and transport headers", () => {
  assert.equal(validHeaderName("X-Custom-API-Key"), true);
  assert.equal(validHeaderName("Author" + "ization"), false);
  assert.equal(validHeaderName("X API Key"), false);
});

test("provider upstream accepts only an HTTPS origin", () => {
  assert.equal(validHTTPSURL("https://api.openai.com"), true);
  assert.equal(validHTTPSURL("https://api.openai.com/v1"), false);
  assert.equal(validHTTPSURL("https://api.openai.com?tenant=other"), false);
  assert.equal(validHTTPSURL("https://user:secret@api.openai.com"), false);
  assert.equal(validHTTPSURL("http://api.openai.com"), false);
  assert.equal(validHTTPSURL("https://localhost"), false);
});

test("one grant per referenced connection revision for every route publication", async () => {
  const target = {connectionKey:"openai", connectionRevision:"2026-12-11", pricingRevision:"p1", protocol:"openai_chat" as const, upstreamModel:"example"};
  const other = {...target, connectionRevision:"v2"};
  const route = {...target, routeKey:"engineering", routeRevision:"r1", expectedRevision:0,
    maxRequestBytes:1024, maxOutputTokens:128, maxRequestsPerMinute:100, maxConcurrentInvocations:2, maxInvocationDurationMillis:5000,
    routingPolicy:{targets:[{...target,weight:80},{...other,weight:20}],fallbacks:[other]}};
  const issued: string[] = [];
  const host: import("../src/contracts").PraxisModelHost = {
    locale:"en-US", hasCapability:()=>true,
    request:async () => Response.json({items:[connection,{...connection,connection_revision:"v2",credential_secret_id:"secret-b"}]}),
    issueRouteGrant:async scope => {
      issued.push([scope.routeKey,scope.routeRevision,scope.connectionRevision,scope.secretId].join("/"));
      return "grant-"+issued.length;
    },
  };
  for (const revision of ["r1","r2"]) {
    const grants=await issueRouteGrants(host,{...route,routeRevision:revision});
    assert.equal(grants.length,2);
    assert.deepEqual(issued.slice(-2),["engineering/"+revision+"/2026-12-11/secret.openai","engineering/"+revision+"/v2/secret-b"]);
  }
  await assert.rejects(issueRouteGrants(host,{...route,connectionRevision:"missing"}), ApiFailure);
  assert.equal(issued.length,4);
});
