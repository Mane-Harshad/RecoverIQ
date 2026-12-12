import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const COOKIE = 'rq_staff_session';
const id = /^[A-Za-z0-9_-]{1,64}$/;
const borrowerTokenRe = /^[A-Za-z0-9_-]{16,128}$/;

const isCaseBase = (p: string[]) => p[0] === 'cases' && id.test(p[1] ?? '');

const isBorrowerRoute = (method: string, p: string[]) => {
  if (p[0] !== 'borrower' || p[1] !== 'session' || !borrowerTokenRe.test(p[2] ?? '')) return false;
  if (method === 'GET') return p.length === 3;
  if (method === 'POST') return p.length === 4 && ['request-otp', 'verify-otp', 'action'].includes(p[3]);
  return false;
};

const isAllowed = (method: string, p: string[]) => {
  if (isBorrowerRoute(method, p)) return true;
  const s = p.join('/');
  if (method === 'GET') {
    if (['auth/me', 'cases', 'audit', 'audit/verify-chain', 'staff/agents', 'portfolio/provision-estimate', 'risk/queue', 'allocation/overview', 'communications', 'payments', 'payments/reconciliation', 'promises', 'disputes', 'visits', 'analytics/dashboard', 'analytics/sentiment', 'leaderboard', 'events/latest-sequence', 'events/stream', 'compliance/overview', 'config/rules', 'models/overview'].includes(s)) {
      return true;
    }
    if (isCaseBase(p)) {
      if (p.length === 2) return true;
      if (p.length === 3) {
        return ['story', 'timeline', 'irac-history', 'replay', 'contact', 'preferences', 'consents', 'credit', 'risk', 'allocations', 'communications', 'payments', 'visits', 'legal-pack'].includes(p[2]);
      }
      if (p.length === 4 && p[2] === 'risk') {
        return ['history', 'overrides', 'guidance'].includes(p[3]);
      }
    }
    return p.length === 3 && p[0] === 'intake' && id.test(p[1]) && p[2] === 'rejections';
  }
  if (method === 'POST') {
    if (['auth/login', 'auth/logout', 'intake/upload/csv', 'jobs/day-end/run', 'allocation/run', 'allocation/rebalance', 'payments/sandbox-confirm', 'promises/evaluate-day-end', 'visits/check-in', 'visits/sync', 'compliance/bureau-queue/generate', 'compliance/retention', 'compliance/retention/run', 'config/rules/propose', 'models/challenger', 'simulation/time-machine', 'simulation/break-it', 'simulation/scale-test'].includes(s)) {
      return true;
    }
    if (p.length === 4 && p[0] === 'config' && p[1] === 'rules' && id.test(p[2] ?? '') && ['approve', 'rollback'].includes(p[3])) return true;
    if (p.length === 3 && p[0] === 'models' && id.test(p[1] ?? '') && p[2] === 'promote') return true;
    if (p.length === 3 && p[0] === 'communications' && id.test(p[1] ?? '') && p[2] === 'track') return true;
    if (p.length === 3 && p[0] === 'payments' && id.test(p[1] ?? '') && p[2] === 'cash-reconcile') return true;
    if (p.length === 3 && p[0] === 'disputes' && id.test(p[1] ?? '') && p[2] === 'resolve') return true;
    if (p.length === 3 && p[0] === 'visits' && id.test(p[1] ?? '') && p[2] === 'review') return true;
    if (p.length === 3 && p[0] === 'notes' && id.test(p[1] ?? '') && p[2] === 'edit') return true;
    if (isCaseBase(p)) {
      if (p.length === 3) return ['assign', 'reassign', 'consents', 'promises', 'disputes', 'hardship', 'notes'].includes(p[2]);
      if (p.length === 4 && p[2] === 'risk') return ['assess', 'what-if', 'override'].includes(p[3]);
      if (p.length === 4 && p[2] === 'nudges' && p[3] === 'send') return true;
      if (p.length === 4 && p[2] === 'payments' && ['initiate', 'mark-paid-direct'].includes(p[3])) return true;
    }
    return false;
  }
  if (method === 'PUT') {
    if (p.length === 3 && p[0] === 'allocation' && p[1] === 'agents' && id.test(p[2] ?? '')) return true;
    if (!isCaseBase(p)) return false;
    if (p.length === 3) return ['contact', 'preferences', 'irac-financial-input'].includes(p[2]);
    if (p.length === 4 && p[2] === 'risk' && p[3] === 'signals') return true;
    if (p.length === 4 && p[2] === 'credit' && p[3] === 'import') return true;
    return false;
  }
  return false;
};

const bodyPolicy = (method: string, p: string[]): { type: string; max: number } | null => {
  const s = p.join('/');
  if (method === 'GET') return null;
  if (method === 'POST') {
    if (
      ['auth/logout', 'jobs/day-end/run', 'allocation/rebalance', 'promises/evaluate-day-end', 'compliance/bureau-queue/generate', 'compliance/retention/run', 'simulation/break-it'].includes(s) ||
      (p.length === 4 && p[2] === 'risk' && p[3] === 'assess') ||
      (p.length === 4 && p[0] === 'borrower' && p[1] === 'session' && p[3] === 'request-otp') ||
      (p.length === 4 && p[2] === 'payments' && p[3] === 'mark-paid-direct') ||
      (p.length === 4 && p[0] === 'config' && p[1] === 'rules' && ['approve', 'rollback'].includes(p[3])) ||
      (p.length === 3 && p[0] === 'models' && p[2] === 'promote')
    ) {
      return null;
    }
    if (s === 'intake/upload/csv') return { type: 'text/csv', max: 1024 * 1024 };
    if (s === 'visits/sync') return { type: 'application/json', max: 131072 };
    if (s === 'auth/login') return { type: 'application/json', max: 4096 };
    return { type: 'application/json', max: 16384 };
  }
  if (method === 'PUT') {
    if (p.length === 4 && p[2] === 'credit' && p[3] === 'import') {
      return { type: 'application/json', max: 131072 };
    }
    return { type: 'application/json', max: 8192 };
  }
  return null;
};

const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const clear = (response: NextResponse) => { response.cookies.delete(COOKIE); return response; };

async function handle(req: NextRequest, ctx: { params: Promise<{ path: string[] }> }) {
  const { path } = await ctx.params;
  const method = req.method;
  if (process.env.NEXT_PUBLIC_RECOVERIQ_MODE === 'prototype' || !isAllowed(method, path)) {
    return json({ detail: 'Not found' }, 404);
  }
  if (method === 'POST' || method === 'PUT') {
    const origin = req.headers.get('origin');
    if (!origin || origin !== req.nextUrl.origin) return json({ detail: 'Invalid request origin' }, 403);
  }
  const route = path.join('/');
  const publicBorrower = isBorrowerRoute(method, path);
  const token = req.cookies.get(COOKIE)?.value;
  if (!publicBorrower && route !== 'auth/login' && !token) return json({ detail: 'Authentication required' }, 401);
  const headers = new Headers({ Accept: 'application/json' });
  if (!publicBorrower && token && route !== 'auth/login') headers.set('Authorization', `Bearer ${token}`);
  if (publicBorrower) {
    const bsess = req.headers.get('x-borrower-session');
    if (bsess) headers.set('X-Borrower-Session', bsess);
  }

  let body: ArrayBuffer | undefined;
  const policy = bodyPolicy(method, path);
  if (policy) {
    if (req.headers.get('content-type')?.split(';')[0].trim() !== policy.type) {
      return json({ detail: 'Unsupported content type' }, 415);
    }
    const reader = req.body?.getReader();
    if (!reader) return json({ detail: 'Missing request body' }, 400);
    const chunks: Uint8Array[] = [];
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > policy.max) {
        await reader.cancel();
        return json({ detail: 'Request too large' }, 413);
      }
      chunks.push(value);
    }
    const buffer = new Uint8Array(bytes);
    let offset = 0;
    for (const chunk of chunks) {
      buffer.set(chunk, offset);
      offset += chunk.byteLength;
    }
    body = buffer.buffer;
    headers.set('Content-Type', policy.type);
  }

  try {
    const base = (process.env.RECOVERIQ_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
    const response = await fetch(`${base}/${route}${req.nextUrl.search}`, {
      method,
      headers,
      body,
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(25000),
    });
    if (route === 'auth/login' && response.ok) {
      const result = await response.json();
      if (typeof result.access_token !== 'string' || !['agent', 'l2', 'l1', 'executive'].includes(result.role) || !Number.isFinite(result.expires_in)) {
        return json({ detail: 'Invalid authentication response' }, 502);
      }
      const out = json({ role: result.role });
      out.cookies.set(COOKIE, result.access_token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: req.nextUrl.protocol === 'https:',
        path: '/',
        maxAge: Math.min(3600, result.expires_in),
      });
      return out;
    }
    if (route === 'auth/logout' && (response.ok || response.status === 401)) return clear(json({ status: 'logged_out' }));
    if (!publicBorrower && response.status === 401) return clear(json({ detail: 'Invalid or expired session' }, 401));
    const safeHeaders = new Headers({
      'Cache-Control': 'no-store',
      'Content-Type': response.headers.get('content-type') || 'application/json',
    });
    if (response.headers.has('content-disposition')) {
      safeHeaders.set('Content-Disposition', response.headers.get('content-disposition')!);
    }
    return new NextResponse(await response.arrayBuffer(), { status: response.status, headers: safeHeaders });
  } catch {
    return json({ detail: 'Backend unavailable. Check the FastAPI server and database configuration.' }, 503);
  }
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
