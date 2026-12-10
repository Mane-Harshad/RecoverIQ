"use client";

import {
  Activity,
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  Check,
  CheckCircle2,
  Clock3,
  Download,
  FlaskConical,
  GitCompare,
  RefreshCw,
  Rocket,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { useState } from "react";
import { useApp } from "@/components/providers";
import {
  CardHeader,
  InfoNote,
  KpiCard,
  Modal,
  PageHeader,
  ProgressBar,
  cn,
} from "@/components/ui";
import { BarChart, LineArea, Radar } from "@/components/charts";
import { modelVersions } from "@/lib/fixtures";

const DRIFT = Array.from({ length: 14 }, (_, i) => ({
  label: `D${i + 1}`,
  value: Number((0.021 + Math.sin(i / 2.2) * 0.009 + i * 0.0008).toFixed(4)),
}));

const FEATURES = [
  { label: "Days overdue", value: 22, color: "var(--chart-1)" },
  { label: "Broken promises", value: 15, color: "var(--chart-4)" },
  { label: "Collateral cover", value: 14, color: "var(--chart-2)" },
  { label: "Payment history", value: 12, color: "var(--chart-3)" },
  { label: "Sentiment trend", value: 9, color: "var(--chart-5)" },
  { label: "Bureau band", value: 8, color: "var(--chart-6)" },
  { label: "Contact response", value: 7, color: "var(--chart-7)" },
  { label: "Product type", value: 6, color: "var(--chart-8)" },
];

const HISTORY = [
  { run: "28 Nov", champion: 0.812, challenger: 0.827, drift: 0.019 },
  { run: "21 Nov", champion: 0.811, challenger: 0.825, drift: 0.021 },
  { run: "14 Nov", champion: 0.809, challenger: 0.822, drift: 0.018 },
  { run: "07 Nov", champion: 0.808, challenger: 0.819, drift: 0.023 },
  { run: "31 Oct", champion: 0.806, challenger: 0.814, drift: 0.026 },
];

export default function ModelsPage() {
  const { role, toast } = useApp();
  const [promote, setPromote] = useState(false);
  const [reason, setReason] = useState("");
  const [driftGuard, setDriftGuard] = useState(true);
  const canApprove = role === "exec";
  const canRequest = role === "l1";

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Administration · Models"
        title="Champion, challenger, and the drift between them"
        subtitle="A model proposes a score and a tier. It never changes the RBI class. Every promotion needs a written approval."
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("Model card exported with approval history")}>
              <Download size={13} /> Model card
            </button>
            {(canRequest || canApprove) && (
              <button className="btn btn-primary" onClick={() => setPromote(true)}>
                <Rocket size={13} /> {canApprove ? "Approve promotion" : "Request promotion"}
              </button>
            )}
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <ShieldCheck size={12} className="text-emerald" />
          <span className="font-semibold text-text1">Champion v5.2 is live in production</span>
          <span className="text-text3">Challenger v5.3-rc runs in shadow mode on 100% of traffic.</span>
          <span className="ml-auto tag bg-gold-bg text-[#7a5c0e]">
            <Clock3 size={9} /> Approval pending
          </span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <KpiCard label="Champion AUC" value="0.812" delta="+0.004" note="v5.2 · live" tone="royal" icon={<BrainCircuit size={13} />} />
        <KpiCard label="Challenger AUC" value="0.827" delta="+0.015" note="v5.3-rc · shadow" tone="emerald" icon={<FlaskConical size={13} />} />
        <KpiCard label="Lift over rules" value="3.4×" delta="+0.3" note="top-decile recovery" tone="plum" icon={<ArrowUpRight size={13} />} />
        <KpiCard label="Feature drift" value="0.019" delta="inside 0.05" note="population stability" tone="gold" icon={<Activity size={13} />} />
        <KpiCard label="Shadow traffic" value="100%" delta="14 days" note="no borrower impact" tone="royal" icon={<GitCompare size={13} />} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card p-4 xl:col-span-5">
          <CardHeader title="Version register" subtitle="Every model, its status and its approver" action={<span className="tag bg-surface2 text-text3">3 versions</span>} />
          <div className="mt-3 space-y-2">
            {modelVersions.map((m) => (
              <div
                key={m.version}
                className={cn(
                  "rounded-lg border p-3",
                  m.status === "Champion" ? "border-royal/40 bg-ice/40" : m.status === "Challenger" ? "border-gold/40 bg-gold-bg/50" : "border-line"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-bold text-text1">{m.version}</span>
                    <span
                      className={cn(
                        "tag",
                        m.status === "Champion" ? "bg-ice text-royal" : m.status === "Challenger" ? "bg-gold-bg text-[#7a5c0e]" : "bg-surface2 text-text3"
                      )}
                    >
                      {m.status === "Champion" ? <BadgeCheck size={9} /> : m.status === "Challenger" ? <FlaskConical size={9} /> : <Clock3 size={9} />}
                      {m.status}
                    </span>
                  </div>
                  <span className="num text-[11px] text-text3">AUC {m.auc.toFixed(3)}</span>
                </div>
                <div className="mt-1.5 grid grid-cols-3 gap-2 text-[9px]">
                  <div>
                    <div className="text-text3">Lift</div>
                    <div className="num font-semibold text-text1">{m.lift.toFixed(1)}×</div>
                  </div>
                  <div>
                    <div className="text-text3">Since</div>
                    <div className="text-text1">{m.date}</div>
                  </div>
                  <div>
                    <div className="text-text3">Approver</div>
                    <div className={cn("font-medium", m.approver === "Pending" ? "text-crimson" : "text-text1")}>{m.approver}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-lg bg-surface2 px-2.5 py-2 text-[9.5px] leading-relaxed text-text2">
            A challenger runs beside the champion. Its score is recorded but never used to allocate, message or prioritise a case
            until it is promoted.
          </div>
        </section>

        <section className="card p-4 xl:col-span-4">
          <CardHeader title="Performance history" subtitle="Champion and challenger, last five runs" />
          <div className="mt-3">
            <LineArea
              data={HISTORY.map((h) => ({ label: h.run, value: h.champion }))}
              height={120}
              yMax={0.84}
              color="var(--royal-600)"
              format={(v) => v.toFixed(3)}
            />
          </div>
          <div className="mt-2">
            <LineArea
              data={HISTORY.map((h) => ({ label: h.run, value: h.challenger }))}
              height={120}
              yMax={0.84}
              color="var(--emerald-600)"
              format={(v) => v.toFixed(3)}
            />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-line px-2 py-1.5">
              <div className="text-[8.5px] text-text3">Champion</div>
              <div className="num text-[12px] font-semibold text-royal">0.812</div>
            </div>
            <div className="rounded-lg border border-line px-2 py-1.5">
              <div className="text-[8.5px] text-text3">Challenger</div>
              <div className="num text-[12px] font-semibold text-emerald">0.827</div>
            </div>
          </div>
        </section>

        <section className="card p-4 xl:col-span-3">
          <CardHeader title="Feature importance" subtitle="Challenger v5.3-rc" />
          <div className="mt-3">
            <BarChart horizontal data={FEATURES} format={(v) => `${v}%`} />
          </div>
          <div className="mt-3 flex items-center gap-1 text-[9px] text-text3">
            <ShieldCheck size={9} className="text-emerald" /> No protected attribute is used, directly or as a proxy.
          </div>
        </section>

        <section className="card p-4 xl:col-span-4">
          <CardHeader title="Drift monitor" subtitle="Population stability index, daily" action={<span className="tag bg-emerald-bg text-emerald">Inside guardrail</span>} />
          <div className="mt-3">
            <LineArea
              data={DRIFT}
              height={150}
              yMax={0.06}
              color="var(--plum-600)"
              format={(v) => v.toFixed(3)}
            />
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-[9px]">
            {[
              ["Threshold", "0.050"],
              ["Current", "0.019"],
              ["Retrain at", "0.050"],
            ].map(([k, v]) => (
              <div key={k} className="rounded bg-surface2 px-2 py-1.5">
                <div className="text-text3">{k}</div>
                <div className="mono font-semibold text-text1">{v}</div>
              </div>
            ))}
          </div>
          <div className="mt-2">
            <ProgressBar value={0.019} max={0.05} tone="var(--emerald-600)" height={5} label="Drift against the guardrail" />
          </div>
        </section>

        <section className="card p-4 xl:col-span-4">
          <CardHeader title="Score profile" subtitle="Champion distribution" />
          <div className="mt-3 flex justify-center">
            <Radar
              axes={["Tier 1", "Tier 2", "Tier 3", "Cure", "Stability", "Calibration"]}
              values={[72, 84, 66, 78, 88, 81]}
              size={210}
              color="var(--royal-600)"
            />
          </div>
          <div className="mt-2 text-[9px] leading-relaxed text-text3">
            Calibration is checked per tier. A model that over-promises cure on Tier 1 is held back even if its AUC rises.
          </div>
        </section>

        <aside className="space-y-3 xl:col-span-4">
          <section className="card p-4">
            <CardHeader title="Promotion checklist" subtitle="What must be true before v5.3-rc goes live" />
            <div className="mt-2 space-y-1.5">
              {[
                { label: "Shadow period ≥ 14 days", ok: true },
                { label: "AUC and calibration better", ok: true },
                { label: "No protected-attribute proxy", ok: true },
                { label: "Drift inside guardrail", ok: true },
                { label: "Written approval from model risk", ok: false },
                { label: "Rollback plan signed off", ok: false },
              ].map((r) => (
                <div key={r.label} className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-1.5">
                  <span
                    className="grid h-4 w-4 place-items-center rounded-full"
                    style={{ background: r.ok ? "var(--emerald-100)" : "var(--gold-100)", color: r.ok ? "var(--emerald-600)" : "#7a5c0e" }}
                  >
                    {r.ok ? <Check size={9} strokeWidth={3} /> : <Clock3 size={8} />}
                  </span>
                  <span className="text-[10px] text-text2">{r.label}</span>
                </div>
              ))}
            </div>
            {(canRequest || canApprove) && (
              <button className="btn btn-primary btn-sm mt-3 w-full" onClick={() => setPromote(true)}>
                <Rocket size={11} /> {canApprove ? "Approve promotion" : "Request promotion"}
              </button>
            )}
          </section>

          <section className="card p-4">
            <CardHeader title="Guardrails" subtitle="Always on" />
            <div className="mt-2 space-y-1.5 text-[10px]">
              {[
                "The model never sets the RBI class",
                "A score override needs a written reason",
                "Tier changes are shown before saving",
                "A promoted model is versioned in every score",
              ].map((g) => (
                <div key={g} className="flex items-start gap-1.5 text-text2">
                  <CheckCircle2 size={10} className="mt-0.5 shrink-0 text-emerald" /> {g}
                </div>
              ))}
            </div>
            <div className="mt-2">
              <ProgressBar value={driftGuard ? 0.019 : 0.052} max={0.05} tone={driftGuard ? "var(--emerald-600)" : "var(--sev-3)"} height={5} />
            </div>
          </section>

          <InfoNote tone="gold">
            <b className="text-text1">A better AUC is not enough.</b> Calibration, fairness, drift and a signed rollback plan all
            gate a promotion.
          </InfoNote>
        </aside>
      </div>

      <Modal
        open={promote}
        onClose={() => setPromote(false)}
        title="Promote challenger v5.3-rc"
        subtitle="Requires a written approval and a rollback plan"
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setPromote(false)}>Cancel</button>
            <button
              className="btn btn-primary"
              disabled={reason.trim().length < 20}
              onClick={() => {
                toast(
                  canApprove
                    ? "Challenger v5.3-rc approved and promoted to Champion · audit entry signed"
                    : "Promotion request sent to Executive & Model Risk · v5.3-rc stays in shadow"
                );
                setPromote(false);
                setReason("");
              }}
            >
              <Rocket size={12} /> {canApprove ? "Sign & promote" : "Submit for approval"}
            </button>
          </>
        }
      >
        <div className="rounded-lg border border-line p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] font-semibold text-text1">v5.3-rc → Champion</div>
              <div className="text-[9.5px] text-text3">AUC 0.827 · lift 3.7× · drift 0.019</div>
            </div>
            <span className="tag bg-gold-bg text-[#7a5c0e]">Shadow · 14 days</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-[9.5px]">
            {[
              ["Score change", "412 cases"],
              ["Tier change", "38 cases"],
              ["Field workload", "+4.2%"],
              ["Rollback", "v5.2 within 5 minutes"],
            ].map(([k, v]) => (
              <div key={k} className="rounded bg-surface2 px-2 py-1.5">
                <div className="text-text3">{k}</div>
                <div className="text-text1">{v}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3">
          <label className="label">Approval reason <span className="normal-case tracking-normal text-text3">· at least 20 characters</span></label>
          <textarea
            rows={3}
            className="textarea text-[11.5px]"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Why this model is better, and what the rollback plan is"
          />
          <div className="mt-1 flex justify-between text-[9.5px] text-text3">
            <span className={reason.trim().length >= 20 ? "text-emerald" : ""}>{reason.trim().length} / 20 characters</span>
            <span>Signed and stored in the audit trail</span>
          </div>
        </div>
        <div className="mt-2">
          <InfoNote tone="plum">
            The challenger stays in shadow until model risk signs. No case is re-scored, re-tiered or reallocated in the meantime.
          </InfoNote>
        </div>
      </Modal>
    </div>
  );
}
