import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const COOKIE = 'rq_staff_session';
const id = /^[A-Za-z0-9_-]{1,64}$/;
const isAllowed = (method: string, p: string[]) => {
  const s = p.join('/');
  if (method === 'GET') return ['auth/me','cases','audit','audit/verify-chain'].includes(s)
    || (p[0] === 'cases' && id.test(p[1] ?? '') && (p.length === 2 || (p.length === 3 && ['story','timeline','irac-history','replay'].includes(p[2]))))
    || (p.length === 3 && p[0] === 'intake' && id.test(p[1]) && p[2] === 'rejections');
  return method === 'POST' && ['auth/login','auth/logout','intake/upload/csv','jobs/day-end/run'].includes(s);
};
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: {'Cache-Control':'no-store'} });
const clear = (response: NextResponse) => { response.cookies.delete(COOKIE); return response; };
async function handle(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const {path} = await ctx.params;
  const method = req.method;
  if (process.env.NEXT_PUBLIC_RECOVERIQ_MODE === 'prototype' || !isAllowed(method,path)) return json({detail:'Not found'},404);
  if (method === 'POST') {
    const origin = req.headers.get('origin');
    // Browser writes are permitted only from the same origin; no cross-origin cookie writes.
    if (!origin || origin !== req.nextUrl.origin) return json({detail:'Invalid request origin'},403);
  }
  const route = path.join('/');
  const token = req.cookies.get(COOKIE)?.value;
  if (route !== 'auth/login' && !token) return json({detail:'Authentication required'},401);
  const headers = new Headers({Accept:'application/json'});
  if (token && route !== 'auth/login') headers.set('Authorization',`Bearer ${token}`);
  let body: ArrayBuffer | undefined;
  if (method === 'POST' && ['auth/login','intake/upload/csv'].includes(route)) {
    const max = route === 'auth/login' ? 4096 : 1024*1024;
    const type = route === 'auth/login' ? 'application/json' : 'text/csv';
    if (req.headers.get('content-type')?.split(';')[0].trim() !== type) return json({detail:'Unsupported content type'},415);
    const reader = req.body?.getReader();
    if (!reader) return json({detail:'Missing request body'},400);
    const chunks: Uint8Array[] = []; let bytes = 0;
    while (true) { const {done,value} = await reader.read(); if(done) break; bytes += value.byteLength; if(bytes>max){await reader.cancel();return json({detail:'Request too large'},413);} chunks.push(value); }
    const buffer = new Uint8Array(bytes); let offset=0; for(const chunk of chunks){buffer.set(chunk,offset);offset+=chunk.byteLength;} body=buffer.buffer;
    headers.set('Content-Type',type);
  }
  try {
    const base = (process.env.RECOVERIQ_API_URL || 'http://127.0.0.1:8000').replace(/\/$/,'');
    const response = await fetch(`${base}/${route}${req.nextUrl.search}`, {method, headers, body, cache:'no-store', redirect:'error',signal:AbortSignal.timeout(20000)});
    if(route==='auth/login' && response.ok){
      const result=await response.json();
      if(typeof result.access_token!=='string'||!['agent','l2','l1','executive'].includes(result.role)||!Number.isFinite(result.expires_in)) return json({detail:'Invalid authentication response'},502);
      const out=json({role:result.role});
      out.cookies.set(COOKIE,result.access_token,{httpOnly:true,sameSite:'lax',secure:req.nextUrl.protocol==='https:',path:'/',maxAge:Math.min(3600,result.expires_in)});
      return out;
    }
    if(route==='auth/logout' && (response.ok||response.status===401)) return clear(json({status:'logged_out'}));
    if(response.status===401) return clear(json({detail:'Invalid or expired session'},401));
    const safeHeaders=new Headers({'Cache-Control':'no-store','Content-Type':response.headers.get('content-type')||'application/json'});
    if(response.headers.has('content-disposition'))safeHeaders.set('Content-Disposition',response.headers.get('content-disposition')!);
    return new NextResponse(await response.arrayBuffer(),{status:response.status,headers:safeHeaders});
  } catch { return json({detail:'Backend unavailable. Check the FastAPI server and database configuration.'},503); }
}
export const GET=handle;
export const POST=handle;
