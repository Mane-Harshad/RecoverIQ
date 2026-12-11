module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/app/api/recoveriq/[...path]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
const runtime = 'nodejs';
const COOKIE = 'rq_staff_session';
const id = /^[A-Za-z0-9_-]{1,64}$/;
const isAllowed = (method, p)=>{
    const s = p.join('/');
    if (method === 'GET') return [
        'auth/me',
        'cases',
        'audit',
        'audit/verify-chain'
    ].includes(s) || p[0] === 'cases' && id.test(p[1] ?? '') && (p.length === 2 || p.length === 3 && [
        'story',
        'timeline',
        'irac-history',
        'replay'
    ].includes(p[2])) || p.length === 3 && p[0] === 'intake' && id.test(p[1]) && p[2] === 'rejections';
    return method === 'POST' && [
        'auth/login',
        'auth/logout',
        'intake/upload/csv',
        'jobs/day-end/run'
    ].includes(s);
};
const json = (body, status = 200)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(body, {
        status,
        headers: {
            'Cache-Control': 'no-store'
        }
    });
const clear = (response)=>{
    response.cookies.delete(COOKIE);
    return response;
};
async function handle(req, ctx) {
    const { path } = await ctx.params;
    const method = req.method;
    if (("TURBOPACK compile-time value", "live") === 'prototype' || !isAllowed(method, path)) return json({
        detail: 'Not found'
    }, 404);
    if (method === 'POST') {
        const origin = req.headers.get('origin');
        // Browser writes are permitted only from the same origin; no cross-origin cookie writes.
        if (!origin || origin !== req.nextUrl.origin) return json({
            detail: 'Invalid request origin'
        }, 403);
    }
    const route = path.join('/');
    const token = req.cookies.get(COOKIE)?.value;
    if (route !== 'auth/login' && !token) return json({
        detail: 'Authentication required'
    }, 401);
    const headers = new Headers({
        Accept: 'application/json'
    });
    if (token && route !== 'auth/login') headers.set('Authorization', `Bearer ${token}`);
    let body;
    if (method === 'POST' && [
        'auth/login',
        'intake/upload/csv'
    ].includes(route)) {
        const max = route === 'auth/login' ? 4096 : 1024 * 1024;
        const type = route === 'auth/login' ? 'application/json' : 'text/csv';
        if (req.headers.get('content-type')?.split(';')[0].trim() !== type) return json({
            detail: 'Unsupported content type'
        }, 415);
        const reader = req.body?.getReader();
        if (!reader) return json({
            detail: 'Missing request body'
        }, 400);
        const chunks = [];
        let bytes = 0;
        while(true){
            const { done, value } = await reader.read();
            if (done) break;
            bytes += value.byteLength;
            if (bytes > max) {
                await reader.cancel();
                return json({
                    detail: 'Request too large'
                }, 413);
            }
            chunks.push(value);
        }
        const buffer = new Uint8Array(bytes);
        let offset = 0;
        for (const chunk of chunks){
            buffer.set(chunk, offset);
            offset += chunk.byteLength;
        }
        body = buffer.buffer;
        headers.set('Content-Type', type);
    }
    try {
        const base = (process.env.RECOVERIQ_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
        const response = await fetch(`${base}/${route}${req.nextUrl.search}`, {
            method,
            headers,
            body,
            cache: 'no-store',
            redirect: 'error',
            signal: AbortSignal.timeout(20000)
        });
        if (route === 'auth/login' && response.ok) {
            const result = await response.json();
            if (typeof result.access_token !== 'string' || ![
                'agent',
                'l2',
                'l1',
                'executive'
            ].includes(result.role) || !Number.isFinite(result.expires_in)) return json({
                detail: 'Invalid authentication response'
            }, 502);
            const out = json({
                role: result.role
            });
            out.cookies.set(COOKIE, result.access_token, {
                httpOnly: true,
                sameSite: 'lax',
                secure: req.nextUrl.protocol === 'https:',
                path: '/',
                maxAge: Math.min(3600, result.expires_in)
            });
            return out;
        }
        if (route === 'auth/logout' && (response.ok || response.status === 401)) return clear(json({
            status: 'logged_out'
        }));
        if (response.status === 401) return clear(json({
            detail: 'Invalid or expired session'
        }, 401));
        const safeHeaders = new Headers({
            'Cache-Control': 'no-store',
            'Content-Type': response.headers.get('content-type') || 'application/json'
        });
        if (response.headers.has('content-disposition')) safeHeaders.set('Content-Disposition', response.headers.get('content-disposition'));
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](await response.arrayBuffer(), {
            status: response.status,
            headers: safeHeaders
        });
    } catch  {
        return json({
            detail: 'Backend unavailable. Check the FastAPI server and database configuration.'
        }, 503);
    }
}
const GET = handle;
const POST = handle;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__15u0k2sh8r7_-._.js.map