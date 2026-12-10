"use client";

import {
  AlertTriangle,
  BadgeCheck,
  Ban,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Eye,
  FileText,
  Filter,
  Gavel,
  Lock,
  MessageSquareOff,
  Scale,
  ShieldCheck,
  ShieldX,
  UserCheck,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "@/components/providers";
import {
  CardHeader,
  ClassBadge,
  InfoNote,
  KpiCard,
  PageHeader,
  ProgressBar,
  Toggle,
  cn,
} from "@/components/ui";
import { BarChart, Donut } from "@/components/charts";
import { cases } from "@/lib/fixtures";
import { dateShort, maskName } from "@/lib/format";

type Tab = "overview" | "blocked" | "complaints" | "consent" | "checks";

const BLOCKED = [
  { id: "BLK-8841", at: "02 Dec, 08:04", caseId: "RCV-24012", gate: "Contact window", reason: "Attempt at 06:58, window opens 08:00", owner: "System" },
  { id: "BLK-8840", at: "02 Dec, 07:41", caseId: "RCV-24187", gate: "Daily cap", reason: "3 of 3 messages already sent", owner: "System" },
  { id: "BLK-8839", at: "01 Dec, 19:12", caseId: "RCV-24233", gate: "Dispute pause", reason: "Open dispute on amount", owner: "System" },
  { id: "BLK-8838", at: "01 Dec, 16:28", caseId: "RCV-24201", gate: "Consent", reason: "Opted out of SMS on 18 Nov", owner: "System" },
  { id: "BLK-8837", at: "01 Dec, 14:02", caseId: "RCV-24163", gate: "Consent", reason: "Consent expired, fresh consent needed", owner: "System" },
  { id: "BLK-8836", at: "01 Dec, 11:19", caseId: "RCV-24088", gate: "Third party", reason: "Number flagged as a workplace line", owner: "System" },
  { id: "BLK-8835", at: "30 Nov, 18:44", caseId: "RCV-24218", gate: "Contact window", reason: "Attempt at 19:22, window closed", owner: "System" },
  { id: "BLK-8834", at: "30 Nov, 12:11", caseId: "RCV-24055", gate: "Monthly cap", reason: "12 of 12 contacts used", owner: "System" },
];

const COMPLAINTS = [
  { id: "CMP-1042", caseId: "RCV-24187", type: "Repeated calls", severity: "High", status: "Investigating", owner: "Compliance", at: "01 Dec", sla: 18 },
  { id: "CMP-1041", caseId: "RCV-24233", type: "Third-party disclosure", severity: "High", status: "Investigating", owner: "Compliance", at: "30 Nov", sla: 30 },
  { id: "CMP-1040", caseId: "RCV-24012", type: "Tone of message", severity: "Medium", status: "Resolved", owner: "Branch", at: "28 Nov", sla: 0 },
  { id: "CMP-1039", caseId: "RCV-24201", type: "Wrong amount stated", severity: "Medium", status: "Resolved", owner: "Operations", at: "26 Nov", sla: 0 },
  { id: "CMP-1038", caseId: "RCV-24163", type: "Visit timing", severity: "Low", status: "Closed", owner: "Branch", at: "24 Nov", sla: 0 },
];

const CHECKS = [
  { id: "DPDP-01", name: "Consent captured before first contact", law: "DPDP Act 2023", status: "Pass", evidence: "Consent reference on every case", owner: "Data protection" },
  { id: "DPDP-02", name: "Purpose limitation on stored data", law: "DPDP Act 2023", status: "Pass", evidence: "Purpose recorded at intake", owner: "Data protection" },
  { id: "DPDP-03", name: "Data principal rights route", law: "DPDP Act 2023", status: "Pass", evidence: "Borrower page · access and correction", owner: "Data protection" },
  { id: "DPDP-04", name: "Retention limits enforced", law: "DPDP Act 2023", status: "Pass", evidence: "Auto-expiry with audit entry", owner: "Data protection" },
  { id: "RBI-01", name: "Contact window 08:00–19:00", law: "RBI Fair Practices", status: "Pass", evidence: "18 attempts blocked today", owner: "Compliance" },
  { id: "RBI-02", name: "No third-party disclosure", law: "RBI Fair Practices", status: "Pass", evidence: "Script guard and visit checklist", owner: "Compliance" },
  { id: "RBI-03", name: "Recording intimation before audio", law: "RBI Fair Practices", status: "Pass", evidence: "Intimation logged per visit", owner: "Compliance" },
  { id: "RBI-04", name: "Hardship route offered", law: "RBI Fair Practices", status: "Pass", evidence: "Equal prominence on every screen", owner: "Compliance" },
  { id: "RBI-05", name: "Grievance redressal within 30 days", law: "RBI Fair Practices", status: "Watch", evidence: "2 complaints at 70% of SLA", owner: "Compliance" },
  { id: "RBI-06", name: "No recovery during dispute", law: "RBI Fair Practices", status: "Pass", evidence: "Nudges paused automatically", owner: "Compliance" },
];

export default function CompliancePage() {
  const { t, role, toast } = useApp();
  const [tab, setTab] = useState<Tab>("overview");
  const [strict, setStrict] = useState(true);
  const [autoPause, setAutoPause] = useState(true);
  const [thirdParty, setThirdParty] = useState(true);

  const consentValid = cases.filter((c) => new Date(c.consent.expiry) > new Date("2026-12-02")).length;
  const consentExpiring = cases.filter((c) => {
    const days = (new Date(c.consent.expiry).getTime() - new Date("2026-12-02").getTime()) / 86400000;
    return days > 0 && days <= 30;
  }).length;
  const dnc = cases.filter((c) => c.doNotContact.length > 0).length;
  const pass = CHECKS.filter((c) => c.status === "Pass").length;

  const byGate = useMemo(() => {
    const map = new Map<string, number>();
    BLOCKED.forEach((b) => map.set(b.gate, (map.get(b.gate) ?? 0) + 1));
    return Array.from(map.entries()).map(([label, value], i) => ({
      label,
      value,
      color: ["var(--chart-1)", "var(--chart-3)", "var(--chart-4)", "var(--chart-2)", "var(--chart-7)"][i % 5],
    }));
  }, []);

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Administration · Compliance"
        title={t("compliance.title")}
        subtitle={t("compliance.subtitle")}
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("Compliance pack exported · signed and timestamped")}>
              <Download size={13} /> Export pack
            </button>
            <button className="btn btn-primary" onClick={() => toast("Compliance review scheduled for 05 Dec")}>
              <ClipboardCheck size={13} /> Schedule review
            </button>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <ShieldCheck size={12} className="text-emerald" />
          <span className="font-semibold text-text1">{pass} of {CHECKS.length} checks passing</span>
          <span className="text-text3">One watch item on grievance SLA. No open breach.</span>
          <span className="ml-auto tag bg-emerald-bg text-emerald">
            <CheckCircle2 size={9} /> Conduct healthy
          </span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <KpiCard label="Blocked attempts" value="18" delta="all explained" note="today, across every gate" tone="gold" icon={<Ban size={13} />} />
        <KpiCard label="Open complaints" value="2" delta="both high" note="inside the 30-day SLA" tone="plum" icon={<AlertTriangle size={13} />} />
        <KpiCard label="Valid consent" value={`${Math.round((consentValid / cases.length) * 100)}%`} delta={`${consentExpiring} expiring`} note="within 30 days" tone="emerald" icon={<UserCheck size={13} />} />
        <KpiCard label="Do-not-contact" value={String(dnc)} delta="honoured" note="no channel attempted" tone="royal" icon={<MessageSquareOff size={13} />} />
        <KpiCard label="Conduct score" value="96" delta="+1 pt" note="portfolio average" tone="royal" icon={<BadgeCheck size={13} />} />
      </div>

      <div className="mt-3 flex gap-1.5 overflow-x-auto scroll-thin pb-1">
        {(
          [
            { id: "overview", label: "Conduct overview" },
            { id: "blocked", label: `Blocked attempts · ${BLOCKED.length}` },
            { id: "complaints", label: `Complaints · ${COMPLAINTS.length}` },
            { id: "consent", label: "Consent and privacy" },
            { id: "checks", label: "RBI and DPDP checks" },
          ] as Array<{ id: Tab; label: string }>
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

      {tab === "overview" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card p-4 xl:col-span-4">
            <CardHeader title="Conduct score" subtitle="Composite of gates, complaints and evidence" />
            <div className="mt-3 flex flex-col items-center">
              <Donut
                data={[
                  { label: "Compliant", value: 96 },
                  { label: "Watch", value: 4 },
                ]}
                colors={["var(--emerald-600)", "var(--gold-500)"]}
                size={150}
                thickness={17}
                centerValue="96"
                centerLabel="of 100"
              />
            </div>
            <div className="mt-3 space-y-2">
              {[
                { label: "Contact window", value: 100, tone: "var(--emerald-600)" },
                { label: "Consent coverage", value: 98, tone: "var(--emerald-600)" },
                { label: "Third-party guard", value: 100, tone: "var(--emerald-600)" },
                { label: "Grievance SLA", value: 88, tone: "var(--gold-500)" },
                { label: "Recording intimation", value: 99, tone: "var(--emerald-600)" },
              ].map((r) => (
                <div key={r.label}>
                  <div className="mb-1 flex justify-between text-[10px]">
                    <span className="text-text2">{r.label}</span>
                    <span className="num font-semibold text-text1">{r.value}%</span>
                  </div>
                  <ProgressBar value={r.value} tone={r.tone} height={4} />
                </div>
              ))}
            </div>
          </section>

          <section className="card p-4 xl:col-span-4">
            <CardHeader title="Blocked by gate" subtitle="Today · nothing was sent" />
            <div className="mt-3">
              <BarChart horizontal data={byGate} format={(v) => `${v}`} />
            </div>
            <div className="mt-3 rounded-lg bg-surface2 px-2.5 py-2 text-[9.5px] leading-relaxed text-text2">
              A blocked attempt is not a failure of the agent. It is the gate working. The agent sees the exact rule and the next
              allowed time.
            </div>
          </section>

          <section className="card p-4 xl:col-span-4">
            <CardHeader title="Complaint mix" subtitle="Rolling 90 days" />
            <div className="mt-3">
              <BarChart
                data={[
                  { label: "Repeated calls", value: 4, color: "var(--chart-1)" },
                  { label: "Third party", value: 2, color: "var(--chart-4)" },
                  { label: "Tone", value: 3, color: "var(--chart-3)" },
                  { label: "Wrong amount", value: 1, color: "var(--chart-2)" },
                  { label: "Visit timing", value: 2, color: "var(--chart-7)" },
                ]}
                height={160}
                format={(v) => String(v)}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[9.5px] text-text3">
              <span>12 complaints · 10 closed</span>
              <span className="font-semibold text-emerald">83% resolved</span>
            </div>
          </section>

          <section className="card p-4 xl:col-span-7">
            <CardHeader title="Conduct guardrails" subtitle="Applied to every message, call and visit" />
            <div className="mt-2 grid grid-cols-1 gap-x-5 sm:grid-cols-2">
              {[
                "Contact only 08:00–19:00, never on blocked days",
                "Maximum 3 contacts per borrower per day",
                "No third-party disclosure, ever",
                "Recording intimation before any audio",
                "Hardship options offered with equal prominence",
                "Dispute pauses every nudge automatically",
                "No threats, no public shaming, no false legal claims",
                "Opt-out honoured across every channel",
              ].map((text) => (
                <div key={text} className="flex items-start gap-2 py-1.5">
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald-bg text-emerald">
                    <Check size={10} strokeWidth={3} />
                  </span>
                  <span className="text-[11.5px] leading-snug text-text2">{text}</span>
                </div>
              ))}
            </div>
          </section>

          <aside className="space-y-3 xl:col-span-5">
            <section className="card p-4">
              <CardHeader title="Live switches" subtitle="Changes are logged and require approval" />
              <div className="divide-y divide-line">
                <Toggle on={strict} onChange={setStrict} label="Strict contact window" description="Block outside 08:00–19:00, including agent overrides." />
                <Toggle on={autoPause} onChange={setAutoPause} label="Auto-pause on dispute" description="Every channel pauses the moment a dispute opens." />
                <Toggle on={thirdParty} onChange={setThirdParty} label="Third-party guard" description="Warn before a call to a number flagged as shared." />
              </div>
            </section>
            <InfoNote tone="gold">
              <b className="text-text1">No silent exceptions.</b> A manager cannot waive the contact window or the third-party rule.
              Only a written compliance approval can change a configuration, and it is versioned.
            </InfoNote>
          </aside>
        </div>
      )}

      {tab === "blocked" && (
        <section className="card mt-2 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
            <CardHeader title="Blocked attempts" subtitle="Every gate failure, with the exact rule and the next allowed time" />
            <span className="flex items-center gap-1 text-[10px] text-text3">
              <Filter size={11} /> Today and yesterday
            </span>
          </div>
          <div className="table-wrap overflow-x-auto scroll-thin">
            <table className="data">
              <thead>
                <tr>
                  <th>Attempt</th>
                  <th>Case</th>
                  <th>Gate</th>
                  <th>Reason</th>
                  <th>Owner</th>
                  <th>When</th>
                  <th>Outcome</th>
                </tr>
              </thead>
              <tbody>
                {BLOCKED.map((b) => (
                  <tr key={b.id}>
                    <td className="mono text-[10px]">{b.id}</td>
                    <td className="mono text-[10px] text-royal">{b.caseId}</td>
                    <td><span className="tag bg-surface2 text-text2">{b.gate}</span></td>
                    <td className="max-w-[280px] text-[10.5px] text-text1">{b.reason}</td>
                    <td className="text-[10px] text-text3">{b.owner}</td>
                    <td className="text-[10px] text-text3">{b.at}</td>
                    <td><span className="chip bg-[#f7dbe1] text-crimson"><XCircle size={9} /> Not sent</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-line px-4 py-2 text-[9.5px] text-text3">
            <Eye size={10} /> Visible to the case owner, the branch manager and compliance.
            <span className="ml-auto flex items-center gap-1"><ShieldCheck size={10} className="text-emerald" /> 18 of 18 explained</span>
          </div>
        </section>
      )}

      {tab === "complaints" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card overflow-hidden xl:col-span-8">
            <div className="border-b border-line px-4 py-3">
              <CardHeader title="Complaint register" subtitle="Every complaint has a named owner and a 30-day clock" action={<span className="tag bg-ice text-royal">2 open</span>} />
            </div>
            <div className="divide-y divide-line">
              {COMPLAINTS.map((c) => (
                <div key={c.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                  <span
                    className="grid h-8 w-8 place-items-center rounded-lg"
                    style={{
                      background: c.severity === "High" ? "#f7dbe1" : c.severity === "Medium" ? "var(--gold-100)" : "var(--surface-2)",
                      color: c.severity === "High" ? "var(--sev-3)" : c.severity === "Medium" ? "#7a5c0e" : "var(--text-2)",
                    }}
                  >
                    <Gavel size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11.5px] font-semibold text-text1">{c.type}</span>
                      <span className="tag bg-surface2 text-text3">{c.severity}</span>
                      <span className={cn("tag", c.status === "Resolved" || c.status === "Closed" ? "bg-emerald-bg text-emerald" : "bg-gold-bg text-[#7a5c0e]")}>
                        {c.status}
                      </span>
                    </div>
                    <div className="text-[9.5px] text-text3">{c.id} · {c.caseId} · raised {c.at} · owner {c.owner}</div>
                  </div>
                  {c.sla > 0 ? (
                    <div className="text-right">
                      <div className={cn("num text-[11px] font-semibold", c.sla < 24 ? "text-crimson" : "text-text1")}>{c.sla}h left</div>
                      <div className="text-[8.5px] text-text3">of 30-day SLA</div>
                    </div>
                  ) : (
                    <span className="tag bg-emerald-bg text-emerald"><CheckCircle2 size={9} /> Closed</span>
                  )}
                </div>
              ))}
            </div>
          </section>
          <aside className="space-y-3 xl:col-span-4">
            <section className="card p-4">
              <CardHeader title="SLA health" subtitle="Grievance redressal" />
              <div className="mt-2 space-y-2">
                {[
                  { label: "Within SLA", value: 83, tone: "var(--emerald-600)" },
                  { label: "Approaching SLA", value: 12, tone: "var(--gold-500)" },
                  { label: "Breached", value: 5, tone: "var(--sev-3)" },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="mb-1 flex justify-between text-[10px]">
                      <span className="text-text2">{r.label}</span>
                      <span className="num text-text1">{r.value}%</span>
                    </div>
                    <ProgressBar value={r.value} tone={r.tone} height={4} />
                  </div>
                ))}
              </div>
            </section>
            <InfoNote tone="plum">
              <b className="text-text1">Complaints pause pressure.</b> An open complaint on a case blocks every outbound message and
              call until it is resolved, regardless of who owns it.
            </InfoNote>
          </aside>
        </div>
      )}

      {tab === "consent" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card p-4 xl:col-span-7">
            <CardHeader title="Consent coverage" subtitle="Purpose, reference and expiry on every case" action={<span className="tag bg-emerald-bg text-emerald">98% valid</span>} />
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Valid", String(consentValid), "var(--emerald-600)"],
                ["Expiring in 30 days", String(consentExpiring), "var(--gold-500)"],
                ["Expired", String(cases.length - consentValid), "var(--sev-3)"],
                ["Do-not-contact", String(dnc), "var(--plum-600)"],
              ].map(([k, v, tone]) => (
                <div key={k} className="rounded-lg border border-line px-2.5 py-2">
                  <div className="text-[8.5px] uppercase tracking-wide text-text3">{k}</div>
                  <div className="num text-[17px] font-bold" style={{ color: tone }}>{v}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-1.5">
              {cases.slice(0, 8).map((c) => (
                <div key={c.id} className="flex flex-wrap items-center gap-2 rounded-lg border border-line px-2.5 py-2">
                  <div className="min-w-0 flex-1">
                    <div className="text-[10.5px] font-semibold text-text1">{maskName(c, role)}</div>
                    <div className="mono text-[9px] text-text3">{c.id} · {c.consent.reference}</div>
                  </div>
                  <span className="text-[9px] text-text3">{c.consent.purpose}</span>
                  <span
                    className="tag"
                    style={{
                      background: new Date(c.consent.expiry) > new Date("2026-12-02") ? "var(--emerald-100)" : "#f7dbe1",
                      color: new Date(c.consent.expiry) > new Date("2026-12-02") ? "var(--emerald-600)" : "var(--sev-3)",
                    }}
                  >
                    {new Date(c.consent.expiry) > new Date("2026-12-02") ? `Valid to ${dateShort(c.consent.expiry)}` : "Expired"}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <aside className="space-y-3 xl:col-span-5">
            <section className="card p-4">
              <CardHeader title="Data principal rights" subtitle="DPDP Act 2023 · borrower-facing" />
              <div className="mt-2 space-y-1.5">
                {[
                  { icon: Eye, label: "Access", detail: "Borrower sees their data on the borrower page" },
                  { icon: FileText, label: "Correction", detail: "Raise a correction request from the page" },
                  { icon: Lock, label: "Erasure", detail: "After retention expiry, automatic with audit" },
                  { icon: Scale, label: "Grievance", detail: "Named officer, 30-day resolution clock" },
                ].map((r) => {
                  const Icon = r.icon;
                  return (
                    <div key={r.label} className="flex items-start gap-2 rounded-lg border border-line px-2.5 py-2">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-ice text-royal"><Icon size={12} /></span>
                      <div>
                        <div className="text-[10.5px] font-semibold text-text1">{r.label}</div>
                        <div className="text-[9px] text-text3">{r.detail}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
            <section className="card p-4">
              <CardHeader title="Masking by role" subtitle="What each role can see" />
              <div className="mt-2 space-y-1.5 text-[9.5px]">
                {[
                  ["Field agent", "Full name, masked account", "Phone, address for the visit"],
                  ["Branch manager", "Full name, full account", "All contact and evidence"],
                  ["Compliance", "Masked name, full account", "Audit, consent and evidence"],
                  ["Executive", "Initials, masked account", "Aggregates and exceptions"],
                ].map(([r, a, b]) => (
                  <div key={r} className="rounded-lg bg-surface2 px-2.5 py-2">
                    <div className="font-semibold text-text1">{r}</div>
                    <div className="text-text3">{a} · {b}</div>
                  </div>
                ))}
              </div>
            </section>
            <InfoNote tone="gold">
              <b className="text-text1">Consent is per purpose.</b> A marketing opt-in does not authorise collections contact. A fresh
              consent is required when the purpose changes.
            </InfoNote>
          </aside>
        </div>
      )}

      {tab === "checks" && (
        <section className="card mt-2 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
            <CardHeader title="Regulatory checks" subtitle="Automated evidence, reviewed every week" action={<span className="tag bg-emerald-bg text-emerald">{pass} pass · 1 watch</span>} />
            <span className="text-[9.5px] text-text3">Last reviewed 01 Dec 2026</span>
          </div>
          <div className="table-wrap overflow-x-auto scroll-thin">
            <table className="data">
              <thead>
                <tr>
                  <th>Check</th>
                  <th>Requirement</th>
                  <th>Framework</th>
                  <th>Evidence</th>
                  <th>Owner</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {CHECKS.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="text-[10.5px] font-semibold text-text1">{c.name}</div>
                      <div className="mono text-[9px] text-text3">{c.id}</div>
                    </td>
                    <td className="max-w-[220px] text-[10px] text-text2">{c.name}</td>
                    <td className="text-[10px] text-text3">{c.law}</td>
                    <td className="max-w-[240px] text-[10px] text-text2">{c.evidence}</td>
                    <td className="text-[10px] text-text3">{c.owner}</td>
                    <td>
                      <span className={cn("chip", c.status === "Pass" ? "bg-emerald-bg text-emerald" : "bg-gold-bg text-[#7a5c0e]")}>
                        {c.status === "Pass" ? <CheckCircle2 size={9} /> : <AlertTriangle size={9} />}
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-line px-4 py-2 text-[9.5px] text-text3">
            <ShieldX size={10} /> A failed check blocks the affected action, not the whole platform.
            <span className="ml-auto">Evidence links are versioned and retained for 8 years.</span>
          </div>
        </section>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2">
        <div className="flex items-center gap-2 text-[10px] text-text3">
          <ClassBadge cls="Standard" withRule={false} /> Class and score are read-only on this screen. Compliance never edits a
          borrower record.
        </div>
        <span className="text-[9.5px] text-text3">Portfolio conduct 96 / 100 · {cases.length} cases</span>
      </div>
    </div>
  );
}
