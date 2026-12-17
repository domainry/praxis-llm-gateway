import {connectionId,discoveryError,linkedModels,useRelations} from "./modelCenter";
import { Checkbox } from "./components/ui";
import {Playground} from "./Playground";
import {PricePresets,providerRates,suggestedCredits} from "./pricing";
import { BatchDialog, providerModels, useConnections, canBatch, type BatchSource } from "./BatchDialog";
import { provideChoices } from "./choices";
import { modelCapabilities } from "./contracts";
import { type ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { ArrowLeft, ArrowRight, Plus, Search } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import type { ModelWorkArea, PraxisModelHost } from "./contracts";
import { translator, type Translator } from "./i18n";
import {
  ApiFailure,
  discoverModels,discoveryDigest,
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
  validUpstreamURL,
  validHeaderName,
  validIdentifier,
  validModel,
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
  const [play,setPlay]=useState<ModelRoute>();

  const zh=t.locale==="zh-CN";
  const center=area!=="catalog";
  const relations=useRelations(host,area==="routes"?"catalog":area,reload);
  const available=(key:"routes"|"connections"|"pricing")=>host.hasCapability(modelCapabilities[key]) &&
    (!host.availablePages || host.availablePages.includes("/models/"+key));
  const supplierPage=available("connections")?"connections":"pricing";
  const [checks,setChecks]=useState<Record<string,{message:string;time?:string;ok?:boolean}>>({});
  const checking=useRef(new Set<AbortController>());
  useEffect(()=>()=>{for(const c of checking.current)c.abort()},[host]);
  async function checkConnection(c:ProviderConnection){
    const key=connectionId(c), ctrl=new AbortController();
    checking.current.add(ctrl);
    setChecks(prev=>({...prev,[key]:{message:zh?"检测中…":"Checking…"}}));
    try{
      await discoverModels(host,c,undefined,ctrl.signal);
      if(!ctrl.signal.aborted)setChecks(prev=>({...prev,[key]:{message:zh?"模型列表可读取":"Discovery OK",time:new Date().toLocaleTimeString(t.locale),ok:true}}));
    }catch(error){
      if(!ctrl.signal.aborted)setChecks(prev=>({...prev,[key]:{message:discoveryError(error,zh),time:new Date().toLocaleTimeString(t.locale),ok:false}}));
    }finally{checking.current.delete(ctrl)}
  }
  const [batch,setBatch]=useState<BatchSource>();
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
      const matchesQuery = normalized === "" || (searchable(item).includes(normalized) || item.kind==="pricing" && linkedModels(relations.routes??[],item.value).some(model=>model.toLowerCase().includes(normalized)));
      const matchesStatus = status === "" || itemStatus(item) === status;
      const matchesProtocol = !protocol || (item.kind === "catalog" && item.value.protocol === protocol);
      return matchesQuery && matchesStatus && matchesProtocol;
    });
  }, [query, state.items, status, protocol, relations]);
  const protocols = Array.from(new Set(state.items.flatMap((item) => item.kind === "catalog" ? [item.value.protocol] : [])));
  const inactive = state.items.filter((item) => ["revoked", "retired", "disabled"].includes(itemStatus(item))).length;
  const columns = useMemo(
    () => columnsFor(area, t, relations,checks,checkConnection,host, setSelected, setDangerTarget, (route) => { setEditingRoute(route); setCreateOpen(true); }, runProbe,connection=>setBatch({connection}),host.hasCapability("model.invoke")?setPlay:undefined),
    [area, t,host,checks,relations],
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
          <h1>{center?t.text("routesTitle"):meta.title}</h1>
          <praxis-tip label={meta.title || meta.boundaryTitle} text={[meta.description, meta.boundaryDescription].filter(Boolean).join("\n\n")} />
        </div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        {area==="connections"&&available("pricing")&&<Button onClick={()=>host.openModelPage?.("/models/pricing")}>{zh?"计价方案":"Pricing"}</Button>}
        {area==="pricing"&&available("connections")&&<Button variant="ghost" onClick={()=>host.openModelPage?.("/models/connections")}><ArrowLeft size={16}/>{zh?"返回供应商":"Providers"}</Button>}
        {meta.action&&<Button variant="primary" onClick={()=>{setEditingRoute(undefined);setCreateOpen(true)}}><Plus size={16}/>{area==="routes"?(zh?"新建模型":"New model"):meta.action}</Button>}
      </div>
    </header>
    {center && <div data-praxis-tabs role="tablist" aria-label={t.text("routesTitle")}>
      {available("routes")&&<Button role="tab" variant="ghost" aria-selected={area==="routes"} onClick={()=>host.openModelPage?.("/models/routes")}>{zh?"模型列表":"Models"}</Button>}
      {available(supplierPage)&&<Button role="tab" variant="ghost" aria-selected={area!=="routes"} onClick={()=>host.openModelPage?.("/models/"+supplierPage)}>{zh?"模型供应商":"Providers"}</Button>}
    </div>}
    {area==="pricing"&&<h2>{zh?"计价方案":"Pricing"}</h2>}
    {relations.failed&&<p role="alert">{zh?"关联数据加载失败。":"Related data unavailable."}<Button variant="ghost" onClick={()=>setReload(v=>v+1)}>{t.text("retry")}</Button></p>}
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
            {!loading && !failure ? table.getRowModel().rows.map((row) => <tr key={row.id} onClick={event=>{
              if(event.target instanceof Element && event.target.closest("button,a,input,select,textarea,[role=button]"))return;
              if(row.original.kind==="routes"){setEditingRoute(row.original.value);setCreateOpen(true);return;}
              setSelected((current) => (current && itemTitle(current) === itemTitle(row.original) && itemRevision(current) === itemRevision(row.original) ? undefined : row.original));}}>{row.getVisibleCells().map((cell) => <td key={cell.id} data-column={cell.column.id} data-label={typeof cell.column.columnDef.header === "string" ? cell.column.columnDef.header : undefined}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>) : null}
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
      onSync={canBatch(host)&&selected?.kind==="connections"&&selected.value.status==="active" ? ()=>{setBatch({connection:selected.value});setSelected(undefined);} : undefined}
      onDanger={setDangerTarget}
    />
    {play&&<Playground route={play} host={host} t={t} close={()=>setPlay(undefined)}/>}
    {batch&&<BatchDialog host={host} source={batch} t={t} close={()=>{setBatch(undefined);setReload(v=>v+1)}}/>}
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

// Display all six fractional digits when needed, without rounding the stored micros.
function pricePerMillion(micros: number, t: Translator) {
  const units = Math.trunc(micros / 1_000_000);
  const fraction = String(micros % 1_000_000).padStart(6, "0").replace(/0+$/, "");
  return t.number(units) + "." + fraction.padEnd(2, "0");
}

function columnsFor(
  area: ModelWorkArea,
  t: Translator,
  relations: ReturnType<typeof useRelations>,
  checks: Record<string,{message:string;time?:string;ok?:boolean}>,
  checkConnection:(c:ProviderConnection)=>void,
  host: PraxisModelHost,
  select: (value: DisplayItem) => void,
  onDanger: (value: DisplayItem) => void,
  onEditRoute: (route: ModelRoute) => void,
  onProbeRoute: (route: ModelRoute) => void,
  sync:(connection:ProviderConnection)=>void,
  play?: (route:ModelRoute)=>void,
): ColumnDef<DisplayItem>[] {
  const open = (item: DisplayItem, label: string) => {
    return <TableLink onClick={() => select(item)}>
      <strong>{label}</strong>
    </TableLink>;
  };
  const zh=t.locale==="zh-CN";
  const actionsColumn: ColumnDef<DisplayItem> = {
    id: "actions",
    header: t.text("actions"),
    cell: ({ row }) => {
      const item = row.original;
      const items: RowActionItem[] = [];
      if (item.kind === "connections") {
        items.push({key:"check",label:zh?"检测连接":"Check connection",disabled:item.value.status!=="active" || checks[connectionId(item.value)]?.ok===undefined && !!checks[connectionId(item.value)],onClick:()=>checkConnection(item.value)});
        if(canBatch(host))items.push({key:"sync",label:t.text("batchSync"),disabled:item.value.status!=="active",onClick:()=>sync(item.value)});
        items.push({ key: "revoke", label: t.text("revoke"), variant: "danger", disabled: item.value.status !== "active", onClick: () => onDanger(item) });
      } else if (item.kind === "pricing") {
        items.push({ key: "retire", label: t.text("retire"), variant: "danger", disabled: item.value.status !== "published", onClick: () => onDanger(item) });
      } else if (item.kind === "routes") {
        items.push({key:"edit",label:zh?"管理":"Manage",onClick:()=>onEditRoute(item.value)});
        if(play&&item.value.status==="published")items.push({key:"playground",label:zh?"试用":"Playground",onClick:()=>play(item.value)});
        items.push(
          { key: "probe", label: t.text("probeRoute"), disabled: item.value.status !== "published", onClick: () => onProbeRoute(item.value) },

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
    { id: "connection", header: t.text("connectionKey"), cell: ({ row }) => row.original.kind === "connections" ? <span className="pm-versioned">{open(row.original,row.original.value.connectionKey)}<StatusBadge status={row.original.value.status} t={t}/></span>:null },
    { id: "provider", header: t.text("provider"), cell: ({ row }) => row.original.kind === "connections" ? <span className="pm-versioned">{row.original.value.provider}<small>{authLabel(row.original.value.authScheme,t)}</small></span> : null },
    { id: "upstream", header: t.text("upstream"), cell: ({ row }) => row.original.kind === "connections" ? <span className="pm-domain" title={safeHost(row.original.value.upstream)}>{safeHost(row.original.value.upstream)}</span> : null },
    ...(host.hasCapability(modelCapabilities.routes)?[{id:"count",header:zh?"路由使用的模型":"Models",cell:({row})=>row.original.kind==="connections"&&relations.routes?linkedModels(relations.routes,row.original.value).length:"—"} as ColumnDef<DisplayItem>]:[]),
    {id:"health",header:zh?"连接检测":"Connection check",cell:({row})=>{
      if(row.original.kind!=="connections" || row.original.value.status!=="active")return "—";
      const result=checks[connectionId(row.original.value)];
      return result?<span role="status" className="pm-check" data-ok={result.ok} title={result.message}>{result.ok===false?(zh?"检测失败":"Failed"):result.message}<small>{result.time}</small>{result.ok===false && <small>{result.message}</small>}</span>:zh?"未检测":"Unchecked"
    }},
    actionsColumn,
  ];
  if (area === "pricing") return [
    { id: "pricing", header: t.text("pricingRevision"), cell: ({ row }) => open(row.original, row.original.kind === "pricing" ? row.original.value.pricingRevision : "") },
    ...(host.hasCapability(modelCapabilities.routes)?[{id:"linked",header:zh?"关联模型":"Models",cell:({row})=>row.original.kind==="pricing"&&relations.routes?linkedModels(relations.routes,row.original.value).join("、")||(zh?"未关联":"Unassigned"):"—"} as ColumnDef<DisplayItem>]:[]),
    { id: "currency", header: t.text("currency"), cell: ({ row }) => row.original.kind === "pricing" ? row.original.value.currency : null },
    { id: "input", header: t.text("inputPrice"), cell: ({ row }) => row.original.kind === "pricing" ? pricePerMillion(row.original.value.inputProviderMicrosPerMillion, t) : null },
    { id: "output", header: t.text("outputPrice"), cell: ({ row }) => row.original.kind === "pricing" ? pricePerMillion(row.original.value.outputProviderMicrosPerMillion, t) : null },
    { id: "status", header: t.text("status"), cell: ({ row }) => row.original.kind === "pricing" ? <StatusBadge status={row.original.value.status} t={t} /> : null },
    actionsColumn,
  ];
  return [
    {id:"route",header:zh?"模型名称（Agent 调用）":"Model name (Agent)",cell:({row})=>{
      const item=row.original;
      return item.kind==="routes"?<TableLink onClick={()=>onEditRoute(item.value)}>{item.value.routeKey}</TableLink>:null;
    }},
    {id:"connection",header:zh?"供应商连接 · 模型":"Provider connection · model",cell:({row})=>{
      const item=row.original;
      if(item.kind!=="routes")return null;
      const policy=item.value.routingPolicy;
      return policy?.strategy==="weighted"?policy.targets?.map((v,i)=><div key={i}>{v.connectionKey} · {v.upstreamModel} ({v.weight}%)</div>):<span>{item.value.connectionKey} · {item.value.upstreamModel}</span>;
    }},
    {id:"strategy",header:t.text("routingStrategy"),cell:({row})=>row.original.kind==="routes"?<RoutingPolicyBadges policy={row.original.value.routingPolicy} t={t}/>:null},
    {id:"audience",header:zh?"使用范围":"Access",cell:({row})=>{
      if(row.original.kind!=="routes")return null;
      const rules=row.original.value.routingPolicy?.accessRules?.filter(r=>r.status!=="disabled")??[];
      const labels={all:"全体成员",organization:"部门",user:"成员",role:"角色"};
      return rules.map(r=>(r.effect==="deny"?(zh?"拒绝 ":"Deny "):"")+(zh?labels[r.scopeType]:r.scopeType)+(r.scopeId?" · "+r.scopeId:"")).join("、")||(zh?"未授权":"No access");
    }},
    {id:"status",header:t.text("status"),cell:({row})=>row.original.kind==="routes"?<StatusBadge status={row.original.value.status} t={t}/>:null},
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
    {policy?.strategy==="low_cost"||policy?.strategy==="low_latency"?<Badge tone="success">{policy.strategy==="low_cost"?"低成本优先":"低延迟优先"}</Badge>:null}
    {weightedCount > 0 ? <Badge tone="success">{t.text("routingWeightedBadge", { count: weightedCount })}</Badge> : null}
    {fallbackCount > 0 ? <Badge tone="warning">{t.text("routingFallbackBadge", { count: fallbackCount })}</Badge> : null}
    {overrideCount > 0 ? <Badge tone="neutral">{t.text("routingOverrideBadge", { count: overrideCount })}</Badge> : null}
  </div>;
}

function DetailsDrawer({
  item,
  t,
  probeState,
  onProbe,onSync,
  onOpenChange,
  onDanger,
}: {
  item?: DisplayItem;
  t: Translator;
  probeState?: { loading: boolean; result?: RouteProbeResult; error?: boolean };
  onProbe?: () => void;onSync?:()=>void;
  onOpenChange(open: boolean): void;
  onDanger(item: DisplayItem): void;
}) {
  const [copiedCurl, setCopiedCurl] = useState(false);
  if (!item) return null;
  const facts = details(item, t);
  const canMutate = item.kind === "connections" ? item.value.status === "active" : item.kind === "pricing" ? item.value.status === "published" : item.kind === "routes" ? item.value.status === "published" : false;

  const copyRouteCurl = () => {
    if (item.kind !== "routes") return;
    const origin = typeof window !== "undefined" ? window.location.origin : "http://127.0.0.1:31800";
    const snippet = `curl -X POST "${origin}/api/llm/routes/${item.value.routeKey}/v1/chat/completions" \\\n  -H "Authorization: Bearer <YOUR_TOKEN>" \\\n  -H "Content-Type: application/json" \\\n  -d '{"model":"${item.value.routeKey}","messages":[{"role":"user","content":"Hello"}]}'`;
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
            {item.value.protocol==="openai_chat"&&<Button variant="ghost" type="button" onClick={copyRouteCurl}>
              {copiedCurl ? "已复制 cURL" : "复制 cURL"}
            </Button>}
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
                  <span>探测 {target.latencyMs} ms</span>{target.selection?<span>{target.selection}</span>:null}
                  {target.httpStatus > 0 ? <span>HTTP {target.httpStatus}</span> : null}
                  {target.errorClass ? <span>{target.errorClass}</span> : null}
                </div>
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    ) : null}

    <dl className="pm-detail-grid">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    {onSync&&<Button onClick={onSync}>{t.text("batchSync")}</Button>}
    {canMutate ? <div className="pm-drawer-actions"><Button variant="danger" onClick={() => onDanger(item)}>{dangerLabel(item, t)}</Button></div> : null}
  </InspectorPane>;
}

function CreateDialog({ area, open, initialRoute, host, t, onOpenChange, onComplete }: { area: ModelWorkArea; open: boolean; initialRoute?: ModelRoute; host: PraxisModelHost; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }) {
  if (area === "catalog") return null;
  if (area === "connections") return <ConnectionDialog open={open} host={host} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
  if (area === "pricing") return <PricingDialog open={open} host={host} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
  return open && <RouteDialog open={open} initialRoute={initialRoute} host={host} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
}

const llmProviderPresets: Array<{ label: string; provider: string; upstream: string; authScheme: AuthScheme; connectionKey: string; privateMode?: boolean }> = [
  { label: "OpenAI（在线直连）", provider: "openai", upstream: "https://api.openai.com", authScheme: "bearer", connectionKey: "openai-main" },
  { label: "Anthropic（在线直连）", provider: "anthropic", upstream: "https://api.anthropic.com", authScheme: "x_api_key", connectionKey: "anthropic-main" },
  { label: "Google Gemini（在线直连）", provider: "google", upstream: "https://generativelanguage.googleapis.com", authScheme: "bearer", connectionKey: "gemini-main" },
  { label: "DeepSeek（在线直连）", provider: "deepseek", upstream: "https://api.deepseek.com", authScheme: "bearer", connectionKey: "deepseek-main" },
  { label: "通义千问 DashScope（在线直连）", provider: "qwen", upstream: "https://dashscope.aliyuncs.com", authScheme: "bearer", connectionKey: "qwen-main" },
  { label: "火山引擎 Ark（在线直连）", provider: "volcengine", upstream: "https://ark.cn-beijing.volces.com", authScheme: "bearer", connectionKey: "volcengine-main" },
  { label: "OpenRouter（聚合网关）", provider: "openrouter", upstream: "https://openrouter.ai", authScheme: "bearer", connectionKey: "openrouter-main" },
  { label: "Verdent / OpenRouter 兼容聚合", provider: "openrouter-compat", upstream: "https://openrouter.ai", authScheme: "bearer", connectionKey: "aggregator-main" },
  { label: "私有化 vLLM（内网部署）", provider: "vllm", upstream: "http://127.0.0.1:8000", authScheme: "bearer", connectionKey: "vllm-private", privateMode: true },
  { label: "私有化 Ollama（内网部署）", provider: "ollama", upstream: "http://127.0.0.1:11434", authScheme: "bearer", connectionKey: "ollama-private", privateMode: true },
  { label: "私有化 SGLang（内网部署）", provider: "sglang", upstream: "http://127.0.0.1:30000", authScheme: "bearer", connectionKey: "sglang-private", privateMode: true },
  { label: "自建 OpenAI 兼容网关（私有化）", provider: "private-openai", upstream: "http://127.0.0.1:8080", authScheme: "bearer", connectionKey: "private-gateway", privateMode: true },
];
const privateProviderSet = new Set(llmProviderPresets.filter((p) => p.privateMode).map((p) => p.provider));
function validUpstreamForProvider(raw: string, provider: string): boolean {
  return privateProviderSet.has(provider) ? validUpstreamURL(raw) : validHTTPSURL(raw);
}

function ConnectionDialog({ open, host, t, onOpenChange, onComplete }: DialogProps) {

  const canQuickSecret = Boolean(host.provisionSecretGrant);
  const empty: PublishConnectionInput = { connectionKey: "", connectionRevision: "v1", provider: "", upstream: "", credentialSecretId: "", credentialGrantId: "", credentialPurpose: "native_model_provider", authScheme: "bearer" };
  const tabId = React.useId();
  const showModes = canQuickSecret;
  const [mode, setMode] = useState<"quick" | "existing">(canQuickSecret ? "quick" : "existing");
  const [fields, setFields] = useState<PublishConnectionInput>(empty);
  const [apiKey, setApiKey] = useState("");
  const setup = useRef<{ id: string; savedSecretId?: string; refs?: {secretId: string; grantId: string} } | null>(null);
  const [progress, setProgress] = useState("");

  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; text: string; models?: string[]; next?: string }>();
  const mutation = useMutation();
  useEffect(() => { if (!open) { setup.current = null; setProgress(""); setFields(empty); setApiKey(""); setTestResult(undefined); mutation.reset(); } }, [open]);
  const pendingDiscovery = useRef<AbortController | null>(null);
  useEffect(() => {
    setTestResult(undefined);
    setTesting(false);
    return () => pendingDiscovery.current?.abort();
  }, [open, apiKey, mode, fields.provider, fields.upstream, fields.authScheme, fields.authHeaderName]);
  async function testUpstreamKey(cursor?: string) {
    if (!fields.upstream.trim() || !apiKey.trim() || testing) return;
    const controller = new AbortController();
    pendingDiscovery.current = controller;
    setTesting(true);
    const start = performance.now();
    try {
      const page = await discoverModels(host, fields, apiKey.trim(), controller.signal, cursor);
      if (controller.signal.aborted) return;
      const ms = Math.round(performance.now() - start);
      const models = [...new Set([...(cursor ? testResult?.models ?? [] : []), ...page.models])];
      setTestResult({ok: true, models, next: page.next, text: models.length || page.next
        ? `已加载 ${models.length} 个模型（本页 ${ms}ms）` : "连接成功，当前凭据没有可用模型。"});
    } catch (err) {
      if (controller.signal.aborted) return;
      const status = err instanceof ApiFailure ? err.status : 0;
      const text = status === 422 ? "凭据无效或无权读取模型，请检查 API Key 和权限。"
        : status === 400 ? "请检查供应商、认证方式和上游 HTTPS 地址。"
        : status === 403 ? "没有管理供应商连接的权限。" : "模型列表加载失败，请稍后重试。";
      setTestResult({ok:false, text, models:cursor ? testResult?.models : undefined, next:cursor});
    } finally {
      if (!controller.signal.aborted) setTesting(false);
    }
  }
  const [invalidField, setInvalidField] = useState<"connectionKey" | "upstream" | "apiKey" | "header">();
  const update = <K extends keyof PublishConnectionInput>(key: K, value: PublishConnectionInput[K]) => { setInvalidField(undefined); setFields((current) => ({ ...current, [key]: value })); };
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setInvalidField(undefined);
    const zh = t.locale === "zh-CN";
    const headerValid = fields.authScheme !== "custom_header" ? !fields.authHeaderName : validHeaderName(fields.authHeaderName);
    if (!validIdentifier(fields.connectionKey)) {
      setInvalidField("connectionKey");
      mutation.markInvalid(zh ? "连接名称无效，请使用字母、数字、点、下划线或短横线。" : "Enter a valid connection key.");
      return;
    }
    if (!validUpstreamForProvider(fields.upstream, fields.provider)) {
      setInvalidField("upstream");
      mutation.markInvalid(privateProviderSet.has(fields.provider)
        ? (zh ? "私有化上游地址无效，请填写以 http:// 或 https:// 开头的内网服务地址（支持端口与路径前缀）。" : "Enter a valid http:// or https:// private upstream URL.")
        : (zh ? "上游地址无效，请填写以 https:// 开头的完整地址。" : "Enter a valid https:// upstream URL."));
      return;
    }
    if (!validIdentifier(fields.connectionRevision) || !validIdentifier(fields.provider) || !headerValid) {
      if (!headerValid) setInvalidField("header");
      mutation.markInvalid();
      return;
    }
    if(testing)return;
    if (host.provisionSecretGrant) {
      if(mode==="existing"&&!validIdentifier(fields.credentialSecretId)){mutation.markInvalid();return;}

      if (mode==="quick"&&!apiKey.trim() && !setup.current?.savedSecretId) {
        setInvalidField("apiKey");
        mutation.markInvalid(zh ? "请填写供应商 API Key。" : "Enter a provider API key.");
        return;
      }
      await mutation.run(async () => {
        const attempt = setup.current ??= {id: crypto.randomUUID()};
        if(mode==="existing")attempt.savedSecretId=fields.credentialSecretId;
        const digest=await discoveryDigest(fields);
        if (!attempt.refs) setProgress(t.text(attempt.savedSecretId ? "setupGrant" : "setupSecret"));
        const provisioned = attempt.refs ?? await host.provisionSecretGrant!({
          setupId: attempt.id, savedSecretId: attempt.savedSecretId,
          onSecretCreated: secretId => {
            attempt.savedSecretId = secretId;
            setApiKey("");
            setProgress(t.text("setupGrant"));
          },
          name: `llm-${fields.connectionKey}`,
          kind: "provider_api_key",
          secretValue: mode === "quick" ? apiKey.trim() : "",
          purpose: "model_discovery",
          connectionKey: fields.connectionKey,
          connectionRevision: digest,
          routeKey: fields.connectionKey,
          routeRevision: digest,
        });
        attempt.refs = provisioned;
        setApiKey("");
        setProgress(t.text("setupConnection"));
        const input = {
          ...fields,
          credentialSecretId: provisioned.secretId,
          credentialGrantId: provisioned.grantId,
          ...(fields.authScheme === "custom_header" ? {} : { authHeaderName: undefined }),
        };
        await publishConnection(host, input, undefined, attempt.id);
      }, onComplete);
      return;
    }
    if (!validIdentifier(fields.credentialSecretId) || !validIdentifier(fields.credentialGrantId)) { mutation.markInvalid(); return; }
    const input = { ...fields, ...(fields.authScheme === "custom_header" ? {} : { authHeaderName: undefined }) };
    await mutation.run(()=>publishConnection(host,input),onComplete);
  }
  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={t.text("connectionDialogTitle")} description={t.text("connectionDialogDescription")} closeLabel={t.text("close")}>
    <form className="pm-form pm-connect" noValidate onSubmit={submit}>
      <div inert={Boolean(progress)} style={{display: "contents"}}>
      <div className="pm-form-grid">
      <Field label={t.text("provider")}>
        <praxis-choice config={{
          label: t.text("provider"), value: fields.provider, custom: true, required: true,
          load: async signal => {
            const presets = llmProviderPresets.map(p => ({ value: p.provider, label: p.label }));
            const existing = await provideChoices(host, "providers", signal).catch(() => []);
            return [...presets, ...existing.filter(item => !presets.some(p => p.value === item.value))];
          },
          onPick: provider => {
            if (provider === fields.provider) return;
            const preset = llmProviderPresets.find(p => p.provider === provider);
            const previous = llmProviderPresets.find(p => p.provider === fields.provider);
            setApiKey("");
            setup.current = null;

            setFields(cur => ({
              ...cur, provider, credentialSecretId: "", credentialGrantId: "",
              connectionKey: !cur.connectionKey || cur.connectionKey === previous?.connectionKey
                ? preset?.connectionKey ?? "" : cur.connectionKey,
              upstream: preset?.upstream ?? (previous ? "" : cur.upstream),
              authScheme: preset?.authScheme ?? (previous ? "bearer" : cur.authScheme),
              authHeaderName: preset || previous ? undefined : cur.authHeaderName,
            }));
          },
        }} />
      </Field>
        <Field label={t.text("connectionKey")}><Input value={fields.connectionKey} aria-invalid={invalidField === "connectionKey" || undefined} onChange={(event) => { setInvalidField(undefined); setFields({ ...fields, connectionKey: event.target.value, credentialGrantId: "" }); }} required autoFocus /></Field>
        <Field label={t.text("upstream")}><Input type="url" value={fields.upstream} aria-invalid={invalidField === "upstream" || undefined} onChange={(event) => { setApiKey(""); update("upstream", event.target.value); }} placeholder="https://" required /></Field>
      </div>
      {showModes && (
        <div className="pm-mode-tabs" role="tablist" aria-label={t.text("credentialMode")}
          onKeyDown={event => {
            const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
            if (!keys.includes(event.key)) return;
            event.preventDefault();
            const next = event.key === "Home" ? "quick" : event.key === "End" ? "existing" : mode === "quick" ? "existing" : "quick";
            setMode(next);
            event.currentTarget.querySelector<HTMLButtonElement>(`[data-mode="${next}"]`)?.focus();
          }}>
          {(["quick", "existing"] as const).map(value => (
            <button key={value} type="button" role="tab" data-mode={value} id={`${tabId}-${value}`}
              aria-controls={tabId} aria-selected={mode === value} tabIndex={mode === value ? 0 : -1}
              onClick={() => setMode(value)}>{t.text(value === "quick" ? "quickMode" : "existingMode")}</button>
          ))}
        </div>
      )}
      <div className="pm-auth-panel" id={tabId} role={showModes ? "tabpanel" : undefined}
        aria-labelledby={showModes ? `${tabId}-${mode}` : undefined}>
      {!canQuickSecret ? <p role="note">{t.text("quickSecretPermission")}</p> : null}
        {mode === "quick" && canQuickSecret ? (
          <div className="pm-field pm-credential">
            <span className="praxis-title">{t.text("providerApiKey")}<praxis-tip label={t.text("providerApiKey")} text={t.text("noCredentialHint")} /></span>
            <div className="pm-credential-row">
              <Input aria-label={t.text("providerApiKey")} aria-invalid={invalidField === "apiKey" || undefined} type="password" autoComplete="new-password" placeholder="sk-…" value={apiKey} onChange={(event) => { setInvalidField(undefined); setApiKey(event.target.value); }} required={!setup.current?.savedSecretId} />
              <Button type="button" disabled={testing || !apiKey.trim() || !fields.upstream.trim()} onClick={() => void testUpstreamKey()}>
                {t.text(testing ? "testingConnection" : "testConnection")}
              </Button>
            </div>
            {testResult ? (
              <div style={{ marginTop: "6px", fontSize: "12px", color: testResult.ok ? "#047857" : "#b45309" }} role="status">
                <div>{testResult.text}</div>
                {testResult.next && <Button type="button" disabled={testing} onClick={() => void testUpstreamKey(testResult.next)}>加载更多模型</Button>}
                {testResult.models?.length ? (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "4px", maxHeight: "200px", overflowY: "auto" }}>
                    {testResult.models.map(m=><Code key={m}>{m}</Code>)}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : (
          <>
            <Field label={t.text("credentialSecretId")}><praxis-choice config={{ label: t.text("credentialSecretId"), value: fields.credentialSecretId, required: true,
              emptyText: host.choices?.modelSecrets ? t.text("noSecrets") : undefined, load: host.choices?.modelSecrets,
              custom: !host.choices?.modelSecrets, onPick: credentialSecretId => setFields(current => ({ ...current, credentialSecretId, credentialGrantId: "" })) }} /></Field>
            {!canQuickSecret&&<Field label={t.text("credentialGrantId")}><praxis-choice config={{ label: t.text("credentialGrantId"), value: fields.credentialGrantId, required: true, disabled: !fields.credentialSecretId,
              parent: fields.credentialSecretId, emptyText: host.choices?.modelGrants ? t.text("noModelGrants") : undefined,
              load: host.choices?.modelGrants, custom: !host.choices?.modelGrants,
              onPick: (credentialGrantId, item) => setFields(current => ({ ...current, credentialGrantId,
                connectionKey: item?.meta?.connectionKey ?? current.connectionKey,
                connectionRevision: item?.meta?.connectionRevision ?? current.connectionRevision })) }} /></Field>}
          </>
        )}
      </div>
      <details><summary>{host.locale==="zh-CN"?"高级设置":host.locale==="ja-JP"?"詳細設定":"Advanced settings"}</summary>
        <div className="pm-form-grid">
        <Field label={t.text("connectionRevision")}><Input value={fields.connectionRevision} onChange={(event) => setFields({ ...fields, connectionRevision: event.target.value, credentialGrantId: "" })} required /></Field>
        <Field label={t.text("authScheme")}><Select value={fields.authScheme} onChange={(event) => setFields({ ...fields, authScheme: event.target.value as AuthScheme, authHeaderName: undefined })} options={[{ value: "bearer", label: t.text("bearer") }, { value: "x_api_key", label: t.text("xApiKey") }, { value: "custom_header", label: t.text("customHeader") }]} /></Field>
        {fields.authScheme === "custom_header" ? <Field label={t.text("authHeaderName")}><Input value={fields.authHeaderName ?? ""} onChange={(event) => update("authHeaderName", event.target.value)} required /></Field> : null}
        </div>
      </details>
      </div>
      {progress && <p role="status">{progress} {mutation.error && t.text("setupRetry")}</p>}
      <MutationError mutation={mutation} t={t} />
      <FormActions mutation={mutation} t={t} onCancel={() => onOpenChange(false)} />
    </form>
  </DialogContent></Dialog>;
}

function PricingDialog({ open, host, t, onOpenChange, onComplete }: DialogProps) {
  const empty = (): PublishPricingInput => ({
    pricingRevision: "price-"+crypto.randomUUID().slice(0,12), currency: "USD", inputProviderMicrosPerMillion: 0, outputProviderMicrosPerMillion: 0,
    cacheReadProviderMicrosPerMillion: 0, cacheWriteProviderMicrosPerMillion: 0, inputCreditUnitsPerMillion: 0,
    outputCreditUnitsPerMillion: 1, cacheReadCreditUnitsPerMillion: 0, cacheWriteCreditUnitsPerMillion: 0,
  });
  const [fields, setFields] = useState<PublishPricingInput>(empty);
  const [amounts,setAmounts]=useState(["","","0","0"]);
  const [confirmed,setConfirmed]=useState(false);
  const mutation = useMutation();
  useEffect(() => { if (!open) { setFields(empty);setAmounts(["","","0","0"]);setConfirmed(false); mutation.reset(); } }, [open]);
  const [invalidField, setInvalidField] = useState<string>();
  const update = <K extends keyof PublishPricingInput>(key: K, value: PublishPricingInput[K]) => {setConfirmed(false);setInvalidField(undefined);setFields((current) => ({ ...current, [key]: value }));};
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setInvalidField(undefined);
    const zh = t.locale === "zh-CN";
    const parsedRates = providerRates(amounts);
    const input={...fields,...parsedRates};
    const providerMicros = [
      input.inputProviderMicrosPerMillion, input.outputProviderMicrosPerMillion,
      input.cacheReadProviderMicrosPerMillion, input.cacheWriteProviderMicrosPerMillion,
    ];
    const badProviderIdx = providerMicros.findIndex((v) => !nonNegativeInteger(v));
    if (badProviderIdx >= 0) {
      setInvalidField(`provider-${badProviderIdx}`);
      mutation.markInvalid(zh ? "供应商成本须为非负数字，最多保留 6 位小数（免费项请填 0）。" : "Provider rates must be non-negative numbers with up to 6 decimals (enter 0 for free).");
      return;
    }
    const creditRates = [
      fields.inputCreditUnitsPerMillion, fields.outputCreditUnitsPerMillion,
      fields.cacheReadCreditUnitsPerMillion, fields.cacheWriteCreditUnitsPerMillion,
    ];
    if (!creditRates.every(nonNegativeInteger) || fields.outputCreditUnitsPerMillion < 1) {
      setInvalidField("credits");
      mutation.markInvalid(zh ? "额度扣减须为非负整数，且输出额度至少为 1。" : "Credit rates must be non-negative integers, and output credit rate must be at least 1.");
      return;
    }
    if (!validPricingIdentifier(fields.pricingRevision)) {
      setInvalidField("pricingRevision");
      mutation.markInvalid(zh ? "计价方案标识无效，请使用字母、数字、点、下划线或短横线。" : "Enter a valid pricing revision identifier.");
      return;
    }
    if (!confirmed) {
      setInvalidField("confirmed");
      mutation.markInvalid(zh ? "请先勾选确认以上价格（包括所有零费率项）。" : "Confirm the pricing rates, including any zero-rate items, before publishing.");
      return;
    }
    await mutation.run(() => publishPricing(host, input), onComplete);
  }
  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={t.text("pricingDialogTitle")} description={t.text("pricingDialogDescription")} closeLabel={t.text("close")}>
    <form className="pm-form" noValidate onSubmit={submit}>
      <PricePresets t={t} rates={amounts} currency={fields.currency} apply={preset=>{
        setAmounts(preset.rates);setConfirmed(false);setInvalidField(undefined);
        setFields({...fields,pricingRevision:"price-"+preset.model+"-"+preset.condition+"-"+crypto.randomUUID().slice(0,8),
          currency:preset.currency,...suggestedCredits(preset.rates,1000)});
      }}/>
      <div className="pm-form-grid">
        <Field label={t.text("currency")}><Select value={fields.currency} onChange={(event) => {setConfirmed(false);setInvalidField(undefined);setFields({...fields,currency:event.target.value as "USD"|"CNY",inputCreditUnitsPerMillion:0,outputCreditUnitsPerMillion:0,cacheReadCreditUnitsPerMillion:0,cacheWriteCreditUnitsPerMillion:0})}} options={[{ value: "USD", label: t.text("usd") }, { value: "CNY", label: t.text("cny") }]} /></Field>
        <h3>{t.text("providerRates")}</h3>
        {(["inputProviderRate","outputProviderRate","cacheReadProviderRate","cacheWriteProviderRate"] as const).map((key,index)=>
          <Field key={key} label={t.text(key)}><Input value={amounts[index]} required inputMode="decimal" aria-invalid={invalidField === `provider-${index}` || undefined} onChange={e=>{
            setConfirmed(false);setInvalidField(undefined);setAmounts(amounts.map((v,i)=>i===index?e.target.value:v));
          }}/></Field>)}
        <h3>{t.text("creditRates")}</h3>
        <p style={{gridColumn:"1/-1"}}>{t.locale==="zh-CN"?"内部额度和供应商成本分别设置。预设美元价格按 1 USD = 1,000 额度建议，切换币种后请重新填写额度。":"Credit rates are independent of cost. USD presets suggest 1,000 credits per USD."}</p>
        <NumberField label={t.text("inputCreditRate")} value={fields.inputCreditUnitsPerMillion} onChange={(value) => update("inputCreditUnitsPerMillion", value)} invalid={invalidField === "credits" && !nonNegativeInteger(fields.inputCreditUnitsPerMillion)} />
        <NumberField label={t.text("outputCreditRate")} value={fields.outputCreditUnitsPerMillion} onChange={(value) => update("outputCreditUnitsPerMillion", value)} min={1} invalid={invalidField === "credits" && (!nonNegativeInteger(fields.outputCreditUnitsPerMillion) || fields.outputCreditUnitsPerMillion < 1)} />
        <NumberField label={t.text("cacheReadCreditRate")} value={fields.cacheReadCreditUnitsPerMillion} onChange={(value) => update("cacheReadCreditUnitsPerMillion", value)} invalid={invalidField === "credits" && !nonNegativeInteger(fields.cacheReadCreditUnitsPerMillion)} />
        <NumberField label={t.text("cacheWriteCreditRate")} value={fields.cacheWriteCreditUnitsPerMillion} onChange={(value) => update("cacheWriteCreditUnitsPerMillion", value)} invalid={invalidField === "credits" && !nonNegativeInteger(fields.cacheWriteCreditUnitsPerMillion)} />
<details style={{gridColumn:"1 / -1"}} open={invalidField === "pricingRevision" || undefined}><summary style={{cursor:"pointer",paddingBlock:8}}>{host.locale==="zh-CN"?"高级设置":host.locale==="ja-JP"?"詳細設定":"Advanced settings"}</summary>
        <Field label={t.text("pricingRevision")}><Input value={fields.pricingRevision} aria-invalid={invalidField === "pricingRevision" || undefined} onChange={(event) => update("pricingRevision", event.target.value)} required /></Field>
</details>
      </div>
      <label><Checkbox required aria-invalid={invalidField === "confirmed" || undefined} checked={confirmed} onChange={e=>{ setInvalidField(undefined); setConfirmed(e.target.checked); }}/> {t.text("priceConfirm")}</label>
      <MutationError mutation={mutation} t={t} /><FormActions mutation={mutation} t={t} onCancel={() => onOpenChange(false)} />
    </form>
  </DialogContent></Dialog>;
}

function autoRouteRevision(nextRevision: number): string {
  return `rev-v${nextRevision}-${Date.now().toString(36).slice(-4)}`;
}

type Binding=Pick<ModelRoute,"connectionKey"|"connectionRevision"|"upstreamModel"|"pricingRevision">;
function bindingOf(item:Binding):Binding {
  const {connectionKey,connectionRevision,upstreamModel,pricingRevision}=item;
  return {connectionKey,connectionRevision,upstreamModel,pricingRevision};
}

function RouteDialog({ open, initialRoute, host, t, onOpenChange, onComplete }: DialogProps & { initialRoute?: ModelRoute }) {
  const zh=t.locale==="zh-CN";
  const [section,setSection]=useState<"basic"|"access"|"pool"|"limits">("basic");
  const connections=useConnections(host,open);
  const rates=useRelations(host,"routes",0);
  const makeInitial = (source?: ModelRoute): PublishRouteInput => {
    if(!source)return {
      routeKey:"",routeRevision:autoRouteRevision(1),expectedRevision:0,protocol:"openai_chat",
      connectionKey:"",connectionRevision:"",upstreamModel:"",pricingRevision:"",
      maxRequestBytes:1048576,maxOutputTokens:4096,maxRequestsPerMinute:60,maxConcurrentInvocations:4,
      maxInvocationDurationMillis:60000,routingPolicy:{strategy:"primary",accessRules:[]}
    };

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

  };
  const [fields, setFields] = useState<PublishRouteInput>(() => makeInitial(initialRoute));

  const mutation = useMutation();

  const update = <K extends keyof PublishRouteInput>(key: K, value: PublishRouteInput[K]) => setFields((current) => ({ ...current, [key]: value }));
  const policy: RoutingPolicy = fields.routingPolicy ?? { strategy: "primary", targets: [], fallbacks: [], overrides: [] };
  const updatePolicy = (patch: Partial<RoutingPolicy>) => setFields((current) => ({ ...current, routingPolicy: { ...(current.routingPolicy ?? { strategy: "primary" }), ...patch } }));

  function addWeightedTarget() {
    const next: RouteTargetConfig = {
      connectionKey: "",
      connectionRevision: "",
      pricingRevision: "",
      protocol: fields.protocol,
      upstreamModel: "",
      weight: (policy.targets?.length ?? 0) === 0 ? 80 : 20,
    };
    const current=policy.targets??[];
    const previous=current.length===1&&current[0]?.weight===100?[{...current[0],weight:80}]:current;
    updatePolicy({strategy:"weighted",targets:[...previous,next]});
  }

  function updateWeightedTarget(idx: number, patch: Partial<RouteTargetConfig>) {
    updatePolicy({ targets: (policy.targets ?? []).map((item, i) => (i === idx ? { ...item, ...patch } : item)) });
  }

  function removeWeightedTarget(idx: number) {
    const list = (policy.targets ?? []).filter((_, i) => i !== idx);
    updatePolicy({ targets: list.length===1 ? list.map(t=>({...t,weight:100})) : list });
  }

  function addFallback() {
    const next: RouteFallbackConfig = {
      connectionKey: "",
      connectionRevision: "",
      pricingRevision: "",
      protocol: fields.protocol,
      upstreamModel: "",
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
    const next: ModelAccessRuleConfig = { effect: "allow", scopeType: "user", scopeId: "", status: "active" };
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
    const primary=policy.strategy==="weighted"?policy.targets?.[0]:fields;
    if(!validIdentifier(fields.routeKey)){setSection("basic");mutation.markInvalid(zh ? "模型名称无效，请使用字母、数字、点、下划线或短横线。" : "Enter a valid model route name.");return}
    if(!primary||invalidTargets||invalidWeights||unavailable){setSection("pool");mutation.markInvalid(zh ? "请先选择有效的供应商连接、模型与计价方案。" : "Select a valid provider connection, model, and price plan.");return}
    const identifiers = [fields.routeKey, effectiveRevision, primary.connectionKey, primary.connectionRevision];
    const valid = identifiers.every(validIdentifier) && validPricingIdentifier(primary.pricingRevision) && validModel(primary.upstreamModel) &&
      fields.maxRequestBytes > 0 && fields.maxRequestBytes <= 16 * 1024 * 1024 && fields.maxOutputTokens > 0 &&
      fields.maxRequestsPerMinute > 0 && fields.maxRequestsPerMinute <= 100000 && fields.maxConcurrentInvocations > 0 && fields.maxConcurrentInvocations <= 1000 &&
      fields.maxInvocationDurationMillis >= 1000 && fields.maxInvocationDurationMillis <= 300000 && nonNegativeInteger(fields.expectedRevision);
    if(policy.accessRules?.some(rule=>rule.scopeType!=="all"&&!validIdentifier(rule.scopeId))){setSection("access");mutation.markInvalid(zh ? "请为每条权限规则选择有效的适用对象。" : "Select a valid target for each access rule.");return;}
    if (!valid || invalidTargets) {
      setSection("limits");
      mutation.markInvalid(zh ? "调用限制必须为有效范围内的正整数（超时需在 1000–300000 毫秒之间）。" : "Enter valid positive integers within the allowed limits."); return;
    }
    await mutation.run(() => publishRoute(host, { ...fields,...bindingOf(primary), routeRevision: effectiveRevision }), onComplete);
  }

  const totalWeight = (policy.targets ?? []).reduce((sum, item) => sum + (Number.isFinite(item.weight) ? item.weight : 0), 0);

  const adaptive=policy.strategy==="low_cost"||policy.strategy==="low_latency";
  const candidates = policy.strategy!=="weighted" ? [fields] : policy.targets ?? [];
  const targets = [...candidates,...(policy.fallbacks??[])];
  const invalidTargets = policy.overrides?.some(v=>!v.connectionKey || !v.upstreamModel || !v.pricingRevision || !v.scopeId.trim()) || (adaptive && !policy.fallbacks?.length) || !candidates.length || targets.some(v=>!v.connectionKey || !v.connectionRevision || !v.pricingRevision || !v.upstreamModel.trim()) ||
    new Set(targets.map(v=>JSON.stringify([v.connectionKey.trim(),v.upstreamModel.trim()]))).size!==targets.length;
  const unavailable=connections.items && [...targets,...policy.overrides??[]].some(v=>!connections.items?.some(c=>connectionId(c)===connectionId(v)));
  const invalidWeights=policy.strategy==="weighted" && (totalWeight!==100 || policy.targets?.some(v=>!Number.isInteger(v.weight)||v.weight<1));
  function targetField(target:Binding, pick:(value:Binding)=>void){
    const connection=connections.items?.find(c=>connectionId(c)===connectionId(target));
    const label=zh?"供应商模型":"Provider model";
    const price=rates.prices?.find(p=>p.pricingRevision===target.pricingRevision);
    return <>
      <Field label={zh?"供应商连接":"Connection"}><praxis-choice config={{
        label:zh?"供应商连接":"Connection",required:true,value:target.connectionKey?connectionId(target):"",
        displayValue:connection?connection.provider+" · "+connection.connectionKey:target.connectionKey,
        options:connections.items?.map(c=>({value:connectionId(c),label:c.provider+" · "+c.connectionKey,detail:safeHost(c.upstream)}))??[],
        onPick:value=>{
          const c=connections.items?.find(item=>connectionId(item)===value);
          if(value===connectionId(target))return;
          pick({connectionKey:c?.connectionKey??"",connectionRevision:c?.connectionRevision??"",upstreamModel:"",pricingRevision:""});
        }
      }}/></Field>
      {target.connectionKey&&connections.items&&!connection&&<p role="alert">{zh?"此供应商连接已不可用，请重新选择。":"Select an active provider connection."}</p>}
      <Field key={connectionId(target)} label={label}><praxis-choice config={{
        label,required:true,custom:true,value:target.upstreamModel,disabled:!connection,
        placeholder:!connection?(zh?"先选择供应商连接":"Choose a connection"):(zh?"选择已拉取模型，或手动输入模型名（支持私有模型与 provider/model）":"Pick a discovered model or enter a custom model ID"),
        load:connection?async signal=>(await providerModels(host,connection,signal)).filter(validModel).map(value=>({value,label:value})):undefined,
        onPick:value=>pick({...bindingOf(target),upstreamModel:value,pricingRevision:value===target.upstreamModel?target.pricingRevision:""})
      }}/></Field>
      <Field label={t.text("pricingRevision")}><praxis-choice config={{
        label:t.text("pricingRevision"),required:true,value:target.pricingRevision,disabled:!target.upstreamModel,
        options:rates.prices?.filter(p=>p.status==="published").map(p=>({value:p.pricingRevision,label:p.pricingRevision,
          detail:p.currency+" · "+pricePerMillion(p.inputProviderMicrosPerMillion,t)+" / "+pricePerMillion(p.outputProviderMicrosPerMillion,t)}))??[],
        emptyText:zh?"请先在模型供应商中创建计价方案":"Create a price plan first",
        onPick:value=>pick({...bindingOf(target),pricingRevision:value})
      }}/></Field>
      {price&&<small>{zh?"每百万 Token 输入 / 输出":"Input / output per 1M"} · {price.currency} {pricePerMillion(price.inputProviderMicrosPerMillion,t)} / {pricePerMillion(price.outputProviderMicrosPerMillion,t)}</small>}
    </>;
  }
  const title=initialRoute?(zh?"管理模型":"Manage model"):(zh?"新建模型":"New model");
  const description=initialRoute?.routeKey??(zh?"Agent 使用此名称调用模型。请在路由规则中选择供应商和上游模型。":"Agents call this name. Select provider models in Routing.");

  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={title} description={description} closeLabel={t.text("close")}>

    <form className="pm-form" noValidate onSubmit={submit}>

      <div data-praxis-tabs role="tablist" aria-label={t.text("details")}>
        {(["basic","pool","access","limits"] as const).map((key,i)=><Button key={key} type="button" variant="ghost" role="tab" aria-selected={section===key} onClick={()=>setSection(key)}>{(t.locale==="zh-CN"?["基本信息","路由规则","使用权限","调用限制"]:["General","Routing","Access","Limits"])[i]}</Button>)}
      </div>
      <div hidden={section!=="basic"}><div className="pm-form-grid">
        <Field label={zh?"模型名称（Agent 调用）":"Model name (Agent)"}><Input value={fields.routeKey} readOnly={!!initialRoute} required aria-invalid={(mutation.invalid && !validIdentifier(fields.routeKey)) || undefined} placeholder="coding-pro" onChange={e=>update("routeKey",e.target.value)}/></Field>
        <Field label={t.text("protocol")}><Select value={fields.protocol} disabled={!!initialRoute} options={["openai_chat","openai_responses","anthropic_messages","google_generate_content"].map(value=>({value,label:protocolLabel(value as ModelProtocol)}))} onChange={e=>{
          const protocol=e.target.value as ModelProtocol;
          setFields(cur=>({...cur,protocol,routingPolicy:{strategy:"primary",accessRules:cur.routingPolicy?.accessRules},connectionKey:"",connectionRevision:"",pricingRevision:"",upstreamModel:""}));
        }}/></Field>
        <div className="pm-policy-section">
          <div className="pm-policy-section__head"><strong>{zh?"路由目标":"Route targets"}</strong>
          <Button type="button" variant="ghost" onClick={()=>setSection("pool")}>{zh?"选择模型":"Select models"}</Button></div>
          {candidates.map((c,i)=><div key={i}>{c.upstreamModel?c.connectionKey+" · "+c.upstreamModel:(zh?"尚未选择模型":"No model selected")}</div>)}
          <small>{zh?"各供应商需支持所选协议。":"All providers must support the selected protocol."}</small>
          {!policy.accessRules?.some(r=>r.effect==="allow"&&r.status!=="disabled")&&<small>{zh?"尚未授权，发布后成员无法调用。":"No members have access yet."}</small>}
        </div>
      </div></div>

      <div hidden={section!=="access"}>
        <div className="pm-policy-section">
          <div className="pm-policy-section__head">
            <strong>使用权限 · 拒绝规则优先</strong>
            <Button type="button" variant="ghost" onClick={addAccessRule}><Plus size={14} aria-hidden="true" />添加权限规则</Button>
          </div>
          {(policy.accessRules ?? []).map((rule, idx) => (
            <div key={idx} className="pm-policy-item">
              <div className="pm-policy-item__grid">
                <Field label="动作">
                  <Select value={rule.effect} onChange={(e) => updateAccessRule(idx, { effect: e.target.value as "allow" | "deny" })} options={[{ value: "allow", label: "允许 (Allow)" }, { value: "deny", label: "显式拒绝 (Deny)" }]} />
                </Field>
                <Field label={t.text("scopeType")}>
                  <Select value={rule.scopeType} onChange={(e) => updateAccessRule(idx, { scopeType: e.target.value as ModelAccessRuleConfig["scopeType"], scopeId: "",includeSubOrgs:false })} options={[{ value: "all", label: "全员" }, { value: "organization", label: t.text("scopeOrganization") }, { value: "role", label: t.text("scopeRole") }, { value: "user", label: t.text("scopeUser") }]} />
                </Field>
                {rule.scopeType !== "all" ? <Field key={rule.scopeType} label="适用对象"><praxis-choice config={{label:"适用对象",value:rule.scopeId??"",custom:true,
                  load:host.choices?.[rule.scopeType==="organization"?"organizations":rule.scopeType==="role"?"roles":"members"],
                  onPick:value=>updateAccessRule(idx,{scopeId:value})}}/></Field> : null}
                {rule.scopeType === "organization" ? <label className="pm-checkbox"><Checkbox checked={Boolean(rule.includeSubOrgs)} onChange={(e) => updateAccessRule(idx, { includeSubOrgs: e.target.checked })} /><span>包含下级组织</span></label> : null}
              </div>
              <Button type="button" variant="ghost" onClick={() => removeAccessRule(idx)}>{t.text("removeItem")}</Button>
            </div>
          ))}
        </div>

      {!policy.accessRules?.length && <p>未授权时，成员无法调用此模型。</p>}</div>
      <div hidden={section!=="limits"}><div className="pm-form-grid">
        <NumberField label={t.text("maxRequestBytes")} value={fields.maxRequestBytes} onChange={(value) => update("maxRequestBytes", value)} min={1} invalid={mutation.invalid && !(fields.maxRequestBytes > 0 && fields.maxRequestBytes <= 16 * 1024 * 1024)} />
        <NumberField label={t.text("maxOutputTokens")} value={fields.maxOutputTokens} onChange={(value) => update("maxOutputTokens", value)} min={1} invalid={mutation.invalid && !(fields.maxOutputTokens > 0)} />
        <NumberField label={t.text("maxRequestsPerMinute")} value={fields.maxRequestsPerMinute} onChange={(value) => update("maxRequestsPerMinute", value)} min={1} invalid={mutation.invalid && !(fields.maxRequestsPerMinute > 0 && fields.maxRequestsPerMinute <= 100000)} />
        <NumberField label={t.text("maxConcurrentInvocations")} value={fields.maxConcurrentInvocations} onChange={(value) => update("maxConcurrentInvocations", value)} min={1} invalid={mutation.invalid && !(fields.maxConcurrentInvocations > 0 && fields.maxConcurrentInvocations <= 1000)} />
        <NumberField label={t.text("maxInvocationDuration")} value={fields.maxInvocationDurationMillis} onChange={(value) => update("maxInvocationDurationMillis", value)} min={1000} invalid={mutation.invalid && !(fields.maxInvocationDurationMillis >= 1000 && fields.maxInvocationDurationMillis <= 300000)} />
      </div>
      </div>
      <div hidden={section!=="pool"}><div className="pm-form-grid">
        {(connections.failed||rates.failed)&&<p role="alert">{zh?"无法读取连接或计价方案，请检查权限。":"Connections or prices unavailable."}</p>}
        {policy.strategy!=="weighted"&&<div className="pm-policy-section">
          <strong>{zh?"主模型":"Primary model"}</strong>
          <div className="pm-policy-item__grid">{targetField(fields,value=>setFields(cur=>({...cur,...value})))}</div>
        </div>}

        <Field label={t.text("routingStrategy")}>
          <Select
            value={policy.strategy ?? "primary"}
            onChange={(event) => {
              const nextStrategy = event.target.value as RoutingStrategy;
              if (nextStrategy === "weighted" && (policy.targets?.length ?? 0) === 0) {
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
                const primary=policy.targets?.[0];
                if(primary)setFields(cur=>({...cur,...bindingOf(primary)}));
                updatePolicy({strategy:nextStrategy,targets:[]});
              }
            }}
            options={[
              { value: "primary", label: t.text("strategyPrimary") },
              { value: "weighted", label: t.text("strategyWeighted") },
              {value:"low_cost",label:"低成本优先"},
              {value:"low_latency",label:"低延迟优先"},
            ]}
          />
        </Field>

        {adaptive?<p style={{gridColumn:"1/-1"}}>请添加至少一个备用目标，与主目标一起排序。{policy.strategy==="low_cost"?"比较输入、输出各百万 Token 的合计价格，币种不同按配置顺序。":"未采样时按配置顺序各试一次，再按成功请求平均耗时排序。"}本实例取近 5 分钟最多 20 次调用。全部失败或至少 4 次且失败率 ≥ 50% 时暂停 30 秒。同次重试限相同定价，跨价在下次请求重新选择。探测可查看当前排序。</p>:null}
        {invalidTargets && targets.length>1 && !policy.overrides?.some(v=>!v.scopeId.trim()) ? <p role="alert">请选择供应商模型，分流和备用目标中的连接与模型组合不能重复。</p> : null}
        {policy.strategy === "weighted" ? (
          <div className="pm-policy-section">
            <div className="pm-policy-section__head">
              <strong>{t.text("weightedTargetsGroup")} ({totalWeight}%)</strong>
              {invalidWeights&&<span role="alert">{zh?"权重总和须为 100%":"Weights must total 100%"}</span>}
              <Button type="button" variant="ghost" disabled={(policy.targets?.length??0)>=10} onClick={addWeightedTarget}><Plus size={14} aria-hidden="true" />{t.text("addWeightedTarget")}</Button>
            </div>
            {(policy.targets ?? []).map((target, idx) => (
              <div key={idx} className="pm-policy-item">
                <div className="pm-policy-item__grid">
                  {targetField(target,value=>updateWeightedTarget(idx,value))}

                  <NumberField label={t.text("weightPercent")} value={target.weight} onChange={(w) => updateWeightedTarget(idx, { weight: w })} min={1} />
                </div>
                <Button type="button" variant="ghost" disabled={policy.targets?.length===1} onClick={() => removeWeightedTarget(idx)}>{t.text("removeItem")}</Button>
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
            <Button type="button" variant="ghost" disabled={(policy.fallbacks?.length??0)>=5} onClick={()=>addFallback()}><Plus size={14} aria-hidden="true" />{t.text("addFallbackTarget")}</Button>
          </div>
          {(policy.fallbacks ?? []).map((fb, idx) => (
            <div key={idx} className="pm-policy-item">
              <div className="pm-policy-item__grid">
                {targetField(fb,value=>updateFallback(idx,value))}

                <Field label={t.text("retryStatuses")}><Input value={(fb.onStatuses ?? [429, 500, 502, 503, 504]).join(",")} onChange={(e) => updateFallback(idx, { onStatuses: e.target.value.split(",").map((s) => Number(s.trim())).filter((n) => Number.isInteger(n) && n >= 400 && n <= 599) })} /></Field>
              </div>
              <div className="pm-policy-item__foot">
                <label className="pm-checkbox"><Checkbox checked={fb.onTimeout !== false} onChange={(e) => updateFallback(idx, { onTimeout: e.target.checked })} /><span>{t.text("retryOnTimeout")}</span></label>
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
                {targetField(ov,value=>updateOverride(idx,value))}

              </div>
              <Button type="button" variant="ghost" onClick={() => removeOverride(idx)}>{t.text("removeItem")}</Button>
            </div>
          ))}
        </div>

      </div></div>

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
      setDisabledRevision("off-"+crypto.randomUUID());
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
      <MutationError mutation={mutation} t={t} />
      <div className="pm-form-actions"><AlertDialogCancel asChild><Button type="button" disabled={mutation.loading}>{t.text("cancel")}</Button></AlertDialogCancel><Button variant="danger" disabled={mutation.loading}>{mutation.loading ? t.text("working") : copy.confirm}</Button></div>
    </form>
  </AlertDialogContent></AlertDialog>;
}

interface DialogProps { open: boolean; host: PraxisModelHost; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }

function useMutation() {
  const [state, setState] = useState<{ loading: boolean; error?: ApiFailure; invalid?: boolean; invalidMessage?: string }>({ loading: false });
  const mounted = useRef(true);
  useEffect(() => () => { mounted.current = false; }, []);
  return {
    ...state,
    async run<T>(action: () => Promise<T>, complete: () => void) {
      setState({ loading: true });
      try { await action(); if (mounted.current) { setState({ loading: false }); complete(); } }
      catch (error) { if (mounted.current) setState({ loading: false, error: asFailure(error) }); }
    },
    markInvalid(invalidMessage?: string) { setState({ loading: false, invalid: true, invalidMessage }); },
    reset() { setState({ loading: false }); },
  };
}

type MutationState = ReturnType<typeof useMutation>;
function MutationError({ mutation, t }: { mutation: MutationState; t: Translator }) {
  if (mutation.invalid) return <p className="pm-form-error" role="alert">{mutation.invalidMessage ?? t.text("invalidForm")}</p>;
  if (!mutation.error) return null;
  return <p className="pm-form-error" role="alert">{failureText(mutation.error, t)}</p>;
}
function FormActions({ mutation, t, onCancel }: { mutation: MutationState; t: Translator; onCancel(): void }) {
  return <div className="pm-form-actions"><Button type="button" onClick={onCancel} disabled={mutation.loading}>{t.text("cancel")}</Button><Button variant="primary" disabled={mutation.loading}>{mutation.loading ? t.text("working") : t.text("confirmPublish")}</Button></div>;
}
function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return <label className="pm-field"><span className={hint ? "praxis-title" : undefined}>{label}{hint ? <praxis-tip label={label} text={hint} /> : null}</span>{children}</label>;
}
function NumberField({ label, value, onChange, min = 0, invalid }: { label: string; value: number; onChange(value: number): void; min?: number; invalid?: boolean }) { return <Field label={label}><Input type="number" inputMode="numeric" min={min} step={1} aria-invalid={invalid || undefined} value={value} onChange={(event) => onChange(Number(event.target.value))} required /></Field>; }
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
  if (item.kind === "pricing") return [[t.text("pricingRevision"), <Code>{item.value.pricingRevision}</Code>], [t.text("currency"), item.value.currency], [t.text("inputProviderRate"), pricePerMillion(item.value.inputProviderMicrosPerMillion,t)], [t.text("outputProviderRate"), pricePerMillion(item.value.outputProviderMicrosPerMillion,t)], [t.text("cacheReadProviderRate"), pricePerMillion(item.value.cacheReadProviderMicrosPerMillion,t)], [t.text("cacheWriteProviderRate"), pricePerMillion(item.value.cacheWriteProviderMicrosPerMillion,t)], [t.text("inputCreditRate"), t.number(item.value.inputCreditUnitsPerMillion)], [t.text("outputCreditRate"), t.number(item.value.outputCreditUnitsPerMillion)], [t.text("cacheReadCreditRate"), t.number(item.value.cacheReadCreditUnitsPerMillion)], [t.text("cacheWriteCreditRate"), t.number(item.value.cacheWriteCreditUnitsPerMillion)]];
  return [[t.text("routeKey"), <Code>{item.value.routeKey}</Code>], [t.text("routeRevision"), <Code>{item.value.routeRevision}</Code>], [t.text("connectionKey"), <Code>{item.value.connectionKey}</Code>], [t.text("connectionRevision"), <Code>{item.value.connectionRevision}</Code>], [t.text("pricingRevision"), <Code>{item.value.pricingRevision}</Code>], [t.text("protocol"), protocolLabel(item.value.protocol)], [t.text("upstreamModel"), <Code>{item.value.upstreamModel}</Code>], [t.text("maxRequestBytes"), t.number(item.value.maxRequestBytes)], [t.text("maxOutputTokens"), t.number(item.value.maxOutputTokens)], [t.text("maxRequestsPerMinute"), t.number(item.value.maxRequestsPerMinute)], [t.text("maxConcurrentInvocations"), t.number(item.value.maxConcurrentInvocations)], [t.text("maxInvocationDuration"), t.number(item.value.maxInvocationDurationMillis)]];
}
function dangerLabel(item: DisplayItem, t: Translator): string { return item.kind === "connections" ? t.text("revoke") : item.kind === "pricing" ? t.text("retire") : t.text("disable"); }
function dangerCopy(item: Exclude<DisplayItem, { kind: "catalog" }>, t: Translator) { if (item.kind === "connections") return { title: t.text("revokeTitle"), description: t.text("revokeDescription"), confirm: t.text("confirmRevoke") }; if (item.kind === "pricing") return { title: t.text("retireTitle"), description: t.text("retireDescription"), confirm: t.text("confirmRetire") }; return { title: t.text("disableTitle"), description: t.text("disableDescription"), confirm: t.text("confirmDisable") }; }
function protocolLabel(value: ModelProtocol): string { if (value === "openai_responses") return "OpenAI Responses"; if (value === "openai_chat") return "OpenAI Chat"; if (value === "google_generate_content") return "Google Generate Content"; return "Anthropic Messages"; }
function authLabel(value: AuthScheme, t: Translator): string { if (value === "bearer") return t.text("bearer"); if (value === "x_api_key") return t.text("xApiKey"); return t.text("customHeader"); }
function safeHost(value: string): string { try { return new URL(value).host; } catch { return value; } }
function nonNegativeInteger(value: number): boolean { return Number.isSafeInteger(value) && value >= 0; }
function asFailure(value: unknown): ApiFailure {
  if (value instanceof ApiFailure) return value;
  const status = value instanceof Error && "status" in value && typeof value.status === "number" ? value.status : 503;
  return new ApiFailure(status, "request_failed");
}
function failureText(error: ApiFailure, t: Translator): string { if (error.status === 403) return t.text("forbidden"); if (error.status === 409 || error.status === 412) return t.text("conflict"); if (error.status === 429) return t.text("rateLimited"); if (error.code === "invalid_response") return t.text("responseInvalid"); return t.text("mutationFailed"); }
