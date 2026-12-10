export type Role = "agent" | "l2" | "l1" | "exec";

export type IracClass =
  | "Standard"
  | "SMA-0"
  | "SMA-1"
  | "SMA-2"
  | "Sub-standard"
  | "Doubtful D1"
  | "Doubtful D2"
  | "Doubtful D3"
  | "Loss";

export type Tier = 1 | 2 | 3;

export type CaseStatus =
  | "Open"
  | "Active"
  | "Promise Made"
  | "Payment Pending"
  | "Paid"
  | "Closed"
  | "Disputed"
  | "Legal Handoff";

export type TimelineKind =
  | "intake"
  | "message"
  | "call"
  | "note"
  | "promise"
  | "visit"
  | "classification"
  | "dispute"
  | "payment"
  | "override"
  | "audit";

export interface TimelineEvent {
  id: string;
  kind: TimelineKind;
  title: string;
  detail: string;
  at: string;
  by: string;
  place?: string;
  amount?: number;
  ruleVersion?: string;
}

export interface Payment {
  id: string;
  amount: number;
  mode: "UPI" | "Net banking" | "Card" | "Payment link";
  status: "Paid" | "Pending" | "Confirming" | "Failed";
  source: "Borrower" | "Field agent";
  at: string;
  gatewayId: string;
}

export interface PromiseRecord {
  id: string;
  date: string;
  amount: number;
  channel: string;
  status: "Kept" | "Broken" | "Open";
  madeOn: string;
}

export interface Dispute {
  id: string;
  type: "Not my loan" | "Wrong amount" | "Already paid" | "Harassment";
  owner: string;
  ownerRole: string;
  raisedAt: string;
  dueAt: string;
  status: "Open" | "Resolved";
  bureau: boolean;
}

export interface Note {
  id: string;
  at: string;
  by: string;
  text: string;
  sentiment: "Positive" | "Neutral" | "Negative";
  reason: string;
}

export interface Visit {
  id: string;
  at: string;
  agent: string;
  distance: number;
  verified: boolean;
  transcript: string;
  language: string;
  audioSeconds: number;
  hash: string;
  outcome: string;
}

export interface ClassSnapshot {
  date: string;
  cls: IracClass;
  dpd: number;
  ruleVersion: string;
}

export interface Signal {
  label: string;
  value: string;
  source: string;
  date: string;
  tone?: "good" | "warn" | "risk";
}

export interface ConsentRecord {
  purpose: string;
  date: string;
  expiry: string;
  reference: string;
}

export interface CaseRecord {
  id: string;
  accountFull: string;
  accountLast4: string;
  name: string;
  initials: string;
  phone: string;
  city: string;
  state: string;
  pin: string;
  address: string;
  product: string;
  secured: boolean;
  guaranteed: boolean;
  tier: Tier;
  cls: IracClass;
  defaultFlag: boolean;
  overdueDays: number;
  principal: number;
  interest: number;
  penal: number;
  amountDue: number;
  score: number;
  prognosisPct: number;
  daysToNext: number;
  agentId: string;
  agentName: string;
  lastContact: string;
  nextAction: string;
  status: CaseStatus;
  language: string;
  bureauScore: number;
  bureauBand: string;
  bureauDate: string;
  bureauStale: boolean;
  internalRating: string;
  externalRating: string;
  enquiries: number;
  missedEmis: number;
  brokenPromises: number;
  sentiment: "Positive" | "Neutral" | "Negative";
  sentimentReason: string;
  cureAmount: number;
  cureBy: string;
  clearAmount: number;
  cureLabel: string;
  story: string;
  timeline: TimelineEvent[];
  payments: Payment[];
  promises: PromiseRecord[];
  disputes: Dispute[];
  notes: Note[];
  visits: Visit[];
  history: ClassSnapshot[];
  signals: Signal[];
  consent: ConsentRecord;
  doNotContact: string[];
  preferredTime: string;
  preferredPlace: string;
}

export interface Agent {
  id: string;
  name: string;
  initials: string;
  branch: string;
  city: string;
  capacity: number;
  open: number;
  resolution: number;
  conduct: number;
  verifiedVisits: number;
  promisesKept: number;
  complaints: number;
  recovery: number;
  distanceKm: number;
  pins: string[];
  buckets: IracClass[];
  trend: number[];
}

export interface Manager {
  id: string;
  name: string;
  role: Role;
  scope: string;
}

export interface ClassBucket {
  cls: IracClass;
  count: number;
  outstanding: number;
  provision: number;
}
