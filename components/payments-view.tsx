"use client";

import {
  ArrowRight,
  Banknote,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  CreditCard,
  Download,
  FileCheck2,
  Landmark,
  Link2,
  RefreshCw,
  Search,
  ShieldCheck,
  TriangleAlert,
  Wallet,
  X,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "./providers";
import {
  CardHeader,
  ClassBadge,
  HashBadge,
  InfoNote,
  KpiCard,
  Modal,
  MoneySplit,
  PageHeader,
  ProgressBar,
  StatusPill,
  cn,
} from "./ui";
import { BarChart } from "./charts";
import { cases } from "@/lib/fixtures";
import { dateShort, dateTime, inr, inrShort, maskAccount, maskName, relative, timeOnly } from "@/lib/format";
import type { CaseRecord, Payment } from "@/lib/types";

interface LedgerRow extends Payment {
  record: CaseRecord;
}

const LEDGER: LedgerRow[] = cases
  .flatMap((c) => c.payments.map((p) => ({ ...p, record: c })))
  .sort((a, b) => (a.at < b.at ? 1 : -1));

const RECON = [
  { id: "SET-88410", gateway: "pay_9f2c41ab77d0", amount: 42500, caseId: "RCV-24012", status: "Matched", note: "Posted to the ledger at 09:31" },
  { id: "SET-88409", gateway: "pay_71b3de40c9a2", amount: 18400, caseId: "RCV-24187", status: "Matched", note: "Posted to the ledger at 09:12" },
  { id: "SET-88408", gateway: "pay_2a8c90fe11b4", amount: 76400, caseId: "RCV-24201", status: "Amount differs", note: "Ledger shows ₹76,000 · gateway ₹76,400" },
  { id: "SET-88407", gateway: "pay_c4e109ba82f6", amount: 12800, caseId: "RCV-24233", status: "Missing in ledger", note: "Confirmation received, not yet posted" },
  { id: "SET-88406", gateway: "pay_08d7fa2b19c3", amount: 9600, caseId: "RCV-24163", status: "Matched", note: "Posted to the ledger at 08:44" },
  { id: "SET-88405", gateway: "pay_55a1c7d20e88", amount: 31200, caseId: "RCV-24088", status: "Duplicate", note: "Second confirmation for the same payment" },
];

const MODES = ["UPI", "Net banking", "Card", "Payment link"] as const;

export function PaymentsView() {
  const { t, role, toast } = useApp();
  const [tab, setTab] = useState<"ledger" | "recon" | "appropriation" | "receipts">("ledger");
  const [query, setQuery] = useState("");
  const [collectOpen, setCollectOpen] = useState(false);
  const [receipt, setReceipt] = useState<LedgerRow | null>(null);
  const [ledger, setLedger] = useState<LedgerRow[]>(LEDGER);

  const [target, setTarget] = useState<CaseRecord>(cases[5]);
  const [amount, setAmount] = useState(String(cases[5].cureAmount));
  const [mode, setMode] = useState<(typeof MODES)[number]>("UPI");
  const [stage, setStage] = useState<"idle" | "pending" | "confirming" | "paid">("idle");
  const [search, setSearch] = useState("");

  const scopedLedger = useMemo(
    () => (role === "agent" ? ledger.filter((p) => p.record.agentId === "AG-01") : ledger),
    [ledger, role]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return scopedLedger;
    return scopedLedger.filter(
      (p) =>
        p.id.toLowerCase().includes(q) ||
        p.record.id.toLowerCase().includes(q) ||
        p.record.name.toLowerCase().includes(q) ||
        p.gatewayId.toLowerCase().includes(q)
    );
  }, [query, scopedLedger]);

  const confirmedToday = scopedLedger.filter((p) => p.status === "Paid" && p.at.slice(0, 10) === "2026-12-02");
  const pending = scopedLedger.filter((p) => p.status === "Pending" || p.status === "Confirming");
  const failed = scopedLedger.filter((p) => p.status === "Failed");
  const matched = RECON.filter((r) => r.status === "Matched").length;

  const targetOptions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return cases.slice(0, 6);
    return cases
      .filter((c) => c.id.toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.accountLast4.includes(q))
      .slice(0, 6);
  }, [search]);

  const resetCollect = () => {
    setStage("idle");
    setAmount(String(target.cureAmount));
    setSearch("");
  };

  const completePayment = () => {
    const value = Math.max(1, Number(amount) || target.cureAmount);
    const payment: LedgerRow = {
      id: `PAY-${Math.round(value).toString().slice(-6)}`,
      amount: value,
      mode,
      status: "Paid",
      source: "Borrower",
      at: "2026-12-02T14:06:00+05:30",
      gatewayId: `pay_${target.accountLast4}c41ab77d0e2f`,
      record: target,
    };
    setLedger((prev) => [payment, ...prev]);
    setStage("paid");
    toast(`Payment confirmed · ${inr(value)} · ${target.id}`);
  };

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Field · Payments"
        title={t("pay.title")}
        subtitle={t("pay.subtitle")}
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("Settlement report exported")}>
              <Download size={13} /> {t("common.export")}
            </button>
            <button
              className="btn btn-primary"
              onClick={() => {
                resetCollect();
                setCollectOpen(true);
              }}
            >
              <Banknote size={13} /> {t("pay.compose")}
            </button>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <ShieldCheck size={12} className="text-emerald" />
          <span className="font-semibold text-text1">Paid means the gateway signed it</span>
          <span className="text-text3">Confirmation is verified, then posted once. Duplicates never change the balance.</span>
          {role !== "agent" && (
            <span className="ml-auto tag bg-emerald-bg text-emerald">
              <CheckCircle2 size={9} /> {matched} of {RECON.length} reconciled
            </span>
          )}
        </div>
      </PageHeader>

      <div className={cn("grid grid-cols-2 gap-3 md:grid-cols-3", role === "agent" ? "xl:grid-cols-4" : "xl:grid-cols-5")}>
        <KpiCard label="Confirmed today" value={inr(confirmedToday.reduce((s, p) => s + p.amount, 0))} delta={role === "agent" ? "assigned scope" : "+12.1%"} note={`${confirmedToday.length} payments`} tone="emerald" icon={<CheckCircle2 size={13} />} />
        <KpiCard label="Awaiting confirmation" value={String(pending.length)} delta="gateway pending" note={inr(pending.reduce((s, p) => s + p.amount, 0))} tone="gold" icon={<Clock3 size={13} />} />
        <KpiCard label="Failed or returned" value={String(failed.length)} delta="0.6% of attempts" note="retry inside the window" tone="plum" icon={<TriangleAlert size={13} />} />
        {role !== "agent" && (
          <KpiCard label="Reconciled" value={`${Math.round((matched / RECON.length) * 100)}%`} delta="2 to review" note="gateway against ledger" tone="royal" icon={<RefreshCw size={13} />} />
        )}
        <KpiCard label="Average ticket" value={inrShort(scopedLedger.reduce((s, p) => s + p.amount, 0) / Math.max(1, scopedLedger.length))} delta={role === "agent" ? "own cases" : "+3.4%"} note="confirmed payments" tone="royal" icon={<Wallet size={13} />} />
      </div>

      <div className="mt-3 flex gap-1.5 overflow-x-auto scroll-thin pb-1">
        {(
          [
            { id: "ledger", label: "Payment ledger" },
            ...(role === "agent" ? [] : [{ id: "recon" as const, label: t("pay.reconciliation") }]),
            { id: "appropriation", label: t("pay.appropriation") },
            { id: "receipts", label: "Receipts" },
          ] as Array<{ id: "ledger" | "recon" | "appropriation" | "receipts"; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors",
              tab === item.id ? "border-royal/40 bg-ice text-royal" : "border-line bg-surface text-text2 hover:bg-surface2"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "ledger" && (
        <section className="card mt-2 overflow-hidden">
          <div className="flex flex-wrap items-center gap-2 border-b border-line px-3 py-2.5">
            <div className="relative min-w-[180px] flex-1">
              <Search size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text3" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search payment, case, borrower or gateway id"
                className="input h-8 pl-9 text-[11.5px]"
              />
            </div>
            <span className="tag bg-surface2 text-text3">{filtered.length} payments</span>
            <span className="tag bg-ice text-royal">Idempotency enforced</span>
          </div>
          <div className="divide-y divide-line md:hidden">
            {filtered.slice(0, 20).map((p) => (
              <div key={`m-${p.id}`} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="mono text-[10.5px] font-semibold text-royal">{p.record.id}</span>
                    <span className="text-[10px] text-text3">{p.mode} · {relative(p.at)}</span>
                  </div>
                  <div className="truncate text-[12.5px] font-semibold text-text1">{maskName(p.record, role)}</div>
                  <div className="mono text-[9.5px] text-text3">{p.id} · {maskAccount(p.record, role)}</div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="num text-[13px] font-bold text-text1">{inr(p.amount)}</div>
                  <div className="mt-1 flex items-center justify-end gap-2">
                    <span
                      className="chip"
                      style={{
                        background:
                          p.status === "Paid"
                            ? "var(--emerald-100)"
                            : p.status === "Pending" || p.status === "Confirming"
                            ? "var(--gold-100)"
                            : "color-mix(in srgb, var(--sev-3) 13%, transparent)",
                        color:
                          p.status === "Paid"
                            ? "var(--emerald-600)"
                            : p.status === "Pending" || p.status === "Confirming"
                            ? "#7a5c0e"
                            : "var(--sev-3)",
                      }}
                    >
                      {p.status}
                    </span>
                    <button
                      className="text-[10.5px] font-semibold text-royal"
                      onClick={() => setReceipt(p)}
                      disabled={p.status !== "Paid"}
                    >
                      Receipt
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="table-wrap hidden max-h-[540px] overflow-auto scroll-thin md:block">
            <table className="data">
              <thead>
                <tr>
                  <th>Payment</th>
                  <th>Case</th>
                  <th>Borrower</th>
                  <th className="text-right">Amount</th>
                  <th>Mode</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>When</th>
                  <th>Gateway</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 40).map((p) => (
                  <tr key={p.id}>
                    <td className="mono text-[10px]">{p.id}</td>
                    <td className="mono text-[10px] text-royal">{p.record.id}</td>
                    <td>
                      <div className="text-[11px] font-medium text-text1">{maskName(p.record, role)}</div>
                      <div className="mono text-[9px] text-text3">{maskAccount(p.record, role)}</div>
                    </td>
                    <td className="num text-right font-semibold">{inr(p.amount)}</td>
                    <td className="text-[10.5px]">{p.mode}</td>
                    <td className="text-[10.5px] text-text2">{p.source}</td>
                    <td>
                      <span
                        className="chip"
                        style={{
                          background:
                            p.status === "Paid"
                              ? "var(--emerald-100)"
                              : p.status === "Pending" || p.status === "Confirming"
                              ? "var(--gold-100)"
                              : "color-mix(in srgb, var(--sev-3) 13%, transparent)",
                          color:
                            p.status === "Paid"
                              ? "var(--emerald-600)"
                              : p.status === "Pending" || p.status === "Confirming"
                              ? "#7a5c0e"
                              : "var(--sev-3)",
                        }}
                      >
                        {p.status === "Paid" ? <CheckCircle2 size={9} /> : p.status === "Failed" ? <XCircle size={9} /> : <Clock3 size={9} />}
                        {p.status}
                      </span>
                    </td>
                    <td className="text-[10px] text-text3">{relative(p.at)}</td>
                    <td className="mono text-[9.5px] text-text3">{p.gatewayId.slice(0, 15)}…</td>
                    <td>
                      <button
                        className="text-[10px] font-semibold text-royal"
                        onClick={() => setReceipt(p)}
                        disabled={p.status !== "Paid"}
                      >
                        Receipt
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-3 py-2 text-[9.5px] text-text3">
            <span className="flex items-center gap-1">
              <ShieldCheck size={10} className="text-emerald" /> A case can read Paid while arrears remain. It closes only when all
              dues are cleared.
            </span>
            <span className="flex items-center gap-1">
              <Link2 size={10} /> Every payment carries an idempotency key.
            </span>
          </div>
        </section>
      )}

      {tab === "recon" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card overflow-hidden xl:col-span-8">
            <div className="border-b border-line px-4 py-3">
              <CardHeader title="Gateway against ledger" subtitle="Settlement file from the gateway, matched to posted payments" action={<span className="tag bg-ice text-royal">02 Dec</span>} />
            </div>
            <div className="table-wrap overflow-x-auto scroll-thin">
              <table className="data">
                <thead>
                  <tr>
                    <th>Settlement</th>
                    <th>Gateway reference</th>
                    <th>Case</th>
                    <th className="text-right">Amount</th>
                    <th>Status</th>
                    <th>Note</th>
                  </tr>
                </thead>
                <tbody>
                  {RECON.map((r) => (
                    <tr key={r.id}>
                      <td className="mono text-[10px]">{r.id}</td>
                      <td className="mono text-[9.5px] text-text3">{r.gateway.slice(0, 18)}…</td>
                      <td className="mono text-[10px] text-royal">{r.caseId}</td>
                      <td className="num text-right font-semibold">{inr(r.amount)}</td>
                      <td>
                        <span
                          className="chip"
                          style={{
                            background:
                              r.status === "Matched"
                                ? "var(--emerald-100)"
                                : r.status === "Duplicate"
                                ? "var(--plum-100)"
                                : "var(--gold-100)",
                            color:
                              r.status === "Matched"
                                ? "var(--emerald-600)"
                                : r.status === "Duplicate"
                                ? "var(--plum-600)"
                                : "#7a5c0e",
                          }}
                        >
                          {r.status === "Matched" ? <CheckCircle2 size={9} /> : <TriangleAlert size={9} />}
                          {r.status}
                        </span>
                      </td>
                      <td className="text-[10px] text-text3">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-line px-4 py-2">
              <button className="btn btn-secondary btn-sm" onClick={() => toast("Reconciliation re-run · 4 matched · 2 need review")}>
                <RefreshCw size={11} /> Re-run match
              </button>
              <button className="btn btn-quiet btn-sm" onClick={() => toast("Amount difference flagged to the gateway desk")}>
                <TriangleAlert size={11} /> Flag difference
              </button>
              <span className="ml-auto text-[9.5px] text-text3">A duplicate confirmation shows “Already posted”.</span>
            </div>
          </section>

          <aside className="space-y-3 xl:col-span-4">
            <section className="card p-4">
              <CardHeader title="Settlement summary" subtitle="Today's gateway file" />
              <div className="mt-2 space-y-1.5">
                {[
                  ["Gross collected", inr(842600)],
                  ["Gateway fee", `− ${inr(8426)}`],
                  ["Net settled", inr(834174)],
                  ["Ledger posted", inr(826400)],
                ].map(([k, v], i) => (
                  <div key={k} className={cn("flex items-center justify-between text-[10.5px]", i === 3 && "border-t border-line pt-1.5 font-semibold")}>
                    <span className="text-text3">{k}</span>
                    <span className="num text-text1">{v}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2 rounded-lg bg-gold-bg px-2.5 py-2 text-[9.5px] text-text2">
                <b className="text-text1">₹7,774 is not yet posted.</b> Two settlements need a manual match before the ledger closes.
              </div>
            </section>
            <section className="card p-4">
              <CardHeader title="Match quality" subtitle="Last 30 days" />
              <div className="mt-2 space-y-2">
                {[
                  { label: "Auto-matched", value: 94.2, tone: "var(--emerald-600)" },
                  { label: "Manual review", value: 5.1, tone: "var(--gold-500)" },
                  { label: "Unresolved", value: 0.7, tone: "var(--sev-3)" },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="mb-1 flex justify-between text-[10px]">
                      <span className="text-text2">{m.label}</span>
                      <span className="num text-text1">{m.value}%</span>
                    </div>
                    <ProgressBar value={m.value} tone={m.tone} height={4} />
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      )}

      {tab === "appropriation" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card p-4 xl:col-span-7">
            <CardHeader title="Appropriation preview" subtitle="How a payment is applied to the account" action={<span className="tag bg-surface2 text-text3">Read-only</span>} />
            <div className="mt-3 rounded-lg border border-line p-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[9px] uppercase tracking-wide text-text3">Borrower</div>
                  <div className="text-[13px] font-semibold text-text1">{maskName(target, role)}</div>
                  <div className="mono text-[9.5px] text-text3">{target.id} · {maskAccount(target, role)}</div>
                </div>
                <ClassBadge cls={target.cls} />
              </div>
              <div className="mt-3">
                <MoneySplit principal={target.principal * 0.06} interest={target.interest} penal={target.penal} />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  ["Amount due", inr(target.amountDue)],
                  ["Cure amount", inr(target.cureAmount)],
                  ["Clear all arrears", inr(target.clearAmount)],
                  ["Payment applied", inr(Number(amount) || target.cureAmount)],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-surface2 px-2.5 py-2">
                    <div className="text-[8.5px] uppercase tracking-wide text-text3">{k}</div>
                    <div className="num text-[12px] font-semibold text-text1">{v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3">
              <div className="label">Order of application</div>
              <div className="space-y-1.5">
                {[
                  { label: "Penal charges", note: "Not compounded", tone: "var(--gold-500)" },
                  { label: "Interest due", note: "Simple interest", tone: "var(--plum-600)" },
                  { label: "Principal arrears", note: "Reduces the outstanding", tone: "var(--royal-600)" },
                ].map((row, i) => (
                  <div key={row.label} className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-surface2 text-[9px] font-bold text-text2">{i + 1}</span>
                    <span className="h-2 w-2 rounded-full" style={{ background: row.tone }} />
                    <span className="text-[10.5px] font-medium text-text1">{row.label}</span>
                    <span className="ml-auto text-[9px] text-text3">{row.note}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-2">
              <InfoNote tone="gold">
                On an NPA account, interest is held in suspense and is not counted as recovered income. The appropriation preview is
                shown before the borrower pays.
              </InfoNote>
            </div>
          </section>

          <aside className="space-y-3 xl:col-span-5">
            <section className="card p-4">
              <CardHeader title="Recovery mix" subtitle="Confirmed money by source, this month" />
              <BarChart
                data={[
                  { label: "Borrower page", value: 62, color: "var(--chart-2)" },
                  { label: "Field agent", value: 24, color: "var(--chart-1)" },
                  { label: "Manager call", value: 9, color: "var(--chart-4)" },
                  { label: "Other", value: 5, color: "var(--chart-7)" },
                ]}
                height={170}
                format={(v) => `${v}%`}
              />
              <div className="mt-2 flex justify-between text-[9.5px] text-text3">
                <span>62% self-cure through the secure link</span>
                <span className="font-semibold text-emerald">Best cost per ₹1</span>
              </div>
            </section>
            <section className="card p-4">
              <CardHeader title="Closed only when cleared" subtitle="The rule that keeps the ledger honest" />
              <div className="mt-2 space-y-1.5 text-[10.5px]">
                <div className="rounded-lg bg-surface2 px-2.5 py-2">
                  <div className="flex justify-between"><span className="text-text3">Amount due</span><span className="num font-semibold text-text1">{inr(target.amountDue)}</span></div>
                  <div className="mt-1 flex justify-between"><span className="text-text3">Paid so far</span><span className="num font-semibold text-emerald">{inr(target.amountDue * 0.42)}</span></div>
                  <div className="mt-1 flex justify-between border-t border-line pt-1"><span className="text-text3">Arrears remaining</span><span className="num font-semibold text-crimson">{inr(target.amountDue * 0.58)}</span></div>
                </div>
                <p className="text-[9.5px] leading-relaxed text-text3">
                  The case stays open until every arrears rupee is cleared and confirmed. A paid instalment alone does not close it.
                </p>
              </div>
            </section>
          </aside>
        </div>
      )}

      {tab === "receipts" && (
        <div className="mt-2 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {ledger
            .filter((p) => p.status === "Paid")
            .slice(0, 9)
            .map((p) => (
              <section key={p.id} className="card p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-bg text-emerald">
                      <FileCheck2 size={14} />
                    </span>
                    <div>
                      <div className="mono text-[9.5px] text-text3">{p.id}</div>
                      <div className="text-[11.5px] font-semibold text-text1">{inr(p.amount)}</div>
                    </div>
                  </div>
                  <span className="tag bg-emerald-bg text-emerald">Confirmed</span>
                </div>
                <div className="mt-2 space-y-1 text-[9.5px]">
                  <div className="flex justify-between"><span className="text-text3">Borrower</span><span className="text-text1">{maskName(p.record, role)}</span></div>
                  <div className="flex justify-between"><span className="text-text3">Case</span><span className="mono text-royal">{p.record.id}</span></div>
                  <div className="flex justify-between"><span className="text-text3">Mode</span><span className="text-text1">{p.mode}</span></div>
                  <div className="flex justify-between"><span className="text-text3">When</span><span className="text-text1">{dateShort(p.at)} · {timeOnly(p.at)}</span></div>
                </div>
                <div className="mt-2">
                  <HashBadge hash={p.gatewayId} />
                </div>
                <button className="btn btn-secondary btn-sm mt-2 w-full" onClick={() => setReceipt(p)}>
                  <Download size={11} /> Open receipt
                </button>
              </section>
            ))}
        </div>
      )}

      <Modal
        open={collectOpen}
        onClose={() => {
          setCollectOpen(false);
          resetCollect();
        }}
        title="Collect payment"
        subtitle="Confirmed only after the gateway signs the response"
        width={620}
        footer={
          <>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setCollectOpen(false);
                resetCollect();
              }}
            >
              Close
            </button>
            {stage === "idle" && (
              <button
                className="btn btn-primary"
                onClick={() => {
                  setStage("pending");
                  toast("Payment link created · awaiting the borrower");
                }}
              >
                <Link2 size={12} /> Create payment link
              </button>
            )}
            {stage === "pending" && (
              <button
                className="btn btn-primary"
                onClick={() => {
                  setStage("confirming");
                  toast("Gateway response received · verifying the signature");
                }}
              >
                <RefreshCw size={12} /> Check gateway
              </button>
            )}
            {stage === "confirming" && (
              <button className="btn btn-success" onClick={completePayment}>
                <ShieldCheck size={12} /> Verify and post
              </button>
            )}
            {stage === "paid" && (
              <button
                className="btn btn-primary"
                onClick={() => {
                  setCollectOpen(false);
                  resetCollect();
                }}
              >
                <Check size={12} /> Done
              </button>
            )}
          </>
        }
      >
        <div className="mb-3 flex items-center gap-1">
          {["Started", "Pending", "Confirming", "Paid"].map((s, i) => {
            const index = ["idle", "pending", "confirming", "paid"].indexOf(stage);
            return (
              <div key={s} className="flex flex-1 items-center gap-1">
                <span
                  className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-[8px] font-bold"
                  style={{
                    background: i <= index ? "var(--royal-600)" : "var(--surface-2)",
                    color: i <= index ? "#fff" : "var(--text-3)",
                  }}
                >
                  {i < index ? <Check size={9} /> : i + 1}
                </span>
                <span className="text-[9.5px] font-medium text-text2">{s}</span>
                {i < 3 && <span className="h-px flex-1" style={{ background: i < index ? "var(--royal-600)" : "var(--line)" }} />}
              </div>
            );
          })}
        </div>

        {stage === "idle" && (
          <>
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text3" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search case, borrower or account last 4"
                className="input h-8 pl-8 text-[11.5px]"
              />
            </div>
            <div className="mt-2 max-h-[150px] space-y-1 overflow-y-auto scroll-thin">
              {targetOptions.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setTarget(c);
                    setAmount(String(c.cureAmount));
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left",
                    target.id === c.id ? "border-royal/40 bg-ice/60" : "border-line hover:bg-surface2"
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[10.5px] font-semibold text-text1">{maskName(c, role)}</div>
                    <div className="text-[8.5px] text-text3">{c.id} · {inr(c.cureAmount)} cure · {c.city}</div>
                  </div>
                  <ClassBadge cls={c.cls} withRule={false} />
                </button>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div>
                <label className="label">Amount</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="input num text-[13px] font-semibold"
                />
              </div>
              <div>
                <label className="label">Mode</label>
                <select className="select text-[11.5px]" value={mode} onChange={(e) => setMode(e.target.value as (typeof MODES)[number])}>
                  {MODES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between rounded-lg bg-surface2 px-2.5 py-2 text-[10px]">
              <span className="text-text3">Idempotency key</span>
              <span className="mono text-text1">idem_{target.id.toLowerCase()}_02</span>
            </div>
          </>
        )}

        {stage !== "idle" && (
          <div>
            <div className="rounded-lg border border-line p-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[9px] uppercase tracking-wide text-text3">Paying</div>
                  <div className="text-[13px] font-semibold text-text1">{maskName(target, role)}</div>
                  <div className="text-[9.5px] text-text3">{target.id} · {mode}</div>
                </div>
                <div className="num text-[20px] font-bold text-text1">{inr(Number(amount) || target.cureAmount)}</div>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-[9.5px]">
                <div className="rounded bg-surface2 px-2 py-1.5">
                  <div className="text-text3">Gateway</div>
                  <div className="mono text-text1">pay_{target.accountLast4}c41ab77d0e2f</div>
                </div>
                <div className="rounded bg-surface2 px-2 py-1.5">
                  <div className="text-text3">Signature</div>
                  <div className="text-text1">{stage === "pending" ? "Waiting" : stage === "confirming" ? "Verifying" : "Verified"}</div>
                </div>
              </div>
            </div>
            <div className="mt-3 space-y-1.5">
              {[
                { label: "Payment link created", done: true },
                { label: "Borrower authorised at the gateway", done: stage !== "pending" },
                { label: "Signed confirmation verified", done: stage === "paid" },
                { label: "Posted to the ledger once", done: stage === "paid" },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-1.5">
                  <span
                    className="grid h-4 w-4 place-items-center rounded-full"
                    style={{
                      background: row.done ? "var(--emerald-100)" : "var(--surface-2)",
                      color: row.done ? "var(--emerald-600)" : "var(--text-3)",
                    }}
                  >
                    {row.done ? <Check size={9} strokeWidth={3} /> : <Clock3 size={8} />}
                  </span>
                  <span className="text-[10px] text-text2">{row.label}</span>
                  {!row.done && <span className="ml-auto text-[8.5px] text-text3">pending</span>}
                </div>
              ))}
            </div>
            {stage === "paid" && (
              <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-bg px-3 py-2 text-[10.5px] text-text2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald" />
                <div>
                  <b className="text-text1">Paid and posted.</b> A receipt is available and the balance is updated. A second
                  confirmation for the same gateway payment shows “Already posted”.
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      <Modal
        open={Boolean(receipt)}
        onClose={() => setReceipt(null)}
        title="Payment receipt"
        subtitle={receipt ? `${receipt.id} · ${dateTime(receipt.at)}` : ""}
        width={520}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setReceipt(null)}>Close</button>
            <button className="btn btn-primary" onClick={() => toast("Receipt downloaded with the gateway signature")}>
              <Download size={12} /> Download
            </button>
          </>
        }
      >
        {receipt && (
          <div>
            <div className="rounded-xl border border-line p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-royal text-white">
                    <Landmark size={16} />
                  </span>
                  <div>
                    <div className="text-[12px] font-bold text-text1">RecoverIQ</div>
                    <div className="text-[9px] text-text3">Collections receipt</div>
                  </div>
                </div>
                <span className="tag bg-emerald-bg text-emerald">Paid</span>
              </div>
              <div className="mt-3 border-y border-line py-3 text-center">
                <div className="text-[9px] uppercase tracking-wide text-text3">Amount received</div>
                <div className="num text-[26px] font-bold text-text1">{inr(receipt.amount)}</div>
                <div className="text-[9.5px] text-text3">{receipt.mode} · {receipt.source}</div>
              </div>
              <div className="mt-3 space-y-1.5 text-[10px]">
                <div className="flex justify-between"><span className="text-text3">Borrower</span><span className="text-text1">{maskName(receipt.record, role)}</span></div>
                <div className="flex justify-between"><span className="text-text3">Loan account</span><span className="mono text-text1">{maskAccount(receipt.record, role)}</span></div>
                <div className="flex justify-between"><span className="text-text3">Case</span><span className="mono text-royal">{receipt.record.id}</span></div>
                <div className="flex justify-between"><span className="text-text3">Gateway reference</span><span className="mono text-text1">{receipt.gatewayId.slice(0, 18)}…</span></div>
                <div className="flex justify-between"><span className="text-text3">Posted at</span><span className="text-text1">{dateShort(receipt.at)} · {timeOnly(receipt.at)}</span></div>
              </div>
              <div className="mt-3">
                <HashBadge hash={receipt.gatewayId} truncate={false} />
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between rounded-lg bg-surface2 px-2.5 py-2 text-[9.5px] text-text3">
              <span>Signed gateway confirmation attached</span>
              <button className="flex items-center gap-1 font-semibold text-royal" onClick={() => toast("Receipt link copied")}>
                <Copy size={9} /> Copy link
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
