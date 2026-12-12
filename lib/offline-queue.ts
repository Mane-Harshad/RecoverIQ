// Offline-first PWA event queue & worklist cache for Field Agents (M6.6, M6.7, T14).
const QUEUE_KEY = 'rq_offline_visit_queue_v1';
const CACHE_KEY = 'rq_offline_worklist_v1';

export type OfflineVisitEvent = {
  case_id: string;
  client_event_id: string;
  device_time: string;
  lat: number;
  lon: number;
  consent_selfie: boolean;
  selfie_ref?: string;
  recording_intimated: boolean;
  outcome: 'completed' | 'promise' | 'hardship' | 'refuses' | 'borrower_not_available' | 'address_wrong';
  third_party_guard_ack: boolean;
  mark_paid: false;
  note_text?: string;
  note_language: 'English' | 'Hindi' | 'Marathi' | 'Kannada' | 'Telugu';
  reason_tag?: 'job_loss' | 'medical' | 'dispute' | 'will_pay_on_date' | 'refuses' | 'not_found' | 'hardship';
};

export function loadOfflineQueue(): OfflineVisitEvent[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(QUEUE_KEY);
    return raw ? (JSON.parse(raw) as OfflineVisitEvent[]) : [];
  } catch {
    return [];
  }
}

export function enqueueOfflineVisit(event: OfflineVisitEvent): OfflineVisitEvent[] {
  const next = [...loadOfflineQueue(), event];
  try {
    window.localStorage.setItem(QUEUE_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export function clearOfflineQueue() {
  try {
    window.localStorage.removeItem(QUEUE_KEY);
  } catch {}
}

export function cacheAgentWorklist(items: unknown) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify({ cached_at: new Date().toISOString(), items }));
  } catch {}
}

export function loadCachedWorklist<T>(): { cached_at: string; items: T } | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as { cached_at: string; items: T }) : null;
  } catch {
    return null;
  }
}
