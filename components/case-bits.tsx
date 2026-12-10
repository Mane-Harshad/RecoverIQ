"use client";

import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Clock3,
  Copy,
  CreditCard,
  FilePlus2,
  Handshake,
  Landmark,
  MapPin,
  MessageSquare,
  Phone,
  Scale,
  Share2,
  ShieldAlert,
  Sparkles,
  StickyNote,
  TrendingUp,
  TriangleAlert,
  UserRoundCheck,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { useApp } from "./providers";
import { ClassBadge, InfoNote, MoneySplit, StatusPill, TierChip, cn } from "./ui";
import { Sparkline } from "./ui";
import { CLASS_META, dateShort, dateShortNoYear, daysUntil, inr, relative, timeOnly } from "@/lib/format";
import type { CaseRecord, IracClass, TimelineEvent } from "@/lib/types";

export function ReasonChips({ c }: { c: CaseRecord }) {
  const reasons: Array<{ label: string; points: number }> = [];
  if (!c.secured) reasons.push({ label: "No collateral", points: 14 });
  else reasons.push({ label: `Collateral · LTV ${(55 + (c.score % 30)).toFixed(0)}%`, points: 5 });
  reasons.push({ label: `Bureau score ${c.bureauScore}`, points: Math.round((900 - c.bureauScore) / 32) });
  if (c.brokenPromises > 0) reasons.push({ label: `Broken promise × ${c.brokenPromises}`, points: 6 * c.brokenPromises });
  if (c.enquiries >= 2) reasons.push({ label: `${c.enquiries} enquiries in 90 days`, points: Math.min(9, c.enquiries * 2) });
  reasons.push({ label: `${c.overdueDays} days overdue`, points: Math.min(22, Math.round(c.overdueDays / 5)) });
  if (c.guaranteed) reasons.push({ label: "Government guarantee", points: -4 });
  const top = reasons.sort((a, b) => b.points - a.points).slice(0, 5);
  return (
    <div className="flex flex-wrap gap-1.5">
      {top.map((r) => (
        <span
          key={r.label}
          className="chip chip-lg"
          style={{
            background: r.points >= 0 ? "var(--surface-2)" : "var(--emerald-100)",
            borderColor: "var(--line)",
            color: "var(--text-2)",
          }}
          title={`Weighted contribution ${r.points >= 0 ? "+" : ""}${r.points} points`}
        >
          {r.label}
          <span className="num font-bold" style={{ color: r.points >= 0 ? "var(--sev-3)" : "var(--emerald-600)" }}>
            {r.points >= 0 ? "+" : ""}
            {r.points}
          </span>
        </span>
      ))}
    </div>
  );
}

export function CureLadder({ c, compact = false }: { c: CaseRecord; compact?: boolean }) {
  const { toast, t } = useApp();
  const days = Math.max(1, daysUntil(c.cureBy));
  const nextClass = c.cls === "SMA-2" ? "NPA" : c.cls === "SMA-1" ? "SMA-2" : c.cls === "SMA-0" ? "SMA-1" : "the next stage";
  const steps = [
    {
      title: c.cls === "SMA-2" ? "Stay below NPA" : `Stay in ${c.cls}`,
      amount: c.cureAmount,
      by: c.cureBy,
      detail: `Prevents ${nextClass} on day-end`,
      tone: "var(--royal-600)",
      active: true,
    },
    {
      title: "Clear all arrears",
      amount: c.clearAmount,
      by: c.cureBy,
      detail: "Returns the account to Standard",
      tone: "var(--emerald-600)",
      active: false,
    },
  ];
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-text1">
          <TrendingUp size={13} className="text-royal" />
          {t("case.cure")}
        </div>
        <span className="tag bg-surface2 text-text3">
          <Clock3 size={9} /> {days} days left
        </span>
      </div>
      <div className="space-y-2">
        {steps.map((s, i) => (
          <div
            key={s.title}
            className="relative rounded-lg border p-2.5"
            style={{
              borderColor: i === 0 ? "color-mix(in srgb, var(--royal-600) 28%, var(--line))" : "var(--line)",
              background: i === 0 ? "color-mix(in srgb, var(--royal-600) 4%, var(--surface))" : "var(--surface)",
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11.5px] font-semibold text-text1">{s.title}</div>
                <div className="mt-0.5 text-[10px] text-text3">
                  {s.detail} · by {dateShortNoYear(s.by)}
                </div>
              </div>
              <span className="num shrink-0 text-[14px] font-bold" style={{ color: s.tone }}>
                {inr(s.amount)}
              </span>
            </div>
          </div>
        ))}
      </div>
      {!compact && (
        <div className="mt-3">
          <MoneySplit principal={c.principal * 0.06} interest={c.interest} penal={c.penal} compact />
          <p className="mt-2 text-[10px] text-text3">Penal charges are not compounded.</p>
          <div className="mt-2.5 flex gap-1.5">
            <button
              className="btn btn-secondary btn-sm flex-1"
              onClick={() => {
                navigator.clipboard?.writeText(
                  `Pay ${inr(c.cureAmount)} by ${dateShort(c.cureBy)} to stay in ${c.cls}. Pay ${inr(c.clearAmount)} to clear all dues.`
                );
                toast(t("toast.copied"));
              }}
            >
              <Copy size={11} /> Copy to message
            </button>
            <button className="btn btn-quiet btn-sm" onClick={() => toast("Secure link shared with the borrower")}>
              <Share2 size={11} /> Share
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function PrognosisCard({ c }: { c: CaseRecord }) {
  const curve = Array.from({ length: 30 }, (_, i) =>
    Math.min(99, c.prognosisPct * (0.35 + (i / 29) * 0.75) + Math.sin(i / 3) * 2)
  );
  const target = c.cls === "SMA-2" ? "NPA" : c.cls === "SMA-1" ? "SMA-2" : c.cls === "SMA-0" ? "SMA-1" : "the next class";
  return (
    <div className="rounded-xl border border-plum/20 bg-plum-bg p-3.5">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-plum">
          <Sparkles size={12} />
          Prognosis
        </div>
        <span className="tag" style={{ background: "color-mix(in srgb, var(--plum-600) 12%, transparent)", color: "var(--plum-600)" }}>
          Model v5.2
        </span>
      </div>
      <p className="mt-2 text-[13px] font-semibold leading-snug text-text1">
        {c.prognosisPct}% chance of reaching {target} within 15 days.
      </p>
      <p className="mt-0.5 text-[11px] text-text2">In {c.daysToNext} days if no payment is received.</p>
      <div className="mt-2 -mx-1">
        <Sparkline data={curve} width={280} height={40} color="var(--plum-600)" />
      </div>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {["No contact in 9 days", `${c.brokenPromises} broken promise${c.brokenPromises === 1 ? "" : "s"}`, "Balance below 1× EMI"].map(
          (d) => (
            <span key={d} className="tag" style={{ background: "var(--surface)", color: "var(--text-2)", border: "1px solid var(--line)" }}>
              {d}
            </span>
          )
        )}
      </div>
    </div>
  );
}

export function WhyTier({ c }: { c: CaseRecord }) {
  const rules: string[] = [];
  if (c.cls === "SMA-2") rules.push("SMA-2: visit and manager review required");
  if (c.cls.startsWith("Doubtful") || c.cls === "Sub-standard" || c.cls === "Loss") rules.push("NPA: legal-ready pack generated");
  if (c.disputes.some((d) => d.status === "Open")) rules.push("Open dispute: nudges paused");
  if (c.sentimentReason === "Job loss" || c.sentimentReason === "Medical") rules.push("Hardship: pressure messaging stopped");
  if (rules.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-gold/25 bg-gold-bg px-2.5 py-2 text-[10.5px] text-text2">
      <ShieldAlert size={12} className="text-gold" />
      <span className="font-semibold text-text1">Why this tier</span>
      {rules.map((r) => (
        <span key={r} className="rounded bg-surface/70 px-1.5 py-0.5">
          {r}
        </span>
      ))}
    </div>
  );
}

const EVENT_ICONS: Record<TimelineEvent["kind"], ReactNode> = {
  intake: <FilePlus2 size={11} />,
  call: <Phone size={11} />,
  visit: <MapPin size={11} />,
  note: <StickyNote size={11} />,
  promise: <Handshake size={11} />,
  payment: <CreditCard size={11} />,
  classification: <Landmark size={11} />,
  message: <MessageSquare size={11} />,
  dispute: <Scale size={11} />,
  override: <UserRoundCheck size={11} />,
  audit: <BadgeCheck size={11} />,
};

const EVENT_TONES: Record<TimelineEvent["kind"], string> = {
  intake: "var(--text-3)",
  call: "var(--royal-600)",
  visit: "var(--emerald-600)",
  note: "var(--text-3)",
  promise: "var(--plum-600)",
  payment: "var(--emerald-600)",
  classification: "var(--gold-500)",
  message: "var(--royal-600)",
  dispute: "var(--sev-3)",
  override: "var(--gold-500)",
  audit: "var(--text-3)",
};

export function Timeline({ events, limit }: { events: TimelineEvent[]; limit?: number }) {
  const [filter, setFilter] = useState<string>("all");
  const kinds = Array.from(new Set(events.map((e) => e.kind)));
  const shown = events.filter((e) => filter === "all" || e.kind === filter).slice(0, limit ?? events.length);
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-1.5">
        <button
          className={cn("chip", filter === "all" ? "bg-ice text-royal" : "bg-surface2 text-text2")}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        {kinds.map((k) => (
          <button
            key={k}
            className={cn("chip capitalize", filter === k ? "bg-ice text-royal" : "bg-surface2 text-text2")}
            onClick={() => setFilter(k)}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="timeline space-y-3.5">
        {shown.map((e) => (
          <div key={e.id} className="relative">
            <span className="timeline-dot" style={{ borderColor: EVENT_TONES[e.kind], color: EVENT_TONES[e.kind] }}>
              {EVENT_ICONS[e.kind]}
            </span>
            <div className="rounded-lg border border-line bg-surface px-3 py-2">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[11.5px] font-semibold text-text1">{e.title}</span>
                <span className="text-[9.5px] text-text3">{relative(e.at)}</span>
              </div>
              <p className="mt-0.5 text-[11px] leading-relaxed text-text2">{e.detail}</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[9.5px] text-text3">
                <span className="font-medium text-text2">{e.by}</span>
                {e.place && <span>· {e.place}</span>}
                {e.amount && <span className="num font-semibold text-text1">· {inr(e.amount)}</span>}
                {e.ruleVersion && <span className="mono rounded bg-surface2 px-1 py-0.5">· {e.ruleVersion}</span>}
                <details className="ml-auto">
                  <summary className="cursor-pointer text-royal hover:underline">Payload</summary>
                  <pre className="mono mt-1.5 max-w-full overflow-x-auto rounded bg-surface2 p-2 text-[9px] text-text2">
{JSON.stringify({ event: e.kind, actor: e.by, at: e.at, case: e.id, rule: e.ruleVersion ?? "n/a" }, null, 2)}
                  </pre>
                </details>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NextBestAction({ c }: { c: CaseRecord }) {
  const { toast } = useApp();
  const channel = c.tier === 1 ? "Field visit" : c.tier === 2 ? "WhatsApp" : "SMS";
  const time = c.preferredTime.split("–")[0];
  return (
    <div className="rounded-xl border border-line bg-surface p-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-text1">
          <Sparkles size={12} className="text-plum" /> Next best action
        </div>
        <span className="tag bg-plum-bg text-plum">Learned</span>
      </div>
      <p className="mt-2 text-[12px] font-medium leading-snug text-text1">
        {channel} at {time} in {c.language}, friendly tone.
      </p>
      <p className="mt-1 text-[10.5px] leading-relaxed text-text3">
        Opened the previous message at that time. Best response window for this segment is 10:00–12:00.
      </p>
      <div className="mt-2.5 flex gap-1.5">
        <button className="btn btn-primary btn-sm" onClick={() => toast("Action accepted and logged on the case")}>
          Accept
        </button>
        <button className="btn btn-secondary btn-sm" onClick={() => toast("Choose another channel or time")}>
          Change
        </button>
        <button className="btn btn-ghost btn-sm" onClick={() => toast("Suggestion dismissed and logged")}>
          Dismiss
        </button>
      </div>
    </div>
  );
}

export function CaseStory({ c }: { c: CaseRecord }) {
  return (
    <div className="rounded-xl border border-line bg-gradient-to-br from-surface to-surface2/60 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-text3">
          <Sparkles size={11} className="text-royal" />
          Case story
        </div>
        <span className="tag bg-surface text-text3">Plain language</span>
      </div>
      <p className="mt-2 text-[12.5px] leading-relaxed text-text1">{c.story}</p>
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <TierChip tier={c.tier} />
        <ClassBadge cls={c.cls} />
        <StatusPill status={c.status} />
        {c.defaultFlag && <span className="tag bg-gold-bg text-[#7a5c0e]">Default flag</span>}
        <span className="tag bg-surface2 text-text3">{c.secured ? "Secured" : "Unsecured"}</span>
        {c.guaranteed && <span className="tag bg-surface2 text-text3">Government guaranteed</span>}
      </div>
    </div>
  );
}

export function OverrideNote({ c }: { c: CaseRecord }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-line bg-surface2 px-2.5 py-2 text-[10.5px] text-text2">
      <InfoNote tone="plum">
        <span className="text-[10.5px]">
          System score <b className="text-text1">{c.score}</b> stays visible after an override. The override changes score and tier
          only, never the RBI class. A written reason is required.
        </span>
      </InfoNote>
    </div>
  );
}

export function VisitEvidence({ c }: { c: CaseRecord }) {
  const visit = c.visits[0];
  if (!visit) return null;
  return (
    <div className="rounded-xl border border-line p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-text1">
          <MapPin size={12} className="text-royal" /> Visit · {relative(visit.at)}
        </div>
        <span
          className="tag"
          style={{
            background: visit.verified ? "var(--emerald-100)" : "var(--plum-100)",
            color: visit.verified ? "var(--emerald-600)" : "var(--plum-600)",
          }}
        >
          {visit.verified ? <CheckCircle2 size={9} /> : <TriangleAlert size={9} />}
          {visit.verified ? "Verified" : "Outside radius"}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-3">
        <div className="grid h-16 w-14 place-items-center rounded-lg border border-line bg-surface2">
          <UserRoundCheck size={20} className="text-text3" />
        </div>
        <div className="min-w-0 flex-1 text-[10.5px] text-text3">
          <div className="flex justify-between">
            <span>Distance from address</span>
            <span className="num font-semibold text-text1">{visit.distance} m</span>
          </div>
          <div className="mt-1 flex justify-between">
            <span>Check-in</span>
            <span className="text-text2">
              {dateShort(visit.at)} · {timeOnly(visit.at)}
            </span>
          </div>
          <div className="mt-1 flex justify-between">
            <span>Photo</span>
            <span className="text-text2">Photo only. No face matching.</span>
          </div>
        </div>
      </div>
      <div className="mt-2 rounded-md bg-surface2 px-2 py-1.5">
        <div className="flex items-center justify-between text-[9.5px] text-text3">
          <span>Audio · {visit.audioSeconds}s · {visit.language}</span>
          <span className="mono">{visit.hash}</span>
        </div>
        <div className="mt-1.5 flex h-5 items-end gap-[2px]">
          {Array.from({ length: 42 }, (_, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm bg-plum/50"
              style={{ height: `${18 + Math.abs(Math.sin(i * 1.7)) * 80}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ClassificationStep({ c }: { c: CaseRecord }) {
  const order: IracClass[] = ["Standard", "SMA-0", "SMA-1", "SMA-2", "Sub-standard", "Doubtful D1"];
  return (
    <div className="space-y-0">
      {c.history.map((h, i) => (
        <div key={`${h.date}-${i}`} className="relative flex gap-3 pb-4 last:pb-0">
          {i < c.history.length - 1 && <span className="absolute left-[7px] top-4 h-full w-px bg-line" />}
          <span
            className="relative mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border-2"
            style={{ borderColor: CLASS_META[h.cls].color, background: "var(--surface)" }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: CLASS_META[h.cls].color }} />
          </span>
          <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <ClassBadge cls={h.cls} withRule={false} />
                <span className="num text-[10.5px] text-text3">{h.dpd} DPD</span>
              </div>
              <div className="mt-0.5 text-[10px] text-text3">
                {dateShort(h.date)} · rule {h.ruleVersion}
              </div>
            </div>
            <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-surface2 sm:block">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${((order.indexOf(h.cls) + 1) / 6) * 100}%`,
                  background: CLASS_META[h.cls].color,
                }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
