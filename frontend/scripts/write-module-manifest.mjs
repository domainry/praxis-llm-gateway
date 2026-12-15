import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "../backend/internal/httpapi/frontendmodule/assets");
const entry = "/praxis/modules/praxis-llm-gateway/0.2.11/praxis-llm-gateway-module.v0.2.11.js";
const asset = await readFile(resolve(output, "praxis-llm-gateway-module.v0.2.11.js"));
const digest = createHash("sha256").update(asset).digest();

const definitions = [
  ["catalog", "/models/catalog", "mountPraxisModelCatalogModule", "model.catalog.read", "Models", "模型目录", "モデル"],
  ["connections", "/models/connections", "mountPraxisModelConnectionsModule", "model.connection.manage", "Connections", "供应商连接", "接続"],
  ["pricing", "/models/pricing", "mountPraxisModelPricingModule", "model.pricing.manage", "Pricing", "模型定价", "料金"],
  ["routes", "/models/routes", "mountPraxisModelRoutesModule", "model.route.manage", "Routes", "模型路由", "ルート"],
];
const manifest = {
  schema: "praxis-console-source-module-v1",
  module_key: "praxis-llm-gateway",
  owner_service: "praxis-llm-gateway",
  version: "0.2.11",
  shell_contract_version: "praxis-console-shell-v1",
  frontend_entry: entry,
  content_digest_sha256: digest.toString("hex"),
  integrity: `sha256-${digest.toString("base64")}`,
  routes: definitions.map(([, path, exportName, capability]) => ({ path, export: exportName, required_capabilities: [capability] })),
  navigation: definitions.map(([key, route, , capability, en, zh, ja]) => ({
    group: "resources", key: `model-${key}`, route, icon: "bot",
    labels: { "en-US": en, "zh-CN": zh, "ja-JP": ja },
    required_capabilities: [capability],
  })),
  api_bindings: [{
    audience: "praxis-llm-gateway",
    path_prefixes: ["/api/model-management/v1/"],
    methods: ["GET", "POST"],
    browser_session_path: "/api/model/v1/auth",
  }],
  locales: ["en-US", "zh-CN", "ja-JP"],
  minimum_console_version: "0.1.0",
};
await writeFile(resolve(output, "module.json"), `${JSON.stringify(manifest, null, 2)}\n`, { mode: 0o644 });
