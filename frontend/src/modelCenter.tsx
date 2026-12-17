import {useEffect,useState} from "react";
import {ApiFailure,listRoutes,listPricing,type CursorPage,type ModelRoute,type PricingRevision,type ProviderConnection} from "./project-client";
import {modelCapabilities,type PraxisModelHost,type ModelWorkArea} from "./contracts";

export async function collect<T>(load:(cursor?:string)=>Promise<CursorPage<T>>, signal:AbortSignal) {
  const items:T[]=[];
  const seen=new Set<string>();
  let cursor:string|undefined;
  do {
    signal.throwIfAborted();
    const page=await load(cursor);
    items.push(...page.items);
    cursor=page.nextCursor;
    if(cursor && seen.has(cursor))throw new Error("repeated_cursor");
    if(cursor)seen.add(cursor);
  }while(cursor);
  return items;
}

export function discoveryError(err:unknown,zh:boolean) {
  const status=err instanceof ApiFailure?err.status:0;
  const messages:Record<number,[string,string]>={
    400:["请检查上游地址、供应商和认证方式。","Check the endpoint and authentication settings."],
    401:["登录已失效，请重新登录。","Sign in again."],
    403:["无权读取供应商模型，请联系管理员。","Provider permission required."],
    422:["无法读取模型列表。请检查 API Key 和模型发现授权是否有效，必要时重新接入供应商。","Check the API key and discovery grant."],
    429:["请求过于频繁，请稍后重试。","Rate limited. Try again later."],
    502:["未能从上游获取模型。请确认地址可达且支持列出模型。","Upstream discovery failed. Check the endpoint."],
    503:["模型发现服务暂不可用，请稍后重试。","Discovery service unavailable."],
  };
  return (messages[status]??["请求失败，请检查网络并重试。","Request failed. Check the network."])[zh?0:1]+(status?" (HTTP "+status+")":"");
}
export function connectionId(c:Pick<ProviderConnection,"connectionKey"|"connectionRevision">){
  return JSON.stringify([c.connectionKey,c.connectionRevision]);
}
type Relations={routes?:ModelRoute[];prices?:PricingRevision[];failed?:boolean};
export function useRelations(host:PraxisModelHost,area:ModelWorkArea,reload:number){
  const [data,setData]=useState<Relations>({});
  useEffect(()=>{
    const ctrl=new AbortController(), signal=ctrl.signal;
    setData({});
    if((area==="connections"||area==="pricing") && host.hasCapability(modelCapabilities.routes)){
      void collect(cursor=>listRoutes(host,cursor,signal,100),signal).then(routes=>{
        if(!signal.aborted)setData({routes:routes.filter(r=>r.status==="published")});
      }).catch(()=>{if(!signal.aborted)setData({failed:true})});
    }else if(area==="routes" && host.hasCapability(modelCapabilities.pricing)){
      void collect(cursor=>listPricing(host,cursor,signal,100),signal).then(prices=>{
        if(!signal.aborted)setData({prices});
      }).catch(()=>{if(!signal.aborted)setData({failed:true})});
    }
    return ()=>ctrl.abort();
  },[area,reload,host]);
  return data;
}

export function linkedModels(routes:ModelRoute[],item:ProviderConnection|PricingRevision){
  const models=new Set<string>();
  for(const r of routes){
    const p=r.routingPolicy;
    for(const target of [r,...p?.targets??[],...p?.fallbacks??[],...p?.overrides??[]]){
      if("pricingRevision" in item ? item.pricingRevision===target.pricingRevision : connectionId(item)===connectionId(target))
        models.add(target.upstreamModel);
    }
  }
  return [...models];
}
