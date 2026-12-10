"use client";

import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  Download,
  Eye,
  Filter,
  Languages,
  Lock,
  MessageSquare,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TriangleAlert,
  X,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "./providers";
import {
  CardHeader,
  ClassBadge,
  InfoNote,
  KpiCard,
  PageHeader,
  ProgressBar,
  StatusPill,
  cn,
} from "./ui";
import { BarChart, Funnel } from "./charts";
import { channelEffect, cases, deliveryFunnel } from "@/lib/fixtures";
import { dateShort, inr, maskName, relative } from "@/lib/format";
import type { CaseRecord } from "@/lib/types";

type Tab = "compose" | "delivery" | "templates" | "blocked";

const TEMPLATES = [
  {
    id: "TPL-01",
    name: "Cure reminder · stage aware",
    channel: "WhatsApp",
    stage: "SMA-1 / SMA-2",
    body: "Namaste {{name}}, your {{product}} payment of {{cure}} is due by {{date}}. Pay securely: {{link}}. Reply HELP for support.",
  },
  {
    id: "TPL-02",
    name: "Part-payment option",
    channel: "SMS",
    stage: "Tier 2",
    body: "{{name}}, you can clear part of your arrears today and stay in your current stage. Secure link: {{link}}.",
  },
  {
    id: "TPL-03",
    name: "Promise confirmation",
    channel: "WhatsApp",
    stage: "Promise made",
    body: "Thank you {{name}}. Your promise of {{amount}} on {{date}} is recorded. Pay here: {{link}}.",
  },
  {
    id: "TPL-04",
    name: "Hardship support",
    channel: "Call",
    stage: "Hardship",
    body: "We can discuss a revised arrangement. A manager will call inside your preferred window. No pressure, no third-party disclosure.",
  },
  {
    id: "TPL-05",
    name: "Visit intimation",
    channel: "SMS",
    stage: "Tier 1",
    body: "{{name}}, an authorised representative will visit on {{date}} between {{window}}. Carry no cash. Pay securely: {{link}}.",
  },
];

const BLOCKED = [
  { id: "BLK-8841", at: "02 Dec, 08:04", caseId: "RCV-24012", reason: "Outside the contact window", detail: "06:58 attempt blocked. Window opens at 08:00.", gate: "Contact window" },
  { id: "BLK-8840", at: "02 Dec, 07:41", caseId: "RCV-24187", reason: "Daily contact cap reached", detail: "3 of 3 messages already sent today.", gate: "Daily cap" },
  { id: "BLK-8839", at: "01 Dec, 19:12", caseId: "RCV-24233", reason: "Dispute open", detail: "Nudges paused until the dispute is resolved.", gate: "Dispute pause" },
  { id: "BLK-8838", at: "01 Dec, 16:28", caseId: "RCV-24201", reason: "Do-not-contact channel", detail: "Borrower opted out of SMS on 18 Nov.", gate: "Consent" },
  { id: "BLK-8837", at: "01 Dec, 14:02", caseId: "RCV-24163", reason: "No valid consent", detail: "Consent expired. A fresh consent is required.", gate: "Consent" },
  { id: "BLK-8836", at: "01 Dec, 11:19", caseId: "RCV-24088", reason: "Third-party risk", detail: "Number flagged as a workplace line.", gate: "Third party" },
];

const HISTORY = cases
  .filter((c) => c.timeline.some((e) => e.kind === "message"))
  .slice(0, 12)
  .map((c) => {
    const event = c.timeline.find((e) => e.kind === "message")!;
    return {
      record: c,
      channel: "WhatsApp",
      template: c.cls === "SMA-2" ? "Cure reminder · stage aware" : "Part-payment option",
      status: c.status === "Disputed" ? "Paused" : "Delivered",
      at: event.at,
    };
  });

export function CommunicationsView() {
  const { t, role, lang, toast } = useApp();
  const [tab, setTab] = useState<Tab>("compose");
  const [recipient, setRecipient] = useState<CaseRecord>(cases[2]);
  const [template, setTemplate] = useState(TEMPLATES[0]);
  const [channel, setChannel] = useState("WhatsApp");
  const [body, setBody] = useState(TEMPLATES[0].body);
  const [query, setQuery] = useState("");
  const [sent, setSent] = useState(false);

  const gates = useMemo(() => {
    const dispute = recipient.disputes.some((d) => d.status === "Open");
    const dnc = recipient.doNotContact.includes(channel === "SMS" ? "SMS" : channel === "Call" ? "Call" : "");
    return [
      { label: "Contact window 08:00–19:00", ok: true, detail: "Current time 14:02 is inside the window." },
      { label: "Consent valid", ok: true, detail: `${recipient.consent.reference} · expires ${dateShort(recipient.consent.expiry)}` },
      { label: "Daily cap · 3 per borrower", ok: true, detail: "1 message sent today." },
      { label: "Do-not-contact", ok: !dnc, detail: dnc ? `Borrower opted out of ${channel}.` : `No opt-out for ${channel}.` },
      { label: "Dispute pause", ok: !dispute, detail: dispute ? "A dispute is open. Nudges are paused." : "No open dispute." },
      { label: "Language match", ok: true, detail: `Borrower prefers ${recipient.language}. Template available.` },
    ];
  }, [recipient, channel]);

  const allPass = gates.every((g) => g.ok);
  const preview = body
    .replace(/{{name}}/g, maskName(recipient, role))
    .replace(/{{product}}/g, recipient.product)
    .replace(/{{cure}}/g, inr(recipient.cureAmount))
    .replace(/{{amount}}/g, inr(recipient.cureAmount))
    .replace(/{{date}}/g, dateShort(recipient.cureBy))
    .replace(/{{window}}/g, recipient.preferredTime)
    .replace(/{{link}}/g, "rq.in/p/••••");

  const filteredRecipients = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cases.slice(0, 8);
    return cases
      .filter(
        (c) =>
          c.id.toLowerCase().includes(q) ||
          c.name.toLowerCase().includes(q) ||
          c.pin.includes(q) ||
          c.accountLast4.includes(q)
      )
      .slice(0, 8);
  }, [query]);

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Field · Communications"
        title={t("comm.title")}
        subtitle={t("comm.subtitle")}
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("Delivery report exported")}>
              <Download size={13} /> {t("common.export")}
            </button>
            <button className="btn btn-primary" onClick={() => setTab("compose")}>
              <MessageSquare size={13} /> {t("comm.compose")}
            </button>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <ShieldCheck size={12} className="text-emerald" />
          <span className="font-semibold text-text1">Every message passes the compliance gate first</span>
          <span className="text-text3">18 attempts blocked today · 0 complaints</span>
          <span className="ml-auto tag bg-emerald-bg text-emerald">
            <CheckCircle2 size={9} /> Gate healthy
          </span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <KpiCard label="Messages today" value="1,284" delta="+8.2%" note="SMS, WhatsApp and calls" tone="royal" icon={<Send size={13} />} />
        <KpiCard label="Delivered" value="96.4%" delta="+0.6 pts" note="1,238 delivered" tone="emerald" icon={<CheckCircle2 size={13} />} />
        <KpiCard label="Link paid" value="13.1%" delta="+1.4 pts" note="confirmed payments only" tone="plum" icon={<Smartphone size={13} />} />
        <KpiCard label="Blocked by gate" value="18" delta="all explained" note="no message sent" tone="gold" icon={<Lock size={13} />} />
      </div>

      <div className="mt-3 flex gap-1.5 overflow-x-auto scroll-thin pb-1">
        {(
          [
            { id: "compose", label: "Compose" },
            { id: "delivery", label: t("comm.delivery") },
            { id: "templates", label: "Template library" },
            { id: "blocked", label: `${t("comm.blocked")} · 18` },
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

      {tab === "compose" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card p-4 xl:col-span-5">
            <CardHeader title="Recipient" subtitle="One case at a time, with role masking applied" />
            <div className="relative mt-2">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text3" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search case, name, account last 4"
                className="input h-8 pl-8 text-[11.5px]"
              />
            </div>
            <div className="mt-2 max-h-[188px] space-y-1 overflow-y-auto scroll-thin">
              {filteredRecipients.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setRecipient(c);
                    setSent(false);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors",
                    recipient.id === c.id ? "border-royal/40 bg-ice/60" : "border-line hover:bg-surface2"
                  )}
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-ice text-[8px] font-bold text-royal">
                    {c.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[10.5px] font-semibold text-text1">{maskName(c, role)}</div>
                    <div className="text-[8.5px] text-text3">{c.id} · {c.city} · {c.language}</div>
                  </div>
                  <ClassBadge cls={c.cls} withRule={false} />
                </button>
              ))}
            </div>

            <div className="mt-3">
              <label className="label">Channel</label>
              <div className="grid grid-cols-3 gap-1.5">
                {["WhatsApp", "SMS", "Call"].map((ch) => (
                  <button
                    key={ch}
                    onClick={() => {
                      setChannel(ch);
                      setSent(false);
                    }}
                    className={cn(
                      "flex items-center justify-center gap-1 rounded-lg border px-2 py-2 text-[10.5px] font-semibold",
                      channel === ch ? "border-royal bg-ice text-royal" : "border-line text-text2 hover:bg-surface2"
                    )}
                  >
                    {ch === "Call" ? <Phone size={11} /> : <MessageSquare size={11} />}
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3">
              <label className="label">Template</label>
              <select
                className="select text-[11.5px]"
                value={template.id}
                onChange={(e) => {
                  const next = TEMPLATES.find((tpl) => tpl.id === e.target.value)!;
                  setTemplate(next);
                  setBody(next.body);
                  setSent(false);
                }}
              >
                {TEMPLATES.map((tpl) => (
                  <option key={tpl.id} value={tpl.id}>
                    {tpl.name} · {tpl.channel}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-3">
              <label className="label">Message</label>
              <textarea
                rows={4}
                className="textarea text-[11.5px]"
                value={body}
                onChange={(e) => {
                  setBody(e.target.value);
                  setSent(false);
                }}
              />
              <div className="mt-1 flex items-center justify-between text-[9.5px] text-text3">
                <span>{body.length} characters · 2 segments</span>
                <span className="flex items-center gap-1">
                  <Languages size={9} /> {recipient.language}
                </span>
              </div>
            </div>
          </section>

          <section className="card p-4 xl:col-span-4">
            <CardHeader title={t("comm.gate")} subtitle="All checks must pass before sending" action={<span className={cn("tag", allPass ? "bg-emerald-bg text-emerald" : "bg-[#f7dbe1] text-crimson")}>{allPass ? "Pass" : "Blocked"}</span>} />
            <div className="mt-2 space-y-1.5">
              {gates.map((g) => (
                <div key={g.label} className="flex items-start gap-2 rounded-lg border border-line px-2 py-1.5">
                  <span
                    className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full"
                    style={{
                      background: g.ok ? "var(--emerald-100)" : "color-mix(in srgb, var(--sev-3) 12%, transparent)",
                      color: g.ok ? "var(--emerald-600)" : "var(--sev-3)",
                    }}
                  >
                    {g.ok ? <Check size={9} strokeWidth={3} /> : <X size={9} strokeWidth={3} />}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold text-text1">{g.label}</div>
                    <div className="text-[9px] leading-snug text-text3">{g.detail}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <div className="mb-1 flex items-center justify-between text-[9.5px] text-text3">
                <span>Daily contact budget</span>
                <span className="num">1 / 3</span>
              </div>
              <ProgressBar value={1} max={3} tone="var(--royal-600)" height={5} />
            </div>
            {!allPass && (
              <div className="mt-2 flex items-start gap-1.5 rounded-lg bg-[#f7dbe1] px-2.5 py-2 text-[9.5px] text-text2">
                <TriangleAlert size={11} className="mt-0.5 shrink-0 text-crimson" />
                Send stays disabled. The gate explains the exact rule that blocked it.
              </div>
            )}
          </section>

          <section className="card p-4 xl:col-span-3">
            <CardHeader title="Preview" subtitle="What the borrower receives" action={<span className="tag bg-surface2 text-text3">{channel}</span>} />
            <div className="mt-3 rounded-[18px] border border-line bg-surface2 p-2">
              <div className="rounded-[14px] bg-surface p-2.5 shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-line pb-1.5">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-royal text-[8px] font-bold text-white">RQ</span>
                  <div className="text-[9px] font-semibold text-text1">RecoverIQ</div>
                  <span className="ml-auto text-[8px] text-text3">now</span>
                </div>
                <p className="mt-2 whitespace-pre-line text-[10px] leading-relaxed text-text1">{preview}</p>
                <div className="mt-2 rounded-md bg-ice px-2 py-1.5 text-center text-[9px] font-semibold text-royal">
                  Pay securely · rq.in/p/••••
                </div>
              </div>
            </div>
            <div className="mt-2 space-y-1 text-[9px] text-text3">
              <div className="flex items-center gap-1"><CheckCircle2 size={9} className="text-emerald" /> No threats, no third-party mention</div>
              <div className="flex items-center gap-1"><CheckCircle2 size={9} className="text-emerald" /> Opt-out line included</div>
              <div className="flex items-center gap-1"><CheckCircle2 size={9} className="text-emerald" /> No internal score or class shown</div>
            </div>
            <button
              className="btn btn-primary mt-3 w-full"
              disabled={!allPass || sent}
              onClick={() => {
                setSent(true);
                toast(`${channel} queued · ${recipient.id} · gate passed`);
              }}
            >
              {sent ? (
                <>
                  <Check size={12} /> Queued
                </>
              ) : (
                <>
                  <Send size={12} /> Send {channel}
                </>
              )}
            </button>
            <button
              className="btn btn-secondary btn-sm mt-1.5 w-full"
              onClick={() => toast("Message scheduled for the borrower's preferred window")}
            >
              <Clock3 size={11} /> Schedule for {recipient.preferredTime}
            </button>
          </section>
        </div>
      )}

      {tab === "delivery" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card p-4 xl:col-span-7">
            <CardHeader title="Delivery funnel" subtitle="Sent to paid, today · every step measured on the same cohort" action={<span className="tag bg-ice text-royal">1,284 sent</span>} />
            <div className="mt-3">
              <Funnel data={deliveryFunnel} height={250} />
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[
                ["Delivered", "96.4%"],
                ["Opened", "68.1%"],
                ["Link paid", "13.1%"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-surface2 px-2.5 py-2">
                  <div className="text-[9px] text-text3">{k}</div>
                  <div className="num text-[14px] font-bold text-text1">{v}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-4 xl:col-span-5">
            <CardHeader title="Channel effectiveness" subtitle="Recovery per rupee spent" />
            <div className="mt-3 space-y-3">
              {channelEffect.map((ch, i) => (
                <div key={ch.channel}>
                  <div className="flex items-center justify-between text-[10.5px]">
                    <span className="text-text2">{ch.channel}</span>
                    <span className="num font-semibold text-text1">{ch.rate.toFixed(1)}×</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-surface2">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${(ch.rate / 22) * 100}%`, background: ["var(--chart-1)", "var(--chart-4)", "var(--chart-2)"][i] }}
                    />
                  </div>
                  <div className="mt-0.5 flex justify-between text-[9px] text-text3">
                    <span>{inr(ch.recovered)} recovered</span>
                    <span>{inr(ch.spend)} spend</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <div className="mb-1 text-[9.5px] text-text3">Delivered by channel today</div>
              <BarChart
                horizontal
                data={[
                  { label: "WhatsApp", value: 712, color: "var(--chart-2)" },
                  { label: "SMS", value: 388, color: "var(--chart-1)" },
                  { label: "Calls", value: 184, color: "var(--chart-4)" },
                ]}
                format={(v) => v.toLocaleString("en-IN")}
              />
            </div>
          </section>

          <section className="card overflow-hidden xl:col-span-12">
            <div className="border-b border-line px-4 py-3">
              <CardHeader title="Recent outbound" subtitle="Last 12 messages, with the template and the gate result" />
            </div>
            <div className="table-wrap overflow-x-auto scroll-thin">
              <table className="data">
                <thead>
                  <tr>
                    <th>Case</th>
                    <th>Borrower</th>
                    <th>Channel</th>
                    <th>Template</th>
                    <th>Status</th>
                    <th>When</th>
                    <th>Class</th>
                  </tr>
                </thead>
                <tbody>
                  {HISTORY.map((row) => (
                    <tr key={`${row.record.id}-${row.at}`}>
                      <td className="mono text-[10px]">{row.record.id}</td>
                      <td>
                        <div className="text-[11px] font-medium text-text1">{maskName(row.record, role)}</div>
                        <div className="text-[9px] text-text3">{row.record.city}</div>
                      </td>
                      <td className="text-[10.5px]">{row.channel}</td>
                      <td className="max-w-[190px] truncate text-[10.5px] text-text2">{row.template}</td>
                      <td>
                        <span
                          className="chip"
                          style={{
                            background: row.status === "Delivered" ? "var(--emerald-100)" : "var(--gold-100)",
                            color: row.status === "Delivered" ? "var(--emerald-600)" : "#7a5c0e",
                          }}
                        >
                          {row.status === "Delivered" ? <CheckCircle2 size={9} /> : <Clock3 size={9} />}
                          {row.status}
                        </span>
                      </td>
                      <td className="text-[10px] text-text3">{relative(row.at)}</td>
                      <td>
                        <ClassBadge cls={row.record.cls} withRule={false} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {tab === "templates" && (
        <div className="mt-2 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {TEMPLATES.map((tpl) => (
            <section key={tpl.id} className="card flex flex-col p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="mono text-[9.5px] text-text3">{tpl.id}</div>
                  <h2 className="mt-0.5 text-[12.5px] font-semibold text-text1">{tpl.name}</h2>
                </div>
                <span className="tag bg-ice text-royal">{tpl.channel}</span>
              </div>
              <p className="mt-2 flex-1 rounded-lg bg-surface2 px-2.5 py-2 text-[10.5px] leading-relaxed text-text2">{tpl.body}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="tag bg-surface2 text-text3">{tpl.stage}</span>
                <button
                  className="btn btn-quiet btn-sm"
                  onClick={() => {
                    setTemplate(tpl);
                    setBody(tpl.body);
                    setTab("compose");
                  }}
                >
                  Use template <ArrowRight size={10} />
                </button>
              </div>
            </section>
          ))}
          <section className="card flex flex-col justify-center p-4">
            <InfoNote tone="gold">
              <b className="text-text1">Approved language only.</b> Templates are reviewed for tone, disclosure and opt-out. A free
              text message still passes the same gate before it can be sent.
            </InfoNote>
          </section>
        </div>
      )}

      {tab === "blocked" && (
        <section className="card mt-2 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
            <CardHeader title="Blocked attempts" subtitle="Nothing is sent when a rule fails. The reason is kept." />
            <span className="flex items-center gap-1 text-[10px] text-text3">
              <Filter size={11} /> All gates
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
                  <th>Detail</th>
                  <th>When</th>
                  <th>Outcome</th>
                </tr>
              </thead>
              <tbody>
                {BLOCKED.map((b) => (
                  <tr key={b.id}>
                    <td className="mono text-[10px]">{b.id}</td>
                    <td className="mono text-[10px] text-royal">{b.caseId}</td>
                    <td>
                      <span className="tag bg-surface2 text-text2">{b.gate}</span>
                    </td>
                    <td className="text-[10.5px] font-medium text-text1">{b.reason}</td>
                    <td className="max-w-[260px] text-[10px] text-text3">{b.detail}</td>
                    <td className="text-[10px] text-text3">{b.at}</td>
                    <td>
                      <span className="chip bg-[#f7dbe1] text-crimson">
                        <XCircle size={9} /> Not sent
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-line px-4 py-2 text-[9.5px] text-text3">
            <Eye size={10} /> Every blocked attempt is visible to compliance and to the case owner.
            <span className="ml-auto flex items-center gap-1">
              <ShieldCheck size={10} className="text-emerald" /> 18 of 18 explained
            </span>
          </div>
        </section>
      )}
    </div>
  );
}
