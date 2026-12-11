module.exports = [
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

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
"[project]/components/landing/controls.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageSwitch",
    ()=>LanguageSwitch,
    "ThemeToggle",
    ()=>ThemeToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/monitor.js [app-ssr] (ecmascript) <export default as Monitor>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/moon.js [app-ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sun.js [app-ssr] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/providers.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
const THEMES = [
    {
        id: "light",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"],
        key: "landing.theme.light"
    },
    {
        id: "dark",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"],
        key: "landing.theme.dark"
    },
    {
        id: "system",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__["Monitor"],
        key: "landing.theme.system"
    }
];
function ThemeToggle() {
    const { theme, setTheme, t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useApp"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "lp-theme",
        role: "group",
        "aria-label": t("landing.theme.label"),
        children: THEMES.map(({ id, Icon, key })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "data-on": theme === id,
                "aria-pressed": theme === id,
                "aria-label": t(key),
                title: t(key),
                onClick: ()=>setTheme(id),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                    size: 15,
                    strokeWidth: 1.9,
                    "aria-hidden": true
                }, void 0, false, {
                    fileName: "[project]/components/landing/controls.tsx",
                    lineNumber: 27,
                    columnNumber: 11
                }, this)
            }, id, false, {
                fileName: "[project]/components/landing/controls.tsx",
                lineNumber: 18,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/landing/controls.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
function LanguageSwitch() {
    const { lang, setLang, t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useApp"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "lp-lang",
        role: "group",
        "aria-label": t("landing.lang.label"),
        children: [
            "en",
            "hi"
        ].map((code)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "data-on": lang === code,
                "aria-pressed": lang === code,
                onClick: ()=>setLang(code),
                children: code === "en" ? "EN" : "हिं"
            }, code, false, {
                fileName: "[project]/components/landing/controls.tsx",
                lineNumber: 39,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/landing/controls.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/landing/logo.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LogoMark",
    ()=>LogoMark,
    "Wordmark",
    ()=>Wordmark
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/providers.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
function LogoMark({ size = 34, plate = false }) {
    return(// eslint-disable-next-line @next/next/no-img-element
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: "/logo.png",
        alt: "",
        width: size,
        height: size,
        style: {
            width: size,
            height: size,
            objectFit: "contain",
            display: "block",
            ...plate ? {
                background: "#fff",
                borderRadius: "50%",
                padding: 2
            } : {}
        }
    }, void 0, false, {
        fileName: "[project]/components/landing/logo.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this));
}
function Wordmark({ linked = true, size = 22, plate = false }) {
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useApp"])();
    const mark = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "lp-logo",
        style: {
            fontSize: size,
            display: "inline-flex",
            alignItems: "center",
            gap: 10
        },
        "aria-label": t("landing.brand.aria"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LogoMark, {
                size: Math.round(size * 1.6),
                plate: plate
            }, void 0, false, {
                fileName: "[project]/components/landing/logo.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    "Recover",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "lp-logo-iq",
                        children: "IQ"
                    }, void 0, false, {
                        fileName: "[project]/components/landing/logo.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/landing/logo.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/landing/logo.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
    if (!linked) return mark;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        href: "/",
        "aria-label": t("landing.brand.aria"),
        children: mark
    }, void 0, false, {
        fileName: "[project]/components/landing/logo.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/live-workspace.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LIVE_ROUTES",
    ()=>LIVE_ROUTES,
    "LiveWorkspace",
    ()=>LiveWorkspace
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [app-ssr] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/download.js [app-ssr] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/upload.js [app-ssr] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/briefcase.js [app-ssr] (ecmascript) <export default as Briefcase>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wallet$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wallet$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wallet.js [app-ssr] (ecmascript) <export default as Wallet>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-alert.js [app-ssr] (ecmascript) <export default as ShieldAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/live-api.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
const currency = (paise)=>new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(paise / 100);
const err = (e)=>e instanceof Error ? e.message : 'Request failed';
function useLoad(loader) {
    const [data, setData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [revision, setRevision] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const c = new AbortController();
        setLoading(true);
        setError('');
        setData(null);
        loader(c.signal).then((v)=>{
            if (!c.signal.aborted) setData(v);
        }).catch((e)=>{
            if (c.signal.aborted) return;
            if (e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ApiError"] && e.status === 401) router.replace('/login');
            else setError(err(e));
        }).finally(()=>{
            if (!c.signal.aborted) setLoading(false);
        });
        return ()=>c.abort();
    }, [
        loader,
        revision,
        router
    ]);
    return {
        data,
        error,
        loading,
        reload: ()=>setRevision((v)=>v + 1)
    };
}
function RequestState({ loading, error, reload }) {
    return loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card p-5",
        role: "status",
        children: "Loading server data…"
    }, void 0, false, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 11,
        columnNumber: 109
    }, this) : error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card p-5",
        role: "alert",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: error
            }, void 0, false, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 11,
                columnNumber: 221
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "btn btn-secondary mt-3",
                onClick: reload,
                children: "Retry"
            }, void 0, false, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 11,
                columnNumber: 235
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 11,
        columnNumber: 182
    }, this) : null;
}
function Refresh({ onClick }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: "btn btn-secondary",
        onClick: onClick,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                size: 14
            }, void 0, false, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 12,
                columnNumber: 111
            }, this),
            " Refresh"
        ]
    }, void 0, true, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 12,
        columnNumber: 55
    }, this);
}
function saveCsv(name, text) {
    const url = URL.createObjectURL(new Blob([
        text
    ], {
        type: 'text/csv;charset=utf-8'
    }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
}
const csvCell = (v)=>{
    let s = String(v ?? '');
    if (/^[\s]*[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
};
function LiveCases({ title, subtitle, classificationOnly = false }) {
    const { data, error, loading, reload } = useLoad(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["fetchAllCases"]);
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [cls, setCls] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const all = data ?? [];
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>all.filter((c)=>(!cls || c.irac?.current_class === cls) && [
                c.id,
                c.account_no,
                c.product_type,
                c.profile?.city,
                c.branch,
                c.assigned_agent_id
            ].some((v)=>v?.toLowerCase().includes(q.toLowerCase().trim()))), [
        all,
        q,
        cls
    ]);
    const pageCount = Math.max(1, Math.ceil(rows.length / 18));
    const safePage = Math.min(page, pageCount - 1);
    const classes = [
        ...new Set(all.map((c)=>c.irac?.current_class).filter((v)=>!!v))
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fade-up",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PageHeader"], {
                eyebrow: "Workspace · Server records",
                title: title,
                subtitle: subtitle,
                actions: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Refresh, {
                            onClick: reload
                        }, void 0, false, {
                            fileName: "[project]/components/live-workspace.tsx",
                            lineNumber: 16,
                            columnNumber: 128
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "btn btn-secondary",
                            disabled: !data,
                            onClick: ()=>saveCsv('recoveriq-cases.csv', [
                                    [
                                        'Case',
                                        'Account',
                                        'Product',
                                        'Class',
                                        'DPD',
                                        'Arrears (INR)',
                                        'Status',
                                        'Branch',
                                        'Assigned agent'
                                    ],
                                    ...rows.map((c)=>[
                                            c.id,
                                            c.account_no,
                                            c.product_type,
                                            c.irac?.current_class,
                                            c.irac?.overdue_days,
                                            c.irac ? c.irac.arrears_paise / 100 : '',
                                            c.status,
                                            c.branch,
                                            c.assigned_agent_id
                                        ])
                                ].map((r)=>r.map(csvCell).join(',')).join('\n')),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                    size: 14
                                }, void 0, false, {
                                    fileName: "[project]/components/live-workspace.tsx",
                                    lineNumber: 16,
                                    columnNumber: 562
                                }, this),
                                " Export"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/live-workspace.tsx",
                            lineNumber: 16,
                            columnNumber: 155
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/live-workspace.tsx",
                    lineNumber: 16,
                    columnNumber: 126
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 16,
                columnNumber: 34
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RequestState, {
                loading: loading,
                error: error,
                reload: reload
            }, void 0, false, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 16,
                columnNumber: 605
            }, this),
            data && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-4 grid grid-cols-2 gap-3 md:grid-cols-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KpiCard"], {
                                label: "Cases in scope",
                                value: String(all.length),
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__["Briefcase"], {
                                    size: 14
                                }, void 0, false, {
                                    fileName: "[project]/components/live-workspace.tsx",
                                    lineNumber: 16,
                                    columnNumber: 802
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 16,
                                columnNumber: 737
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KpiCard"], {
                                label: "Scheduled arrears",
                                value: currency(all.reduce((s, c)=>s + (c.irac?.arrears_paise ?? 0), 0)),
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wallet$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wallet$3e$__["Wallet"], {
                                    size: 14
                                }, void 0, false, {
                                    fileName: "[project]/components/live-workspace.tsx",
                                    lineNumber: 16,
                                    columnNumber: 936
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 16,
                                columnNumber: 827
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KpiCard"], {
                                label: "SMA-2",
                                value: String(all.filter((c)=>c.irac?.current_class === 'SMA-2').length),
                                tone: "gold",
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldAlert$3e$__["ShieldAlert"], {
                                    size: 14
                                }, void 0, false, {
                                    fileName: "[project]/components/live-workspace.tsx",
                                    lineNumber: 16,
                                    columnNumber: 1069
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 16,
                                columnNumber: 958
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KpiCard"], {
                                label: "NPA",
                                value: String(all.filter((c)=>/^(Sub-standard|Doubtful|Loss)/i.test(c.irac?.current_class ?? '')).length),
                                tone: "plum"
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 16,
                                columnNumber: 1096
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 16,
                        columnNumber: 677
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-2 border-b border-line p-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        "aria-label": "Search cases",
                                        className: "input min-w-[180px] flex-1",
                                        value: q,
                                        onChange: (e)=>{
                                            setQ(e.target.value);
                                            setPage(0);
                                        },
                                        placeholder: "Search account, case, product, branch"
                                    }, void 0, false, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 16,
                                        columnNumber: 1340
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        "aria-label": "Classification",
                                        className: "select w-auto",
                                        value: cls,
                                        onChange: (e)=>{
                                            setCls(e.target.value);
                                            setPage(0);
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "All classifications"
                                            }, void 0, false, {
                                                fileName: "[project]/components/live-workspace.tsx",
                                                lineNumber: 16,
                                                columnNumber: 1649
                                            }, this),
                                            classes.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    children: c
                                                }, c, false, {
                                                    fileName: "[project]/components/live-workspace.tsx",
                                                    lineNumber: 16,
                                                    columnNumber: 1710
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 16,
                                        columnNumber: 1524
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 16,
                                columnNumber: 1277
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "overflow-x-auto",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                        className: "w-full text-left text-[12px]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                                className: "bg-surface2 text-text3",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    children: [
                                                        'Account / case',
                                                        'Product',
                                                        'Class',
                                                        'DPD',
                                                        'Scheduled arrears',
                                                        'Status',
                                                        'Branch',
                                                        'Agent',
                                                        ...classificationOnly ? [
                                                            'As of'
                                                        ] : []
                                                    ].map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            className: "whitespace-nowrap p-3",
                                                            children: h
                                                        }, h, false, {
                                                            fileName: "[project]/components/live-workspace.tsx",
                                                            lineNumber: 16,
                                                            columnNumber: 2016
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/components/live-workspace.tsx",
                                                    lineNumber: 16,
                                                    columnNumber: 1878
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/live-workspace.tsx",
                                                lineNumber: 16,
                                                columnNumber: 1836
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                                children: rows.slice(safePage * 18, safePage * 18 + 18).map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                        className: "border-t border-line",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                className: "p-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                        className: "font-semibold text-royal",
                                                                        href: '/cases/' + encodeURIComponent(c.id),
                                                                        children: c.account_no
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/live-workspace.tsx",
                                                                        lineNumber: 16,
                                                                        columnNumber: 2207
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-text3 text-[10px] break-all",
                                                                        children: c.id
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/live-workspace.tsx",
                                                                        lineNumber: 16,
                                                                        columnNumber: 2313
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/live-workspace.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2187
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                className: "p-3",
                                                                children: c.product_type
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/live-workspace.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2380
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                className: "p-3 font-semibold",
                                                                children: [
                                                                    c.irac?.current_class ?? 'Not classified',
                                                                    c.irac?.default_flag && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-[10px] text-text3",
                                                                        children: "Default flag"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/components/live-workspace.tsx",
                                                                        lineNumber: 16,
                                                                        columnNumber: 2519
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/components/live-workspace.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2421
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                className: "p-3 num",
                                                                children: c.irac?.overdue_days ?? '—'
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/live-workspace.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2583
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                className: "p-3 num whitespace-nowrap",
                                                                children: c.irac ? currency(c.irac.arrears_paise) : '—'
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/live-workspace.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2639
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                className: "p-3",
                                                                children: c.status
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/live-workspace.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2729
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                className: "p-3",
                                                                children: c.branch
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/live-workspace.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2764
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                className: "p-3",
                                                                children: c.assigned_agent_id ?? 'Unassigned'
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/live-workspace.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2799
                                                            }, this),
                                                            classificationOnly && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                className: "p-3",
                                                                children: c.irac?.as_of_date ?? '—'
                                                            }, void 0, false, {
                                                                fileName: "[project]/components/live-workspace.tsx",
                                                                lineNumber: 16,
                                                                columnNumber: 2880
                                                            }, this)
                                                        ]
                                                    }, c.id, true, {
                                                        fileName: "[project]/components/live-workspace.tsx",
                                                        lineNumber: 16,
                                                        columnNumber: 2139
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/components/live-workspace.tsx",
                                                lineNumber: 16,
                                                columnNumber: 2085
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 16,
                                        columnNumber: 1788
                                    }, this),
                                    !rows.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "p-6 text-center text-text3",
                                        children: "No cases match your current scope and filters."
                                    }, void 0, false, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 16,
                                        columnNumber: 2969
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 16,
                                columnNumber: 1755
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between border-t border-line p-3 text-[12px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            rows.length,
                                            " records · page ",
                                            safePage + 1,
                                            " of ",
                                            pageCount
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 16,
                                        columnNumber: 3156
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn btn-secondary",
                                                disabled: safePage === 0,
                                                onClick: ()=>setPage(safePage - 1),
                                                children: "Previous"
                                            }, void 0, false, {
                                                fileName: "[project]/components/live-workspace.tsx",
                                                lineNumber: 16,
                                                columnNumber: 3253
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                className: "btn btn-secondary",
                                                disabled: safePage + 1 >= pageCount,
                                                onClick: ()=>setPage(safePage + 1),
                                                children: "Next"
                                            }, void 0, false, {
                                                fileName: "[project]/components/live-workspace.tsx",
                                                lineNumber: 16,
                                                columnNumber: 3366
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 16,
                                        columnNumber: 3225
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 16,
                                columnNumber: 3068
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 16,
                        columnNumber: 1239
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 16,
                columnNumber: 675
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 16,
        columnNumber: 9
    }, this);
}
function Timeline({ events }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "divide-y divide-line",
        children: events.length ? events.map((e)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "py-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-semibold text-[12px]",
                        children: [
                            "#",
                            e.sequence,
                            " · ",
                            e.type
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 18,
                        columnNumber: 158
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[11px] text-text3 break-all",
                        children: [
                            e.timestamp,
                            " · ",
                            e.actor_id,
                            " ",
                            e.case_id && `· ${e.case_id}`
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 18,
                        columnNumber: 231
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[10px] text-text3 break-all",
                        children: [
                            "Hash: ",
                            e.hash
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 18,
                        columnNumber: 345
                    }, this)
                ]
            }, e.id, true, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 18,
                columnNumber: 125
            }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "py-3 text-text3",
            children: "No events recorded."
        }, void 0, false, {
            fileName: "[project]/components/live-workspace.tsx",
            lineNumber: 18,
            columnNumber: 423
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 18,
        columnNumber: 58
    }, this);
}
function LiveDetail({ id }) {
    const load = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (signal)=>{
        const path = '/cases/' + encodeURIComponent(id);
        const [record, story, history, timeline] = await Promise.all([
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["liveRequest"])(path, {
                signal
            }),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["liveRequest"])(path + '/story', {
                signal
            }),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["liveRequest"])(path + '/irac-history', {
                signal
            }),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["liveRequest"])(path + '/timeline', {
                signal
            })
        ]);
        return {
            record,
            story: story.story,
            history: history.items,
            timeline: timeline.items
        };
    }, [
        id
    ]);
    const { data, error, loading, reload } = useLoad(load);
    const c = data?.record;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fade-up",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PageHeader"], {
                eyebrow: "Workspace · Shared case record",
                title: c ? c.account_no : 'Case details',
                subtitle: c ? `${c.product_type} · ${c.status}` : 'Role-scoped case information',
                actions: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/cases",
                            className: "btn btn-secondary",
                            children: "Back to cases"
                        }, void 0, false, {
                            fileName: "[project]/components/live-workspace.tsx",
                            lineNumber: 20,
                            columnNumber: 214
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Refresh, {
                            onClick: reload
                        }, void 0, false, {
                            fileName: "[project]/components/live-workspace.tsx",
                            lineNumber: 20,
                            columnNumber: 284
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/live-workspace.tsx",
                    lineNumber: 20,
                    columnNumber: 212
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 20,
                columnNumber: 34
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RequestState, {
                loading: loading,
                error: error,
                reload: reload
            }, void 0, false, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 20,
                columnNumber: 317
            }, this),
            data && c && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-4 grid grid-cols-2 md:grid-cols-4 gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KpiCard"], {
                                label: "IRAC classification",
                                value: c.irac?.current_class ?? '—'
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 20,
                                columnNumber: 452
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KpiCard"], {
                                label: "Days past due",
                                value: String(c.irac?.overdue_days ?? '—')
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 20,
                                columnNumber: 525
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KpiCard"], {
                                label: "Scheduled arrears",
                                value: c.irac ? currency(c.irac.arrears_paise) : '—'
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 20,
                                columnNumber: 599
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KpiCard"], {
                                label: "Default flag",
                                value: c.irac ? c.irac.default_flag ? 'Active' : 'Not active' : '—'
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 20,
                                columnNumber: 685
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 20,
                        columnNumber: 392
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-3 lg:grid-cols-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "card p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-bold mb-2",
                                        children: "Case story"
                                    }, void 0, false, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 20,
                                        columnNumber: 856
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[13px]",
                                        children: data.story
                                    }, void 0, false, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 20,
                                        columnNumber: 902
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                        className: "mt-4 grid grid-cols-2 gap-3 text-[12px]",
                                        children: Object.entries({
                                            'Case ID': c.id,
                                            'Branch': c.branch,
                                            'Region': c.region,
                                            'Assigned agent': c.assigned_agent_id ?? 'Unassigned',
                                            'City': c.profile?.city,
                                            'State': c.profile?.state,
                                            'PIN': c.profile?.pin_code,
                                            'Language': c.profile?.language,
                                            'Secured': c.is_secured ? 'Yes' : 'No',
                                            'Guarantee': c.guarantee_flag ? 'Yes' : 'No'
                                        }).filter(([, v])=>v !== undefined).map(([k, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        className: "text-text3",
                                                        children: k
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/live-workspace.tsx",
                                                        lineNumber: 20,
                                                        columnNumber: 1357
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        className: "break-all font-semibold",
                                                        children: v
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/live-workspace.tsx",
                                                        lineNumber: 20,
                                                        columnNumber: 1392
                                                    }, this)
                                                ]
                                            }, k, true, {
                                                fileName: "[project]/components/live-workspace.tsx",
                                                lineNumber: 20,
                                                columnNumber: 1344
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 20,
                                        columnNumber: 945
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 20,
                                columnNumber: 826
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "card p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-bold mb-2",
                                        children: "Classification history"
                                    }, void 0, false, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 20,
                                        columnNumber: 1493
                                    }, this),
                                    data.history.map((h, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border-b border-line py-2 text-[12px]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: h.current_class
                                                }, void 0, false, {
                                                    fileName: "[project]/components/live-workspace.tsx",
                                                    lineNumber: 20,
                                                    columnNumber: 1667
                                                }, this),
                                                " · ",
                                                h.overdue_days,
                                                " DPD · ",
                                                currency(h.arrears_paise),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-text3",
                                                    children: [
                                                        h.as_of_date,
                                                        " · ",
                                                        h.rule_version
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/live-workspace.tsx",
                                                    lineNumber: 20,
                                                    columnNumber: 1744
                                                }, this)
                                            ]
                                        }, h.as_of_date + h.rule_version + i, true, {
                                            fileName: "[project]/components/live-workspace.tsx",
                                            lineNumber: 20,
                                            columnNumber: 1576
                                        }, this)),
                                    !data.history.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "No snapshots available."
                                    }, void 0, false, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 20,
                                        columnNumber: 1842
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 20,
                                columnNumber: 1463
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "card p-4 lg:col-span-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-bold",
                                        children: "Case timeline"
                                    }, void 0, false, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 20,
                                        columnNumber: 1927
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Timeline, {
                                        events: data.timeline
                                    }, void 0, false, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 20,
                                        columnNumber: 1971
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 20,
                                columnNumber: 1883
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 20,
                        columnNumber: 783
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 20,
                columnNumber: 390
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 20,
        columnNumber: 9
    }, this);
}
function LiveIntake() {
    const [file, setFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [result, setResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    async function submit(e) {
        e.preventDefault();
        if (!file || busy) return;
        setBusy(true);
        setError('');
        setResult(null);
        try {
            if (file.size > 1024 * 1024) throw Error('CSV must be no more than 1 MiB');
            setResult(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["liveRequest"])('/intake/upload/csv', {
                method: 'POST',
                headers: {
                    'Content-Type': 'text/csv'
                },
                body: file
            }));
        } catch (e) {
            if (e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ApiError"] && e.status === 401) router.replace('/login');
            else setError(err(e));
        } finally{
            setBusy(false);
        }
    }
    async function report() {
        if (!result) return;
        try {
            const r = await fetch('/api/recoveriq/intake/' + encodeURIComponent(result.id) + '/rejections', {
                cache: 'no-store'
            });
            if (r.status === 401) {
                router.replace('/login');
                return;
            }
            if (!r.ok) throw Error('Unable to download rejection report');
            saveCsv('rejections.csv', await r.text());
        } catch (e) {
            setError(err(e));
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fade-up",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PageHeader"], {
                eyebrow: "Workspace · Case intake",
                title: "Case intake",
                subtitle: "Upload overdue accounts into the shared database. Duplicate accounts are detected by the server."
            }, void 0, false, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 23,
                columnNumber: 34
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: submit,
                className: "card p-5 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block font-semibold",
                        htmlFor: "csv",
                        children: "CSV account file"
                    }, void 0, false, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 23,
                        columnNumber: 264
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: "csv",
                        type: "file",
                        accept: ".csv,text/csv",
                        required: true,
                        onChange: (e)=>{
                            setFile(e.target.files?.[0] ?? null);
                            setResult(null);
                            setError('');
                        }
                    }, void 0, false, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 23,
                        columnNumber: 341
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[12px] text-text3",
                        children: "Maximum 200 records, 1 MiB. Required columns: account_no, borrower_ref, product_type, instalments (JSON). Generate a synthetic sample using backend/app/example_csv.py."
                    }, void 0, false, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 23,
                        columnNumber: 483
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        disabled: busy || !file,
                        className: "btn btn-primary",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                size: 14
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 23,
                                columnNumber: 751
                            }, this),
                            busy ? 'Processing…' : 'Upload CSV'
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 23,
                        columnNumber: 692
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        role: "alert",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 23,
                        columnNumber: 820
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 23,
                columnNumber: 209
            }, this),
            result && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "card mt-4 p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-bold",
                        children: [
                            "Intake results · ",
                            result.as_of_date
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 23,
                        columnNumber: 899
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 md:grid-cols-4 gap-3 my-3",
                        children: [
                            'created',
                            'repeated',
                            'updated',
                            'rejected'
                        ].map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["KpiCard"], {
                                label: k,
                                value: String(result[k])
                            }, k, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 23,
                                columnNumber: 1089
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 23,
                        columnNumber: 966
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-secondary",
                                onClick: report,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/components/live-workspace.tsx",
                                        lineNumber: 23,
                                        columnNumber: 1234
                                    }, this),
                                    " Rejection report"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 23,
                                columnNumber: 1179
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/cases",
                                className: "btn btn-primary",
                                children: "View cases"
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 23,
                                columnNumber: 1281
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 23,
                        columnNumber: 1151
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 23,
                columnNumber: 864
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 23,
        columnNumber: 9
    }, this);
}
function LiveAudit({ staff }) {
    const [offset, setOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [verification, setVerification] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const load = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((signal)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["liveRequest"])(`/audit?limit=100&offset=${offset}`, {
            signal
        }), [
        offset
    ]);
    const { data, error, loading, reload } = useLoad(load);
    async function verify() {
        setVerification('Checking…');
        try {
            const r = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["liveRequest"])('/audit/verify-chain');
            setVerification(r.valid ? `Chain valid: ${r.checked} events checked.` : `Chain failed at sequence ${r.first_invalid_sequence}.`);
        } catch (e) {
            setVerification(err(e));
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fade-up",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PageHeader"], {
                title: "Audit trail",
                eyebrow: "Governance · Server events",
                subtitle: "Events within your authorized scope.",
                actions: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Refresh, {
                            onClick: reload
                        }, void 0, false, {
                            fileName: "[project]/components/live-workspace.tsx",
                            lineNumber: 26,
                            columnNumber: 162
                        }, this),
                        staff.role === 'executive' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "btn btn-primary",
                            onClick: verify,
                            children: "Verify chain"
                        }, void 0, false, {
                            fileName: "[project]/components/live-workspace.tsx",
                            lineNumber: 26,
                            columnNumber: 216
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/live-workspace.tsx",
                    lineNumber: 26,
                    columnNumber: 160
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 26,
                columnNumber: 34
            }, this),
            verification && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                role: "status",
                className: "card p-3 mb-3",
                children: verification
            }, void 0, false, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 26,
                columnNumber: 312
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RequestState, {
                loading: loading,
                error: error,
                reload: reload
            }, void 0, false, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 26,
                columnNumber: 374
            }, this),
            data && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "card p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Timeline, {
                        events: data.items
                    }, void 0, false, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 26,
                        columnNumber: 474
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2 mt-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                disabled: offset === 0,
                                className: "btn btn-secondary",
                                onClick: ()=>setOffset((v)=>Math.max(0, v - 100)),
                                children: "Previous"
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 26,
                                columnNumber: 538
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                disabled: data.items.length < 100,
                                className: "btn btn-secondary",
                                onClick: ()=>setOffset((v)=>v + 100),
                                children: "Next"
                            }, void 0, false, {
                                fileName: "[project]/components/live-workspace.tsx",
                                lineNumber: 26,
                                columnNumber: 661
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/live-workspace.tsx",
                        lineNumber: 26,
                        columnNumber: 505
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/live-workspace.tsx",
                lineNumber: 26,
                columnNumber: 444
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 26,
        columnNumber: 9
    }, this);
}
const LIVE_ROUTES = [
    '/dashboard',
    '/agent',
    '/cases',
    '/intake',
    '/irac',
    '/audit'
];
function LiveWorkspace({ pathname, staff }) {
    if (pathname.startsWith('/cases/')) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LiveDetail, {
        id: decodeURIComponent(pathname.slice(7))
    }, pathname, false, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 29,
        columnNumber: 124
    }, this);
    if (pathname === '/intake') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LiveIntake, {}, void 0, false, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 29,
        columnNumber: 227
    }, this);
    if (pathname === '/audit') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LiveAudit, {
        staff: staff
    }, void 0, false, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 29,
        columnNumber: 271
    }, this);
    if (pathname === '/irac') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LiveCases, {
        title: "IRAC monitor",
        subtitle: "Latest stored classification snapshots.",
        classificationOnly: true
    }, pathname, false, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 29,
        columnNumber: 327
    }, this);
    if (pathname === '/agent') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LiveCases, {
        title: "Field worklist",
        subtitle: "Assigned accounts and their stored classifications. Field execution will be connected in a later phase."
    }, pathname, false, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 29,
        columnNumber: 476
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LiveCases, {
        title: pathname === '/dashboard' ? 'Command center' : 'Cases',
        subtitle: "Shared account records, scoped by the backend. Risk scores and recovery metrics will be connected in later phases."
    }, pathname, false, {
        fileName: "[project]/components/live-workspace.tsx",
        lineNumber: 29,
        columnNumber: 649
    }, this);
}
}),
"[project]/components/shell.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppShell",
    ()=>AppShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.js [app-ssr] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeftRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left-right.js [app-ssr] (ecmascript) <export default as ArrowLeftRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/award.js [app-ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$banknote$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Banknote$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/banknote.js [app-ssr] (ecmascript) <export default as Banknote>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/briefcase.js [app-ssr] (ecmascript) <export default as Briefcase>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/cpu.js [app-ssr] (ecmascript) <export default as Cpu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$check$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCheck2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-check-2.js [app-ssr] (ecmascript) <export default as FileCheck2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-spreadsheet.js [app-ssr] (ecmascript) <export default as FileSpreadsheet>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flask-conical.js [app-ssr] (ecmascript) <export default as FlaskConical>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$handshake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Handshake$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/handshake.js [app-ssr] (ecmascript) <export default as Handshake>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layout-dashboard.js [app-ssr] (ecmascript) <export default as LayoutDashboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [app-ssr] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.js [app-ssr] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.js [app-ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-square.js [app-ssr] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/network.js [app-ssr] (ecmascript) <export default as Network>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scale$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Scale$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/scale.js [app-ssr] (ecmascript) <export default as Scale>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-ssr] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$vertical$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sliders$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sliders-vertical.js [app-ssr] (ecmascript) <export default as Sliders>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/providers.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$landing$2f$logo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/landing/logo.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$landing$2f$controls$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/landing/controls.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/session.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/live-api.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$live$2d$workspace$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/live-workspace.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
;
const NAV_META = {
    "/dashboard": {
        key: "nav.dashboard",
        group: "workspace",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__["LayoutDashboard"]
    },
    "/agent": {
        key: "nav.agent",
        group: "field",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__["Briefcase"]
    },
    "/cases": {
        key: "nav.cases",
        group: "workspace",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$briefcase$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Briefcase$3e$__["Briefcase"]
    },
    "/intake": {
        key: "nav.intake",
        group: "admin",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__["FileSpreadsheet"]
    },
    "/irac": {
        key: "nav.irac",
        group: "insight",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$scale$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Scale$3e$__["Scale"]
    },
    "/allocation": {
        key: "nav.allocation",
        group: "workspace",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__["Network"]
    },
    "/visits": {
        key: "nav.visits",
        group: "field",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"]
    },
    "/promises": {
        key: "nav.promises",
        group: "field",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$handshake$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Handshake$3e$__["Handshake"]
    },
    "/payments": {
        key: "nav.payments",
        group: "field",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$banknote$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Banknote$3e$__["Banknote"]
    },
    "/communications": {
        key: "nav.communications",
        group: "field",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"]
    },
    "/compliance": {
        key: "nav.compliance",
        group: "admin",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"]
    },
    "/leaderboard": {
        key: "nav.leaderboard",
        group: "insight",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"]
    },
    "/models": {
        key: "nav.models",
        group: "insight",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__["Cpu"]
    },
    "/config": {
        key: "nav.config",
        group: "admin",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$vertical$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sliders$3e$__["Sliders"]
    },
    "/simulation": {
        key: "nav.simulation",
        group: "insight",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__["FlaskConical"]
    },
    "/audit": {
        key: "nav.audit",
        group: "admin",
        Icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$check$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCheck2$3e$__["FileCheck2"]
    }
};
const GROUPS = [
    {
        id: "workspace",
        labelKey: "nav.workspace"
    },
    {
        id: "field",
        labelKey: "nav.field"
    },
    {
        id: "insight",
        labelKey: "nav.insight"
    },
    {
        id: "admin",
        labelKey: "nav.admin"
    }
];
function AppShell({ children }) {
    const { role, setRole, t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useApp"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [me, setMe] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [liveStaff, setLiveStaff] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [sessionError, setSessionError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_MODE"]) {
            let cancelled = false;
            setSessionError("");
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["liveMe"])().then((staff)=>{
                if (cancelled) return;
                const r = staff.role === "executive" ? "exec" : staff.role;
                setRole(r);
                setLiveStaff(staff);
                setMe({
                    id: staff.id,
                    name: staff.username,
                    email: staff.username,
                    password: "",
                    kind: "banker",
                    roles: [
                        r
                    ],
                    status: "active",
                    created: ""
                });
            }).catch((e)=>{
                if (cancelled) return;
                setMe(null);
                setLiveStaff(null);
                if (e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ApiError"] && e.status === 401) router.replace("/login");
                else setSessionError(e instanceof Error ? e.message : "Unable to verify session");
            });
            return ()=>{
                cancelled = true;
            };
        }
        const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSession"])();
        if (!s) return router.replace("/login");
        if (s.kind === "borrower") return router.replace("/borrower");
        if (s.kind === "admin") return router.replace("/admin");
        setMe(s);
        const pinned = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSessionRole"])();
        const resolved = pinned && s.roles.includes(pinned) ? pinned : s.roles[0];
        if (resolved !== role) setRole(resolved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        router,
        pathname
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>setOpen(false), [
        pathname
    ]);
    if (!me) return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_MODE"] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                role: "status",
                children: sessionError || "Verifying staff session…"
            }, void 0, false, {
                fileName: "[project]/components/shell.tsx",
                lineNumber: 97,
                columnNumber: 52
            }, this),
            sessionError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                href: "/login",
                className: "btn btn-secondary mt-3",
                children: "Return to sign in"
            }, void 0, false, {
                fileName: "[project]/components/shell.tsx",
                lineNumber: 97,
                columnNumber: 132
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/shell.tsx",
        lineNumber: 97,
        columnNumber: 31
    }, this) : null;
    const current = me.roles.includes(role) ? role : me.roles[0];
    const items = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NAV"].filter((n)=>n.roles.includes(current) && (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_MODE"] || __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$live$2d$workspace$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_ROUTES"].includes(n.href)));
    const route = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["NAV"].find((n)=>pathname === n.href || pathname.startsWith(n.href + "/"));
    const allowed = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_MODE"] ? !!route && __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$live$2d$workspace$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_ROUTES"].includes(route.href) && route.roles.includes(current) : !route || route.roles.includes(current);
    const homeHref = current === "agent" ? "/agent" : "/dashboard";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "rq-app",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rq-side-backdrop",
                "data-open": open,
                onClick: ()=>setOpen(false),
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/components/shell.tsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "rq-side scroll-thin",
                "data-open": open,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "brand",
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            textDecoration: "none"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$landing$2f$logo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LogoMark"], {
                                size: 34,
                                plate: true
                            }, void 0, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 109,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Recover",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "iq",
                                        children: "IQ"
                                    }, void 0, false, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 111,
                                        columnNumber: 20
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 110,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/shell.tsx",
                        lineNumber: 108,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            margin: "0 6px 8px",
                            padding: "8px 10px",
                            borderRadius: 10,
                            background: "rgba(94, 234, 212, 0.1)",
                            border: "1px solid rgba(94, 234, 212, 0.22)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            fontSize: 11.5,
                            fontWeight: 700,
                            color: "#99f6e4"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: t("shell.roleView", {
                                    role: t(`role.${current}`)
                                })
                            }, void 0, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 130,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                size: 12
                            }, void 0, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 131,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/shell.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    GROUPS.map((grp)=>{
                        const groupItems = items.filter((n)=>(NAV_META[n.href]?.group ?? "workspace") === grp.id);
                        if (!groupItems.length) return null;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "sec",
                                    children: t(grp.labelKey)
                                }, void 0, false, {
                                    fileName: "[project]/components/shell.tsx",
                                    lineNumber: 139,
                                    columnNumber: 15
                                }, this),
                                groupItems.map((n)=>{
                                    const meta = NAV_META[n.href];
                                    const Icon = meta?.Icon ?? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__["LayoutDashboard"];
                                    const active = pathname === n.href || pathname.startsWith(n.href + "/");
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: n.href,
                                        className: "item",
                                        "data-on": active,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                size: 15,
                                                className: "shrink-0 opacity-90"
                                            }, void 0, false, {
                                                fileName: "[project]/components/shell.tsx",
                                                lineNumber: 146,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate",
                                                children: meta ? t(meta.key) : n.label
                                            }, void 0, false, {
                                                fileName: "[project]/components/shell.tsx",
                                                lineNumber: 147,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, n.href, true, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 145,
                                        columnNumber: 19
                                    }, this);
                                })
                            ]
                        }, grp.id, true, {
                            fileName: "[project]/components/shell.tsx",
                            lineNumber: 138,
                            columnNumber: 13
                        }, this);
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "me",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: me.name
                            }, void 0, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 156,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "truncate opacity-80",
                                children: me.email
                            }, void 0, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 157,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "grid",
                                    gap: 6,
                                    marginTop: 10
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/login",
                                        className: "rq-btn rq-btn-sm",
                                        style: {
                                            width: "100%",
                                            background: "rgba(255,255,255,0.1)",
                                            color: "#fff",
                                            borderColor: "rgba(255,255,255,0.14)"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeftRight$3e$__["ArrowLeftRight"], {
                                                size: 12
                                            }, void 0, false, {
                                                fileName: "[project]/components/shell.tsx",
                                                lineNumber: 169,
                                                columnNumber: 15
                                            }, this),
                                            " ",
                                            t("shell.switchUser")
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 159,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "rq-btn rq-btn-sm",
                                        style: {
                                            width: "100%",
                                            background: "transparent",
                                            color: "#cde2ec",
                                            borderColor: "rgba(255,255,255,0.12)"
                                        },
                                        onClick: async ()=>{
                                            if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_MODE"]) {
                                                try {
                                                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["liveLogout"])();
                                                    setMe(null);
                                                    setLiveStaff(null);
                                                    router.replace("/login");
                                                } catch (e) {
                                                    if (e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ApiError"] && e.status === 401) {
                                                        router.replace("/login");
                                                        return;
                                                    }
                                                    setSessionError(e instanceof Error ? e.message : "Logout failed");
                                                }
                                                return;
                                            }
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["endSession"])();
                                            router.push("/login");
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                                size: 12
                                            }, void 0, false, {
                                                fileName: "[project]/components/shell.tsx",
                                                lineNumber: 186,
                                                columnNumber: 15
                                            }, this),
                                            " ",
                                            t("top.signout")
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 171,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 158,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/shell.tsx",
                        lineNumber: 155,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/shell.tsx",
                lineNumber: 107,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "rq-top",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "rq-btn rq-btn-ghost rq-btn-sm rq-menu",
                                onClick: ()=>setOpen(!open),
                                "aria-label": "Menu",
                                children: open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/components/shell.tsx",
                                    lineNumber: 200,
                                    columnNumber: 21
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/components/shell.tsx",
                                    lineNumber: 200,
                                    columnNumber: 39
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 194,
                                columnNumber: 11
                            }, this),
                            me.roles.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rq-roles",
                                role: "group",
                                "aria-label": t("top.role"),
                                children: me.roles.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "data-on": current === r,
                                        onClick: ()=>setRole(r),
                                        children: t(`role.${r}`)
                                    }, r, false, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 206,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 204,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1.5 rounded-lg border border-line bg-ice px-3 py-1.5 text-[12px] font-bold text-royal",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                                size: 13
                                            }, void 0, false, {
                                                fileName: "[project]/components/shell.tsx",
                                                lineNumber: 214,
                                                columnNumber: 17
                                            }, this),
                                            t(`role.${current}`)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 213,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden md:inline-flex items-center gap-1 text-[11px] text-text3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                size: 11
                                            }, void 0, false, {
                                                fileName: "[project]/components/shell.tsx",
                                                lineNumber: 218,
                                                columnNumber: 17
                                            }, this),
                                            " ",
                                            t("shell.lockedBadge")
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 217,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 212,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "grow"
                            }, void 0, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 223,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "hidden sm:inline-flex items-center gap-1.5 rounded-full border border-line bg-surface2 px-2.5 py-1 text-[11px] font-semibold text-text2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                        size: 11,
                                        className: "text-emerald"
                                    }, void 0, false, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 225,
                                        columnNumber: 13
                                    }, this),
                                    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_MODE"] ? "Backend connected" : t("top.live")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 224,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$landing$2f$controls$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LanguageSwitch"], {}, void 0, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 228,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$landing$2f$controls$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ThemeToggle"], {}, void 0, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 229,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/shell.tsx",
                        lineNumber: 193,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "rq-content",
                        children: [
                            sessionError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card p-3 mb-3",
                                role: "alert",
                                children: sessionError
                            }, void 0, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 233,
                                columnNumber: 28
                            }, this),
                            allowed ? __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_MODE"] ? liveStaff ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$live$2d$workspace$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LiveWorkspace"], {
                                pathname: pathname,
                                staff: liveStaff
                            }, liveStaff.id + pathname, false, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 235,
                                columnNumber: 38
                            }, this) : null : children : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rq-denied",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            width: 56,
                                            height: 56,
                                            borderRadius: 16,
                                            background: "var(--ice-100)",
                                            color: "var(--royal-600)",
                                            display: "grid",
                                            placeItems: "center",
                                            margin: "0 auto"
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                            size: 28
                                        }, void 0, false, {
                                            fileName: "[project]/components/shell.tsx",
                                            lineNumber: 250,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 238,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_MODE"] && route && !__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$live$2d$workspace$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_ROUTES"].includes(route.href) ? "Module not connected yet" : t("shell.deniedTitle", {
                                            role: t(`role.${current}`)
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 252,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_MODE"] && route && !__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$live$2d$workspace$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LIVE_ROUTES"].includes(route.href) ? "This workflow is still being migrated to the backend. No prototype records are shown in connected mode." : t("shell.deniedBody", {
                                            roles: route?.roles.map((r)=>t(`role.${r}`)).join(", ") ?? ""
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 253,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: homeHref,
                                        className: "rq-btn rq-btn-primary",
                                        children: t("shell.backDash")
                                    }, void 0, false, {
                                        fileName: "[project]/components/shell.tsx",
                                        lineNumber: 258,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/shell.tsx",
                                lineNumber: 237,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/shell.tsx",
                        lineNumber: 232,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/shell.tsx",
                lineNumber: 192,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/shell.tsx",
        lineNumber: 105,
        columnNumber: 5
    }, this);
}
}),
"[project]/components/ui.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Avatar",
    ()=>Avatar,
    "CapacityBar",
    ()=>CapacityBar,
    "CardHeader",
    ()=>CardHeader,
    "CheckRow",
    ()=>CheckRow,
    "ClassBadge",
    ()=>ClassBadge,
    "DefaultFlag",
    ()=>DefaultFlag,
    "EmptyState",
    ()=>EmptyState,
    "HashBadge",
    ()=>HashBadge,
    "InfoNote",
    ()=>InfoNote,
    "KpiCard",
    ()=>KpiCard,
    "MaskedField",
    ()=>MaskedField,
    "MiniScore",
    ()=>MiniScore,
    "Modal",
    ()=>Modal,
    "MoneySplit",
    ()=>MoneySplit,
    "PageHeader",
    ()=>PageHeader,
    "ProgressBar",
    ()=>ProgressBar,
    "RiskLegend",
    ()=>RiskLegend,
    "ScoreGauge",
    ()=>ScoreGauge,
    "SlaClock",
    ()=>SlaClock,
    "Sparkline",
    ()=>Sparkline,
    "StatusPill",
    ()=>StatusPill,
    "TierChip",
    ()=>TierChip,
    "Toggle",
    ()=>Toggle,
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-ssr] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDownRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-down-right.js [app-ssr] (ecmascript) <export default as ArrowDownRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-ssr] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$dot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleDot$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-dot.js [app-ssr] (ecmascript) <export default as CircleDot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-ssr] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/flame.js [app-ssr] (ecmascript) <export default as Flame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-ssr] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/leaf.js [app-ssr] (ecmascript) <export default as Leaf>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [app-ssr] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minus.js [app-ssr] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$octagon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Octagon$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/octagon.js [app-ssr] (ecmascript) <export default as Octagon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$octagon$2d$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__OctagonX$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/octagon-x.js [app-ssr] (ecmascript) <export default as OctagonX>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Triangle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle.js [app-ssr] (ecmascript) <export default as Triangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TriangleAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-ssr] (ecmascript) <export default as TriangleAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/providers.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/format.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
const cn = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
const CLASS_ICONS = {
    Standard: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"],
    "SMA-0": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$dot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleDot$3e$__["CircleDot"],
    "SMA-1": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Triangle$3e$__["Triangle"],
    "SMA-2": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TriangleAlert$3e$__["TriangleAlert"],
    "Sub-standard": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$octagon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Octagon$3e$__["Octagon"],
    "Doubtful D1": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$octagon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Octagon$3e$__["Octagon"],
    "Doubtful D2": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$octagon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Octagon$3e$__["Octagon"],
    "Doubtful D3": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$octagon$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Octagon$3e$__["Octagon"],
    Loss: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$octagon$2d$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__OctagonX$3e$__["OctagonX"]
};
const TIER_ICONS = {
    1: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flame$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flame$3e$__["Flame"],
    2: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$dot$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleDot$3e$__["CircleDot"],
    3: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$leaf$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Leaf$3e$__["Leaf"]
};
function ClassBadge({ cls, size = "sm", withRule = true, className }) {
    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CLASS_META"][cls];
    const Icon = CLASS_ICONS[cls];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: cn("badge-class", className),
        style: {
            color: "var(--text-1)",
            background: `color-mix(in srgb, ${meta.color} 13%, transparent)`,
            borderColor: `color-mix(in srgb, ${meta.color} 34%, transparent)`,
            fontSize: size === "md" ? 12 : 11,
            padding: size === "md" ? "4px 10px 4px 8px" : undefined
        },
        title: withRule ? meta.rule : undefined,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                size: size === "md" ? 13 : 11.5,
                strokeWidth: 2.2,
                style: {
                    color: meta.color
                }
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            meta.short
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
function TierChip({ tier, showLabel = true }) {
    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TIER_META"][tier];
    const Icon = TIER_ICONS[tier];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "chip",
        style: {
            background: `color-mix(in srgb, ${meta.color} 12%, transparent)`,
            borderColor: `color-mix(in srgb, ${meta.color} 30%, transparent)`,
            color: "var(--text-1)"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                size: 11.5,
                style: {
                    color: meta.color
                }
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            showLabel ? meta.label : meta.short
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 82,
        columnNumber: 5
    }, this);
}
function StatusPill({ status }) {
    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STATUS_META"][status];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "chip",
        style: {
            background: `color-mix(in srgb, ${meta.color} 11%, transparent)`,
            borderColor: `color-mix(in srgb, ${meta.color} 26%, transparent)`,
            color: "var(--text-1)"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "h-1.5 w-1.5 rounded-full",
                style: {
                    background: meta.color
                }
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 107,
                columnNumber: 7
            }, this),
            status
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, this);
}
function DefaultFlag({ flagged }) {
    if (!flagged) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "text-[11px] text-text3",
        children: "—"
    }, void 0, false, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 114,
        columnNumber: 24
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "tag",
        style: {
            background: "var(--gold-100)",
            color: "#7a5c0e"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                size: 10
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            "Default"
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 116,
        columnNumber: 5
    }, this);
}
function MaskedField({ value, masked = true, mono = false, className }) {
    if (!masked) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: cn(mono && "mono", className),
            children: value
        }, void 0, false, {
            fileName: "[project]/components/ui.tsx",
            lineNumber: 135,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: cn("inline-flex items-center gap-1", mono && "mono", className),
        title: "Partly hidden for your role",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                size: 10,
                className: "text-text3",
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-label": "Partly hidden for your role",
                children: value
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 143,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 138,
        columnNumber: 5
    }, this);
}
function MoneySplit({ principal, interest, penal, compact = false }) {
    const total = principal + interest + penal;
    const rows = [
        {
            label: "Principal",
            value: principal,
            color: "var(--chart-1)"
        },
        {
            label: "Interest",
            value: interest,
            color: "var(--chart-4)"
        },
        {
            label: "Penal charges",
            value: penal,
            color: "var(--gold-500)"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-2 flex h-2 w-full overflow-hidden rounded-full bg-surface2",
                children: rows.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            width: `${r.value / total * 100}%`,
                            background: r.color
                        },
                        title: `${r.label} ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["inr"])(r.value)}`
                    }, r.label, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 169,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: cn("flex items-center", compact ? "gap-3 text-[10.5px]" : "gap-5 text-[11.5px]"),
                children: rows.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-1.5 w-1.5 rounded-full",
                                style: {
                                    background: r.color
                                }
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 179,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-text3",
                                children: r.label
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 180,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "num font-semibold text-text1",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$format$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["inr"])(r.value)
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 181,
                                columnNumber: 13
                            }, this)
                        ]
                    }, r.label, true, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 178,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 176,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 166,
        columnNumber: 5
    }, this);
}
function ScoreGauge({ score, size = 176, showBands = true }) {
    const clamped = Math.max(0, Math.min(100, score));
    const angle = 180 - clamped * 1.8;
    const polar = (deg, r)=>{
        const rad = deg * Math.PI / 180;
        return {
            x: 100 + r * Math.cos(rad),
            y: 100 - r * Math.sin(rad)
        };
    };
    const arc = (from, to, r)=>{
        const a = polar(from, r);
        const b = polar(to, r);
        const large = Math.abs(from - to) > 180 ? 1 : 0;
        return `M ${a.x} ${a.y} A ${r} ${r} 0 ${large} 1 ${b.x} ${b.y}`;
    };
    const needle = polar(angle, 64);
    const tone = clamped >= 70 ? "var(--sev-3)" : clamped >= 40 ? "var(--gold-500)" : "var(--emerald-600)";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        style: {
            width: size,
            height: size * 0.62
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 200 116",
                width: size,
                height: size * 0.62,
                "aria-label": `Risk score ${score} out of 100`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: arc(180, 0, 80),
                        fill: "none",
                        stroke: "var(--surface-2)",
                        strokeWidth: 13,
                        strokeLinecap: "round"
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    showBands && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: arc(180, 109.8, 80),
                                fill: "none",
                                stroke: "var(--emerald-600)",
                                strokeWidth: 13,
                                opacity: 0.9
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 220,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: arc(109, 56, 80),
                                fill: "none",
                                stroke: "var(--gold-500)",
                                strokeWidth: 13,
                                opacity: 0.9
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 221,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: arc(55.2, 0, 80),
                                fill: "none",
                                stroke: "var(--sev-3)",
                                strokeWidth: 13,
                                opacity: 0.9
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 222,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 219,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: 100,
                        y1: 100,
                        x2: needle.x,
                        y2: needle.y,
                        stroke: "var(--text-1)",
                        strokeWidth: 2.4,
                        strokeLinecap: "round"
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 225,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: 100,
                        cy: 100,
                        r: 5,
                        fill: "var(--text-1)"
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 234,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: 100,
                        cy: 100,
                        r: 2,
                        fill: "var(--surface)"
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 235,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        x: 18,
                        y: 113,
                        className: "axis-label",
                        children: "0"
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 236,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                        x: 174,
                        y: 113,
                        className: "axis-label",
                        children: "100"
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 239,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 216,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-x-0 top-[44%] flex flex-col items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "num text-[30px] font-bold leading-none tracking-tight",
                        style: {
                            color: tone
                        },
                        children: clamped
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 244,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mt-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-text3",
                        children: "Risk score"
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 247,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 243,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 215,
        columnNumber: 5
    }, this);
}
function MiniScore({ score }) {
    const tone = score >= 70 ? "var(--sev-3)" : score >= 40 ? "var(--gold-500)" : "var(--emerald-600)";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-1.5 w-12 overflow-hidden rounded-full bg-surface2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full rounded-full",
                    style: {
                        width: `${score}%`,
                        background: tone
                    }
                }, void 0, false, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 258,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 257,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "num text-[11.5px] font-semibold",
                style: {
                    color: tone
                },
                children: score
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 260,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 256,
        columnNumber: 5
    }, this);
}
function Sparkline({ data, width = 88, height = 26, color = "var(--royal-600)", fill = true }) {
    const min = Math.min(...data);
    const max = Math.max(...data);
    const span = max - min || 1;
    const pts = data.map((v, i)=>{
        const x = i / (data.length - 1) * (width - 2) + 1;
        const y = height - 2 - (v - min) / span * (height - 6);
        return [
            x,
            y
        ];
    });
    const line = pts.map((p, i)=>`${i === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
    const area = `${line} L ${width - 1} ${height} L 1 ${height} Z`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: width,
        height: height,
        className: "overflow-visible",
        "aria-hidden": true,
        children: [
            fill && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: area,
                fill: color,
                opacity: 0.08
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 292,
                columnNumber: 16
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: line,
                fill: "none",
                stroke: color,
                strokeWidth: 1.6,
                strokeLinecap: "round"
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 293,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: pts[pts.length - 1][0],
                cy: pts[pts.length - 1][1],
                r: 2,
                fill: color
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 294,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 291,
        columnNumber: 5
    }, this);
}
function KpiCard({ label, value, delta, direction = "up", note, spark, tone = "royal", icon, href }) {
    const toneVar = {
        royal: "var(--royal-600)",
        emerald: "var(--emerald-600)",
        gold: "var(--gold-500)",
        plum: "var(--plum-600)"
    }[tone];
    const DeltaIcon = direction === "up" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"] : direction === "down" ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$down$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowDownRight$3e$__["ArrowDownRight"] : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"];
    const body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card group relative overflow-hidden p-4 transition-shadow hover:shadow-md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start justify-between gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[10.5px] font-semibold uppercase tracking-[0.09em] text-text3",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 330,
                        columnNumber: 9
                    }, this),
                    icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "grid h-7 w-7 place-items-center rounded-lg",
                        style: {
                            background: `color-mix(in srgb, ${toneVar} 11%, transparent)`,
                            color: toneVar
                        },
                        children: icon
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 332,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 329,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2 flex items-end justify-between gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "num text-[26px] font-bold leading-none tracking-[-0.04em] text-text1",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 341,
                        columnNumber: 9
                    }, this),
                    spark && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Sparkline, {
                        data: spark,
                        color: toneVar
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 342,
                        columnNumber: 19
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 340,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-2.5 flex items-center gap-2 text-[11px]",
                children: [
                    delta && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex items-center gap-0.5 font-semibold",
                        style: {
                            color: direction === "down" ? "var(--sev-3)" : direction === "up" ? "var(--emerald-600)" : "var(--text-3)"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(DeltaIcon, {
                                size: 12
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 350,
                                columnNumber: 13
                            }, this),
                            delta
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 346,
                        columnNumber: 11
                    }, this),
                    note && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "truncate text-text3",
                        children: note
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 354,
                        columnNumber: 18
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 344,
                columnNumber: 7
            }, this),
            href && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                size: 14,
                className: "absolute bottom-3.5 right-3.5 text-text3 opacity-0 transition-opacity group-hover:opacity-100"
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 357,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 328,
        columnNumber: 5
    }, this);
    return href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        children: body
    }, void 0, false, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 364,
        columnNumber: 17
    }, this) : body;
}
function PageHeader({ eyebrow, title, subtitle, actions, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mb-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-start justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            eyebrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-text3",
                                children: eyebrow
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 385,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-[23px] font-bold leading-tight tracking-[-0.03em] text-text1",
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 387,
                                columnNumber: 11
                            }, this),
                            subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 max-w-2xl text-[12.5px] text-text2",
                                children: subtitle
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 388,
                                columnNumber: 24
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 383,
                        columnNumber: 9
                    }, this),
                    actions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-2",
                        children: actions
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 390,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 382,
                columnNumber: 7
            }, this),
            children && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4",
                children: children
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 392,
                columnNumber: 20
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 381,
        columnNumber: 5
    }, this);
}
function CardHeader({ title, subtitle, action, icon, className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: cn("flex items-start justify-between gap-3", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex min-w-0 items-start gap-2.5",
                children: [
                    icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mt-0.5 text-text3",
                        children: icon
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 413,
                        columnNumber: 18
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "truncate text-[13.5px] font-semibold tracking-[-0.01em] text-text1",
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 415,
                                columnNumber: 11
                            }, this),
                            subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-0.5 text-[11.5px] leading-snug text-text3",
                                children: subtitle
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 416,
                                columnNumber: 24
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 414,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 412,
                columnNumber: 7
            }, this),
            action && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex shrink-0 items-center gap-1.5",
                children: action
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 419,
                columnNumber: 18
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 411,
        columnNumber: 5
    }, this);
}
function ProgressBar({ value, max = 100, tone = "var(--royal-600)", height = 6, label }) {
    const pct = Math.min(100, Math.max(0, value / max * 100));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-1 flex justify-between text-[10.5px] text-text3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 442,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "num",
                        children: [
                            Math.round(pct),
                            "%"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 443,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 441,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full overflow-hidden rounded-full bg-surface2",
                style: {
                    height
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full rounded-full transition-all",
                    style: {
                        width: `${pct}%`,
                        background: tone
                    }
                }, void 0, false, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 447,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 446,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 439,
        columnNumber: 5
    }, this);
}
function CapacityBar({ open, capacity }) {
    const pct = open / capacity * 100;
    const tone = pct >= 95 ? "var(--sev-3)" : pct >= 80 ? "var(--gold-500)" : "var(--emerald-600)";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-1 flex items-center justify-between text-[10.5px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-text3",
                        children: "Capacity"
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 459,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "num font-semibold",
                        style: {
                            color: tone
                        },
                        children: [
                            open,
                            " / ",
                            capacity
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 460,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 458,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-1.5 w-full overflow-hidden rounded-full bg-surface2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full rounded-full",
                    style: {
                        width: `${Math.min(100, pct)}%`,
                        background: tone
                    }
                }, void 0, false, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 465,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 464,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 457,
        columnNumber: 5
    }, this);
}
function SlaClock({ hoursLeft, totalHours = 72, label }) {
    const pct = Math.max(0, Math.min(100, hoursLeft / totalHours * 100));
    const tone = hoursLeft <= 0 ? "var(--sev-3)" : pct < 25 ? "var(--gold-500)" : "var(--emerald-600)";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative h-1.5 w-16 overflow-hidden rounded-full bg-surface2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full rounded-full",
                    style: {
                        width: `${pct}%`,
                        background: tone
                    }
                }, void 0, false, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 485,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 484,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "num text-[10.5px] font-semibold",
                style: {
                    color: tone
                },
                children: hoursLeft <= 0 ? "Overdue" : `${Math.round(hoursLeft)}h`
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 487,
                columnNumber: 7
            }, this),
            label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[10px] text-text3",
                children: label
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 490,
                columnNumber: 17
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 483,
        columnNumber: 5
    }, this);
}
function HashBadge({ hash, truncate = true }) {
    const { toast, t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$providers$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useApp"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: "group inline-flex max-w-full items-center gap-1.5 rounded-md border border-line bg-surface2 px-2 py-1 text-left transition-colors hover:border-royal",
        onClick: ()=>{
            navigator.clipboard?.writeText(hash);
            toast(t("toast.copied"));
        },
        title: "Copy hash",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "mono truncate text-[10.5px] text-text2",
                children: truncate ? `${hash.slice(0, 14)}…` : hash
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 506,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                size: 10,
                className: "shrink-0 text-text3 group-hover:text-royal"
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 507,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 498,
        columnNumber: 5
    }, this);
}
function EmptyState({ icon, title, body, action }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col items-center justify-center px-6 py-10 text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-3 grid h-11 w-11 place-items-center rounded-xl bg-surface2 text-text3",
                children: icon ?? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                    size: 18
                }, void 0, false, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 525,
                    columnNumber: 106
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 525,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-[13px] font-semibold text-text1",
                children: title
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 526,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1 max-w-sm text-[11.5px] leading-relaxed text-text3",
                children: body
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 527,
                columnNumber: 7
            }, this),
            action && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-4",
                children: action
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 528,
                columnNumber: 18
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 524,
        columnNumber: 5
    }, this);
}
function Modal({ open, onClose, title, subtitle, children, footer, width = 560 }) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open) return;
        const onKey = (e)=>{
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return ()=>window.removeEventListener("keydown", onKey);
    }, [
        open,
        onClose
    ]);
    if (!open) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "modal-backdrop",
        onMouseDown: (e)=>e.target === e.currentTarget && onClose(),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-panel",
            style: {
                maxWidth: width
            },
            role: "dialog",
            "aria-modal": "true",
            "aria-label": title,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-3 border-b border-line px-5 py-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-[15px] font-semibold text-text1",
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/components/ui.tsx",
                                    lineNumber: 565,
                                    columnNumber: 13
                                }, this),
                                subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-0.5 text-[11.5px] text-text3",
                                    children: subtitle
                                }, void 0, false, {
                                    fileName: "[project]/components/ui.tsx",
                                    lineNumber: 566,
                                    columnNumber: 26
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/ui.tsx",
                            lineNumber: 564,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "icon-btn",
                            onClick: onClose,
                            "aria-label": "Close",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                size: 15
                            }, void 0, false, {
                                fileName: "[project]/components/ui.tsx",
                                lineNumber: 569,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/ui.tsx",
                            lineNumber: 568,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 563,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-5 py-4",
                    children: children
                }, void 0, false, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 572,
                    columnNumber: 9
                }, this),
                footer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-end gap-2 border-t border-line px-5 py-3",
                    children: footer
                }, void 0, false, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 573,
                    columnNumber: 20
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ui.tsx",
            lineNumber: 562,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 561,
        columnNumber: 5
    }, this);
}
function Toggle({ on, onChange, label, description }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-start justify-between gap-4 py-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[12.5px] font-medium text-text1",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 593,
                        columnNumber: 9
                    }, this),
                    description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-0.5 text-[11px] text-text3",
                        children: description
                    }, void 0, false, {
                        fileName: "[project]/components/ui.tsx",
                        lineNumber: 594,
                        columnNumber: 25
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 592,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                role: "switch",
                "aria-checked": on,
                "aria-label": label,
                onClick: ()=>onChange(!on),
                className: "relative h-5 w-9 shrink-0 rounded-full border transition-colors",
                style: {
                    background: on ? "var(--royal-600)" : "var(--surface-2)",
                    borderColor: on ? "var(--royal-600)" : "var(--line)"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "absolute top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-all",
                    style: {
                        left: on ? 18 : 3
                    }
                }, void 0, false, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 607,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 596,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 591,
        columnNumber: 5
    }, this);
}
function Avatar({ initials, size = 30, tone }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-grid shrink-0 place-items-center rounded-full font-semibold",
        style: {
            width: size,
            height: size,
            fontSize: size * 0.36,
            background: tone ? `color-mix(in srgb, ${tone} 16%, transparent)` : "var(--ice-100)",
            color: tone ?? "var(--royal-600)",
            border: `1px solid ${tone ? `color-mix(in srgb, ${tone} 26%, transparent)` : "var(--line)"}`
        },
        children: initials
    }, void 0, false, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 618,
        columnNumber: 5
    }, this);
}
function CheckRow({ ok, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-start gap-2 py-1.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full",
                style: {
                    background: ok ? "var(--emerald-100)" : "color-mix(in srgb, var(--sev-3) 12%, transparent)",
                    color: ok ? "var(--emerald-600)" : "var(--sev-3)"
                },
                children: ok ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                    size: 10,
                    strokeWidth: 3
                }, void 0, false, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 644,
                    columnNumber: 15
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                    size: 10,
                    strokeWidth: 3
                }, void 0, false, {
                    fileName: "[project]/components/ui.tsx",
                    lineNumber: 644,
                    columnNumber: 53
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 637,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-[11.5px] leading-snug text-text2",
                children: children
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 646,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 636,
        columnNumber: 5
    }, this);
}
function RiskLegend() {
    const items = [
        "Standard",
        "SMA-0",
        "SMA-1",
        "SMA-2",
        "Sub-standard",
        "Doubtful D1",
        "Doubtful D2",
        "Doubtful D3",
        "Loss"
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-wrap items-center gap-2",
        children: items.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ClassBadge, {
                cls: c
            }, c, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 656,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 654,
        columnNumber: 5
    }, this);
}
function InfoNote({ children, tone = "royal" }) {
    const map = {
        royal: {
            bg: "var(--ice-100)",
            fg: "var(--royal-600)"
        },
        gold: {
            bg: "var(--gold-100)",
            fg: "var(--gold-500)"
        },
        plum: {
            bg: "var(--plum-100)",
            fg: "var(--plum-600)"
        },
        emerald: {
            bg: "var(--emerald-100)",
            fg: "var(--emerald-600)"
        }
    }[tone];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-start gap-2 rounded-lg px-3 py-2.5 text-[11.5px] leading-relaxed",
        style: {
            background: map.bg,
            color: "var(--text-2)"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                size: 13,
                className: "mt-0.5 shrink-0",
                style: {
                    color: map.fg
                }
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 674,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: children
            }, void 0, false, {
                fileName: "[project]/components/ui.tsx",
                lineNumber: 675,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/ui.tsx",
        lineNumber: 670,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/fixtures.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TODAY",
    ()=>TODAY,
    "ageingBands",
    ()=>ageingBands,
    "ageingMatrix",
    ()=>ageingMatrix,
    "agents",
    ()=>agents,
    "approvals",
    ()=>approvals,
    "atRiskList",
    ()=>atRiskList,
    "auditEntries",
    ()=>auditEntries,
    "cases",
    ()=>cases,
    "channelEffect",
    ()=>channelEffect,
    "citySentiment",
    ()=>citySentiment,
    "classBuckets",
    ()=>classBuckets,
    "collectionTrend",
    ()=>collectionTrend,
    "configTree",
    ()=>configTree,
    "costWaterfall",
    ()=>costWaterfall,
    "deliveryFunnel",
    ()=>deliveryFunnel,
    "disputeQueue",
    ()=>disputeQueue,
    "leaderboard",
    ()=>leaderboard,
    "managers",
    ()=>managers,
    "migrationFlows",
    ()=>migrationFlows,
    "modelVersions",
    ()=>modelVersions,
    "notifications",
    ()=>notifications,
    "npaTrend",
    ()=>npaTrend,
    "portfolio",
    ()=>portfolio,
    "preventedSlippage",
    ()=>preventedSlippage,
    "promiseQueue",
    ()=>promiseQueue,
    "sentimentStates",
    ()=>sentimentStates,
    "slippageFan",
    ()=>slippageFan,
    "totalProvision",
    ()=>totalProvision
]);
/* Deterministic generation so server and client render identically. */ function mulberry32(a) {
    return function() {
        a |= 0;
        a = a + 0x6d2b79f5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
const rnd = mulberry32(20261202);
const int = (min, max)=>Math.floor(rnd() * (max - min + 1)) + min;
const pick = (arr)=>arr[Math.floor(rnd() * arr.length)];
const token = (len)=>Array.from({
        length: len
    }, ()=>"0123456789abcdef"[Math.floor(rnd() * 16)]).join("");
const TODAY = new Date("2026-12-02T09:30:00+05:30");
function daysAgo(n) {
    return new Date(TODAY.getTime() - n * 86400000).toISOString();
}
function daysAhead(n) {
    return new Date(TODAY.getTime() + n * 86400000).toISOString();
}
const FIRST = [
    "Aarav",
    "Priya",
    "Rohan",
    "Ananya",
    "Vikram",
    "Neha",
    "Karthik",
    "Sneha",
    "Arjun",
    "Divya",
    "Rahul",
    "Meera",
    "Siddharth",
    "Pooja",
    "Aditya",
    "Kavya",
    "Nikhil",
    "Ishita",
    "Sanjay",
    "Ritika",
    "Manish",
    "Shreya",
    "Deepak",
    "Anjali",
    "Varun",
    "Tara",
    "Harsh",
    "Nandini",
    "Akash",
    "Lakshmi",
    "Farhan",
    "Zoya",
    "Imran",
    "Ayesha",
    "Kabir",
    "Sara",
    "Dev",
    "Maya",
    "Omkar",
    "Gauri"
];
const LAST = [
    "Sharma",
    "Iyer",
    "Patel",
    "Nair",
    "Reddy",
    "Deshmukh",
    "Kulkarni",
    "Menon",
    "Gupta",
    "Joshi",
    "Rao",
    "Mehta",
    "Pillai",
    "Chavan",
    "Bhat",
    "Verma",
    "Shetty",
    "Kaur",
    "Das",
    "Mishra",
    "Khan",
    "Naik",
    "Pawar",
    "Sinha"
];
const CITIES = [
    {
        city: "Mumbai",
        state: "Maharashtra",
        pins: [
            "400053",
            "400058",
            "400061",
            "400072",
            "400076",
            "400097"
        ]
    },
    {
        city: "Pune",
        state: "Maharashtra",
        pins: [
            "411001",
            "411004",
            "411038",
            "411045",
            "411057",
            "411062"
        ]
    },
    {
        city: "Nagpur",
        state: "Maharashtra",
        pins: [
            "440001",
            "440010",
            "440013",
            "440022",
            "440037"
        ]
    },
    {
        city: "Bengaluru",
        state: "Karnataka",
        pins: [
            "560001",
            "560034",
            "560038",
            "560066",
            "560095",
            "560103"
        ]
    },
    {
        city: "Hyderabad",
        state: "Telangana",
        pins: [
            "500001",
            "500033",
            "500034",
            "500081",
            "500098"
        ]
    }
];
const STREETS = [
    "Lotus Residency",
    "Sai Kripa",
    "Palm Grove",
    "Shanti Niwas",
    "Green Meadows",
    "Sunrise Apartments",
    "Lake View",
    "Silver Oak",
    "Rajdhani Enclave",
    "Anand Vihar",
    "Casa Grande",
    "Spring Fields"
];
const LOCALITIES = [
    "Andheri West",
    "Powai",
    "Kothrud",
    "Baner",
    "Sitabuldi",
    "Indiranagar",
    "Whitefield",
    "Jubilee Hills",
    "Gachibowli",
    "Vashi",
    "Hadapsar",
    "Dharampeth",
    "HSR Layout",
    "Banjara Hills"
];
const PRODUCTS = [
    {
        name: "Personal loan",
        secured: false,
        min: 90000,
        max: 700000
    },
    {
        name: "Home loan",
        secured: true,
        min: 1800000,
        max: 7200000
    },
    {
        name: "Vehicle loan",
        secured: true,
        min: 350000,
        max: 1600000
    },
    {
        name: "Gold loan",
        secured: true,
        min: 120000,
        max: 900000
    },
    {
        name: "Business loan",
        secured: false,
        min: 400000,
        max: 2600000
    },
    {
        name: "Consumer durable",
        secured: false,
        min: 45000,
        max: 220000
    },
    {
        name: "Credit card",
        secured: false,
        min: 30000,
        max: 180000
    },
    {
        name: "Loan against property",
        secured: true,
        min: 1500000,
        max: 6500000
    }
];
const AGENT_SEED = [
    {
        name: "Rakesh Pawar",
        branch: "Andheri",
        city: "Mumbai",
        capacity: 26,
        pins: [
            "400053",
            "400058"
        ]
    },
    {
        name: "Sana Sheikh",
        branch: "Powai",
        city: "Mumbai",
        capacity: 24,
        pins: [
            "400072",
            "400076"
        ]
    },
    {
        name: "Vishal Kulkarni",
        branch: "Kothrud",
        city: "Pune",
        capacity: 28,
        pins: [
            "411038",
            "411045"
        ]
    },
    {
        name: "Meghna Joshi",
        branch: "Baner",
        city: "Pune",
        capacity: 22,
        pins: [
            "411045",
            "411057"
        ]
    },
    {
        name: "Amit Deshmukh",
        branch: "Sitabuldi",
        city: "Nagpur",
        capacity: 30,
        pins: [
            "440010",
            "440013"
        ]
    },
    {
        name: "Pooja Rane",
        branch: "Dharampeth",
        city: "Nagpur",
        capacity: 20,
        pins: [
            "440010",
            "440022"
        ]
    },
    {
        name: "Kiran Shetty",
        branch: "Indiranagar",
        city: "Bengaluru",
        capacity: 26,
        pins: [
            "560038",
            "560034"
        ]
    },
    {
        name: "Divya Rao",
        branch: "Whitefield",
        city: "Bengaluru",
        capacity: 24,
        pins: [
            "560066",
            "560103"
        ]
    },
    {
        name: "Imran Qureshi",
        branch: "Jubilee Hills",
        city: "Hyderabad",
        capacity: 28,
        pins: [
            "500033",
            "500034"
        ]
    },
    {
        name: "Lakshmi Reddy",
        branch: "Gachibowli",
        city: "Hyderabad",
        capacity: 22,
        pins: [
            "500081",
            "500098"
        ]
    },
    {
        name: "Sameer Naik",
        branch: "Vashi",
        city: "Mumbai",
        capacity: 25,
        pins: [
            "400061",
            "400097"
        ]
    },
    {
        name: "Anita Bhat",
        branch: "Hadapsar",
        city: "Pune",
        capacity: 23,
        pins: [
            "411001",
            "411004"
        ]
    }
];
const agents = AGENT_SEED.map((a, i)=>{
    const resolution = int(54, 88);
    const conduct = int(78, 98);
    return {
        id: `AG-${String(i + 1).padStart(2, "0")}`,
        name: a.name,
        initials: a.name.split(" ").map((p)=>p[0]).join(""),
        branch: a.branch,
        city: a.city,
        capacity: a.capacity,
        open: 0,
        resolution,
        conduct,
        verifiedVisits: int(26, 96),
        promisesKept: int(14, 58),
        complaints: int(0, 3),
        recovery: int(48, 190) * 100000,
        distanceKm: int(12, 46),
        pins: a.pins,
        buckets: [
            "SMA-0",
            "SMA-1",
            "SMA-2"
        ],
        trend: Array.from({
            length: 8
        }, ()=>int(48, 92))
    };
});
const managers = [
    {
        id: "M-L1-01",
        name: "Anjali Menon",
        role: "l1",
        scope: "West region · 6 branches"
    },
    {
        id: "M-L1-02",
        name: "Rajat Bansal",
        role: "l1",
        scope: "South region · 5 branches"
    },
    {
        id: "M-L2-01",
        name: "Priya Deshpande",
        role: "l2",
        scope: "Andheri branch · 4 agents"
    },
    {
        id: "M-L2-02",
        name: "Harish Nair",
        role: "l2",
        scope: "Baner branch · 3 agents"
    },
    {
        id: "M-L2-03",
        name: "Sunita Rao",
        role: "l2",
        scope: "Indiranagar branch · 3 agents"
    }
];
const CLASS_WEIGHTS = [
    [
        "Standard",
        7
    ],
    [
        "SMA-0",
        25
    ],
    [
        "SMA-1",
        21
    ],
    [
        "SMA-2",
        17
    ],
    [
        "Sub-standard",
        14
    ],
    [
        "Doubtful D1",
        7
    ],
    [
        "Doubtful D2",
        5
    ],
    [
        "Doubtful D3",
        2.6
    ],
    [
        "Loss",
        1.4
    ]
];
const DPD_RANGE = {
    Standard: [
        0,
        4
    ],
    "SMA-0": [
        1,
        30
    ],
    "SMA-1": [
        31,
        60
    ],
    "SMA-2": [
        61,
        90
    ],
    "Sub-standard": [
        91,
        240
    ],
    "Doubtful D1": [
        241,
        420
    ],
    "Doubtful D2": [
        421,
        760
    ],
    "Doubtful D3": [
        761,
        1150
    ],
    Loss: [
        900,
        1400
    ]
};
const SCORE_BASE = {
    Standard: 22,
    "SMA-0": 38,
    "SMA-1": 55,
    "SMA-2": 73,
    "Sub-standard": 84,
    "Doubtful D1": 89,
    "Doubtful D2": 93,
    "Doubtful D3": 96,
    Loss: 98
};
function weightedClass() {
    const r = rnd() * 100;
    let acc = 0;
    for (const [cls, w] of CLASS_WEIGHTS){
        acc += w;
        if (r <= acc) return cls;
    }
    return "SMA-0";
}
function tierFor(score, cls) {
    let tier = score >= 70 ? 1 : score >= 40 ? 2 : 3;
    if (cls.startsWith("Doubtful") || cls === "Sub-standard" || cls === "Loss") tier = 1;
    if (cls === "SMA-2" && tier === 3) tier = 2;
    return tier;
}
function statusFor(cls) {
    const r = rnd();
    if (cls === "Sub-standard" && r < 0.18) return "Legal Handoff";
    if (r < 0.08) return "Promise Made";
    if (r < 0.13) return "Disputed";
    if (r < 0.17) return "Payment Pending";
    if (r < 0.22) return "Active";
    if (r < 0.25) return "Paid";
    if (r < 0.27) return "Closed";
    return "Open";
}
function bureauBand(score) {
    if (score >= 800) return "Excellent · 800+";
    if (score >= 750) return "Good · 750–799";
    if (score >= 700) return "Fair · 700–749";
    if (score >= 650) return "Watch · 650–699";
    if (score >= 600) return "High risk · 600–649";
    return "Very high risk · below 600";
}
function ratingFor(score) {
    if (score >= 800) return "AA";
    if (score >= 750) return "A";
    if (score >= 700) return "BBB";
    if (score >= 650) return "BB";
    if (score >= 600) return "B";
    return "CCC";
}
const EVENT_BY = {
    call: [
        "Rakesh Pawar",
        "Sana Sheikh",
        "Kiran Shetty",
        "Meghna Joshi"
    ],
    visit: [
        "Rakesh Pawar",
        "Amit Deshmukh",
        "Imran Qureshi",
        "Divya Rao"
    ],
    note: [
        "Priya Deshpande",
        "Harish Nair",
        "Sunita Rao"
    ],
    message: [
        "System",
        "System",
        "Priya Deshpande"
    ]
};
function timelineFor(c) {
    const out = [];
    out.push({
        id: "ev-intake",
        kind: "intake",
        title: "Case created from portfolio upload",
        detail: `Account validated, de-duplicated and linked to ${c.agentName}. Class computed at day-end.`,
        at: daysAgo(c.overdueDays + 6),
        by: "System",
        ruleVersion: "IRAC-2025.11"
    });
    out.push({
        id: "ev-msg-1",
        kind: "message",
        title: "Reminder sent on WhatsApp",
        detail: "Stage-aware reminder with a secure payment link. Delivered and opened.",
        at: daysAgo(int(3, 9)),
        by: "System",
        place: c.city
    });
    out.push({
        id: "ev-call",
        kind: "call",
        title: "Outbound call · 4m 12s",
        detail: "Borrower reached. Recording intimation given and logged. Discussed the cure amount.",
        at: daysAgo(int(2, 6)),
        by: pick(EVENT_BY.call),
        place: c.city
    });
    out.push({
        id: "ev-note",
        kind: "note",
        title: "Statement recorded",
        detail: c.cls === "Standard" ? "Borrower expects salary credit on the 5th and will clear the instalment." : "Borrower cites a delay in business receipts. Asked for time until the 12th.",
        at: daysAgo(int(2, 5)),
        by: pick(EVENT_BY.note),
        place: c.city
    });
    if (c.overdueDays > 25) {
        out.push({
            id: "ev-promise",
            kind: "promise",
            title: "Promise to pay recorded",
            detail: "Borrower committed to a part payment. Promise is tracked against confirmed payment.",
            at: daysAgo(int(4, 8)),
            by: c.agentName,
            place: c.city,
            amount: Math.round(c.amountDue * 0.4)
        });
    }
    if (c.overdueDays > 45) {
        out.push({
            id: "ev-visit",
            kind: "visit",
            title: "Field visit completed",
            detail: "Check-in verified inside 150 m. Selfie and borrower statement attached to the evidence pack.",
            at: daysAgo(int(3, 7)),
            by: c.agentName,
            place: c.city
        });
    }
    if (c.overdueDays > 60) {
        out.push({
            id: "ev-class",
            kind: "classification",
            title: "Classified at day-end",
            detail: `Overdue days crossed a rule boundary. Class set to ${c.cls} by the IRAC engine.`,
            at: daysAgo(int(1, 3)),
            by: "System",
            ruleVersion: "IRAC-2025.11"
        });
    }
    if (c.status === "Disputed") {
        out.push({
            id: "ev-dispute",
            kind: "dispute",
            title: "Dispute raised · Wrong amount",
            detail: "All nudges paused automatically while the dispute is open. Routed to the branch manager.",
            at: daysAgo(int(1, 4)),
            by: "Borrower",
            place: c.city
        });
    }
    if (c.status === "Payment Pending") {
        out.push({
            id: "ev-pending",
            kind: "payment",
            title: "Payment started · awaiting gateway confirmation",
            detail: "Shown as Pending. The case will not read Paid until the signed confirmation is verified.",
            at: daysAgo(0),
            by: "Borrower",
            amount: Math.round(c.amountDue * 0.3)
        });
    }
    return out.sort((a, b)=>a.at < b.at ? 1 : -1);
}
function paymentsFor(amountDue, status) {
    const out = [];
    const n = int(0, 2);
    for(let i = 0; i < n; i++){
        out.push({
            id: `PAY-${int(100000, 999999)}`,
            amount: Math.round(amountDue * (0.15 + rnd() * 0.3)),
            mode: pick([
                "UPI",
                "Net banking",
                "Card",
                "Payment link"
            ]),
            status: "Paid",
            source: pick([
                "Borrower",
                "Field agent"
            ]),
            at: daysAgo(int(12, 70)),
            gatewayId: `pay_${token(12)}`
        });
    }
    if (status === "Payment Pending") {
        out.push({
            id: `PAY-${int(100000, 999999)}`,
            amount: Math.round(amountDue * 0.3),
            mode: "UPI",
            status: "Pending",
            source: "Borrower",
            at: daysAgo(0),
            gatewayId: `pay_${token(12)}`
        });
    }
    return out;
}
function promisesFor(amountDue, status) {
    const out = [];
    if (rnd() < 0.55) {
        out.push({
            id: `PTP-${int(1000, 9999)}`,
            date: daysAgo(int(4, 18)),
            amount: Math.round(amountDue * 0.35),
            channel: pick([
                "Call",
                "WhatsApp",
                "Field visit",
                "Borrower page"
            ]),
            status: "Broken",
            madeOn: daysAgo(int(20, 30))
        });
    }
    if (rnd() < 0.45) {
        out.push({
            id: `PTP-${int(1000, 9999)}`,
            date: daysAhead(int(2, 12)),
            amount: Math.round(amountDue * 0.4),
            channel: pick([
                "Call",
                "WhatsApp",
                "Borrower page"
            ]),
            status: "Open",
            madeOn: daysAgo(int(1, 5))
        });
    }
    if (status === "Promise Made" && out.length === 0) {
        out.push({
            id: `PTP-${int(1000, 9999)}`,
            date: daysAhead(int(3, 9)),
            amount: Math.round(amountDue * 0.45),
            channel: "Field visit",
            status: "Open",
            madeOn: daysAgo(1)
        });
    }
    return out;
}
function disputesFor(status) {
    if (status !== "Disputed" && rnd() > 0.08) return [];
    const type = pick([
        "Not my loan",
        "Wrong amount",
        "Already paid",
        "Harassment"
    ]);
    const bureau = type === "Not my loan" || rnd() < 0.3;
    const raised = int(1, 9);
    return [
        {
            id: `DSP-${int(1000, 9999)}`,
            type,
            owner: pick([
                "Priya Deshpande",
                "Harish Nair",
                "Sunita Rao"
            ]),
            ownerRole: type === "Harassment" ? "Regional manager" : "Branch manager",
            raisedAt: daysAgo(raised),
            dueAt: daysAhead(int(1, 8)),
            status: "Open",
            bureau
        }
    ];
}
function notesFor(name) {
    const bank = [
        {
            text: `${name.split(" ")[0]} said the salary credit was delayed by the employer and expects it by the 7th. Asked for a callback after 6 pm.`,
            sentiment: "Neutral",
            reason: "Payment timing"
        },
        {
            text: "Borrower is cooperating and has cleared two instalments since the last visit. Prefers WhatsApp in Hindi.",
            sentiment: "Positive",
            reason: "Cooperative"
        },
        {
            text: "Borrower disputes the penal charge and asked for a written breakdown before paying.",
            sentiment: "Negative",
            reason: "Charge dispute"
        },
        {
            text: "Business receipts are slow this quarter. Borrower asked whether a part payment can stop the next stage.",
            sentiment: "Neutral",
            reason: "Cash flow"
        }
    ];
    return Array.from({
        length: int(1, 3)
    }, (_, i)=>{
        const b = pick(bank);
        return {
            id: `NOTE-${int(10000, 99999)}-${i}`,
            at: daysAgo(int(1, 14)),
            by: pick([
                "Rakesh Pawar",
                "Priya Deshpande",
                "Kiran Shetty",
                "Meghna Joshi"
            ]),
            text: b.text,
            sentiment: b.sentiment,
            reason: b.reason
        };
    });
}
function visitsFor(agentName, city, verifiedBias) {
    if (rnd() > 0.45) return [];
    const verified = rnd() < verifiedBias;
    return [
        {
            id: `VIS-${int(10000, 99999)}`,
            at: daysAgo(int(2, 12)),
            agent: agentName,
            distance: verified ? int(8, 120) : int(210, 940),
            verified,
            transcript: "Borrower said the shop had a weak month and two customers delayed payment. She can pay part of the amount by Friday and the rest after the next settlement.",
            language: pick([
                "Hindi",
                "English",
                "Marathi",
                "Kannada",
                "Telugu"
            ]),
            audioSeconds: int(38, 96),
            hash: `0x${token(8)}…${token(4)}`,
            outcome: verified ? "Promise to pay" : "Outside radius"
        }
    ];
}
function historyFor(cls, dpd) {
    const seq = [
        "Standard",
        "SMA-0",
        "SMA-1",
        "SMA-2",
        "Sub-standard",
        "Doubtful D1"
    ];
    const idx = seq.indexOf(cls);
    const end = idx >= 0 ? idx : 5;
    return Array.from({
        length: Math.min(end + 2, 6)
    }, (_, i)=>{
        const step = Math.max(0, end - (Math.min(end + 1, 5) - i));
        const stepCls = seq[Math.min(step, 5)];
        return {
            date: daysAgo((Math.min(end + 1, 5) - i) * 38 + 10),
            cls: stepCls,
            dpd: Math.max(0, Math.round(dpd * (i + 1) / Math.min(end + 2, 6))),
            ruleVersion: i < 2 ? "IRAC-2025.09" : "IRAC-2025.11"
        };
    });
}
function makeCase(i) {
    const cls = weightedClass();
    const [dMin, dMax] = DPD_RANGE[cls];
    const overdueDays = int(dMin, dMax);
    const product = pick(PRODUCTS);
    const loc = pick(CITIES);
    const first = pick(FIRST);
    const last = pick(LAST);
    const name = `${first} ${last}`;
    const agent = agents[i % agents.length];
    const secured = product.secured;
    const guaranteed = rnd() < 0.06;
    const baseScore = SCORE_BASE[cls] + int(-8, 9) - (secured ? 6 : 0) - (guaranteed ? 4 : 0);
    const score = Math.max(4, Math.min(99, baseScore));
    const tier = tierFor(score, cls);
    const principalOut = int(60000, 2400000);
    const duePrincipal = Math.round(principalOut * (0.05 + rnd() * 0.22));
    const dueInterest = Math.round(duePrincipal * (0.12 + rnd() * 0.1));
    const duePenal = Math.round(duePrincipal * (0.01 + rnd() * 0.03));
    const amountDue = duePrincipal + dueInterest + duePenal;
    const status = statusFor(cls);
    const bureauScore = int(520, 845);
    const bureauDate = daysAgo(int(5, 130));
    const bureauStale = (TODAY.getTime() - new Date(bureauDate).getTime()) / 86400000 > 90;
    const cureAmount = Math.round(amountDue * (0.28 + rnd() * 0.18));
    const agentName = agent.name;
    const accountLast4 = String(1000 + i * 37 % 9000).slice(-4);
    const story = cls === "Standard" ? `${first} ${last} is ${overdueDays === 0 ? "due this week" : `${overdueDays} days overdue`} on a ${product.name.toLowerCase()} of ₹${principalOut.toLocaleString("en-IN")}. The last instalment was paid on time. No promise is open.` : `${first} ${last} is ${overdueDays} days overdue (${cls}) on a ${secured ? "secured" : "unsecured"} ${product.name.toLowerCase()}. ₹${amountDue.toLocaleString("en-IN")} is due across principal, interest and penal charges. ${rnd() < 0.5 ? "The last promise was not kept and the borrower has asked for more time." : "The borrower was reached last week and asked for a part-payment option."}`;
    return {
        id: `RCV-${String(24000 + i)}`,
        accountFull: `5041 88${String(10 + i % 89).padStart(2, "0")} ${accountLast4}`,
        accountLast4,
        name,
        initials: `${first[0]}${last[0]}`,
        phone: `+91 ${int(70, 99)}${int(100, 999)} ${int(10000, 99999)}`,
        city: loc.city,
        state: loc.state,
        pin: pick(loc.pins),
        address: `${int(1, 24)}${pick([
            "A",
            "B",
            "C"
        ])}, ${pick(STREETS)}, ${pick(LOCALITIES)}`,
        product: product.name,
        secured,
        guaranteed,
        tier,
        cls,
        defaultFlag: rnd() < 0.22 || cls.startsWith("Doubtful"),
        overdueDays,
        principal: principalOut,
        interest: dueInterest,
        penal: duePenal,
        amountDue,
        score,
        prognosisPct: Math.min(96, Math.max(8, SCORE_BASE[cls] + int(-12, 14))),
        daysToNext: int(2, 21),
        agentId: agent.id,
        agentName,
        lastContact: daysAgo(int(1, 16)),
        nextAction: cls === "SMA-2" ? "Manager review and final notice" : cls === "Sub-standard" || cls.startsWith("Doubtful") || cls === "Loss" ? "Legal pack review" : tier === 1 ? "Field visit today" : tier === 2 ? "Call and confirm promise" : "Digital nudge scheduled",
        status,
        language: rnd() < 0.55 ? "Hindi" : "English",
        bureauScore,
        bureauBand: bureauBand(bureauScore),
        bureauDate,
        bureauStale,
        internalRating: ratingFor(bureauScore + int(-40, 30)),
        externalRating: rnd() < 0.5 ? ratingFor(bureauScore + int(-60, 20)) : "Not rated",
        enquiries: int(0, 8),
        missedEmis: int(0, 6),
        brokenPromises: rnd() < 0.4 ? int(1, 3) : 0,
        sentiment: pick([
            "Neutral",
            "Negative",
            "Positive"
        ]),
        sentimentReason: pick([
            "Cash flow",
            "Job loss",
            "Dispute",
            "Will pay",
            "Medical"
        ]),
        cureAmount,
        cureBy: daysAhead(int(5, 16)),
        clearAmount: amountDue,
        cureLabel: cls === "SMA-2" ? `Pay ₹${cureAmount.toLocaleString("en-IN")} to stay below NPA` : cls.startsWith("Doubtful") || cls === "Sub-standard" || cls === "Loss" ? `Pay ₹${cureAmount.toLocaleString("en-IN")} towards arrears` : `Pay ₹${cureAmount.toLocaleString("en-IN")} to stay in ${cls}`,
        story,
        timeline: timelineFor({
            cls,
            overdueDays,
            agentName,
            city: loc.city,
            amountDue,
            status
        }),
        payments: paymentsFor(amountDue, status),
        promises: promisesFor(amountDue, status),
        disputes: disputesFor(status),
        notes: notesFor(name),
        visits: visitsFor(agentName, loc.city, guaranteed ? 0.8 : 0.68),
        history: historyFor(cls, overdueDays),
        signals: [
            {
                label: "Bureau score",
                value: String(bureauScore),
                source: "CIBIL",
                date: bureauDate,
                tone: bureauStale ? "warn" : bureauScore < 650 ? "risk" : "good"
            },
            {
                label: "Credit enquiries · 90 days",
                value: String(int(0, 8)),
                source: "Bureau report",
                date: daysAgo(int(4, 40))
            },
            {
                label: "Internal rating",
                value: ratingFor(bureauScore),
                source: "Lender rating",
                date: daysAgo(int(10, 90))
            },
            {
                label: "Returned payments · 90 days",
                value: String(int(0, 4)),
                source: "Statement",
                date: daysAgo(int(2, 20)),
                tone: "warn"
            },
            {
                label: "Salary regularity",
                value: pick([
                    "Regular",
                    "Irregular",
                    "No salary credit"
                ]),
                source: "Statement",
                date: daysAgo(int(2, 20))
            },
            {
                label: "Average balance vs EMI",
                value: `${(rnd() * 3 + 0.3).toFixed(1)}×`,
                source: "Statement",
                date: daysAgo(int(2, 20))
            }
        ],
        consent: {
            purpose: "Credit assessment and collections",
            date: daysAgo(int(20, 120)),
            expiry: daysAhead(int(60, 240)),
            reference: `CS-${int(100000, 999999)}`
        },
        doNotContact: rnd() < 0.08 ? [
            "SMS"
        ] : [],
        preferredTime: pick([
            "10:00–12:00",
            "12:00–15:00",
            "17:00–19:00"
        ]),
        preferredPlace: pick([
            "Home",
            "Office",
            "Phone only"
        ])
    };
}
const cases = Array.from({
    length: 300
}, (_, i)=>makeCase(i));
for (const c of cases){
    const a = agents.find((x)=>x.id === c.agentId);
    if (a) a.open += 1;
}
const portfolio = {
    cases: cases.length,
    outstanding: cases.reduce((s, c)=>s + c.amountDue, 0),
    atRisk: cases.filter((c)=>c.cls === "SMA-1" || c.cls === "SMA-2" || c.cls.startsWith("Doubtful") || c.cls === "Sub-standard" || c.cls === "Loss").reduce((s, c)=>s + c.amountDue, 0),
    due: cases.reduce((s, c)=>s + c.amountDue, 0),
    npa: cases.filter((c)=>[
            "Sub-standard",
            "Doubtful D1",
            "Doubtful D2",
            "Doubtful D3",
            "Loss"
        ].includes(c.cls)),
    sma2: cases.filter((c)=>c.cls === "SMA-2"),
    brokenPromises: cases.reduce((s, c)=>s + c.promises.filter((p)=>p.status === "Broken").length, 0),
    openDisputes: cases.reduce((s, c)=>s + c.disputes.filter((d)=>d.status === "Open").length, 0),
    unverified: cases.reduce((s, c)=>s + c.visits.filter((v)=>!v.verified).length, 0),
    hardship: cases.filter((c)=>c.sentimentReason === "Job loss" || c.sentimentReason === "Medical").length
};
const classBuckets = [
    "Standard",
    "SMA-0",
    "SMA-1",
    "SMA-2",
    "Sub-standard",
    "Doubtful D1",
    "Doubtful D2",
    "Doubtful D3",
    "Loss"
].map((cls)=>{
    const rows = cases.filter((c)=>c.cls === cls);
    const outstanding = rows.reduce((s, c)=>s + c.amountDue, 0);
    const rate = cls === "Standard" ? 0.004 : cls === "Sub-standard" ? 0.2 : cls === "Doubtful D1" ? 0.3 : cls === "Doubtful D2" ? 0.45 : cls === "Doubtful D3" ? 0.7 : cls === "Loss" ? 1 : 0.02;
    return {
        cls,
        count: rows.length,
        outstanding,
        provision: Math.round(outstanding * rate)
    };
});
const totalProvision = classBuckets.reduce((s, b)=>s + b.provision, 0);
const collectionTrend = [
    {
        week: "W1",
        actual: 68.2,
        target: 72
    },
    {
        week: "W2",
        actual: 69.8,
        target: 72
    },
    {
        week: "W3",
        actual: 71.4,
        target: 72
    },
    {
        week: "W4",
        actual: 70.1,
        target: 72
    },
    {
        week: "W5",
        actual: 73.6,
        target: 73
    },
    {
        week: "W6",
        actual: 74.9,
        target: 73
    },
    {
        week: "W7",
        actual: 76.2,
        target: 74
    },
    {
        week: "W8",
        actual: 75.4,
        target: 74
    },
    {
        week: "W9",
        actual: 77.8,
        target: 75
    },
    {
        week: "W10",
        actual: 79.1,
        target: 75
    },
    {
        week: "W11",
        actual: 78.3,
        target: 76
    },
    {
        week: "W12",
        actual: 80.6,
        target: 76
    }
];
const slippageFan = Array.from({
    length: 31
}, (_, day)=>{
    const base = 4.8 + day * 0.34 + Math.sin(day / 3.4) * 0.28;
    return {
        day,
        expected: Number(base.toFixed(2)),
        low: Number((base - (1.1 + day * 0.055)).toFixed(2)),
        high: Number((base + (1.2 + day * 0.07)).toFixed(2))
    };
});
const preventedSlippage = Array.from({
    length: 12
}, (_, i)=>({
        week: `W${i + 1}`,
        accounts: Math.round(38 + i * 7 + Math.sin(i) * 9),
        avoided: Math.round((2.6 + i * 0.42 + Math.sin(i / 2) * 0.4) * 10000000)
    }));
const npaTrend = Array.from({
    length: 12
}, (_, i)=>({
        month: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec"
        ][i],
        gross: Number((4.9 - i * 0.11 + Math.sin(i / 2) * 0.12).toFixed(2)),
        sub: Number((2.3 - i * 0.05 + Math.sin(i / 3) * 0.08).toFixed(2)),
        doubtful: Number((1.9 - i * 0.04 + Math.cos(i / 2) * 0.06).toFixed(2)),
        loss: Number((0.7 - i * 0.02 + Math.sin(i / 4) * 0.03).toFixed(2))
    }));
const costWaterfall = [
    {
        label: "Agent time",
        value: 1420000,
        color: "#0a7e72"
    },
    {
        label: "Travel",
        value: 610000,
        color: "#00a878"
    },
    {
        label: "Messaging",
        value: 240000,
        color: "#0284c7"
    },
    {
        label: "Other",
        value: 180000,
        color: "#5b7594"
    }
];
const channelEffect = [
    {
        channel: "Field",
        recovered: 18200000,
        spend: 2450000,
        rate: 7.4
    },
    {
        channel: "Digital first",
        recovered: 11400000,
        spend: 940000,
        rate: 12.1
    },
    {
        channel: "Digital self-cure",
        recovered: 6800000,
        spend: 320000,
        rate: 21.3
    }
];
const deliveryFunnel = [
    {
        label: "Sent",
        value: 18420
    },
    {
        label: "Delivered",
        value: 17810
    },
    {
        label: "Opened",
        value: 12140
    },
    {
        label: "Link clicked",
        value: 6120
    },
    {
        label: "Paid",
        value: 2410
    }
];
const ageingMatrix = [
    {
        cls: "Standard",
        bands: [
            4,
            2,
            1,
            0,
            0
        ]
    },
    {
        cls: "SMA-0",
        bands: [
            31,
            24,
            12,
            6,
            2
        ]
    },
    {
        cls: "SMA-1",
        bands: [
            9,
            28,
            19,
            8,
            3
        ]
    },
    {
        cls: "SMA-2",
        bands: [
            3,
            12,
            27,
            9,
            4
        ]
    },
    {
        cls: "Sub-standard",
        bands: [
            1,
            4,
            13,
            18,
            6
        ]
    },
    {
        cls: "Doubtful D1",
        bands: [
            0,
            2,
            5,
            9,
            5
        ]
    },
    {
        cls: "Doubtful D2",
        bands: [
            0,
            1,
            2,
            5,
            7
        ]
    },
    {
        cls: "Doubtful D3",
        bands: [
            0,
            0,
            1,
            2,
            4
        ]
    },
    {
        cls: "Loss",
        bands: [
            0,
            0,
            0,
            1,
            3
        ]
    }
];
const ageingBands = [
    "0–30",
    "31–60",
    "61–90",
    "91–180",
    "180+"
];
const migrationFlows = [
    {
        from: "Standard",
        to: "SMA-0",
        count: 42,
        amount: 31200000
    },
    {
        from: "SMA-0",
        to: "SMA-1",
        count: 28,
        amount: 24100000
    },
    {
        from: "SMA-1",
        to: "SMA-2",
        count: 19,
        amount: 18600000
    },
    {
        from: "SMA-2",
        to: "Sub-standard",
        count: 11,
        amount: 12400000
    },
    {
        from: "SMA-2",
        to: "SMA-1",
        count: 9,
        amount: 6400000
    },
    {
        from: "SMA-1",
        to: "Standard",
        count: 14,
        amount: 7100000
    },
    {
        from: "SMA-0",
        to: "Standard",
        count: 23,
        amount: 9800000
    },
    {
        from: "Sub-standard",
        to: "Standard",
        count: 4,
        amount: 2900000
    }
];
const sentimentStates = [
    {
        state: "Maharashtra",
        x: 118,
        y: 268,
        notes: 4820,
        label: "Cooperative",
        tone: "positive",
        trend: 6
    },
    {
        state: "Karnataka",
        x: 152,
        y: 340,
        notes: 3110,
        label: "Neutral",
        tone: "neutral",
        trend: 1
    },
    {
        state: "Telangana",
        x: 178,
        y: 304,
        notes: 2260,
        label: "Strained",
        tone: "negative",
        trend: -4
    },
    {
        state: "Gujarat",
        x: 92,
        y: 238,
        notes: 1840,
        label: "Cooperative",
        tone: "positive",
        trend: 4
    },
    {
        state: "Delhi",
        x: 148,
        y: 176,
        notes: 2120,
        label: "Neutral",
        tone: "neutral",
        trend: 0
    },
    {
        state: "Tamil Nadu",
        x: 176,
        y: 388,
        notes: 1540,
        label: "Cooperative",
        tone: "positive",
        trend: 3
    },
    {
        state: "Uttar Pradesh",
        x: 188,
        y: 208,
        notes: 980,
        label: "Not enough data",
        tone: "unknown",
        trend: 0
    },
    {
        state: "West Bengal",
        x: 262,
        y: 236,
        notes: 760,
        label: "Not enough data",
        tone: "unknown",
        trend: 0
    },
    {
        state: "Rajasthan",
        x: 116,
        y: 200,
        notes: 890,
        label: "Not enough data",
        tone: "unknown",
        trend: 0
    },
    {
        state: "Kerala",
        x: 162,
        y: 410,
        notes: 620,
        label: "Not enough data",
        tone: "unknown",
        trend: 0
    }
];
const citySentiment = [
    {
        city: "Mumbai",
        notes: 2140,
        label: "Cooperative",
        tone: "positive"
    },
    {
        city: "Pune",
        notes: 1680,
        label: "Cooperative",
        tone: "positive"
    },
    {
        city: "Nagpur",
        notes: 640,
        label: "Neutral",
        tone: "neutral"
    },
    {
        city: "Bengaluru",
        notes: 1920,
        label: "Neutral",
        tone: "neutral"
    },
    {
        city: "Hyderabad",
        notes: 1280,
        label: "Strained",
        tone: "negative"
    }
];
const auditEntries = Array.from({
    length: 14
}, (_, i)=>({
        id: `AUD-${88410 - i}`,
        at: daysAgo(i * 0.4 + 0.1),
        actor: pick([
            "Priya Deshpande",
            "Rakesh Pawar",
            "System",
            "Anjali Menon",
            "Sunita Rao"
        ]),
        action: pick([
            "Score override approved",
            "Promise recorded",
            "Payment confirmed",
            "Case reassigned",
            "Nudge blocked by gate",
            "Visit verified",
            "Class snapshot written",
            "Configuration proposed"
        ]),
        caseId: cases[int(0, 299)].id,
        city: pick([
            "Mumbai",
            "Pune",
            "Nagpur",
            "Bengaluru",
            "Hyderabad"
        ]),
        rule: "IRAC-2025.11",
        hash: `0x${token(12)}`,
        prev: `0x${token(12)}`
    }));
const leaderboard = agents.map((a)=>({
        agent: a,
        composite: Math.round(a.verifiedVisits * 0.3 + a.promisesKept * 0.28 + (100 - a.complaints * 9) * 0.22 + a.conduct * 0.2)
    })).sort((a, b)=>b.composite - a.composite);
const notifications = [
    {
        id: 1,
        title: "12 SMA-2 cases need manager review",
        detail: "Branch: Andheri · due before 18:00",
        tone: "risk",
        at: "8 min ago"
    },
    {
        id: 2,
        title: "Visit outside radius",
        detail: "RCV-24187 · 612 m from address",
        tone: "warn",
        at: "24 min ago"
    },
    {
        id: 3,
        title: "Payment confirmed",
        detail: "₹42,500 · RCV-24012 · gateway verified",
        tone: "good",
        at: "41 min ago"
    },
    {
        id: 4,
        title: "Dispute raised",
        detail: "RCV-24233 · nudges paused",
        tone: "warn",
        at: "1 hr ago"
    }
];
const configTree = [
    {
        group: "Contact and conduct",
        items: [
            {
                key: "contact_window",
                label: "Contact window",
                value: "08:00 – 19:00",
                scope: "Lender",
                version: "v4",
                effective: "01 Nov 2026"
            },
            {
                key: "daily_cap",
                label: "Daily contact cap",
                value: "3 per borrower",
                scope: "Lender",
                version: "v2",
                effective: "01 Oct 2026"
            },
            {
                key: "monthly_cap",
                label: "Monthly contact cap",
                value: "12 per borrower",
                scope: "Lender",
                version: "v2",
                effective: "01 Oct 2026"
            },
            {
                key: "blocked_days",
                label: "Blocked days",
                value: "Public holidays",
                scope: "Portfolio",
                version: "v1",
                effective: "01 Aug 2026"
            }
        ]
    },
    {
        group: "Classification and provisioning",
        items: [
            {
                key: "npa_threshold",
                label: "NPA threshold",
                value: "90 days",
                scope: "Lender",
                version: "v3",
                effective: "28 Nov 2026"
            },
            {
                key: "default_missed_emis",
                label: "Default flag",
                value: "3 missed EMIs",
                scope: "Lender",
                version: "v2",
                effective: "01 Sep 2026"
            },
            {
                key: "lender_type",
                label: "Lender type and layer",
                value: "NBFC · Middle layer",
                scope: "Portfolio",
                version: "v1",
                effective: "01 Apr 2026"
            },
            {
                key: "provision_standard",
                label: "Provision · Standard",
                value: "0.40%",
                scope: "Lender",
                version: "v2",
                effective: "01 Nov 2026"
            },
            {
                key: "provision_sub",
                label: "Provision · Sub-standard",
                value: "10%",
                scope: "Lender",
                version: "v2",
                effective: "01 Nov 2026"
            }
        ]
    },
    {
        group: "Scoring and allocation",
        items: [
            {
                key: "weight_overdue",
                label: "Weight · Overdue days",
                value: "22",
                scope: "Portfolio",
                version: "v5",
                effective: "15 Nov 2026"
            },
            {
                key: "weight_collateral",
                label: "Weight · Collateral",
                value: "14",
                scope: "Portfolio",
                version: "v5",
                effective: "15 Nov 2026"
            },
            {
                key: "tier_bands",
                label: "Tier bands",
                value: "70 / 40",
                scope: "Portfolio",
                version: "v3",
                effective: "01 Oct 2026"
            },
            {
                key: "visit_geofence",
                label: "Visit geofence",
                value: "150 m",
                scope: "Region",
                version: "v2",
                effective: "01 Jul 2026"
            },
            {
                key: "stale_days",
                label: "Bureau stale after",
                value: "90 days",
                scope: "Lender",
                version: "v1",
                effective: "01 Apr 2026"
            }
        ]
    },
    {
        group: "Evidence and retention",
        items: [
            {
                key: "selfie_required",
                label: "Selfie on visit",
                value: "Required",
                scope: "Lender",
                version: "v1",
                effective: "01 Apr 2026"
            },
            {
                key: "audio_retention",
                label: "Audio retention",
                value: "24 months",
                scope: "Lender",
                version: "v2",
                effective: "01 Nov 2026"
            },
            {
                key: "selfie_retention",
                label: "Selfie retention",
                value: "24 months",
                scope: "Lender",
                version: "v2",
                effective: "01 Nov 2026"
            },
            {
                key: "event_retention",
                label: "Case event retention",
                value: "8 years",
                scope: "Lender",
                version: "v1",
                effective: "01 Apr 2026"
            }
        ]
    }
];
const approvals = [
    {
        id: "CFG-1042",
        title: "Weight · Broken promises 12 → 15",
        proposer: "Anjali Menon",
        reason: "Broken promises are the strongest leading signal in the West region this quarter.",
        before: "12",
        after: "15",
        impact: "412 cases change score · 38 change tier · field workload +4.2%",
        submitted: "2 hrs ago"
    },
    {
        id: "CFG-1041",
        title: "Contact cap · Month 12 → 10",
        proposer: "Rajat Bansal",
        reason: "Align with the revised board-approved recovery policy for the South region.",
        before: "12",
        after: "10",
        impact: "1,840 messages rescheduled · no case outcome change expected",
        submitted: "Yesterday"
    }
];
const modelVersions = [
    {
        version: "v5.2",
        status: "Champion",
        auc: 0.812,
        lift: 3.4,
        date: "15 Nov 2026",
        approver: "Anjali Menon"
    },
    {
        version: "v5.3-rc",
        status: "Challenger",
        auc: 0.827,
        lift: 3.7,
        date: "28 Nov 2026",
        approver: "Pending"
    },
    {
        version: "v5.1",
        status: "Retired",
        auc: 0.798,
        lift: 3.1,
        date: "02 Aug 2026",
        approver: "Anjali Menon"
    }
];
const disputeQueue = cases.flatMap((c)=>c.disputes.map((d)=>({
            ...d,
            caseId: c.id,
            borrower: c.name,
            city: c.city,
            amount: c.amountDue
        }))).slice(0, 18);
const promiseQueue = cases.flatMap((c)=>c.promises.map((p)=>({
            ...p,
            caseId: c.id,
            borrower: c.name,
            agent: c.agentName,
            city: c.city
        }))).slice(0, 24);
const atRiskList = [
    ...cases
].sort((a, b)=>b.prognosisPct * b.amountDue - a.prognosisPct * a.amountDue).slice(0, 7);
}),
"[project]/lib/format.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CHART_COLORS",
    ()=>CHART_COLORS,
    "CLASS_META",
    ()=>CLASS_META,
    "SEV_COLORS",
    ()=>SEV_COLORS,
    "STATUS_META",
    ()=>STATUS_META,
    "TIER_META",
    ()=>TIER_META,
    "clamp",
    ()=>clamp,
    "classOrder",
    ()=>classOrder,
    "dateShort",
    ()=>dateShort,
    "dateShortNoYear",
    ()=>dateShortNoYear,
    "dateTime",
    ()=>dateTime,
    "daysUntil",
    ()=>daysUntil,
    "initialsOf",
    ()=>initialsOf,
    "inr",
    ()=>inr,
    "inrShort",
    ()=>inrShort,
    "maskAccount",
    ()=>maskAccount,
    "maskAddress",
    ()=>maskAddress,
    "maskBureau",
    ()=>maskBureau,
    "maskName",
    ()=>maskName,
    "maskPhone",
    ()=>maskPhone,
    "pct",
    ()=>pct,
    "plural",
    ()=>plural,
    "relative",
    ()=>relative,
    "timeOnly",
    ()=>timeOnly
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fixtures$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/fixtures.ts [app-ssr] (ecmascript)");
;
const CHART_COLORS = [
    "#0a7e72",
    "#00a878",
    "#d98a15",
    "#0284c7",
    "#1a3a63",
    "#e0705a",
    "#5b7594",
    "#8e1b3a"
];
const SEV_COLORS = [
    "#009b72",
    "#c99a1e",
    "#e0705a",
    "#c42b4a",
    "#8e1b3a",
    "#661131",
    "#2b0a1a"
];
const CLASS_META = {
    Standard: {
        color: "#14a37f",
        tint: "#d7f2e8",
        short: "Standard",
        sev: 0,
        rule: "No amount overdue at day-end."
    },
    "SMA-0": {
        color: "#c9b02e",
        tint: "#f7ebc8",
        short: "SMA-0",
        sev: 1,
        rule: "1–30 days overdue at day-end. Set by RBI rules, not by the score."
    },
    "SMA-1": {
        color: "#e0708a",
        tint: "#fbe4ea",
        short: "SMA-1",
        sev: 2,
        rule: "31–60 days overdue at day-end. Set by RBI rules, not by the score."
    },
    "SMA-2": {
        color: "#c42b4a",
        tint: "#f7dbe1",
        short: "SMA-2",
        sev: 3,
        rule: "61–90 days overdue at day-end. Set by RBI rules, not by the score."
    },
    "Sub-standard": {
        color: "#8e1b3a",
        tint: "#f0d9df",
        short: "Sub-standard",
        sev: 4,
        rule: "More than 90 days overdue, and NPA for 12 months or less."
    },
    "Doubtful D1": {
        color: "#661131",
        tint: "#ecd9df",
        short: "Doubtful D1",
        sev: 5,
        rule: "Sub-standard for 12 months. Doubtful, up to 1 year."
    },
    "Doubtful D2": {
        color: "#4a0d26",
        tint: "#e7d5dc",
        short: "Doubtful D2",
        sev: 5,
        rule: "Doubtful for 1–3 years."
    },
    "Doubtful D3": {
        color: "#3a0a1e",
        tint: "#e2d0d8",
        short: "Doubtful D3",
        sev: 5,
        rule: "Doubtful for more than 3 years."
    },
    Loss: {
        color: "#2b0a1a",
        tint: "#dccbd2",
        short: "Loss",
        sev: 6,
        rule: "Loss identified by the lender, auditors or RBI inspection, not fully written off."
    }
};
const TIER_META = {
    1: {
        label: "Tier 1 · High",
        short: "Tier 1",
        color: "#c42b4a"
    },
    2: {
        label: "Tier 2 · Medium",
        short: "Tier 2",
        color: "#c99a2e"
    },
    3: {
        label: "Tier 3 · Lower",
        short: "Tier 3",
        color: "#14a37f"
    }
};
const STATUS_META = {
    Open: {
        color: "#4b627d",
        tint: "#e8eff6"
    },
    Active: {
        color: "#0a7e72",
        tint: "#e2f6f3"
    },
    "Promise Made": {
        color: "#0284c7",
        tint: "#e0f2fe"
    },
    "Payment Pending": {
        color: "#9a7418",
        tint: "#fef0d2"
    },
    Paid: {
        color: "#009b72",
        tint: "#d6f5ea"
    },
    Closed: {
        color: "#4b627d",
        tint: "#e8eff6"
    },
    Disputed: {
        color: "#c42b4a",
        tint: "#f7dbe1"
    },
    "Legal Handoff": {
        color: "#8e1b3a",
        tint: "#f0d9df"
    }
};
function inr(value) {
    return `₹${Math.round(value).toLocaleString("en-IN")}`;
}
function inrShort(value) {
    if (Math.abs(value) >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
    if (Math.abs(value) >= 100000) return `₹${(value / 100000).toFixed(1)} L`;
    return inr(value);
}
function pct(value, digits = 1) {
    return `${value.toFixed(digits)}%`;
}
const MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
];
function dateShort(iso) {
    const d = new Date(iso);
    return `${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
function dateShortNoYear(iso) {
    const d = new Date(iso);
    return `${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()]}`;
}
function dateTime(iso) {
    const d = new Date(iso);
    return `${dateShort(iso)}, ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function timeOnly(iso) {
    const d = new Date(iso);
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function relative(iso) {
    const diff = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fixtures$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"].getTime() - new Date(iso).getTime();
    const mins = Math.round(diff / 60000);
    if (mins < 60) return `${Math.max(1, mins)} min ago`;
    const hrs = Math.round(mins / 60);
    if (hrs < 24) return `${hrs} hr${hrs > 1 ? "s" : ""} ago`;
    const days = Math.round(hrs / 24);
    if (days < 30) return `${days} day${days > 1 ? "s" : ""} ago`;
    const months = Math.round(days / 30);
    return `${months} month${months > 1 ? "s" : ""} ago`;
}
function daysUntil(iso) {
    return Math.ceil((new Date(iso).getTime() - __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fixtures$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TODAY"].getTime()) / 86400000);
}
function maskName(c, role) {
    if (role === "l1" || role === "exec") {
        return c.name.split(" ").map((p)=>`${p[0]}.`).join(" ");
    }
    return c.name;
}
function maskAccount(c, role) {
    return role === "l2" ? c.accountFull : `•••• ${c.accountLast4}`;
}
function maskPhone(c, role) {
    if (role === "agent" || role === "l2") return c.phone;
    const digits = c.phone.replace(/\D/g, "");
    return `+91 ••••• ${digits.slice(-4)}`;
}
function maskAddress(c, role) {
    if (role === "agent" || role === "l2") return c.address;
    if (role === "l1") return `${c.city} · ${c.pin}`;
    return c.city;
}
function maskBureau(c, role) {
    return role === "l2" ? String(c.bureauScore) : c.bureauBand;
}
function classOrder(cls) {
    return CLASS_META[cls].sev;
}
function initialsOf(name) {
    return name.split(" ").map((p)=>p[0]).join("").slice(0, 2).toUpperCase();
}
function clamp(v, min, max) {
    return Math.min(max, Math.max(min, v));
}
function plural(n, one, many = `${one}s`) {
    return `${n} ${n === 1 ? one : many}`;
}
}),
"[project]/lib/live-api.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ApiError",
    ()=>ApiError,
    "LIVE_MODE",
    ()=>LIVE_MODE,
    "fetchAllCases",
    ()=>fetchAllCases,
    "liveLogin",
    ()=>liveLogin,
    "liveLogout",
    ()=>liveLogout,
    "liveMe",
    ()=>liveMe,
    "liveRequest",
    ()=>liveRequest
]);
const LIVE_MODE = ("TURBOPACK compile-time value", "live") !== 'prototype';
class ApiError extends Error {
    status;
    constructor(status, message){
        super(message), this.status = status;
    }
}
async function liveRequest(path, options = {}) {
    const response = await fetch('/api/recoveriq' + path, {
        ...options,
        cache: 'no-store',
        credentials: 'same-origin'
    });
    if (!response.ok) {
        let message = `Request failed (${response.status})`;
        try {
            const j = await response.json();
            if (typeof j.detail === 'string') message = j.detail;
        } catch  {}
        throw new ApiError(response.status, message);
    }
    return response.json();
}
const liveLogin = (username, password)=>liveRequest('/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            username,
            password
        })
    });
const liveMe = ()=>liveRequest('/auth/me');
const liveLogout = ()=>liveRequest('/auth/logout', {
        method: 'POST'
    });
async function fetchAllCases(signal) {
    const all = [];
    const limit = 200;
    for(let offset = 0;; offset += limit){
        const page = await liveRequest(`/cases?limit=${limit}&offset=${offset}`, {
            signal
        });
        all.push(...page.items);
        if (page.items.length < limit) return all;
    }
}
}),
"[project]/lib/session.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DEMO",
    ()=>DEMO,
    "NAV",
    ()=>NAV,
    "ROLE_LABEL",
    ()=>ROLE_LABEL,
    "authenticate",
    ()=>authenticate,
    "endSession",
    ()=>endSession,
    "getSession",
    ()=>getSession,
    "getSessionRole",
    ()=>getSessionRole,
    "landingFor",
    ()=>landingFor,
    "loadAccounts",
    ()=>loadAccounts,
    "loadEvents",
    ()=>loadEvents,
    "logGrant",
    ()=>logGrant,
    "register",
    ()=>register,
    "saveAccounts",
    ()=>saveAccounts,
    "startSession",
    ()=>startSession
]);
const USERS = "rq-users";
const SESSION = "rq-session";
const SESSION_ROLE = "rq-session-role";
const EVENTS = "rq-grants";
const DEMO = {
    agent: {
        email: "agent@demo.recoveriq.in",
        password: "Demo@123"
    },
    l2: {
        email: "l2@demo.recoveriq.in",
        password: "Demo@123"
    },
    l1: {
        email: "l1@demo.recoveriq.in",
        password: "Demo@123"
    },
    exec: {
        email: "exec@demo.recoveriq.in",
        password: "Demo@123"
    },
    banker: {
        email: "l2@demo.recoveriq.in",
        password: "Demo@123"
    },
    borrower: {
        email: "borrower@demo.recoveriq.in",
        password: "Demo@123"
    },
    admin: {
        email: "admin@demo.recoveriq.in",
        password: "Admin@123"
    }
};
const SEED = [
    {
        id: "u-agent",
        name: "Rakesh Pawar",
        email: DEMO.agent.email,
        password: DEMO.agent.password,
        kind: "banker",
        roles: [
            "agent"
        ],
        agentId: "AG-01",
        status: "active",
        created: "2026-12-01",
        demo: true
    },
    {
        id: "u-l2",
        name: "Priya Deshpande",
        email: DEMO.l2.email,
        password: DEMO.l2.password,
        kind: "banker",
        roles: [
            "l2"
        ],
        status: "active",
        created: "2026-12-01",
        demo: true
    },
    {
        id: "u-l1",
        name: "Anjali Menon",
        email: DEMO.l1.email,
        password: DEMO.l1.password,
        kind: "banker",
        roles: [
            "l1"
        ],
        status: "active",
        created: "2026-12-01",
        demo: true
    },
    {
        id: "u-exec",
        name: "Vikram Mehta",
        email: DEMO.exec.email,
        password: DEMO.exec.password,
        kind: "banker",
        roles: [
            "exec"
        ],
        status: "active",
        created: "2026-12-01",
        demo: true
    },
    {
        id: "u-borrower",
        name: "Demo Borrower",
        email: DEMO.borrower.email,
        password: DEMO.borrower.password,
        kind: "borrower",
        roles: [],
        status: "active",
        created: "2026-12-01",
        demo: true
    },
    {
        id: "u-admin",
        name: "Demo Admin",
        email: DEMO.admin.email,
        password: DEMO.admin.password,
        kind: "admin",
        roles: [],
        status: "active",
        created: "2026-12-01",
        demo: true
    },
    {
        id: "u-s1",
        name: "Anita Deshmukh",
        email: "anita@lender.in",
        password: "Demo@123",
        kind: "banker",
        roles: [
            "agent"
        ],
        agentId: "AG-02",
        status: "active",
        created: "2026-12-02"
    },
    {
        id: "u-s2",
        name: "Rohit Menon",
        email: "rohit@lender.in",
        password: "Demo@123",
        kind: "banker",
        roles: [
            "l2"
        ],
        status: "pending",
        created: "2026-12-03"
    },
    {
        id: "u-s3",
        name: "Farah Sheikh",
        email: "farah@lender.in",
        password: "Demo@123",
        kind: "banker",
        roles: [
            "l1"
        ],
        status: "pending",
        created: "2026-12-03"
    }
];
function read(key, fallback) {
    try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch  {
        return fallback;
    }
}
function write(key, value) {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch  {}
}
function loadAccounts() {
    const stored = read(USERS, null);
    if (!stored) {
        write(USERS, SEED);
        return SEED;
    }
    // Ensure role-specific demo accounts exist and migrate away from legacy shared multi-role demo user
    let changed = false;
    const filtered = stored.filter((a)=>{
        if (a.id === "u-banker") {
            changed = true;
            return false;
        }
        return true;
    });
    for (const s of SEED){
        if (s.demo && !filtered.some((a)=>a.id === s.id)) {
            filtered.unshift(s);
            changed = true;
        }
    }
    if (changed) write(USERS, filtered);
    return filtered;
}
function saveAccounts(list) {
    write(USERS, list);
}
function loadEvents() {
    return read(EVENTS, []);
}
function logGrant(by, text) {
    const list = [
        {
            at: new Date().toISOString(),
            by,
            text
        },
        ...loadEvents()
    ].slice(0, 40);
    write(EVENTS, list);
}
function authenticate(email, password, requiredRole) {
    const account = loadAccounts().find((a)=>a.email.toLowerCase() === email.trim().toLowerCase());
    if (!account || account.password !== password) {
        return {
            ok: false,
            error: "Email or password is not correct.",
            errorKey: "auth.err.badCreds"
        };
    }
    if (account.status === "pending") {
        return {
            ok: false,
            error: "Your access request is waiting for admin approval.",
            errorKey: "auth.err.pending"
        };
    }
    if (account.status === "rejected") {
        return {
            ok: false,
            error: "Your access request was declined. Contact your admin.",
            errorKey: "auth.err.rejected"
        };
    }
    if (account.status === "disabled") {
        return {
            ok: false,
            error: "This account is disabled. Contact your admin.",
            errorKey: "auth.err.disabled"
        };
    }
    if (requiredRole && account.kind === "banker" && !account.roles.includes(requiredRole)) {
        const assigned = account.roles.map((r)=>ROLE_LABEL[r]).join(", ");
        return {
            ok: false,
            error: `This account is assigned to ${assigned}, not ${ROLE_LABEL[requiredRole]}.`,
            errorKey: "auth.err.wrongRole",
            errorVars: {
                assigned,
                requested: ROLE_LABEL[requiredRole]
            }
        };
    }
    return {
        ok: true,
        account
    };
}
function startSession(account, activeRole) {
    write(SESSION, account.id);
    const chosenRole = account.kind === "banker" ? activeRole && account.roles.includes(activeRole) ? activeRole : account.roles[0] : undefined;
    if (chosenRole) {
        write(SESSION_ROLE, chosenRole);
        write("rq-role", chosenRole);
    } else {
        try {
            window.localStorage.removeItem(SESSION_ROLE);
        } catch  {}
    }
    logGrant(account.email, chosenRole ? `Signed in as ${ROLE_LABEL[chosenRole]}` : "Signed in");
}
function getSession() {
    const id = read(SESSION, null);
    if (!id) return null;
    return loadAccounts().find((a)=>a.id === id && a.status === "active") ?? null;
}
function getSessionRole() {
    const r = read(SESSION_ROLE, null);
    return r && [
        "agent",
        "l2",
        "l1",
        "exec"
    ].includes(r) ? r : null;
}
function endSession() {
    try {
        window.localStorage.removeItem(SESSION);
        window.localStorage.removeItem(SESSION_ROLE);
    } catch  {}
}
function landingFor(account, role) {
    if (account.kind === "borrower") return "/borrower";
    if (account.kind === "admin") return "/admin";
    const r = role ?? account.roles[0];
    return r === "agent" ? "/agent" : "/dashboard";
}
function register(input) {
    const list = loadAccounts();
    if (list.some((a)=>a.email.toLowerCase() === input.email.trim().toLowerCase())) {
        return {
            ok: false,
            error: "An account with this email already exists.",
            errorKey: "auth.err.exists"
        };
    }
    const status = input.kind === "borrower" ? "active" : "pending";
    list.push({
        id: "u-" + Math.random().toString(36).slice(2, 8),
        name: input.name.trim(),
        email: input.email.trim(),
        password: input.password,
        kind: input.kind,
        roles: input.kind === "banker" ? [
            input.role ?? "agent"
        ] : [],
        agentId: input.kind === "banker" && (input.role ?? "agent") === "agent" ? "AG-01" : undefined,
        status,
        created: new Date().toISOString().slice(0, 10)
    });
    saveAccounts(list);
    logGrant(input.email, status === "pending" ? `Requested ${ROLE_LABEL[input.role ?? "agent"]} access` : "Registered as borrower");
    return {
        ok: true,
        status
    };
}
const ROLE_LABEL = {
    agent: "Field Agent",
    l2: "Level-2 Manager",
    l1: "Level-1 Manager",
    exec: "Executive"
};
const NAV = [
    {
        href: "/dashboard",
        label: "Command center",
        roles: [
            "l2",
            "l1",
            "exec"
        ]
    },
    {
        href: "/agent",
        label: "Field worklist",
        roles: [
            "agent"
        ]
    },
    {
        href: "/cases",
        label: "Cases",
        roles: [
            "agent",
            "l2",
            "l1",
            "exec"
        ]
    },
    {
        href: "/intake",
        label: "Case intake",
        roles: [
            "l2"
        ]
    },
    {
        href: "/allocation",
        label: "Allocation",
        roles: [
            "l2",
            "l1"
        ]
    },
    {
        href: "/visits",
        label: "Visit review",
        roles: [
            "l2",
            "l1"
        ]
    },
    {
        href: "/promises",
        label: "Promises & disputes",
        roles: [
            "agent",
            "l2",
            "l1"
        ]
    },
    {
        href: "/payments",
        label: "Payments",
        roles: [
            "agent",
            "l2"
        ]
    },
    {
        href: "/communications",
        label: "Communications",
        roles: [
            "l2",
            "l1"
        ]
    },
    {
        href: "/irac",
        label: "IRAC monitor",
        roles: [
            "l1",
            "exec"
        ]
    },
    {
        href: "/compliance",
        label: "Compliance hub",
        roles: [
            "l1",
            "exec"
        ]
    },
    {
        href: "/leaderboard",
        label: "Leaderboard",
        roles: [
            "l2",
            "l1",
            "exec"
        ]
    },
    {
        href: "/models",
        label: "Model governance",
        roles: [
            "l1",
            "exec"
        ]
    },
    {
        href: "/config",
        label: "Rules & config",
        roles: [
            "l1",
            "exec"
        ]
    },
    {
        href: "/simulation",
        label: "Simulation lab",
        roles: [
            "exec"
        ]
    },
    {
        href: "/audit",
        label: "Audit trail",
        roles: [
            "agent",
            "l2",
            "l1",
            "exec"
        ]
    }
];
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__12wffg-zpjnw2._.js.map