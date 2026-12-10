"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpDown,
  Bookmark,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Copy,
  Download,
  Filter,
  Link2,
  Rows3,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "./providers";
import {
  ClassBadge,
  DefaultFlag,
  KpiCard,
  MiniScore,
  PageHeader,
  StatusPill,
  TierChip,
  cn,
} from "./ui";
import { cases, portfolio } from "@/lib/fixtures";
import {
  CLASS_META,
  dateShort,
  inr,
  inrShort,
  maskAccount,
  maskName,
  relative,
} from "@/lib/format";
import type { CaseRecord, IracClass, Tier } from "@/lib/types";

const VIEWS: Array<{ id: string; label: string; filter: (c: CaseRecord) => boolean }> = [
  { id: "all", label: "All cases", filter: () => true },
  {
    id: "needs",
    label: "Needs my action today",
    filter: (c) =>
      (c.tier === 1 && ["Open", "Active", "Promise Made", "Payment Pending"].includes(c.status)) ||
      c.cls === "SMA-2" ||
      c.disputes.some((d) => d.status === "Open"),
  },
  { id: "sma2", label: "SMA-2 awaiting review", filter: (c) => c.cls === "SMA-2" },
  { id: "broken", label: "Broken promises", filter: (c) => c.promises.some((p) => p.status === "Broken") },
  { id: "unverified", label: "Unverified visits", filter: (c) => c.visits.some((v) => !v.verified) },
  { id: "disputes", label: "Open disputes", filter: (c) => c.disputes.some((d) => d.status === "Open") },
  {
    id: "hardship",
    label: "Hardship",
    filter: (c) => c.sentimentReason === "Job loss" || c.sentimentReason === "Medical",
  },
  {
    id: "npa",
    label: "NPA",
    filter: (c) => ["Sub-standard", "Doubtful D1", "Doubtful D2", "Doubtful D3", "Loss"].includes(c.cls),
  },
  { id: "slip", label: "Predicted to slip in 15 days", filter: (c) => c.prognosisPct >= 65 && c.daysToNext <= 15 },
];

const PAGE_SIZE = 18;

export function CasesTable({ initialView = "all" }: { initialView?: string }) {
  const { t, role, toast } = useApp();
  const router = useRouter();
  const [view, setView] = useState(VIEWS.some((v) => v.id === initialView) ? initialView : "needs");
  const [q, setQ] = useState("");
  const [cls, setCls] = useState<string>("all");
  const [tier, setTier] = useState<string>("all");
  const [city, setCity] = useState<string>("all");
  const [page, setPage] = useState(0);
  const [compact, setCompact] = useState(false);
  const [columnsOpen, setColumnsOpen] = useState(false);
  const [visible, setVisible] = useState({
    product: true,
    prognosis: true,
    lastContact: true,
    nextAction: true,
  });

  const scopedCases = useMemo(
    () => (role === "agent" ? cases.filter((c) => c.agentId === "AG-01") : cases),
    [role]
  );

  const counts = useMemo(
    () => Object.fromEntries(VIEWS.map((v) => [v.id, scopedCases.filter(v.filter).length])),
    [scopedCases]
  );

  const filtered = useMemo(() => {
    const active = VIEWS.find((v) => v.id === view) ?? VIEWS[0];
    const needle = q.trim().toLowerCase();
    return scopedCases.filter((c) => {
      if (!active.filter(c)) return false;
      if (cls !== "all" && c.cls !== cls) return false;
      if (tier !== "all" && String(c.tier) !== tier) return false;
      if (city !== "all" && c.city !== city) return false;
      if (!needle) return true;
      return (
        c.name.toLowerCase().includes(needle) ||
        c.id.toLowerCase().includes(needle) ||
        c.pin.includes(needle) ||
        c.accountLast4.includes(needle) ||
        c.city.toLowerCase().includes(needle) ||
        c.agentName.toLowerCase().includes(needle)
      );
    });
  }, [scopedCases, view, q, cls, tier, city]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pages - 1);
  const rows = filtered.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const exportCsv = () => {
    const header = [
      "Case",
      "Borrower",
      "Account",
      "Product",
      "Class",
      "Tier",
      "Overdue days",
      "Amount due",
      "Score",
      "Status",
      "Agent",
    ];
    const lines = filtered.map((c) =>
      [
        c.id,
        maskName(c, role),
        maskAccount(c, role),
        c.product,
        c.cls,
        `Tier ${c.tier}`,
        c.overdueDays,
        c.amountDue,
        c.score,
        c.status,
        c.agentName,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const blob = new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "recoveriq-cases.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast(`${filtered.length} rows exported with role masking applied`);
  };

  const activeView = VIEWS.find((v) => v.id === view) ?? VIEWS[0];

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Workspace · Cases"
        title={t("cases.title")}
        subtitle={t("cases.subtitle")}
        actions={
          <>
            <button className="btn btn-secondary" onClick={exportCsv}>
              <Download size={13} /> {t("common.export")}
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
                toast(t("toast.copied"));
              }}
            >
              <Link2 size={13} /> {t("common.copyLink")}
            </button>
            {(role === "l2" || role === "l1") && (
              <button className="btn btn-primary" onClick={() => router.push("/allocation")}>
                <SlidersHorizontal size={13} /> Allocate
              </button>
            )}
          </>
        }
      />

      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KpiCard
          label="Cases in view"
          value={String(filtered.length)}
          note={role === "agent" ? `of ${scopedCases.length} assigned to AG-01` : `of ${scopedCases.length} in scope`}
          tone="royal"
          icon={<Briefcase size={13} />}
        />
        <KpiCard
          label="Outstanding"
          value={inrShort(filtered.reduce((s, c) => s + c.amountDue, 0))}
          note="principal + interest + penal"
          tone="emerald"
          icon={<Wallet size={13} />}
        />
        <KpiCard
          label="At risk"
          value={inrShort(filtered.filter((c) => c.tier === 1).reduce((s, c) => s + c.amountDue, 0))}
          note="Tier 1 exposure"
          tone="gold"
          icon={<ShieldAlert size={13} />}
        />
        <KpiCard
          label="Need action"
          value={String(counts.needs)}
          note="due today"
          tone="plum"
          icon={<CheckCircle2 size={13} />}
        />
      </div>

      <div className="mb-3 flex gap-1.5 overflow-x-auto scroll-thin pb-1">
        {VIEWS.map((v) => (
          <button
            key={v.id}
            onClick={() => {
              setView(v.id);
              setPage(0);
            }}
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
              view === v.id
                ? "border-royal/40 bg-ice text-royal"
                : "border-line bg-surface text-text2 hover:bg-surface2"
            )}
          >
            {v.label}
            <span
              className={cn(
                "num rounded-full px-1.5 py-0.5 text-[9px] font-semibold",
                view === v.id ? "bg-royal text-white" : "bg-surface2 text-text3"
              )}
            >
              {counts[v.id]}
            </span>
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 border-b border-line px-3 py-2.5">
          <div className="relative min-w-[180px] flex-1">
            <Search size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text3" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(0);
              }}
              placeholder="Search name, case, account last 4, pin code"
              className="input h-8 pl-9 text-[11.5px]"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <Filter size={12} className="text-text3" />
            <select
              className="select h-8 w-auto text-[11px]"
              value={cls}
              onChange={(e) => {
                setCls(e.target.value);
                setPage(0);
              }}
            >
              <option value="all">All classes</option>
              {Object.keys(CLASS_META).map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
            <select
              className="select h-8 w-auto text-[11px]"
              value={tier}
              onChange={(e) => {
                setTier(e.target.value);
                setPage(0);
              }}
            >
              <option value="all">All tiers</option>
              <option value="1">Tier 1</option>
              <option value="2">Tier 2</option>
              <option value="3">Tier 3</option>
            </select>
            <select
              className="select h-8 w-auto text-[11px]"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setPage(0);
              }}
            >
              <option value="all">All cities</option>
              {["Mumbai", "Pune", "Nagpur", "Bengaluru", "Hyderabad"].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="relative ml-auto flex items-center gap-1">
            <button
              className={cn("icon-btn", compact && "bg-surface2 text-royal")}
              onClick={() => setCompact((v) => !v)}
              title={t("common.density")}
            >
              <Rows3 size={14} />
            </button>
            <button className="icon-btn" onClick={() => setColumnsOpen((v) => !v)} title={t("common.columns")}>
              <Columns3 size={14} />
            </button>
            <button className="icon-btn" onClick={() => toast("View saved to your profile")} title={t("common.savedViews")}>
              <Bookmark size={14} />
            </button>
            {columnsOpen && (
              <div className="card-raise absolute right-0 top-9 z-40 w-[190px] p-2">
                <div className="mb-1 px-1 text-[9px] font-bold uppercase tracking-[0.1em] text-text3">Columns</div>
                {[
                  ["product", "Product"],
                  ["prognosis", "Prognosis"],
                  ["lastContact", "Last contact"],
                  ["nextAction", "Next action"],
                ].map(([key, label]) => (
                  <label key={key} className="flex cursor-pointer items-center gap-2 rounded px-1 py-1 text-[11px] text-text2 hover:bg-surface2">
                    <input
                      type="checkbox"
                      checked={visible[key as keyof typeof visible]}
                      onChange={(e) => setVisible((v) => ({ ...v, [key]: e.target.checked }))}
                      className="accent-[var(--royal-600)]"
                    />
                    {label}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="divide-y divide-line md:hidden">
          {rows.map((c) => (
            <button
              key={`m-${c.id}`}
              type="button"
              onClick={() => router.push(`/cases/${c.id}`)}
              className="flex w-full flex-col gap-2 px-4 py-3 text-left transition-colors hover:bg-surface2/60"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <TierChip tier={c.tier} showLabel={false} />
                  <ClassBadge cls={c.cls} withRule={false} />
                </div>
                <span className="num text-[13px] font-bold text-text1">{inrShort(c.amountDue)}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[13px] font-semibold text-text1">{maskName(c, role)}</div>
                  <div className="mono text-[10px] text-text3">{c.id} · {maskAccount(c, role)} · {c.city}</div>
                </div>
                <StatusPill status={c.status} />
              </div>
              <div className="flex items-center justify-between text-[10.5px] text-text3">
                <span>{c.product} · {c.overdueDays}d overdue</span>
                <span>{c.agentName}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="table-wrap hidden max-h-[calc(100vh-330px)] overflow-auto scroll-thin md:block">
          <table className="data">
            <thead>
              <tr>
                <th>Priority</th>
                <th>Class</th>
                <th>Default</th>
                <th>Borrower</th>
                <th>Loan account</th>
                {visible.product && <th>Product</th>}
                <th className="text-right">Overdue</th>
                <th className="text-right">Amount due</th>
                <th>Score</th>
                {visible.prognosis && <th>Prognosis</th>}
                <th>Agent</th>
                {visible.lastContact && <th>Last contact</th>}
                {visible.nextAction && <th>Next action</th>}
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr
                  key={c.id}
                  onClick={() => router.push(`/cases/${c.id}`)}
                  className="cursor-pointer"
                  style={{ height: compact ? 38 : 50 }}
                >
                  <td>
                    <TierChip tier={c.tier} showLabel={false} />
                  </td>
                  <td>
                    <ClassBadge cls={c.cls} withRule={false} />
                  </td>
                  <td>
                    <DefaultFlag flagged={c.defaultFlag} />
                  </td>
                  <td>
                    <div className="font-semibold text-text1">{maskName(c, role)}</div>
                    <div className="text-[9.5px] text-text3">
                      {c.city} · {c.pin}
                    </div>
                  </td>
                  <td>
                    <div className="mono text-[10.5px] text-text2">{maskAccount(c, role)}</div>
                    <div className="text-[9px] text-text3">{c.id}</div>
                  </td>
                  {visible.product && <td className="text-text2">{c.product}</td>}
                  <td className="num text-right">
                    <span style={{ color: c.overdueDays > 90 ? "var(--sev-3)" : "var(--text-1)" }}>{c.overdueDays}d</span>
                  </td>
                  <td className="num text-right" title={`Principal ${inr(c.principal)} · Interest ${inr(c.interest)} · Penal ${inr(c.penal)}`}>
                    <div className="font-semibold">{inrShort(c.amountDue)}</div>
                    <div className="text-[9px] text-text3">P {inrShort(c.principal)}</div>
                  </td>
                  <td>
                    <MiniScore score={c.score} />
                  </td>
                  {visible.prognosis && (
                    <td>
                      <div className="flex items-center gap-1.5">
                        <div className="h-1 w-8 overflow-hidden rounded-full bg-surface2">
                          <div className="h-full rounded-full bg-plum" style={{ width: `${c.prognosisPct}%` }} />
                        </div>
                        <span className="num text-[10px] font-semibold text-plum">{c.prognosisPct}%</span>
                      </div>
                      <div className="text-[9px] text-text3">in {c.daysToNext}d</div>
                    </td>
                  )}
                  <td>
                    <div className="flex items-center gap-1.5">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-ice text-[8px] font-bold text-royal">
                        {c.agentName.split(" ").map((p) => p[0]).join("")}
                      </span>
                      <span className="max-w-[80px] truncate text-[10.5px] text-text2">{c.agentName}</span>
                    </div>
                  </td>
                  {visible.lastContact && <td className="text-[10.5px] text-text3">{relative(c.lastContact)}</td>}
                  {visible.nextAction && <td className="max-w-[130px] truncate text-[10.5px] text-text2">{c.nextAction}</td>}
                  <td>
                    <StatusPill status={c.status} />
                  </td>
                  <td>
                    <ChevronRight size={13} className="text-text3" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && (
            <div className="px-6 py-12 text-center">
              <p className="text-[13px] font-semibold text-text1">No cases match this view</p>
              <p className="mt-1 text-[11.5px] text-text3">Clear a filter or choose another saved view.</p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-3 py-2">
          <div className="flex items-center gap-2 text-[10.5px] text-text3">
            <span>
              Showing <b className="text-text1">{filtered.length === 0 ? 0 : safePage * PAGE_SIZE + 1}–{Math.min(filtered.length, (safePage + 1) * PAGE_SIZE)}</b> of{" "}
              {filtered.length}
            </span>
            <span className="hidden items-center gap-1 sm:flex">
              <ArrowUpDown size={10} /> sorted by tier, then score, then overdue days
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button className="icon-btn !h-7 !w-7" disabled={safePage === 0} onClick={() => setPage((p) => Math.max(0, p - 1))}>
              <ChevronLeft size={14} />
            </button>
            {Array.from({ length: Math.min(5, pages) }, (_, i) => {
              const n = Math.max(0, Math.min(pages - 5, safePage - 2)) + i;
              return (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className={cn(
                    "h-7 min-w-7 rounded-md px-1.5 text-[10.5px] font-semibold",
                    n === safePage ? "bg-royal text-white" : "text-text2 hover:bg-surface2"
                  )}
                >
                  {n + 1}
                </button>
              );
            })}
            <span className="px-1 text-[10px] text-text3">of {pages}</span>
            <button className="icon-btn !h-7 !w-7" disabled={safePage >= pages - 1} onClick={() => setPage((p) => Math.min(pages - 1, p + 1))}>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2 text-[9.5px] text-text3">
        <span className="flex items-center gap-1">
          <Copy size={9} /> Masking follows your role.
        </span>
        <span>·</span>
        <span>ID numbers are never rendered.</span>
        <span>·</span>
        <span>{activeView.label}</span>
      </div>
    </div>
  );
}
