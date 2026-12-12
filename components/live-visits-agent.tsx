'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertTriangle, Camera, CheckCircle2, CloudOff, CloudUpload, MapPin, RefreshCw, ShieldAlert } from 'lucide-react';
import { KpiCard, PageHeader } from '@/components/ui';
import {
  ApiError,
  checkInVisit,
  createNote,
  editNoteVersion,
  fetchAllCases,
  fetchRegionalSentiment,
  fetchRiskQueue,
  fetchVisits,
  reviewVisit,
  syncOfflineVisits,
  type LiveCase,
  type LiveStaff,
  type NoteItem,
  type RiskView,
  type SentimentRegion,
  type VisitItem,
} from '@/lib/live-api';
import {
  cacheAgentWorklist,
  clearOfflineQueue,
  enqueueOfflineVisit,
  loadCachedWorklist,
  loadOfflineQueue,
  type OfflineVisitEvent,
} from '@/lib/offline-queue';

const currency = (paise: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(paise / 100);
const errMsg = (e: unknown) => (e instanceof Error ? e.message : 'Request failed');

export function LiveAgentPwa({ staff }: { staff: LiveStaff }) {
  const router = useRouter();
  const [cases, setCases] = useState<LiveCase[]>([]);
  const [riskMap, setRiskMap] = useState<Map<string, RiskView>>(new Map());
  const [cautionCities, setCautionCities] = useState<SentimentRegion[]>([]);
  const [offlineMode, setOfflineMode] = useState(false);
  const [queue, setQueue] = useState<OfflineVisitEvent[]>([]);
  const [selectedCase, setSelectedCase] = useState('');
  const [lat, setLat] = useState('19.136');
  const [lon, setLon] = useState('72.827');
  const [consentSelfie, setConsentSelfie] = useState(true);
  const [selfieRef, setSelfieRef] = useState('photo://agent-selfie-demo.jpg');
  const [recordingIntimated, setRecordingIntimated] = useState(true);
  const [outcome, setOutcome] = useState<OfflineVisitEvent['outcome']>('completed');
  const [noteText, setNoteText] = useState('');
  const [noteLang, setNoteLang] = useState<OfflineVisitEvent['note_language']>('Hindi');
  const [reasonTag, setReasonTag] = useState<NonNullable<OfflineVisitEvent['reason_tag']>>('will_pay_on_date');
  const [banner, setBanner] = useState('');
  const [rev, setRev] = useState(0);

  useEffect(() => {
    setQueue(loadOfflineQueue());
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);

  const loadWorklist = useCallback(() => {
    const c = new AbortController();
    Promise.allSettled([fetchAllCases(c.signal), fetchRiskQueue(200, 0, c.signal), fetchRegionalSentiment(3, c.signal)])
      .then(([casesRes, queueRes, sentRes]) => {
        if (c.signal.aborted) return;
        if (casesRes.status === 'fulfilled') {
          setCases(casesRes.value);
          cacheAgentWorklist(casesRes.value);
          if (!selectedCase && casesRes.value.length) setSelectedCase(casesRes.value[0].id);
        } else {
          const cached = loadCachedWorklist<LiveCase[]>();
          if (cached) {
            setCases(cached.items);
            setOfflineMode(true);
            if (!selectedCase && cached.items.length) setSelectedCase(cached.items[0].id);
          } else if (casesRes.reason instanceof ApiError && casesRes.reason.status === 401) {
            router.replace('/login');
          }
        }
        if (queueRes.status === 'fulfilled') {
          const m = new Map<string, RiskView>();
          for (const item of queueRes.value.items) m.set(item.case_id, item);
          setRiskMap(m);
        }
        if (sentRes.status === 'fulfilled') {
          setCautionCities(sentRes.value.items.filter((x) => x.caution_banner));
        }
      });
    return () => c.abort();
  }, [router, selectedCase]);

  useEffect(() => {
    return loadWorklist();
  }, [loadWorklist, rev]);

  async function handleSubmitVisit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedCase) return;
    const payload: OfflineVisitEvent = {
      case_id: selectedCase,
      client_event_id: `pwa-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      device_time: new Date().toISOString(),
      lat: Number(lat),
      lon: Number(lon),
      consent_selfie: consentSelfie,
      selfie_ref: consentSelfie ? selfieRef : undefined,
      recording_intimated: recordingIntimated,
      outcome,
      third_party_guard_ack: true,
      mark_paid: false,
      note_text: noteText.trim() || undefined,
      note_language: noteLang,
      reason_tag: reasonTag,
    };

    if (offlineMode) {
      setQueue(enqueueOfflineVisit(payload));
      setNoteText('');
      setBanner('Offline mode: visit check-in queued locally with unique client_event_id (never marked Paid offline).');
      return;
    }

    try {
      const res = await checkInVisit(payload);
      setNoteText('');
      setBanner(`Visit recorded (${res.geofence_verified}, ${res.distance_km ?? '—'} km). Evidence hash: ${res.evidence_hash.slice(0, 12)}…`);
    } catch (ex) {
      setBanner(errMsg(ex));
    }
  }

  return (
    <div className="fade-up space-y-4">
      <PageHeader
        eyebrow={`Agent PWA · ${staff.username}`}
        title="Field worklist & offline check-in"
        subtitle="GPS-stamped visits, consent-only selfies (no biometrics), multilingual notes, and idempotent offline sync."
        actions={
          <>
            <button
              type="button"
              className={offlineMode ? 'btn btn-primary' : 'btn btn-secondary'}
              onClick={() => setOfflineMode((v) => !v)}
            >
              <CloudOff size={14} /> {offlineMode ? 'Simulated Offline: ON' : 'Simulate Offline'}
            </button>
            {queue.length > 0 && !offlineMode && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={async () => {
                  try {
                    const res = await syncOfflineVisits(queue);
                    clearOfflineQueue();
                    setQueue([]);
                    setBanner(`Synced ${res.synced} offline visit(s); ${res.duplicates_ignored} duplicate(s) ignored.`);
                  } catch (ex) {
                    setBanner(errMsg(ex));
                  }
                }}
              >
                <CloudUpload size={14} /> Sync {queue.length} queued
              </button>
            )}
            <button className="btn btn-secondary" onClick={() => setRev((v) => v + 1)}>
              <RefreshCw size={14} /> Refresh
            </button>
          </>
        }
      />

      {cautionCities.length > 0 && (
        <div className="card p-3 text-[12.5px] flex items-center gap-2">
          <AlertTriangle size={16} />
          <span>
            <b>Region caution banner:</b> Elevated negative sentiment in{' '}
            {cautionCities.map((c) => `${c.city} (${c.state})`).join(', ')}. Use empathetic talking points; never used against borrower scores.
          </span>
        </div>
      )}

      {banner && (
        <div role="status" className="card p-3 text-[12.5px] font-semibold">
          {banner}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card p-4 space-y-3">
          <h2 className="font-bold text-[14px]">Assigned worklist ({cases.length})</h2>
          <div className="divide-y divide-line text-[12px]">
            {cases.map((c) => {
              const r = riskMap.get(c.id);
              return (
                <div key={c.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <Link href={'/cases/' + encodeURIComponent(c.id)} className="font-semibold text-royal">
                      {c.account_no}
                    </Link>
                    <div className="text-[11px] text-text3">
                      {c.irac?.current_class ?? '—'} · {c.irac?.overdue_days ?? '—'} DPD ·{' '}
                      {c.irac ? currency(c.irac.arrears_paise) : '—'} · PIN {c.profile?.pin_code ?? '—'}
                    </div>
                  </div>
                  <div className="text-right">
                    {r && <div className="font-bold">T{r.effective_tier} · {r.effective_score}</div>}
                    <button type="button" className="btn btn-secondary mt-1" onClick={() => setSelectedCase(c.id)}>
                      Select
                    </button>
                  </div>
                </div>
              );
            })}
            {!cases.length && <p className="text-text3 py-4">No cases currently assigned to your worklist.</p>}
          </div>
        </section>

        <section className="card p-4 space-y-3">
          <h2 className="font-bold text-[14px] flex items-center gap-1.5">
            <MapPin size={15} className="text-royal" /> Field visit check-in ({queue.length} queued)
          </h2>
          <form onSubmit={handleSubmitVisit} className="space-y-2.5 text-[12px]">
            <label className="block">
              <span className="text-text3 block mb-1">Case</span>
              <select className="select w-full" value={selectedCase} onChange={(e) => setSelectedCase(e.target.value)} required>
                {cases.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.account_no} · {c.irac?.current_class ?? '—'}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <label>
                <span className="text-text3 block mb-1">GPS Latitude</span>
                <input className="input w-full" value={lat} onChange={(e) => setLat(e.target.value)} required />
              </label>
              <label>
                <span className="text-text3 block mb-1">GPS Longitude</span>
                <input className="input w-full" value={lon} onChange={(e) => setLon(e.target.value)} required />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label>
                <span className="text-text3 block mb-1">Outcome</span>
                <select className="select w-full" value={outcome} onChange={(e) => setOutcome(e.target.value as typeof outcome)}>
                  <option value="completed">Completed</option>
                  <option value="promise">Promise given</option>
                  <option value="hardship">Hardship reported</option>
                  <option value="refuses">Refuses to pay</option>
                  <option value="borrower_not_available">Borrower not available (no 3rd-party disclosure)</option>
                  <option value="address_wrong">Address wrong</option>
                </select>
              </label>
              <label>
                <span className="text-text3 block mb-1">Note language</span>
                <select className="select w-full" value={noteLang} onChange={(e) => setNoteLang(e.target.value as typeof noteLang)}>
                  {['English', 'Hindi', 'Marathi', 'Kannada', 'Telugu'].map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="inline-flex items-center gap-1.5">
                <input type="checkbox" checked={consentSelfie} onChange={(e) => setConsentSelfie(e.target.checked)} />
                <Camera size={12} /> Selfie consent (photo only)
              </label>
              <label className="inline-flex items-center gap-1.5">
                <input type="checkbox" checked={recordingIntimated} onChange={(e) => setRecordingIntimated(e.target.checked)} />
                Recording intimation given
              </label>
            </div>
            <label className="block">
              <span className="text-text3 block mb-1">Reason tag & borrower note</span>
              <div className="flex gap-2">
                <select className="select" value={reasonTag} onChange={(e) => setReasonTag(e.target.value as typeof reasonTag)}>
                  <option value="will_pay_on_date">Will pay on date</option>
                  <option value="job_loss">Job loss</option>
                  <option value="medical">Medical</option>
                  <option value="hardship">Hardship</option>
                  <option value="dispute">Dispute</option>
                  <option value="refuses">Refuses</option>
                  <option value="not_found">Not found</option>
                </select>
                <input
                  className="input flex-1"
                  placeholder="Borrower statement in their words"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                />
              </div>
            </label>
            <button disabled={!selectedCase} className="btn btn-primary">
              {offlineMode ? 'Queue visit offline' : 'Submit GPS check-in'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}

export function LiveVisits({ staff }: { staff: LiveStaff }) {
  const router = useRouter();
  const [visits, setVisits] = useState<VisitItem[]>([]);
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [unverifiedOnly, setUnverifiedOnly] = useState(false);
  const [notice, setNotice] = useState('');
  const [rev, setRev] = useState(0);

  const reload = useCallback(() => setRev((v) => v + 1), []);

  useEffect(() => {
    const c = new AbortController();
    fetchVisits(unverifiedOnly, c.signal)
      .then((res) => {
        if (!c.signal.aborted) {
          setVisits(res.items);
          setNotes(res.notes);
        }
      })
      .catch((e) => {
        if (!c.signal.aborted && e instanceof ApiError && e.status === 401) router.replace('/login');
      });
    return () => c.abort();
  }, [unverifiedOnly, rev, router]);

  return (
    <div className="fade-up space-y-4">
      <PageHeader
        eyebrow={`Field Evidence · ${staff.role.toUpperCase()}`}
        title="Visit verification & borrower notes"
        subtitle="Review GPS geofence radius checks (unverified vs verified), photo-only selfies, and immutable voice/typed note versions."
        actions={
          <>
            <button
              type="button"
              className={unverifiedOnly ? 'btn btn-primary' : 'btn btn-secondary'}
              onClick={() => setUnverifiedOnly((v) => !v)}
            >
              <ShieldAlert size={14} /> {unverifiedOnly ? 'Showing Unverified Only' : 'Filter Unverified'}
            </button>
            <button className="btn btn-secondary" onClick={reload}>
              <RefreshCw size={14} /> Refresh
            </button>
          </>
        }
      />

      {notice && <div role="status" className="card p-3 text-[12.5px] font-semibold">{notice}</div>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiCard label="Total visits" value={String(visits.length)} />
        <KpiCard label="Verified geofence" value={String(visits.filter((v) => v.geofence_verified === 'verified').length)} />
        <KpiCard label="Unverified (out of radius)" value={String(visits.filter((v) => v.geofence_verified === 'unverified').length)} tone="gold" />
        <KpiCard label="Immutable borrower notes" value={String(notes.length)} />
      </div>

      <section className="card overflow-hidden">
        <div className="border-b border-line p-3 font-bold text-[14px]">Visit evidence packs</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-surface2 text-text3">
              <tr>
                <th className="p-3">Account</th>
                <th className="p-3">Agent</th>
                <th className="p-3">Geofence / Distance</th>
                <th className="p-3">Outcome</th>
                <th className="p-3">Review status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {visits.map((v) => (
                <tr key={v.id} className="border-t border-line">
                  <td className="p-3 font-semibold">{v.account_no ?? v.case_id.slice(0, 8)}</td>
                  <td className="p-3">{v.agent_id}</td>
                  <td className="p-3">
                    <b className={v.geofence_verified === 'unverified' ? 'text-red-600' : ''}>{v.geofence_verified}</b>{' '}
                    ({v.distance_km ?? '—'} km)
                  </td>
                  <td className="p-3">{v.outcome}</td>
                  <td className="p-3">{v.review_status}</td>
                  <td className="p-3 flex gap-1.5">
                    {v.review_status === 'pending' && (
                      <>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={async () => {
                            await reviewVisit(v.id, { review_status: 'approved', review_note: 'Approved by manager' });
                            setNotice('Visit approved.');
                            reload();
                          }}
                        >
                          <CheckCircle2 size={12} /> Approve
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={async () => {
                            await reviewVisit(v.id, { review_status: 'rejected', review_note: 'Location discrepancy' });
                            setNotice('Visit flagged/rejected.');
                            reload();
                          }}
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!visits.length && <p className="p-6 text-center text-text3">No visits recorded yet.</p>}
        </div>
      </section>

      <section className="card p-4">
        <h2 className="font-bold text-[14px] mb-2">Borrower notes & immutable edit history</h2>
        <div className="divide-y divide-line text-[12px]">
          {notes.map((n) => (
            <div key={n.id} className="py-2.5 space-y-1">
              <div className="font-semibold">
                {n.language} · {n.reason_tag} · Sentiment: <b>{n.sentiment}</b>
              </div>
              <div>Original: {n.original_text}</div>
              {n.versions.map((ver) => (
                <div key={ver.version} className="text-[11px] text-text3">
                  v{ver.version}: {ver.edited_text} ({ver.edit_reason})
                </div>
              ))}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={async () => {
                  await editNoteVersion(n.id, {
                    edited_text: n.original_text + ' [Manager clarified]',
                    edit_reason: 'Manager review clarification',
                  });
                  setNotice('Appended new note version (original preserved).');
                  reload();
                }}
              >
                Append version
              </button>
            </div>
          ))}
          {!notes.length && <p className="text-[12px] text-text3">No borrower notes recorded yet.</p>}
        </div>
      </section>
    </div>
  );
}
