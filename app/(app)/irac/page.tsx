"use client";

import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  Download,
  Landmark,
  Play,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useApp } from "@/components/providers";
import {
  CardHeader,
  ClassBadge,
  KpiCard,
  PageHeader,
  ProgressBar,
  RiskLegend,
  cn,
} from "@/components/ui";
import { Donut, Heatmap, Legend, LineArea, Sankey, StackedBar } from "@/components/charts";
import {
  ageingBands,
  ageingMatrix,
  cases,
  classBuckets,
  migrationFlows,
  portfolio,
  totalProvision,
} from "@/lib/fixtures";
import { CLASS_META, dateShort, inr, inrShort } from "@/lib/format";
import type { IracClass } from "@/lib/types";

const VECTORS = [
  { date: "31 March", dpd: 1, cls: "SMA-0" as IracClass },
  { date: "29 April", dpd: 30, cls: "SMA-0" as IracClass },
  { date: "30 April", dpd: 31, cls: "SMA-1" as IracClass },
  { date: "29 May", dpd: 60, cls: "SMA-1" as IracClass },
  { date: "30 May", dpd: 61, cls: "SMA-2" as IracClass },
  { date: "28 June", dpd: 90, cls: "SMA-2" as IracClass },
  { date: "29 June", dpd: 91, cls: "Sub-standard" as IracClass },
];

const BANK_RATES: Record<string, number> = {
  Standard: 0.004,
  "SMA-0": 0.02,
  "SMA-1": 0.03,
  "SMA-2": 0.05,
  "Sub-standard": 0.2,
  "Doubtful D1": 0.3,
  "Doubtful D2": 0.45,
  "Doubtful D3": 0.7,
  Loss: 1,
};

const NBFC_RATES: Record<string, number> = {
  Standard: 0.004,
  "SMA-0": 0.01,
  "SMA-1": 0.02,
  "SMA-2": 0.04,
  "Sub-standard": 0.1,
  "Doubtful D1": 0.2,
  "Doubtful D2": 0.3,
  "Doubtful D3": 0.5,
  Loss: 1,
};

export default function IracPage() {
  const { toast } = useApp();
  const [layer, setLayer] = useState<"bank" | "nbfc">("nbfc");
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [vector, setVector] = useState(6);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          window.clearInterval(id);
          setRunning(false);
          toast("Day-end job complete · 300 cases classified · 0 errors");
          return 100;
        }
        return Math.min(100, p + 4);
      });
    }, 90);
    return () => window.clearInterval(id);
  }, [running, toast]);

  const rates = layer === "bank" ? BANK_RATES : NBFC_RATES;
  const provision = useMemo(
    () => classBuckets.reduce((s, b) => s + b.outstanding * (rates[b.cls] ?? 0), 0),
    [rates]
  );

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Insight · IRAC"
        title="IRAC Monitor"
        subtitle="Classification and provisioning, computed by rule at day-end. No AI, no manual override."
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("IRAC snapshot exported with rule version")}>
              <Download size={13} /> Export snapshot
            </button>
            <button className="btn btn-primary" disabled={running} onClick={() => { setProgress(0); setRunning(true); }}>
              <RefreshCw size={13} className={running ? "animate-spin" : ""} /> {running ? "Running…" : "Run now"}
            </button>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2">
          <span className="tag bg-ice text-royal">Rule version IRAC-2025.11</span>
          <span className="text-[10.5px] text-text3">Last day-end 02 Dec 2026, 00:12 · 300 cases · 4m 18s</span>
          <span className="ml-auto flex items-center gap-1 text-[10px] text-emerald">
            <CheckCircle2 size={11} /> Completed without error
          </span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <KpiCard label="Outstanding classified" value={inrShort(portfolio.outstanding)} delta="+2.1%" note="300 accounts" tone="royal" />
        <KpiCard label="Provision estimate" value={inrShort(provision)} delta={layer === "bank" ? "Bank table" : "NBFC table"} direction="flat" note="configured rates" tone="gold" />
        <KpiCard label="NPA accounts" value={String(portfolio.npa.length)} delta="+3" note="sub-standard and above" tone="plum" />
        <KpiCard label="SMA-2 exposure" value={inrShort(portfolio.sma2.reduce((s, c) => s + c.amountDue, 0))} delta="12 reviews" note="manager sign-off" tone="gold" />
        <KpiCard label="Upgrades this month" value="18" delta="+6" note="NPA returned to Standard" tone="emerald" icon={<TrendingUp size={13} />} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-5">
          <CardHeader
            title="Class distribution"
            subtitle="Counts and outstanding amount per RBI class"
            action={<span className="tag bg-surface2 text-text3">Day-end snapshot</span>}
          />
          <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row">
            <Donut
              data={classBuckets.map((b) => ({ label: b.cls, value: b.count }))}
              colors={classBuckets.map((b) => CLASS_META[b.cls].color)}
              size={152}
              thickness={18}
              centerValue={String(portfolio.cases)}
              centerLabel="cases"
            />
            <div className="w-full flex-1">
              <StackedBar
                segments={classBuckets.map((b) => ({ label: b.cls, value: b.outstanding, color: CLASS_META[b.cls].color }))}
                height={12}
              />
              <div className="mt-3 space-y-1">
                {classBuckets.map((b) => (
                  <div key={b.cls} className="flex items-center justify-between gap-2 text-[10px]">
                    <span className="flex items-center gap-1.5 text-text2">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: CLASS_META[b.cls].color }} />
                      {b.cls}
                    </span>
                    <span className="num text-text3">
                      {b.count} · {inrShort(b.outstanding)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-3">
            <RiskLegend />
          </div>
        </section>

        <section className="card p-4 xl:col-span-4">
          <CardHeader
            title="Class migration"
            subtitle="Day-over-day flows between classes, with amounts"
            action={<span className="tag bg-surface2 text-text3">Click a flow to drill</span>}
          />
          <Sankey flows={migrationFlows} height={300} />
          <div className="mt-1 grid grid-cols-3 gap-2">
            {[
              { label: "Upgrades", value: "41", tone: "emerald" },
              { label: "Downgrades", value: "60", tone: "crimson" },
              { label: "Net flow", value: "−19", tone: "gold" },
            ].map((s) => (
              <div key={s.label} className="rounded-md bg-surface2 px-2 py-1.5 text-center">
                <div className="text-[8.5px] text-text3">{s.label}</div>
                <div
                  className="num text-[13px] font-semibold"
                  style={{ color: s.tone === "emerald" ? "var(--emerald-600)" : s.tone === "crimson" ? "var(--sev-3)" : "var(--gold-500)" }}
                >
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-4 xl:col-span-3">
          <CardHeader title="Day-end job" subtitle="Automated IRAC process" icon={<Clock3 size={13} />} />
          <div className="mt-3 space-y-2">
            {[
              ["Last run", "02 Dec 2026, 00:12"],
              ["Duration", "4m 18s"],
              ["Cases processed", "300"],
              ["Rule version", "IRAC-2025.11"],
              ["Next run", "03 Dec 2026, 00:05"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between text-[10.5px]">
                <span className="text-text3">{k}</span>
                <span className="mono text-text1">{v}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-lg border border-line p-2.5">
            <div className="mb-1 flex items-center justify-between text-[10px]">
              <span className="font-medium text-text1">{running ? "Classifying cases" : "Ready to run"}</span>
              <span className="num text-text3">{progress}%</span>
            </div>
            <ProgressBar value={progress} tone={running ? "var(--plum-600)" : "var(--emerald-600)"} height={5} />
            <div className="mt-1 text-[9px] text-text3">
              {running ? "Overdue days and class are recomputed for every open case." : "The job is idempotent and writes a snapshot per case."}
            </div>
          </div>
          <button className="btn btn-primary btn-sm mt-2 w-full" disabled={running} onClick={() => { setProgress(0); setRunning(true); }}>
            <Play size={11} /> {running ? "Running…" : "Run day-end now"}
          </button>
          <div className="mt-2 text-[9px] leading-relaxed text-text3">
            Only authorised roles may run the job. Every run writes an audit entry with the rule version.
          </div>
        </section>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-6">
          <CardHeader
            title="Ageing heatmap"
            subtitle="Class by overdue-day band and product"
            action={<span className="tag bg-surface2 text-text3">Cases</span>}
          />
          <div className="mt-3">
            <Heatmap rows={ageingMatrix.map((r) => r.cls)} columns={ageingBands} values={ageingMatrix.map((r) => r.bands)} rowWidth={100} cellHeight={32} />
          </div>
          <div className="mt-2 flex items-center justify-between text-[9px] text-text3">
            <span>All products · 300 cases</span>
            <span>Blue intensity shows case density</span>
          </div>
        </section>

        <section className="card p-4 xl:col-span-6">
          <CardHeader
            title="Provision estimate"
            subtitle="Indicative, from the configured lender-type table"
            action={
              <div className="seg">
                <button data-on={layer === "bank"} onClick={() => setLayer("bank")}>Bank</button>
                <button data-on={layer === "nbfc"} onClick={() => setLayer("nbfc")}>NBFC</button>
              </div>
            }
          />
          <div className="mt-2 flex items-end justify-between">
            <div>
              <div className="num text-[24px] font-bold leading-none text-text1">{inrShort(provision)}</div>
              <div className="mt-1 text-[10px] text-text3">
                {((provision / portfolio.outstanding) * 100).toFixed(1)}% of outstanding · {layer === "bank" ? "Commercial bank" : "NBFC · Middle layer"}
              </div>
            </div>
            <div className="text-right text-[9px] text-text3">Percentages come from configuration</div>
          </div>
          <div className="mt-3">
            <StackedBar
              segments={classBuckets.map((b) => ({ label: b.cls, value: b.outstanding, color: CLASS_META[b.cls].color }))}
              height={14}
            />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-3">
            {classBuckets.slice(1).map((b) => (
              <div key={b.cls} className="flex items-center justify-between gap-1 text-[9.5px]">
                <span className="truncate text-text3">{b.cls}</span>
                <span className="num font-semibold text-text1">{inrShort(b.outstanding * (rates[b.cls] ?? 0))}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between rounded-lg bg-surface2 px-2.5 py-2">
            <span className="text-[10px] text-text2">Provision against outstanding</span>
            <span className="num text-[11px] font-semibold text-text1">{inrShort(provision)} / {inrShort(portfolio.outstanding)}</span>
          </div>
        </section>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-3">
          <CardHeader title="Default flag" subtitle="Missed-EMI rule, beside the class" />
          <div className="mt-2 flex items-end gap-2">
            <span className="num text-[27px] font-bold leading-none text-text1">{cases.filter((c) => c.defaultFlag).length}</span>
            <span className="mb-1 text-[10px] text-text3">borrowers flagged</span>
          </div>
          <div className="mt-2 space-y-1">
            {classBuckets.slice(1, 5).map((b) => {
              const n = cases.filter((c) => c.defaultFlag && c.cls === b.cls).length;
              return (
                <div key={b.cls} className="flex items-center justify-between text-[10px]">
                  <ClassBadge cls={b.cls} withRule={false} />
                  <span className="num font-semibold text-text1">{n}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-2 rounded bg-gold-bg px-2 py-1.5 text-[9px] leading-relaxed text-text2">
            Default is 3 missed EMIs. It never replaces the RBI class.
          </div>
        </section>

        <section className="card p-4 xl:col-span-3">
          <CardHeader title="Interest suspense" subtitle="Accrued interest held, not income" />
          <div className="mt-2 flex items-end gap-2">
            <span className="num text-[24px] font-bold leading-none text-text1">₹2.8 Cr</span>
            <span className="mb-1 text-[10px] text-text3">in suspense</span>
          </div>
          <LineArea
            data={[
              { label: "May", value: 1.6 },
              { label: "Jun", value: 1.8 },
              { label: "Jul", value: 1.9 },
              { label: "Aug", value: 2.1 },
              { label: "Sep", value: 2.3 },
              { label: "Oct", value: 2.5 },
              { label: "Nov", value: 2.7 },
              { label: "Dec", value: 2.8 },
            ]}
            height={110}
            yMax={3.5}
            color="var(--plum-600)"
            format={(v) => `₹${v.toFixed(1)}`}
          />
          <div className="mt-1 text-[9px] text-text3">On NPA, accrued unrealised interest is reversed into suspense.</div>
        </section>

        <section className="card p-4 xl:col-span-3">
          <CardHeader title="Upgrade tracker" subtitle="NPA accounts that cleared all arrears" action={<span className="tag bg-emerald-bg text-emerald">18</span>} />
          <div className="mt-2 space-y-1.5">
            {[
              { id: "RCV-24108", amount: 412000, date: "28 Nov" },
              { id: "RCV-24163", amount: 286000, date: "26 Nov" },
              { id: "RCV-24201", amount: 764000, date: "24 Nov" },
              { id: "RCV-24247", amount: 158000, date: "21 Nov" },
            ].map((u) => (
              <div key={u.id} className="flex items-center justify-between rounded border border-line px-2 py-1.5">
                <div>
                  <div className="mono text-[10px] font-medium text-text1">{u.id}</div>
                  <div className="text-[8.5px] text-text3">{u.date} · all arrears cleared</div>
                </div>
                <div className="text-right">
                  <div className="num text-[10px] font-semibold text-emerald">{inr(u.amount)}</div>
                  <div className="text-[8px] text-text3">to Standard</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-4 xl:col-span-3">
          <CardHeader title="RBI illustration" subtitle="Seven reference dates, one unpaid instalment" />
          <div className="mt-2 grid grid-cols-2 gap-1">
            {VECTORS.map((v, i) => (
              <button
                key={v.date}
                onClick={() => setVector(i)}
                className={cn(
                  "flex items-center justify-between rounded border px-1.5 py-1 text-[9px]",
                  vector === i ? "border-royal bg-ice" : "border-line hover:bg-surface2"
                )}
              >
                <span className="text-text2">{v.date}</span>
                <ClassBadge cls={v.cls} withRule={false} />
              </button>
            ))}
            <div className="col-span-2 rounded bg-surface2 px-2 py-1 text-[9px] text-text3">
              {VECTORS[vector].date}: {VECTORS[vector].dpd} days overdue → {VECTORS[vector].cls}
            </div>
          </div>
          <div className="mt-2 rounded-lg border border-line p-2">
            <div className="flex items-center gap-1.5 text-[9.5px] font-semibold text-text1">
              <Landmark size={11} className="text-royal" /> Rule working
            </div>
            <p className="mt-1 text-[9px] leading-relaxed text-text2">
              1–30 SMA-0 · 31–60 SMA-1 · 61–90 SMA-2 · 91+ NPA. Class is set at day-end and never by the score.
            </p>
          </div>
        </section>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2">
        <div className="flex items-center gap-2 text-[10px] text-text3">
          <ShieldCheck size={12} className="text-emerald" />
          Class badges are read-only everywhere. A score override changes score and tier only.
        </div>
        <span className="text-[9.5px] text-text3">Snapshot {dateShort("2026-12-02T00:12:00+05:30")} · {inr(totalProvision)} provision at configured rates</span>
      </div>
    </div>
  );
}
