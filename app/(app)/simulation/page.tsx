"use client";

import {
  Activity,
  ArrowRight,
  Check,
  Clock3,
  Download,
  Filter,
  Flame,
  Landmark,
  Play,
  RefreshCw,
  ShieldCheck,
  Snowflake,
  TestTube,
  Users,
  Wrench,
  X,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { useApp } from "@/components/providers";
import {
  CardHeader,
  InfoNote,
  KpiCard,
  Modal,
  PageHeader,
  ProgressBar,
  Toggle,
  cn,
} from "@/components/ui";
import { BarChart, LineArea } from "@/components/charts";
import { cases } from "@/lib/fixtures";
import { dateShort, inr } from "@/lib/format";
import type { CaseRecord } from "@/lib/types";

type Rule = "contact_window" | "daily_cap" | "geofence" | "hardship_pause" | "scoring_weight";

const RULES: Record<Rule, { label: string; desc: string; default: boolean; tone: string }> = {
  contact_window: { label: "Contact window 08:00–19:00", desc: "Blocks messages and calls outside hours", default: true, tone: "var(--royal-600)" },
  daily_cap: { label: "Daily contact cap", desc: "Maximum 3 contacts per borrower per day", default: true, tone: "var(--plum-600)" },
  geofence: { label: "Visit geofence 150 m", desc: "Unverified visits go to manager review", default: true, tone: "var(--chart-2)" },
  hardship_pause: { label: "Hardship pause", desc: "Stops pressure messaging when evidence is recorded", default: true, tone: "var(--emerald-600)" },
  scoring_weight: { label: "Broken promises weight", desc: "Strongest leading signal in score", default: true, tone: "var(--chart-4)" },
};

const TOGGLES = [
  { key: "sim_time", label: "Time shift", desc: "Pretend today is another date · ageing and SLAs move" },
  { key: "sim_ghost", label: "Ghost mode", desc: "Run allocation and messaging without touching any borrower" },
  { key: "sim_override", label: "Score override", desc: "Manually move scores to test what-if outcomes" },
];

export default function SimulationPage() {
  const { toast } = useApp();
  const [timeShift, setTimeShift] = useState(0);
  const [ghost, setGhost] = useState(true);
  const [override, setOverride] = useState(false);
  const [rule, setRule] = useState<Rule>("scoring_weight");
  const [value, setValue] = useState("15");
  const [scenario, setScenario] = useState<"none" | "slippage" | "hardship" | "volume">("none");
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);

  const rules = useMemo(() => Object.entries(RULES) as [Rule, { label: string; desc: string; default: boolean; tone: string }][], []);

  const affected = useMemo(() => {
    const r = RULES[rule];
    const num = Number(value) || 0;
    if (rule === "contact_window") return `${num > 0 ? num + " fewer" : num} messages today`;
    if (rule === "daily_cap") return `${num} of ${cases.length} borrowers hit the cap`;
    if (rule === "geofence") return `${Math.round(num / 2)} visits flagged for review`;
    if (rule === "hardship_pause") return `${num} cases move to hardship queue`;
    return `${Math.round(num * 2.8)} cases re-scored · ${Math.round(num * 0.9)} change tier`;
  }, [rule, value]);

  const basePrognosis = useMemo(() => {
    const n = cases.length;
    const atRisk = cases.filter(
      (c) => c.cls === "SMA-1" || c.cls === "SMA-2" || c.cls.startsWith("Doubtful") || c.cls === "Sub-standard" || c.cls === "Loss",
    ).length;
    return { n, atRisk };
  }, []);

  const shiftImpact = useMemo(() => {
    const atRisk = basePrognosis.atRisk;
    const shift = Math.abs(timeShift);
    return {
      overdue: Math.round(atRisk * (1 + shift * 0.06)),
      slippage: Math.round((atRisk / basePrognosis.n) * 100 * (1 + shift * 0.1)),
    };
  }, [timeShift, basePrognosis]);

  const handleRun = useCallback(() => {
    setRunning(true);
    setProgress(0);
    const id = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          window.clearInterval(id);
          setRunning(false);
          toast("Simulation complete · no live data touched");
          return 100;
        }
        return Math.min(100, p + 10);
      });
    }, 90);
  }, []);

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Administration · Simulation"
        title="Time shift, what-if and toggles"
        subtitle="Run against a frozen copy of today's portfolio. Nothing is written to a borrower record until you promote."
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("Simulation plan exported · signed")}>
              <Download size={13} /> Export plan
            </button>
            <button className="btn btn-primary" disabled={running} onClick={handleRun}>
              <Play size={13} className={running ? "animate-spin" : ""} /> {running ? "Running…" : "Run simulation"}
            </button>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <ShieldCheck size={12} className="text-emerald" />
          <span className="font-semibold text-text1">Frozen copy of {dateShort("2026-12-02T09:30:00+05:30")}</span>
          <span className="text-text3">{basePrognosis.n} cases · {basePrognosis.atRisk} at risk · snapshot not live</span>
          <span className="ml-auto tag bg-ice text-royal">{ghost ? "Ghost on" : "Ghost off"}</span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <KpiCard label="Cases at risk" value={String(basePrognosis.atRisk)} delta={`${shiftImpact.slippage.toFixed(1)}%`} note="of portfolio" tone="plum" icon={<Users size={13} />} />
        <KpiCard label="Expected slippage" value={String(shiftImpact.overdue)} delta="with time shift" note="30-day view" tone="gold" icon={<Flame size={13} />} />
        <KpiCard label="Time shift" value={`${timeShift === 0 ? "today" : timeShift > 0 ? `+${timeShift}d` : `${timeShift}d`}`} delta="ageing moves too" note="read-only copy" tone="royal" icon={<Clock3 size={13} />} />
        <KpiCard label="Safety" value={ghost ? "Ghost" : "Live"} delta="no writes" note="promote to apply" tone="emerald" icon={<ShieldCheck size={13} />} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-5">
          <CardHeader title="Time shift" subtitle="Move the clock; ageing, SLAs and cure dates move too" action={<span className="tag bg-surface2 text-text3">02 Dec 2026</span>} />
          <div className="mt-3">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-semibold text-text1">Shift by days</span>
              <span className="mono text-[11px] font-bold text-text1">{timeShift === 0 ? "0 (today)" : timeShift > 0 ? `+${timeShift}` : timeShift}</span>
            </div>
            <input
              type="range"
              min="-30"
              max="60"
              step="1"
              value={timeShift}
              onChange={(e) => setTimeShift(Number(e.target.value))}
              className="w-full h-1.5 mt-2 accent-royal"
            />
          </div>
          <div className="mt-2 space-y-1.5">
            {[
              ["Accounts becoming overdue", shiftImpact.overdue, "var(--chart-1)"],
              ["Slippage rate", shiftImpact.slippage.toFixed(1) + "%", "var(--chart-4)"],
              ["Promises due in window", Math.round(14 * (1 + Math.abs(timeShift) * 0.05)), "var(--chart-2)"],
              ["Visits due", Math.round(18 * (1 + Math.abs(timeShift) * 0.04)), "var(--chart-3)"],
            ].map(([label, value, color]) => (
              <div key={label} className="flex items-center justify-between rounded-md border border-line px-2.5 py-2 text-[10px]">
                <span className="text-text2">{label}</span>
                <span className="num font-semibold text-text1" style={{ color: String(color) }}>{value}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-lg bg-surface2 px-2.5 py-2 text-[9.5px] leading-relaxed text-text2">
            The shift applies to the copy only. Ageing moves day-for-day, so a +7 shift turns today's 30 DPD into 37 DPD and the
            class would move at the next day-end job.
          </div>
        </section>

        <section className="card p-4 xl:col-span-4">
          <CardHeader title="What-if rule" subtitle="Change one rule and see who is affected" />
          <div className="mt-3 space-y-2">
            {rules.map(([key, r]) => (
              <button
                key={key}
                onClick={() => {
                  setRule(key);
                  setValue(key === "scoring_weight" ? "15" : key === "contact_window" ? "0" : key === "daily_cap" ? "3" : "1");
                }}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors",
                  rule === key ? "border-royal bg-ice text-royal" : "border-line text-text2 hover:bg-surface2"
                )}
              >
                <span className="flex-1">
                  <div className="text-[10px] font-semibold text-text1">{r.label}</div>
                  <div className="text-[9px] text-text3">{r.desc}</div>
                </span>
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full" style={{ background: r.tone, color: "#fff" }}>
                  <Activity size={8} strokeWidth={2} />
                </span>
              </button>
            ))}
          </div>
          <div className="mt-3">
            <label className="label">New value</label>
            <input type="number" value={value} onChange={(e) => setValue(e.target.value)} className="input w-full text-[11px]" />
            <div className="mt-1 flex items-center justify-between rounded-lg bg-surface2 px-2.5 py-2 text-[10px]">
              <span className="text-text3">{affected}</span>
              <ArrowRight size={10} className="shrink-0 text-royal" />
            </div>
          </div>
        </section>

        <section className="card p-4 xl:col-span-3">
          <CardHeader title="Scenario" subtitle="Pre-set shocks" />
          <div className="mt-2 space-y-1.5">
            {[
              ["none", "No scenario", "Baseline copy"],
              ["slippage", "Slippage spike", "More accounts cross 90 DPD"],
              ["hardship", "Hardship wave", "More job-loss and medical tags"],
              ["volume", "Volume surge", "Twice the messages and visits"],
            ].map(([id, label, desc]) => (
              <button
                key={id}
                onClick={() => setScenario(id as any)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors",
                  scenario === id ? "border-royal bg-ice text-royal" : "border-line text-text2 hover:bg-surface2"
                )}
              >
                <div className="flex-1">
                  <div className="text-[10px] font-semibold text-text1">{label}</div>
                  <div className="text-[9px] text-text3">{desc}</div>
                </div>
                <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full" style={{ background: scenario === id ? "var(--royal-600)" : "var(--surface-2)", color: scenario === id ? "#fff" : "var(--text-3)" }}>
                  <Check size={8} strokeWidth={2} />
                </span>
              </button>
            ))}
          </div>
        </section>

        <aside className="space-y-3 xl:col-span-4">
          <section className="card p-4">
            <CardHeader title="Safety toggles" subtitle="Nothing leaves the sandbox unless you promote" />
            <div className="divide-y divide-line">
              {TOGGLES.map((t) => (
                <Toggle
                  key={t.key}
                  on={t.key === "sim_time" ? timeShift !== 0 : t.key === "sim_ghost" ? ghost : override}
                  onChange={() => {
                    if (t.key === "sim_time") setTimeShift(timeShift === 0 ? 7 : 0);
                    if (t.key === "sim_ghost") setGhost((g) => !g);
                    if (t.key === "sim_override") setOverride((o) => !o);
                  }}
                  label={t.label}
                  description={t.desc}
                />
              ))}
            </div>
          </section>

          <section className="card p-4">
            <CardHeader title="Promotion" subtitle="Apply the what-if to the live portfolio" />
            <div className="mt-2 rounded-lg bg-surface2 px-2.5 py-2 text-[9.5px] leading-relaxed text-text2">
              <b className="text-text1">Promote only after review.</b> A promoted rule change writes an audit entry, bumps the rule
              version and is visible to compliance. Ghost mode keeps every message and allocation off the borrower.
            </div>
            <button className="btn btn-primary btn-sm mt-3 w-full" disabled={running} onClick={() => toast("Promoted · rule version v-draft → v-next")}>
              <ArrowRight size={11} /> Promote simulation
            </button>
          </section>

          <InfoNote tone="gold">
            <b className="text-text1">Borrowers are never told.</b> Simulations run on a frozen copy. No message, call or score change
            reaches a borrower until an executive promotes it and the audit log records why.
          </InfoNote>
        </aside>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-6">
          <CardHeader title="Projected ageing" subtitle="At-risk accounts by day-end class after the shift" />
          <div className="mt-3">
            <LineArea
              data={[
                { label: "Today", value: basePrognosis.atRisk },
                { label: "+7d", value: Math.round(basePrognosis.atRisk * 1.18) },
                { label: "+14d", value: Math.round(basePrognosis.atRisk * 1.34) },
                { label: "+21d", value: Math.round(basePrognosis.atRisk * 1.48) },
                { label: "+30d", value: Math.round(basePrognosis.atRisk * 1.62) },
              ]}
              height={160}
              yMax={Math.round(basePrognosis.atRisk * 1.8)}
              color="var(--plum-600)"
              format={(v) => String(v)}
            />
          </div>
        </section>

        <section className="card p-4 xl:col-span-6">
          <CardHeader title="Impact by product" subtitle="Where the shift lands hardest" />
          <div className="mt-3">
            <BarChart
              horizontal
              data={[
                { label: "Personal loan", value: 42, color: "var(--chart-1)" },
                { label: "Vehicle loan", value: 31, color: "var(--chart-2)" },
                { label: "Gold loan", value: 18, color: "var(--chart-4)" },
                { label: "Home loan", value: 9, color: "var(--chart-3)" },
              ]}
              format={(v) => `${v}%`}
            />
          </div>
          <div className="mt-2 text-[9px] leading-relaxed text-text3">
            Personal loans carry the highest slippage risk after a time shift. Home loans are the most stable because of collateral
            and longer tenors.
          </div>
        </section>
      </div>

      <Modal
        open={running}
        onClose={() => setRunning(false)}
        title="Simulation running"
        subtitle="Reading the frozen copy · no borrower is contacted"
        width={520}
      >
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-[10px] text-text3 mb-1">
              <span>Progress</span>
              <span className="mono text-text1">{progress}%</span>
            </div>
            <ProgressBar value={progress} tone="var(--royal-600)" height={6} />
          </div>
          <div className="rounded-lg bg-surface2 px-3 py-2 text-[10px] leading-relaxed text-text2">
            Cases read {Math.min(300, Math.round((progress / 100) * 300))} of {basePrognosis.n} · rules evaluated {Math.min(5, Math.round((progress / 100) * 5))}
          </div>
          {progress === 100 && (
            <div className="flex items-start gap-2 rounded-lg bg-emerald-bg px-3 py-2 text-[10.5px] text-text2">
              <ShieldCheck size={14} className="mt-0.5 shrink-0 text-emerald" />
              <div>
                <b className="text-text1">Complete.</b> No live data was touched. Review the projected ageing above before promoting.
              </div>
            </div>
          )}
        </div>
        <div className="flex justify-end pt-2">
          <button className="btn btn-secondary" onClick={() => setRunning(false)}>Close</button>
        </div>
      </Modal>
    </div>
  );
}
