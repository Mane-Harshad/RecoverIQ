"use client";

import {
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock3,
  Download,
  Filter,
  Handshake,
  HeartHandshake,
  MessageSquare,
  Scale,
  Search,
  ShieldAlert,
  TriangleAlert,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "./providers";
import {
  CardHeader,
  ClassBadge,
  InfoNote,
  KpiCard,
  Modal,
  PageHeader,
  ProgressBar,
  SlaClock,
  cn,
} from "./ui";
import { disputeQueue, promiseQueue, cases } from "@/lib/fixtures";
import { dateShort, inr, maskName, relative } from "@/lib/format";
import type { CaseRecord } from "@/lib/types";

type Tab = "promises" | "disputes" | "hardship" | "escalations";

const HARDSHIP = cases
  .filter((c) => c.sentimentReason === "Job loss" || c.sentimentReason === "Medical")
  .slice(0, 10);

const ESCALATIONS = [
  { id: "ESC-2041", caseId: "RCV-24187", reason: "Third broken promise", owner: "Priya Deshpande", at: "02 Dec, 09:12", stage: "Branch manager", tone: "risk" },
  { id: "ESC-2040", caseId: "RCV-24233", reason: "Dispute SLA at 70%", owner: "Harish Nair", at: "02 Dec, 08:44", stage: "Regional manager", tone: "warn" },
  { id: "ESC-2039", caseId: "RCV-24012", reason: "Visit outside radius", owner: "Sunita Rao", at: "01 Dec, 18:20", stage: "Branch manager", tone: "warn" },
  { id: "ESC-2038", caseId: "RCV-24163", reason: "Hardship evidence received", owner: "Priya Deshpande", at: "01 Dec, 16:02", stage: "Relief desk", tone: "plum" },
  { id: "ESC-2037", caseId: "RCV-24201", reason: "Legal pack ready", owner: "Anjali Menon", at: "01 Dec, 11:30", stage: "Legal", tone: "neutral" },
];

export function PromisesView() {
  const { t, role, toast } = useApp();
  const [tab, setTab] = useState<Tab>("promises");
  const [query, setQuery] = useState("");
  const [resolve, setResolve] = useState<(typeof disputeQueue)[number] | null>(null);
  const [resolution, setResolution] = useState("");

  const scopedPromises = useMemo(
    () => (role === "agent" ? promiseQueue.filter((p) => p.agent === "Rakesh Pawar") : promiseQueue),
    [role]
  );

  const filteredPromises = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return scopedPromises;
    return scopedPromises.filter(
      (p) => p.caseId.toLowerCase().includes(q) || p.borrower.toLowerCase().includes(q) || p.agent.toLowerCase().includes(q)
    );
  }, [query, scopedPromises]);

  const scopedDisputes = useMemo(
    () =>
      role === "agent"
        ? disputeQueue.filter((d) => cases.some((c) => c.id === d.caseId && c.agentId === "AG-01"))
        : disputeQueue,
    [role]
  );

  const kept = scopedPromises.filter((p) => p.status === "Kept").length;
  const broken = scopedPromises.filter((p) => p.status === "Broken").length;
  const open = scopedPromises.filter((p) => p.status === "Open").length;
  const openDisputes = scopedDisputes.filter((d) => d.status === "Open");

  const hoursLeft = (iso: string) => Math.round((new Date(iso).getTime() - new Date("2026-12-02T09:30:00+05:30").getTime()) / 3600000);

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Field · Promises and disputes"
        title={t("promise.title")}
        subtitle={t("promise.subtitle")}
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("Promise report exported")}>
              <Download size={13} /> {t("common.export")}
            </button>
            <button className="btn btn-primary" onClick={() => toast("Promise capture opened for the selected case")}>
              <Handshake size={13} /> Record promise
            </button>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <span className="flex items-center gap-1 font-semibold text-text1">
            <CheckCircle2 size={12} className="text-emerald" /> A promise is Kept only on confirmed money
          </span>
          <span className="text-text3">A dispute pauses every nudge until it is resolved.</span>
          <span className="ml-auto tag bg-[#f7dbe1] text-crimson">
            <ShieldAlert size={9} /> {openDisputes.length} open disputes
          </span>
        </div>
      </PageHeader>

      <div className={cn("grid grid-cols-2 gap-3 md:grid-cols-3", role === "agent" ? "xl:grid-cols-4" : "xl:grid-cols-5")}>
        <KpiCard label="Promises kept" value={String(kept)} delta={role === "agent" ? "assigned scope" : "+6 this week"} note="confirmed by gateway" tone="emerald" icon={<CheckCircle2 size={13} />} />
        <KpiCard label="Broken today" value={String(broken)} delta={role === "agent" ? "follow-up needed" : "+2"} note="escalation tasks created" tone="plum" icon={<TriangleAlert size={13} />} />
        <KpiCard label="Open promises" value={String(open)} delta="next 7 days" note="tracked against payment" tone="royal" icon={<CalendarClock size={13} />} />
        <KpiCard label="Disputes open" value={String(openDisputes.length)} delta="2 over SLA" note="nudges paused" tone="gold" icon={<Scale size={13} />} />
        {role !== "agent" && (
          <KpiCard label="Hardship cases" value={String(HARDSHIP.length)} delta="pressure stopped" note="manager review" tone="royal" icon={<HeartHandshake size={13} />} />
        )}
      </div>

      <div className="mt-3 flex gap-1.5 overflow-x-auto scroll-thin pb-1">
        {(
          [
            { id: "promises", label: `Promise tracker · ${scopedPromises.length}` },
            { id: "disputes", label: `Dispute queue · ${scopedDisputes.length}` },
            ...(role === "agent"
              ? []
              : [
                  { id: "hardship" as const, label: `Hardship · ${HARDSHIP.length}` },
                  { id: "escalations" as const, label: "Escalations" },
                ]),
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

      {tab === "promises" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card overflow-hidden xl:col-span-8">
            <div className="flex flex-wrap items-center gap-2 border-b border-line px-3 py-2.5">
              <div className="relative min-w-[180px] flex-1">
                <Search size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text3" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search case, borrower or agent"
                  className="input h-8 pl-9 text-[11.5px]"
                />
              </div>
              <span className="flex items-center gap-1 text-[10px] text-text3">
                <Filter size={11} /> All promise states
              </span>
            </div>
            <div className="table-wrap max-h-[520px] overflow-auto scroll-thin">
              <table className="data">
                <thead>
                  <tr>
                    <th>Promise</th>
                    <th>Case</th>
                    <th>Borrower</th>
                    <th className="text-right">Amount</th>
                    <th>Due</th>
                    <th>Channel</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {filteredPromises.slice(0, 30).map((p) => (
                    <tr key={`${p.id}-${p.caseId}`}>
                      <td className="mono text-[10px]">{p.id}</td>
                      <td className="mono text-[10px] text-royal">{p.caseId}</td>
                      <td>
                        <div className="text-[11px] font-medium text-text1">
                          {role === "l1" || role === "exec" ? p.borrower.split(" ").map((x) => `${x[0]}.`).join(" ") : p.borrower}
                        </div>
                        <div className="text-[9px] text-text3">{p.city} · {p.agent}</div>
                      </td>
                      <td className="num text-right font-semibold">{inr(p.amount)}</td>
                      <td className="text-[10px] text-text2">{dateShort(p.date)}</td>
                      <td className="text-[10px]">{p.channel}</td>
                      <td>
                        <span
                          className="chip"
                          style={{
                            background: p.status === "Kept" ? "var(--emerald-100)" : p.status === "Broken" ? "#f7dbe1" : "var(--ice-100)",
                            color: p.status === "Kept" ? "var(--emerald-600)" : p.status === "Broken" ? "var(--sev-3)" : "var(--royal-600)",
                          }}
                        >
                          {p.status === "Kept" ? <CheckCircle2 size={9} /> : p.status === "Broken" ? <TriangleAlert size={9} /> : <Clock3 size={9} />}
                          {p.status}
                        </span>
                      </td>
                      <td>
                        <button className="text-[10px] font-semibold text-royal" onClick={() => toast(`${p.id} follow-up task created`)}>
                          Follow up
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-line px-3 py-2 text-[9.5px] text-text3">
              <span>Broken promises create an escalation task automatically.</span>
              <span className="flex items-center gap-1"><MessageSquare size={10} /> Reminder sent on the due date</span>
            </div>
          </section>

          <aside className="space-y-3 xl:col-span-4">
            <section className="card p-4">
              <CardHeader title="Promise health" subtitle="Last 30 days" action={<span className="tag bg-emerald-bg text-emerald">64% kept</span>} />
              <div className="mt-2 space-y-2">
                {[
                  { label: "Kept", value: 64, tone: "var(--emerald-600)" },
                  { label: "Open", value: 24, tone: "var(--royal-600)" },
                  { label: "Broken", value: 12, tone: "var(--sev-3)" },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="mb-1 flex justify-between text-[10px]">
                      <span className="text-text2">{row.label}</span>
                      <span className="num text-text1">{row.value}%</span>
                    </div>
                    <ProgressBar value={row.value} tone={row.tone} height={5} />
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-lg bg-surface2 px-2.5 py-2 text-[9.5px] leading-relaxed text-text2">
                A promise is never marked Kept by a note or a call. Only a confirmed payment moves it.
              </div>
            </section>
            <section className="card p-4">
              <CardHeader title="Next 7 days" subtitle="Promises due, by day" />
              <div className="mt-2 space-y-1.5">
                {[
                  ["02 Dec", 4, 128400],
                  ["03 Dec", 6, 184200],
                  ["05 Dec", 3, 96200],
                  ["07 Dec", 5, 212000],
                  ["09 Dec", 2, 74800],
                ].map(([day, n, amt]) => (
                  <div key={String(day)} className="flex items-center justify-between rounded-md border border-line px-2 py-1.5 text-[10px]">
                    <span className="text-text2">{day}</span>
                    <span className="text-text3">{n} promises</span>
                    <span className="num font-semibold text-text1">{inr(Number(amt))}</span>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      )}

      {tab === "disputes" && (
        <div className="mt-2 space-y-3">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {scopedDisputes.slice(0, 12).map((d) => {
              const hours = hoursLeft(d.dueAt);
              return (
                <section key={`${d.id}-${d.caseId}`} className="card p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[12px] font-semibold text-text1">{d.type}</span>
                        <span className="tag bg-[#f7dbe1] text-crimson">{d.status}</span>
                      </div>
                      <div className="mono mt-0.5 text-[9.5px] text-text3">{d.caseId} · {d.city}</div>
                    </div>
                    {d.bureau && <span className="tag bg-gold-bg text-[#7a5c0e]">Bureau · 30-day timer</span>}
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-[9.5px]">
                    <div className="rounded bg-surface2 px-2 py-1.5">
                      <div className="text-text3">Borrower</div>
                      <div className="text-text1">{role === "l1" || role === "exec" ? d.borrower.split(" ").map((x) => `${x[0]}.`).join(" ") : d.borrower}</div>
                    </div>
                    <div className="rounded bg-surface2 px-2 py-1.5">
                      <div className="text-text3">Amount in question</div>
                      <div className="num text-text1">{inr(d.amount)}</div>
                    </div>
                    <div className="rounded bg-surface2 px-2 py-1.5">
                      <div className="text-text3">Raised</div>
                      <div className="text-text1">{dateShort(d.raisedAt)}</div>
                    </div>
                    <div className="rounded bg-surface2 px-2 py-1.5">
                      <div className="text-text3">Due</div>
                      <div className="text-text1">{dateShort(d.dueAt)}</div>
                    </div>
                  </div>
                  <div className="mt-2">
                    <div className="mb-1 flex items-center justify-between text-[9.5px]">
                      <span className="text-text3">SLA remaining</span>
                      <span className={hours < 18 ? "font-semibold text-crimson" : "font-semibold text-text1"}>{Math.max(0, hours)}h</span>
                    </div>
                    <ProgressBar value={Math.max(2, hours)} max={72} tone={hours < 18 ? "var(--sev-3)" : hours < 36 ? "var(--gold-500)" : "var(--emerald-600)"} height={5} />
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
                    <div className="text-[9px] text-text3">Owner · {d.owner} ({d.ownerRole})</div>
                    {role === "l2" ? (
                      <button
                        className="btn btn-quiet btn-sm"
                        onClick={() => {
                          setResolve(d);
                          setResolution("");
                        }}
                      >
                        Resolve
                      </button>
                    ) : (
                      <span className="text-[9.5px] text-text3">L2 resolves</span>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
          <InfoNote tone="gold">
            <b className="text-text1">Bureau disputes carry a 30-day clock.</b> The credit bureau is updated only after the lender's
            resolution is signed off. Every nudge stays paused in the meantime.
          </InfoNote>
        </div>
      )}

      {tab === "hardship" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card overflow-hidden xl:col-span-8">
            <div className="border-b border-line px-4 py-3">
              <CardHeader title="Hardship queue" subtitle="Job loss or medical evidence stops pressure messaging" action={<span className="tag bg-gold-bg text-[#7a5c0e]">Manager review</span>} />
            </div>
            <div className="divide-y divide-line">
              {HARDSHIP.map((c) => (
                <div key={c.id} className="flex flex-wrap items-center gap-3 px-4 py-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-gold-bg text-gold">
                    <HeartHandshake size={14} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11.5px] font-semibold text-text1">{maskName(c, role)}</span>
                      <ClassBadge cls={c.cls} withRule={false} />
                      <span className="tag bg-gold-bg text-[#7a5c0e]">{c.sentimentReason}</span>
                    </div>
                    <div className="text-[9.5px] text-text3">{c.id} · {c.city} · {inr(c.amountDue)} due · agent {c.agentName}</div>
                  </div>
                  <button className="btn btn-secondary btn-sm" onClick={() => toast(`${c.id} routed to the relief desk with a checklist`)}>
                    Open relief options <ArrowRight size={10} />
                  </button>
                </div>
              ))}
            </div>
          </section>
          <aside className="space-y-3 xl:col-span-4">
            <section className="card p-4">
              <CardHeader title="Relief options" subtitle="Guided by the lender's approved policy" />
              <div className="mt-2 space-y-1.5">
                {[
                  ["Revised instalment", "Lower amount for 3 months"],
                  ["Moratorium", "Principal pause, interest continues"],
                  ["Settlement", "Lump sum within the approved band"],
                  ["Referral", "Counselor or financial literacy desk"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg border border-line px-2.5 py-2">
                    <div className="text-[10.5px] font-semibold text-text1">{k}</div>
                    <div className="text-[9px] text-text3">{v}</div>
                  </div>
                ))}
              </div>
            </section>
            <InfoNote tone="plum">
              <b className="text-text1">Dignity first.</b> The borrower sees the same options on their page. Pressure messaging is
              stopped automatically when hardship is recorded with evidence.
            </InfoNote>
          </aside>
        </div>
      )}

      {tab === "escalations" && (
        <section className="card mt-2 overflow-hidden">
          <div className="border-b border-line px-4 py-3">
            <CardHeader title="Escalations" subtitle="Created by rule, routed to a named owner" action={<span className="tag bg-ice text-royal">5 open</span>} />
          </div>
          <div className="table-wrap overflow-x-auto scroll-thin">
            <table className="data">
              <thead>
                <tr>
                  <th>Escalation</th>
                  <th>Case</th>
                  <th>Reason</th>
                  <th>Owner</th>
                  <th>Stage</th>
                  <th>Raised</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {ESCALATIONS.map((e) => (
                  <tr key={e.id}>
                    <td className="mono text-[10px]">{e.id}</td>
                    <td className="mono text-[10px] text-royal">{e.caseId}</td>
                    <td className="text-[10.5px] font-medium text-text1">{e.reason}</td>
                    <td className="text-[10.5px] text-text2">{e.owner}</td>
                    <td>
                      <span
                        className="tag"
                        style={{
                          background:
                            e.tone === "risk" ? "#f7dbe1" : e.tone === "warn" ? "var(--gold-100)" : e.tone === "plum" ? "var(--plum-100)" : "var(--surface-2)",
                          color:
                            e.tone === "risk" ? "var(--sev-3)" : e.tone === "warn" ? "#7a5c0e" : e.tone === "plum" ? "var(--plum-600)" : "var(--text-2)",
                        }}
                      >
                        {e.stage}
                      </span>
                    </td>
                    <td className="text-[10px] text-text3">{e.at}</td>
                    <td>
                      <button className="text-[10px] font-semibold text-royal" onClick={() => toast(`${e.id} acknowledged`)}>
                        Acknowledge
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-2 border-t border-line px-4 py-2 text-[9.5px] text-text3">
            <ShieldAlert size={10} /> An escalation cannot be closed without a written outcome.
          </div>
        </section>
      )}

      <Modal
        open={Boolean(resolve)}
        onClose={() => setResolve(null)}
        title="Resolve dispute"
        subtitle={resolve ? `${resolve.id} · ${resolve.type} · ${resolve.caseId}` : ""}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setResolve(null)}>Cancel</button>
            <button
              className="btn btn-primary"
              disabled={resolution.trim().length < 12}
              onClick={() => {
                toast(`${resolve?.id} resolved · nudges resume · borrower notified`);
                setResolve(null);
              }}
            >
              <Check size={12} /> Resolve and resume
            </button>
          </>
        }
      >
        {resolve && (
          <div>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="rounded-lg bg-surface2 px-2.5 py-2">
                <div className="text-text3">Borrower</div>
                <div className="font-medium text-text1">{resolve.borrower}</div>
              </div>
              <div className="rounded-lg bg-surface2 px-2.5 py-2">
                <div className="text-text3">Amount in question</div>
                <div className="num font-medium text-text1">{inr(resolve.amount)}</div>
              </div>
              <div className="rounded-lg bg-surface2 px-2.5 py-2">
                <div className="text-text3">Owner</div>
                <div className="font-medium text-text1">{resolve.owner}</div>
              </div>
              <div className="rounded-lg bg-surface2 px-2.5 py-2">
                <div className="text-text3">Bureau timer</div>
                <div className="font-medium text-text1">{resolve.bureau ? "30 days from raising" : "Not applicable"}</div>
              </div>
            </div>
            <div className="mt-3">
              <label className="label">Resolution note <span className="normal-case tracking-normal text-text3">· required</span></label>
              <textarea
                rows={3}
                className="textarea text-[11.5px]"
                value={resolution}
                onChange={(e) => setResolution(e.target.value)}
                placeholder="What was checked, what changed, and what the borrower was told"
              />
              <div className="mt-1 flex justify-between text-[9.5px] text-text3">
                <span className={resolution.trim().length >= 12 ? "text-emerald" : ""}>{resolution.trim().length} / 12 characters</span>
                <span>Written to audit and shown to the borrower</span>
              </div>
            </div>
            <div className="mt-2">
              <InfoNote tone="gold">
                Resolving resumes nudges only if the borrower has no other open dispute and consent is still valid.
              </InfoNote>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
