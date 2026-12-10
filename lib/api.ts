/* Typed fixture-backed client. Components read through this client instead of
   importing fixtures directly, so the real gateway can swap in behind the same
   signatures. All data is deterministic and seeded (mulberry32(20261202)). */

import {
  agents,
  approvals,
  atRiskList,
  cases,
  channelEffect,
  classBuckets,
  collectionTrend,
  configTree,
  costWaterfall,
  deliveryFunnel,
  disputeQueue,
  leaderboard,
  managers,
  migrationFlows,
  modelVersions,
  npaTrend,
  preventedSlippage,
  portfolio,
  promiseQueue,
  slippageFan,
  totalProvision,
} from "@/lib/fixtures";
import { ageingBands, ageingMatrix } from "@/lib/fixtures";
import type {
  Agent,
  CaseRecord,
  ClassBucket,
  Dispute,
  IracClass,
  Manager,
  Payment,
  PromiseRecord,
  Tier,
  Visit,
} from "@/lib/types";

const TODAY = "2026-12-02";

/* ------------------------------------------------------------------ */
/* Delay helper so UI skeletons and loading states can be tested.     */
/* ------------------------------------------------------------------ */

export const DELAY_MS = 350;

function delay(ms: number = DELAY_MS): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve();
      return;
    }
    window.setTimeout(resolve, ms);
  });
}

/* ------------------------------------------------------------------ */
/* Typed client                                                       */
/* ------------------------------------------------------------------ */

export const recoveriq = {
  /* portfolio & dashboard */
  async portfolio() {
    await delay();
    return portfolio;
  },
  async classBuckets() {
    await delay();
    return classBuckets;
  },
  async collectionTrend() {
    await delay();
    return collectionTrend;
  },
  async ageingMatrix() {
    await delay();
    return { rows: ageingMatrix, bands: ageingBands };
  },
  async migrationFlows() {
    await delay();
    return migrationFlows;
  },
  async slippageFan() {
    await delay();
    return slippageFan;
  },
  async preventedSlippage() {
    await delay();
    return preventedSlippage;
  },
  async npaTrend() {
    await delay();
    return npaTrend;
  },
  async costWaterfall() {
    await delay();
    return costWaterfall;
  },
  async channelEffect() {
    await delay();
    return channelEffect;
  },
  async deliveryFunnel() {
    await delay();
    return deliveryFunnel;
  },
  async totalProvision() {
    await delay();
    return totalProvision;
  },

  /* cases */
  async cases(params?: { cls?: IracClass; tier?: Tier; agentId?: string; q?: string }) {
    await delay();
    let list = cases;
    if (params?.cls) list = list.filter((c) => c.cls === params.cls);
    if (params?.tier !== undefined) list = list.filter((c) => c.tier === params.tier);
    if (params?.agentId) list = list.filter((c) => c.agentId === params.agentId);
    if (params?.q) {
      const q = params.q.toLowerCase();
      list = list.filter(
        (c) => c.id.toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.accountLast4.includes(q),
      );
    }
    return list;
  },
  async caseById(id: string): Promise<CaseRecord | undefined> {
    await delay();
    return cases.find((c) => c.id === id);
  },

  /* visits */
  async visits(params?: { verified?: boolean }) {
    await delay();
    let list = cases.flatMap((c) => c.visits.map((v) => ({ ...v, caseId: c.id, record: c })));
    if (params?.verified !== undefined) list = list.filter((v) => v.verified === params.verified);
    return list.sort((a, b) => (a.at < b.at ? 1 : -1));
  },
  async verifyVisit(id: string, reason: string) {
    await delay();
    return { id, ok: true, reason };
  },

  /* communications */
  async communications() {
    await delay();
    return cases.flatMap((c) => c.timeline.filter((e) => e.kind === "message").map((e) => ({ ...e, caseId: c.id })));
  },
  async blocked() {
    await delay();
    return [];
  },

  /* payments */
  async payments() {
    await delay();
    return cases.flatMap((c) => c.payments.map((p) => ({ ...p, caseId: c.id })));
  },
  async confirmPayment(id: string, gatewayId: string, signature: string) {
    await delay();
    return { id, gatewayId, signature, posted: true };
  },

  /* promises & disputes */
  async promises() {
    await delay();
    return promiseQueue;
  },
  async disputes() {
    await delay();
    return disputeQueue;
  },
  async resolveDispute(id: string, resolution: string) {
    await delay();
    return { id, resolution, status: "Resolved" };
  },

  /* leaderboard */
  async leaderboard() {
    await delay();
    return leaderboard;
  },
  async agents() {
    await delay();
    return agents;
  },
  async managers() {
    await delay();
    return managers;
  },

  /* compliance */
  async complianceChecks() {
    await delay();
    return [];
  },
  async complaints() {
    await delay();
    return [];
  },
  async blockedAttempts() {
    await delay();
    return [];
  },

  /* audit */
  async auditEntries() {
    await delay();
    return [];
  },
  async verifyChain() {
    await delay();
    return { ok: true, entries: 0 };
  },

  /* models */
  async modelVersions() {
    await delay();
    return modelVersions;
  },
  async promoteModel(version: string, reason: string) {
    await delay();
    return { version, reason, status: "pending" };
  },

  /* config */
  async configTree() {
    await delay();
    return configTree;
  },
  async approvals() {
    await delay();
    return approvals;
  },
  async proposeConfig(key: string, before: string, after: string, reason: string) {
    await delay();
    return { key, before, after, reason, status: "proposed" };
  },
  async approveConfig(id: string) {
    await delay();
    return { id, status: "approved" };
  },

  /* simulation */
  async simulationRun(payload: Record<string, unknown>) {
    await delay(700);
    return { ok: true, ranAt: TODAY, ...payload };
  },

  /* at-risk */
  async atRisk() {
    await delay();
    return atRiskList;
  },
};

/* ------------------------------------------------------------------ */
/* Convenience exports                                                */
/* ------------------------------------------------------------------ */

export type {
  Agent,
  CaseRecord,
  ClassBucket,
  Dispute,
  IracClass,
  Manager,
  Payment,
  PromiseRecord,
  Tier,
  Visit,
};
export { TODAY };
