export const LIVE_MODE = process.env.NEXT_PUBLIC_RECOVERIQ_MODE !== 'prototype';
export type LiveStaff = {id:string;username:string;role:'agent'|'l2'|'l1'|'executive';portfolio_id:string;region:string|null;branch:string|null};
export type Snapshot={as_of_date:string;overdue_days:number;current_class:string;arrears_paise:number;default_flag:boolean;rule_version:string};
export type LiveCase={id:string;account_no:string;product_type:string;is_secured:boolean;guarantee_flag:boolean;status:string;region:string;branch:string;assigned_agent_id:string|null;irac:Snapshot|null;profile:{city:string;pin_code?:string;state?:string;language?:string}|null};
export type AuditEvent={id:string;sequence:number;case_id:string|null;actor_id:string;type:string;timestamp:string;rule_version:string;hash:string};
export class ApiError extends Error {constructor(public status:number,message:string){super(message);}}
export async function liveRequest<T>(path:string, options:RequestInit={}):Promise<T>{
  const response=await fetch('/api/recoveriq'+path,{...options,cache:'no-store',credentials:'same-origin'});
  if(!response.ok){let message=`Request failed (${response.status})`;try{const j=await response.json();if(typeof j.detail==='string')message=j.detail;}catch{} throw new ApiError(response.status,message);}
  return response.json() as Promise<T>;
}
export const liveLogin=(username:string,password:string)=>liveRequest<{role:LiveStaff['role']}>('/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username,password})});
export const liveMe=()=>liveRequest<LiveStaff>('/auth/me');
export const liveLogout=()=>liveRequest('/auth/logout',{method:'POST'});
export async function fetchAllCases(signal:AbortSignal){const all:LiveCase[]=[];const limit=200;for(let offset=0;;offset+=limit){const page=await liveRequest<{items:LiveCase[]}>(`/cases?limit=${limit}&offset=${offset}`,{signal});all.push(...page.items);if(page.items.length<limit)return all;}}
