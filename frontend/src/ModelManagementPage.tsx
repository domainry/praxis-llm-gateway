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
  type ModelProtocol,
  type ModelRoute,
  type PricingRevision,
  type ProviderConnection,
  type PublishConnectionInput,
  type PublishPricingInput,
  type PublishRouteInput,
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
  const [dangerTarget, setDangerTarget] = useState<DisplayItem>();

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
  const columns = useMemo(() => columnsFor(area, t, setSelected, setDangerTarget), [area, t]);
  const table = useReactTable({ data: filtered, columns, getCoreRowModel: getCoreRowModel() });
  const meta = areaMeta(area, t);
  const emptyLabel = { catalog: "emptyCatalog", connections: "emptyConnections", pricing: "emptyPricing", routes: "emptyRoutes" } as const;

  function completeMutation() {
    setCreateOpen(false);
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
          <praxis-tip label={meta.boundaryTitle} text={meta.boundaryDescription} />
        </div>
        <p>{meta.description}</p>
      </div>
      {meta.action ? <Button variant="primary" onClick={() => setCreateOpen(true)}><Plus size={16} aria-hidden="true" />{meta.action}</Button> : null}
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

    <DetailsDrawer item={selected} t={t} onOpenChange={(open) => { if (!open) setSelected(undefined); }} onDanger={setDangerTarget} />
    <CreateDialog area={area} open={createOpen} host={host} t={t} onOpenChange={setCreateOpen} onComplete={completeMutation} />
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

function columnsFor(area: ModelWorkArea, t: Translator, select: (value: DisplayItem) => void, onDanger: (value: DisplayItem) => void): ColumnDef<DisplayItem>[] {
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
        items.push({ key: "disable", label: t.text("disable"), variant: "danger", disabled: item.value.status !== "published", onClick: () => onDanger(item) });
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
    { id: "pricing", header: t.text("pricingRevision"), cell: ({ row }) => row.original.kind === "routes" ? row.original.value.pricingRevision : null },
    { id: "status", header: t.text("status"), cell: ({ row }) => row.original.kind === "routes" ? <StatusBadge status={row.original.value.status} t={t} /> : null },
    actionsColumn,
  ];
}

function DetailsDrawer({ item, t, onOpenChange, onDanger }: { item?: DisplayItem; t: Translator; onOpenChange(open: boolean): void; onDanger(item: DisplayItem): void }) {
  if (!item) return null;
  const facts = details(item, t);
  const canMutate = item.kind === "connections" ? item.value.status === "active" : item.kind === "pricing" ? item.value.status === "published" : item.kind === "routes" ? item.value.status === "published" : false;
  return <InspectorPane open title={itemTitle(item)} description={t.text("detailsDescription")} collapseLabel={t.text("collapse")} onClose={() => onOpenChange(false)}>
    <div className="pm-detail-status"><StatusBadge status={itemStatus(item)} t={t} /><span>{t.text("revision")}: {itemRevision(item)}</span></div>
    <dl className="pm-detail-grid">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    {canMutate ? <div className="pm-drawer-actions"><Button variant="danger" onClick={() => onDanger(item)}>{dangerLabel(item, t)}</Button></div> : null}
  </InspectorPane>;
}

function CreateDialog({ area, open, host, t, onOpenChange, onComplete }: { area: ModelWorkArea; open: boolean; host: PraxisModelHost; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }) {
  if (area === "catalog") return null;
  if (area === "connections") return <ConnectionDialog open={open} host={host} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
  if (area === "pricing") return <PricingDialog open={open} host={host} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
  return <RouteDialog open={open} host={host} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
}

function ConnectionDialog({ open, host, t, onOpenChange, onComplete }: DialogProps) {
  const empty: PublishConnectionInput = { connectionKey: "", connectionRevision: "", provider: "", upstream: "", credentialSecretId: "", credentialGrantId: "", credentialPurpose: "native_model_provider", authScheme: "bearer" };
  const [fields, setFields] = useState<PublishConnectionInput>(empty);
  const mutation = useMutation();
  useEffect(() => { if (!open) { setFields(empty); mutation.reset(); } }, [open]);
  const update = <K extends keyof PublishConnectionInput>(key: K, value: PublishConnectionInput[K]) => setFields((current) => ({ ...current, [key]: value }));
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const identifiers = [fields.connectionKey, fields.connectionRevision, fields.provider, fields.credentialSecretId, fields.credentialGrantId];
    const headerValid = fields.authScheme !== "custom_header" ? !fields.authHeaderName : validHeaderName(fields.authHeaderName);
    if (!identifiers.every(validIdentifier) || !validHTTPSURL(fields.upstream) || !headerValid) { mutation.markInvalid(); return; }
    const input = { ...fields, ...(fields.authScheme === "custom_header" ? {} : { authHeaderName: undefined }) };
    await mutation.run(() => publishConnection(host, input), onComplete);
  }
  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={t.text("connectionDialogTitle")} description={t.text("connectionDialogDescription")} closeLabel={t.text("close")}>
    <form className="pm-form" onSubmit={submit}>
      <div className="pm-form-grid">
        <Field label={t.text("connectionKey")}><Input value={fields.connectionKey} onChange={(event) => setFields({ ...fields, connectionKey: event.target.value, credentialGrantId: "" })} required autoFocus /></Field>
        <Field label={t.text("connectionRevision")}><Input value={fields.connectionRevision} onChange={(event) => setFields({ ...fields, connectionRevision: event.target.value, credentialGrantId: "" })} required /></Field>
        <Field label={t.text("provider")}><praxis-choice config={{ label: t.text("provider"), value: fields.provider, custom: true, required: true,
          load: signal => provideChoices(host, "providers", signal), onPick: provider => update("provider", provider) }} /></Field>
        <Field label={t.text("upstream")}><Input type="url" value={fields.upstream} onChange={(event) => update("upstream", event.target.value)} placeholder="https://" required /></Field>
        <h3 className="praxis-title">{t.text("credentialGroup")}<praxis-tip label={t.text("credentialGroup")} text={t.text("noCredentialHint")} /></h3>
        <Field label={t.text("credentialSecretId")}><praxis-choice config={{ label: t.text("credentialSecretId"), value: fields.credentialSecretId, required: true,
          emptyText: host.choices?.modelSecrets ? t.text("noSecrets") : undefined, load: host.choices?.modelSecrets,
          custom: !host.choices?.modelSecrets, onPick: credentialSecretId => setFields(current => ({ ...current, credentialSecretId, credentialGrantId: "" })) }} /></Field>
        <Field label={t.text("credentialGrantId")}><praxis-choice config={{ label: t.text("credentialGrantId"), value: fields.credentialGrantId, required: true, disabled: !fields.credentialSecretId,
          parent: fields.credentialSecretId, emptyText: host.choices?.modelGrants ? t.text("noModelGrants") : undefined,
          load: host.choices?.modelGrants, custom: !host.choices?.modelGrants,
          onPick: (credentialGrantId, item) => setFields(current => ({ ...current, credentialGrantId,
            connectionKey: item?.meta?.connectionKey ?? current.connectionKey,
            connectionRevision: item?.meta?.connectionRevision ?? current.connectionRevision })) }} /></Field>
        <Field label={t.text("authScheme")}><Select value={fields.authScheme} onChange={(event) => setFields({ ...fields, authScheme: event.target.value as AuthScheme, authHeaderName: undefined })} options={[{ value: "bearer", label: t.text("bearer") }, { value: "x_api_key", label: t.text("xApiKey") }, { value: "custom_header", label: t.text("customHeader") }]} /></Field>
        {fields.authScheme === "custom_header" ? <Field label={t.text("authHeaderName")}><Input value={fields.authHeaderName ?? ""} onChange={(event) => update("authHeaderName", event.target.value)} required /></Field> : null}
      </div>
      <MutationError mutation={mutation} t={t} />
      <FormActions mutation={mutation} t={t} onCancel={() => onOpenChange(false)} />
    </form>
  </DialogContent></Dialog>;
}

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

function RouteDialog({ open, host, t, onOpenChange, onComplete }: DialogProps) {
  const empty: PublishRouteInput = {
    routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", pricingRevision: "", protocol: "openai_responses",
    upstreamModel: "", maxRequestBytes: 1048576, maxOutputTokens: 4096, maxRequestsPerMinute: 60,
    maxConcurrentInvocations: 4, maxInvocationDurationMillis: 60000, expectedRevision: 0,
  };
  const [fields, setFields] = useState<PublishRouteInput>(empty);
  const templates = useRef(new Map<string, ModelRoute>());
  const mutation = useMutation();
  useEffect(() => { if (!open) { setFields(empty); mutation.reset(); } }, [open]);
  const update = <K extends keyof PublishRouteInput>(key: K, value: PublishRouteInput[K]) => setFields((current) => ({ ...current, [key]: value }));
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const identifiers = [fields.routeKey, fields.routeRevision, fields.connectionKey, fields.connectionRevision];
    const valid = identifiers.every(validIdentifier) && validPricingIdentifier(fields.pricingRevision) && validModel(fields.upstreamModel) &&
      fields.maxRequestBytes > 0 && fields.maxRequestBytes <= 16 * 1024 * 1024 && fields.maxOutputTokens > 0 &&
      fields.maxRequestsPerMinute > 0 && fields.maxRequestsPerMinute <= 100000 && fields.maxConcurrentInvocations > 0 && fields.maxConcurrentInvocations <= 1000 &&
      fields.maxInvocationDurationMillis >= 1000 && fields.maxInvocationDurationMillis <= 300000 && nonNegativeInteger(fields.expectedRevision);
    if (!valid) { mutation.markInvalid(); return; }
    await mutation.run(() => publishRoute(host, fields), onComplete);
  }
  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={t.text("routeDialogTitle")} description={t.text("routeDialogDescription")} closeLabel={t.text("close")}>
    <form className="pm-form" onSubmit={submit}>
      <div className="pm-form-grid">
        <Field label={t.text("routeKey")}><praxis-choice config={{ label: t.text("routeKey"), value: fields.routeKey, required: true, custom: true,
          load: signal => routeTemplates(host, templates.current, signal), onPick: (routeKey, item) => {
            const source = item && templates.current.get(item.value);
            if (!source) {
              setFields(current => ({ ...current, routeKey, expectedRevision: 0 }));
              return;
            }
            const { status: _status, revision, ...settings } = source;
            setFields({ ...settings, routeRevision: "", expectedRevision: revision });
          } }} /></Field>
        <Field label={t.text("routeRevision")}><Input value={fields.routeRevision} onChange={(event) => update("routeRevision", event.target.value)} required /></Field>
        <h3>{t.text("targetGroup")}</h3>
        <Field label={t.text("connectionKey")}>{host.hasCapability(modelCapabilities.connections) ? <praxis-choice config={{
          label: t.text("connectionKey"), displayValue: fields.connectionKey, value: fields.connectionKey ? fields.connectionKey + "@" + fields.connectionRevision : "", required: true,
          load: signal => provideChoices(host, "connections", signal), onPick: (_, item) => setFields(current => ({ ...current,
            connectionKey: item?.meta?.connectionKey ?? "", connectionRevision: item?.meta?.connectionRevision ?? "", upstreamModel: "" })) }} /> :
          <Input value={fields.connectionKey} onChange={event => setFields({ ...fields, connectionKey: event.target.value, connectionRevision: "" })} required />}</Field>
        <Field label={t.text("connectionRevision")}><Input value={fields.connectionRevision} readOnly={host.hasCapability(modelCapabilities.connections)} onChange={event => update("connectionRevision", event.target.value)} required /></Field>
        <Field label={t.text("pricingRevision")}>{host.hasCapability(modelCapabilities.pricing) ? <praxis-choice config={{
          label: t.text("pricingRevision"), value: fields.pricingRevision, required: true,
          load: signal => provideChoices(host, "pricing", signal), onPick: value => update("pricingRevision", value) }} /> : <Input value={fields.pricingRevision} onChange={(event) => update("pricingRevision", event.target.value)} required />}</Field>
        <Field label={t.text("protocol")}><Select value={fields.protocol} onChange={(event) => update("protocol", event.target.value as ModelProtocol)} options={[{ value: "openai_responses", label: "OpenAI Responses" }, { value: "openai_chat", label: "OpenAI Chat" }, { value: "anthropic_messages", label: "Anthropic Messages" }]} /></Field>
        <Field label={t.text("upstreamModel")}><praxis-choice config={{ label: t.text("upstreamModel"), value: fields.upstreamModel, required: true, custom: true,
          load: host.hasCapability(modelCapabilities.catalog) ? signal => provideChoices(host, "models", signal) : undefined,
          onPick: value => update("upstreamModel", value) }} /></Field>
        <NumberField label={t.text("expectedRevision")} value={fields.expectedRevision} onChange={(value) => update("expectedRevision", value)} />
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
  useEffect(() => { if (!target) { setDisabledRevision(""); mutation.reset(); } }, [target]);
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
function protocolLabel(value: ModelProtocol): string { if (value === "openai_responses") return "OpenAI Responses"; if (value === "openai_chat") return "OpenAI Chat"; return "Anthropic Messages"; }
function authLabel(value: AuthScheme, t: Translator): string { if (value === "bearer") return t.text("bearer"); if (value === "x_api_key") return t.text("xApiKey"); return t.text("customHeader"); }
function safeHost(value: string): string { try { return new URL(value).host; } catch { return value; } }
function validModel(value: string): boolean { return /^[A-Za-z0-9][A-Za-z0-9._:/@+\-]{0,255}$/.test(value); }
function nonNegativeInteger(value: number): boolean { return Number.isSafeInteger(value) && value >= 0; }
function asFailure(value: unknown): ApiFailure { return value instanceof ApiFailure ? value : new ApiFailure(503, "request_failed"); }
function failureText(error: ApiFailure, t: Translator): string { if (error.status === 403) return t.text("forbidden"); if (error.status === 409 || error.status === 412) return t.text("conflict"); if (error.status === 429) return t.text("rateLimited"); if (error.code === "invalid_response") return t.text("responseInvalid"); return t.text("mutationFailed"); }
