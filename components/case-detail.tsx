"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock3,
  Copy,
  Download,
  FileText,
  Gavel,
  Info,
  MapPin,
  MessageSquare,
  Phone,
  Play,
  RotateCcw,
  Scale,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  StickyNote,
  TriangleAlert,
  UserRoundCheck,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "./providers";
import {
  Avatar,
  CardHeader,
  CheckRow,
  ClassBadge,
  DefaultFlag,
  HashBadge,
  InfoNote,
  MaskedField,
  MiniScore,
  Modal,
  MoneySplit,
  ProgressBar,
  ScoreGauge,
  StatusPill,
  TierChip,
  Toggle,
  cn,
} from "./ui";
import { BarChart, LineArea } from "./charts";
import {
  CaseStory,
  ClassificationStep,
  CureLadder,
  NextBestAction,
  PrognosisCard,
  ReasonChips,
  Timeline,
  VisitEvidence,
  WhyTier,
} from "./case-bits";
import {
  CLASS_META,
  dateShort,
  dateShortNoYear,
  dateTime,
  daysUntil,
  inr,
  maskAccount,
  maskAddress,
  maskBureau,
  maskName,
  maskPhone,
  relative,
  timeOnly,
} from "@/lib/format";
import type { CaseRecord } from "@/lib/types";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "timeline", label: "Timeline" },
  { id: "signals", label: "Signals" },
  { id: "payments", label: "Payments" },
  { id: "promises", label: "Promises and disputes" },
  { id: "evidence", label: "Evidence" },
  { id: "notes", label: "Notes" },
  { id: "preferences", label: "Preferences" },
  { id: "history", label: "Classification history" },
  { id: "legal", label: "Legal file" },
];

const isNpa = (c: CaseRecord) =>
  ["Sub-standard", "Doubtful D1", "Doubtful D2", "Doubtful D3", "Loss"].includes(c.cls);

export function CaseDetail({ record }: { record: CaseRecord }) {
  const { role, toast, t } = useApp();
  const [tab, setTab] = useState("overview");
  const [overrideOpen, setOverrideOpen] = useState(false);
  const [whatIfOpen, setWhatIfOpen] = useState(false);
  const [replayOpen, setReplayOpen] = useState(false);
  const [overrideReason, setOverrideReason] = useState("");
  const [overrideValue, setOverrideValue] = useState(String(record.score));
  const [override, setOverride] = useState<{ score: number; reason: string; by: string; at: string } | null>(null);
  const [noteText, setNoteText] = useState("");
  const [notes, setNotes] = useState(record.notes);
  const [dnc, setDnc] = useState({
    SMS: record.doNotContact.includes("SMS"),
    WhatsApp: false,
    Email: false,
    Call: false,
    Visit: false,
  });
  const [whatIf, setWhatIf] = useState({
    bureau: record.bureauScore,
    collateral: record.secured ? 50 : 0,
    enquiries: record.enquiries,
    missed: record.missedEmis,
  });

  const displayScore = override ? override.score : record.score;
  const newWhatIfScore = useMemo(() => {
    let s = displayScore;
    s += (record.bureauScore - whatIf.bureau) / 6;
    s += (record.secured ? 0 : 8) - (whatIf.collateral > 0 ? 6 : 0);
    s += (whatIf.enquiries - record.enquiries) * 1.8;
    s += (whatIf.missed - record.missedEmis) * 3;
    return Math.max(2, Math.min(99, Math.round(s)));
  }, [whatIf, displayScore, record]);

  const showStatement = role === "l2" || role === "agent";
  const npa = isNpa(record);
  const counts: Record<string, number> = {
    timeline: record.timeline.length,
    payments: record.payments.length,
    promises: record.promises.length + record.disputes.length,
    evidence: record.visits.length,
    notes: notes.length,
  };

  if (role === "agent" && record.agentId !== "AG-01") {
    return (
      <div className="fade-up">
        <div className="mb-3 flex items-center gap-1.5 text-[10.5px] text-text3">
          <Link href="/cases" className="flex items-center gap-1 hover:text-royal">
            <ArrowLeft size={11} /> Cases
          </Link>
          <ChevronRight size={10} />
          <span className="mono text-text2">{record.id}</span>
        </div>
        <div className="card max-w-2xl p-6">
          <div className="flex items-start gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f7dbe1] text-crimson">
              <ShieldAlert size={18} />
            </span>
            <div>
              <h1 className="text-[15px] font-bold text-text1">Case not in your assigned scope</h1>
              <p className="mt-1 text-[11.5px] leading-relaxed text-text2">
                {record.id} is not assigned to Field Agent AG-01. Under RecoverIQ least-privilege access, agents can only open
                their own assigned cases and minimal details needed for follow-up.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/agent" className="btn btn-primary">
                  <ArrowLeft size={12} /> Field worklist
                </Link>
                <Link href="/cases" className="btn btn-secondary">
                  My assigned cases
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-up">
      <div className="mb-3 flex items-center gap-1.5 text-[10.5px] text-text3">
        <Link href="/cases" className="flex items-center gap-1 hover:text-royal">
          <ArrowLeft size={11} /> Cases
        </Link>
        <ChevronRight size={10} />
        <span className="mono text-text2">{record.id}</span>
        <span className="ml-auto flex items-center gap-1.5">
          <span className="live-dot" />
          Updated by Priya at 14:02
        </span>
      </div>

      <div className="card mb-3 p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <Avatar initials={record.initials} size={44} tone={CLASS_META[record.cls].color} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="truncate text-[20px] font-bold tracking-[-0.03em] text-text1">{maskName(record, role)}</h1>
                <ClassBadge cls={record.cls} size="md" />
                <DefaultFlag flagged={record.defaultFlag} />
                <TierChip tier={record.tier} />
                <StatusPill status={record.status} />
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-text3">
                <span className="mono">{maskAccount(record, role)}</span>
                <span>·</span>
                <span>{record.product}</span>
                <span>·</span>
                <span>{record.city}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Phone size={10} /> <MaskedField value={maskPhone(record, role)} masked={role === "l1" || role === "exec"} mono />
                </span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <MapPin size={10} /> <MaskedField value={maskAddress(record, role)} masked={role !== "agent" && role !== "l2"} />
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                <span className="tag bg-surface2 text-text2">{record.secured ? "Secured" : "Unsecured"}</span>
                {record.guaranteed && <span className="tag bg-surface2 text-text2">Government guaranteed</span>}
                <span className="tag bg-surface2 text-text2">{record.language}</span>
                <span className="tag bg-surface2 text-text2">Agent · {record.agentName}</span>
                {record.disputes.some((d) => d.status === "Open") && (
                  <span className="tag bg-[#f7dbe1] text-crimson">Nudges paused · dispute open</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(role === "agent" || role === "l2") && (
              <a href={`tel:${record.phone.replace(/\s/g, "")}`} className="btn btn-secondary">
                <Phone size={13} /> Call
              </a>
            )}
            {role === "agent" && (
              <Link href="/agent" className="btn btn-secondary">
                <MapPin size={13} /> Start visit
              </Link>
            )}
            {(role === "l2" || role === "l1") && (
              <Link href="/visits" className="btn btn-secondary">
                <MapPin size={13} /> Visit queue
              </Link>
            )}
            {role !== "agent" && (
              <button className="btn btn-secondary" onClick={() => setReplayOpen(true)}>
                <Play size={13} /> Replay
              </button>
            )}
            {(role === "l2" || role === "l1") && (
              <button className="btn btn-primary" onClick={() => setOverrideOpen(true)}>
                <UserRoundCheck size={13} /> Override score
              </button>
            )}
          </div>
        </div>
        <div className="mt-3 border-t border-line pt-3">
          <CaseStory c={record} />
        </div>
        <div className="mt-2">
          <WhyTier c={record} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <div className="card overflow-hidden">
            <div className="flex gap-0.5 overflow-x-auto scroll-thin border-b border-line px-2 pt-2">
              {TABS.map((item) => {
                if (item.id === "legal" && (!npa || role === "agent")) return null;
                return (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={cn(
                      "relative shrink-0 rounded-t-md px-2.5 py-2 text-[11.5px] font-medium transition-colors",
                      tab === item.id ? "text-royal" : "text-text2 hover:bg-surface2 hover:text-text1"
                    )}
                  >
                    {item.label}
                    {counts[item.id] !== undefined && counts[item.id] > 0 && (
                      <span className="ml-1 rounded-full bg-surface2 px-1.5 py-0.5 text-[8.5px] font-semibold text-text3">
                        {counts[item.id]}
                      </span>
                    )}
                    {tab === item.id && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-royal" />}
                  </button>
                );
              })}
            </div>

            <div className="p-4">
              {tab === "overview" && <OverviewTab c={record} />}
              {tab === "timeline" && (
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-[13.5px] font-semibold text-text1">Case timeline</h2>
                      <p className="text-[10.5px] text-text3">Every nudge, call, visit, note, payment and decision, in time order.</p>
                    </div>
                    {role !== "agent" && (
                      <button className="btn btn-secondary btn-sm" onClick={() => setReplayOpen(true)}>
                        <Play size={11} /> Replay case
                      </button>
                    )}
                  </div>
                  <Timeline events={record.timeline} />
                </div>
              )}
              {tab === "signals" && <SignalsTab c={record} role={role} showStatement={showStatement} />}
              {tab === "payments" && <PaymentsTab c={record} />}
              {tab === "promises" && <PromisesTab c={record} />}
              {tab === "evidence" && <EvidenceTab c={record} />}
              {tab === "notes" && (
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <div>
                      <h2 className="text-[13.5px] font-semibold text-text1">Notes</h2>
                      <p className="text-[10.5px] text-text3">Sentiment labels are visible to Level-2 managers only.</p>
                    </div>
                    <span className="tag bg-surface2 text-text3">{notes.length} notes</span>
                  </div>
                  <div className="space-y-2">
                    {notes.map((n) => (
                      <div key={n.id} className="rounded-lg border border-line p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-semibold text-text1">{n.by}</span>
                            <span className="text-[9.5px] text-text3">{relative(n.at)}</span>
                          </div>
                          {role === "l2" && (
                            <span
                              className="tag"
                              style={{
                                background:
                                  n.sentiment === "Positive" ? "var(--emerald-100)" : n.sentiment === "Negative" ? "#f7dbe1" : "var(--surface-2)",
                                color:
                                  n.sentiment === "Positive" ? "var(--emerald-600)" : n.sentiment === "Negative" ? "var(--sev-3)" : "var(--text-3)",
                              }}
                            >
                              {n.sentiment} · {n.reason}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[11.5px] leading-relaxed text-text2">{n.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 rounded-lg border border-line p-2.5">
                    <label className="label">Add a note</label>
                    <textarea
                      className="textarea text-[11.5px]"
                      rows={2}
                      value={noteText}
                      onChange={(e) => setNoteText(e.target.value)}
                      placeholder="What the borrower said, in their own words"
                    />
                    <div className="mt-2 flex justify-end">
                      <button
                        className="btn btn-primary btn-sm"
                        disabled={noteText.trim().length < 5}
                        onClick={() => {
                          setNotes((prev) => [
                            {
                              id: `NOTE-NEW-${prev.length}`,
                              at: new Date().toISOString(),
                              by: "Priya Deshpande",
                              text: noteText,
                              sentiment: "Neutral",
                              reason: "Manual note",
                            },
                            ...prev,
                          ]);
                          setNoteText("");
                          toast("Note added to the case timeline");
                        }}
                      >
                        <Send size={11} /> Add note
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {tab === "preferences" && (
                <div>
                  <h2 className="text-[13.5px] font-semibold text-text1">Preference ledger</h2>
                  <p className="text-[10.5px] text-text3">Respecting the borrower's timing, language and channel choices is part of the conduct rules.</p>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {[
                      { label: "Language", value: record.language },
                      { label: "Preferred contact time", value: record.preferredTime },
                      { label: "Preferred place", value: record.preferredPlace },
                      { label: "Consent expiry", value: dateShort(record.consent.expiry) },
                    ].map((p) => (
                      <div key={p.label} className="rounded-lg border border-line px-2.5 py-2">
                        <div className="text-[9px] uppercase tracking-wide text-text3">{p.label}</div>
                        <div className="text-[11.5px] font-medium text-text1">{p.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 rounded-lg border border-line p-3">
                    <div className="mb-1 text-[11.5px] font-semibold text-text1">Do-not-contact channels</div>
                    <p className="mb-1 text-[10px] text-text3">Changing a channel writes an audit event with who and when.</p>
                    {Object.entries(dnc).map(([channel, on]) => (
                      <Toggle
                        key={channel}
                        on={on}
                        label={channel}
                        description={on ? "Blocked for this borrower" : "Allowed inside the contact window"}
                        onChange={(v) => {
                          setDnc((prev) => ({ ...prev, [channel]: v }));
                          toast(`${channel} ${v ? "blocked" : "allowed"} for this borrower`);
                        }}
                      />
                    ))}
                  </div>
                  <div className="mt-3 rounded-lg border border-line p-3">
                    <div className="flex items-center justify-between">
                      <div className="text-[11.5px] font-semibold text-text1">Consent record</div>
                      <span className="tag bg-emerald-bg text-emerald">Valid</span>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-[10.5px]">
                      <div>
                        <div className="text-[9px] text-text3">Purpose</div>
                        <div className="text-text1">{record.consent.purpose}</div>
                      </div>
                      <div>
                        <div className="text-[9px] text-text3">Reference</div>
                        <div className="mono text-text1">{record.consent.reference}</div>
                      </div>
                      <div>
                        <div className="text-[9px] text-text3">Granted</div>
                        <div className="text-text1">{dateShort(record.consent.date)}</div>
                      </div>
                      <div>
                        <div className="text-[9px] text-text3">Expires</div>
                        <div className="text-text1">{dateShort(record.consent.expiry)}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {tab === "history" && (
                <div>
                  <h2 className="text-[13.5px] font-semibold text-text1">Classification history</h2>
                  <p className="text-[10.5px] text-text3">Every class change is a snapshot with the date, overdue days and rule version used.</p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <ClassificationStep c={record} />
                    <div className="rounded-lg bg-surface2 p-2.5">
                      <div className="text-[10px] font-semibold text-text1">Rule note</div>
                      <p className="mt-1 text-[10.5px] leading-relaxed text-text2">
                        {CLASS_META[record.cls].rule} The score never changes this class. An upgrade to Standard needs all arrears
                        cleared and confirmed.
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        <span className="tag bg-surface text-text2">Rule version IRAC-2025.11</span>
                        <span className="tag bg-surface text-text2">Day-end snapshot</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {tab === "legal" && npa && <LegalTab c={record} />}
            </div>
          </div>
        </div>

        <div className="space-y-3 xl:col-span-4">
          <div className="card p-4">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-[12.5px] font-semibold text-text1">{t("common.score")}</h2>
                <p className="text-[9.5px] text-text3">Model v5.2 · rule-based factors</p>
              </div>
              <span className="tag bg-surface2 text-text3">{record.tier === 1 ? "Tier 1" : record.tier === 2 ? "Tier 2" : "Tier 3"}</span>
            </div>
            <div className="mt-1 flex justify-center">
              <ScoreGauge score={displayScore} size={210} />
            </div>
            {override && (
              <div className="mb-2 rounded-lg bg-gold-bg px-2.5 py-2 text-[10px] text-text2">
                <div className="flex items-center gap-1.5 font-semibold text-text1">
                  <ShieldAlert size={11} className="text-gold" />
                  Overridden by {override.by}
                </div>
                <div className="mt-0.5">
                  Original <span className="line-through">{record.score}</span> · new <b>{override.score}</b> · {override.at}
                </div>
                <div className="mt-0.5 italic">“{override.reason}”</div>
              </div>
            )}
            <div className="mt-1">
              <div className="label">Top reasons</div>
              <ReasonChips c={record} />
            </div>
            {role !== "agent" && (
              <div className="mt-3 flex gap-1.5">
                <button className="btn btn-secondary btn-sm flex-1" onClick={() => setWhatIfOpen(true)}>
                  <Sparkles size={11} /> What-if
                </button>
                {(role === "l2" || role === "l1") && (
                  <button className="btn btn-quiet btn-sm flex-1" onClick={() => setOverrideOpen(true)}>
                    Override
                  </button>
                )}
              </div>
            )}
            <div className="mt-2 text-[9px] leading-relaxed text-text3">
              The score and tier can be overridden with a written reason. The RBI class cannot be edited anywhere.
            </div>
          </div>

          <PrognosisCard c={record} />

          <div className="card p-4">
            <CureLadder c={record} />
          </div>

          <NextBestAction c={record} />

          <div className="card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-text1">
                <UserRoundCheck size={13} className="text-royal" /> Assigned agent
              </div>
              <Link href="/allocation" className="text-[10px] font-semibold text-royal">Reassign</Link>
            </div>
            <div className="mt-2 flex items-center gap-2.5">
              <Avatar initials={record.agentName.split(" ").map((p) => p[0]).join("")} size={34} />
              <div className="min-w-0 flex-1">
                <div className="text-[11.5px] font-semibold text-text1">{record.agentName}</div>
                <div className="text-[9.5px] text-text3">{record.city} · {record.pin} · capacity 14 of 20</div>
              </div>
              <span className="tag bg-emerald-bg text-emerald">Within cap</span>
            </div>
            <div className="mt-2 rounded-lg bg-surface2 px-2.5 py-2 text-[10px] leading-relaxed text-text2">
              Allocation reason: pin {record.pin}, {record.cls}, 2.1 km away, capacity 14 of 20.
            </div>
          </div>
        </div>
      </div>

      {/* Override modal */}
      <Modal
        open={overrideOpen}
        onClose={() => setOverrideOpen(false)}
        title="Override score"
        subtitle="Score and tier only. The RBI class stays read-only."
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setOverrideOpen(false)}>Cancel</button>
            <button
              className="btn btn-primary"
              disabled={overrideReason.trim().length < 15}
              onClick={() => {
                setOverride({
                  score: Number(overrideValue),
                  reason: overrideReason.trim(),
                  by: "Priya Deshpande",
                  at: "02 Dec 2026, 14:02",
                });
                setOverrideOpen(false);
                toast("Score override saved with a written reason");
              }}
            >
              Save override
            </button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label">System score</label>
            <div className="rounded-lg bg-surface2 px-3 py-2 text-[20px] font-bold line-through" style={{ color: "var(--text-3)" }}>
              {record.score}
            </div>
          </div>
          <div>
            <label className="label">New score</label>
            <input
              type="number"
              min={0}
              max={100}
              value={overrideValue}
              onChange={(e) => setOverrideValue(e.target.value)}
              className="input h-10 text-[16px] font-semibold"
            />
          </div>
        </div>
        <div className="mt-3">
          <label className="label">
            Reason <span className="normal-case tracking-normal text-text3">· minimum 15 characters</span>
          </label>
          <textarea
            rows={3}
            className="textarea text-[12px]"
            value={overrideReason}
            onChange={(e) => setOverrideReason(e.target.value)}
            placeholder="Explain the evidence that justifies this override"
          />
          <div className="mt-1 flex items-center justify-between text-[10px]">
            <span className={overrideReason.trim().length >= 15 ? "text-emerald" : "text-text3"}>
              {overrideReason.trim().length} / 15 characters
            </span>
            <span className="text-text3">Shown on the case permanently</span>
          </div>
        </div>
        <div className="mt-3">
          <InfoNote tone="gold">
            An override without a written reason is rejected. The original score stays visible with a strike-through and an
            “Overridden by” strip.
          </InfoNote>
        </div>
      </Modal>

      {/* What-if modal */}
      <Modal
        open={whatIfOpen}
        onClose={() => setWhatIfOpen(false)}
        title="What-if panel"
        subtitle="Explore how the score would move. Nothing is saved."
        width={620}
        footer={
          <>
            <button
              className="btn btn-secondary"
              onClick={() => setWhatIf({ bureau: record.bureauScore, collateral: record.secured ? 50 : 0, enquiries: record.enquiries, missed: record.missedEmis })}
            >
              <RotateCcw size={12} /> Reset
            </button>
            <button className="btn btn-primary" onClick={() => setWhatIfOpen(false)}>Close</button>
          </>
        }
      >
        <div className="flex items-center gap-5">
          <ScoreGauge score={newWhatIfScore} size={190} />
          <div className="flex-1 space-y-3">
            <div>
              <div className="mb-1 flex justify-between text-[10.5px]">
                <span className="text-text2">Bureau score</span>
                <span className="num font-semibold text-text1">{whatIf.bureau}</span>
              </div>
              <input type="range" min={300} max={900} value={whatIf.bureau} onChange={(e) => setWhatIf((p) => ({ ...p, bureau: Number(e.target.value) }))} className="w-full accent-[var(--royal-600)]" />
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[10.5px]">
                <span className="text-text2">Collateral value</span>
                <span className="num font-semibold text-text1">{whatIf.collateral}% LTV cover</span>
              </div>
              <input type="range" min={0} max={100} value={whatIf.collateral} onChange={(e) => setWhatIf((p) => ({ ...p, collateral: Number(e.target.value) }))} className="w-full accent-[var(--royal-600)]" />
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[10.5px]">
                <span className="text-text2">Enquiries · 90 days</span>
                <span className="num font-semibold text-text1">{whatIf.enquiries}</span>
              </div>
              <input type="range" min={0} max={10} value={whatIf.enquiries} onChange={(e) => setWhatIf((p) => ({ ...p, enquiries: Number(e.target.value) }))} className="w-full accent-[var(--royal-600)]" />
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[10.5px]">
                <span className="text-text2">Missed EMIs</span>
                <span className="num font-semibold text-text1">{whatIf.missed}</span>
              </div>
              <input type="range" min={0} max={8} value={whatIf.missed} onChange={(e) => setWhatIf((p) => ({ ...p, missed: Number(e.target.value) }))} className="w-full accent-[var(--royal-600)]" />
            </div>
          </div>
        </div>
        <div className="mt-3 rounded-lg bg-surface2 px-3 py-2 text-[10.5px] text-text2">
          Score moves from <b className="text-text1">{displayScore}</b> to <b className="text-text1">{newWhatIfScore}</b>. Tier changes
          only if the score crosses 70 or 40. The RBI class is unaffected.
        </div>
      </Modal>

      {/* Replay modal */}
      <ReplayModal open={replayOpen} onClose={() => setReplayOpen(false)} c={record} />
    </div>
  );
}

function OverviewTab({ c }: { c: CaseRecord }) {
  const { role } = useApp();
  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { label: "Overdue", value: `${c.overdueDays} days`, note: c.cls },
          { label: "Amount due", value: inr(c.amountDue), note: "incl. penal charges" },
          { label: "Cure amount", value: inr(c.cureAmount), note: `by ${dateShortNoYear(c.cureBy)}` },
          { label: "Next action", value: c.nextAction, note: `last contact ${relative(c.lastContact)}` },
        ].map((s) => (
          <div key={s.label} className="rounded-lg border border-line px-2.5 py-2">
            <div className="text-[9px] uppercase tracking-wide text-text3">{s.label}</div>
            <div className="num mt-0.5 text-[13px] font-semibold leading-tight text-text1">{s.value}</div>
            <div className="mt-0.5 text-[9px] text-text3">{s.note}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-line p-3">
          <div className="mb-2 text-[11.5px] font-semibold text-text1">Amount due split</div>
          <MoneySplit principal={c.principal * 0.06} interest={c.interest} penal={c.penal} />
          <div className="mt-2 flex items-center justify-between border-t border-line pt-2 text-[10.5px]">
            <span className="text-text3">Total due</span>
            <span className="num font-bold text-text1">{inr(c.amountDue)}</span>
          </div>
        </div>
        <div className="rounded-lg border border-line p-3">
          <div className="mb-2 text-[11.5px] font-semibold text-text1">Borrower and contact</div>
          <div className="space-y-1.5 text-[10.5px]">
            {[
              ["Name", maskName(c, role)],
              ["Phone", maskPhone(c, role)],
              ["Account", maskAccount(c, role)],
              ["Address", maskAddress(c, role)],
              ["Language", c.language],
              ["Preferred time", c.preferredTime],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3">
                <span className="text-text3">{k}</span>
                <span className="truncate text-right text-text1">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-line p-3">
        <div className="mb-2 flex items-center justify-between">
          <div className="text-[11.5px] font-semibold text-text1">Recent activity</div>
          <span className="text-[9.5px] text-text3">{c.timeline.length} events</span>
        </div>
        <Timeline events={c.timeline} limit={3} />
      </div>

      {c.visits[0] && (
        <div className="mt-3">
          <VisitEvidence c={c} />
        </div>
      )}
    </div>
  );
}

function SignalsTab({ c, role, showStatement }: { c: CaseRecord; role: string; showStatement: boolean }) {
  const enquiryBars = [2, 0, 1, 3, 0, 1, 4, 2, 0, 1, 2, 3];
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-[13.5px] font-semibold text-text1">Credit and account-behaviour signals</h2>
          <p className="text-[10.5px] text-text3">Every signal shows its source, date and consent. Masking follows your role.</p>
        </div>
        <span className="tag bg-surface2 text-text3">Source · bureau + statement</span>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-line p-3">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-semibold text-text1">Bureau score</div>
            {c.bureauStale ? (
              <span className="tag bg-gold-bg text-[#7a5c0e]">Stale · 90+ days</span>
            ) : (
              <span className="tag bg-emerald-bg text-emerald">Fresh</span>
            )}
          </div>
          <div className="mt-1.5 flex items-end justify-between">
            <div>
              <div className="num text-[24px] font-bold leading-none text-text1">
                {role === "l2" ? maskBureau(c, "l2") : "Band"}
              </div>
              <div className="mt-1 text-[10.5px] text-text2">{c.bureauBand}</div>
            </div>
            <div className="text-right text-[9px] text-text3">
              CIBIL · {dateShort(c.bureauDate)}
              <br />
              Consent {c.consent.reference}
            </div>
          </div>
          <div className="mt-2">
            <MiniScore score={c.score} />
          </div>
          {c.bureauStale && (
            <div className="mt-2 rounded bg-gold-bg px-2 py-1 text-[9.5px] text-text2">
              Data is older than 90 days. Confidence in this signal is lowered.
            </div>
          )}
        </div>

        <div className="rounded-lg border border-line p-3">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-semibold text-text1">Credit enquiries · 90 days</div>
            <span className="num text-[16px] font-bold text-text1">{c.enquiries}</span>
          </div>
          <div className="mt-2 flex h-14 items-end gap-1">
            {enquiryBars.map((v, i) => (
              <div key={i} className="flex-1 rounded-sm bg-royal/70" style={{ height: `${12 + v * 18}%` }} title={`Week ${i + 1}: ${v}`} />
            ))}
          </div>
          <div className="mt-1 flex justify-between text-[8.5px] text-text3">
            <span>90 days ago</span>
            <span>Today</span>
          </div>
        </div>

        <div className="rounded-lg border border-line p-3">
          <div className="text-[11px] font-semibold text-text1">Ratings</div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <div className="rounded bg-surface2 px-2 py-1.5">
              <div className="text-[9px] text-text3">Internal</div>
              <div className="text-[15px] font-bold text-text1">{c.internalRating}</div>
            </div>
            <div className="rounded bg-surface2 px-2 py-1.5">
              <div className="text-[9px] text-text3">External</div>
              <div className="text-[15px] font-bold text-text1">{c.externalRating}</div>
            </div>
          </div>
          <div className="mt-1.5 text-[9.5px] text-text3">The worse of the two is used in the score.</div>
        </div>

        <div className="rounded-lg border border-line p-3">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-semibold text-text1">Consent record</div>
            <span className="tag bg-emerald-bg text-emerald">Valid</span>
          </div>
          <div className="mt-1.5 space-y-1 text-[10px]">
            <div className="flex justify-between"><span className="text-text3">Purpose</span><span className="text-text1">{c.consent.purpose}</span></div>
            <div className="flex justify-between"><span className="text-text3">Reference</span><span className="mono text-text1">{c.consent.reference}</span></div>
            <div className="flex justify-between"><span className="text-text3">Expires</span><span className="text-text1">{dateShort(c.consent.expiry)}</span></div>
          </div>
        </div>
      </div>

      {showStatement && (
        <div className="mt-2 rounded-lg border border-line p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11.5px] font-semibold text-text1">Statement analyser</div>
              <div className="text-[9.5px] text-text3">Account Aggregator feed · consent-based · updated 4 days ago</div>
            </div>
            <span className="tag bg-surface2 text-text3">{role === "agent" ? "Flags only" : "Values visible"}</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: "Returned payments", value: "3", note: "in 90 days", tone: "risk" },
              { label: "Avg balance vs EMI", value: "0.7×", note: "below one EMI", tone: "risk" },
              { label: "Salary regularity", value: "Irregular", note: "2 months missed", tone: "warn" },
              { label: "Other EMIs debited", value: "2", note: "per month", tone: "neutral" },
            ].map((s) => (
              <div key={s.label} className="rounded bg-surface2 px-2 py-1.5">
                <div className="text-[8.5px] leading-tight text-text3">{s.label}</div>
                <div className="num text-[13px] font-semibold text-text1">{role === "agent" && s.label === "Avg balance vs EMI" ? "Flag" : s.value}</div>
                <div className="text-[8.5px] text-text3">{s.note}</div>
              </div>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div>
              <div className="mb-1 text-[9.5px] text-text3">Returned payments by month</div>
              <BarChart
                data={[
                  { label: "Jul", value: 0 },
                  { label: "Aug", value: 1 },
                  { label: "Sep", value: 0 },
                  { label: "Oct", value: 2 },
                  { label: "Nov", value: 1 },
                  { label: "Dec", value: 0 },
                ]}
                height={100}
                color="var(--gold-500)"
              />
            </div>
            <div>
              <div className="mb-1 text-[9.5px] text-text3">Average balance against EMI</div>
              <LineArea
                data={[
                  { label: "Jul", value: 0.9 },
                  { label: "Aug", value: 1.2 },
                  { label: "Sep", value: 0.8 },
                  { label: "Oct", value: 0.6 },
                  { label: "Nov", value: 0.7 },
                  { label: "Dec", value: 0.5 },
                ]}
                height={100}
                yMax={2}
                color="var(--chart-5)"
                format={(v) => `${v.toFixed(1)}×`}
              />
            </div>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["3 returned payments in 90 days", "Balance falls below one EMI right after salary", "Salary credit irregular"].map((a) => (
              <span key={a} className="tag bg-gold-bg text-[#7a5c0e]">
                <TriangleAlert size={9} /> {a}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between rounded bg-surface2 px-2 py-1.5 text-[9.5px] text-text3">
            <span>Active data source: Account Aggregator</span>
            <span>Configured by the lender · consent-linked</span>
          </div>
        </div>
      )}

      {!showStatement && (
        <div className="mt-2 rounded-lg bg-surface2 px-3 py-2.5 text-[10.5px] text-text3">
          Statement-level signals are not shown for your role. Flags and bands remain available where the specification allows.
        </div>
      )}
    </div>
  );
}

function PaymentsTab({ c }: { c: CaseRecord }) {
  const { toast } = useApp();
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-[13.5px] font-semibold text-text1">Payments</h2>
          <p className="text-[10.5px] text-text3">Paid appears only after the gateway's signed confirmation is verified.</p>
        </div>
        <Link href="/payments" className="btn btn-primary btn-sm">
          <Banknote size={12} /> Collect payment
        </Link>
      </div>

      <div className="mb-3 flex items-center gap-2 rounded-lg border border-line px-3 py-2">
        {["Started", "Pending", "Confirming", "Paid"].map((s, i) => (
          <div key={s} className="flex flex-1 items-center gap-2">
            <span
              className="grid h-5 w-5 place-items-center rounded-full text-[8px] font-bold"
              style={{
                background: i <= 2 ? "var(--ice-100)" : "var(--surface-2)",
                color: i <= 2 ? "var(--royal-600)" : "var(--text-3)",
              }}
            >
              {i + 1}
            </span>
            <span className="text-[10px] font-medium text-text2">{s}</span>
            {i < 3 && <span className="h-px flex-1 bg-line" />}
          </div>
        ))}
      </div>

      <div className="overflow-x-auto scroll-thin rounded-lg border border-line">
        <table className="data">
          <thead>
            <tr>
              <th>Payment</th>
              <th>Amount</th>
              <th>Mode</th>
              <th>Source</th>
              <th>Status</th>
              <th>When</th>
              <th>Gateway ID</th>
            </tr>
          </thead>
          <tbody>
            {c.payments.length === 0 && (
              <tr>
                <td colSpan={7} className="py-8 text-center text-[11px] text-text3">
                  No payments yet. A payment started on the borrower page will appear here as Pending.
                </td>
              </tr>
            )}
            {c.payments.map((p) => (
              <tr key={p.id}>
                <td className="mono text-[10px]">{p.id}</td>
                <td className="num font-semibold">{inr(p.amount)}</td>
                <td>{p.mode}</td>
                <td>{p.source}</td>
                <td>
                  <span
                    className="chip"
                    style={{
                      background:
                        p.status === "Paid" ? "var(--emerald-100)" : p.status === "Pending" ? "var(--gold-100)" : "#f7dbe1",
                      color:
                        p.status === "Paid" ? "var(--emerald-600)" : p.status === "Pending" ? "#7a5c0e" : "var(--sev-3)",
                    }}
                  >
                    {p.status === "Paid" ? <CheckCircle2 size={9} /> : <Clock3 size={9} />}
                    {p.status}
                  </span>
                </td>
                <td className="text-[10px] text-text3">{relative(p.at)}</td>
                <td className="mono text-[9.5px] text-text3">{p.gatewayId.slice(0, 16)}…</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-line p-3">
          <div className="text-[11px] font-semibold text-text1">Closed only when cleared</div>
          <p className="mt-1 text-[10.5px] leading-relaxed text-text2">
            A case can read Paid while arrears remain. It closes only when all arrears are cleared and confirmed.
          </p>
          <div className="mt-2 rounded bg-surface2 px-2 py-1.5 text-[10px] text-text2">
            Paid. <b className="text-text1">{inr(c.amountDue * 0.42)}</b> arrears remain.
          </div>
        </div>
        <div className="rounded-lg border border-line p-3">
          <div className="text-[11px] font-semibold text-text1">Duplicate protection</div>
          <p className="mt-1 text-[10.5px] leading-relaxed text-text2">
            Each payment carries an idempotency key. A second confirmation for the same gateway payment shows “Already posted”
            and never changes the balance.
          </p>
          <button className="btn btn-secondary btn-sm mt-2" onClick={() => toast("Already posted. Balance unchanged.")}>
            Test duplicate confirmation
          </button>
        </div>
      </div>
    </div>
  );
}

function PromisesTab({ c }: { c: CaseRecord }) {
  return (
    <div>
      <div className="mb-3">
        <h2 className="text-[13.5px] font-semibold text-text1">Promises and disputes</h2>
        <p className="text-[10.5px] text-text3">A promise is Kept only on confirmed payment. A dispute pauses every nudge.</p>
      </div>
      {c.disputes.some((d) => d.status === "Open") && (
        <div className="mb-3 flex items-start gap-2 rounded-lg border border-crimson/20 bg-[#f7dbe1] px-3 py-2 text-[10.5px] text-text2">
          <Scale size={13} className="mt-0.5 shrink-0 text-crimson" />
          <div>
            <b className="text-text1">Messages paused while this dispute is open.</b> Raised on the borrower page and routed to the
            branch manager within one minute.
          </div>
        </div>
      )}
      <div className="space-y-2">
        {c.promises.length === 0 && <div className="rounded-lg bg-surface2 px-3 py-2.5 text-[10.5px] text-text3">No promise recorded. Capture one from a call, visit or the borrower page.</div>}
        {c.promises.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line px-3 py-2.5">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="num text-[13px] font-semibold text-text1">{inr(p.amount)}</span>
                <span
                  className="tag"
                  style={{
                    background: p.status === "Kept" ? "var(--emerald-100)" : p.status === "Broken" ? "#f7dbe1" : "var(--ice-100)",
                    color: p.status === "Kept" ? "var(--emerald-600)" : p.status === "Broken" ? "var(--sev-3)" : "var(--royal-600)",
                  }}
                >
                  {p.status}
                </span>
              </div>
              <div className="mt-0.5 text-[10px] text-text3">
                Due {dateShort(p.date)} · made {dateShort(p.madeOn)} · {p.channel}
              </div>
            </div>
            <div className="text-right text-[9.5px] text-text3">
              {p.status === "Broken" ? "No confirmed payment by the due date" : p.status === "Kept" ? "Confirmed by gateway" : "Awaiting the due date"}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between">
          <div className="text-[11.5px] font-semibold text-text1">Disputes</div>
          <span className="tag bg-surface2 text-text3">{c.disputes.length}</span>
        </div>
        {c.disputes.length === 0 ? (
          <div className="rounded-lg bg-surface2 px-3 py-2.5 text-[10.5px] text-text3">No dispute on this case.</div>
        ) : (
          c.disputes.map((d) => {
            const hours = Math.max(0, Math.round((new Date(d.dueAt).getTime() - Date.now()) / 3600000));
            return (
              <div key={d.id} className="rounded-lg border border-line p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-semibold text-text1">{d.type}</span>
                    <span className="tag bg-[#f7dbe1] text-crimson">{d.status}</span>
                    {d.bureau && <span className="tag bg-gold-bg text-[#7a5c0e]">Bureau · 30-day timer</span>}
                  </div>
                  <div className="text-[9.5px] text-text3">Owner · {d.owner} ({d.ownerRole})</div>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2 text-[10px] sm:grid-cols-4">
                  <div><div className="text-[8.5px] text-text3">Raised</div><div className="text-text1">{dateShort(d.raisedAt)}</div></div>
                  <div><div className="text-[8.5px] text-text3">Due</div><div className="text-text1">{dateShort(d.dueAt)}</div></div>
                  <div><div className="text-[8.5px] text-text3">SLA remaining</div><div className="text-text1">{hours} hours</div></div>
                  <div><div className="text-[8.5px] text-text3">Lender segment</div><div className="text-text1">21 days</div></div>
                </div>
                <div className="mt-2">
                  <ProgressBar value={Math.max(4, hours)} max={72} tone={hours < 18 ? "var(--sev-3)" : hours < 36 ? "var(--gold-500)" : "var(--emerald-600)"} height={5} />
                </div>
                <div className="mt-2 flex gap-1.5">
                  <button className="btn btn-secondary btn-sm">Request information</button>
                  <button className="btn btn-quiet btn-sm">Resolve with note</button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-3 rounded-lg bg-gold-bg px-3 py-2 text-[10.5px] leading-relaxed text-text2">
        <b className="text-text1">Hardship route.</b> Job loss or medical evidence stops pressure messaging and sends the case to a
        manager with a guided checklist of the lender's relief options.
      </div>
    </div>
  );
}

function EvidenceTab({ c }: { c: CaseRecord }) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-[13.5px] font-semibold text-text1">Visit evidence pack</h2>
          <p className="text-[10.5px] text-text3">GPS, server-checked time, selfie and the borrower's own voice.</p>
        </div>
        <div className="flex gap-1.5">
          <button className="btn btn-secondary btn-sm"><Download size={11} /> Export pack</button>
          <button className="btn btn-primary btn-sm"><ShieldCheck size={11} /> Verify evidence</button>
        </div>
      </div>
      {c.visits.length === 0 ? (
        <div className="rounded-lg bg-surface2 px-3 py-6 text-center text-[11px] text-text3">
          No visit recorded. A visit cannot be completed without check-in and a selfie.
        </div>
      ) : (
        c.visits.map((v) => (
          <div key={v.id} className="mb-3">
            <div className="rounded-lg border border-line p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11.5px] font-semibold text-text1">{v.id}</span>
                  <span className="tag bg-surface2 text-text3">{v.outcome}</span>
                </div>
                <span className="tag" style={{ background: v.verified ? "var(--emerald-100)" : "var(--plum-100)", color: v.verified ? "var(--emerald-600)" : "var(--plum-600)" }}>
                  {v.verified ? "Inside 150 m" : "Outside radius · review"}
                </span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-[10px] sm:grid-cols-4">
                <div><div className="text-[8.5px] text-text3">Check-in</div><div className="text-text1">{dateShort(v.at)} · {timeOnly(v.at)}</div></div>
                <div><div className="text-[8.5px] text-text3">Distance</div><div className="text-text1">{v.distance} m</div></div>
                <div><div className="text-[8.5px] text-text3">Audio</div><div className="text-text1">{v.audioSeconds}s · {v.language}</div></div>
                <div><div className="text-[8.5px] text-text3">Hash</div><HashBadge hash={v.hash} /></div>
              </div>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="grid h-28 place-items-center rounded-lg border border-line bg-surface2">
                  <div className="text-center">
                    <UserRoundCheck size={22} className="mx-auto text-text3" />
                    <div className="mt-1 text-[9px] text-text3">Photo only. No face matching.</div>
                  </div>
                </div>
                <div className="rounded-lg border border-line p-2">
                  <div className="flex items-center justify-between text-[9.5px] text-text3">
                    <span>Borrower statement</span>
                    <span>Original · locked</span>
                  </div>
                  <div className="mt-1 flex h-10 items-end gap-[2px]">
                    {Array.from({ length: 38 }, (_, i) => (
                      <span key={i} className="flex-1 rounded-sm bg-plum/50" style={{ height: `${20 + Math.abs(Math.sin(i * 2.1)) * 75}%` }} />
                    ))}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5">
                    <button className="grid h-6 w-6 place-items-center rounded-full bg-royal text-white"><Play size={10} /></button>
                    <span className="text-[9px] text-text3">0:00 / 0:{String(v.audioSeconds).padStart(2, "0")}</span>
                  </div>
                </div>
              </div>
              <div className="mt-2 rounded-lg bg-surface2 p-2.5">
                <div className="flex items-center justify-between text-[9.5px]">
                  <span className="font-semibold text-text1">Transcript · {v.language}</span>
                  <span className="tag bg-surface text-text3">3 versions</span>
                </div>
                <p className="mt-1 text-[10.5px] leading-relaxed text-text2">
                  {v.transcript.split(" ").map((word, i) =>
                    i === 7 || i === 12 ? (
                      <span key={i} className="rounded bg-gold-bg px-0.5 text-[#7a5c0e]">{word} </span>
                    ) : (
                      <span key={i}>{word} </span>
                    )
                  )}
                </p>
                <div className="mt-1 border-t border-line pt-1 text-[9.5px] italic text-text3">
                  English: Borrower said the shop had a weak month and can pay part of the amount by Friday.
                </div>
              </div>
            </div>
          </div>
        ))
      )}
      <div className="rounded-lg border border-line p-3">
        <div className="text-[11px] font-semibold text-text1">Evidence completeness</div>
        <div className="mt-1 grid grid-cols-1 gap-x-4 sm:grid-cols-2">
          <CheckRow ok>GPS check-in inside radius</CheckRow>
          <CheckRow ok>Server-checked timestamp</CheckRow>
          <CheckRow ok>Selfie with borrower consent</CheckRow>
          <CheckRow ok>Recording intimation logged</CheckRow>
          <CheckRow ok>Original audio retained</CheckRow>
          <CheckRow ok>Transcript and translation</CheckRow>
        </div>
      </div>
    </div>
  );
}

function LegalTab({ c }: { c: CaseRecord }) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-[13.5px] font-semibold text-text1">Legal-ready case file</h2>
          <p className="text-[10.5px] text-text3">Assembled from notices, delivery records, visit packs, statements and payments.</p>
        </div>
        <div className="flex gap-1.5">
          <button className="btn btn-secondary btn-sm"><Download size={11} /> PDF</button>
          <button className="btn btn-secondary btn-sm"><Download size={11} /> ZIP</button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-line p-3">
          <div className="text-[11px] font-semibold text-text1">Completeness checklist</div>
          <div className="mt-1">
            <CheckRow ok>Demand notice issued and delivered</CheckRow>
            <CheckRow ok>Visit evidence pack attached</CheckRow>
            <CheckRow ok>Borrower statements and translations</CheckRow>
            <CheckRow ok>Payment history and appropriation</CheckRow>
            <CheckRow ok>Classification snapshots with rule versions</CheckRow>
            <CheckRow ok={false}>Counsel confirmation pending</CheckRow>
          </div>
        </div>
        <div className="rounded-lg border border-line p-3">
          <div className="text-[11px] font-semibold text-text1">Forum guide</div>
          <p className="mt-1 text-[10px] text-text3">Suggested by configured thresholds. Confirm with counsel before filing.</p>
          <div className="mt-2 space-y-1.5">
            {[
              { route: "SARFAESI", note: "Secured asset · dues above ₹1 lakh", active: c.secured },
              { route: "DRT", note: "Dues above ₹20 lakh", active: c.amountDue > 2000000 },
              { route: "IBC", note: "Corporate debtor · default above ₹1 crore", active: false },
              { route: "Section 138", note: "Cheque return within the statutory window", active: !c.secured },
            ].map((f) => (
              <div key={f.route} className="flex items-center justify-between gap-2 rounded bg-surface2 px-2 py-1.5">
                <div>
                  <div className="text-[10px] font-semibold text-text1">{f.route}</div>
                  <div className="text-[8.5px] text-text3">{f.note}</div>
                </div>
                <span className="tag" style={{ background: f.active ? "var(--ice-100)" : "var(--surface)", color: f.active ? "var(--royal-600)" : "var(--text-3)" }}>
                  {f.active ? "Suggested" : "Not met"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2 rounded-lg bg-gold-bg px-3 py-2 text-[10px] text-text2">
        <b className="text-text1">NPA file:</b> generated at classification. Interest is held in suspense and is not counted as
        recovered income.
      </div>
    </div>
  );
}

function ReplayModal({ open, onClose, c }: { open: boolean; onClose: () => void; c: CaseRecord }) {
  const [index, setIndex] = useState(c.timeline.length);
  const [playing, setPlaying] = useState(false);
  const events = [...c.timeline].reverse();
  const shown = events.slice(0, index);
  const current = shown[shown.length - 1];
  return (
    <Modal open={open} onClose={onClose} title="Case replay" subtitle="Playback never changes any data." width={720}>
      <div className="rounded-lg bg-surface2 p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              className="grid h-8 w-8 place-items-center rounded-full bg-royal text-white"
              onClick={() => setPlaying((v) => !v)}
            >
              {playing ? <X size={13} /> : <Play size={13} />}
            </button>
            <span className="text-[11px] font-semibold text-text1">{current ? current.title : "Start of case"}</span>
          </div>
          <span className="num text-[10px] text-text3">
            {index} / {events.length}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={events.length}
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
          className="mt-2 w-full accent-[var(--royal-600)]"
        />
        <div className="mt-1 flex justify-between text-[8.5px] text-text3">
          <span>{events[0] ? dateShort(events[0].at) : ""}</span>
          <span>{events[events.length - 1] ? dateShort(events[events.length - 1].at) : ""}</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-line p-3">
          <div className="text-[9px] uppercase tracking-wide text-text3">Class at this moment</div>
          <div className="mt-1">
            <ClassBadge cls={index > events.length * 0.6 ? c.cls : "SMA-1"} size="md" />
          </div>
          <div className="mt-2 text-[9px] text-text3">Class changes only at day-end, by rule.</div>
        </div>
        <div className="rounded-lg border border-line p-3">
          <div className="text-[9px] uppercase tracking-wide text-text3">Score at this moment</div>
          <div className="mt-1 flex items-center gap-2">
            <span className="num text-[20px] font-bold text-text1">{Math.round((c.score * index) / events.length)}</span>
            <MiniScore score={Math.round((c.score * index) / events.length)} />
          </div>
          <div className="mt-2 text-[9px] text-text3">Model version follows the date of the event.</div>
        </div>
      </div>
      <div className="mt-3 max-h-[180px] overflow-y-auto scroll-thin">
        <Timeline events={shown.slice(-4)} />
      </div>
    </Modal>
  );
}
