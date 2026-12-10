"use client";

import {
  AlertTriangle,
  ArrowRight,
  Check,
  GripVertical,
  Info,
  Lock,
  MapPin,
  Network,
  PauseCircle,
  Play,
  Sparkles,
  Users,
  Wand2,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useApp } from "@/components/providers";
import {
  Avatar,
  CapacityBar,
  CardHeader,
  ClassBadge,
  InfoNote,
  Modal,
  PageHeader,
  ProgressBar,
  TierChip,
  cn,
} from "@/components/ui";
import { FieldMap } from "@/components/charts";
import { agents, cases } from "@/lib/fixtures";
import { inr, inrShort, maskName } from "@/lib/format";
import type { CaseRecord } from "@/lib/types";
import { addAssignment } from "@/lib/workflow-store";

type LaneId = "field" | "digitalFirst" | "selfCure";

const LANE_META: Record<LaneId, { label: string; note: string; tone: string }> = {
  field: { label: "Field", note: "Tier 1, SMA-2 and NPA. Human required.", tone: "var(--royal-600)" },
  digitalFirst: { label: "Digital first", note: "Tier 2. Escalates to a call or visit if no response.", tone: "var(--plum-600)" },
  selfCure: { label: "Digital self-cure", note: "Tier 3. Nudges with a secure payment link.", tone: "var(--emerald-600)" },
};

const isLocked = (c: CaseRecord) => c.tier === 1 || c.cls === "SMA-2" || ["Sub-standard", "Doubtful D1", "Doubtful D2", "Doubtful D3", "Loss"].includes(c.cls);
const hasDispute = (c: CaseRecord) => c.disputes.some((d) => d.status === "Open");

function laneFor(c: CaseRecord): LaneId {
  if (isLocked(c)) return "field";
  if (c.tier === 2) return "digitalFirst";
  return "selfCure";
}

export default function AllocationPage() {
  const { role, toast } = useApp();
  const initial = useMemo(() => {
    const sorted = [...cases].sort((a, b) => b.score - a.score);
    return {
      field: sorted.filter((c) => laneFor(c) === "field").slice(0, 7),
      digitalFirst: sorted.filter((c) => laneFor(c) === "digitalFirst").slice(0, 6),
      selfCure: sorted.filter((c) => laneFor(c) === "selfCure").slice(0, 6),
    } as Record<LaneId, CaseRecord[]>;
  }, []);
  const [lanes, setLanes] = useState<Record<LaneId, CaseRecord[]>>(initial);
  const [dragId, setDragId] = useState<string | null>(null);
  const [selectedAgent, setSelectedAgent] = useState(agents[0].id);
  const [runOpen, setRunOpen] = useState(false);
  const [running, setRunning] = useState(false);

  const counts = useMemo(() => {
    const field = cases.filter((c) => laneFor(c) === "field");
    const digitalFirst = cases.filter((c) => laneFor(c) === "digitalFirst");
    const selfCure = cases.filter((c) => laneFor(c) === "selfCure");
    return { field, digitalFirst, selfCure };
  }, []);

  const agent = agents.find((a) => a.id === selectedAgent) ?? agents[0];
  const assignedByLabel = role === "l1" ? "Anjali Menon (L1)" : "Priya Deshpande (L2)";

  const dispatchAssignment = (caseId: string, lane: LaneId, reason: string) => {
    addAssignment({
      caseId,
      agentId: agent.id,
      agentName: agent.name,
      assignedBy: assignedByLabel,
      lane,
      reason,
    });
  };

  const onDrop = (lane: LaneId) => {
    if (!dragId) return;
    const source = (Object.keys(lanes) as LaneId[]).find((l) => lanes[l].some((c) => c.id === dragId));
    if (!source || source === lane) return;
    const item = lanes[source].find((c) => c.id === dragId);
    if (!item) return;
    if (lane !== "field" && isLocked(item)) {
      toast(`${item.id}: human required. SMA-2 and NPA cases cannot move to digital.`, "warn");
      setDragId(null);
      return;
    }
    if (hasDispute(item) && lane !== "field") {
      toast(`${item.id}: nudges paused while the dispute is open.`, "warn");
      setDragId(null);
      return;
    }
    setLanes((prev) => ({
      ...prev,
      [source]: prev[source].filter((c) => c.id !== dragId),
      [lane]: [item, ...prev[lane]],
    }));
    dispatchAssignment(
      item.id,
      lane,
      `Reassigned from ${LANE_META[source].label} to ${LANE_META[lane].label} (${item.cls}, score ${item.score})`
    );
    toast(`${item.id} moved to ${LANE_META[lane].label} · ${agent.name} notified`);
    setDragId(null);
  };

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Workspace · Allocation"
        title="Allocation Board"
        subtitle="Right case, right channel, right agent — with the reason shown on every assignment."
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("Balanced preview created for 6 agents")}>
              <Wand2 size={13} /> Balance evenly
            </button>
            <button className="btn btn-primary" onClick={() => setRunOpen(true)}>
              <Play size={13} /> Run allocation
            </button>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <Network size={12} className="text-royal" />
          <span className="font-semibold text-text1">Channel rule active</span>
          <span className="text-text3">Tier 1 to field · Tier 3 to self-cure · Tier 2 digital first</span>
          <span className="ml-auto flex gap-1.5">
            <span className="tag bg-surface2 text-text3"><Lock size={9} /> 138 human-required</span>
            <span className="tag bg-surface2 text-text3"><PauseCircle size={9} /> 7 paused by dispute</span>
          </span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {(Object.keys(LANE_META) as LaneId[]).map((lane) => {
              const meta = LANE_META[lane];
              const rows = lanes[lane];
              const all = counts[lane];
              return (
                <section
                  key={lane}
                  className="card flex flex-col overflow-hidden"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => onDrop(lane)}
                >
                  <div className="border-b border-line px-3 py-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full" style={{ background: meta.tone }} />
                        <h2 className="text-[12px] font-semibold text-text1">{meta.label}</h2>
                      </div>
                      <span className="num text-[11px] font-bold text-text1">{all.length}</span>
                    </div>
                    <div className="mt-0.5 flex items-center justify-between">
                      <p className="max-w-[190px] text-[9px] leading-tight text-text3">{meta.note}</p>
                      <span className="num text-[9.5px] text-text3">{inrShort(all.reduce((s, c) => s + c.amountDue, 0))}</span>
                    </div>
                  </div>
                  <div className="scroll-thin flex-1 space-y-1.5 overflow-y-auto p-2" style={{ maxHeight: 470 }}>
                    {rows.map((c) => (
                      <div
                        key={c.id}
                        draggable
                        onDragStart={() => setDragId(c.id)}
                        onDragEnd={() => setDragId(null)}
                        className={cn(
                          "group cursor-grab rounded-lg border border-line bg-surface p-2 transition-all hover:border-royal/30 hover:shadow-sm",
                          dragId === c.id && "opacity-50"
                        )}
                      >
                        <div className="flex items-start justify-between gap-1">
                          <div className="flex items-center gap-1">
                            <GripVertical size={10} className="text-text3" />
                            <ClassBadge cls={c.cls} withRule={false} />
                          </div>
                          <div className="flex items-center gap-1">
                            {isLocked(c) && <Lock size={10} className="text-text3" />}
                            {hasDispute(c) && <PauseCircle size={10} className="text-plum" />}
                            <TierChip tier={c.tier} showLabel={false} />
                          </div>
                        </div>
                        <div className="mt-1 flex items-center justify-between">
                          <div className="min-w-0">
                            <div className="truncate text-[10.5px] font-semibold text-text1">{maskName(c, role)}</div>
                            <div className="text-[8.5px] text-text3">{c.city} · {c.pin}</div>
                          </div>
                          <div className="text-right">
                            <div className="num text-[10px] font-semibold text-text1">{inrShort(c.amountDue)}</div>
                            <div className="text-[8px] text-text3">{c.overdueDays}d</div>
                          </div>
                        </div>
                        <div className="mt-1 flex items-center gap-1">
                          <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface2">
                            <div className="h-full rounded-full bg-plum" style={{ width: `${c.prognosisPct}%` }} />
                          </div>
                          <span className="text-[8px] text-text3">{c.prognosisPct}%</span>
                        </div>
                      </div>
                    ))}
                    {rows.length === 0 && (
                      <div className="rounded-lg border border-dashed border-line px-3 py-8 text-center text-[9.5px] text-text3">
                        Drop a case here. Rules still apply.
                      </div>
                    )}
                  </div>
                  <div className="border-t border-line px-2.5 py-1.5 text-[8.5px] text-text3">
                    {all.length} cases · drag within the rules
                  </div>
                </section>
              );
            })}
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
            <section className="card p-3">
              <CardHeader title="Map-assisted allocation" subtitle="Tier-coloured pins and agent territories" />
              <div className="mt-2">
                <FieldMap
                  height={214}
                  pins={[
                    { x: 62, y: 58, label: "T1", tone: "tier1" },
                    { x: 116, y: 92, label: "T2", tone: "tier2" },
                    { x: 188, y: 56, label: "T1", tone: "tier1" },
                    { x: 244, y: 118, label: "T3", tone: "tier3" },
                    { x: 92, y: 158, label: "T2", tone: "tier2" },
                    { x: 292, y: 176, label: "T1", tone: "tier1" },
                    { x: 332, y: 80, label: "T3", tone: "tier3" },
                  ]}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[9px] text-text3">
                <span>7 pins selected · 2 agents cover these pin codes</span>
                <button
                  className="font-semibold text-royal"
                  onClick={() => {
                    const targetCase = lanes.field[0]?.id ?? cases[0]?.id ?? "LN-88241";
                    dispatchAssignment(
                      targetCase,
                      "field",
                      `Cluster pin allocation (${lanes.field[0]?.city ?? agent.city}) · ${lanes.field[0]?.cls ?? "SMA-1"} · capacity ${agent.open}/${agent.capacity}`
                    );
                    toast(`${targetCase} + pin cluster assigned to ${agent.name} · agent notified`);
                  }}
                >
                  Assign selected
                </button>
              </div>
            </section>

            <section className="card p-3">
              <CardHeader title="Workload balance" subtitle="Open cases against each agent's cap" />
              <div className="mt-2 space-y-2">
                {agents.slice(0, 5).map((a) => (
                  <div key={a.id}>
                    <div className="flex items-center justify-between text-[9.5px]">
                      <span className="text-text2">{a.name}</span>
                      <span className={a.open >= a.capacity ? "font-semibold text-crimson" : "text-text3"}>
                        {a.open} / {a.capacity}
                      </span>
                    </div>
                    <div className="mt-0.5">
                      <ProgressBar
                        value={a.open}
                        max={a.capacity}
                        tone={a.open >= a.capacity ? "var(--sev-3)" : a.open / a.capacity > 0.85 ? "var(--gold-500)" : "var(--emerald-600)"}
                        height={5}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center gap-1.5 rounded bg-plum-bg px-2 py-1.5 text-[9px] text-plum">
                <AlertTriangle size={10} /> One agent is over capacity. The allocator refuses further assignments.
              </div>
            </section>
          </div>
        </div>

        <aside className="space-y-3 xl:col-span-4">
          <section className="card p-3.5">
            <CardHeader
              title="Agent roster"
              subtitle="Capacity, coverage, training and distance"
              action={<span className="tag bg-surface2 text-text3">12 agents</span>}
            />
            <div className="mt-2 space-y-1.5">
              {agents.slice(0, 8).map((a) => (
                <button
                  key={a.id}
                  onClick={() => setSelectedAgent(a.id)}
                  className={cn(
                    "w-full rounded-lg border px-2 py-2 text-left transition-colors",
                    selectedAgent === a.id ? "border-royal/40 bg-ice/60" : "border-line hover:bg-surface2"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Avatar initials={a.initials} size={26} />
                      <div>
                        <div className="text-[10.5px] font-semibold text-text1">{a.name}</div>
                        <div className="text-[8.5px] text-text3">{a.branch} · {a.pins.join(", ")}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="num text-[10px] font-semibold text-text1">{a.open}/{a.capacity}</div>
                      <div className="text-[8px] text-text3">open</div>
                    </div>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="flex-1">
                      <CapacityBar open={a.open} capacity={a.capacity} />
                    </div>
                    <span className="tag bg-surface2 text-text3">{a.resolution}% res.</span>
                  </div>
                </button>
              ))}
            </div>
            <button className="btn btn-secondary btn-sm mt-2 w-full" onClick={() => toast("Full roster opened")}>
              <Users size={11} /> View all agents
            </button>
          </section>

          <section className="card p-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar initials={agent.initials} size={34} />
                <div>
                  <div className="text-[11.5px] font-semibold text-text1">{agent.name}</div>
                  <div className="text-[9px] text-text3">{agent.branch} · {agent.city}</div>
                </div>
              </div>
              <span className="tag bg-emerald-bg text-emerald">Selected</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {[
                ["Capacity", `${agent.open} / ${agent.capacity}`],
                ["Resolution", `${agent.resolution}%`],
                ["Verified visits", String(agent.verifiedVisits)],
                ["Distance range", `${agent.distanceKm} km`],
                ["Trained buckets", agent.buckets.join(", ")],
                ["Conduct score", String(agent.conduct)],
              ].map(([k, v]) => (
                <div key={k} className="rounded bg-surface2 px-2 py-1.5">
                  <div className="text-[8px] text-text3">{k}</div>
                  <div className="text-[9.5px] font-medium text-text1">{v}</div>
                </div>
              ))}
            </div>
            <div className="mt-2 rounded bg-surface2 px-2 py-1.5 text-[9px] leading-relaxed text-text2">
              <b className="text-text1">Allocation reason:</b> pin 400053, SMA-1, 2.1 km away, capacity 14 of 20.
            </div>
            <button
              className="btn btn-primary btn-sm mt-2 w-full"
              onClick={() => {
                const targetCase = lanes.field[0]?.id ?? cases[0]?.id ?? "LN-88241";
                dispatchAssignment(
                  targetCase,
                  "field",
                  `Pin ${lanes.field[0]?.pin ?? "400053"}, ${lanes.field[0]?.cls ?? "SMA-1"}, ${agent.distanceKm} km radius, capacity ${agent.open} of ${agent.capacity}.`
                );
                toast(`${targetCase} assigned to ${agent.name} · agent notified`);
              }}
            >
              <Check size={11} /> Assign selected cases
            </button>
          </section>

          <InfoNote tone="plum">
            <b className="text-text1">Rules before drag.</b> SMA-2 and NPA always need a human. An open dispute pauses nudges until it
            is resolved. The board refuses the move and explains the rule.
          </InfoNote>
        </aside>
      </div>

      <Modal
        open={runOpen}
        onClose={() => setRunOpen(false)}
        title="Run allocation"
        subtitle="Preview the moves before anything is written."
        width={640}
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => setRunOpen(false)}>Cancel</button>
            <button
              className="btn btn-primary"
              disabled={running}
              onClick={() => {
                setRunning(true);
                window.setTimeout(() => {
                  setRunning(false);
                  setRunOpen(false);
                  toast("Allocation complete · 84 cases moved · every assignment has a reason");
                }, 1400);
              }}
            >
              {running ? "Running…" : "Confirm allocation"}
            </button>
          </>
        }
      >
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Cases to move", value: "84", note: "18 field · 31 digital first · 35 self-cure" },
            { label: "Agents affected", value: "9", note: "within capacity after the run" },
            { label: "Field workload", value: "+4.2%", note: "balanced by pin code" },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-line p-2.5">
              <div className="text-[9px] text-text3">{s.label}</div>
              <div className="num text-[16px] font-bold text-text1">{s.value}</div>
              <div className="text-[8.5px] leading-tight text-text3">{s.note}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <div className="mb-1.5 text-[10px] font-semibold text-text1">Before</div>
            {agents.slice(0, 5).map((a) => (
              <div key={a.id} className="mb-1.5">
                <div className="flex justify-between text-[9px]"><span className="text-text3">{a.name}</span><span className="num">{a.open}</span></div>
                <ProgressBar value={a.open} max={a.capacity} tone="var(--text-3)" height={4} />
              </div>
            ))}
          </div>
          <div>
            <div className="mb-1.5 flex items-center gap-1 text-[10px] font-semibold text-text1">
              <Sparkles size={10} className="text-plum" /> After
            </div>
            {agents.slice(0, 5).map((a, i) => {
              const after = Math.round(a.capacity * 0.7 + i);
              return (
                <div key={a.id} className="mb-1.5">
                  <div className="flex justify-between text-[9px]"><span className="text-text3">{a.name}</span><span className="num">{after}</span></div>
                  <ProgressBar value={after} max={a.capacity} tone="var(--emerald-600)" height={4} />
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-3 rounded-lg bg-surface2 px-3 py-2 text-[10px] text-text2">
          The preview is not saved. Confirming writes each assignment with its pin code, distance, capacity and rule reason.
        </div>
      </Modal>
    </div>
  );
}
