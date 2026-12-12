export const LIVE_MODE = process.env.NEXT_PUBLIC_RECOVERIQ_MODE !== 'prototype';

export type StaffRoleCode = 'agent' | 'l2' | 'l1' | 'executive';

export type LiveStaff = {
  id: string;
  username: string;
  role: StaffRoleCode;
  portfolio_id: string;
  region: string | null;
  branch: string | null;
};

export type Snapshot = {
  as_of_date: string;
  overdue_days: number;
  current_class: string;
  arrears_paise: number;
  default_flag: boolean;
  rule_version: string;
  npa_since?: string | null;
  doubtful_since?: string | null;
  age_basis?: string | null;
  provision_estimate_paise?: number | null;
  interest_suspense_estimate_paise?: number | null;
  estimate_status?: string | null;
};

export type LiveCase = {
  id: string;
  account_no: string;
  product_type: string;
  is_secured: boolean;
  guarantee_flag: boolean;
  status: string;
  region: string;
  branch: string;
  assigned_agent_id: string | null;
  irac: Snapshot | null;
  profile: { city: string; pin_code?: string; state?: string; language?: string } | null;
};

export type AuditEvent = {
  id: string;
  sequence: number;
  case_id: string | null;
  actor_id: string;
  type: string;
  timestamp: string;
  rule_version: string;
  hash: string;
};

export type RiskReason = {
  factor: string;
  reason: string;
  contribution_hundredths: number;
  subscore?: number;
  weight?: number;
};

export type RiskFactor = {
  factor: string;
  subscore: number;
  weight: number;
  contribution_hundredths: number;
  reason: string;
};

export type RiskOverrideRecord = {
  id: string;
  assessment_id: string;
  action: 'set' | 'clear';
  score: number | null;
  tier: number | null;
  created_at: string;
  reason?: string;
  actor_id?: string;
  baseline_token?: string;
};

export type RiskView = {
  case_id: string;
  snapshot_id: string;
  overdue_days: number;
  model_version: string;
  score: number;
  score_hundredths: number;
  tier: number;
  effective_score: number;
  effective_score_hundredths: number;
  effective_tier: number;
  suggested_channel: string;
  effective_suggested_channel: string;
  override_status: 'none' | 'active' | 'stale' | 'cleared';
  override: RiskOverrideRecord | null;
  baseline_token?: string;
  latest_override_id?: string | null;
  factors?: RiskFactor[];
  reasons: RiskReason[];
  missing_inputs: string[];
  provisional: boolean;
  overrides: string[];
  signal_status: string;
  action_enabled: boolean;
  source: string;
  irac_class: string;
  as_of_date: string;
  assessment_id?: string;
  unchanged?: boolean;
};

export type WhatIfResult = {
  case_id: string;
  factor: string;
  original_subscore: number;
  hypothetical_subscore: number;
  weight: number;
  original_score: number;
  original_score_hundredths: number;
  original_tier: number;
  hypothetical_score: number;
  hypothetical_score_hundredths: number;
  hypothetical_tier: number;
  delta_hundredths: number;
  suggested_channel: string;
  overrides: string[];
  persisted: boolean;
};

export type RiskQueueResponse = {
  items: RiskView[];
  total: number;
  unavailable: number;
  limit: number;
  offset: number;
  source: string;
  action_enabled: boolean;
};

export type PrognosisView = {
  already_npa: boolean;
  current_class: string;
  next_class: string | null;
  days_to_next_class: number | null;
  within_15_days: boolean;
  probability_15d: number | null;
  roll_risk_percent: number;
  factors: string[];
  summary: string;
};

export type CureSplit = {
  principal_paise: number;
  interest_paise: number;
  penal_paise: number;
};

export type CureLadderView = {
  as_of_date: string;
  current_class: string;
  to_standard_paise: number;
  to_standard_split: CureSplit;
  avoid_next_class: {
    target_class_to_avoid: string;
    stay_in_class: string;
    amount_paise: number;
    cure_by_date: string;
    split: CureSplit;
  } | null;
  steps: Array<{
    goal: string;
    amount_paise: number;
    due_by_date: string;
    split: CureSplit;
  }>;
  summary: string;
};

export type NextBestActionView = {
  recommended_action: string;
  channel: string;
  tone: string;
  language: string;
  best_time_window: string;
  reason: string;
  compliance_notes: string[];
  action_enabled: boolean;
};

export type GuidanceView = {
  case_id: string;
  as_of_date: string;
  model_version: string;
  effective_score: number;
  effective_tier: number;
  prognosis: PrognosisView;
  cure_ladder: CureLadderView;
  next_best_action: NextBestActionView;
  action_enabled: boolean;
};

export type CreditView = {
  case_id: string;
  status: string;
  source: string | null;
  observed_on?: string;
  as_of_date?: string;
  provenance?: string;
  bureau?: { band: string | null; status: string; observed_on: string | null; score?: number | null };
  alerts: string[];
  enquiries_90d?: number | null;
  ratings?: { internal: string | null; external: string | null; scale: string };
  statement_summary?: Record<string, unknown> | null;
  statement_signals?: Record<string, unknown>;
};

export type ContactView = {
  contact: {
    name: string;
    phone: string;
    address?: string;
    city?: string | null;
    pin_code?: string | null;
  } | null;
};

export type PreferencesView = {
  preferences: {
    language: string;
    window_start: string | null;
    window_end: string | null;
    preferred_place: string | null;
    blocked_channels: string[];
    updated_at: string;
    timezone: string;
  } | null;
};

export type ConsentsView = {
  current: Record<
    string,
    { id: string; granted: boolean; active: boolean; recorded_at: string; expires_at: string | null }
  >;
  history_count: number;
};

export type StaffAgent = {
  id: string;
  username: string;
  region: string | null;
  branch: string | null;
};

export type ProvisionEstimateView = {
  as_of_date: string;
  estimate_paise: number | null;
  estimated_cases: number;
  missing_cases: number;
  complete: boolean;
  by_class_paise: Record<string, number>;
  basis: string;
};

export type AgentProfileView = {
  staff_id: string;
  username: string;
  branch: string;
  pin_codes: string[];
  eligible_classes: string[];
  max_open_cases: number;
  open_cases: number;
  utilization_percent: number;
  at_capacity: boolean;
  over_capacity: boolean;
  available: boolean;
  base_lat: number | null;
  base_lon: number | null;
  resolution_rate_bps: number;
};

export type AllocationCaseRow = {
  case_id: string;
  account_no: string;
  branch: string;
  region: string;
  product_type: string;
  status: string;
  current_class: string | null;
  overdue_days: number | null;
  pin_code: string | null;
  effective_score: number | null;
  effective_tier: number | null;
  channel: string;
  requires_field_agent: boolean;
  channel_reason: string;
  assigned_agent_id: string | null;
  allocation_mode: string | null;
  allocation_reason: string | null;
  distance_km: number | null;
};

export type AllocationOverview = {
  team_summary: {
    total_agents: number;
    available_agents: number;
    total_open_cases: number;
    total_capacity: number;
    over_capacity_agents: number;
    unassigned_field_cases: number;
    warnings: string[];
  };
  channel_counts: Record<string, number>;
  agents: AgentProfileView[];
  cases: AllocationCaseRow[];
};

export type CaseAllocationRecord = {
  id: string;
  case_id: string;
  channel: string;
  allocation_mode: string;
  agent_id: string | null;
  previous_agent_id: string | null;
  reason: string;
  distance_km: number | null;
  actor_id: string;
  created_at: string;
  event_sequence: number;
};

export type CommunicationLogItem = {
  id: string;
  case_id: string;
  channel: 'sms' | 'whatsapp' | 'email' | 'call' | 'visit';
  template_stage: string;
  language: string;
  status: string;
  block_reason: string | null;
  message_preview: string;
  attempted_at_ist: string;
  actor_id: string;
  event_sequence: number;
};

export type CommunicationBudget = {
  used_today: number;
  daily_cap: number;
  used_month: number;
  monthly_cap: number;
};

export type BorrowerSessionView = {
  valid: boolean;
  otp_verified: boolean;
  lender_name: string;
  masked_account: string;
  language: string;
  product_type?: string;
  status?: string;
  current_class?: string | null;
  overdue_days?: number;
  amount_split?: {
    principal_paise: number;
    interest_paise: number;
    penal_paise: number;
    total_paise: number;
  };
  cure_ladder?: CureLadderView | null;
  actions?: Array<{
    id: string;
    action_type: string;
    amount_paise: number | null;
    target_date: string | null;
    reason_or_note: string | null;
    status: string;
    created_at: string;
  }>;
};

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function liveRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch('/api/recoveriq' + path, { ...options, cache: 'no-store', credentials: 'same-origin' });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const j = await response.json();
      if (typeof j.detail === 'string') message = j.detail;
    } catch {}
    throw new ApiError(response.status, message);
  }
  return response.json() as Promise<T>;
}

const jsonInit = (method: 'POST' | 'PUT', body?: unknown): RequestInit => ({
  method,
  headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
  body: body !== undefined ? JSON.stringify(body) : undefined,
});

export const liveLogin = (username: string, password: string) =>
  liveRequest<{ role: LiveStaff['role'] }>('/auth/login', jsonInit('POST', { username, password }));
export const liveMe = () => liveRequest<LiveStaff>('/auth/me');
export const liveLogout = () => liveRequest('/auth/logout', { method: 'POST' });

export async function fetchAllCases(signal?: AbortSignal) {
  const all: LiveCase[] = [];
  const limit = 200;
  for (let offset = 0; ; offset += limit) {
    const page = await liveRequest<{ items: LiveCase[] }>(`/cases?limit=${limit}&offset=${offset}`, { signal });
    all.push(...page.items);
    if (page.items.length < limit) return all;
  }
}

export const fetchRiskQueue = (limit = 200, offset = 0, signal?: AbortSignal) =>
  liveRequest<RiskQueueResponse>(`/risk/queue?limit=${limit}&offset=${offset}`, { signal });
export const fetchCaseRisk = (id: string, signal?: AbortSignal) =>
  liveRequest<RiskView>(`/cases/${encodeURIComponent(id)}/risk`, { signal });
export const assessCaseRisk = (id: string) =>
  liveRequest<RiskView>(`/cases/${encodeURIComponent(id)}/risk/assess`, { method: 'POST' });
export const whatIfCaseRisk = (id: string, body: { factor: string; subscore?: number; bureau_score?: number }) =>
  liveRequest<WhatIfResult>(`/cases/${encodeURIComponent(id)}/risk/what-if`, jsonInit('POST', body));
export const overrideCaseRisk = (
  id: string,
  body: {
    action: 'set' | 'clear';
    baseline_token: string;
    expected_override_id: string | null;
    score?: number | null;
    tier?: number | null;
    reason: string;
  },
) => liveRequest<RiskView>(`/cases/${encodeURIComponent(id)}/risk/override`, jsonInit('POST', body));
export const fetchCaseOverrides = (id: string, signal?: AbortSignal) =>
  liveRequest<{ items: RiskOverrideRecord[] }>(`/cases/${encodeURIComponent(id)}/risk/overrides`, { signal });
export const fetchCaseRiskHistory = (id: string, signal?: AbortSignal) =>
  liveRequest<{ items: Array<RiskView & { created_at: string }> }>(`/cases/${encodeURIComponent(id)}/risk/history`, { signal });
export const fetchCaseGuidance = (id: string, signal?: AbortSignal) =>
  liveRequest<GuidanceView>(`/cases/${encodeURIComponent(id)}/risk/guidance`, { signal });
export const saveCaseSignals = (id: string, body: Record<string, unknown>) =>
  liveRequest<{ case_id: string; status: string }>(`/cases/${encodeURIComponent(id)}/risk/signals`, jsonInit('PUT', body));

export const fetchCaseCredit = (id: string, signal?: AbortSignal) =>
  liveRequest<CreditView>(`/cases/${encodeURIComponent(id)}/credit`, { signal });
export const importCaseCredit = (id: string, body: unknown) =>
  liveRequest<{ case_id: string; status: string }>(`/cases/${encodeURIComponent(id)}/credit/import`, jsonInit('PUT', body));

export const fetchCaseContact = (id: string, signal?: AbortSignal) =>
  liveRequest<ContactView>(`/cases/${encodeURIComponent(id)}/contact`, { signal });
export const saveCaseContact = (id: string, body: { name: string; phone: string; address: string }) =>
  liveRequest<{ status: string }>(`/cases/${encodeURIComponent(id)}/contact`, jsonInit('PUT', body));

export const fetchCasePreferences = (id: string, signal?: AbortSignal) =>
  liveRequest<PreferencesView>(`/cases/${encodeURIComponent(id)}/preferences`, { signal });
export const saveCasePreferences = (
  id: string,
  body: {
    language: string;
    window_start: string | null;
    window_end: string | null;
    preferred_place: string | null;
    blocked_channels: string[];
  },
) => liveRequest<{ status: string }>(`/cases/${encodeURIComponent(id)}/preferences`, jsonInit('PUT', body));

export const fetchCaseConsents = (id: string, signal?: AbortSignal) =>
  liveRequest<ConsentsView>(`/cases/${encodeURIComponent(id)}/consents`, { signal });
export const recordCaseConsent = (
  id: string,
  body: { purpose: string; granted: boolean; expires_at?: string | null },
) => liveRequest<{ id: string; status: string }>(`/cases/${encodeURIComponent(id)}/consents`, jsonInit('POST', body));

export const fetchStaffAgents = (signal?: AbortSignal) =>
  liveRequest<{ items: StaffAgent[] }>('/staff/agents', { signal });
export const assignCaseAgent = (id: string, agent_id: string) =>
  liveRequest<{ case_id: string; assigned_agent_id: string }>(`/cases/${encodeURIComponent(id)}/assign`, jsonInit('POST', { agent_id }));

export const fetchProvisionEstimate = (signal?: AbortSignal) =>
  liveRequest<ProvisionEstimateView>('/portfolio/provision-estimate', { signal });
export const saveIracFinancialInput = (id: string, body: Record<string, unknown>) =>
  liveRequest<{ case_id: string; as_of_date: string; status: string }>(`/cases/${encodeURIComponent(id)}/irac-financial-input`, jsonInit('PUT', body));
export const runDayEndJob = () =>
  liveRequest<{ cases_checked: number; as_of_date: string; already_completed: boolean }>('/jobs/day-end/run', { method: 'POST' });

export const fetchAllocationOverview = (signal?: AbortSignal) =>
  liveRequest<AllocationOverview>('/allocation/overview', { signal });
export const updateAgentProfile = (
  agentId: string,
  body: {
    pin_codes: string[];
    eligible_classes: string[];
    max_open_cases: number;
    available: boolean;
    base_lat?: number | null;
    base_lon?: number | null;
    resolution_rate_bps: number;
  },
) => liveRequest<AgentProfileView>(`/allocation/agents/${encodeURIComponent(agentId)}`, jsonInit('PUT', body));
export const runAutoAllocation = (body: { digital_escalation_days: number; digital_days_elapsed: number }) =>
  liveRequest<{
    allocated_count: number;
    skipped_count: number;
    digital_count: number;
    paused_or_no_action_count: number;
    allocated: Array<{ case_id: string; agent_id: string; channel: string; reason: string }>;
    skipped: Array<{ case_id: string; channel: string; reason: string }>;
  }>('/allocation/run', jsonInit('POST', body));
export const rebalanceAllocations = () =>
  liveRequest<{ reassigned_count: number; skipped_count: number }>('/allocation/rebalance', { method: 'POST' });
export const reassignCaseAgent = (
  caseId: string,
  body: { agent_id: string; reason: string; allow_over_capacity?: boolean },
) =>
  liveRequest<{ case_id: string; assigned_agent_id: string; reason: string }>(
    `/cases/${encodeURIComponent(caseId)}/reassign`,
    jsonInit('POST', body),
  );
export const fetchCaseAllocations = (caseId: string, signal?: AbortSignal) =>
  liveRequest<{ items: CaseAllocationRecord[] }>(`/cases/${encodeURIComponent(caseId)}/allocations`, { signal });

export const fetchCommunications = (limit = 100, signal?: AbortSignal) =>
  liveRequest<{ items: CommunicationLogItem[]; counts: Record<string, number> }>(`/communications?limit=${limit}`, { signal });
export const fetchCaseCommunications = (caseId: string, signal?: AbortSignal) =>
  liveRequest<{ items: CommunicationLogItem[]; budget: CommunicationBudget }>(`/cases/${encodeURIComponent(caseId)}/communications`, { signal });
export const sendCaseNudge = (
  caseId: string,
  body: { channel: 'sms' | 'whatsapp' | 'email'; template_stage?: string; language?: string; simulated_ist_time?: string },
) =>
  liveRequest<{ allowed: boolean; status: string; log: CommunicationLogItem; borrower_link_path?: string; budget?: CommunicationBudget }>(
    `/cases/${encodeURIComponent(caseId)}/nudges/send`,
    jsonInit('POST', body),
  );
export const trackCommunication = (logId: string, status: 'delivered' | 'opened' | 'clicked' | 'paid') =>
  liveRequest<CommunicationLogItem>(`/communications/${encodeURIComponent(logId)}/track`, jsonInit('POST', { status }));

export const fetchBorrowerSession = (token: string, borrowerSession?: string, signal?: AbortSignal) =>
  liveRequest<BorrowerSessionView>(`/borrower/session/${encodeURIComponent(token)}`, {
    signal,
    headers: borrowerSession ? { 'X-Borrower-Session': borrowerSession } : undefined,
  });
export const requestBorrowerOtp = (token: string) =>
  liveRequest<{ sent: boolean; expires_in_seconds: number; demo_otp: string }>(`/borrower/session/${encodeURIComponent(token)}/request-otp`, {
    method: 'POST',
  });
export const verifyBorrowerOtp = (token: string, otp: string) =>
  liveRequest<{ verified: boolean; borrower_session: string }>(`/borrower/session/${encodeURIComponent(token)}/verify-otp`, jsonInit('POST', { otp }));
export const submitBorrowerAction = (
  token: string,
  borrowerSession: string,
  body: { action_type: 'promise' | 'callback' | 'dispute' | 'payment_intent'; amount_paise?: number; target_date?: string; reason_or_note?: string },
) =>
  liveRequest<{ id: string; action_type: string; status: string; case_status: string }>(
    `/borrower/session/${encodeURIComponent(token)}/action`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Borrower-Session': borrowerSession },
      body: JSON.stringify(body),
    },
  );

// --- Milestone 5 & 6: Payments, Promises, Disputes & Hardship ---
export type PaymentItem = {
  id: string;
  case_id: string;
  account_no: string | null;
  idempotency_key: string;
  gateway_payment_id: string | null;
  amount_paise: number;
  mode: string;
  status: string;
  receipt_no: string | null;
  settlement_status: string;
  settled_paise: number | null;
  created_by: string;
  created_at: string;
  confirmed_at: string | null;
  qr_payload?: string;
};

export type PromiseItem = {
  id: string;
  case_id: string;
  account_no: string | null;
  amount_paise: number;
  due_date: string;
  channel: string;
  status: string;
  escalated_task_id: string | null;
  actor_id: string;
  created_at: string;
  resolved_at: string | null;
};

export type DisputeItem = {
  id: string;
  case_id: string;
  account_no: string | null;
  dispute_type: string;
  description: string;
  attachment_ref: string | null;
  owner_role: string;
  sla_due_date: string;
  lender_sla_due_date: string | null;
  status: string;
  resolution_note: string | null;
  created_by: string;
  created_at: string;
  resolved_at: string | null;
};

export const fetchPayments = (signal?: AbortSignal) =>
  liveRequest<{ items: PaymentItem[]; summary: { total_confirmed_paise: number; pending_count: number; mismatch_count: number } }>('/payments', { signal });
export const initiatePayment = (caseId: string, body: { amount_paise: number; mode: string; idempotency_key?: string }) =>
  liveRequest<PaymentItem>(`/cases/${encodeURIComponent(caseId)}/payments/initiate`, jsonInit('POST', body));
export const sandboxConfirmPayment = (body: { payment_id: string; status: 'paid' | 'failed' | 'refunded'; gateway_payment_id?: string; settled_paise?: number }) =>
  liveRequest<{ id: string; status: string; idempotent_replay: boolean; posted: boolean; case_status: string; current_class?: string; receipt_no?: string }>(
    '/payments/sandbox-confirm',
    jsonInit('POST', body),
  );
export const refuseDirectMarkPaid = (caseId: string) =>
  liveRequest(`/cases/${encodeURIComponent(caseId)}/payments/mark-paid-direct`, { method: 'POST' });
export const reconcileCashPayment = (paymentId: string, receipt_ref: string) =>
  liveRequest(`/payments/${encodeURIComponent(paymentId)}/cash-reconcile`, jsonInit('POST', { receipt_ref }));

export const fetchPromises = (signal?: AbortSignal) => liveRequest<{ items: PromiseItem[] }>('/promises', { signal });
export const createPromise = (caseId: string, body: { amount_paise: number; due_date: string; channel: string }) =>
  liveRequest<PromiseItem>(`/cases/${encodeURIComponent(caseId)}/promises`, jsonInit('POST', body));
export const evaluatePromisesDayEnd = () =>
  liveRequest<{ evaluated_as_of: string; marked_broken: number; escalated: number }>('/promises/evaluate-day-end', { method: 'POST' });

export const fetchDisputes = (signal?: AbortSignal) => liveRequest<{ items: DisputeItem[] }>('/disputes', { signal });
export const createDispute = (caseId: string, body: { dispute_type: string; description: string; attachment_ref?: string }) =>
  liveRequest<DisputeItem>(`/cases/${encodeURIComponent(caseId)}/disputes`, jsonInit('POST', body));
export const resolveDispute = (disputeId: string, body: { resolution_note: string; restore_status?: 'Open' | 'Closed' }) =>
  liveRequest<DisputeItem>(`/disputes/${encodeURIComponent(disputeId)}/resolve`, jsonInit('POST', body));
export const flagHardship = (caseId: string, reason: string) =>
  liveRequest<{ case_id: string; hardship_flagged: boolean }>(`/cases/${encodeURIComponent(caseId)}/hardship`, jsonInit('POST', { reason }));

// --- Milestone 7: Field Visits & Offline Sync ---
export type VisitItem = {
  id: string;
  case_id: string;
  account_no: string | null;
  agent_id: string;
  client_event_id: string;
  device_time: string;
  server_time: string;
  lat: number;
  lon: number;
  distance_km: number | null;
  geofence_verified: 'verified' | 'unverified';
  consent_selfie: boolean;
  selfie_ref: string | null;
  biometric_template_created: boolean;
  recording_intimated: boolean;
  outcome: string;
  review_status: string;
  review_note: string | null;
  evidence_hash: string;
  created_at: string;
};

export type NoteItem = {
  id: string;
  case_id: string;
  visit_id: string | null;
  author_id: string;
  language: string;
  original_text: string;
  audio_ref: string | null;
  original_transcript: string | null;
  translated_text: string | null;
  reason_tag: string;
  sentiment: string;
  created_at: string;
  versions: Array<{ version: number; edited_text: string; editor_id: string; edit_reason: string; created_at: string }>;
};

export const fetchVisits = (unverifiedOnly = false, signal?: AbortSignal) =>
  liveRequest<{ items: VisitItem[]; notes: NoteItem[] }>(`/visits?unverified_only=${unverifiedOnly}`, { signal });
export const checkInVisit = (body: Record<string, unknown>) =>
  liveRequest<VisitItem & { duplicate_ignored: boolean }>('/visits/check-in', jsonInit('POST', body));
export const syncOfflineVisits = (events: unknown[]) =>
  liveRequest<{ synced: number; duplicates_ignored: number; items: VisitItem[] }>('/visits/sync', jsonInit('POST', { events }));
export const reviewVisit = (visitId: string, body: { review_status: 'approved' | 'rejected'; review_note: string }) =>
  liveRequest<VisitItem>(`/visits/${encodeURIComponent(visitId)}/review`, jsonInit('POST', body));
export const createNote = (caseId: string, body: Record<string, unknown>) =>
  liveRequest<NoteItem>(`/cases/${encodeURIComponent(caseId)}/notes`, jsonInit('POST', body));
export const editNoteVersion = (noteId: string, body: { edited_text: string; edit_reason: string }) =>
  liveRequest<NoteItem>(`/notes/${encodeURIComponent(noteId)}/edit`, jsonInit('POST', body));

// --- Milestones 8-10: Analytics, Sentiment, Leaderboard, Governance & Simulation ---
export type DashboardAnalytics = {
  total_cases: number;
  total_arrears_paise: number;
  collected_paise: number;
  collection_rate_pct: number;
  operational_cost_paise: number;
  cost_per_rupee_recovered: number | null;
  ageing_by_class: Record<string, { count: number; arrears_paise: number }>;
  slippage_forecast_30d: { at_risk_cases: number; projected_npa_arrears_paise: number; estimated_provision_impact_paise: number };
  prevented_slippage: { cured_cases: number; provision_avoided_paise: number };
  verified_visits: number;
  total_visits: number;
  daily_audit_root: string | null;
  audit_sequence: number;
};

export type SentimentRegion = {
  city: string;
  state: string;
  note_count: number;
  positive: number;
  neutral: number;
  negative: number;
  label: string;
  caution_banner: boolean;
  min_notes_required: number;
};

export type LeaderboardRow = {
  agent_id: string;
  username: string;
  branch: string | null;
  verified_visits: number;
  total_visits: number;
  kept_promises: number;
  total_promises: number;
  confirmed_payments: number;
  confirmed_amount_paise: number;
  complaints: number;
  conduct_score: number;
};

export const fetchDashboardAnalytics = (signal?: AbortSignal) =>
  liveRequest<DashboardAnalytics>('/analytics/dashboard', { signal });
export const fetchRegionalSentiment = (minNotes = 3, signal?: AbortSignal) =>
  liveRequest<{ min_notes: number; items: SentimentRegion[] }>(`/analytics/sentiment?min_notes=${minNotes}`, { signal });
export const fetchLeaderboard = (signal?: AbortSignal) =>
  liveRequest<{ items: LeaderboardRow[]; basis: string }>('/leaderboard', { signal });
export const fetchLatestSequence = (signal?: AbortSignal) =>
  liveRequest<{ sequence: number; hash: string | null; timestamp: string }>('/events/latest-sequence', { signal });

export const fetchComplianceOverview = (signal?: AbortSignal) =>
  liveRequest<{
    conduct_metrics: {
      blocked_off_hours_attempts: number;
      total_blocked_attempts: number;
      complaint_rate_pct: number;
      unverified_visits: number;
      recording_intimation_rate_pct: number;
    };
    audit_root: { sequence: number; hash: string | null };
    bureau_queue: Array<{ id: string; case_id: string; cutoff_date: string; current_class: string; arrears_paise: number; has_open_bureau_dispute: boolean; status: string }>;
    retention_policies: Array<{ id: string; data_type: string; retention_days: number; last_run_at: string | null; purged_count: number }>;
  }>('/compliance/overview', { signal });
export const fetchLegalPack = (caseId: string) =>
  liveRequest<Record<string, unknown>>(`/cases/${encodeURIComponent(caseId)}/legal-pack`);
export const generateBureauQueue = () =>
  liveRequest<{ cutoff_date: string; created: number }>('/compliance/bureau-queue/generate', { method: 'POST' });
export const setRetentionPolicy = (body: { data_type: string; retention_days: number }) =>
  liveRequest('/compliance/retention', jsonInit('POST', body));
export const runRetentionCheck = () =>
  liveRequest<{ policies_checked: number; executed_at: string }>('/compliance/retention/run', { method: 'POST' });

export const fetchRuleConfigs = (signal?: AbortSignal) =>
  liveRequest<{
    active_config: Record<string, number>;
    active_version: number;
    versions: Array<{ id: string; version: number; status: string; config: Record<string, number>; impact_summary: string; proposed_by: string; approved_by: string | null; created_at: string }>;
  }>('/config/rules', { signal });
export const proposeRuleConfig = (body: Record<string, unknown>) =>
  liveRequest('/config/rules/propose', jsonInit('POST', body));
export const approveRuleConfig = (ruleId: string) =>
  liveRequest(`/config/rules/${encodeURIComponent(ruleId)}/approve`, { method: 'POST' });
export const rollbackRuleConfig = (ruleId: string) =>
  liveRequest(`/config/rules/${encodeURIComponent(ruleId)}/rollback`, { method: 'POST' });

export const fetchModelsOverview = (signal?: AbortSignal) =>
  liveRequest<{
    champion: { id: string; name: string; weights: Record<string, number>; lift_top30_pct: number; drift_status: string };
    models: Array<{ id: string; name: string; role: string; weights: Record<string, number>; lift_top30_pct: number; drift_status: string; status: string; proposed_by: string; approved_by: string | null }>;
  }>('/models/overview', { signal });
export const createChallengerModel = (body: { name: string; weights: Record<string, number>; lift_top30_pct: number }) =>
  liveRequest('/models/challenger', jsonInit('POST', body));
export const promoteChallengerModel = (modelId: string) =>
  liveRequest(`/models/${encodeURIComponent(modelId)}/promote`, { method: 'POST' });

export const runTimeMachine = (advance_days: number) =>
  liveRequest<{ demo_only: boolean; advance_days: number; cases_updated: number; transitions: Array<{ case_id: string; account_no: string; from_class: string | null; to_class: string; as_of_date: string; overdue_days: number }> }>(
    '/simulation/time-machine',
    jsonInit('POST', { advance_days }),
  );
export const runBreakItSuite = () =>
  liveRequest<{ checks: Array<{ name: string; refused: boolean; valid?: boolean; checked?: number; reason?: string }> }>('/simulation/break-it', { method: 'POST' });
export const runScaleBenchmark = (case_count: number) =>
  liveRequest<{ demo_only: boolean; cases_evaluated: number; elapsed_ms: number; cases_per_second: number; class_distribution: Record<string, number> }>(
    '/simulation/scale-test',
    jsonInit('POST', { case_count }),
  );
