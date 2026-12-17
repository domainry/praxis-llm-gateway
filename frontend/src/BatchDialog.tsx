import {useEffect,useState} from "react";
import {Button,Dialog,DialogContent,Input} from "./components/ui";
import {collect,connectionId,discoveryError,useRelations} from "./modelCenter";
import {modelCapabilities,type PraxisModelHost} from "./contracts";
import {discoverModels,listConnections,validModel,type ProviderConnection,type ModelRoute} from "./project-client";
import type {Translator} from "./i18n";

export type BatchSource={connection:ProviderConnection};
export const canBatch=(host:PraxisModelHost)=>host.hasCapability(modelCapabilities.connections);

export async function providerModels(host:PraxisModelHost,connection:ProviderConnection,signal:AbortSignal){
  const models=new Set<string>(), seen=new Set<string>();
  let cursor:string|undefined;
  do {
    signal.throwIfAborted();
    const page=await discoverModels(host,connection,undefined,signal,cursor);
    for(const model of page.models)models.add(model);
    cursor=page.next;
    if(cursor && (seen.has(cursor)||seen.size>=50))throw new Error("invalid_cursor");
    if(cursor)seen.add(cursor);
  }while(cursor);
  return [...models].sort();
}

export function useConnections(host:PraxisModelHost,enabled:boolean){
  const [items,setItems]=useState<ProviderConnection[]>(),[failed,setFailed]=useState(false);
  useEffect(()=>{
    if(!enabled)return;
    const ctrl=new AbortController();
    void collect(cursor=>listConnections(host,cursor,ctrl.signal,100),ctrl.signal).then(list=>{
      if(!ctrl.signal.aborted)setItems(list.filter(item=>item.status==="active"));
    }).catch(()=>{if(!ctrl.signal.aborted)setFailed(true)});
    return ()=>ctrl.abort();
  },[host,enabled]);
  return {items,failed};
}

function bindings(routes:ModelRoute[],connection:ProviderConnection){
  const links=new Map<string,Set<string>>();
  for(const route of routes){
    const policy=route.routingPolicy;
    const primary=policy?.strategy==="weighted"?policy.targets??[]:[route];
    for(const item of [...primary,...policy?.fallbacks??[],...policy?.overrides??[]]){
      if(connectionId(item)!==connectionId(connection))continue;
      const names=links.get(item.upstreamModel)??new Set<string>();
      names.add(item.pricingRevision);
      links.set(item.upstreamModel,names);
    }
  }
  return links;
}

function ModelInventory({host,connection}:{host:PraxisModelHost;connection:ProviderConnection}){
  const zh=host.locale==="zh-CN";
  const [query,setQuery]=useState(""),[reload,setReload]=useState(0);
  const [pricing,setPricing]=useState(false);
  const rates=useRelations(host,pricing?"routes":"catalog",0);
  const [result,setResult]=useState<{connection:ProviderConnection;models:string[];error?:string}>();
  const relations=useRelations(host,"connections",0);
  useEffect(()=>{
    if(!connection)return;
    const ctrl=new AbortController();
    setResult(undefined);
    void providerModels(host,connection,ctrl.signal).then(models=>{
      if(!ctrl.signal.aborted)setResult({connection,models});
    }).catch(err=>{if(!ctrl.signal.aborted)setResult({connection,models:[],error:discoveryError(err,zh)})});
    return ()=>ctrl.abort();
  },[host,connection,reload,zh]);
  const data=result?.connection===connection?result:undefined;
  const links=bindings(relations.routes??[],connection);
  const rows=(data?.error?[...links.keys()]:data?.models??[]).filter(model=>model.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="pm-form">
    <div data-praxis-tabs role="tablist" aria-label={connection.connectionKey}>
      <Button role="tab" variant="ghost" aria-selected={!pricing} onClick={()=>setPricing(false)}>{zh?"模型基础配置":"Models"}</Button>
      {host.hasCapability(modelCapabilities.pricing)&&<Button role="tab" variant="ghost" aria-selected={pricing} onClick={()=>setPricing(true)}>{zh?"计价方案":"Pricing"}</Button>}
    </div>
    <section className="pm-workspace" aria-busy={!data}>
    <div className="pm-toolbar">
      <Input type="search" style={{maxWidth:320}} placeholder={zh?"搜索供应商模型":"Search provider models"} value={query} onChange={e=>setQuery(e.target.value)}/>
      {pricing&&host.availablePages?.includes("/models/pricing")&&<Button onClick={()=>host.openModelPage?.("/models/pricing")}>{zh?"管理计价方案":"Manage pricing"}</Button>}
      <Button disabled={!data} onClick={()=>setReload(n=>n+1)}>{zh?"刷新模型":"Refresh models"}</Button>
    </div>
    {data?.error&&<p role="alert">{data.error} {zh?"仅显示已被路由引用的模型，当前可用性未知。":"Showing route references only. Availability unknown."}</p>}
    {relations.failed&&<p role="alert">{zh?"无法加载路由引用。":"Route references unavailable."}</p>}
    {pricing&&rates.failed&&<p role="alert">{zh?"无法读取计价方案。":"Pricing unavailable."}</p>}
    <div className="pm-table-shell" data-praxis-records><table>
      <thead><tr><th>{zh?"供应商模型":"Provider model"}</th><th>{pricing?(zh?"已用计价方案":"Applied prices"):(zh?"供应商连接":"Connection")}</th></tr></thead>
      <tbody>{rows.map(model=><tr key={model}>
        <td>{model}{!validModel(model)&& (zh?"（标识不支持）":" (unsupported ID)")}</td>
        <td>{!pricing?connection.provider+" · "+connection.connectionKey:!relations.routes?"—":!links.has(model)?(zh?"未关联":"Unassigned"):
          [...links.get(model)??[]].map(id=>{
            const rate=rates.prices?.find(p=>p.pricingRevision===id);
            return <div key={id} className="pm-versioned">{id}{rate&&<small>{rate.currency} {rate.inputProviderMicrosPerMillion/1e6} / {rate.outputProviderMicrosPerMillion/1e6} {zh?"（输入 / 输出，每百万 Token）":"per 1M input / output"}</small>}</div>
          })}</td></tr>)}
      {!rows.length&&<tr><td colSpan={2}>{!data?(zh?"正在获取供应商模型…":"Loading models…"):(zh?"没有匹配的模型":"No matching models")}</td></tr>}</tbody>
    </table></div>
    </section>
  </div>
}
export function BatchDialog({host,source,t,close}:{host:PraxisModelHost;source:BatchSource;t:Translator;close():void}){
  return <Dialog open onOpenChange={v=>{if(!v)close()}}><DialogContent title={source.connection.connectionKey} description={host.locale==="zh-CN"?"模型列表由供应商接口提供。请在模型列表中配置调用规则和使用权限。":"Configure access in Models."} closeLabel={t.text("close")}>
    <ModelInventory host={host} connection={source.connection}/>
  </DialogContent></Dialog>
}
