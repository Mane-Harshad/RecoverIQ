"use client";

import {
  Activity,
  BellRing,
  Camera,
  Check,
  CheckCircle2,
  CloudOff,
  FileAudio,
  HeartHandshake,
  History,
  MapPin,
  Mic,
  Navigation,
  Phone,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Square,
  Upload,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/providers";
import { Avatar, CardHeader, ClassBadge, InfoNote, KpiCard, PageHeader, ProgressBar, TierChip, cn } from "@/components/ui";
import { FieldMap } from "@/components/charts";
import { cases } from "@/lib/fixtures";
import { dateShort, inr, maskAccount, maskName } from "@/lib/format";
import {
  loadAssignments,
  loadSubmittedVisits,
  markAssignmentRead,
  submitVisitEvidence,
  type AssignmentNotice,
  type SubmittedVisit,
} from "@/lib/workflow-store";
import type { CaseRecord } from "@/lib/types";

type WorkTab = "visit" | "brief" | "call" | "outbox";

export default function AgentPage() {
  const { role, toast } = useApp();
  const [online, setOnline] = useState(true);
  const [assignments, setAssignments] = useState<AssignmentNotice[]>([]);
  const [submitted, setSubmitted] = useState<SubmittedVisit[]>([]);
  const [workTab, setWorkTab] = useState<WorkTab>("visit");
  const [syncing, setSyncing] = useState(false);

  // Merge newly assigned cases for AG-01 at the top of the worklist
  const worklist = useMemo(() => {
    const base = [...cases]
      .filter((c) => c.agentId === "AG-01" && ["Open", "Active", "Promise Made", "Payment Pending"].includes(c.status))
      .sort((a, b) => a.tier - b.tier || b.score - a.score);
    const assignedIds = assignments.filter((a) => a.agentId === "AG-01").map((a) => a.caseId);
    const extra = assignedIds
      .map((id) => cases.find((c) => c.id === id))
      .filter((c): c is CaseRecord => Boolean(c))
      .filter((c) => !base.some((b) => b.id === c.id));
    return [...extra, ...base].slice(0, 10);
  }, [assignments]);

  const [selectedId, setSelectedId] = useState<string>(() => worklist[0]?.id ?? cases[0].id);
  const selected = useMemo(() => worklist.find((c) => c.id === selectedId) ?? worklist[0] ?? cases[0], [worklist, selectedId]);

  // Visit Evidence Capture State
  const [gps, setGps] = useState<{ lat: number; lng: number; distance: number; verified: boolean; at: string } | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [consent, setConsent] = useState(false);
  const [intimation, setIntimation] = useState(false);
  const [photoUrl, setPhotoUrl] = useState<string>("");
  const [photoName, setPhotoName] = useState<string>("");
  const [audioUrl, setAudioUrl] = useState<string>("");
  const [audioSeconds, setAudioSeconds] = useState<number>(0);
  const [recording, setRecording] = useState(false);
  const [language, setLanguage] = useState<string>("Hindi");
  const [originalTranscript, setOriginalTranscript] = useState<string>("");
  const [transcript, setTranscript] = useState<string>("");
  const [reasonTag, setReasonTag] = useState<string>("Will pay on date");
  const [outcome, setOutcome] = useState<string>("Promise");
  const [callOutcome, setCallOutcome] = useState<string>("Reached · cure discussed");
  const [callNote, setCallNote] = useState<string>("");

  const mediaRecRef = useRef<MediaRecorder | null>(null);
  const recTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const sync = () => {
      setAssignments(loadAssignments());
      setSubmitted(loadSubmittedVisits());
    };
    sync();
    window.addEventListener("rq-workflow-update", sync);
    return () => window.removeEventListener("rq-workflow-update", sync);
  }, []);

  useEffect(() => {
    setLanguage(selected.language || "Hindi");
    setGps(null);
    setConsent(false);
    setIntimation(false);
    setPhotoUrl("");
    setPhotoName("");
    setAudioUrl("");
    setAudioSeconds(0);
    setOriginalTranscript("");
    setTranscript("");
  }, [selected.id, selected.language]);

  const unreadAssignments = assignments.filter((a) => a.agentId === "AG-01" && !a.readByAgent);
  const queuedOffline = submitted.filter((v) => !v.synced);

  const captureGps = (simulateOutside = false) => {
    setGpsLoading(true);
    if (!simulateOutside && typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const dist = Math.round(28 + Math.random() * 90);
          setGps({
            lat: Number(pos.coords.latitude.toFixed(5)),
            lng: Number(pos.coords.longitude.toFixed(5)),
            distance: dist,
            verified: dist <= 150,
            at: new Date().toISOString(),
          });
          setGpsLoading(false);
          toast(`Live GPS captured · ${dist} m from borrower address · Verified`);
        },
        () => {
          const dist = simulateOutside ? 340 : 48;
          setGps({
            lat: 19.11968,
            lng: 72.84642,
            distance: dist,
            verified: dist <= 150,
            at: new Date().toISOString(),
          });
          setGpsLoading(false);
          toast(`GPS stamped (demo coordinates) · ${dist} m from address`);
        },
        { timeout: 4000 }
      );
      return;
    }
    const dist = simulateOutside ? 340 : 48;
    setGps({
      lat: 19.11968,
      lng: 72.84642,
      distance: dist,
      verified: dist <= 150,
      at: new Date().toISOString(),
    });
    setGpsLoading(false);
    toast(simulateOutside ? `GPS stamped · ${dist} m (outside 150 m radius · manager review)` : `GPS stamped · ${dist} m · Verified`);
  };

  const handlePhotoUpload = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoUrl(String(reader.result || ""));
      setPhotoName(file.name);
      toast("Selfie photo attached (photo-only, no face matching)");
    };
    reader.readAsDataURL(file);
  };

  const attachSamplePhoto = () => {
    // Simple SVG placeholder data URL representing a consented visit photo
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#e2f6f3"/><circle cx="115" cy="82" r="28" fill="#0a7e72"/><rect x="78" y="118" width="74" height="58" rx="22" fill="#0a7e72"/><circle cx="205" cy="84" r="26" fill="#0b1f3a"/><rect x="170" y="118" width="70" height="58" rx="22" fill="#0b1f3a"/><text x="160" y="190" font-family="sans-serif" font-size="11" fill="#0b1f3a" text-anchor="middle">Consented visit photo · Photo only</text></svg>`;
    setPhotoUrl(`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`);
    setPhotoName("visit-selfie-sample.svg");
    toast("Sample visit selfie attached");
  };

  const handleAudioUpload = (file: File | null) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAudioUrl(url);
    setAudioSeconds(34);
    const sample = "उधारकर्ता ने बताया कि दुकान की बिक्री इस सप्ताह धीमी थी, शुक्रवार तक आंशिक भुगतान कर देंगे।";
    if (!originalTranscript) setOriginalTranscript(sample);
    if (!transcript) setTranscript(sample);
    toast(`Audio attached (${file.name}) · transcribed in ${language}`);
  };

  const toggleRecording = async () => {
    if (recording) {
      mediaRecRef.current?.stop();
      if (recTimerRef.current) window.clearInterval(recTimerRef.current);
      setRecording(false);
      return;
    }
    if (!intimation) {
      toast("Confirm recording intimation to the borrower first", "warn");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(chunks, { type: "audio/webm" });
        setAudioUrl(URL.createObjectURL(blob));
        const sample = "Borrower stated salary credit is delayed to the 7th and committed to pay the cure amount by Friday.";
        if (!originalTranscript) setOriginalTranscript(sample);
        if (!transcript) setTranscript(sample);
        toast("Voice statement recorded and transcribed");
      };
      mediaRecRef.current = rec;
      setAudioSeconds(0);
      setRecording(true);
      rec.start();
      recTimerRef.current = window.setInterval(() => setAudioSeconds((s) => s + 1), 1000);
    } catch {
      // Fallback sample if mic permission unavailable
      setAudioSeconds(42);
      const sample = "उधारकर्ता ने बताया कि वेतन 7 तारीख को आएगा और शुक्रवार तक ₹12,400 का भुगतान करेंगे।";
      setOriginalTranscript(sample);
      setTranscript(sample);
      toast("Microphone unavailable · sample voice statement attached");
    }
  };

  const canCompleteVisit = Boolean(gps && photoUrl && consent);

  const submitVisit = () => {
    if (!gps || !photoUrl || !consent) {
      toast("GPS check-in, borrower consent, and visit photo are required", "warn");
      return;
    }
    const visit: SubmittedVisit = {
      id: `VIS-${Date.now().toString().slice(-5)}`,
      caseId: selected.id,
      agentId: "AG-01",
      agentName: "Rakesh Pawar",
      at: new Date().toISOString(),
      lat: gps.lat,
      lng: gps.lng,
      distance: gps.distance,
      verified: gps.verified,
      outcome,
      reasonTag,
      transcript: transcript || "Borrower statement recorded on visit.",
      originalTranscript: originalTranscript || transcript || "Borrower statement recorded on visit.",
      transcriptVersions: [
        { at: new Date().toISOString(), by: "Rakesh Pawar", text: transcript || "Borrower statement recorded on visit." },
      ],
      language,
      audioSeconds: audioSeconds || 28,
      photoDataUrl: photoUrl,
      audioDataUrl: audioUrl || undefined,
      consent,
      intimation,
      synced: online,
      hash: `0x${Math.random().toString(16).slice(2, 10)}…${Math.random().toString(16).slice(2, 6)}`,
      reviewStatus: "pending",
    };
    submitVisitEvidence(visit);
    toast(
      online
        ? `Visit evidence pack ${visit.id} submitted to manager Visit Review`
        : `Offline mode: ${visit.id} queued in outbox for ordered sync`
    );
    setGps(null);
    setPhotoUrl("");
    setPhotoName("");
    setAudioUrl("");
    setTranscript("");
    setOriginalTranscript("");
  };

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Field Operations · Rakesh Pawar (AG-01)"
        title="Field worklist and visit evidence"
        subtitle="Prioritised assigned cases, manager assignment notices, live GPS check-in, consented photo and voice evidence."
        actions={
          <>
            <span className={cn("tag", online ? "bg-emerald-bg text-emerald" : "bg-gold-bg text-[#7a5c0e]")}>
              {online ? <Wifi size={10} /> : <WifiOff size={10} />}
              {online ? "Online · live sync" : `Offline · ${queuedOffline.length} queued`}
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setOnline((v) => !v)}>
              {online ? <CloudOff size={12} /> : <Wifi size={12} />}
              {online ? "Simulate offline" : "Reconnect & sync"}
            </button>
          </>
        }
      >
        {unreadAssignments.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-royal/35 bg-ice px-4 py-3 text-[12px]">
            <div className="flex items-start gap-2.5">
              <BellRing size={16} className="mt-0.5 shrink-0 text-royal" />
              <div>
                <b className="text-text1">
                  {unreadAssignments.length} new case assignment{unreadAssignments.length > 1 ? "s" : ""} from manager
                </b>
                <div className="mt-0.5 text-[11px] text-text2">
                  Latest: <span className="mono font-semibold text-royal">{unreadAssignments[0].caseId}</span> assigned by{" "}
                  <b>{unreadAssignments[0].assignedBy}</b> — {unreadAssignments[0].reason}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setSelectedId(unreadAssignments[0].caseId);
                  markAssignmentRead(unreadAssignments[0].id);
                }}
              >
                Open {unreadAssignments[0].caseId}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => unreadAssignments.forEach((a) => markAssignmentRead(a.id))}
              >
                Acknowledge all
              </button>
            </div>
          </div>
        )}
      </PageHeader>

      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <KpiCard label="Assigned today" value={String(worklist.length)} delta={`${unreadAssignments.length} new`} note="sorted by tier & score" tone="royal" icon={<Navigation size={13} />} />
        <KpiCard label="Visits submitted" value={String(submitted.length + 6)} delta="GPS + selfie" note="sent to Visit Review" tone="emerald" icon={<CheckCircle2 size={13} />} />
        <KpiCard label="Conduct score" value="96 / 100" delta="0 complaints" note="within 08:00–19:00" tone="gold" icon={<ShieldCheck size={13} />} />
        <KpiCard label="Offline outbox" value={String(queuedOffline.length)} delta={online ? "all synced" : "waiting signal"} note="ordered replay" tone="plum" icon={<CloudOff size={13} />} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Left: Full Priority Worklist & Route */}
        <section className="card overflow-hidden xl:col-span-5">
          <div className="border-b border-line px-4 py-3">
            <CardHeader
              title="My priority worklist"
              subtitle="Only cases assigned to you · Tier 1 first"
              action={<span className="tag bg-ice text-royal">{worklist.length} cases</span>}
            />
          </div>
          <div className="max-h-[620px] divide-y divide-line overflow-y-auto scroll-thin">
            {worklist.map((c, idx) => {
              const active = c.id === selected.id;
              const notice = assignments.find((a) => a.caseId === c.id && a.agentId === "AG-01");
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedId(c.id)}
                  className={cn(
                    "cursor-pointer px-4 py-3 transition-colors",
                    active ? "bg-ice/60" : "hover:bg-surface2/60"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-royal text-[10px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <span className="text-[12.5px] font-bold text-text1">{maskName(c, role)}</span>
                      <ClassBadge cls={c.cls} withRule={false} />
                      <TierChip tier={c.tier} showLabel={false} />
                    </div>
                    <span className="num text-[12.5px] font-bold text-text1">{inr(c.cureAmount)}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] text-text3">
                    <span className="mono text-royal">{c.id}</span>
                    <span>·</span>
                    <span>{maskAccount(c, role)}</span>
                    <span>·</span>
                    <span>{c.city} ({c.pin})</span>
                    <span>·</span>
                    <span>{c.overdueDays}d overdue</span>
                  </div>
                  {notice && (
                    <div className="mt-1.5 rounded-md bg-emerald-bg px-2.5 py-1 text-[10px] text-text1">
                      <b>Assigned by {notice.assignedBy}:</b> {notice.reason}
                    </div>
                  )}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-[10px] text-text3">Cure by {dateShort(c.cureBy)} · {c.preferredTime}</span>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={`tel:${c.phone.replace(/\s/g, "")}`}
                        onClick={(e) => e.stopPropagation()}
                        className="btn btn-secondary btn-sm !h-7 px-2 text-[11px]"
                      >
                        <Phone size={11} /> Call
                      </a>
                      <Link
                        href={`/cases/${c.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="btn btn-quiet btn-sm !h-7 px-2 text-[11px]"
                      >
                        Case file
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="border-t border-line p-4">
            <CardHeader title="Route map" subtitle="Today's stops · 14.2 km" />
            <div className="mt-2">
              <FieldMap
                height={180}
                geofence
                pins={[
                  { x: 66, y: 58, label: "1", tone: "tier1" },
                  { x: 124, y: 96, label: "2", tone: "tier2" },
                  { x: 188, y: 54, label: "3", tone: "tier1" },
                  { x: 246, y: 124, label: "4", tone: "tier3" },
                  { x: 100, y: 164, label: "5", tone: "tier2" },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Right: Full-page Active Case + Evidence Upload Workspace */}
        <section className="space-y-4 xl:col-span-7">
          <div className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mono text-[11px] font-bold text-royal">{selected.id}</span>
                  <ClassBadge cls={selected.cls} />
                  <TierChip tier={selected.tier} />
                </div>
                <h2 className="mt-1.5 text-[19px] font-bold text-text1">{maskName(selected, role)}</h2>
                <p className="mt-0.5 text-[12px] text-text2">
                  {selected.address}, {selected.city} – {selected.pin} · {selected.phone}
                </p>
              </div>
              <div className="rounded-xl bg-surface2 px-3.5 py-2 text-right">
                <div className="text-[10px] font-bold uppercase tracking-wider text-text3">Cure amount</div>
                <div className="num text-[18px] font-bold text-emerald">{inr(selected.cureAmount)}</div>
                <div className="text-[10px] text-text3">of {inr(selected.amountDue)} due</div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {(
                [
                  { id: "visit", label: "Visit & evidence upload", Icon: Camera },
                  { id: "brief", label: "Pre-visit brief & story", Icon: ShieldCheck },
                  { id: "call", label: "Call log", Icon: Phone },
                  { id: "outbox", label: `Offline outbox (${submitted.length})`, Icon: CloudOff },
                ] as Array<{ id: WorkTab; label: string; Icon: typeof Camera }>
              ).map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setWorkTab(id)}
                  className={cn("btn btn-sm", workTab === id ? "btn-primary" : "btn-secondary")}
                >
                  <Icon size={13} /> {label}
                </button>
              ))}
            </div>

            {workTab === "visit" && (
              <div className="mt-5 space-y-5">
                {/* 1. GPS Geolocation Check-in */}
                <div className="rounded-xl border border-line bg-surface2/40 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-[12.5px] font-bold text-text1">1. GPS Geolocation Check-in</div>
                      <div className="text-[11px] text-text3">Stamps location & server time. Beyond 150 m goes to manager review.</div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" className="btn btn-primary btn-sm" disabled={gpsLoading} onClick={() => captureGps(false)}>
                        <MapPin size={12} /> {gpsLoading ? "Locating…" : "Capture Live GPS"}
                      </button>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => captureGps(true)}>
                        Test outside radius (340 m)
                      </button>
                    </div>
                  </div>
                  {gps && (
                    <div className={cn("mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-2 text-[11.5px]", gps.verified ? "bg-emerald-bg text-text1" : "bg-gold-bg text-text1")}>
                      <span className="mono">
                        Lat {gps.lat}, Lng {gps.lng} · {gps.distance} m from address
                      </span>
                      <span className={cn("tag", gps.verified ? "bg-surface text-emerald" : "bg-surface text-[#8a5a00]")}>
                        {gps.verified ? "Verified inside 150 m" : "Unverified · goes to L2 review"}
                      </span>
                    </div>
                  )}
                </div>

                {/* 2. Consent & Photo Upload */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-line p-4">
                    <div className="text-[12.5px] font-bold text-text1">2. Consent & Visit Photo</div>
                    <p className="mt-0.5 text-[11px] text-text3">Photo only — no face matching or biometric template stored.</p>

                    <label className="mt-3 flex items-start gap-2 text-[11.5px] text-text2 cursor-pointer">
                      <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 accent-[var(--royal-600)]" />
                      <span>Borrower gave consent for visit photo & statement.</span>
                    </label>
                    <label className="mt-2 flex items-start gap-2 text-[11.5px] text-text2 cursor-pointer">
                      <input type="checkbox" checked={intimation} onChange={(e) => setIntimation(e.target.checked)} className="mt-0.5 accent-[var(--royal-600)]" />
                      <span>Informed borrower before recording audio statement.</span>
                    </label>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <label className="btn btn-secondary btn-sm cursor-pointer">
                        <Upload size={12} /> Upload / Capture Photo
                        <input type="file" accept="image/*" capture="user" className="hidden" onChange={(e) => handlePhotoUpload(e.target.files?.[0] ?? null)} />
                      </label>
                      <button type="button" className="btn btn-quiet btn-sm" onClick={attachSamplePhoto}>
                        Attach sample photo
                      </button>
                    </div>
                    {photoUrl && (
                      <div className="mt-3 overflow-hidden rounded-lg border border-line">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={photoUrl} alt="Visit selfie preview" className="h-32 w-full object-cover" />
                        <div className="bg-surface2 px-2.5 py-1 text-[10px] text-text3 truncate">{photoName || "Photo attached"}</div>
                      </div>
                    )}
                  </div>

                  {/* 3. Voice Recording & Audio Upload */}
                  <div className="rounded-xl border border-line p-4">
                    <div className="flex items-center justify-between">
                      <div className="text-[12.5px] font-bold text-text1">3. Voice Statement & Transcript</div>
                      <select className="select !h-7 !w-auto text-[11px]" value={language} onChange={(e) => setLanguage(e.target.value)}>
                        {["Hindi", "Marathi", "Kannada", "Telugu", "English"].map((l) => (
                          <option key={l}>{l}</option>
                        ))}
                      </select>
                    </div>
                    <p className="mt-0.5 text-[11px] text-text3">Original audio & first transcript stay immutable.</p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <button type="button" className={cn("btn btn-sm", recording ? "btn-danger" : "btn-primary")} onClick={toggleRecording}>
                        {recording ? <Square size={11} /> : <Mic size={12} />}
                        {recording ? `Stop (${audioSeconds}s)` : "Record voice"}
                      </button>
                      <label className="btn btn-secondary btn-sm cursor-pointer">
                        <FileAudio size={12} /> Upload audio
                        <input type="file" accept="audio/*" className="hidden" onChange={(e) => handleAudioUpload(e.target.files?.[0] ?? null)} />
                      </label>
                    </div>

                    {audioUrl && (
                      <audio controls src={audioUrl} className="mt-3 w-full h-9" />
                    )}

                    <div className="mt-3">
                      <label className="label">Transcript / borrower note ({language})</label>
                      <textarea
                        rows={3}
                        className="textarea text-[12px]"
                        value={transcript}
                        onChange={(e) => setTranscript(e.target.value)}
                        placeholder="Record audio or type borrower's statement in their own words..."
                      />
                    </div>
                  </div>
                </div>

                {/* 4. Reason Tag, Outcome & Submit */}
                <div className="rounded-xl border border-line p-4 space-y-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="label">Reason tag</label>
                      <div className="flex flex-wrap gap-1.5">
                        {["Will pay on date", "Job loss", "Medical", "Dispute", "Refuses", "Not found"].map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setReasonTag(tag)}
                            className={cn("chip chip-lg cursor-pointer", reasonTag === tag ? "bg-royal text-white" : "bg-surface2 text-text2")}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="label">Visit outcome</label>
                      <select className="select" value={outcome} onChange={(e) => setOutcome(e.target.value)}>
                        {["Promise", "Pays now", "Hardship", "Refuses", "Not found", "Wrong address"].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {(reasonTag === "Job loss" || reasonTag === "Medical") && (
                    <div className="flex items-start gap-2 rounded-lg bg-gold-bg px-3 py-2 text-[11.5px] text-text2">
                      <HeartHandshake size={14} className="mt-0.5 shrink-0 text-gold" />
                      <span><b className="text-text1">Hardship flag triggered:</b> Pressure messaging pauses automatically and case routes to L2 relief review.</span>
                    </div>
                  )}

                  {!canCompleteVisit && (
                    <div className="flex items-center gap-2 rounded-lg bg-surface2 px-3 py-2 text-[11px] text-text2">
                      <ShieldAlert size={13} className="text-gold shrink-0" />
                      Complete visit unlocks once GPS check-in, borrower consent, and visit photo are captured.
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button type="button" className="btn btn-primary" disabled={!canCompleteVisit} onClick={submitVisit}>
                      <Check size={14} /> {online ? "Submit visit evidence pack" : "Queue visit offline"}
                    </button>
                    <span className="text-[11px] text-text3">Sends directly to Manager Visit Review</span>
                  </div>
                </div>
              </div>
            )}

            {workTab === "brief" && (
              <div className="mt-5 space-y-4">
                <div className="rounded-xl bg-surface2 p-4 text-[13px] leading-relaxed text-text1">
                  {selected.story}
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    ["Preferred language", selected.language],
                    ["Preferred time", selected.preferredTime],
                    ["Preferred place", selected.preferredPlace],
                    ["Bureau band", selected.bureauBand],
                    ["Broken promises", String(selected.brokenPromises)],
                    ["Cure deadline", dateShort(selected.cureBy)],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-lg border border-line px-3 py-2.5">
                      <div className="text-[10px] uppercase tracking-wider text-text3">{k}</div>
                      <div className="mt-0.5 text-[12.5px] font-semibold text-text1">{v}</div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-gold-bg p-3.5 text-[12px] text-text2">
                  <b className="text-text1">Region caution banner:</b> Listen first and present cure/hardship options clearly. Never discuss debt with neighbours or third parties.
                </div>
              </div>
            )}

            {workTab === "call" && (
              <div className="mt-5 space-y-4">
                <InfoNote tone="royal">
                  Calls are logged with prior recording intimation. Contact window enforced: 08:00–19:00.
                </InfoNote>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="label">Call outcome</label>
                    <select className="select" value={callOutcome} onChange={(e) => setCallOutcome(e.target.value)}>
                      <option>Reached · cure discussed</option>
                      <option>Promise made</option>
                      <option>Requested callback</option>
                      <option>Not reachable</option>
                      <option>Hardship stated</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Borrower phone</label>
                    <input className="input mono" readOnly value={selected.phone} />
                  </div>
                </div>
                <div>
                  <label className="label">Call note</label>
                  <textarea rows={3} className="textarea" value={callNote} onChange={(e) => setCallNote(e.target.value)} placeholder="Summary of conversation..." />
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    toast(`Call logged for ${selected.id} · ${callOutcome}`);
                    setCallNote("");
                  }}
                >
                  <Phone size={13} /> Save call log
                </button>
              </div>
            )}

            {workTab === "outbox" && (
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-[13px] font-bold text-text1">Submitted & queued evidence packs</div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={syncing}
                    onClick={() => {
                      setSyncing(true);
                      window.setTimeout(() => {
                        setSyncing(false);
                        toast("All queued field events synced in order");
                      }, 800);
                    }}
                  >
                    <RefreshCw size={12} className={syncing ? "animate-spin" : ""} /> Sync now
                  </button>
                </div>
                {submitted.length === 0 ? (
                  <p className="text-[12px] text-text3">No visits submitted in this session yet. Use the Visit & evidence upload tab to capture GPS, photo, and voice.</p>
                ) : (
                  <div className="space-y-2">
                    {submitted.map((v) => (
                      <div key={v.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line p-3 text-[12px]">
                        <div>
                          <div className="font-semibold text-text1">
                            {v.id} · <span className="mono text-royal">{v.caseId}</span>
                          </div>
                          <div className="text-[10.5px] text-text3">
                            {v.distance} m · {v.outcome} · {v.language} ({v.audioSeconds}s)
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={cn("tag", v.verified ? "bg-emerald-bg text-emerald" : "bg-gold-bg text-[#7a5c0e]")}>
                            {v.verified ? "GPS Verified" : "Unverified"}
                          </span>
                          <span className="tag bg-ice text-royal">{v.reviewStatus}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
