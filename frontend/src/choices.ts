import type { Choice } from "./choice";
import type { PraxisModelHost } from "./contracts";
import { listRoutes, listCatalog, listPricing, listConnections, type ModelRoute, type CursorPage } from "./project-client";

async function all<T>(read: (cursor?: string) => Promise<CursorPage<T>>, signal: AbortSignal) {
  const result: T[] = [];
  const seen = new Set<string>();
  let cursor: string | undefined;
  do {
    signal.throwIfAborted();
    const page = await read(cursor);
    result.push(...page.items);
    cursor = page.nextCursor;
    if (cursor && seen.has(cursor)) throw new Error("invalid_cursor");
    if (cursor) seen.add(cursor);
  } while (cursor);
  return result;
}

export async function provideChoices(host: PraxisModelHost, kind: string, signal: AbortSignal): Promise<Choice[]> {
  if (kind === "models") {
    const catalog = await all(cursor => listCatalog(host, cursor, signal), signal);
    return [...new Set(catalog.map(route => route.model))].map(value => ({ value, label: value }));
  }
  if (kind === "routes") {
    const routes = await all(cursor => listRoutes(host, cursor, signal), signal);
    return routes.filter(item => item.status === "published").map(item => ({
      value: item.routeKey, label: item.routeKey, detail: item.upstreamModel + " · " + item.routeRevision,
      meta: { routeRevision: item.routeRevision, connectionKey: item.connectionKey, connectionRevision: item.connectionRevision },
    }));
  }
  if (kind === "connections" || kind === "providers") {
    const connections = (await all(cursor => listConnections(host, cursor, signal), signal)).filter(item => item.status === "active");
    if (kind === "providers") return [...new Set(connections.map(item => item.provider))].map(value => ({ value, label: value }));
    return connections.map(item => ({
      value: item.connectionKey + "@" + item.connectionRevision, label: item.connectionKey,
      detail: item.provider + " · " + item.connectionRevision + " · " + new URL(item.upstream).hostname,
      meta: { connectionKey: item.connectionKey, connectionRevision: item.connectionRevision },
    }));
  }
  if (kind === "pricing") {
    const revisions = await all(cursor => listPricing(host, cursor, signal), signal);
    return revisions.filter(item => item.status === "published").map(item => ({
      value: item.pricingRevision, label: item.pricingRevision, detail: item.currency + " · " +
        item.inputProviderMicrosPerMillion / 1_000_000 + " / " + item.outputProviderMicrosPerMillion / 1_000_000,
    }));
  }
  throw new Error("unknown_choice");
}

export async function routeTemplates(host: PraxisModelHost, templates: Map<string, ModelRoute>, signal: AbortSignal) {
  const routes = await all(cursor => listRoutes(host, cursor, signal), signal);
  signal.throwIfAborted();
  templates.clear();
  for (const route of routes) templates.set(route.routeKey, route);
  return routes.map(item => ({ value: item.routeKey, label: item.routeKey, detail: item.upstreamModel + " · " + item.routeRevision }));
}
