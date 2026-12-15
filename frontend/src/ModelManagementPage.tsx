import { provideChoices, routeTemplates } from "./choices";
import { modelCapabilities } from "./contracts";
import { type ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { ArrowLeft, ArrowRight, Plus, Search } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import type { ModelWorkArea, PraxisModelHost } from "./contracts";
import { translator, type Translator } from "./i18n";
import {
  ApiFailure,
  disableRoute,
  listCatalog,
  listConnections,
  listPricing,
  listRoutes,
  probeRoute,
  publishConnection,
  publishPricing,
  publishRoute,
  retirePricing,
  revokeConnection,
  validHTTPSURL,
  validHeaderName,
  validIdentifier,
  validPricingIdentifier,
  type AuthScheme,
  type CatalogRoute,
  type CursorPage,
  type ModelAccessRuleConfig,
  type ModelProtocol,
  type ModelRoute,
  type OverrideScopeType,
  type PricingRevision,
  type ProviderConnection,
  type PublishConnectionInput,
  type PublishPricingInput,
  type PublishRouteInput,
  type RouteFallbackConfig,
  type RouteOverrideConfig,
  type RouteProbeResult,
  type RouteTargetConfig,
  type RoutingPolicy,
  type RoutingStrategy,
} from "./project-client";
import { AlertDialog, AlertDialogCancel, AlertDialogContent, Badge, Button, Dialog, DialogContent, Input, InspectorPane, RowActions, Select, TableLink, type RowActionItem } from "./components/ui";

type DisplayItem =
  | { kind: "catalog"; value: CatalogRoute }
  | { kind: "connections"; value: ProviderConnection }
  | { kind: "pricing"; value: PricingRevision }
  | { kind: "routes"; value: ModelRoute };

interface PageState {
  items: DisplayItem[];
  nextCursor?: string;
}

export function ModelManagementPage({ host, area }: { host: PraxisModelHost; area: ModelWorkArea }) {
  const t = useMemo(() => translator(host.locale), [host.locale]);
  const [state, setState] = useState<PageState>({ items: [] });
  const [loading, setLoading] = useState(true);
  const [failure, setFailure] = useState(false);
  const [reload, setReload] = useState(0);
  const [page, setPage] = useState(0);
  const [cursors, setCursors] = useState<string[]>([""]);
  const [pageSize, setPageSize] = useState(20);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [protocol, setProtocol] = useState("");
  const hasFilters = Boolean(query.trim() || status || protocol);
  function clearFilters() {
    setQuery("");
    setStatus("");
    setProtocol("");
  }
  const [selected, setSelected] = useState<DisplayItem>();
  const [createOpen, setCreateOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState<ModelRoute>();
  const [dangerTarget, setDangerTarget] = useState<DisplayItem>();
  const [probeStates, setProbeStates] = useState<Record<string, { loading: boolean; result?: RouteProbeResult; error?: boolean }>>({});

  async function runProbe(route: ModelRoute) {
    setSelected({ kind: "routes", value: route });
    setProbeStates((prev) => ({ ...prev, [route.routeKey]: { loading: true, result: prev[route.routeKey]?.result } }));
    try {
      const result = await probeRoute(host, route.routeKey);
      setProbeStates((prev) => ({ ...prev, [route.routeKey]: { loading: false, result } }));
    } catch {
      setProbeStates((prev) => ({ ...prev, [route.routeKey]: { loading: false, error: true } }));
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setFailure(false);
    void loadArea(host, area, cursors[page] || undefined, controller.signal, pageSize)
      .then((value) => { if (!controller.signal.aborted) setState(value); })
      .catch(() => { if (!controller.signal.aborted) setFailure(true); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [host, area, page, cursors, pageSize, reload]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return state.items.filter((item) => {
      const matchesQuery = normalized === "" || searchable(item).includes(normalized);
      const matchesStatus = status === "" || itemStatus(item) === status;
      const matchesProtocol = !protocol || (item.kind === "catalog" && item.value.protocol === protocol);
      return matchesQuery && matchesStatus && matchesProtocol;
    });
  }, [query, state.items, status, protocol]);
  const protocols = Array.from(new Set(state.items.flatMap((item) => item.kind === "catalog" ? [item.value.protocol] : [])));
  const inactive = state.items.filter((item) => ["revoked", "retired", "disabled"].includes(itemStatus(item))).length;
  const columns = useMemo(
    () => columnsFor(area, t, setSelected, setDangerTarget, (route) => { setEditingRoute(route); setCreateOpen(true); }, runProbe),
    [area, t],
  );
  const table = useReactTable({ data: filtered, columns, getCoreRowModel: getCoreRowModel() });
  const meta = areaMeta(area, t);
  const emptyLabel = { catalog: "emptyCatalog", connections: "emptyConnections", pricing: "emptyPricing", routes: "emptyRoutes" } as const;

  function completeMutation() {
    setCreateOpen(false);
    setEditingRoute(undefined);
    setDangerTarget(undefined);
    setSelected(undefined);
    setReload((value) => value + 1);
  }

  function changePageSize(nextSize: number) {
    setPageSize(nextSize);
    setPage(0);
    setCursors([""]);
  }

  function nextPage() {
    if (!state.nextCursor) return;
    setCursors((current) => [...current.slice(0, page + 1), state.nextCursor ?? ""]);
    setPage((value) => value + 1);
  }

  return <main className="pm-page">
    <header className="pm-page-header">
      <div className="pm-title-block">
        <div className="praxis-title">
          <h1>{meta.title}</h1>
          <praxis-tip label={meta.title || meta.boundaryTitle} text={[meta.description, meta.boundaryDescription].filter(Boolean).join("\n\n")} />
        </div>
      </div>
      {meta.action ? <Button variant="primary" onClick={() => { setEditingRoute(undefined); setCreateOpen(true); }}><Plus size={16} aria-hidden="true" />{meta.action}</Button> : null}
    </header>

    <section className="pm-workspace" data-area={area} aria-busy={loading}>
      {!failure && !loading && area !== "catalog" && <div className="pm-summary" aria-label={t.text("total")}>
        <Summary label={t.text("total")} value={state.items.length} />
        <Summary label={t.text(area === "connections" ? "active" : "published")} value={state.items.length - inactive} tone="success" />
        <Summary label={t.text(area === "connections" ? "revoked" : area === "pricing" ? "retired" : "disabled")} value={inactive} tone={inactive > 0 ? "warning" : undefined} />
      </div>}
      <div className="pm-toolbar">
        <label className="pm-search">
          <span className="pm-sr-only">{t.text("search")}</span>
          <Search size={16} aria-hidden="true" />
          <Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={meta.searchPlaceholder} />
        </label>
        {area === "catalog" && <Select aria-label={t.text("protocol")} value={protocol}
          onChange={(event) => setProtocol(event.target.value)}
          options={[{ value: "", label: t.text("allProtocols") }, ...protocols.map((value) => ({ value, label: protocolLabel(value) }))]} />}
        {area !== "catalog" ? (
          <Select
            aria-label={t.text("status")}
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            options={[
              { value: "", label: t.text("allStatuses") },
              ...statusOptions(area).map((value) => ({ value, label: t.text(value) })),
            ]}
          />
        ) : null}
        {hasFilters && filtered.length > 0 && <Button variant="ghost" onClick={clearFilters}>{t.text("filterReset")}</Button>}
        {hasFilters && !loading && !failure && <span role="status" className="pm-count">{t.text("matching", { count: filtered.length })}</span>}
      </div>

      <div className="pm-table-shell" data-praxis-records>
        <table>
          <thead>{table.getHeaderGroups().map((group) => <tr key={group.id}>{group.headers.map((header) => <th key={header.id} data-column={header.column.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr>)}</thead>
          <tbody>
            {loading ? <StateRow columns={columns.length} text={t.text("loading")} /> : null}
            {!loading && failure ? <StateRow columns={columns.length} text={t.text("loadFailed")} action={t.text("retry")} onAction={() => setReload((value) => value + 1)} /> : null}
            {!loading && !failure && table.getRowModel().rows.length === 0 ? <StateRow columns={columns.length} text={t.text(hasFilters ? "noMatch" : emptyLabel[area])} action={hasFilters ? t.text("filterReset") : undefined} onAction={clearFilters} /> : null}
            {!loading && !failure ? table.getRowModel().rows.map((row) => <tr key={row.id} onClick={() => setSelected((current) => (current && itemTitle(current) === itemTitle(row.original) && itemRevision(current) === itemRevision(row.original) ? undefined : row.original))}>{row.getVisibleCells().map((cell) => <td key={cell.id} data-column={cell.column.id} data-label={typeof cell.column.columnDef.header === "string" ? cell.column.columnDef.header : undefined}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>) : null}
          </tbody>
        </table>
      </div>
      {(state.items.length > 0 || page > 0) && <footer className="pm-pagination">
        <span>{t.text("page", { page: page + 1 })}</span>
        <div className="pm-pagination__controls">
          <label>
            <span>{t.text("rowsPerPage")}</span>
            <Select
              aria-label={t.text("rowsPerPage")}
              value={String(pageSize)}
              onChange={(event) => changePageSize(Number(event.target.value))}
              options={[
                { value: "10", label: "10" },
                { value: "20", label: "20" },
                { value: "50", label: "50" },
                { value: "100", label: "100" },
              ]}
            />
          </label>
          <Button variant="ghost" disabled={page === 0 || loading} onClick={() => setPage((value) => value - 1)}><ArrowLeft size={16} aria-hidden="true" />{t.text("previous")}</Button>
          <Button variant="ghost" disabled={!state.nextCursor || loading} onClick={nextPage}>{t.text("next")}<ArrowRight size={16} aria-hidden="true" /></Button>
        </div>
      </footer>}
    </section>

    <DetailsDrawer
      item={selected}
      t={t}
      probeState={selected?.kind === "routes" ? probeStates[selected.value.routeKey] : undefined}
      onProbe={selected?.kind === "routes" ? () => void runProbe(selected.value) : undefined}
      onOpenChange={(open) => { if (!open) setSelected(undefined); }}
      onDanger={setDangerTarget}
    />
    <CreateDialog
      area={area}
      open={createOpen}
      initialRoute={editingRoute}
      host={host}
      t={t}
      onOpenChange={(open) => { setCreateOpen(open); if (!open) setEditingRoute(undefined); }}
      onComplete={completeMutation}
    />
    <DangerDialog target={dangerTarget} host={host} t={t} onOpenChange={(open) => { if (!open) setDangerTarget(undefined); }} onComplete={completeMutation} />
  </main>;
}

async function loadArea(host: PraxisModelHost, area: ModelWorkArea, cursor: string | undefined, signal: AbortSignal, limit: number): Promise<PageState> {
  let page: CursorPage<CatalogRoute | ProviderConnection | PricingRevision | ModelRoute>;
  switch (area) {
    case "catalog": page = await listCatalog(host, cursor, signal, limit); break;
    case "connections": page = await listConnections(host, cursor, signal, limit); break;
    case "pricing": page = await listPricing(host, cursor, signal, limit); break;
    case "routes": page = await listRoutes(host, cursor, signal, limit); break;
  }
  return { items: page.items.map((value) => ({ kind: area, value } as DisplayItem)), ...(page.nextCursor ? { nextCursor: page.nextCursor } : {}) };
}

function areaMeta(area: ModelWorkArea, t: Translator) {
  switch (area) {
    case "catalog": return {
      title: t.text("catalogTitle"), description: t.text("catalogDescription"), boundaryTitle: t.text("catalogBoundaryTitle"),
      boundaryDescription: t.text("catalogBoundaryDescription"), searchPlaceholder: t.text("searchCatalogPlaceholder"),
    };
    case "connections": return {
      title: t.text("connectionsTitle"), description: t.text("connectionsDescription"), boundaryTitle: t.text("connectionsBoundaryTitle"),
      boundaryDescription: t.text("connectionsBoundaryDescription"), searchPlaceholder: t.text("searchConnectionsPlaceholder"), action: t.text("publishConnection"),
    };
    case "pricing": return {
      title: t.text("pricingTitle"), description: t.text("pricingDescription"), boundaryTitle: t.text("pricingBoundaryTitle"),
      boundaryDescription: t.text("pricingBoundaryDescription"), searchPlaceholder: t.text("searchPricingPlaceholder"), action: t.text("publishPricing"),
    };
    case "routes": return {
      title: t.text("routesTitle"), description: t.text("routesDescription"), boundaryTitle: t.text("routesBoundaryTitle"),
      boundaryDescription: t.text("routesBoundaryDescription"), searchPlaceholder: t.text("searchRoutesPlaceholder"), action: t.text("publishRoute"),
    };
  }
}

// Keep the integer representation for editing. The list compares money in the row currency.
function pricePerMillion(micros: number, t: Translator) {
  const units = Math.trunc(micros / 1_000_000);
  const fraction = String(micros % 1_000_000).padStart(6, "0").replace(/0+$/, "");
  return t.number(units) + "." + fraction.padEnd(2, "0");
}

function columnsFor(
  area: ModelWorkArea,
  t: Translator,
  select: (value: DisplayItem) => void,
  onDanger: (value: DisplayItem) => void,
  onEditRoute: (route: ModelRoute) => void,
  onProbeRoute: (route: ModelRoute) => void,
): ColumnDef<DisplayItem>[] {
  const open = (item: DisplayItem, label: string) => {
    const version = item.kind === "pricing" ? undefined : item.kind === "connections" ? item.value.connectionRevision : item.value.routeRevision;
    return <TableLink onClick={() => select(item)}>
      <strong>{label}</strong>{version && <small>{version}</small>}
    </TableLink>;
  };
  const actionsColumn: ColumnDef<DisplayItem> = {
    id: "actions",
    header: t.text("actions"),
    cell: ({ row }) => {
      const item = row.original;
      const items: RowActionItem[] = [];
      if (item.kind === "connections") {
        items.push({ key: "revoke", label: t.text("revoke"), variant: "danger", disabled: item.value.status !== "active", onClick: () => onDanger(item) });
      } else if (item.kind === "pricing") {
        items.push({ key: "retire", label: t.text("retire"), variant: "danger", disabled: item.value.status !== "published", onClick: () => onDanger(item) });
      } else if (item.kind === "routes") {
        items.push(
          { key: "probe", label: t.text("probeRoute"), disabled: item.value.status !== "published", onClick: () => onProbeRoute(item.value) },
          { key: "edit", label: t.text("editRoute"), onClick: () => onEditRoute(item.value) },
          { key: "disable", label: t.text("disable"), variant: "danger", disabled: item.value.status !== "published", onClick: () => onDanger(item) },
        );
      }
      return <RowActions moreLabel={t.text("moreActions")} actions={items} />;
    },
  };
  if (area === "catalog") return [
    { id: "route", header: t.text("routeKey"), cell: ({ row }) => open(row.original, row.original.kind === "catalog" ? row.original.value.routeKey : "") },
    { id: "model", header: t.text("model"), cell: ({ row }) => row.original.kind === "catalog" ? <Code>{row.original.value.model}</Code> : null },
    { id: "protocol", header: t.text("protocol"), cell: ({ row }) => row.original.kind === "catalog" ? protocolLabel(row.original.value.protocol) : null },
    { id: "limit", header: t.text("maxOutputTokens"), cell: ({ row }) => row.original.kind === "catalog" ? t.number(row.original.value.maxOutputTokens) : null },
  ];
  if (area === "connections") return [
    { id: "connection", header: t.text("connectionKey"), cell: ({ row }) => open(row.original, row.original.kind === "connections" ? row.original.value.connectionKey : "") },
    { id: "provider", header: t.text("provider"), cell: ({ row }) => row.original.kind === "connections" ? row.original.value.provider : null },
    { id: "upstream", header: t.text("upstream"), cell: ({ row }) => row.original.kind === "connections" ? <Code>{safeHost(row.original.value.upstream)}</Code> : null },
    { id: "auth", header: t.text("authScheme"), cell: ({ row }) => row.original.kind === "connections" ? authLabel(row.original.value.authScheme, t) : null },
    { id: "status", header: t.text("status"), cell: ({ row }) => row.original.kind === "connections" ? <StatusBadge status={row.original.value.status} t={t} /> : null },
    actionsColumn,
  ];
  if (area === "pricing") return [
    { id: "pricing", header: t.text("pricingRevision"), cell: ({ row }) => open(row.original, row.original.kind === "pricing" ? row.original.value.pricingRevision : "") },
    { id: "currency", header: t.text("currency"), cell: ({ row }) => row.original.kind === "pricing" ? row.original.value.currency : null },
    { id: "input", header: t.text("inputPrice"), cell: ({ row }) => row.original.kind === "pricing" ? pricePerMillion(row.original.value.inputProviderMicrosPerMillion, t) : null },
    { id: "output", header: t.text("outputPrice"), cell: ({ row }) => row.original.kind === "pricing" ? pricePerMillion(row.original.value.outputProviderMicrosPerMillion, t) : null },
    { id: "status", header: t.text("status"), cell: ({ row }) => row.original.kind === "pricing" ? <StatusBadge status={row.original.value.status} t={t} /> : null },
    actionsColumn,
  ];
  return [
    { id: "route", header: t.text("routeKey"), cell: ({ row }) => open(row.original, row.original.kind === "routes" ? row.original.value.routeKey : "") },
    { id: "model", header: t.text("upstreamModel"), cell: ({ row }) => row.original.kind === "routes" ? <Code>{row.original.value.upstreamModel}</Code> : null },
    { id: "connection", header: t.text("connectionKey"), cell: ({ row }) => row.original.kind === "routes" ? <span className="pm-versioned">{row.original.value.connectionKey}<small>{row.original.value.connectionRevision}</small></span> : null },
    { id: "policy", header: t.text("routingPolicyColumn"), cell: ({ row }) => row.original.kind === "routes" ? <RoutingPolicyBadges policy={row.original.value.routingPolicy} t={t} /> : null },
    { id: "status", header: t.text("status"), cell: ({ row }) => row.original.kind === "routes" ? <StatusBadge status={row.original.value.status} t={t} /> : null },
    actionsColumn,
  ];
}

function RoutingPolicyBadges({ policy, t }: { policy?: RoutingPolicy; t: Translator }) {
  const weightedCount = policy?.strategy === "weighted" ? (policy.targets?.length ?? 0) : 0;
  const fallbackCount = policy?.fallbacks?.length ?? 0;
  const overrideCount = policy?.overrides?.length ?? 0;
  if (weightedCount === 0 && fallbackCount === 0 && overrideCount === 0) {
    return <Badge tone="neutral">{t.text("routingDirectBadge")}</Badge>;
  }
  return <div className="pm-policy-badges">
    {weightedCount > 0 ? <Badge tone="success">{t.text("routingWeightedBadge", { count: weightedCount })}</Badge> : null}
    {fallbackCount > 0 ? <Badge tone="warning">{t.text("routingFallbackBadge", { count: fallbackCount })}</Badge> : null}
    {overrideCount > 0 ? <Badge tone="neutral">{t.text("routingOverrideBadge", { count: overrideCount })}</Badge> : null}
  </div>;
}

function DetailsDrawer({
  item,
  t,
  probeState,
  onProbe,
  onOpenChange,
  onDanger,
}: {
  item?: DisplayItem;
  t: Translator;
  probeState?: { loading: boolean; result?: RouteProbeResult; error?: boolean };
  onProbe?: () => void;
  onOpenChange(open: boolean): void;
  onDanger(item: DisplayItem): void;
}) {
  if (!item) return null;
  const facts = details(item, t);
  const canMutate = item.kind === "connections" ? item.value.status === "active" : item.kind === "pricing" ? item.value.status === "published" : item.kind === "routes" ? item.value.status === "published" : false;
  const routePolicy = item.kind === "routes" ? item.value.routingPolicy : undefined;
  const [copiedCurl, setCopiedCurl] = useState(false);
  const copyRouteCurl = () => {
    if (item.kind !== "routes") return;
    const origin = typeof window !== "undefined" ? window.location.origin : "http://127.0.0.1:31800";
    const snippet = `curl -X POST "${origin}/api/llm/routes/${item.value.routeKey}/v1/chat/completions" \\\n  -H "Authorization: Bearer <YOUR_TOKEN>" \\\n  -H "Content-Type: application/json" \\\n  -d '{"model":"${item.value.upstreamModel}","messages":[{"role":"user","content":"Hello"}]}'`;
    void navigator.clipboard?.writeText(snippet).then(() => {
      setCopiedCurl(true);
      window.setTimeout(() => setCopiedCurl(false), 1800);
    });
  };
  return <InspectorPane open title={itemTitle(item)} description={t.text("detailsDescription")} collapseLabel={t.text("collapse")} onClose={() => onOpenChange(false)}>
    <div className="pm-detail-status"><StatusBadge status={itemStatus(item)} t={t} /><span>{t.text("revision")}: {itemRevision(item)}</span></div>
    {item.kind === "routes" && (probeState || onProbe) ? (
      <section className="pm-probe-card">
        <div className="pm-probe-card__head">
          <strong>{t.text("probeResultTitle")}</strong>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <Button variant="ghost" type="button" onClick={copyRouteCurl}>
              {copiedCurl ? "已复制 cURL" : "复制 cURL"}
            </Button>
            {onProbe && item.value.status === "published" ? (
              <Button variant="ghost" disabled={probeState?.loading} onClick={onProbe}>
                {probeState?.loading ? t.text("probeRunning") : t.text("probeRetest")}
              </Button>
            ) : null}
          </div>
        </div>
        {probeState?.loading ? <p className="pm-probe-card__note">{t.text("probeRunning")}</p> : null}
        {probeState?.error ? <p className="pm-probe-card__error">{t.text("probeFailed")}</p> : null}
        {probeState?.result ? (
          <ul className="pm-probe-list">
            {probeState.result.targets.map((target, idx) => (
              <li key={`${target.role}-${target.connectionKey}-${idx}`} className="pm-probe-row">
                <div className="pm-probe-row__main">
                  <Badge tone={target.reachable ? "success" : "danger"}>{target.reachable ? t.text("probeReachable") : t.text("probeUnreachable")}</Badge>
                  <Code>{target.connectionKey}@{target.connectionRevision}</Code>
                  <span className="pm-probe-row__model">{target.upstreamModel}</span>
                </div>
                <div className="pm-probe-row__meta">
                  <span>{target.latencyMs} ms</span>
                  {target.httpStatus > 0 ? <span>HTTP {target.httpStatus}</span> : null}
                  {target.errorClass ? <span>{target.errorClass}</span> : null}
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    ) : null}
    {routePolicy && (routePolicy.targets?.length || routePolicy.fallbacks?.length || routePolicy.overrides?.length) ? (
      <section className="pm-policy-detail">
        <strong>{t.text("routingPolicyColumn")}</strong>
        {routePolicy.strategy === "weighted" && routePolicy.targets?.length ? (
          <div className="pm-policy-detail__group">
            <span className="pm-policy-detail__label">{t.text("weightedTargetsGroup")}</span>
            <ul>{routePolicy.targets.map((target, idx) => <li key={idx}><Code>{target.connectionKey}@{target.connectionRevision}</Code> → <Code>{target.upstreamModel}</Code> ({target.weight}%)</li>)}</ul>
          </div>
        ) : null}
        {routePolicy.fallbacks?.length ? (
          <div className="pm-policy-detail__group">
            <span className="pm-policy-detail__label">{t.text("fallbackChainGroup")}</span>
            <ol>{routePolicy.fallbacks.map((fb, idx) => <li key={idx}><Code>{fb.connectionKey}@{fb.connectionRevision}</Code> → <Code>{fb.upstreamModel}</Code></li>)}</ol>
          </div>
        ) : null}
        {routePolicy.overrides?.length ? (
          <div className="pm-policy-detail__group">
            <span className="pm-policy-detail__label">{t.text("overridesGroup")}</span>
            <ul>{routePolicy.overrides.map((ov, idx) => <li key={idx}><Badge tone="neutral">{ov.scopeType}:{ov.scopeId}</Badge> → <Code>{ov.connectionKey}@{ov.connectionRevision}</Code> / <Code>{ov.upstreamModel}</Code></li>)}</ul>
          </div>
        ) : null}
      </section>
    ) : null}
    <dl className="pm-detail-grid">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    {canMutate ? <div className="pm-drawer-actions"><Button variant="danger" onClick={() => onDanger(item)}>{dangerLabel(item, t)}</Button></div> : null}
  </InspectorPane>;
}

function CreateDialog({ area, open, initialRoute, host, t, onOpenChange, onComplete }: { area: ModelWorkArea; open: boolean; initialRoute?: ModelRoute; host: PraxisModelHost; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }) {
  if (area === "catalog") return null;
  if (area === "connections") return <ConnectionDialog open={open} host={host} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
  if (area === "pricing") return <PricingDialog open={open} host={host} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
  return <RouteDialog open={open} initialRoute={initialRoute} host={host} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
}

const llmProviderPresets: Array<{ label: string; provider: string; upstream: string; authScheme: AuthScheme; connectionKey: string }> = [
  { label: "OpenAI", provider: "openai", upstream: "https://api.openai.com/v1", authScheme: "bearer", connectionKey: "openai-main" },
  { label: "Anthropic", provider: "anthropic", upstream: "https://api.anthropic.com", authScheme: "x_api_key", connectionKey: "anthropic-main" },
  { label: "Google Gemini", provider: "google", upstream: "https://generativelanguage.googleapis.com", authScheme: "bearer", connectionKey: "gemini-main" },
  { label: "DeepSeek", provider: "deepseek", upstream: "https://api.deepseek.com/v1", authScheme: "bearer", connectionKey: "deepseek-main" },
  { label: "OpenRouter", provider: "openrouter", upstream: "https://openrouter.ai/api/v1", authScheme: "bearer", connectionKey: "openrouter-main" },
  { label: "通义千问", provider: "qwen", upstream: "https://dashscope.aliyuncs.com/compatible-mode/v1", authScheme: "bearer", connectionKey: "qwen-main" },
];

function ConnectionDialog({ open, host, t, onOpenChange, onComplete }: DialogProps) {
  const canQuickSecret = Boolean(host.provisionSecretGrant);
  const empty: PublishConnectionInput = { connectionKey: "", connectionRevision: "v1", provider: "", upstream: "", credentialSecretId: "", credentialGrantId: "", credentialPurpose: "native_model_provider", authScheme: "bearer" };
  const [mode, setMode] = useState<"quick" | "existing">(canQuickSecret ? "quick" : "existing");
  const [fields, setFields] = useState<PublishConnectionInput>(empty);
  const [apiKey, setApiKey] = useState("");
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; text: string; models?: string[] }>();
  const mutation = useMutation();
  useEffect(() => { if (!open) { setFields(empty); setApiKey(""); setTestResult(undefined); mutation.reset(); } }, [open]);
  async function testUpstreamKey() {
    if (!fields.upstream.trim() || !apiKey.trim()) return;
    setTesting(true);
    setTestResult(undefined);
    const start = performance.now();
    try {
      const base = fields.upstream.trim().replace(/\/+$/, "");
      const url = base.endsWith("/models") ? base : base.endsWith("/v1") ? `${base}/models` : `${base}/v1/models`;
      const headers: Record<string, string> = { Accept: "application/json" };
      if (fields.authScheme === "x_api_key") headers["x-api-key"] = apiKey.trim();
      else if (fields.authScheme === "custom_header" && fields.authHeaderName) headers[fields.authHeaderName] = apiKey.trim();
      else headers.Authorization = `Bearer ${apiKey.trim()}`;
      const res = await fetch(url, { headers });
      const ms = Math.round(performance.now() - start);
      if (!res.ok) throw new Error(`HTTP ${res.status} (${ms}ms)`);
      const body = await res.json().catch(() => ({})) as { data?: Array<{ id?: string }> };
      const models = (body.data ?? []).map((m) => m.id).filter((id): id is string => Boolean(id)).slice(0, 12);
      setTestResult({ ok: true, text: `连通成功（${ms}ms），发现 ${body.data?.length ?? 0} 个上游模型`, models });
    } catch (err) {
      setTestResult({ ok: false, text: `测活提示：${err instanceof Error ? err.message : "CORS 或网络受限"}（仍可直接保存连接）` });
    } finally {
      setTesting(false);
    }
  }
  const update = <K extends keyof PublishConnectionInput>(key: K, value: PublishConnectionInput[K]) => setFields((current) => ({ ...current, [key]: value }));
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const headerValid = fields.authScheme !== "custom_header" ? !fields.authHeaderName : validHeaderName(fields.authHeaderName);
    if (!validIdentifier(fields.connectionKey) || !validIdentifier(fields.connectionRevision) || !validIdentifier(fields.provider) || !validHTTPSURL(fields.upstream) || !headerValid) {
      mutation.markInvalid();
      return;
    }
    if (mode === "quick" && host.provisionSecretGrant) {
      if (!apiKey.trim()) { mutation.markInvalid(); return; }
      await mutation.run(async () => {
        const provisioned = await host.provisionSecretGrant!({
          name: `llm-${fields.connectionKey}`,
          kind: "provider_api_key",
          secretValue: apiKey.trim(),
          purpose: "native_model_provider",
          connectionKey: fields.connectionKey,
          connectionRevision: fields.connectionRevision,
          routeKey: fields.connectionKey,
          routeRevision: fields.connectionRevision,
        });
        const input = {
          ...fields,
          credentialSecretId: provisioned.secretId,
          credentialGrantId: provisioned.grantId,
          ...(fields.authScheme === "custom_header" ? {} : { authHeaderName: undefined }),
        };
        await publishConnection(host, input);
        setApiKey("");
      }, onComplete);
      return;
    }
    if (!validIdentifier(fields.credentialSecretId) || !validIdentifier(fields.credentialGrantId)) { mutation.markInvalid(); return; }
    const input = { ...fields, ...(fields.authScheme === "custom_header" ? {} : { authHeaderName: undefined }) };
    await mutation.run(() => publishConnection(host, input), onComplete);
  }
  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={t.text("connectionDialogTitle")} description={t.text("connectionDialogDescription")} closeLabel={t.text("close")}>
    <form className="pm-form" onSubmit={submit}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", marginBottom: "8px" }}>
        <span style={{ fontSize: "12px", color: "#64748b" }}>快速预设：</span>
        {llmProviderPresets.map((preset) => (
          <Button key={preset.provider} type="button" variant="ghost" onClick={() => setFields((cur) => ({ ...cur, provider: preset.provider, upstream: preset.upstream, authScheme: preset.authScheme, connectionKey: preset.connectionKey, connectionRevision: cur.connectionRevision || "v1" }))}>
            {preset.label}
          </Button>
        ))}
      </div>
      {canQuickSecret ? (
        <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
          <Button type="button" variant={mode === "quick" ? "primary" : "ghost"} onClick={() => setMode("quick")}>一步填入 API Key（推荐）</Button>
          <Button type="button" variant={mode === "existing" ? "primary" : "ghost"} onClick={() => setMode("existing")}>选择已有密钥</Button>
        </div>
      ) : null}
      <div className="pm-form-grid">
        <Field label={t.text("connectionKey")}><Input value={fields.connectionKey} onChange={(event) => setFields({ ...fields, connectionKey: event.target.value, credentialGrantId: "" })} required autoFocus /></Field>
        <Field label={t.text("connectionRevision")}><Input value={fields.connectionRevision} onChange={(event) => setFields({ ...fields, connectionRevision: event.target.value, credentialGrantId: "" })} required /></Field>
        <Field label={t.text("provider")}><praxis-choice config={{ label: t.text("provider"), value: fields.provider, custom: true, required: true,
          load: signal => provideChoices(host, "providers", signal), onPick: provider => update("provider", provider) }} /></Field>
        <Field label={t.text("upstream")}><Input type="url" value={fields.upstream} onChange={(event) => update("upstream", event.target.value)} placeholder="https://" required /></Field>
        <h3 className="praxis-title">{t.text("credentialGroup")}<praxis-tip label={t.text("credentialGroup")} text={t.text("noCredentialHint")} /></h3>
        {mode === "quick" && canQuickSecret ? (
          <Field label="供应商 API Key">
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <Input type="password" autoComplete="new-password" placeholder="sk-...（自动加密托管到组织密钥并签发授权）" value={apiKey} onChange={(event) => setApiKey(event.target.value)} required />
              <Button type="button" disabled={testing || !apiKey.trim() || !fields.upstream.trim()} onClick={() => void testUpstreamKey()}>
                {testing ? "测试中..." : "测活"}
              </Button>
            </div>
            {testResult ? (
              <div style={{ marginTop: "6px", fontSize: "12px", color: testResult.ok ? "#047857" : "#b45309" }} role="status">
                <div>{testResult.text}</div>
                {testResult.models?.length ? (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "4px" }}>
                    {testResult.models.map((m) => <Code key={m}>{m}</Code>)}
                  </div>
                ) : null}
              </div>
            ) : null}
          </Field>
        ) : (
          <>
            <Field label={t.text("credentialSecretId")}><praxis-choice config={{ label: t.text("credentialSecretId"), value: fields.credentialSecretId, required: true,
              emptyText: host.choices?.modelSecrets ? t.text("noSecrets") : undefined, load: host.choices?.modelSecrets,
              custom: !host.choices?.modelSecrets, onPick: credentialSecretId => setFields(current => ({ ...current, credentialSecretId, credentialGrantId: "" })) }} /></Field>
            <Field label={t.text("credentialGrantId")}><praxis-choice config={{ label: t.text("credentialGrantId"), value: fields.credentialGrantId, required: true, disabled: !fields.credentialSecretId,
              parent: fields.credentialSecretId, emptyText: host.choices?.modelGrants ? t.text("noModelGrants") : undefined,
              load: host.choices?.modelGrants, custom: !host.choices?.modelGrants,
              onPick: (credentialGrantId, item) => setFields(current => ({ ...current, credentialGrantId,
                connectionKey: item?.meta?.connectionKey ?? current.connectionKey,
                connectionRevision: item?.meta?.connectionRevision ?? current.connectionRevision })) }} /></Field>
          </>
        )}
        <Field label={t.text("authScheme")}><Select value={fields.authScheme} onChange={(event) => setFields({ ...fields, authScheme: event.target.value as AuthScheme, authHeaderName: undefined })} options={[{ value: "bearer", label: t.text("bearer") }, { value: "x_api_key", label: t.text("xApiKey") }, { value: "custom_header", label: t.text("customHeader") }]} /></Field>
        {fields.authScheme === "custom_header" ? <Field label={t.text("authHeaderName")}><Input value={fields.authHeaderName ?? ""} onChange={(event) => update("authHeaderName", event.target.value)} required /></Field> : null}
      </div>
      <MutationError mutation={mutation} t={t} />
      <FormActions mutation={mutation} t={t} onCancel={() => onOpenChange(false)} />
    </form>
  </DialogContent></Dialog>;
}

const pricingPresets: Array<{ label: string; pricingRevision: string; currency: "USD" | "CNY"; inUsd: number; outUsd: number; cacheReadUsd: number }> = [
  { label: "GPT-4.1 ($2/$8)", pricingRevision: "price-gpt-4-1", currency: "USD", inUsd: 2, outUsd: 8, cacheReadUsd: 0.5 },
  { label: "GPT-4o ($2.5/$10)", pricingRevision: "price-gpt-4o", currency: "USD", inUsd: 2.5, outUsd: 10, cacheReadUsd: 1.25 },
  { label: "Claude Sonnet 4 ($3/$15)", pricingRevision: "price-claude-sonnet-4", currency: "USD", inUsd: 3, outUsd: 15, cacheReadUsd: 0.3 },
  { label: "Gemini 2.5 Pro ($1.25/$10)", pricingRevision: "price-gemini-2-5-pro", currency: "USD", inUsd: 1.25, outUsd: 10, cacheReadUsd: 0.31 },
  { label: "Gemini 2.5 Flash ($0.15/$0.6)", pricingRevision: "price-gemini-2-5-flash", currency: "USD", inUsd: 0.15, outUsd: 0.6, cacheReadUsd: 0.04 },
  { label: "DeepSeek-V3 ($0.27/$1.1)", pricingRevision: "price-deepseek-v3", currency: "USD", inUsd: 0.27, outUsd: 1.1, cacheReadUsd: 0.07 },
];

function PricingDialog({ open, host, t, onOpenChange, onComplete }: DialogProps) {
  const empty: PublishPricingInput = {
    pricingRevision: "", currency: "USD", inputProviderMicrosPerMillion: 0, outputProviderMicrosPerMillion: 0,
    cacheReadProviderMicrosPerMillion: 0, cacheWriteProviderMicrosPerMillion: 0, inputCreditUnitsPerMillion: 0,
    outputCreditUnitsPerMillion: 1, cacheReadCreditUnitsPerMillion: 0, cacheWriteCreditUnitsPerMillion: 0,
  };
  const [fields, setFields] = useState<PublishPricingInput>(empty);
  const mutation = useMutation();
  useEffect(() => { if (!open) { setFields(empty); mutation.reset(); } }, [open]);
  const update = <K extends keyof PublishPricingInput>(key: K, value: PublishPricingInput[K]) => setFields((current) => ({ ...current, [key]: value }));
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const rates = [
      fields.inputProviderMicrosPerMillion, fields.outputProviderMicrosPerMillion,
      fields.cacheReadProviderMicrosPerMillion, fields.cacheWriteProviderMicrosPerMillion,
      fields.inputCreditUnitsPerMillion, fields.outputCreditUnitsPerMillion,
      fields.cacheReadCreditUnitsPerMillion, fields.cacheWriteCreditUnitsPerMillion,
    ];
    if (!validPricingIdentifier(fields.pricingRevision) || !rates.every(nonNegativeInteger) || fields.outputCreditUnitsPerMillion < 1) { mutation.markInvalid(); return; }
    await mutation.run(() => publishPricing(host, fields), onComplete);
  }
  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={t.text("pricingDialogTitle")} description={t.text("pricingDialogDescription")} closeLabel={t.text("close")}>
    <form className="pm-form" onSubmit={submit}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", marginBottom: "8px" }}>
        <span style={{ fontSize: "12px", color: "#64748b" }}>官方定价预设：</span>
        {pricingPresets.map((preset) => (
          <Button key={preset.pricingRevision} type="button" variant="ghost" onClick={() => setFields((cur) => ({
            ...cur,
            pricingRevision: preset.pricingRevision,
            currency: preset.currency,
            inputProviderMicrosPerMillion: Math.round(preset.inUsd * 1_000_000),
            outputProviderMicrosPerMillion: Math.round(preset.outUsd * 1_000_000),
            cacheReadProviderMicrosPerMillion: Math.round(preset.cacheReadUsd * 1_000_000),
            inputCreditUnitsPerMillion: Math.max(1, Math.round(preset.inUsd * 1000)),
            outputCreditUnitsPerMillion: Math.max(1, Math.round(preset.outUsd * 1000)),
            cacheReadCreditUnitsPerMillion: Math.round(preset.cacheReadUsd * 1000),
          }))}>
            {preset.label}
          </Button>
        ))}
      </div>
      <div className="pm-form-grid">
        <Field label={t.text("pricingRevision")}><Input value={fields.pricingRevision} onChange={(event) => update("pricingRevision", event.target.value)} required autoFocus /></Field>
        <Field label={t.text("currency")}><Select value={fields.currency} onChange={(event) => update("currency", event.target.value as "USD" | "CNY")} options={[{ value: "USD", label: t.text("usd") }, { value: "CNY", label: t.text("cny") }]} /></Field>
        <h3>{t.text("providerRates")}</h3>
        <NumberField label={t.text("inputProviderRate")} value={fields.inputProviderMicrosPerMillion} onChange={(value) => update("inputProviderMicrosPerMillion", value)} />
        <NumberField label={t.text("outputProviderRate")} value={fields.outputProviderMicrosPerMillion} onChange={(value) => update("outputProviderMicrosPerMillion", value)} />
        <NumberField label={t.text("cacheReadProviderRate")} value={fields.cacheReadProviderMicrosPerMillion} onChange={(value) => update("cacheReadProviderMicrosPerMillion", value)} />
        <NumberField label={t.text("cacheWriteProviderRate")} value={fields.cacheWriteProviderMicrosPerMillion} onChange={(value) => update("cacheWriteProviderMicrosPerMillion", value)} />
        <h3>{t.text("creditRates")}</h3>
        <NumberField label={t.text("inputCreditRate")} value={fields.inputCreditUnitsPerMillion} onChange={(value) => update("inputCreditUnitsPerMillion", value)} />
        <NumberField label={t.text("outputCreditRate")} value={fields.outputCreditUnitsPerMillion} onChange={(value) => update("outputCreditUnitsPerMillion", value)} min={1} />
        <NumberField label={t.text("cacheReadCreditRate")} value={fields.cacheReadCreditUnitsPerMillion} onChange={(value) => update("cacheReadCreditUnitsPerMillion", value)} />
        <NumberField label={t.text("cacheWriteCreditRate")} value={fields.cacheWriteCreditUnitsPerMillion} onChange={(value) => update("cacheWriteCreditUnitsPerMillion", value)} />
      </div>
      <MutationError mutation={mutation} t={t} /><FormActions mutation={mutation} t={t} onCancel={() => onOpenChange(false)} />
    </form>
  </DialogContent></Dialog>;
}

function autoRouteRevision(nextRevision: number): string {
  return `rev-v${nextRevision}-${Date.now().toString(36).slice(-4)}`;
}

function RouteDialog({ open, initialRoute, host, t, onOpenChange, onComplete }: DialogProps & { initialRoute?: ModelRoute }) {
  const makeInitial = (source?: ModelRoute): PublishRouteInput => {
    if (source) {
      const { status: _status, revision, routingPolicy, ...settings } = source;
      return {
        ...settings,
        routeRevision: autoRouteRevision(revision + 1),
        expectedRevision: revision,
        routingPolicy: routingPolicy ? {
          strategy: routingPolicy.strategy ?? "primary",
          targets: routingPolicy.targets ? [...routingPolicy.targets] : [],
          fallbacks: routingPolicy.fallbacks ? [...routingPolicy.fallbacks] : [],
          overrides: routingPolicy.overrides ? [...routingPolicy.overrides] : [],
          accessRules: routingPolicy.accessRules ? [...routingPolicy.accessRules] : [],
        } : { strategy: "primary", targets: [], fallbacks: [], overrides: [], accessRules: [] },
      };
    }
    return {
      routeKey: "", routeRevision: autoRouteRevision(1), connectionKey: "", connectionRevision: "", pricingRevision: "", protocol: "openai_responses",
      upstreamModel: "", maxRequestBytes: 1048576, maxOutputTokens: 4096, maxRequestsPerMinute: 60,
      maxConcurrentInvocations: 4, maxInvocationDurationMillis: 60000, expectedRevision: 0,
      routingPolicy: { strategy: "primary", targets: [], fallbacks: [], overrides: [] },
    };
  };
  const [fields, setFields] = useState<PublishRouteInput>(() => makeInitial(initialRoute));
  const templates = useRef(new Map<string, ModelRoute>());
  const mutation = useMutation();
  useEffect(() => {
    if (open) {
      setFields(makeInitial(initialRoute));
      mutation.reset();
    } else {
      mutation.reset();
    }
  }, [open, initialRoute]);
  const update = <K extends keyof PublishRouteInput>(key: K, value: PublishRouteInput[K]) => setFields((current) => ({ ...current, [key]: value }));
  const policy: RoutingPolicy = fields.routingPolicy ?? { strategy: "primary", targets: [], fallbacks: [], overrides: [] };
  const updatePolicy = (patch: Partial<RoutingPolicy>) => setFields((current) => ({ ...current, routingPolicy: { ...(current.routingPolicy ?? { strategy: "primary" }), ...patch } }));

  function addWeightedTarget() {
    const next: RouteTargetConfig = {
      connectionKey: fields.connectionKey,
      connectionRevision: fields.connectionRevision,
      pricingRevision: fields.pricingRevision,
      protocol: fields.protocol,
      upstreamModel: fields.upstreamModel,
      weight: (policy.targets?.length ?? 0) === 0 ? 80 : 20,
    };
    updatePolicy({ strategy: "weighted", targets: [...(policy.targets ?? []), next] });
  }

  function updateWeightedTarget(idx: number, patch: Partial<RouteTargetConfig>) {
    updatePolicy({ targets: (policy.targets ?? []).map((item, i) => (i === idx ? { ...item, ...patch } : item)) });
  }

  function removeWeightedTarget(idx: number) {
    const list = (policy.targets ?? []).filter((_, i) => i !== idx);
    updatePolicy({ targets: list });
  }

  function addFallback() {
    const next: RouteFallbackConfig = {
      connectionKey: "",
      connectionRevision: "",
      pricingRevision: fields.pricingRevision,
      protocol: fields.protocol,
      upstreamModel: fields.upstreamModel,
      onStatuses: [429, 500, 502, 503, 504],
      onTimeout: true,
    };
    updatePolicy({ fallbacks: [...(policy.fallbacks ?? []), next] });
  }

  function updateFallback(idx: number, patch: Partial<RouteFallbackConfig>) {
    updatePolicy({ fallbacks: (policy.fallbacks ?? []).map((item, i) => (i === idx ? { ...item, ...patch } : item)) });
  }

  function removeFallback(idx: number) {
    updatePolicy({ fallbacks: (policy.fallbacks ?? []).filter((_, i) => i !== idx) });
  }

  function addOverride() {
    const next: RouteOverrideConfig = {
      scopeType: "organization",
      scopeId: "",
      connectionKey: fields.connectionKey,
      connectionRevision: fields.connectionRevision,
      pricingRevision: fields.pricingRevision,
      protocol: fields.protocol,
      upstreamModel: fields.upstreamModel,
    };
    updatePolicy({ overrides: [...(policy.overrides ?? []), next] });
  }

  function updateOverride(idx: number, patch: Partial<RouteOverrideConfig>) {
    updatePolicy({ overrides: (policy.overrides ?? []).map((item, i) => (i === idx ? { ...item, ...patch } : item)) });
  }

  function removeOverride(idx: number) {
    updatePolicy({ overrides: (policy.overrides ?? []).filter((_, i) => i !== idx) });
  }

  function addAccessRule() {
    const next: ModelAccessRuleConfig = { effect: "allow", scopeType: "all", status: "active" };
    updatePolicy({ accessRules: [...(policy.accessRules ?? []), next] });
  }

  function updateAccessRule(idx: number, patch: Partial<ModelAccessRuleConfig>) {
    updatePolicy({ accessRules: (policy.accessRules ?? []).map((item, i) => (i === idx ? { ...item, ...patch } : item)) });
  }

  function removeAccessRule(idx: number) {
    updatePolicy({ accessRules: (policy.accessRules ?? []).filter((_, i) => i !== idx) });
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const effectiveRevision = fields.routeRevision.trim() || autoRouteRevision(fields.expectedRevision + 1);
    const identifiers = [fields.routeKey, effectiveRevision, fields.connectionKey, fields.connectionRevision];
    const valid = identifiers.every(validIdentifier) && validPricingIdentifier(fields.pricingRevision) && validModel(fields.upstreamModel) &&
      fields.maxRequestBytes > 0 && fields.maxRequestBytes <= 16 * 1024 * 1024 && fields.maxOutputTokens > 0 &&
      fields.maxRequestsPerMinute > 0 && fields.maxRequestsPerMinute <= 100000 && fields.maxConcurrentInvocations > 0 && fields.maxConcurrentInvocations <= 1000 &&
      fields.maxInvocationDurationMillis >= 1000 && fields.maxInvocationDurationMillis <= 300000 && nonNegativeInteger(fields.expectedRevision);
    if (!valid) { mutation.markInvalid(); return; }
    await mutation.run(() => publishRoute(host, { ...fields, routeRevision: effectiveRevision }), onComplete);
  }

  const totalWeight = (policy.targets ?? []).reduce((sum, item) => sum + (Number.isFinite(item.weight) ? item.weight : 0), 0);

  const quickRoutePresets: Array<{ label: string; routeKey: string; protocol: ModelProtocol; upstreamModel: string }> = [
    { label: "GPT-4.1", routeKey: "gpt-4-1", protocol: "openai_chat", upstreamModel: "gpt-4.1" },
    { label: "GPT-4o", routeKey: "gpt-4o", protocol: "openai_chat", upstreamModel: "gpt-4o" },
    { label: "Claude Sonnet 4", routeKey: "claude-sonnet-4", protocol: "anthropic_messages", upstreamModel: "claude-sonnet-4-20250514" },
    { label: "Gemini 2.5 Pro", routeKey: "gemini-2-5-pro", protocol: "google_generate_content", upstreamModel: "gemini-2.5-pro" },
    { label: "Gemini 2.5 Flash", routeKey: "gemini-2-5-flash", protocol: "google_generate_content", upstreamModel: "gemini-2.5-flash" },
    { label: "DeepSeek-V3", routeKey: "deepseek-v3", protocol: "openai_chat", upstreamModel: "deepseek-chat" },
    { label: "Qwen-Max", routeKey: "qwen-max", protocol: "openai_chat", upstreamModel: "qwen-max" },
  ];

  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={initialRoute ? t.text("routeEditDialogTitle") : t.text("routeDialogTitle")} description={t.text("routeDialogDescription")} closeLabel={t.text("close")}>
    <form className="pm-form" onSubmit={submit}>
      {!initialRoute ? (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", marginBottom: "8px" }}>
          <span style={{ fontSize: "12px", color: "#64748b" }}>快速模型预设：</span>
          {quickRoutePresets.map((preset) => (
            <Button key={preset.routeKey} type="button" variant="ghost" onClick={() => setFields((cur) => ({ ...cur, routeKey: preset.routeKey, protocol: preset.protocol, upstreamModel: preset.upstreamModel }))}>
              {preset.label}
            </Button>
          ))}
        </div>
      ) : null}
      <div className="pm-form-grid">
        <Field label={t.text("routeKey")}>{initialRoute ? <Input value={fields.routeKey} readOnly /> : <praxis-choice config={{ label: t.text("routeKey"), value: fields.routeKey, required: true, custom: true,
          load: signal => routeTemplates(host, templates.current, signal), onPick: (routeKey, item) => {
            const source = item && templates.current.get(item.value);
            if (!source) {
              setFields(current => ({ ...current, routeKey, expectedRevision: 0, routeRevision: autoRouteRevision(1) }));
              return;
            }
            setFields(makeInitial(source));
          } }} />}</Field>
        <Field label={t.text("protocol")}><Select value={fields.protocol} onChange={(event) => update("protocol", event.target.value as ModelProtocol)} options={[{ value: "openai_responses", label: "OpenAI Responses" }, { value: "openai_chat", label: "OpenAI Chat" }, { value: "anthropic_messages", label: "Anthropic Messages" }, { value: "google_generate_content", label: "Google Generate Content" }]} /></Field>
        <h3>{t.text("targetGroup")}</h3>
        <Field label={t.text("connectionKey")}>{host.hasCapability(modelCapabilities.connections) ? <praxis-choice config={{
          label: t.text("connectionKey"), displayValue: fields.connectionKey, value: fields.connectionKey ? fields.connectionKey + "@" + fields.connectionRevision : "", required: true,
          load: signal => provideChoices(host, "connections", signal), onPick: (_, item) => setFields(current => ({ ...current,
            connectionKey: item?.meta?.connectionKey ?? "", connectionRevision: item?.meta?.connectionRevision ?? "" })) }} /> :
          <Input value={fields.connectionKey} onChange={event => setFields({ ...fields, connectionKey: event.target.value, connectionRevision: "" })} required />}</Field>
        <Field label={t.text("connectionRevision")}><Input value={fields.connectionRevision} readOnly={host.hasCapability(modelCapabilities.connections)} onChange={event => update("connectionRevision", event.target.value)} required /></Field>
        <Field label={t.text("pricingRevision")}>{host.hasCapability(modelCapabilities.pricing) ? <praxis-choice config={{
          label: t.text("pricingRevision"), value: fields.pricingRevision, required: true,
          load: signal => provideChoices(host, "pricing", signal), onPick: value => update("pricingRevision", value) }} /> : <Input value={fields.pricingRevision} onChange={(event) => update("pricingRevision", event.target.value)} required />}</Field>
        <Field label={t.text("upstreamModel")}><praxis-choice config={{ label: t.text("upstreamModel"), value: fields.upstreamModel, required: true, custom: true,
          load: host.hasCapability(modelCapabilities.catalog) ? signal => provideChoices(host, "models", signal) : undefined,
          onPick: value => update("upstreamModel", value) }} /></Field>

        <h3>{t.text("routingPolicyColumn")}</h3>
        <div style={{ gridColumn: "1 / -1", display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: "12px", color: "#64748b" }}>策略模板：</span>
          <Button type="button" variant="ghost" onClick={() => updatePolicy({ strategy: "primary", targets: [], fallbacks: [] })}>单主路由</Button>
          <Button type="button" variant="ghost" onClick={() => addFallback()}>+ 高可用主备故障切换</Button>
          <Button type="button" variant="ghost" onClick={() => updatePolicy({
            strategy: "weighted",
            targets: [
              { connectionKey: fields.connectionKey, connectionRevision: fields.connectionRevision, pricingRevision: fields.pricingRevision, protocol: fields.protocol, upstreamModel: fields.upstreamModel, weight: 80 },
              { connectionKey: fields.connectionKey, connectionRevision: fields.connectionRevision, pricingRevision: fields.pricingRevision, protocol: fields.protocol, upstreamModel: fields.upstreamModel, weight: 20 },
            ],
          })}>80/20 灰度权重</Button>
        </div>
        <Field label={t.text("routingStrategy")}>
          <Select
            value={policy.strategy ?? "primary"}
            onChange={(event) => {
              const nextStrategy = event.target.value as RoutingStrategy;
              if (nextStrategy === "weighted" && (policy.targets?.length ?? 0) === 0 && fields.connectionKey) {
                updatePolicy({
                  strategy: "weighted",
                  targets: [{
                    connectionKey: fields.connectionKey,
                    connectionRevision: fields.connectionRevision,
                    pricingRevision: fields.pricingRevision,
                    protocol: fields.protocol,
                    upstreamModel: fields.upstreamModel,
                    weight: 100,
                  }],
                });
              } else {
                updatePolicy({ strategy: nextStrategy });
              }
            }}
            options={[
              { value: "primary", label: t.text("strategyPrimary") },
              { value: "weighted", label: t.text("strategyWeighted") },
            ]}
          />
        </Field>
        <Field label={t.text("routeRevision")}><Input value={fields.routeRevision} onChange={(event) => update("routeRevision", event.target.value)} required /></Field>

        {policy.strategy === "weighted" ? (
          <div className="pm-policy-section">
            <div className="pm-policy-section__head">
              <strong>{t.text("weightedTargetsGroup")} ({totalWeight}%)</strong>
              <Button type="button" variant="ghost" onClick={addWeightedTarget}><Plus size={14} aria-hidden="true" />{t.text("addWeightedTarget")}</Button>
            </div>
            {(policy.targets ?? []).map((target, idx) => (
              <div key={idx} className="pm-policy-item">
                <div className="pm-policy-item__grid">
                  <Field label={t.text("connectionKey")}>{host.hasCapability(modelCapabilities.connections) ? <praxis-choice config={{
                    label: t.text("connectionKey"), displayValue: target.connectionKey, value: target.connectionKey ? `${target.connectionKey}@${target.connectionRevision}` : "",
                    load: signal => provideChoices(host, "connections", signal),
                    onPick: (_, item) => updateWeightedTarget(idx, { connectionKey: item?.meta?.connectionKey ?? "", connectionRevision: item?.meta?.connectionRevision ?? "" }),
                  }} /> : <Input value={target.connectionKey} onChange={(e) => updateWeightedTarget(idx, { connectionKey: e.target.value })} />}</Field>
                  <Field label={t.text("pricingRevision")}>{host.hasCapability(modelCapabilities.pricing) ? <praxis-choice config={{
                    label: t.text("pricingRevision"), value: target.pricingRevision,
                    load: signal => provideChoices(host, "pricing", signal),
                    onPick: value => updateWeightedTarget(idx, { pricingRevision: value }),
                  }} /> : <Input value={target.pricingRevision} onChange={(e) => updateWeightedTarget(idx, { pricingRevision: e.target.value })} />}</Field>
                  <Field label={t.text("upstreamModel")}><Input value={target.upstreamModel} onChange={(e) => updateWeightedTarget(idx, { upstreamModel: e.target.value })} /></Field>
                  <NumberField label={t.text("weightPercent")} value={target.weight} onChange={(w) => updateWeightedTarget(idx, { weight: w })} min={1} />
                </div>
                <Button type="button" variant="ghost" onClick={() => removeWeightedTarget(idx)}>{t.text("removeItem")}</Button>
              </div>
            ))}
          </div>
        ) : null}

        <div className="pm-policy-section">
          <div className="pm-policy-section__head">
            <span className="praxis-title">
              <strong>{t.text("fallbackChainGroup")}</strong>
              <praxis-tip label={t.text("fallbackChainGroup")} text={t.text("fallbackHint")} />
            </span>
            <Button type="button" variant="ghost" onClick={addFallback}><Plus size={14} aria-hidden="true" />{t.text("addFallbackTarget")}</Button>
          </div>
          {(policy.fallbacks ?? []).map((fb, idx) => (
            <div key={idx} className="pm-policy-item">
              <div className="pm-policy-item__grid">
                <Field label={t.text("connectionKey")}>{host.hasCapability(modelCapabilities.connections) ? <praxis-choice config={{
                  label: t.text("connectionKey"), displayValue: fb.connectionKey, value: fb.connectionKey ? `${fb.connectionKey}@${fb.connectionRevision}` : "",
                  load: signal => provideChoices(host, "connections", signal),
                  onPick: (_, item) => updateFallback(idx, { connectionKey: item?.meta?.connectionKey ?? "", connectionRevision: item?.meta?.connectionRevision ?? "" }),
                }} /> : <Input value={fb.connectionKey} onChange={(e) => updateFallback(idx, { connectionKey: e.target.value })} />}</Field>
                <Field label={t.text("pricingRevision")}>{host.hasCapability(modelCapabilities.pricing) ? <praxis-choice config={{
                  label: t.text("pricingRevision"), value: fb.pricingRevision,
                  load: signal => provideChoices(host, "pricing", signal),
                  onPick: value => updateFallback(idx, { pricingRevision: value }),
                }} /> : <Input value={fb.pricingRevision} onChange={(e) => updateFallback(idx, { pricingRevision: e.target.value })} />}</Field>
                <Field label={t.text("upstreamModel")}><Input value={fb.upstreamModel} onChange={(e) => updateFallback(idx, { upstreamModel: e.target.value })} /></Field>
                <Field label={t.text("retryStatuses")}><Input value={(fb.onStatuses ?? [429, 500, 502, 503, 504]).join(",")} onChange={(e) => updateFallback(idx, { onStatuses: e.target.value.split(",").map((s) => Number(s.trim())).filter((n) => Number.isInteger(n) && n >= 400 && n <= 599) })} /></Field>
              </div>
              <div className="pm-policy-item__foot">
                <label className="pm-checkbox"><input type="checkbox" checked={fb.onTimeout !== false} onChange={(e) => updateFallback(idx, { onTimeout: e.target.checked })} /><span>{t.text("retryOnTimeout")}</span></label>
                <Button type="button" variant="ghost" onClick={() => removeFallback(idx)}>{t.text("removeItem")}</Button>
              </div>
            </div>
          ))}
        </div>

        <div className="pm-policy-section">
          <div className="pm-policy-section__head">
            <span className="praxis-title">
              <strong>{t.text("overridesGroup")}</strong>
              <praxis-tip label={t.text("overridesGroup")} text={t.text("overrideHint")} />
            </span>
            <Button type="button" variant="ghost" onClick={addOverride}><Plus size={14} aria-hidden="true" />{t.text("addOverrideTarget")}</Button>
          </div>
          {(policy.overrides ?? []).map((ov, idx) => (
            <div key={idx} className="pm-policy-item">
              <div className="pm-policy-item__grid">
                <Field label={t.text("scopeType")}><Select value={ov.scopeType} onChange={(e) => updateOverride(idx, { scopeType: e.target.value as OverrideScopeType })} options={[{ value: "organization", label: t.text("scopeOrganization") }, { value: "role", label: t.text("scopeRole") }, { value: "user", label: t.text("scopeUser") }]} /></Field>
                <Field label={t.text("scopeId")}><Input value={ov.scopeId} onChange={(e) => updateOverride(idx, { scopeId: e.target.value })} placeholder="org-rd / role-admin / user-1" /></Field>
                <Field label={t.text("connectionKey")}>{host.hasCapability(modelCapabilities.connections) ? <praxis-choice config={{
                  label: t.text("connectionKey"), displayValue: ov.connectionKey, value: ov.connectionKey ? `${ov.connectionKey}@${ov.connectionRevision}` : "",
                  load: signal => provideChoices(host, "connections", signal),
                  onPick: (_, item) => updateOverride(idx, { connectionKey: item?.meta?.connectionKey ?? "", connectionRevision: item?.meta?.connectionRevision ?? "" }),
                }} /> : <Input value={ov.connectionKey} onChange={(e) => updateOverride(idx, { connectionKey: e.target.value })} />}</Field>
                <Field label={t.text("upstreamModel")}><Input value={ov.upstreamModel} onChange={(e) => updateOverride(idx, { upstreamModel: e.target.value })} /></Field>
              </div>
              <Button type="button" variant="ghost" onClick={() => removeOverride(idx)}>{t.text("removeItem")}</Button>
            </div>
          ))}
        </div>

        <div className="pm-policy-section">
          <div className="pm-policy-section__head">
            <strong>模型访问权限规则 (M01)</strong>
            <Button type="button" variant="ghost" onClick={addAccessRule}><Plus size={14} aria-hidden="true" />添加权限规则</Button>
          </div>
          {(policy.accessRules ?? []).map((rule, idx) => (
            <div key={idx} className="pm-policy-item">
              <div className="pm-policy-item__grid">
                <Field label="动作">
                  <Select value={rule.effect} onChange={(e) => updateAccessRule(idx, { effect: e.target.value as "allow" | "deny" })} options={[{ value: "allow", label: "允许 (Allow)" }, { value: "deny", label: "显式拒绝 (Deny)" }]} />
                </Field>
                <Field label={t.text("scopeType")}>
                  <Select value={rule.scopeType} onChange={(e) => updateAccessRule(idx, { scopeType: e.target.value as ModelAccessRuleConfig["scopeType"], scopeId: "" })} options={[{ value: "all", label: "全员" }, { value: "organization", label: t.text("scopeOrganization") }, { value: "role", label: t.text("scopeRole") }, { value: "user", label: t.text("scopeUser") }]} />
                </Field>
                {rule.scopeType !== "all" ? <Field label={t.text("scopeId")}><Input value={rule.scopeId ?? ""} onChange={(e) => updateAccessRule(idx, { scopeId: e.target.value })} placeholder="org-rd / role-dev / user-1" /></Field> : null}
                {rule.scopeType === "organization" ? <label className="pm-checkbox"><input type="checkbox" checked={Boolean(rule.includeSubOrgs)} onChange={(e) => updateAccessRule(idx, { includeSubOrgs: e.target.checked })} /><span>包含下级组织</span></label> : null}
              </div>
              <Button type="button" variant="ghost" onClick={() => removeAccessRule(idx)}>{t.text("removeItem")}</Button>
            </div>
          ))}
        </div>

        <h3>{t.text("limitsGroup")}</h3>
        <NumberField label={t.text("maxRequestBytes")} value={fields.maxRequestBytes} onChange={(value) => update("maxRequestBytes", value)} min={1} />
        <NumberField label={t.text("maxOutputTokens")} value={fields.maxOutputTokens} onChange={(value) => update("maxOutputTokens", value)} min={1} />
        <NumberField label={t.text("maxRequestsPerMinute")} value={fields.maxRequestsPerMinute} onChange={(value) => update("maxRequestsPerMinute", value)} min={1} />
        <NumberField label={t.text("maxConcurrentInvocations")} value={fields.maxConcurrentInvocations} onChange={(value) => update("maxConcurrentInvocations", value)} min={1} />
        <NumberField label={t.text("maxInvocationDuration")} value={fields.maxInvocationDurationMillis} onChange={(value) => update("maxInvocationDurationMillis", value)} min={1000} />
      </div>
      <MutationError mutation={mutation} t={t} /><FormActions mutation={mutation} t={t} onCancel={() => onOpenChange(false)} />
    </form>
  </DialogContent></Dialog>;
}

function DangerDialog({ target, host, t, onOpenChange, onComplete }: { target?: DisplayItem; host: PraxisModelHost; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }) {
  const mutation = useMutation();
  const [disabledRevision, setDisabledRevision] = useState("");
  useEffect(() => {
    if (!target) { setDisabledRevision(""); mutation.reset(); return; }
    if (target.kind === "routes") {
      setDisabledRevision(`${target.value.routeRevision}-off-${Date.now().toString(36).slice(-4)}`);
    }
  }, [target]);
  if (!target || target.kind === "catalog") return null;
  const current = target;
  const copy = dangerCopy(current, t);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (current.kind === "routes" && !validIdentifier(disabledRevision)) { mutation.markInvalid(); return; }
    const action = current.kind === "connections" ? revokeConnection(host, current.value) :
      current.kind === "pricing" ? retirePricing(host, current.value) : disableRoute(host, current.value, disabledRevision);
    await mutation.run(() => action, onComplete);
  }
  return <AlertDialog open onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><AlertDialogContent title={copy.title} description={copy.description}>
    <form className="pm-form pm-danger-form" onSubmit={submit}>
      {current.kind === "routes" ? <Field label={t.text("disabledRouteRevision")}><Input value={disabledRevision} onChange={(event) => setDisabledRevision(event.target.value)} required autoFocus /></Field> : null}
      <MutationError mutation={mutation} t={t} />
      <div className="pm-form-actions"><AlertDialogCancel asChild><Button type="button" disabled={mutation.loading}>{t.text("cancel")}</Button></AlertDialogCancel><Button variant="danger" disabled={mutation.loading}>{mutation.loading ? t.text("working") : copy.confirm}</Button></div>
    </form>
  </AlertDialogContent></AlertDialog>;
}

interface DialogProps { open: boolean; host: PraxisModelHost; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }

function useMutation() {
  const [state, setState] = useState<{ loading: boolean; error?: ApiFailure; invalid?: boolean }>({ loading: false });
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);
  return {
    ...state,
    async run<T>(action: () => Promise<T>, complete: () => void) {
      setState({ loading: true });
      try { await action(); if (mounted.current) { setState({ loading: false }); complete(); } }
      catch (error) { if (mounted.current) setState({ loading: false, error: asFailure(error) }); }
    },
    markInvalid() { setState({ loading: false, invalid: true }); },
    reset() { setState({ loading: false }); },
  };
}

type MutationState = ReturnType<typeof useMutation>;
function MutationError({ mutation, t }: { mutation: MutationState; t: Translator }) {
  if (mutation.invalid) return <p className="pm-form-error" role="alert">{t.text("invalidForm")}</p>;
  if (!mutation.error) return null;
  return <p className="pm-form-error" role="alert">{failureText(mutation.error, t)}</p>;
}
function FormActions({ mutation, t, onCancel }: { mutation: MutationState; t: Translator; onCancel(): void }) {
  return <div className="pm-form-actions"><Button type="button" onClick={onCancel} disabled={mutation.loading}>{t.text("cancel")}</Button><Button variant="primary" disabled={mutation.loading}>{mutation.loading ? t.text("working") : t.text("confirmPublish")}</Button></div>;
}
function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return <label className="pm-field"><span className={hint ? "praxis-title" : undefined}>{label}{hint ? <praxis-tip label={label} text={hint} /> : null}</span>{children}</label>;
}
function NumberField({ label, value, onChange, min = 0 }: { label: string; value: number; onChange(value: number): void; min?: number }) { return <Field label={label}><Input type="number" inputMode="numeric" min={min} step={1} value={value} onChange={(event) => onChange(Number(event.target.value))} required /></Field>; }
function Summary({ label, value, tone }: { label: string; value: number; tone?: "success" | "warning" }) { return <div className={`pm-summary-item ${tone ? `pm-summary-item--${tone}` : ""}`}><span>{label}</span><strong>{value}</strong></div>; }
function StateRow({ columns, text, action, onAction }: { columns: number; text: string; action?: string; onAction?(): void }) { return <tr><td colSpan={columns}><div className="pm-state">{text}{action && onAction ? <Button variant="ghost" onClick={onAction}>{action}</Button> : null}</div></td></tr>; }
function Code({ children }: { children: React.ReactNode }) { return <span className="pm-code">{children}</span>; }

function StatusBadge({ status, t }: { status: string; t: Translator }) {
  if (status === "catalog") return <Badge tone="neutral">{t.text("published")}</Badge>;
  const key = status as "active" | "revoked" | "published" | "retired" | "disabled";
  const tone = status === "active" || status === "published" ? "success" : status === "retired" || status === "disabled" ? "warning" : "danger";
  return <Badge tone={tone}>{t.text(key)}</Badge>;
}

function statusOptions(area: ModelWorkArea): Array<"active" | "revoked" | "published" | "retired" | "disabled"> {
  if (area === "connections") return ["active", "revoked"];
  if (area === "pricing") return ["published", "retired"];
  if (area === "routes") return ["published", "disabled"];
  return [];
}
function itemStatus(item: DisplayItem): string { return item.kind === "catalog" ? "catalog" : item.value.status; }
function itemRevision(item: DisplayItem): string { return item.kind === "catalog" ? item.value.routeRevision : String(item.value.revision); }
function itemTitle(item: DisplayItem): string { if (item.kind === "catalog" || item.kind === "routes") return item.value.routeKey; if (item.kind === "connections") return item.value.connectionKey; return item.value.pricingRevision; }
function searchable(item: DisplayItem): string {
  const values = item.kind === "catalog" ? [item.value.routeKey, item.value.routeRevision, item.value.model, item.value.protocol] :
    item.kind === "connections" ? [item.value.connectionKey, item.value.connectionRevision, item.value.provider, item.value.upstream, item.value.status] :
    item.kind === "pricing" ? [item.value.pricingRevision, item.value.currency, item.value.status] :
    [item.value.routeKey, item.value.routeRevision, item.value.upstreamModel, item.value.connectionKey, item.value.pricingRevision, item.value.status];
  return values.join(" ").toLowerCase();
}
function details(item: DisplayItem, t: Translator): Array<[string, React.ReactNode]> {
  if (item.kind === "catalog") return [[t.text("routeKey"), <Code>{item.value.routeKey}</Code>], [t.text("routeRevision"), <Code>{item.value.routeRevision}</Code>], [t.text("model"), <Code>{item.value.model}</Code>], [t.text("protocol"), protocolLabel(item.value.protocol)], [t.text("maxOutputTokens"), t.number(item.value.maxOutputTokens)]];
  if (item.kind === "connections") return [[t.text("connectionKey"), <Code>{item.value.connectionKey}</Code>], [t.text("connectionRevision"), <Code>{item.value.connectionRevision}</Code>], [t.text("provider"), item.value.provider], [t.text("upstream"), <Code>{item.value.upstream}</Code>], [t.text("credentialSecretId"), <Code>{item.value.credentialSecretId}</Code>], [t.text("credentialGrantId"), <Code>{item.value.credentialGrantId}</Code>], [t.text("authScheme"), authLabel(item.value.authScheme, t)], ...(item.value.authHeaderName ? [[t.text("authHeaderName"), <Code>{item.value.authHeaderName}</Code>] as [string, React.ReactNode]] : [])];
  if (item.kind === "pricing") return [[t.text("pricingRevision"), <Code>{item.value.pricingRevision}</Code>], [t.text("currency"), item.value.currency], [t.text("inputProviderRate"), t.number(item.value.inputProviderMicrosPerMillion)], [t.text("outputProviderRate"), t.number(item.value.outputProviderMicrosPerMillion)], [t.text("cacheReadProviderRate"), t.number(item.value.cacheReadProviderMicrosPerMillion)], [t.text("cacheWriteProviderRate"), t.number(item.value.cacheWriteProviderMicrosPerMillion)], [t.text("inputCreditRate"), t.number(item.value.inputCreditUnitsPerMillion)], [t.text("outputCreditRate"), t.number(item.value.outputCreditUnitsPerMillion)], [t.text("cacheReadCreditRate"), t.number(item.value.cacheReadCreditUnitsPerMillion)], [t.text("cacheWriteCreditRate"), t.number(item.value.cacheWriteCreditUnitsPerMillion)]];
  return [[t.text("routeKey"), <Code>{item.value.routeKey}</Code>], [t.text("routeRevision"), <Code>{item.value.routeRevision}</Code>], [t.text("connectionKey"), <Code>{item.value.connectionKey}</Code>], [t.text("connectionRevision"), <Code>{item.value.connectionRevision}</Code>], [t.text("pricingRevision"), <Code>{item.value.pricingRevision}</Code>], [t.text("protocol"), protocolLabel(item.value.protocol)], [t.text("upstreamModel"), <Code>{item.value.upstreamModel}</Code>], [t.text("maxRequestBytes"), t.number(item.value.maxRequestBytes)], [t.text("maxOutputTokens"), t.number(item.value.maxOutputTokens)], [t.text("maxRequestsPerMinute"), t.number(item.value.maxRequestsPerMinute)], [t.text("maxConcurrentInvocations"), t.number(item.value.maxConcurrentInvocations)], [t.text("maxInvocationDuration"), t.number(item.value.maxInvocationDurationMillis)]];
}
function dangerLabel(item: DisplayItem, t: Translator): string { return item.kind === "connections" ? t.text("revoke") : item.kind === "pricing" ? t.text("retire") : t.text("disable"); }
function dangerCopy(item: Exclude<DisplayItem, { kind: "catalog" }>, t: Translator) { if (item.kind === "connections") return { title: t.text("revokeTitle"), description: t.text("revokeDescription"), confirm: t.text("confirmRevoke") }; if (item.kind === "pricing") return { title: t.text("retireTitle"), description: t.text("retireDescription"), confirm: t.text("confirmRetire") }; return { title: t.text("disableTitle"), description: t.text("disableDescription"), confirm: t.text("confirmDisable") }; }
function protocolLabel(value: ModelProtocol): string { if (value === "openai_responses") return "OpenAI Responses"; if (value === "openai_chat") return "OpenAI Chat"; if (value === "google_generate_content") return "Google Generate Content"; return "Anthropic Messages"; }
function authLabel(value: AuthScheme, t: Translator): string { if (value === "bearer") return t.text("bearer"); if (value === "x_api_key") return t.text("xApiKey"); return t.text("customHeader"); }
function safeHost(value: string): string { try { return new URL(value).host; } catch { return value; } }
function validModel(value: string): boolean { return /^[A-Za-z0-9][A-Za-z0-9._:/@+\-]{0,255}$/.test(value); }
function nonNegativeInteger(value: number): boolean { return Number.isSafeInteger(value) && value >= 0; }
function asFailure(value: unknown): ApiFailure { return value instanceof ApiFailure ? value : new ApiFailure(503, "request_failed"); }
function failureText(error: ApiFailure, t: Translator): string { if (error.status === 403) return t.text("forbidden"); if (error.status === 409 || error.status === 412) return t.text("conflict"); if (error.status === 429) return t.text("rateLimited"); if (error.code === "invalid_response") return t.text("responseInvalid"); return t.text("mutationFailed"); }
