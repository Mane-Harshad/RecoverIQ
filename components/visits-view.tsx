"use client";

import {
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  Download,
  FileAudio,
  Filter,
  MapPin,
  Mic,
  Navigation,
  Play,
  Search,
  ShieldAlert,
  ShieldCheck,
  TriangleAlert,
  UserRoundCheck,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useApp } from "./providers";
import {
  Avatar,
  CardHeader,
  CheckRow,
  ClassBadge,
  EmptyState,
  HashBadge,
  InfoNote,
  KpiCard,
  Modal,
  PageHeader,
  ProgressBar,
  cn,
} from "./ui";
import { FieldMap } from "./charts";
import { cases } from "@/lib/fixtures";
import { dateShort, inr, maskName, relative, timeOnly } from "@/lib/format";
import type { CaseRecord, Visit } from "@/lib/types";
import { loadSubmittedVisits, reviewSubmittedVisit, type SubmittedVisit } from "@/lib/workflow-store";

interface VisitRow extends Visit {
  record: CaseRecord;
  photoDataUrl?: string;
  audioDataUrl?: string;
  lat?: number;
  lng?: number;
  reasonTag?: string;
  reviewStatus?: SubmittedVisit["reviewStatus"];
  reviewReason?: string;
  isSubmitted?: boolean;
}

const ALL_VISITS: VisitRow[] = cases
  .flatMap((c) => c.visits.map((v) => ({ ...v, record: c })))
  .sort((a, b) => (a.at < b.at ? 1 : -1));

type Tab = "queue" | "all" | "map" | "evidence";

export function VisitsView() {
  const { t, role, toast } = useApp();
  const [tab, setTab] = useState<Tab>("queue");
  const [query, setQuery] = useState("");
  const [review, setReview] = useState<VisitRow | null>(null);
  const [reason, setReason] = useState("");
  const [decision, setDecision] = useState<"accept" | "reject" | "clarify">("accept");
  const [submitted, setSubmitted] = useState<SubmittedVisit[]>([]);

  useEffect(() => {
    const sync = () => setSubmitted(loadSubmittedVisits());
    sync();
    window.addEventListener("rq-workflow-update", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("rq-workflow-update", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const allVisits = useMemo<VisitRow[]>(() => {
    const dynamicRows: VisitRow[] = submitted.map((sv) => {
      const record = cases.find((c) => c.id === sv.caseId) ?? cases[0];
      return {
        id: sv.id,
        at: sv.at,
        agent: sv.agentName,
        distance: sv.distance,
        verified: sv.verified,
        outcome: sv.outcome,
        audioSeconds: sv.audioSeconds,
        language: sv.language,
        transcript: sv.transcript,
        hash: sv.hash,
        record,
        photoDataUrl: sv.photoDataUrl,
        audioDataUrl: sv.audioDataUrl,
        lat: sv.lat,
        lng: sv.lng,
        reasonTag: sv.reasonTag,
        reviewStatus: sv.reviewStatus,
        reviewReason: sv.reviewReason,
        isSubmitted: true,
      };
    });
    return [...dynamicRows, ...ALL_VISITS].sort((a, b) => (a.at < b.at ? 1 : -1));
  }, [submitted]);

  const unverified = useMemo(
    () => allVisits.filter((v) => (v.isSubmitted ? v.reviewStatus === "pending" : !v.verified)),
    [allVisits]
  );
  const verified = useMemo(() => allVisits.filter((v) => v.verified), [allVisits]);
  const avgDistance = Math.round(allVisits.reduce((s, v) => s + v.distance, 0) / Math.max(1, allVisits.length));
  const audioMinutes = Math.round(allVisits.reduce((s, v) => s + v.audioSeconds, 0) / 60);

  const filtered = useMemo(() => {
    const source = tab === "queue" ? unverified : allVisits;
    const q = query.trim().toLowerCase();
    if (!q) return source;
    return source.filter(
      (v) =>
        v.record.id.toLowerCase().includes(q) ||
        v.record.name.toLowerCase().includes(q) ||
        v.record.city.toLowerCase().includes(q) ||
        v.record.pin.includes(q) ||
        v.agent.toLowerCase().includes(q)
    );
  }, [tab, query, unverified, allVisits]);

  const canDecide = role === "l2";

  const submit = () => {
    if (!review || !canDecide) return;
    if (reason.trim().length < 8) {
      toast("Add a reason of at least 8 characters", "warn");
      return;
    }
    if (review.isSubmitted) {
      reviewSubmittedVisit(review.id, decision, reason.trim(), "Priya Deshpande (L2)");
    }
    const message =
      decision === "accept"
        ? `${review.id} accepted · evidence pack approved`
        : decision === "reject"
        ? `${review.id} rejected · agent notified with the reason`
        : `${review.id} sent back for clarification`;
    toast(message);
    setReview(null);
    setReason("");
  };

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Field · Visit review"
        title={t("visit.title")}
        subtitle={t("visit.subtitle")}
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("Visit report exported with role masking")}>
              <Download size={13} /> {t("common.export")}
            </button>
            <button className="btn btn-primary" onClick={() => toast("4 unverified visits queued for manager review")}>
              <ShieldCheck size={13} /> Review queue
            </button>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <span className="live-dot" />
          <span className="font-semibold text-text1">Field activity is live</span>
          <span className="text-text3">Check-ins are stamped with GPS and server time</span>
          <span className="ml-auto flex gap-1.5">
            <span className="tag bg-emerald-bg text-emerald">
              <ShieldCheck size={9} /> {verified.length} verified
            </span>
            <span className="tag bg-plum-bg text-plum">
              <TriangleAlert size={9} /> {unverified.length} need review
            </span>
          </span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <KpiCard label="Visits today" value="18" delta="+3" note="6 agents in the field" tone="royal" icon={<Navigation size={13} />} />
        <KpiCard label="Verified inside 150 m" value="14" delta="94.1%" note="of completed visits" tone="emerald" icon={<CheckCircle2 size={13} />} />
        <KpiCard label="Awaiting review" value={String(unverified.length)} delta="4 due today" note="outside the radius" tone="plum" icon={<TriangleAlert size={13} />} />
        <KpiCard label="Average distance" value={`${avgDistance} m`} delta="within policy" note="from the registered address" tone="gold" icon={<MapPin size={13} />} />
        <KpiCard label="Audio evidence" value={`${audioMinutes} min`} delta="100% consented" note="original retained 24 months" tone="royal" icon={<FileAudio size={13} />} />
      </div>

      <div className="mt-3 flex gap-1.5 overflow-x-auto scroll-thin pb-1">
        {(
          [
            { id: "queue", label: `Review queue · ${unverified.length}` },
            { id: "all", label: `All visits · ${allVisits.length}` },
            { id: "map", label: "Field map" },
            { id: "evidence", label: "Evidence standards" },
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

      {(tab === "queue" || tab === "all") && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card overflow-hidden xl:col-span-8">
            <div className="flex flex-wrap items-center gap-2 border-b border-line px-3 py-2.5">
              <div className="relative min-w-[180px] flex-1">
                <Search size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text3" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search case, borrower, city or agent"
                  className="input h-8 pl-9 text-[11.5px]"
                />
              </div>
              <span className="flex items-center gap-1 text-[10px] text-text3">
                <Filter size={11} /> {tab === "queue" ? "Unverified only" : "All outcomes"}
              </span>
              <span className="tag bg-surface2 text-text3">{filtered.length} visits</span>
            </div>

            <div className="divide-y divide-line">
              {filtered.length === 0 && (
                <EmptyState
                  icon={<ShieldCheck size={18} />}
                  title="Nothing waiting for review"
                  body="Every visit is inside the geofence and has a complete evidence pack."
                />
              )}
              {filtered.slice(0, 12).map((v) => (
                <button
                  key={`${v.record.id}-${v.id}`}
                  onClick={() => {
                    setReview(v);
                    setDecision(v.verified ? "accept" : "reject");
                    setReason("");
                  }}
                  className="flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-surface2/60"
                >
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-lg"
                    style={{
                      background: v.verified ? "var(--emerald-100)" : "var(--plum-100)",
                      color: v.verified ? "var(--emerald-600)" : "var(--plum-600)",
                    }}
                  >
                    <MapPin size={15} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="truncate text-[11.5px] font-semibold text-text1">{maskName(v.record, role)}</span>
                      <ClassBadge cls={v.record.cls} withRule={false} />
                      {v.isSubmitted && (
                        <span className="tag bg-ice text-royal">
                          Live field submission · {v.reviewStatus ?? "pending"}
                        </span>
                      )}
                      <span
                        className="tag"
                        style={{
                          background: v.verified ? "var(--emerald-100)" : "var(--plum-100)",
                          color: v.verified ? "var(--emerald-600)" : "var(--plum-600)",
                        }}
                      >
                        {v.verified ? <CheckCircle2 size={9} /> : <TriangleAlert size={9} />}
                        {v.verified ? "Verified" : `${v.distance} m away`}
                      </span>
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[9.5px] text-text3">
                      <span className="mono">{v.record.id}</span>
                      <span>·</span>
                      <span>{v.record.city} · {v.record.pin}</span>
                      <span>·</span>
                      <span>{v.agent}</span>
                      <span>·</span>
                      <span>{relative(v.at)}</span>
                    </div>
                  </div>
                  <div className="hidden shrink-0 text-right sm:block">
                    <div className="text-[10.5px] font-semibold text-text1">{v.outcome}</div>
                    <div className="text-[9.5px] text-text3">{v.audioSeconds}s · {v.language}</div>
                  </div>
                  <span className="hidden rounded-lg border border-line bg-surface2 px-2 py-1 text-[10px] font-semibold text-royal sm:inline-block">
                    Review
                  </span>
                  <ChevronRight size={13} className="shrink-0 text-text3" />
                </button>
              ))}
            </div>
          </section>

          <aside className="space-y-3 xl:col-span-4">
            <section className="card p-4">
              <CardHeader title="Today's route" subtitle="Six stops · verified pins update live" action={<span className="tag bg-ice text-royal">14.2 km</span>} />
              <div className="mt-2">
                <FieldMap
                  height={236}
                  geofence
                  pins={[
                    { x: 66, y: 58, label: "1", tone: "verified" },
                    { x: 124, y: 96, label: "2", tone: "verified" },
                    { x: 188, y: 54, label: "3", tone: "verified" },
                    { x: 246, y: 124, label: "4", tone: "unverified" },
                    { x: 100, y: 164, label: "5", tone: "verified" },
                    { x: 300, y: 176, label: "6", tone: "unverified" },
                  ]}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[9.5px] text-text3">
                <span>4 verified · 2 outside radius</span>
                <span className="font-semibold text-royal">150 m policy</span>
              </div>
            </section>

            <section className="card p-4">
              <CardHeader title="Evidence completeness" subtitle="Every completed visit, last 30 days" />
              <div className="mt-2 space-y-2">
                {[
                  { label: "GPS check-in", value: 100 },
                  { label: "Server timestamp", value: 100 },
                  { label: "Selfie with consent", value: 98 },
                  { label: "Recording intimation", value: 97 },
                  { label: "Original audio retained", value: 100 },
                  { label: "Transcript and translation", value: 96 },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="mb-1 flex items-center justify-between text-[10px]">
                      <span className="text-text2">{row.label}</span>
                      <span className="num font-semibold text-text1">{row.value}%</span>
                    </div>
                    <ProgressBar value={row.value} tone={row.value >= 98 ? "var(--emerald-600)" : "var(--gold-500)"} height={4} />
                  </div>
                ))}
              </div>
            </section>

            <InfoNote tone="plum">
              <b className="text-text1">Outside the radius is not a rejection.</b> The visit is still recorded. A manager reviews it,
              and the agent sees the outcome with the reason.
            </InfoNote>
          </aside>
        </div>
      )}

      {tab === "map" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card p-4 xl:col-span-8">
            <CardHeader title="Field activity map" subtitle="Pins show today's check-ins. Purple means outside the configured radius." />
            <div className="mt-3">
              <FieldMap
                height={420}
                geofence
                pins={[
                  { x: 58, y: 62, label: "A. S.", tone: "verified" },
                  { x: 112, y: 88, label: "R. P.", tone: "verified" },
                  { x: 174, y: 54, label: "M. J.", tone: "unverified" },
                  { x: 238, y: 108, label: "K. S.", tone: "verified" },
                  { x: 286, y: 74, label: "S. N.", tone: "verified" },
                  { x: 84, y: 158, label: "D. R.", tone: "unverified" },
                  { x: 168, y: 176, label: "A. B.", tone: "verified" },
                  { x: 246, y: 196, label: "P. R.", tone: "verified" },
                  { x: 318, y: 152, label: "I. Q.", tone: "verified" },
                  { x: 344, y: 216, label: "L. R.", tone: "unverified" },
                ]}
              />
            </div>
          </section>
          <aside className="space-y-3 xl:col-span-4">
            <section className="card p-4">
              <CardHeader title="Coverage by branch" subtitle="Visits today against the plan" />
              <div className="mt-2 space-y-2.5">
                {[
                  { branch: "Andheri", done: 6, plan: 6 },
                  { branch: "Powai", done: 4, plan: 5 },
                  { branch: "Kothrud", done: 3, plan: 4 },
                  { branch: "Baner", done: 2, plan: 4 },
                  { branch: "Indiranagar", done: 3, plan: 3 },
                ].map((b) => (
                  <div key={b.branch}>
                    <div className="mb-1 flex items-center justify-between text-[10.5px]">
                      <span className="text-text2">{b.branch}</span>
                      <span className="num text-text3">{b.done} / {b.plan}</span>
                    </div>
                    <ProgressBar
                      value={b.done}
                      max={b.plan}
                      tone={b.done >= b.plan ? "var(--emerald-600)" : "var(--royal-600)"}
                      height={4}
                    />
                  </div>
                ))}
              </div>
            </section>
            <section className="card p-4">
              <CardHeader title="Visit outcomes" subtitle="Today, from the evidence packs" />
              <div className="mt-2 space-y-1.5">
                {[
                  { label: "Promise to pay", value: 7, tone: "var(--plum-600)" },
                  { label: "Paid on the spot", value: 3, tone: "var(--emerald-600)" },
                  { label: "Hardship offered", value: 2, tone: "var(--gold-500)" },
                  { label: "Not available", value: 4, tone: "var(--text-3)" },
                  { label: "Wrong address", value: 2, tone: "var(--sev-3)" },
                ].map((o) => (
                  <div key={o.label} className="flex items-center justify-between rounded-md bg-surface2 px-2 py-1.5 text-[10.5px]">
                    <span className="flex items-center gap-1.5 text-text2">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: o.tone }} />
                      {o.label}
                    </span>
                    <span className="num font-semibold text-text1">{o.value}</span>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      )}

      {tab === "evidence" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card p-4 xl:col-span-7">
            <CardHeader title="What a visit must contain" subtitle="A visit cannot be completed without check-in and a selfie" />
            <div className="mt-2 grid grid-cols-1 gap-x-5 sm:grid-cols-2">
              <CheckRow ok>GPS check-in inside the configured radius</CheckRow>
              <CheckRow ok>Server-checked timestamp, not device time</CheckRow>
              <CheckRow ok>Selfie with the borrower, photo only</CheckRow>
              <CheckRow ok>Recording intimation logged before audio</CheckRow>
              <CheckRow ok>Original audio retained, never overwritten</CheckRow>
              <CheckRow ok>Transcript and translation in the borrower's language</CheckRow>
              <CheckRow ok>Third-party disclosure guard acknowledged</CheckRow>
              <CheckRow ok>Hardship options offered with equal prominence</CheckRow>
            </div>
            <div className="mt-3 rounded-lg bg-surface2 px-3 py-2 text-[10.5px] leading-relaxed text-text2">
              A photo is stored for identification of the visit. No face matching is performed, and the selfie is never used in a
              score.
            </div>
          </section>
          <section className="card p-4 xl:col-span-5">
            <CardHeader title="Retention and access" subtitle="Who can see what, and for how long" />
            <div className="mt-2 space-y-1.5">
              {[
                ["Selfie", "24 months", "Field agent, branch manager"],
                ["Original audio", "24 months", "Branch manager, compliance"],
                ["Transcript", "24 months", "Branch manager, compliance"],
                ["GPS and time", "8 years", "Audit, compliance"],
                ["Review decision", "8 years", "Audit, compliance"],
              ].map(([k, v, who]) => (
                <div key={k} className="rounded-lg border border-line px-2.5 py-2">
                  <div className="flex items-center justify-between text-[10.5px]">
                    <span className="font-semibold text-text1">{k}</span>
                    <span className="tag bg-surface2 text-text3">{v}</span>
                  </div>
                  <div className="mt-0.5 text-[9px] text-text3">{who}</div>
                </div>
              ))}
            </div>
            <InfoNote tone="gold">
              Deleting a visit is not offered. Retention expiry is automatic and writes an audit entry.
            </InfoNote>
          </section>
        </div>
      )}

      <Modal
        open={Boolean(review)}
        onClose={() => setReview(null)}
        title="Review visit evidence"
        subtitle={review ? `${review.record.id} · ${review.agent} · ${dateShort(review.at)} ${timeOnly(review.at)}` : ""}
        width={700}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setReview(null)}>
              Cancel
            </button>
            <button className="btn btn-primary" disabled={!canDecide || reason.trim().length < 8} onClick={submit}>
              <Check size={12} /> Record decision
            </button>
          </>
        }
      >
        {review && (
          <div>
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line px-3 py-2">
              <Avatar initials={review.record.initials} size={34} />
              <div className="min-w-0 flex-1">
                <div className="text-[12px] font-semibold text-text1">{maskName(review.record, role)}</div>
                <div className="text-[10px] text-text3">
                  {review.record.city} · {review.record.pin} · {review.record.product} · {inr(review.record.amountDue)} due
                </div>
              </div>
              <ClassBadge cls={review.record.cls} />
              <span
                className="tag"
                style={{
                  background: review.verified ? "var(--emerald-100)" : "var(--plum-100)",
                  color: review.verified ? "var(--emerald-600)" : "var(--plum-600)",
                }}
              >
                {review.verified ? "Inside 150 m" : `${review.distance} m away`}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ["Check-in", `${dateShort(review.at)} ${timeOnly(review.at)}`],
                [
                  "Distance & GPS",
                  review.lat != null && review.lng != null
                    ? `${review.distance} m · ${review.lat.toFixed(4)}, ${review.lng.toFixed(4)}`
                    : `${review.distance} m`,
                ],
                ["Audio", `${review.audioSeconds}s · ${review.language}`],
                ["Outcome", review.reasonTag ? `${review.outcome} · ${review.reasonTag}` : review.outcome],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-surface2 px-2 py-1.5">
                  <div className="text-[8.5px] uppercase tracking-wide text-text3">{k}</div>
                  <div className="text-[10px] font-medium text-text1">{v}</div>
                </div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {review.photoDataUrl ? (
                <div className="overflow-hidden rounded-xl border border-line bg-surface2">
                  <img src={review.photoDataUrl} alt="Uploaded field selfie" className="h-32 w-full object-cover" />
                  <div className="px-2.5 py-1.5 text-[9.5px] text-text2">
                    Live agent photo uploaded · consent recorded
                  </div>
                </div>
              ) : (
                <div className="grid h-40 place-items-center rounded-xl border border-line bg-surface2">
                  <div className="text-center">
                    <UserRoundCheck size={28} className="mx-auto text-text3" />
                    <div className="mt-1 text-[10px] text-text3">Selfie captured with consent</div>
                    <div className="text-[9px] text-text3">Photo only. No face matching.</div>
                  </div>
                </div>
              )}
              <div className="rounded-xl border border-line p-2.5">
                <div className="flex items-center justify-between text-[9.5px] text-text3">
                  <span className="flex items-center gap-1">
                    <Mic size={10} /> Borrower statement
                  </span>
                  <span>Original · locked</span>
                </div>
                {review.audioDataUrl ? (
                  <div className="mt-2">
                    <audio controls src={review.audioDataUrl} className="h-9 w-full" />
                  </div>
                ) : (
                  <div className="mt-2 flex h-12 items-end gap-[2px]">
                    {Array.from({ length: 40 }, (_, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-sm bg-plum/50"
                        style={{ height: `${18 + Math.abs(Math.sin(i * 1.9)) * 78}%` }}
                      />
                    ))}
                  </div>
                )}
                <div className="mt-2 flex items-center gap-2">
                  {!review.audioDataUrl && (
                    <>
                      <button
                        className="grid h-7 w-7 place-items-center rounded-full bg-royal text-white"
                        onClick={() => toast("Playback started · audio streamed from the evidence store")}
                      >
                        <Play size={11} />
                      </button>
                      <span className="text-[9px] text-text3">0:00 / 0:{String(review.audioSeconds).padStart(2, "0")}</span>
                    </>
                  )}
                  <HashBadge hash={review.hash} />
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-lg border border-line p-2.5">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-semibold text-text1">Transcript · {review.language}</div>
                <span className="tag bg-surface text-text3">3 versions</span>
              </div>
              <p className="mt-1 text-[10.5px] leading-relaxed text-text2">{review.transcript}</p>
              <div className="mt-1 border-t border-line pt-1 text-[9.5px] italic text-text3">
                English: The borrower said the shop had a weak month and can pay part of the amount by Friday.
              </div>
            </div>

            {!canDecide && (
              <div className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-[10.5px] text-amber-900">
                Read-only oversight mode ({role.toUpperCase()}). Only a Level-2 Manager approves or rejects visit evidence.
              </div>
            )}

            <div className="mt-3">
              <label className="label">Decision</label>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: "accept", label: t("visit.accept"), tone: "emerald" },
                    { id: "reject", label: t("visit.reject"), tone: "crimson" },
                    { id: "clarify", label: t("visit.clarify"), tone: "plum" },
                  ] as Array<{ id: "accept" | "reject" | "clarify"; label: string; tone: string }>
                ).map((d) => (
                  <button
                    key={d.id}
                    disabled={!canDecide}
                    onClick={() => setDecision(d.id)}
                    className={cn(
                      "rounded-lg border px-2 py-2 text-[10.5px] font-semibold disabled:opacity-50",
                      decision === d.id ? "border-royal bg-ice text-royal" : "border-line text-text2 hover:bg-surface2"
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2">
              <label className="label">
                Reason <span className="normal-case tracking-normal text-text3">· required</span>
              </label>
              <textarea
                rows={2}
                className="textarea text-[11.5px]"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="What did you check, and what did you find?"
              />
              <div className="mt-1 flex justify-between text-[9.5px] text-text3">
                <span className={reason.trim().length >= 8 ? "text-emerald" : ""}>{reason.trim().length} / 8 characters</span>
                <span>Shown to the agent and written to audit</span>
              </div>
            </div>

            <div className="mt-2">
              <InfoNote tone="gold">
                A decision never changes the RBI class. It only closes the evidence review and, if needed, opens a coaching task
                for the agent.
              </InfoNote>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
