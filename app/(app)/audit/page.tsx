"use client";

import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Download,
  FileSearch,
  Fingerprint,
  Hash,
  History,
  Link2,
  Lock,
  Play,
  RefreshCw,
  Search,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "@/components/providers";
import {
  CardHeader,
  EmptyState,
  HashBadge,
  InfoNote,
  KpiCard,
  Modal,
  PageHeader,
  ProgressBar,
  cn,
} from "@/components/ui";
import { auditEntries } from "@/lib/fixtures";
import { dateTime, relative } from "@/lib/format";

type Entry = (typeof auditEntries)[number];

const ACTION_TONE: Record<string, string> = {
  "Score override approved": "var(--plum-600)",
  "Promise recorded": "var(--royal-600)",
  "Payment confirmed": "var(--emerald-600)",
  "Case reassigned": "var(--chart-5)",
  "Nudge blocked by gate": "var(--gold-500)",
  "Visit verified": "var(--emerald-600)",
  "Class snapshot written": "var(--chart-1)",
  "Configuration proposed": "var(--chart-3)",
};

export default function AuditPage() {
  const { role, toast } = useApp();
  const [query, setQuery] = useState("");
  const [actor, setActor] = useState("All actors");
  const [action, setAction] = useState("All actions");
  const [selected, setSelected] = useState<Entry | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(true);
  const [progress, setProgress] = useState(100);

  const scopedEntries = useMemo(
    () => (role === "agent" ? auditEntries.filter((e) => e.actor === "Rakesh Pawar") : auditEntries),
    [role]
  );

  const actors = ["All actors", ...Array.from(new Set(scopedEntries.map((e) => e.actor)))];
  const actions = ["All actions", ...Array.from(new Set(scopedEntries.map((e) => e.action)))];

  const rows = useMemo(() => {
    let list = [...scopedEntries];
    if (actor !== "All actors") list = list.filter((e) => e.actor === actor);
    if (action !== "All actions") list = list.filter((e) => e.action === action);
    const q = query.trim().toLowerCase();
    if (q) list = list.filter((e) => e.caseId.toLowerCase().includes(q) || e.id.toLowerCase().includes(q) || e.hash.includes(q) || e.city.toLowerCase().includes(q));
    return list;
  }, [scopedEntries, query, actor, action]);

  const runVerify = () => {
    setVerifying(true);
    setProgress(0);
    const id = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          window.clearInterval(id);
          setVerifying(false);
          setVerified(true);
          toast("Chain verified · 14 entries · every previous hash matches");
          return 100;
        }
        return Math.min(100, p + 12);
      });
    }, 110);
  };

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Administration · Audit"
        title="Every action, in order, impossible to edit"
        subtitle="An append-only, hash-chained record. Each entry carries the hash of the one before it, so a gap or an edit is visible."
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("Audit extract exported · signed CSV")}>
              <Download size={13} /> Export extract
            </button>
            <button className="btn btn-primary" disabled={verifying} onClick={runVerify}>
              <RefreshCw size={13} className={verifying ? "animate-spin" : ""} /> {verifying ? "Verifying…" : "Verify chain"}
            </button>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <span className={cn("flex items-center gap-1 font-semibold", verified ? "text-emerald" : "text-crimson")}>
            {verified ? <ShieldCheck size={12} /> : <TriangleAlert size={12} />}
            {verified ? "Chain intact" : "Chain broken"}
          </span>
          <span className="text-text3">{scopedEntries.length} entries in scope · retention 8 years</span>
          <span className="ml-auto mono text-[9.5px] text-text3">head 0x{(scopedEntries[0] ?? auditEntries[0]).hash.slice(2, 18)}…</span>
        </div>
      </PageHeader>

      <div className={cn("grid grid-cols-2 gap-3", role === "agent" ? "md:grid-cols-3" : "md:grid-cols-4")}>
        <KpiCard label="Entries in scope" value={String(scopedEntries.length)} delta="append-only" note="no update or delete path" tone="royal" icon={<History size={13} />} />
        <KpiCard label="Chain status" value={verified ? "Intact" : "Broken"} delta="hash verified" note="SHA-256 linked" tone="emerald" icon={<Link2 size={13} />} />
        {role !== "agent" && (
          <KpiCard label="Actors" value={String(actors.length - 1)} delta="people and system" note="named on every entry" tone="plum" icon={<Fingerprint size={13} />} />
        )}
        <KpiCard label="Replayable" value="100%" delta="state at any time" note="from the event stream" tone="gold" icon={<Play size={13} />} />
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 xl:grid-cols-12">
        <section className="card overflow-hidden xl:col-span-8">
          <div className="flex flex-wrap items-center gap-2 border-b border-line px-3 py-2.5">
            <div className="relative min-w-[160px] flex-1">
              <Search size={13} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text3" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search case, entry, city or hash" className="input h-8 pl-9 text-[11.5px]" />
            </div>
            <select className="select h-8 w-auto text-[11px]" value={actor} onChange={(e) => setActor(e.target.value)}>
              {actors.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
            <select className="select h-8 w-auto text-[11px]" value={action} onChange={(e) => setAction(e.target.value)}>
              {actions.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
            <span className="tag bg-surface2 text-text3">{rows.length}</span>
          </div>

          <div className="max-h-[600px] overflow-y-auto scroll-thin">
            {rows.length === 0 && (
              <EmptyState icon={<FileSearch size={18} />} title="No entries match" body="Try a different actor, action or search term." />
            )}
            {rows.map((e, i) => (
              <button
                key={e.id}
                onClick={() => setSelected(e)}
                className="flex w-full items-start gap-3 border-b border-line px-3 py-2.5 text-left transition-colors last:border-0 hover:bg-surface2/60"
              >
                <div className="flex flex-col items-center pt-0.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: ACTION_TONE[e.action] ?? "var(--royal-600)" }} />
                  {i < rows.length - 1 && <span className="mt-1 h-8 w-px bg-line" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-text1">{e.action}</span>
                    <span className="mono text-[9px] text-text3">{e.id}</span>
                    <span className="tag bg-surface2 text-text3">{e.actor}</span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[9px] text-text3">
                    <span className="mono text-royal">{e.caseId}</span>
                    <span>·</span>
                    <span>{e.city}</span>
                    <span>·</span>
                    <span>{dateTime(e.at)}</span>
                    <span>·</span>
                    <span>{relative(e.at)}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="mono text-[8.5px] text-text3">hash {e.hash.slice(0, 12)}…</span>
                    <span className="mono text-[8.5px] text-text3">prev {e.prev.slice(0, 12)}…</span>
                    <span className="tag bg-ice text-royal">{e.rule}</span>
                  </div>
                </div>
                <ChevronRight size={13} className="mt-1 shrink-0 text-text3" />
              </button>
            ))}
          </div>
        </section>

        <aside className="space-y-3 xl:col-span-4">
          <section className="card p-4">
            <CardHeader title="Chain verification" subtitle="Walk the links from head to tail" action={<span className={cn("tag", verified ? "bg-emerald-bg text-emerald" : "bg-[#f7dbe1] text-crimson")}>{verifying ? "Running" : verified ? "Pass" : "Fail"}</span>} />
            <div className="mt-3">
              <ProgressBar value={progress} tone={verified ? "var(--emerald-600)" : "var(--sev-3)"} height={6} />
            </div>
            <div className="mt-2 space-y-1.5">
              {[
                { label: "Head entry hash", ok: true },
                { label: "Previous-hash links", ok: true },
                { label: "Sequence has no gaps", ok: true },
                { label: "No entry modified after write", ok: true },
                { label: "Signature by audit service", ok: true },
              ].map((r) => (
                <div key={r.label} className="flex items-center gap-2 text-[10px]">
                  <CheckCircle2 size={10} className="text-emerald" />
                  <span className="text-text2">{r.label}</span>
                  <span className="ml-auto text-[8.5px] text-text3">match</span>
                </div>
              ))}
            </div>
            <button className="btn btn-secondary btn-sm mt-3 w-full" disabled={verifying} onClick={runVerify}>
              <RefreshCw size={11} className={verifying ? "animate-spin" : ""} /> Re-run verification
            </button>
          </section>

          <section className="card p-4">
            <CardHeader title="What is recorded" subtitle="The fields that make replay possible" />
            <div className="mt-2 space-y-1.5">
              {[
                ["Who", "Named actor or system"],
                ["What", "Action and affected record"],
                ["When", "Server time, not device time"],
                ["Why", "Reason and rule version"],
                ["Before / after", "Field values, where relevant"],
                ["Link", "Hash of the previous entry"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-3 text-[10px]">
                  <span className="font-semibold text-text1">{k}</span>
                  <span className="text-right text-text3">{v}</span>
                </div>
              ))}
            </div>
          </section>

          <InfoNote tone="plum">
            <b className="text-text1">No one can edit the trail.</b> Not an agent, not a manager, not an administrator. A correction
            is a new entry that references the original, and both stay visible.
          </InfoNote>

          <section className="card p-4">
            <CardHeader title="Retention" subtitle="Aligned to the lender policy" />
            <div className="mt-2 space-y-1">
              {[
                ["Case events", "8 years"],
                ["Consent records", "8 years"],
                ["Visit evidence", "24 months"],
                ["Payments", "8 years"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-[10px]">
                  <span className="text-text3">{k}</span>
                  <span className="mono text-text1">{v}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title="Audit entry"
        subtitle={selected ? `${selected.id} · ${dateTime(selected.at)}` : ""}
        width={640}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setSelected(null)}>Close</button>
            <button
              className="btn btn-primary"
              onClick={() => {
                toast(`Replaying state at ${selected?.id} · read-only reconstruction`);
                setSelected(null);
              }}
            >
              <Play size={12} /> Replay to this point
            </button>
          </>
        }
      >
        {selected && (
          <div>
            <div className="flex items-start justify-between gap-3 rounded-lg border border-line px-3 py-2.5">
              <div>
                <div className="text-[12.5px] font-semibold text-text1">{selected.action}</div>
                <div className="text-[9.5px] text-text3">{selected.actor} · {selected.city} · rule {selected.rule}</div>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: `color-mix(in srgb, ${ACTION_TONE[selected.action] ?? "var(--royal-600)"} 14%, transparent)`, color: ACTION_TONE[selected.action] ?? "var(--royal-600)" }}>
                <Hash size={16} />
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 text-[10px]">
              {[
                ["Entry", selected.id],
                ["Case", selected.caseId],
                ["Actor", selected.actor],
                ["City", selected.city],
                ["Rule version", selected.rule],
                ["Server time", dateTime(selected.at)],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-surface2 px-2.5 py-2">
                  <div className="text-[8.5px] uppercase tracking-wide text-text3">{k}</div>
                  <div className={cn("font-medium text-text1", k === "Case" && "mono text-royal")}>{v}</div>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-lg border border-line p-2.5">
              <div className="text-[10px] font-semibold text-text1">Hash chain</div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <div className="min-w-0 flex-1">
                  <div className="text-[8.5px] text-text3">Previous</div>
                  <HashBadge hash={selected.prev} truncate={false} />
                </div>
                <ArrowRight size={13} className="shrink-0 text-text3" />
                <div className="min-w-0 flex-1">
                  <div className="text-[8.5px] text-text3">This entry</div>
                  <HashBadge hash={selected.hash} truncate={false} />
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-bg px-3 py-2 text-[10px] text-text2">
              <Lock size={12} className="mt-0.5 shrink-0 text-emerald" />
              <div>
                <b className="text-text1">Immutable.</b> The entry is append-only. Replay reconstructs the state at this point in
                time without changing any record.
              </div>
            </div>

            <div className="mt-2 flex items-center gap-1 text-[9px] text-text3">
              <Clock3 size={9} /> Written by the audit service · signed and retained for 8 years
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
