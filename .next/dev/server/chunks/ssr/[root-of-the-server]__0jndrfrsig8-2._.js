module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/(app)/cases/[id]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CasePage,
    "generateMetadata",
    ()=>generateMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$case$2d$detail$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/case-detail.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/live-api.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fixtures$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/fixtures.ts [app-rsc] (ecmascript)");
;
;
;
;
;
async function generateMetadata({ params }) {
    const { id } = await params;
    return {
        title: `Case ${id}`
    };
}
async function CasePage({ params }) {
    const { id } = await params;
    if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$live$2d$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["LIVE_MODE"]) return null; // Live workspace fetches the authorized case by ID.
    const record = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fixtures$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cases"].find((c)=>c.id === id);
    if (!record) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$case$2d$detail$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CaseDetail"], {
        record: record
    }, void 0, false, {
        fileName: "[project]/app/(app)/cases/[id]/page.tsx",
        lineNumber: 21,
        columnNumber: 10
    }, this);
}
}),
"[project]/app/(app)/cases/[id]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/(app)/cases/[id]/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/icon.png (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/icon.3vji6ah-tj7ne.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/app/icon.png.mjs { IMAGE => \"[project]/app/icon.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/app/icon.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 256,
    height: 256
};
}),
"[project]/components/case-detail.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CaseDetail",
    ()=>CaseDetail
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const CaseDetail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call CaseDetail() from the server but CaseDetail is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/case-detail.tsx", "CaseDetail");
}),
"[project]/components/case-detail.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$case$2d$detail$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/case-detail.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$case$2d$detail$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/lib/fixtures.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
"[project]/lib/live-api.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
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
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0jndrfrsig8-2._.js.map