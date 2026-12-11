(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/providers.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppProviders",
    ()=>AppProviders,
    "useApp",
    ()=>useApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TriangleAlert$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as TriangleAlert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/i18n.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
function resolveTheme(stored) {
    if (stored === "light") return "light";
    if (stored === "dark") return "dark";
    if (stored === "system") {
        return ("TURBOPACK compile-time value", "object") !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return "light";
}
const AppContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function AppProviders({ children }) {
    _s();
    const [theme, setThemeState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("light");
    const [lang, setLangState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("en");
    const [role, setRoleState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("exec");
    const [simulation, setSimulationState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [toasts, setToasts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const idRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(1);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppProviders.useEffect": ()=>{
            const storedTheme = window.localStorage.getItem("rq-theme");
            const initialTheme = resolveTheme(storedTheme);
            setThemeState(initialTheme);
            document.documentElement.dataset.theme = initialTheme;
            const storedLang = window.localStorage.getItem("rq-lang");
            if (storedLang === "en" || storedLang === "hi") setLangState(storedLang);
            const storedRole = window.localStorage.getItem("rq-role");
            if (storedRole && [
                "agent",
                "l2",
                "l1",
                "exec"
            ].includes(storedRole)) setRoleState(storedRole);
        }
    }["AppProviders.useEffect"], []);
    const setTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProviders.useCallback[setTheme]": (next)=>{
            setThemeState(next);
            const resolved = next === "system" ? resolveTheme("system") : next;
            document.documentElement.dataset.theme = resolved;
            window.localStorage.setItem("rq-theme", next);
        }
    }["AppProviders.useCallback[setTheme]"], []);
    const toggleTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProviders.useCallback[toggleTheme]": ()=>{
            setTheme(theme === "light" ? "dark" : theme === "dark" ? "system" : "light");
        }
    }["AppProviders.useCallback[toggleTheme]"], [
        theme,
        setTheme
    ]);
    const setLang = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProviders.useCallback[setLang]": (next)=>{
            setLangState(next);
            window.localStorage.setItem("rq-lang", next);
            document.documentElement.lang = next;
        }
    }["AppProviders.useCallback[setLang]"], []);
    const setRole = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProviders.useCallback[setRole]": (next)=>{
            setRoleState(next);
            window.localStorage.setItem("rq-role", next);
        }
    }["AppProviders.useCallback[setRole]"], []);
    const setSimulation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProviders.useCallback[setSimulation]": (v)=>{
            setSimulationState(v);
            window.localStorage.setItem("rq-simulation", v ? "on" : "off");
        }
    }["AppProviders.useCallback[setSimulation]"], []);
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProviders.useCallback[t]": (key, vars)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["translate"])(lang, key, vars)
    }["AppProviders.useCallback[t]"], [
        lang
    ]);
    const toast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppProviders.useCallback[toast]": (message, tone = "success")=>{
            const id = idRef.current++;
            setToasts({
                "AppProviders.useCallback[toast]": (prev)=>[
                        ...prev,
                        {
                            id,
                            message,
                            tone
                        }
                    ]
            }["AppProviders.useCallback[toast]"]);
            window.setTimeout({
                "AppProviders.useCallback[toast]": ()=>{
                    setToasts({
                        "AppProviders.useCallback[toast]": (prev)=>prev.filter({
                                "AppProviders.useCallback[toast]": (x)=>x.id !== id
                            }["AppProviders.useCallback[toast]"])
                    }["AppProviders.useCallback[toast]"]);
                }
            }["AppProviders.useCallback[toast]"], 4200);
        }
    }["AppProviders.useCallback[toast]"], []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AppProviders.useMemo[value]": ()=>({
                theme,
                setTheme,
                toggleTheme,
                lang,
                setLang,
                t,
                role,
                setRole,
                toast,
                simulation,
                setSimulation
            })
    }["AppProviders.useMemo[value]"], [
        theme,
        setTheme,
        toggleTheme,
        lang,
        setLang,
        t,
        role,
        setRole,
        toast,
        simulation,
        setSimulation
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AppContext.Provider, {
        value: value,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-5 right-5 z-[100] flex w-[340px] flex-col gap-2 no-print",
                children: toasts.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card-raise fade-up flex items-start gap-2.5 px-3.5 py-3",
                        role: "status",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mt-0.5",
                                children: item.tone === "success" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                    size: 16,
                                    style: {
                                        color: "var(--emerald-600)"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/providers.tsx",
                                    lineNumber: 143,
                                    columnNumber: 17
                                }, this) : item.tone === "warn" || item.tone === "error" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TriangleAlert$3e$__["TriangleAlert"], {
                                    size: 16,
                                    style: {
                                        color: item.tone === "error" ? "var(--sev-3)" : "var(--gold-500)"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/providers.tsx",
                                    lineNumber: 145,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
                                    size: 16,
                                    style: {
                                        color: "var(--royal-600)"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/components/providers.tsx",
                                    lineNumber: 147,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/providers.tsx",
                                lineNumber: 141,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "flex-1 text-[12.5px] font-medium leading-snug text-text1",
                                children: item.message
                            }, void 0, false, {
                                fileName: "[project]/components/providers.tsx",
                                lineNumber: 150,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "icon-btn !h-6 !w-6",
                                onClick: ()=>setToasts((prev)=>prev.filter((x)=>x.id !== item.id)),
                                "aria-label": "Dismiss",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 13
                                }, void 0, false, {
                                    fileName: "[project]/components/providers.tsx",
                                    lineNumber: 156,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/providers.tsx",
                                lineNumber: 151,
                                columnNumber: 13
                            }, this)
                        ]
                    }, item.id, true, {
                        fileName: "[project]/components/providers.tsx",
                        lineNumber: 136,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/providers.tsx",
                lineNumber: 134,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/providers.tsx",
        lineNumber: 132,
        columnNumber: 5
    }, this);
}
_s(AppProviders, "h5CkU8+DzZpDuC5YB26iZ+dKQ2U=");
_c = AppProviders;
function useApp() {
    _s1();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AppContext);
    if (!ctx) throw new Error("useApp must be used within AppProviders");
    return ctx;
}
_s1(useApp, "/dMy7t63NXD4eYACoT93CePwGrg=");
var _c;
__turbopack_context__.k.register(_c, "AppProviders");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/i18n.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "dictionary",
    ()=>dictionary,
    "translate",
    ()=>translate
]);
const dictionary = {
    "app.tagline": {
        en: "One case. One trail. Full visibility.",
        hi: "एक केस। एक ट्रेल। पूरी जानकारी।"
    },
    "nav.workspace": {
        en: "Workspace",
        hi: "कार्यक्षेत्र"
    },
    "nav.insight": {
        en: "Insight",
        hi: "विश्लेषण"
    },
    "nav.field": {
        en: "Field",
        hi: "फील्ड"
    },
    "nav.admin": {
        en: "Administration",
        hi: "प्रशासन"
    },
    "nav.dashboard": {
        en: "Command Center",
        hi: "कमांड सेंटर"
    },
    "nav.cases": {
        en: "Cases",
        hi: "केस"
    },
    "nav.allocation": {
        en: "Allocation",
        hi: "आवंटन"
    },
    "nav.intake": {
        en: "Case intake",
        hi: "केस इनटेक"
    },
    "nav.agent": {
        en: "Field worklist",
        hi: "फील्ड कार्य सूची"
    },
    "nav.visits": {
        en: "Visit review",
        hi: "विज़िट समीक्षा"
    },
    "nav.communications": {
        en: "Communications",
        hi: "संचार"
    },
    "nav.payments": {
        en: "Payments",
        hi: "भुगतान"
    },
    "nav.promises": {
        en: "Promises & disputes",
        hi: "वादे और विवाद"
    },
    "nav.irac": {
        en: "IRAC monitor",
        hi: "IRAC मॉनिटर"
    },
    "nav.leaderboard": {
        en: "Leaderboard",
        hi: "लीडरबोर्ड"
    },
    "nav.compliance": {
        en: "Compliance hub",
        hi: "अनुपालन हब"
    },
    "nav.audit": {
        en: "Audit trail",
        hi: "ऑडिट ट्रेल"
    },
    "nav.models": {
        en: "Model governance",
        hi: "मॉडल गवर्नेंस"
    },
    "nav.config": {
        en: "Configuration",
        hi: "कॉन्फ़िगरेशन"
    },
    "nav.simulation": {
        en: "Simulation Lab",
        hi: "सिमुलेशन लैब"
    },
    "nav.borrower": {
        en: "Borrower page",
        hi: "उधारकर्ता पेज"
    },
    "top.search": {
        en: "Search cases, accounts, pin codes",
        hi: "केस, खाते, पिन कोड खोजें"
    },
    "top.scope": {
        en: "Portfolio · All regions",
        hi: "पोर्टफोलियो · सभी क्षेत्र"
    },
    "top.theme": {
        en: "Theme",
        hi: "थीम"
    },
    "top.notifications": {
        en: "Notifications",
        hi: "सूचनाएँ"
    },
    "top.live": {
        en: "Live",
        hi: "लाइव"
    },
    "top.role": {
        en: "View as",
        hi: "इस रूप में देखें"
    },
    "top.signout": {
        en: "Sign out",
        hi: "साइन आउट"
    },
    "top.profile": {
        en: "Profile and preferences",
        hi: "प्रोफ़ाइल और प्राथमिकताएँ"
    },
    "role.exec": {
        en: "Executive",
        hi: "कार्यकारी"
    },
    "role.l1": {
        en: "Level-1 Manager",
        hi: "स्तर-1 प्रबंधक"
    },
    "role.l2": {
        en: "Level-2 Manager",
        hi: "स्तर-2 प्रबंधक"
    },
    "role.agent": {
        en: "Field Agent",
        hi: "फील्ड एजेंट"
    },
    "common.today": {
        en: "Today",
        hi: "आज"
    },
    "common.week": {
        en: "7 days",
        hi: "7 दिन"
    },
    "common.month": {
        en: "30 days",
        hi: "30 दिन"
    },
    "common.quarter": {
        en: "Quarter",
        hi: "तिमाही"
    },
    "common.custom": {
        en: "Custom",
        hi: "कस्टम"
    },
    "common.all": {
        en: "All",
        hi: "सभी"
    },
    "common.viewAll": {
        en: "View all",
        hi: "सभी देखें"
    },
    "common.export": {
        en: "Export",
        hi: "निर्यात"
    },
    "common.filters": {
        en: "Filters",
        hi: "फ़िल्टर"
    },
    "common.savedViews": {
        en: "Saved views",
        hi: "सहेजे गए दृश्य"
    },
    "common.columns": {
        en: "Columns",
        hi: "कॉलम"
    },
    "common.density": {
        en: "Density",
        hi: "घनत्व"
    },
    "common.copyLink": {
        en: "Copy link to this view",
        hi: "इस दृश्य का लिंक कॉपी करें"
    },
    "common.apply": {
        en: "Apply",
        hi: "लागू करें"
    },
    "common.cancel": {
        en: "Cancel",
        hi: "रद्द करें"
    },
    "common.confirm": {
        en: "Confirm",
        hi: "पुष्टि करें"
    },
    "common.submit": {
        en: "Submit",
        hi: "सबमिट करें"
    },
    "common.reason": {
        en: "Reason",
        hi: "कारण"
    },
    "common.required": {
        en: "Required",
        hi: "आवश्यक"
    },
    "common.loading": {
        en: "Loading",
        hi: "लोड हो रहा है"
    },
    "common.noData": {
        en: "Nothing here yet",
        hi: "अभी यहाँ कुछ नहीं है"
    },
    "common.search": {
        en: "Search",
        hi: "खोजें"
    },
    "common.actions": {
        en: "Actions",
        hi: "क्रियाएँ"
    },
    "common.back": {
        en: "Back",
        hi: "वापस"
    },
    "common.next": {
        en: "Next",
        hi: "आगे"
    },
    "common.previous": {
        en: "Previous",
        hi: "पिछला"
    },
    "common.done": {
        en: "Done",
        hi: "पूर्ण"
    },
    "common.status": {
        en: "Status",
        hi: "स्थिति"
    },
    "common.amount": {
        en: "Amount",
        hi: "राशि"
    },
    "common.due": {
        en: "Due",
        hi: "बकाया"
    },
    "common.overdue": {
        en: "Overdue",
        hi: "बकाया"
    },
    "common.score": {
        en: "Risk score",
        hi: "जोखिम स्कोर"
    },
    "common.tier": {
        en: "Priority tier",
        hi: "प्राथमिकता स्तर"
    },
    "common.class": {
        en: "RBI class",
        hi: "RBI श्रेणी"
    },
    "common.agent": {
        en: "Agent",
        hi: "एजेंट"
    },
    "common.branch": {
        en: "Branch",
        hi: "शाखा"
    },
    "common.city": {
        en: "City",
        hi: "शहर"
    },
    "common.product": {
        en: "Product",
        hi: "उत्पाद"
    },
    "common.name": {
        en: "Borrower",
        hi: "उधारकर्ता"
    },
    "common.account": {
        en: "Loan account",
        hi: "ऋण खाता"
    },
    "common.phone": {
        en: "Phone",
        hi: "फ़ोन"
    },
    "common.address": {
        en: "Address",
        hi: "पता"
    },
    "common.lastContact": {
        en: "Last contact",
        hi: "पिछला संपर्क"
    },
    "common.nextAction": {
        en: "Next action",
        hi: "अगला कदम"
    },
    "common.prognosis": {
        en: "Prognosis",
        hi: "पूर्वानुमान"
    },
    "common.outstanding": {
        en: "Outstanding",
        hi: "बकाया राशि"
    },
    "common.provision": {
        en: "Provision",
        hi: "प्रावधान"
    },
    "common.atRisk": {
        en: "At risk",
        hi: "जोखिम में"
    },
    "common.cases": {
        en: "Cases",
        hi: "केस"
    },
    "common.visits": {
        en: "Visits",
        hi: "विज़िट"
    },
    "common.disputes": {
        en: "Disputes",
        hi: "विवाद"
    },
    "common.payments": {
        en: "Payments",
        hi: "भुगतान"
    },
    "common.promises": {
        en: "Promises",
        hi: "वादे"
    },
    "common.audit": {
        en: "Audit",
        hi: "ऑडिट"
    },
    "common.verified": {
        en: "Verified",
        hi: "सत्यापित"
    },
    "common.unverified": {
        en: "Unverified",
        hi: "असत्यापित"
    },
    "common.success": {
        en: "Success",
        hi: "सफल"
    },
    "common.warning": {
        en: "Warning",
        hi: "चेतावनी"
    },
    "common.high": {
        en: "High",
        hi: "उच्च"
    },
    "common.medium": {
        en: "Medium",
        hi: "मध्यम"
    },
    "common.low": {
        en: "Low",
        hi: "निम्न"
    },
    "common.open": {
        en: "Open",
        hi: "खुला"
    },
    "common.closed": {
        en: "Closed",
        hi: "बंद"
    },
    "common.recovered": {
        en: "Recovered",
        hi: "वसूल हुआ"
    },
    "common.principal": {
        en: "Principal",
        hi: "मूलधन"
    },
    "common.interest": {
        en: "Interest",
        hi: "ब्याज"
    },
    "common.penal": {
        en: "Penal charges",
        hi: "शास्ति शुल्क"
    },
    "common.total": {
        en: "Total",
        hi: "कुल"
    },
    "common.language": {
        en: "Language",
        hi: "भाषा"
    },
    "common.english": {
        en: "English",
        hi: "अंग्रेज़ी"
    },
    "common.hindi": {
        en: "Hindi",
        hi: "हिन्दी"
    },
    "common.notEnough": {
        en: "Not enough data",
        hi: "पर्याप्त डेटा नहीं"
    },
    "dash.title": {
        en: "Executive Command Center",
        hi: "कार्यकारी कमांड सेंटर"
    },
    "dash.subtitle": {
        en: "Where the portfolio could lose money, and what to work today.",
        hi: "पोर्टफोलियो में पैसा कहाँ जोखिम में है, और आज क्या करना है।"
    },
    "dash.lossShield": {
        en: "Loss Shield",
        hi: "लॉस शील्ड"
    },
    "dash.outstandingRisk": {
        en: "Outstanding at risk",
        hi: "जोखिम में बकाया"
    },
    "dash.slippage": {
        en: "Expected NPA slippage · 30 days",
        hi: "अनुमानित NPA स्लिपेज · 30 दिन"
    },
    "dash.prevented": {
        en: "Prevented slippage",
        hi: "रोका गया स्लिपेज"
    },
    "dash.totalProvision": {
        en: "Total provision estimate",
        hi: "कुल प्रावधान अनुमान"
    },
    "dash.forecast": {
        en: "Slippage forecast",
        hi: "स्लिपेज पूर्वानुमान"
    },
    "dash.workAtRisk": {
        en: "Work the at-risk list",
        hi: "जोखिम सूची पर काम करें"
    },
    "dash.collectionRate": {
        en: "Collection rate",
        hi: "वसूली दर"
    },
    "dash.classMix": {
        en: "Ageing and class mix",
        hi: "आयु और श्रेणी मिश्रण"
    },
    "dash.npaTrend": {
        en: "NPA trend",
        hi: "NPA रुझान"
    },
    "dash.cost": {
        en: "Cost per recovery",
        hi: "प्रति वसूली लागत"
    },
    "dash.channel": {
        en: "Channel effectiveness",
        hi: "चैनल प्रभावशीलता"
    },
    "dash.sentiment": {
        en: "Region sentiment",
        hi: "क्षेत्रीय भावना"
    },
    "dash.audit": {
        en: "Audit integrity",
        hi: "ऑडिट अखंडता"
    },
    "dash.model": {
        en: "Model health",
        hi: "मॉडल स्वास्थ्य"
    },
    "cases.title": {
        en: "Cases",
        hi: "केस"
    },
    "cases.subtitle": {
        en: "One shared record per loan account, masked to your role.",
        hi: "प्रत्येक ऋण खाते के लिए एक साझा रिकॉर्ड, आपकी भूमिका के अनुसार सीमित।"
    },
    "cases.needsAction": {
        en: "Needs my action today",
        hi: "आज मेरे कदम की ज़रूरत"
    },
    "cases.sma2": {
        en: "SMA-2 awaiting review",
        hi: "समीक्षा प्रतीक्षित SMA-2"
    },
    "cases.broken": {
        en: "Broken promises",
        hi: "टूटे वादे"
    },
    "cases.unverified": {
        en: "Unverified visits",
        hi: "असत्यापित विज़िट"
    },
    "cases.disputes": {
        en: "Open disputes",
        hi: "खुले विवाद"
    },
    "cases.hardship": {
        en: "Hardship",
        hi: "आर्थिक कठिनाई"
    },
    "cases.npa": {
        en: "NPA",
        hi: "NPA"
    },
    "cases.slip": {
        en: "Predicted to slip in 15 days",
        hi: "15 दिनों में स्लिप होने का अनुमान"
    },
    "case.overview": {
        en: "Overview",
        hi: "अवलोकन"
    },
    "case.timeline": {
        en: "Timeline",
        hi: "टाइमलाइन"
    },
    "case.signals": {
        en: "Signals",
        hi: "संकेत"
    },
    "case.payments": {
        en: "Payments",
        hi: "भुगतान"
    },
    "case.promises": {
        en: "Promises and disputes",
        hi: "वादे और विवाद"
    },
    "case.evidence": {
        en: "Evidence",
        hi: "साक्ष्य"
    },
    "case.notes": {
        en: "Notes",
        hi: "नोट्स"
    },
    "case.preferences": {
        en: "Preferences",
        hi: "प्राथमिकताएँ"
    },
    "case.history": {
        en: "Classification history",
        hi: "श्रेणी इतिहास"
    },
    "case.legal": {
        en: "Legal file",
        hi: "कानूनी फ़ाइल"
    },
    "case.story": {
        en: "Case story",
        hi: "केस कहानी"
    },
    "case.whyTier": {
        en: "Why this tier",
        hi: "यह स्तर क्यों"
    },
    "case.override": {
        en: "Override score",
        hi: "स्कोर बदलें"
    },
    "case.whatIf": {
        en: "What-if",
        hi: "क्या-अगर"
    },
    "case.cure": {
        en: "Cure ladder",
        hi: "भुगतान सीढ़ी"
    },
    "case.nextBest": {
        en: "Next best action",
        hi: "अगला सर्वोत्तम कदम"
    },
    "case.replay": {
        en: "Replay case",
        hi: "केस रीप्ले"
    },
    "case.updated": {
        en: "Updated by Priya at 14:02",
        hi: "प्रिया द्वारा 14:02 पर अपडेट"
    },
    "irac.title": {
        en: "IRAC Monitor",
        hi: "IRAC मॉनिटर"
    },
    "irac.subtitle": {
        en: "Classification and provisioning, computed by rule at day-end.",
        hi: "दिन के अंत में नियमों से गणना की गई श्रेणी और प्रावधान।"
    },
    "irac.dayEnd": {
        en: "Day-end job",
        hi: "दिन-अंत जॉब"
    },
    "irac.runNow": {
        en: "Run now",
        hi: "अभी चलाएँ"
    },
    "irac.distribution": {
        en: "Class distribution",
        hi: "श्रेणी वितरण"
    },
    "irac.migration": {
        en: "Class migration",
        hi: "श्रेणी स्थानांतरण"
    },
    "irac.ageing": {
        en: "Ageing heatmap",
        hi: "आयु हीटमैप"
    },
    "irac.provision": {
        en: "Provision estimate",
        hi: "प्रावधान अनुमान"
    },
    "irac.upgrade": {
        en: "Upgrade tracker",
        hi: "अपग्रेड ट्रैकर"
    },
    "irac.suspense": {
        en: "Interest suspense",
        hi: "ब्याज सस्पेंस"
    },
    "irac.illustration": {
        en: "RBI illustration viewer",
        hi: "RBI उदाहरण व्यूअर"
    },
    "alloc.title": {
        en: "Allocation Board",
        hi: "आवंटन बोर्ड"
    },
    "alloc.subtitle": {
        en: "Right case, right channel, right agent — with the reason shown.",
        hi: "सही केस, सही चैनल, सही एजेंट — कारण के साथ।"
    },
    "alloc.field": {
        en: "Field",
        hi: "फील्ड"
    },
    "alloc.digitalFirst": {
        en: "Digital first",
        hi: "पहले डिजिटल"
    },
    "alloc.selfCure": {
        en: "Digital self-cure",
        hi: "डिजिटल स्व-समाधान"
    },
    "alloc.run": {
        en: "Run allocation",
        hi: "आवंटन चलाएँ"
    },
    "alloc.roster": {
        en: "Agent roster",
        hi: "एजेंट सूची"
    },
    "agent.today": {
        en: "Today",
        hi: "आज"
    },
    "agent.map": {
        en: "Map",
        hi: "मैप"
    },
    "agent.visits": {
        en: "Visits",
        hi: "विज़िट"
    },
    "agent.activity": {
        en: "Activity",
        hi: "गतिविधि"
    },
    "agent.me": {
        en: "Me",
        hi: "मैं"
    },
    "agent.worklist": {
        en: "Your worklist",
        hi: "आपकी कार्य सूची"
    },
    "agent.progress": {
        en: "Cases worked today",
        hi: "आज किए गए केस"
    },
    "pay.title": {
        en: "Payments and reconciliation",
        hi: "भुगतान और मिलान"
    },
    "pay.subtitle": {
        en: "Paid means the gateway confirmed it. Nothing else counts.",
        hi: "भुगतान का अर्थ है गेटवे द्वारा पुष्टि। और कुछ नहीं।"
    },
    "pay.compose": {
        en: "Collect payment",
        hi: "भुगतान लें"
    },
    "pay.appropriation": {
        en: "Appropriation preview",
        hi: "आवंटन पूर्वावलोकन"
    },
    "pay.reconciliation": {
        en: "Reconciliation",
        hi: "मिलान"
    },
    "pay.receipt": {
        en: "Receipt",
        hi: "रसीद"
    },
    "comm.title": {
        en: "Communications Center",
        hi: "संचार केंद्र"
    },
    "comm.subtitle": {
        en: "Every outbound message passes the compliance gate first.",
        hi: "हर आउटबाउंड संदेश पहले अनुपालन गेट से गुजरता है।"
    },
    "comm.compose": {
        en: "Compose",
        hi: "संदेश लिखें"
    },
    "comm.gate": {
        en: "Compliance gate",
        hi: "अनुपालन गेट"
    },
    "comm.budget": {
        en: "Contact budget",
        hi: "संपर्क बजट"
    },
    "comm.delivery": {
        en: "Delivery tracking",
        hi: "डिलीवरी ट्रैकिंग"
    },
    "comm.blocked": {
        en: "Blocked attempts",
        hi: "अवरुद्ध प्रयास"
    },
    "promise.title": {
        en: "Promises and disputes",
        hi: "वादे और विवाद"
    },
    "promise.subtitle": {
        en: "Commitments tracked against confirmed money, disputes against the clock.",
        hi: "वादे पुष्ट भुगतान से, विवाद समय-सीमा से जुड़े।"
    },
    "promise.brokenToday": {
        en: "Broken today",
        hi: "आज टूटे"
    },
    "promise.tracker": {
        en: "Promise tracker",
        hi: "वादा ट्रैकर"
    },
    "promise.escalation": {
        en: "Escalations",
        hi: "एस्केलेशन"
    },
    "promise.hardship": {
        en: "Hardship queue",
        hi: "कठिनाई सूची"
    },
    "promise.disputeQueue": {
        en: "Dispute queue",
        hi: "विवाद सूची"
    },
    "promise.sla": {
        en: "SLA",
        hi: "एसएलए"
    },
    "visit.title": {
        en: "Visit review",
        hi: "विज़िट समीक्षा"
    },
    "visit.subtitle": {
        en: "GPS, time, selfie and the borrower's own voice — one evidence pack.",
        hi: "जीपीएस, समय, सेल्फ़ी और उधारकर्ता की आवाज़ — एक साक्ष्य पैक।"
    },
    "visit.unverified": {
        en: "Unverified visits",
        hi: "असत्यापित विज़िट"
    },
    "visit.evidence": {
        en: "Evidence pack",
        hi: "साक्ष्य पैक"
    },
    "visit.transcript": {
        en: "Transcript and translation",
        hi: "प्रतिलेख और अनुवाद"
    },
    "visit.accept": {
        en: "Accept with reason",
        hi: "कारण के साथ स्वीकारें"
    },
    "visit.reject": {
        en: "Reject with reason",
        hi: "कारण के साथ अस्वीकारें"
    },
    "visit.clarify": {
        en: "Request clarification",
        hi: "स्पष्टीकरण माँगें"
    },
    "comp.title": {
        en: "Compliance Hub",
        hi: "अनुपालन हब"
    },
    "comp.subtitle": {
        en: "Conduct, consent, retention and the legal-ready file.",
        hi: "आचरण, सहमति, प्रतिधारण और कानूनी फ़ाइल।"
    },
    "comp.gateLog": {
        en: "Gate log",
        hi: "गेट लॉग"
    },
    "comp.conduct": {
        en: "Conduct metrics",
        hi: "आचरण मेट्रिक्स"
    },
    "comp.consent": {
        en: "Consent register",
        hi: "सहमति रजिस्टर"
    },
    "comp.retention": {
        en: "Retention and deletion",
        hi: "प्रतिधारण और विलोपन"
    },
    "comp.bureau": {
        en: "Bureau update queue",
        hi: "ब्यूरो अपडेट सूची"
    },
    "comp.security": {
        en: "Security overview",
        hi: "सुरक्षा अवलोकन"
    },
    "comp.legal": {
        en: "Legal-ready case file",
        hi: "कानूनी केस फ़ाइल"
    },
    "audit.title": {
        en: "Audit Trail",
        hi: "ऑडिट ट्रेल"
    },
    "audit.subtitle": {
        en: "Every action, hash-chained. Edits cannot hide.",
        hi: "हर क्रिया, हैश-चेन में। बदलाव छिप नहीं सकते।"
    },
    "audit.verify": {
        en: "Verify chain",
        hi: "चेन सत्यापित करें"
    },
    "audit.root": {
        en: "Daily root hash",
        hi: "दैनिक रूट हैश"
    },
    "audit.intact": {
        en: "Chain intact",
        hi: "चेन अखंड"
    },
    "audit.broken": {
        en: "Chain broken",
        hi: "चेन टूटी"
    },
    "audit.replay": {
        en: "Case replay",
        hi: "केस रीप्ले"
    },
    "model.title": {
        en: "Model Governance",
        hi: "मॉडल गवर्नेंस"
    },
    "model.subtitle": {
        en: "Champion, challenger, lift and drift — nothing goes live without approval.",
        hi: "चैंपियन, चैलेंजर, लिफ्ट और ड्रिफ्ट — स्वीकृति के बिना कुछ लाइव नहीं।"
    },
    "model.champion": {
        en: "Champion",
        hi: "चैंपियन"
    },
    "model.challenger": {
        en: "Challenger",
        hi: "चैलेंजर"
    },
    "model.lift": {
        en: "Lift evidence",
        hi: "लिफ्ट साक्ष्य"
    },
    "model.drift": {
        en: "Drift monitor",
        hi: "ड्रिफ्ट मॉनिटर"
    },
    "model.approve": {
        en: "Approve and schedule",
        hi: "स्वीकृत करें और निर्धारित करें"
    },
    "model.versions": {
        en: "Version history",
        hi: "संस्करण इतिहास"
    },
    "config.title": {
        en: "Configuration",
        hi: "कॉन्फ़िगरेशन"
    },
    "config.subtitle": {
        en: "Rules, weights and thresholds — proposed by one person, approved by another.",
        hi: "नियम, भार और सीमाएँ — एक व्यक्ति प्रस्ताव देता है, दूसरा स्वीकृति।"
    },
    "config.library": {
        en: "Rule Library",
        hi: "नियम पुस्तकालय"
    },
    "config.weights": {
        en: "Weights editor",
        hi: "भार संपादक"
    },
    "config.approvals": {
        en: "Approval inbox",
        hi: "स्वीकृति इनबॉक्स"
    },
    "config.impact": {
        en: "Impact preview",
        hi: "प्रभाव पूर्वावलोकन"
    },
    "config.rollback": {
        en: "Rollback",
        hi: "वापस लें"
    },
    "config.scaleOut": {
        en: "New region or portfolio",
        hi: "नया क्षेत्र या पोर्टफोलियो"
    },
    "sim.title": {
        en: "Simulation Lab",
        hi: "सिमुलेशन लैब"
    },
    "sim.subtitle": {
        en: "An operations workbench for dates, gateways and safeguards.",
        hi: "तारीख़, गेटवे और सुरक्षा उपायों के लिए संचालन कार्यक्षेत्र।"
    },
    "sim.mode": {
        en: "Simulation mode",
        hi: "सिमुलेशन मोड"
    },
    "sim.generator": {
        en: "Data generator",
        hi: "डेटा जनरेटर"
    },
    "sim.date": {
        en: "Date simulation",
        hi: "तारीख़ सिमुलेशन"
    },
    "sim.roles": {
        en: "Role switcher",
        hi: "भूमिका स्विचर"
    },
    "sim.gateway": {
        en: "Gateway and message simulators",
        hi: "गेटवे और संदेश सिमुलेटर"
    },
    "sim.safeguards": {
        en: "Safeguard checks",
        hi: "सुरक्षा जाँच"
    },
    "sim.benchmark": {
        en: "Scale benchmark",
        hi: "स्केल बेंचमार्क"
    },
    "lb.title": {
        en: "Leaderboard",
        hi: "लीडरबोर्ड"
    },
    "lb.subtitle": {
        en: "Conduct and resolution, never collection volume alone.",
        hi: "आचरण और समाधान, केवल वसूली राशि कभी नहीं।"
    },
    "lb.composite": {
        en: "Composite score",
        hi: "समग्र स्कोर"
    },
    "lb.progress": {
        en: "My progress",
        hi: "मेरी प्रगति"
    },
    "intake.title": {
        en: "Case intake",
        hi: "केस इनटेक"
    },
    "intake.subtitle": {
        en: "Upload once. One case per account, every time.",
        hi: "एक बार अपलोड करें। प्रत्येक खाते के लिए एक केस, हर बार।"
    },
    "intake.upload": {
        en: "Upload accounts",
        hi: "खाते अपलोड करें"
    },
    "intake.history": {
        en: "Intake history",
        hi: "इनटेक इतिहास"
    },
    "intake.rejections": {
        en: "Rejection report",
        hi: "अस्वीकृति रिपोर्ट"
    },
    "borrower.title": {
        en: "Your loan",
        hi: "आपका ऋण"
    },
    "borrower.pay": {
        en: "Pay now",
        hi: "अभी भुगतान करें"
    },
    "borrower.promise": {
        en: "Promise to pay",
        hi: "भुगतान का वादा"
    },
    "borrower.callback": {
        en: "Request callback",
        hi: "कॉलबैक का अनुरोध"
    },
    "borrower.dispute": {
        en: "Raise a dispute",
        hi: "विवाद दर्ज करें"
    },
    "borrower.otp": {
        en: "Verify with OTP",
        hi: "OTP से सत्यापित करें"
    },
    "toast.copied": {
        en: "Copied to clipboard",
        hi: "क्लिपबोर्ड पर कॉपी हो गया"
    },
    "toast.saved": {
        en: "Saved",
        hi: "सहेजा गया"
    },
    "toast.blocked": {
        en: "Refused by rule",
        hi: "नियम द्वारा अस्वीकृत"
    },
    "toast.synced": {
        en: "7 items synced",
        hi: "7 आइटम सिंक हुए"
    },
    /* ---------------- landing page ---------------- */ "landing.skip": {
        en: "Skip to content",
        hi: "सामग्री पर जाएँ"
    },
    "landing.brand.aria": {
        en: "RecoverIQ home",
        hi: "RecoverIQ होम"
    },
    "landing.nav.platform": {
        en: "Platform",
        hi: "प्लेटफ़ॉर्म"
    },
    "landing.nav.access": {
        en: "Access control",
        hi: "पहुँच नियंत्रण"
    },
    "landing.nav.compliance": {
        en: "Compliance",
        hi: "अनुपालन"
    },
    "landing.nav.how": {
        en: "How it works",
        hi: "यह कैसे काम करता है"
    },
    "landing.nav.signin": {
        en: "Sign in",
        hi: "साइन इन"
    },
    "landing.nav.book": {
        en: "Try live demo",
        hi: "लाइव डेमो देखें"
    },
    "landing.nav.menu": {
        en: "Open menu",
        hi: "मेनू खोलें"
    },
    "landing.nav.close": {
        en: "Close menu",
        hi: "मेनू बंद करें"
    },
    "landing.theme.label": {
        en: "Theme",
        hi: "थीम"
    },
    "landing.theme.light": {
        en: "Light",
        hi: "लाइट"
    },
    "landing.theme.dark": {
        en: "Dark",
        hi: "डार्क"
    },
    "landing.theme.system": {
        en: "System",
        hi: "सिस्टम"
    },
    "landing.theme.cycle": {
        en: "Theme: {name}. Switch theme.",
        hi: "थीम: {name}। थीम बदलें।"
    },
    "landing.lang.label": {
        en: "Language",
        hi: "भाषा"
    },
    "landing.dots.label": {
        en: "Page sections",
        hi: "पेज अनुभाग"
    },
    "landing.hero.eyebrow": {
        en: "For banks and NBFCs in India",
        hi: "भारत के बैंकों और NBFC के लिए"
    },
    "landing.hero.title": {
        en: "Recover more. Prove every step.",
        hi: "अधिक वसूली करें। हर कदम साबित करें।"
    },
    "landing.hero.support": {
        en: "One shared case for every overdue loan, one trail for every action, and one view for every role.",
        hi: "हर अतिदेय ऋण के लिए एक साझा केस, हर कार्रवाई के लिए एक ट्रेल, और हर भूमिका के लिए एक दृश्य।"
    },
    "landing.hero.explore": {
        en: "Explore the product",
        hi: "उत्पाद देखें"
    },
    "landing.hero.trust1": {
        en: "RBI IRAC classification by rule",
        hi: "RBI IRAC वर्गीकरण नियम से"
    },
    "landing.hero.trust2": {
        en: "Role-based access on every screen",
        hi: "हर स्क्रीन पर भूमिका-आधारित पहुँच"
    },
    "landing.hero.trust3": {
        en: "Payments confirmed by the gateway only",
        hi: "भुगतान केवल गेटवे से पुष्टि"
    },
    "landing.hero.caseLabel": {
        en: "Case RXPL-2024-884417",
        hi: "केस RXPL-2024-884417"
    },
    "landing.hero.story": {
        en: "Loan 4417 is 47 days overdue (SMA-1). Last paid on 3 Oct. Promised ₹5,000 on 20 Nov, not received.",
        hi: "ऋण 4417, 47 दिन अतिदेय (SMA-1)। अंतिम भुगतान 3 अक्टूबर। 20 नवंबर को ₹5,000 का वादा, नहीं मिला।"
    },
    "landing.hero.score": {
        en: "Risk score",
        hi: "जोखिम स्कोर"
    },
    "landing.hero.reason1": {
        en: "No collateral on record",
        hi: "कोई संपार्श्विक दर्ज नहीं"
    },
    "landing.hero.reason2": {
        en: "Bureau score fell 38 points",
        hi: "ब्यूरो स्कोर 38 अंक गिरा"
    },
    "landing.hero.reason3": {
        en: "Two promises broken in 60 days",
        hi: "60 दिनों में दो वादे टूटे"
    },
    "landing.hero.cure": {
        en: "Pay ₹12,400 by 08 Dec to stay in SMA-1",
        hi: "SMA-1 में रहने के लिए 08 दिसंबर तक ₹12,400 दें"
    },
    "landing.hero.payment": {
        en: "Payment confirmed",
        hi: "भुगतान की पुष्टि"
    },
    "landing.hero.ai": {
        en: "AI-assisted",
        hi: "AI-सहायित"
    },
    "landing.hero.visualAlt": {
        en: "Case summary card with risk score, reasons and cure amount",
        hi: "जोखिम स्कोर, कारणों और क्योर राशि वाला केस सारांश कार्ड"
    },
    "landing.problem.eyebrow": {
        en: "The problem",
        hi: "समस्या"
    },
    "landing.problem.heading": {
        en: "Chasing overdue loans on spreadsheets costs you twice.",
        hi: "स्प्रेडशीट पर अतिदेय ऋण का पीछा करना दोगुना महँगा पड़ता है।"
    },
    "landing.problem.1.title": {
        en: "Late updates",
        hi: "देर से अपडेट"
    },
    "landing.problem.1.body": {
        en: "Nobody can prove what an agent actually did.",
        hi: "कोई साबित नहीं कर सकता कि एजेंट ने वास्तव में क्या किया।"
    },
    "landing.problem.2.title": {
        en: "Wrong priorities",
        hi: "गलत प्राथमिकताएँ"
    },
    "landing.problem.2.body": {
        en: "Every defaulter is treated alike, so effort goes to the wrong accounts.",
        hi: "हर चूककर्ता के साथ एक जैसा व्यवहार, इसलिए मेहनत गलत खातों पर जाती है।"
    },
    "landing.problem.3.title": {
        en: "Many versions of the truth",
        hi: "सच के कई संस्करण"
    },
    "landing.problem.3.body": {
        en: "The agent, the call centre and the manager each see a different record.",
        hi: "एजेंट, कॉल सेंटर और प्रबंधक, तीनों अलग रिकॉर्ड देखते हैं।"
    },
    "landing.problem.close": {
        en: "RecoverIQ replaces all three with one case per loan.",
        hi: "RecoverIQ तीनों को हर ऋण के लिए एक केस से बदल देता है।"
    },
    "landing.access.eyebrow": {
        en: "Role-based access",
        hi: "भूमिका-आधारित पहुँच"
    },
    "landing.access.heading": {
        en: "The right access for every role.",
        hi: "हर भूमिका के लिए सही पहुँच।"
    },
    "landing.access.support": {
        en: "Least privilege, enforced in the database and the API, not just hidden in the interface.",
        hi: "न्यूनतम अधिकार, डेटाबेस और API में लागू, केवल इंटरफ़ेस में छिपाया नहीं।"
    },
    "landing.access.choose": {
        en: "Choose a role",
        hi: "भूमिका चुनें"
    },
    "landing.access.scope": {
        en: "Scope",
        hi: "दायरा"
    },
    "landing.access.purpose": {
        en: "Main purpose",
        hi: "मुख्य उद्देश्य"
    },
    "landing.access.can": {
        en: "Can do",
        hi: "कर सकते हैं"
    },
    "landing.access.cannot": {
        en: "Cannot do",
        hi: "नहीं कर सकते"
    },
    "landing.access.sees": {
        en: "Sees",
        hi: "देखते हैं"
    },
    "landing.access.sees.own": {
        en: "Own cases",
        hi: "अपने केस"
    },
    "landing.access.sees.branch": {
        en: "Branch",
        hi: "शाखा"
    },
    "landing.access.sees.region": {
        en: "Region",
        hi: "क्षेत्र"
    },
    "landing.access.sees.portfolio": {
        en: "Portfolio",
        hi: "पोर्टफ़ोलियो"
    },
    "landing.access.sees.loan": {
        en: "Own loan only",
        hi: "केवल अपना ऋण"
    },
    "landing.access.preview": {
        en: "Live masking preview",
        hi: "लाइव मास्किंग पूर्वावलोकन"
    },
    "landing.access.previewNote": {
        en: "Government ID numbers are never stored or shown.",
        hi: "सरकारी पहचान संख्याएँ कभी संग्रहीत या दिखाई नहीं जातीं।"
    },
    "landing.access.matrix": {
        en: "Permission matrix",
        hi: "अनुमति मैट्रिक्स"
    },
    "landing.access.matrixNote": {
        en: "The selected role's column is highlighted.",
        hi: "चयनित भूमिका का स्तंभ हाइलाइट है।"
    },
    "landing.access.showAll": {
        en: "Show all 13 capabilities",
        hi: "सभी 13 क्षमताएँ दिखाएँ"
    },
    "landing.access.showLess": {
        en: "Show fewer capabilities",
        hi: "कम क्षमताएँ दिखाएँ"
    },
    "landing.access.legend": {
        en: "R read · W write · A approve · — none",
        hi: "R पढ़ें · W लिखें · A स्वीकृत करें · — कोई नहीं"
    },
    "landing.access.roleCol": {
        en: "Role",
        hi: "भूमिका"
    },
    "landing.access.capability": {
        en: "Capability",
        hi: "क्षमता"
    },
    "landing.access.mobileHint": {
        en: "Showing the selected role only.",
        hi: "केवल चयनित भूमिका दिखाई गई है।"
    },
    "landing.access.p1.title": {
        en: "Enforced in the database too",
        hi: "डेटाबेस में भी लागू"
    },
    "landing.access.p1.body": {
        en: "Least privilege is checked by the database and the API, not only the screen.",
        hi: "न्यूनतम अधिकार डेटाबेस और API जाँचते हैं, केवल स्क्रीन नहीं।"
    },
    "landing.access.p2.title": {
        en: "Maker–checker on every rule change",
        hi: "हर नियम परिवर्तन पर मेकर–चेकर"
    },
    "landing.access.p2.body": {
        en: "Level-1 proposes, Executive approves, with impact shown first.",
        hi: "लेवल-1 प्रस्ताव देता है, कार्यकारी स्वीकृति देता है, पहले प्रभाव दिखता है।"
    },
    "landing.access.p3.title": {
        en: "Every action logged",
        hi: "हर कार्रवाई दर्ज"
    },
    "landing.access.p3.body": {
        en: "Who, what, when, where and the rule version behind it.",
        hi: "कौन, क्या, कब, कहाँ और कौन-सा नियम संस्करण।"
    },
    "landing.access.try": {
        en: "Try it yourself: sign in as any role and see only what that role should see.",
        hi: "स्वयं आज़माएँ: किसी भी भूमिका से साइन इन करें और वही देखें जो उसे देखना चाहिए।"
    },
    "landing.access.tryLink": {
        en: "Open the role switcher",
        hi: "भूमिका स्विचर खोलें"
    },
    "landing.platform.eyebrow": {
        en: "The platform",
        hi: "प्लेटफ़ॉर्म"
    },
    "landing.platform.heading": {
        en: "One platform, from first overdue day to closed case.",
        hi: "पहले अतिदेय दिन से बंद केस तक, एक प्लेटफ़ॉर्म।"
    },
    "landing.platform.support": {
        en: "Fifteen modules, grouped by the work a collections team actually does.",
        hi: "पंद्रह मॉड्यूल, वसूली टीम के वास्तविक काम के अनुसार समूहित।"
    },
    "landing.platform.tab1": {
        en: "Know your book",
        hi: "अपनी बुक जानें"
    },
    "landing.platform.tab2": {
        en: "Decide and assign",
        hi: "तय करें और सौंपें"
    },
    "landing.platform.tab3": {
        en: "Reach and prove",
        hi: "संपर्क और प्रमाण"
    },
    "landing.platform.tab4": {
        en: "Collect and resolve",
        hi: "वसूली और समाधान"
    },
    "landing.platform.tab5": {
        en: "Govern and scale",
        hi: "नियंत्रण और विस्तार"
    },
    "landing.platform.seeFeatures": {
        en: "See all features",
        hi: "सभी विशेषताएँ देखें"
    },
    "landing.platform.features": {
        en: "features",
        hi: "विशेषताएँ"
    },
    "landing.platform.search": {
        en: "Search features",
        hi: "विशेषताएँ खोजें"
    },
    "landing.platform.noResults": {
        en: "No matching feature.",
        hi: "कोई मेल खाती विशेषता नहीं।"
    },
    "landing.platform.close": {
        en: "Close",
        hi: "बंद करें"
    },
    "landing.platform.counter": {
        en: "15 modules · 5 roles · one case per loan",
        hi: "15 मॉड्यूल · 5 भूमिकाएँ · प्रति ऋण एक केस"
    },
    "landing.platform.ai": {
        en: "AI-assisted",
        hi: "AI-सहायित"
    },
    "landing.platform.v1.loaded": {
        en: "1,284 accounts loaded",
        hi: "1,284 खाते लोड"
    },
    "landing.platform.v1.rejected": {
        en: "12 rejected",
        hi: "12 अस्वीकृत"
    },
    "landing.platform.v1.dupes": {
        en: "0 duplicates",
        hi: "0 दोहराव"
    },
    "landing.platform.v1.storyTitle": {
        en: "Case story",
        hi: "केस कहानी"
    },
    "landing.platform.v2.queue": {
        en: "Ranked work queue",
        hi: "क्रमबद्ध कार्यसूची"
    },
    "landing.platform.v2.reason1": {
        en: "No collateral · 47 DPD",
        hi: "संपार्श्विक नहीं · 47 DPD"
    },
    "landing.platform.v2.reason2": {
        en: "Bureau 612 · 5 enquiries",
        hi: "ब्यूरो 612 · 5 पूछताछ"
    },
    "landing.platform.v2.reason3": {
        en: "Promise broken · 2 visits",
        hi: "वादा टूटा · 2 विज़िट"
    },
    "landing.platform.v3.brief": {
        en: "Pre-visit brief",
        hi: "विज़िट पूर्व ब्रीफ़"
    },
    "landing.platform.v3.lang": {
        en: "Language: Kannada",
        hi: "भाषा: कन्नड़"
    },
    "landing.platform.v3.promise": {
        en: "Last promise: ₹5,000 on 20 Nov",
        hi: "पिछला वादा: 20 नवं को ₹5,000"
    },
    "landing.platform.v3.hostility": {
        en: "Hostility flag: none",
        hi: "शत्रुता फ़्लैग: नहीं"
    },
    "landing.platform.v3.offline": {
        en: "Offline · 3 events queued",
        hi: "ऑफ़लाइन · 3 घटनाएँ कतार में"
    },
    "landing.platform.v4.payment": {
        en: "Payment · ₹12,400",
        hi: "भुगतान · ₹12,400"
    },
    "landing.platform.v4.pending": {
        en: "Pending",
        hi: "लंबित"
    },
    "landing.platform.v4.paid": {
        en: "Paid",
        hi: "चुकता"
    },
    "landing.platform.v4.promise": {
        en: "Promise · ₹5,000",
        hi: "वादा · ₹5,000"
    },
    "landing.platform.v4.kept": {
        en: "Kept",
        hi: "निभाया"
    },
    "landing.platform.v5.verify": {
        en: "Verify chain",
        hi: "श्रृंखला सत्यापित करें"
    },
    "landing.platform.v5.intact": {
        en: "Chain intact",
        hi: "श्रृंखला सुरक्षित"
    },
    "landing.platform.v5.entries": {
        en: "4 entries",
        hi: "4 प्रविष्टियाँ"
    },
    "landing.how.eyebrow": {
        en: "How it works",
        hi: "यह कैसे काम करता है"
    },
    "landing.how.heading": {
        en: "From overdue to resolved, on one trail.",
        hi: "अतिदेय से समाधान तक, एक ही ट्रेल पर।"
    },
    "landing.how.1.title": {
        en: "Load",
        hi: "लोड"
    },
    "landing.how.1.body": {
        en: "Upload overdue accounts. One case each.",
        hi: "अतिदेय खाते अपलोड करें। हर एक के लिए एक केस।"
    },
    "landing.how.2.title": {
        en: "Classify",
        hi: "वर्गीकरण"
    },
    "landing.how.2.body": {
        en: "RBI class from days past due, by rule.",
        hi: "अतिदेय दिनों से RBI वर्ग, नियम से।"
    },
    "landing.how.3.title": {
        en: "Score",
        hi: "स्कोर"
    },
    "landing.how.3.body": {
        en: "Priority tier, reasons and prognosis.",
        hi: "प्राथमिकता स्तर, कारण और पूर्वानुमान।"
    },
    "landing.how.4.title": {
        en: "Route",
        hi: "रूट"
    },
    "landing.how.4.body": {
        en: "Field, or digital self-cure first.",
        hi: "फील्ड, या पहले डिजिटल स्व-समाधान।"
    },
    "landing.how.5.title": {
        en: "Collect",
        hi: "वसूली"
    },
    "landing.how.5.body": {
        en: "Visit, promise or pay. Evidence kept.",
        hi: "विज़िट, वादा या भुगतान। साक्ष्य सुरक्षित।"
    },
    "landing.how.6.title": {
        en: "Confirm",
        hi: "पुष्टि"
    },
    "landing.how.6.body": {
        en: "Gateway confirms, class and score update.",
        hi: "गेटवे पुष्टि करता है, श्रेणी और स्कोर अपडेट।"
    },
    "landing.how.note": {
        en: "Every step is an event on the same case.",
        hi: "हर चरण उसी केस पर एक घटना है।"
    },
    "landing.rules.eyebrow": {
        en: "Two layers",
        hi: "दो परतें"
    },
    "landing.rules.heading": {
        en: "Rules decide the class. AI decides the order.",
        hi: "श्रेणी नियम तय करते हैं। क्रम AI तय करता है।"
    },
    "landing.rules.p1": {
        en: "Days past due set the RBI class. The rule is fixed, versioned and visible on every case.",
        hi: "अतिदेय दिन RBI श्रेणी तय करते हैं। नियम निश्चित, संस्करणबद्ध और हर केस पर दिखता है।"
    },
    "landing.rules.p2": {
        en: "The score ranks who to call first. It can reorder the queue, never the class.",
        hi: "स्कोर तय करता है पहले किसे कॉल करें। यह कतार बदल सकता है, श्रेणी कभी नहीं।"
    },
    "landing.rules.lock": {
        en: "Set by rule only",
        hi: "केवल नियम से तय"
    },
    "landing.rules.ribbon": {
        en: "RBI risk classes",
        hi: "RBI जोखिम श्रेणियाँ"
    },
    "landing.rules.standard": {
        en: "Standard",
        hi: "मानक"
    },
    "landing.rules.sma0": {
        en: "SMA-0 · 1–30",
        hi: "SMA-0 · 1–30"
    },
    "landing.rules.sma1": {
        en: "SMA-1 · 31–60",
        hi: "SMA-1 · 31–60"
    },
    "landing.rules.sma2": {
        en: "SMA-2 · 61–90",
        hi: "SMA-2 · 61–90"
    },
    "landing.rules.sub": {
        en: "NPA · Sub-standard",
        hi: "NPA · अवमानक"
    },
    "landing.rules.doubtful": {
        en: "NPA · Doubtful",
        hi: "NPA · संदिग्ध"
    },
    "landing.rules.loss": {
        en: "NPA · Loss",
        hi: "NPA · हानि"
    },
    "landing.rules.tiers": {
        en: "Priority tiers",
        hi: "प्राथमिकता स्तर"
    },
    "landing.rules.tier1": {
        en: "Tier 1 · High",
        hi: "टियर 1 · उच्च"
    },
    "landing.rules.tier2": {
        en: "Tier 2 · Medium",
        hi: "टियर 2 · मध्यम"
    },
    "landing.rules.tier3": {
        en: "Tier 3 · Lower",
        hi: "टियर 3 · निम्न"
    },
    "landing.rules.note": {
        en: "A score can reorder your work. It can never change a class.",
        hi: "स्कोर आपका काम क्रमबद्ध कर सकता है। श्रेणी कभी नहीं बदल सकता।"
    },
    "landing.intel.eyebrow": {
        en: "Intelligence you can explain",
        hi: "ऐसी बुद्धिमत्ता जिसे समझा जा सके"
    },
    "landing.intel.heading": {
        en: "Know who will slip, and what it takes to stop it.",
        hi: "जानें कौन फिसलेगा, और उसे रोकने के लिए क्या चाहिए।"
    },
    "landing.intel.1.title": {
        en: "Prognosis",
        hi: "पूर्वानुमान"
    },
    "landing.intel.1.body": {
        en: "Probability and days to the next class.",
        hi: "अगली श्रेणी तक संभावना और दिन।"
    },
    "landing.intel.2.title": {
        en: "Cure ladder",
        hi: "क्योर लैडर"
    },
    "landing.intel.2.body": {
        en: "The exact amount and date to avoid the next class.",
        hi: "अगली श्रेणी से बचने के लिए सटीक राशि और तारीख।"
    },
    "landing.intel.3.title": {
        en: "What-if",
        hi: "व्हाट-इफ़"
    },
    "landing.intel.3.body": {
        en: "Change one factor and see the score move.",
        hi: "एक कारक बदलें और स्कोर हिलते देखें।"
    },
    "landing.intel.prob": {
        en: "62% chance",
        hi: "62% संभावना"
    },
    "landing.intel.days": {
        en: "18 days to SMA-2",
        hi: "SMA-2 तक 18 दिन"
    },
    "landing.intel.amount": {
        en: "₹12,400",
        hi: "₹12,400"
    },
    "landing.intel.by": {
        en: "by 08 Dec",
        hi: "08 दिसंबर तक"
    },
    "landing.intel.scoreFrom": {
        en: "Score today",
        hi: "आज का स्कोर"
    },
    "landing.intel.scoreTo": {
        en: "If bureau reaches 700",
        hi: "यदि ब्यूरो 700 पहुँचे"
    },
    "landing.intel.outcome": {
        en: "Slippage forecast and prevented-slippage show the provision you avoided.",
        hi: "स्लिपेज पूर्वानुमान और रोका गया स्लिपेज बताते हैं कि कितना प्रावधान बचा।"
    },
    "landing.field.eyebrow": {
        en: "Field and borrower",
        hi: "फील्ड और उधारकर्ता"
    },
    "landing.field.heading": {
        en: "The visit and the payment, joined at the case.",
        hi: "विज़िट और भुगतान, केस पर जुड़े।"
    },
    "landing.field.agent.title": {
        en: "Everything an agent needs, even without signal.",
        hi: "एजेंट को सब कुछ, बिना सिग्नल के भी।"
    },
    "landing.field.agent.b1": {
        en: "Offline-first with safe, ordered sync.",
        hi: "ऑफ़लाइन-प्रथम, सुरक्षित और क्रमबद्ध सिंक।"
    },
    "landing.field.agent.b2": {
        en: "Check-in with GPS, time and a consented selfie.",
        hi: "GPS, समय और सहमति वाली सेल्फ़ी के साथ चेक-इन।"
    },
    "landing.field.agent.b3": {
        en: "Voice notes in the borrower's language.",
        hi: "उधारकर्ता की भाषा में वॉइस नोट।"
    },
    "landing.field.borrower.title": {
        en: "A simple page for the borrower.",
        hi: "उधारकर्ता के लिए सरल पेज।"
    },
    "landing.field.borrower.b1": {
        en: "Opens from a one-time link and OTP.",
        hi: "वन-टाइम लिंक और OTP से खुलता है।"
    },
    "landing.field.borrower.b2": {
        en: "Shows principal, interest and penal charges separately.",
        hi: "मूलधन, ब्याज और दंड शुल्क अलग-अलग दिखाता है।"
    },
    "landing.field.borrower.b3": {
        en: "Pay, Promise, Callback and Dispute in one place.",
        hi: "भुगतान, वादा, कॉलबैक और विवाद एक जगह।"
    },
    "landing.field.amountDue": {
        en: "Amount due",
        hi: "देय राशि"
    },
    "landing.field.principal": {
        en: "Principal",
        hi: "मूलधन"
    },
    "landing.field.interest": {
        en: "Interest",
        hi: "ब्याज"
    },
    "landing.field.penal": {
        en: "Penal charges",
        hi: "दंड शुल्क"
    },
    "landing.field.pay": {
        en: "Pay now",
        hi: "अभी भुगतान"
    },
    "landing.field.promise": {
        en: "Promise",
        hi: "वादा"
    },
    "landing.field.callback": {
        en: "Callback",
        hi: "कॉलबैक"
    },
    "landing.field.dispute": {
        en: "Dispute",
        hi: "विवाद"
    },
    "landing.field.secure": {
        en: "One-time link · OTP verified",
        hi: "वन-टाइम लिंक · OTP सत्यापित"
    },
    "landing.pay.eyebrow": {
        en: "Payments you can trust",
        hi: "भरोसेमंद भुगतान"
    },
    "landing.pay.heading": {
        en: "Paid means confirmed.",
        hi: "चुकता का अर्थ पुष्ट।"
    },
    "landing.pay.support": {
        en: "A case is never shown Paid or Closed until the payment gateway confirms it, and the same confirmation never posts twice.",
        hi: "जब तक भुगतान गेटवे पुष्टि नहीं करता, केस कभी चुकता या बंद नहीं दिखता, और वही पुष्टि दो बार दर्ज नहीं होती।"
    },
    "landing.pay.s1": {
        en: "Pending",
        hi: "लंबित"
    },
    "landing.pay.s2": {
        en: "Gateway confirms",
        hi: "गेटवे पुष्टि"
    },
    "landing.pay.s3": {
        en: "Paid",
        hi: "चुकता"
    },
    "landing.pay.f1": {
        en: "Signed confirmation",
        hi: "हस्ताक्षरित पुष्टि"
    },
    "landing.pay.f1b": {
        en: "Only a verified gateway signature sets Paid.",
        hi: "केवल सत्यापित गेटवे हस्ताक्षर ही चुकता तय करता है।"
    },
    "landing.pay.f2": {
        en: "No double posting",
        hi: "दोहरी पोस्टिंग नहीं"
    },
    "landing.pay.f2b": {
        en: "The same confirmation has no second effect.",
        hi: "उसी पुष्टि का दूसरा प्रभाव नहीं होता।"
    },
    "landing.pay.f3": {
        en: "Reconciliation report",
        hi: "मिलान रिपोर्ट"
    },
    "landing.pay.f3b": {
        en: "Settlements matched to postings, differences flagged.",
        hi: "सेटलमेंट पोस्टिंग से मिलाए जाते हैं, अंतर चिह्नित होते हैं।"
    },
    "landing.comp.eyebrow": {
        en: "Compliance and audit",
        hi: "अनुपालन और ऑडिट"
    },
    "landing.comp.heading": {
        en: "Compliance built in, not bolted on.",
        hi: "अनुपालन अंदर से, बाहर से जोड़ा नहीं।"
    },
    "landing.comp.1.title": {
        en: "Compliance gate",
        hi: "अनुपालन गेट"
    },
    "landing.comp.1.body": {
        en: "Blocks contact outside 08:00–19:00 or over the daily limit, and shows the reason.",
        hi: "08:00–19:00 के बाहर या दैनिक सीमा से अधिक संपर्क रोकता है, कारण दिखाता है।"
    },
    "landing.comp.2.title": {
        en: "Tamper-evident audit",
        hi: "छेड़छाड़-स्पष्ट ऑडिट"
    },
    "landing.comp.2.body": {
        en: "Each entry carries the hash of the one before. Edits are detected.",
        hi: "हर प्रविष्टि में पिछली की हैश होती है। बदलाव पकड़े जाते हैं।"
    },
    "landing.comp.3.title": {
        en: "Legal-ready file",
        hi: "कानूनी रूप से तैयार फ़ाइल"
    },
    "landing.comp.3.body": {
        en: "Notices, visits, statements and payments in one exportable file at NPA.",
        hi: "NPA पर नोटिस, विज़िट, बयान और भुगतान एक निर्यात-योग्य फ़ाइल में।"
    },
    "landing.comp.audit": {
        en: "Audit trail",
        hi: "ऑडिट ट्रेल"
    },
    "landing.comp.verify": {
        en: "Verify chain",
        hi: "श्रृंखला सत्यापित करें"
    },
    "landing.comp.intact": {
        en: "Chain intact",
        hi: "श्रृंखला सुरक्षित"
    },
    "landing.comp.broken": {
        en: "Chain broken at entry 3",
        hi: "प्रविष्टि 3 पर श्रृंखला टूटी"
    },
    "landing.comp.break": {
        en: "Break it",
        hi: "इसे तोड़ें"
    },
    "landing.comp.restore": {
        en: "Restore",
        hi: "पुनर्स्थापित"
    },
    "landing.comp.notice": {
        en: "Off-hours contact refused",
        hi: "अवकाश-समय संपर्क अस्वीकृत"
    },
    "landing.comp.entry1": {
        en: "Visit evidence added",
        hi: "विज़िट साक्ष्य जोड़ा"
    },
    "landing.comp.entry2": {
        en: "Payment confirmed by gateway",
        hi: "गेटवे से भुगतान पुष्ट"
    },
    "landing.comp.entry3": {
        en: "Score override approved",
        hi: "स्कोर ओवरराइड स्वीकृत"
    },
    "landing.comp.entry4": {
        en: "Promise recorded by agent",
        hi: "एजेंट ने वादा दर्ज किया"
    },
    "landing.comp.verified": {
        en: "Verified",
        hi: "सत्यापित"
    },
    "landing.comp.unverified": {
        en: "Unverified",
        hi: "असत्यापित"
    },
    "landing.fair.eyebrow": {
        en: "Fair by design",
        hi: "डिज़ाइन से निष्पक्ष"
    },
    "landing.fair.heading": {
        en: "Fair to borrowers. Fair to agents.",
        hi: "उधारकर्ताओं के लिए निष्पक्ष। एजेंट के लिए निष्पक्ष।"
    },
    "landing.fair.1.title": {
        en: "No sensitive attributes in scoring",
        hi: "स्कोरिंग में कोई संवेदनशील विशेषता नहीं"
    },
    "landing.fair.1.body": {
        en: "Caste, religion, gender and address never enter the score.",
        hi: "जाति, धर्म, लिंग और पता स्कोर में कभी नहीं जाते।"
    },
    "landing.fair.2.title": {
        en: "Sentiment is a caution, not a score",
        hi: "भावना चेतावनी है, स्कोर नहीं"
    },
    "landing.fair.2.body": {
        en: "Regional sentiment shows agents a banner. It never affects a borrower's score.",
        hi: "क्षेत्रीय भावना एजेंट को बैनर दिखाती है। उधारकर्ता के स्कोर पर असर नहीं।"
    },
    "landing.fair.3.title": {
        en: "Conduct counts too",
        hi: "आचरण भी मायने रखता है"
    },
    "landing.fair.3.body": {
        en: "Leaderboards reward verified visits, kept promises and conduct, not volume alone.",
        hi: "लीडरबोर्ड सत्यापित विज़िट, निभाए वादे और आचरण को अंक देता है, केवल वॉल्यूम को नहीं।"
    },
    "landing.dash.eyebrow": {
        en: "Dashboards for each role",
        hi: "हर भूमिका के लिए डैशबोर्ड"
    },
    "landing.dash.heading": {
        en: "Every number stays inside your scope.",
        hi: "हर आंकड़ा आपके दायरे में रहता है।"
    },
    "landing.dash.agent": {
        en: "Agent",
        hi: "एजेंट"
    },
    "landing.dash.l2": {
        en: "L2",
        hi: "L2"
    },
    "landing.dash.l1": {
        en: "L1",
        hi: "L1"
    },
    "landing.dash.exec": {
        en: "Executive",
        hi: "कार्यकारी"
    },
    "landing.dash.metric.agent": {
        en: "Collection rate",
        hi: "वसूली दर"
    },
    "landing.dash.metric.l2": {
        en: "Ageing by class",
        hi: "श्रेणी अनुसार आयु"
    },
    "landing.dash.metric.l1": {
        en: "Cost per recovery",
        hi: "प्रति वसूली लागत"
    },
    "landing.dash.metric.exec": {
        en: "Slippage forecast",
        hi: "स्लिपेज पूर्वानुमान"
    },
    "landing.dash.value.agent": {
        en: "₹18.4L recovered this month",
        hi: "इस माह ₹18.4L वसूली"
    },
    "landing.dash.value.l2": {
        en: "SMA-1 share down 4.2 points",
        hi: "SMA-1 हिस्सा 4.2 अंक नीचे"
    },
    "landing.dash.value.l1": {
        en: "₹1,840 per ₹1L recovered",
        hi: "प्रति ₹1L वसूली पर ₹1,840"
    },
    "landing.dash.value.exec": {
        en: "₹42Cr at risk in 30 days",
        hi: "30 दिनों में ₹42Cr जोखिम में"
    },
    "landing.dash.note": {
        en: "Scope: {scope}",
        hi: "दायरा: {scope}"
    },
    "landing.dash.disclaimer": {
        en: "Figures show how the product works, not customer results.",
        hi: "आंकड़े दिखाते हैं कि उत्पाद कैसे काम करता है, ग्राहक परिणाम नहीं।"
    },
    "landing.scale.eyebrow": {
        en: "Built for India, built to scale",
        hi: "भारत के लिए, विस्तार के लिए बना"
    },
    "landing.scale.heading": {
        en: "Configuration, not code.",
        hi: "कॉन्फ़िगरेशन, कोड नहीं।"
    },
    "landing.scale.f1": {
        en: "New region or portfolio goes live by configuration and a data load.",
        hi: "नया क्षेत्र या पोर्टफ़ोलियो कॉन्फ़िगरेशन और डेटा लोड से शुरू होता है।"
    },
    "landing.scale.f2": {
        en: "English and Hindi throughout.",
        hi: "हर जगह अंग्रेज़ी और हिंदी।"
    },
    "landing.scale.f3": {
        en: "Data and processing stay in India.",
        hi: "डेटा और प्रोसेसिंग भारत में रहते हैं।"
    },
    "landing.scale.f4": {
        en: "Encrypted in transit and at rest, with separate keys for audio and photos.",
        hi: "ट्रांज़िट और स्टोरेज में एन्क्रिप्टेड, ऑडियो और फ़ोटो के अलग कुंजी।"
    },
    "landing.faq.eyebrow": {
        en: "Questions",
        hi: "प्रश्न"
    },
    "landing.faq.heading": {
        en: "Answers a branch manager would ask.",
        hi: "शाखा प्रबंधक के सवालों के जवाब।"
    },
    "landing.faq.q1": {
        en: "Can the AI change a loan's RBI class?",
        hi: "क्या AI ऋण की RBI श्रेणी बदल सकता है?"
    },
    "landing.faq.a1": {
        en: "No. Class comes from days past due, by rule. A score can reorder work, never the class.",
        hi: "नहीं। श्रेणी अतिदेय दिनों से, नियम से आती है। स्कोर काम का क्रम बदल सकता है, श्रेणी नहीं।"
    },
    "landing.faq.q2": {
        en: "Who can see a borrower's phone number?",
        hi: "उधारकर्ता का फ़ोन नंबर कौन देख सकता है?"
    },
    "landing.faq.a2": {
        en: "The field agent and Level-2 manager see it in full. Level-1 and Executive see the last four digits. The borrower page masks it before OTP.",
        hi: "फील्ड एजेंट और लेवल-2 प्रबंधक पूरा देखते हैं। लेवल-1 और कार्यकारी अंतिम चार अंक। उधारकर्ता पेज OTP से पहले इसे छिपाता है।"
    },
    "landing.faq.q3": {
        en: "Can a payment be marked Paid by mistake?",
        hi: "क्या भुगतान गलती से चुकता हो सकता है?"
    },
    "landing.faq.a3": {
        en: "No. Only a verified gateway confirmation sets Paid, and the same confirmation never posts twice.",
        hi: "नहीं। केवल सत्यापित गेटवे पुष्टि चुकता तय करती है, और वही पुष्टि दो बार दर्ज नहीं होती।"
    },
    "landing.faq.q4": {
        en: "What if an agent is offline?",
        hi: "यदि एजेंट ऑफ़लाइन हो तो?"
    },
    "landing.faq.a4": {
        en: "Visits, notes and photos queue on the device and sync once, in order, when signal returns.",
        hi: "विज़िट, टिप्पणियाँ और फ़ोटो डिवाइस पर कतार में रहते हैं और सिग्नल आने पर एक बार, क्रम से सिंक होते हैं।"
    },
    "landing.faq.q5": {
        en: "Do you store Aadhaar or PAN?",
        hi: "क्या आप आधार या PAN संग्रहीत करते हैं?"
    },
    "landing.faq.a5": {
        en: "No. ID numbers are never stored or shown.",
        hi: "नहीं। पहचान संख्याएँ कभी संग्रहीत या दिखाई नहीं जातीं।"
    },
    "landing.faq.q6": {
        en: "How do rule changes get approved?",
        hi: "नियम परिवर्तन कैसे स्वीकृत होते हैं?"
    },
    "landing.faq.a6": {
        en: "A Level-1 Manager proposes and an Executive approves, with the before-and-after impact shown first.",
        hi: "लेवल-1 प्रबंधक प्रस्ताव देता है और कार्यकारी स्वीकृति देता है, पहले पहले-और-बाद का प्रभाव दिखता है।"
    },
    "landing.cta.eyebrow": {
        en: "Try live demo",
        hi: "लाइव डेमो देखें"
    },
    "landing.cta.heading": {
        en: "See one case, end to end.",
        hi: "एक केस, शुरू से अंत तक देखें।"
    },
    "landing.cta.support": {
        en: "We'll walk you through your own portfolio shape in 30 minutes.",
        hi: "हम 30 मिनट में आपके पोर्टफ़ोलियो की बनावट समझाएँगे।"
    },
    "landing.cta.email": {
        en: "Work email",
        hi: "कार्य ईमेल"
    },
    "landing.cta.org": {
        en: "Organisation type",
        hi: "संस्था का प्रकार"
    },
    "landing.cta.bank": {
        en: "Bank",
        hi: "बैंक"
    },
    "landing.cta.nbfc": {
        en: "NBFC",
        hi: "NBFC"
    },
    "landing.cta.choose": {
        en: "Select one",
        hi: "एक चुनें"
    },
    "landing.cta.submit": {
        en: "Try live demo",
        hi: "लाइव डेमो देखें"
    },
    "landing.cta.errorEmail": {
        en: "Enter a valid work email.",
        hi: "मान्य कार्य ईमेल दर्ज करें।"
    },
    "landing.cta.errorOrg": {
        en: "Choose Bank or NBFC.",
        hi: "बैंक या NBFC चुनें।"
    },
    "landing.cta.success": {
        en: "Your email app is opening with the details. Send it to confirm the walkthrough.",
        hi: "विवरण के साथ आपका ईमेल ऐप खुल रहा है। वॉकथ्रू की पुष्टि के लिए भेजें।"
    },
    "landing.cta.privacy": {
        en: "We use this only to arrange the walkthrough.",
        hi: "हम इसका उपयोग केवल वॉकथ्रू तय करने के लिए करते हैं।"
    },
    "landing.footer.tagline": {
        en: "One case. One trail. Full visibility.",
        hi: "एक केस। एक ट्रेल। पूरी जानकारी।"
    },
    "landing.footer.product": {
        en: "Product",
        hi: "उत्पाद"
    },
    "landing.footer.company": {
        en: "Company",
        hi: "कंपनी"
    },
    "landing.footer.legal": {
        en: "Legal",
        hi: "कानूनी"
    },
    "landing.footer.contact": {
        en: "Contact",
        hi: "संपर्क"
    },
    "landing.footer.privacy": {
        en: "Privacy",
        hi: "गोपनीयता"
    },
    "landing.footer.terms": {
        en: "Terms",
        hi: "शर्तें"
    },
    "landing.footer.note": {
        en: "Built around RBI's IRAC rules. Data and processing stay in India.",
        hi: "RBI के IRAC नियमों पर आधारित। डेटा और प्रोसेसिंग भारत में रहते हैं।"
    },
    "landing.footer.rights": {
        en: "© 2026 RecoverIQ. All rights reserved.",
        hi: "© 2026 RecoverIQ. सर्वाधिकार सुरक्षित।"
    },
    "landing.footer.built": {
        en: "Built for banks and NBFCs in India.",
        hi: "भारत के बैंकों और NBFC के लिए बना।"
    },
    "landing.footer.about": {
        en: "About",
        hi: "परिचय"
    },
    "landing.footer.talk": {
        en: "Talk to us",
        hi: "हमसे बात करें"
    },
    /* ---------------- live demo section ---------------- */ "demo.eyebrow": {
        en: "Live demo",
        hi: "लाइव डेमो"
    },
    "demo.heading": {
        en: "See inside, one user at a time.",
        hi: "हर उपयोगकर्ता के अंदर का दृश्य देखें।"
    },
    "demo.support": {
        en: "Three ready-made logins. Click any card to preview what they see or enter their live screen.",
        hi: "तीन तैयार लॉगिन। किसी भी कार्ड पर क्लिक करें ताकि देखें वे क्या देख सकते हैं या सीधे उनकी स्क्रीन खोलें।"
    },
    "demo.banker.title": {
        en: "Banker demo",
        hi: "बैंकर डेमो"
    },
    "demo.banker.p1": {
        en: "Switch between Agent, L2, L1 and Executive",
        hi: "एजेंट, L2, L1 और कार्यकारी के बीच स्विच करें"
    },
    "demo.banker.p2": {
        en: "See dashboards, cases, rules and audit",
        hi: "डैशबोर्ड, केस, नियम और ऑडिट देखें"
    },
    "demo.banker.p3": {
        en: "Watch screens appear and disappear by role",
        hi: "भूमिका के अनुसार स्क्रीन बदलते देखें"
    },
    "demo.banker.cta": {
        en: "Enter as banker",
        hi: "बैंकर के रूप में प्रवेश करें"
    },
    "demo.borrower.title": {
        en: "Borrower demo",
        hi: "उधारकर्ता डेमो"
    },
    "demo.borrower.p1": {
        en: "Sees only their own loan",
        hi: "केवल अपना ही ऋण देखता है"
    },
    "demo.borrower.p2": {
        en: "Pay, promise to pay or raise a dispute",
        hi: "भुगतान, वादा या विवाद दर्ज करें"
    },
    "demo.borrower.p3": {
        en: "No staff notes, scores or other borrowers",
        hi: "कोई स्टाफ़ नोट्स, स्कोर या अन्य उधारकर्ता नहीं"
    },
    "demo.borrower.cta": {
        en: "Enter as borrower",
        hi: "उधारकर्ता के रूप में प्रवेश करें"
    },
    "demo.admin.title": {
        en: "Admin demo",
        hi: "एडमिन डेमो"
    },
    "demo.admin.p1": {
        en: "Approve new banker sign-ups",
        hi: "नए बैंकर साइन-अप स्वीकृत करें"
    },
    "demo.admin.p2": {
        en: "Grant or remove roles per person",
        hi: "प्रति व्यक्ति भूमिकाएँ दें या हटाएँ"
    },
    "demo.admin.p3": {
        en: "Disable access and read the access log",
        hi: "पहुँच अक्षम करें और लॉग पढ़ें"
    },
    "demo.admin.cta": {
        en: "Enter as admin",
        hi: "एडमिन के रूप में प्रवेश करें"
    },
    "demo.peek.label": {
        en: "Inside preview",
        hi: "अंदरूनी पूर्वावलोकन"
    },
    "demo.peek.open": {
        en: "Open live screen",
        hi: "लाइव स्क्रीन खोलें"
    },
    "demo.peek.screens": {
        en: "Screens visible",
        hi: "दिखने वाली स्क्रीन"
    },
    "demo.peek.masking": {
        en: "Data visibility",
        hi: "डेटा दृश्यता"
    },
    "demo.peek.actions": {
        en: "Allowed actions",
        hi: "अनुमत कार्य"
    },
    "demo.peek.banker.screens": {
        en: "16 staff workspaces",
        hi: "16 स्टाफ़ कार्यक्षेत्र"
    },
    "demo.peek.banker.screensNote": {
        en: "Command center, Cases, Allocation, Visits, Payments, IRAC, Audit",
        hi: "कमांड सेंटर, केस, आवंटन, विज़िट, भुगतान, IRAC, ऑडिट"
    },
    "demo.peek.banker.masking": {
        en: "Scoped & masked by role",
        hi: "भूमिका अनुसार दायरा और मास्किंग"
    },
    "demo.peek.banker.maskingNote": {
        en: "Switch Agent / L2 / L1 / Exec live inside the top bar",
        hi: "ऊपरी बार में एजेंट / L2 / L1 / Exec तुरंत बदलें"
    },
    "demo.peek.banker.actions": {
        en: "Assign, collect, review, approve",
        hi: "आवंटन, वसूली, समीक्षा, स्वीकृति"
    },
    "demo.peek.banker.actionsNote": {
        en: "Every action writes a hash-chained audit entry",
        hi: "हर कार्रवाई हैश-चेन ऑडिट में दर्ज होती है"
    },
    "demo.peek.borrower.screens": {
        en: "Own loan portal only",
        hi: "केवल अपना ऋण पोर्टल"
    },
    "demo.peek.borrower.screensNote": {
        en: "OTP verify, dues split, pay, promise, dispute, hardship",
        hi: "OTP सत्यापन, बकाया विवरण, भुगतान, वादा, विवाद, कठिनाई"
    },
    "demo.peek.borrower.masking": {
        en: "Zero staff or peer data",
        hi: "कोई स्टाफ़ या अन्य डेटा नहीं"
    },
    "demo.peek.borrower.maskingNote": {
        en: "Internal risk scores, notes and other borrowers stay hidden",
        hi: "आंतरिक जोखिम स्कोर, नोट्स और अन्य खाते छिपे रहते हैं"
    },
    "demo.peek.borrower.actions": {
        en: "Pay, promise, dispute, relief",
        hi: "भुगतान, वादा, विवाद, राहत"
    },
    "demo.peek.borrower.actionsNote": {
        en: "Disputes automatically pause all reminders",
        hi: "विवाद दर्ज होते ही सभी रिमाइंडर रुक जाते हैं"
    },
    "demo.peek.admin.screens": {
        en: "Access & role console",
        hi: "पहुँच और भूमिका कंसोल"
    },
    "demo.peek.admin.screensNote": {
        en: "Pending requests, user directory, role chips, access log",
        hi: "लंबित अनुरोध, उपयोगकर्ता सूची, भूमिका चिप्स, लॉग"
    },
    "demo.peek.admin.masking": {
        en: "Identity & governance only",
        hi: "केवल पहचान और प्रशासन"
    },
    "demo.peek.admin.maskingNote": {
        en: "Manages staff permissions without editing loan balances",
        hi: "ऋण राशि बदले बिना स्टाफ़ अनुमतियाँ प्रबंधित करता है"
    },
    "demo.peek.admin.actions": {
        en: "Approve, assign roles, disable",
        hi: "स्वीकृत करें, भूमिका दें, अक्षम करें"
    },
    "demo.peek.admin.actionsNote": {
        en: "Every permission grant is recorded with timestamp",
        hi: "हर अनुमति परिवर्तन समय के साथ दर्ज होता है"
    },
    "demo.storageNote": {
        en: "Browser-local demo: sample accounts live in your browser's storage. Production deployments connect to bank SSO and backend RBAC.",
        hi: "ब्राउज़र-स्थानीय डेमो: नमूना खाते आपके ब्राउज़र स्टोरेज में रहते हैं। वास्तविक सुरक्षा के लिए बैंक SSO और बैकएंड आवश्यक है।"
    },
    /* ---------------- auth pages ---------------- */ "auth.art.loginTitle": {
        en: "One case. One trail. Two very different views.",
        hi: "एक केस। एक ट्रेल। दो बिल्कुल अलग दृश्य।"
    },
    "auth.art.loginDesc": {
        en: "Bankers see the whole portfolio by role. Borrowers see only their own loan. Nobody sees more than they should.",
        hi: "बैंकर भूमिका के अनुसार पोर्टफोलियो देखते हैं। उधारकर्ता केवल अपना ऋण देखते हैं। कोई भी सीमा से अधिक नहीं देखता।"
    },
    "auth.art.loginFoot": {
        en: "Every sign-in is written to the audit trail.",
        hi: "हर साइन-इन ऑडिट ट्रेल में दर्ज होता है।"
    },
    "auth.art.regTitle": {
        en: "Borrowers join instantly. Bankers join with approval.",
        hi: "उधारकर्ता तुरंत जुड़ते हैं। बैंकर स्वीकृति से जुड़ते हैं।"
    },
    "auth.art.regDesc": {
        en: "Staff access is granted by an admin, role by role, and every grant is logged.",
        hi: "स्टाफ़ पहुँच एडमिन द्वारा भूमिका-दर-भूमिका दी जाती है, और हर स्वीकृति दर्ज होती है।"
    },
    "auth.art.regFoot": {
        en: "Admins control who sees what.",
        hi: "एडमिन तय करते हैं कि कौन क्या देख सकता है।"
    },
    "auth.signin.title": {
        en: "Sign in",
        hi: "साइन इन करें"
    },
    "auth.signin.sub": {
        en: "Choose how you use RecoverIQ.",
        hi: "RecoverIQ उपयोग करने का तरीका चुनें।"
    },
    "auth.tab.banker": {
        en: "Banker login",
        hi: "बैंकर लॉगिन"
    },
    "auth.tab.borrower": {
        en: "Borrower login",
        hi: "उधारकर्ता लॉगिन"
    },
    "auth.workEmail": {
        en: "Work email",
        hi: "कार्य ईमेल"
    },
    "auth.email": {
        en: "Email",
        hi: "ईमेल"
    },
    "auth.password": {
        en: "Password",
        hi: "पासवर्ड"
    },
    "auth.showPw": {
        en: "Show password",
        hi: "पासवर्ड दिखाएँ"
    },
    "auth.signin.btn": {
        en: "Sign in",
        hi: "साइन इन"
    },
    "auth.demo.bankerLabel": {
        en: "Demo banker account",
        hi: "डेमो बैंकर खाता"
    },
    "auth.demo.borrowerLabel": {
        en: "Demo borrower account",
        hi: "डेमो उधारकर्ता खाता"
    },
    "auth.demo.fill": {
        en: "Fill details",
        hi: "विवरण भरें"
    },
    "auth.demo.enterBanker": {
        en: "Enter demo as banker",
        hi: "बैंकर डेमो में जाएँ"
    },
    "auth.demo.enterBorrower": {
        en: "Enter demo as borrower",
        hi: "उधारकर्ता डेमो में जाएँ"
    },
    "auth.demo.bankerHint": {
        en: "The banker demo can switch between all four roles to see what each one can and cannot see.",
        hi: "बैंकर डेमो चारों भूमिकाओं के बीच स्विच कर सकता है कि कौन क्या देख सकता है।"
    },
    "auth.demo.borrowerHint": {
        en: "The borrower demo shows only one loan, with no staff data.",
        hi: "उधारकर्ता डेमो केवल एक ऋण दिखाता है, बिना किसी स्टाफ़ डेटा के।"
    },
    "auth.newHere": {
        en: "New here?",
        hi: "नए हैं?"
    },
    "auth.createAccount": {
        en: "Create an account",
        hi: "खाता बनाएँ"
    },
    "auth.adminDemo": {
        en: "Admin demo",
        hi: "एडमिन डेमो"
    },
    "auth.backHome": {
        en: "Back to home",
        hi: "होम पर जाएँ"
    },
    "auth.err.missing": {
        en: "Enter your email and password.",
        hi: "अपना ईमेल और पासवर्ड दर्ज करें।"
    },
    "auth.err.useBanker": {
        en: "This is a bank staff account. Use the Banker tab.",
        hi: "यह बैंक स्टाफ़ खाता है। बैंकर टैब का उपयोग करें।"
    },
    "auth.err.useBorrower": {
        en: "This is a borrower account. Use the Borrower tab.",
        hi: "यह उधारकर्ता खाता है। उधारकर्ता टैब का उपयोग करें।"
    },
    "auth.err.badCreds": {
        en: "Email or password is not correct.",
        hi: "ईमेल या पासवर्ड सही नहीं है।"
    },
    "auth.err.pending": {
        en: "Your access request is waiting for admin approval.",
        hi: "आपका पहुँच अनुरोध एडमिन स्वीकृति की प्रतीक्षा में है।"
    },
    "auth.err.rejected": {
        en: "Your access request was declined. Contact your admin.",
        hi: "आपका पहुँच अनुरोध अस्वीकार कर दिया गया। अपने एडमिन से संपर्क करें।"
    },
    "auth.err.disabled": {
        en: "This account is disabled. Contact your admin.",
        hi: "यह खाता अक्षम है। अपने एडमिन से संपर्क करें।"
    },
    "auth.err.exists": {
        en: "An account with this email already exists.",
        hi: "इस ईमेल से खाता पहले से मौजूद है।"
    },
    "auth.err.regInvalid": {
        en: "Enter your name, a valid email and a password of at least 6 characters.",
        hi: "अपना नाम, मान्य ईमेल और कम से कम 6 अक्षरों का पासवर्ड दर्ज करें।"
    },
    "auth.err.wrongRole": {
        en: "This account is assigned to {assigned}, not {requested}. Choose your assigned role above.",
        hi: "यह खाता {assigned} के लिए है, {requested} के लिए नहीं। ऊपर अपनी सही भूमिका चुनें।"
    },
    "auth.selectRole": {
        en: "Select staff role",
        hi: "स्टाफ़ भूमिका चुनें"
    },
    "auth.demo.roleLabel": {
        en: "Demo {role} account",
        hi: "डेमो {role} खाता"
    },
    "auth.demo.enterRole": {
        en: "Enter as {role}",
        hi: "{role} के रूप में जाएँ"
    },
    "auth.demo.roleLockedHint": {
        en: "Signed-in staff stay strictly inside their assigned role. Switch role here at login to test another view.",
        hi: "साइन-इन के बाद स्टाफ़ केवल अपनी निर्धारित भूमिका तक सीमित रहते हैं। दूसरी भूमिका देखने के लिए यहाँ से लॉगिन करें।"
    },
    "shell.lockedBadge": {
        en: "Role locked",
        hi: "भूमिका लॉक"
    },
    "auth.reg.title": {
        en: "Create account",
        hi: "खाता बनाएँ"
    },
    "auth.reg.sub": {
        en: "Pick the account type that matches you.",
        hi: "अपना खाता प्रकार चुनें।"
    },
    "auth.reg.borrower": {
        en: "Borrower",
        hi: "उधारकर्ता"
    },
    "auth.reg.banker": {
        en: "Banker / staff",
        hi: "बैंकर / स्टाफ़"
    },
    "auth.reg.name": {
        en: "Full name",
        hi: "पूरा नाम"
    },
    "auth.reg.role": {
        en: "Role you are requesting",
        hi: "अनुरोधित भूमिका"
    },
    "auth.reg.reqBtn": {
        en: "Request access",
        hi: "पहुँच का अनुरोध करें"
    },
    "auth.reg.createBtn": {
        en: "Create account",
        hi: "खाता बनाएँ"
    },
    "auth.reg.done": {
        en: "Request sent. An admin must approve your banker access and confirm your role before you can sign in.",
        hi: "अनुरोध भेजा गया। साइन इन करने से पहले एडमिन को आपकी बैंकर पहुँच और भूमिका स्वीकृत करनी होगी।"
    },
    "auth.reg.already": {
        en: "Already registered?",
        hi: "पहले से पंजीकृत हैं?"
    },
    /* ---------------- admin console ---------------- */ "admin.title": {
        en: "Admin console",
        hi: "एडमिन कंसोल"
    },
    "admin.landing": {
        en: "Landing page",
        hi: "मुख्य पृष्ठ"
    },
    "admin.total": {
        en: "Total accounts",
        hi: "कुल खाते"
    },
    "admin.waiting": {
        en: "Waiting for approval",
        hi: "स्वीकृति प्रतीक्षित"
    },
    "admin.bankers": {
        en: "Bankers",
        hi: "बैंकर"
    },
    "admin.borrowers": {
        en: "Borrowers",
        hi: "उधारकर्ता"
    },
    "admin.requests": {
        en: "Access requests",
        hi: "पहुँच अनुरोध"
    },
    "admin.noPending": {
        en: "No pending requests.",
        hi: "कोई लंबित अनुरोध नहीं।"
    },
    "admin.th.name": {
        en: "Name",
        hi: "नाम"
    },
    "admin.th.email": {
        en: "Email",
        hi: "ईमेल"
    },
    "admin.th.reqRole": {
        en: "Requested role",
        hi: "अनुरोधित भूमिका"
    },
    "admin.approve": {
        en: "Approve",
        hi: "स्वीकृत करें"
    },
    "admin.decline": {
        en: "Decline",
        hi: "अस्वीकार करें"
    },
    "admin.usersTitle": {
        en: "All users and roles",
        hi: "सभी उपयोगकर्ता और भूमिकाएँ"
    },
    "admin.th.type": {
        en: "Type",
        hi: "प्रकार"
    },
    "admin.th.roles": {
        en: "Roles granted",
        hi: "दी गई भूमिकाएँ"
    },
    "admin.th.status": {
        en: "Status",
        hi: "स्थिति"
    },
    "admin.ownLoan": {
        en: "Own loan only",
        hi: "केवल अपना ऋण"
    },
    "admin.adminLabel": {
        en: "Admin",
        hi: "एडमिन"
    },
    "admin.disable": {
        en: "Disable",
        hi: "अक्षम करें"
    },
    "admin.enable": {
        en: "Enable",
        hi: "सक्षम करें"
    },
    "admin.logTitle": {
        en: "Access log",
        hi: "पहुँच लॉग"
    },
    "admin.noEvents": {
        en: "No events yet.",
        hi: "अभी कोई गतिविधि नहीं।"
    },
    "admin.switchDemo": {
        en: "Try banker demo",
        hi: "बैंकर डेमो देखें"
    },
    /* ---------------- shell & access ---------------- */ "shell.roleView": {
        en: "{role} view",
        hi: "{role} दृश्य"
    },
    "shell.demoHint": {
        en: "Demo: switch roles to see what each one can see",
        hi: "डेमो: हर भूमिका की सीमा देखने के लिए भूमिका बदलें"
    },
    "shell.deniedTitle": {
        en: "Not available for {role}",
        hi: "{role} के लिए उपलब्ध नहीं"
    },
    "shell.deniedBody": {
        en: "This screen is limited to {roles}. This is access control working as designed.",
        hi: "यह स्क्रीन केवल {roles} तक सीमित है। पहुँच नियंत्रण नियम के अनुसार काम कर रहा है।"
    },
    "shell.backDash": {
        en: "Back to command center",
        hi: "कमांड सेंटर पर लौटें"
    },
    "shell.switchUser": {
        en: "Switch demo user",
        hi: "डेमो उपयोगकर्ता बदलें"
    }
};
function translate(lang, key, vars) {
    const entry = dictionary[key];
    let text = entry ? entry[lang] : key;
    if (vars) {
        for (const [k, v] of Object.entries(vars)){
            text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
        }
    }
    return text;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Icon
]);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
;
;
;
const Icon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])("svg", {
        ref,
        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$defaultAttributes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])("lucide", className),
        ...!children && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasA11yProp"])(rest) && {
            "aria-hidden": "true"
        },
        ...rest
    }, [
        ...iconNode.map(([tag, attrs])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(tag, attrs)),
        ...Array.isArray(children) ? children : [
            children
        ]
    ]));
;
}),
"[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>createLucideIcon
]);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/Icon.js [app-client] (ecmascript)");
;
;
;
const createLucideIcon = (iconName, iconNode)=>{
    const Component = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(({ className, ...props }, ref)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createElement"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$Icon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            ref,
            iconNode,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeClasses"])(`lucide-${(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toKebabCase"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toPascalCase"])(iconName))}`, `lucide-${iconName}`, className),
            ...props
        }));
    Component.displayName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$shared$2f$src$2f$utils$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toPascalCase"])(iconName);
    return Component;
};
;
}),
"[project]/node_modules/lucide-react/dist/esm/defaultAttributes.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>defaultAttributes
]);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
;
}),
"[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>CircleCheck
]);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }
    ],
    [
        "path",
        {
            d: "m9 12 2 2 4-4",
            key: "dzmm74"
        }
    ]
];
const CircleCheck = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("circle-check", __iconNode);
;
}),
"[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CheckCircle2",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>Info
]);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }
    ],
    [
        "path",
        {
            d: "M12 16v-4",
            key: "1dtifu"
        }
    ],
    [
        "path",
        {
            d: "M12 8h.01",
            key: "e9boi3"
        }
    ]
];
const Info = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("info", __iconNode);
;
}),
"[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript) <export default as Info>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Info",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>TriangleAlert
]);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
            key: "wmoenq"
        }
    ],
    [
        "path",
        {
            d: "M12 9v4",
            key: "juzpu7"
        }
    ],
    [
        "path",
        {
            d: "M12 17h.01",
            key: "p32p05"
        }
    ]
];
const TriangleAlert = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("triangle-alert", __iconNode);
;
}),
"[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript) <export default as TriangleAlert>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TriangleAlert",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>X
]);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }
    ],
    [
        "path",
        {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }
    ]
];
const X = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("x", __iconNode);
;
}),
"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "X",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/shared/src/utils.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "hasA11yProp",
    ()=>hasA11yProp,
    "mergeClasses",
    ()=>mergeClasses,
    "toCamelCase",
    ()=>toCamelCase,
    "toKebabCase",
    ()=>toKebabCase,
    "toPascalCase",
    ()=>toPascalCase
]);
/**
 * @license lucide-react v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const toKebabCase = (string)=>string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const toCamelCase = (string)=>string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2)=>p2 ? p2.toUpperCase() : p1.toLowerCase());
const toPascalCase = (string)=>{
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
const mergeClasses = (...classes)=>classes.filter((className, index, array)=>{
        return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
    }).join(" ").trim();
const hasA11yProp = (props)=>{
    for(const prop in props){
        if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
            return true;
        }
    }
};
;
}),
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
]);

//# sourceMappingURL=_1phmoe1_xh9qn._.js.map