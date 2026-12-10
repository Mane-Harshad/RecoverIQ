export interface AssignmentNotice {
  id: string;
  caseId: string;
  agentId: string;
  agentName: string;
  assignedBy: string;
  lane: "field" | "digitalFirst" | "selfCure";
  reason: string;
  at: string;
  readByAgent?: boolean;
}

export interface SubmittedVisit {
  id: string;
  caseId: string;
  agentId: string;
  agentName: string;
  at: string;
  lat: number;
  lng: number;
  distance: number;
  verified: boolean;
  outcome: string;
  reasonTag: string;
  transcript: string;
  originalTranscript: string;
  transcriptVersions: Array<{ at: string; by: string; text: string }>;
  language: string;
  audioSeconds: number;
  photoDataUrl?: string;
  audioDataUrl?: string;
  consent: boolean;
  intimation: boolean;
  synced: boolean;
  hash: string;
  reviewStatus: "pending" | "accepted" | "rejected" | "clarify";
  reviewReason?: string;
  reviewedBy?: string;
}

const ASSIGNMENTS_KEY = "rq-assignments-v1";
const VISITS_KEY = "rq-submitted-visits-v1";

function readList<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, data: T[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent("rq-workflow-update"));
  } catch {}
}

export function loadAssignments(): AssignmentNotice[] {
  return readList<AssignmentNotice>(ASSIGNMENTS_KEY);
}

export function addAssignment(notice: Omit<AssignmentNotice, "id" | "at">): AssignmentNotice {
  const item: AssignmentNotice = {
    ...notice,
    id: `ASN-${Date.now().toString(36).toUpperCase()}`,
    at: new Date().toISOString(),
  };
  const next = [item, ...loadAssignments()].slice(0, 40);
  writeList(ASSIGNMENTS_KEY, next);
  return item;
}

export function markAssignmentRead(id: string) {
  const next = loadAssignments().map((a) => (a.id === id ? { ...a, readByAgent: true } : a));
  writeList(ASSIGNMENTS_KEY, next);
}

export function loadSubmittedVisits(): SubmittedVisit[] {
  return readList<SubmittedVisit>(VISITS_KEY);
}

export function submitVisitEvidence(visit: SubmittedVisit) {
  const next = [visit, ...loadSubmittedVisits()].slice(0, 40);
  writeList(VISITS_KEY, next);
}

export function reviewSubmittedVisit(
  id: string,
  decision: "accept" | "reject" | "clarify",
  reason: string,
  reviewedBy: string
) {
  const map = { accept: "accepted", reject: "rejected", clarify: "clarify" } as const;
  const next = loadSubmittedVisits().map((v) =>
    v.id === id ? { ...v, reviewStatus: map[decision], reviewReason: reason, reviewedBy } : v
  );
  writeList(VISITS_KEY, next);
}
