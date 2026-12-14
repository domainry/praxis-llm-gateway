import assert from "node:assert/strict";
import test from "node:test";

import { ApiFailure, parseConnection, validHeaderName, validHTTPSURL } from "../src/project-client";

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
