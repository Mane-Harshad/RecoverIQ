export type StaffRole = "agent" | "l2" | "l1" | "exec";
export type AccountKind = "banker" | "borrower" | "admin";
export type AccountStatus = "active" | "pending" | "rejected" | "disabled";

export interface Account {
  id: string;
  name: string;
  email: string;
  password: string;
  kind: AccountKind;
  roles: StaffRole[]; // bankers only
  agentId?: string;
  status: AccountStatus;
  created: string;
  demo?: boolean;
}

export interface GrantEvent {
  at: string;
  by: string;
  text: string;
}

const USERS = "rq-users";
const SESSION = "rq-session";
const SESSION_ROLE = "rq-session-role";
const EVENTS = "rq-grants";

export const DEMO = {
  agent: { email: "agent@demo.recoveriq.in", password: "Demo@123" },
  l2: { email: "l2@demo.recoveriq.in", password: "Demo@123" },
  l1: { email: "l1@demo.recoveriq.in", password: "Demo@123" },
  exec: { email: "exec@demo.recoveriq.in", password: "Demo@123" },
  banker: { email: "l2@demo.recoveriq.in", password: "Demo@123" },
  borrower: { email: "borrower@demo.recoveriq.in", password: "Demo@123" },
  admin: { email: "admin@demo.recoveriq.in", password: "Admin@123" },
};

const SEED: Account[] = [
  { id: "u-agent", name: "Rakesh Pawar", email: DEMO.agent.email, password: DEMO.agent.password, kind: "banker", roles: ["agent"], agentId: "AG-01", status: "active", created: "2026-12-01", demo: true },
  { id: "u-l2", name: "Priya Deshpande", email: DEMO.l2.email, password: DEMO.l2.password, kind: "banker", roles: ["l2"], status: "active", created: "2026-12-01", demo: true },
  { id: "u-l1", name: "Anjali Menon", email: DEMO.l1.email, password: DEMO.l1.password, kind: "banker", roles: ["l1"], status: "active", created: "2026-12-01", demo: true },
  { id: "u-exec", name: "Vikram Mehta", email: DEMO.exec.email, password: DEMO.exec.password, kind: "banker", roles: ["exec"], status: "active", created: "2026-12-01", demo: true },
  { id: "u-borrower", name: "Demo Borrower", email: DEMO.borrower.email, password: DEMO.borrower.password, kind: "borrower", roles: [], status: "active", created: "2026-12-01", demo: true },
  { id: "u-admin", name: "Demo Admin", email: DEMO.admin.email, password: DEMO.admin.password, kind: "admin", roles: [], status: "active", created: "2026-12-01", demo: true },
  { id: "u-s1", name: "Anita Deshmukh", email: "anita@lender.in", password: "Demo@123", kind: "banker", roles: ["agent"], agentId: "AG-02", status: "active", created: "2026-12-02" },
  { id: "u-s2", name: "Rohit Menon", email: "rohit@lender.in", password: "Demo@123", kind: "banker", roles: ["l2"], status: "pending", created: "2026-12-03" },
  { id: "u-s3", name: "Farah Sheikh", email: "farah@lender.in", password: "Demo@123", kind: "banker", roles: ["l1"], status: "pending", created: "2026-12-03" },
];

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function loadAccounts(): Account[] {
  const stored = read<Account[] | null>(USERS, null);
  if (!stored) {
    write(USERS, SEED);
    return SEED;
  }
  // Ensure role-specific demo accounts exist and migrate away from legacy shared multi-role demo user
  let changed = false;
  const filtered = stored.filter((a) => {
    if (a.id === "u-banker") {
      changed = true;
      return false;
    }
    return true;
  });
  for (const s of SEED) {
    if (s.demo && !filtered.some((a) => a.id === s.id)) {
      filtered.unshift(s);
      changed = true;
    }
  }
  if (changed) write(USERS, filtered);
  return filtered;
}
export function saveAccounts(list: Account[]) {
  write(USERS, list);
}
export function loadEvents(): GrantEvent[] {
  return read<GrantEvent[]>(EVENTS, []);
}
export function logGrant(by: string, text: string) {
  const list = [{ at: new Date().toISOString(), by, text }, ...loadEvents()].slice(0, 40);
  write(EVENTS, list);
}

export function authenticate(
  email: string,
  password: string,
  requiredRole?: StaffRole
): { ok: true; account: Account } | { ok: false; error: string; errorKey: string; errorVars?: Record<string, string> } {
  const account = loadAccounts().find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
  if (!account || account.password !== password) {
    return { ok: false, error: "Email or password is not correct.", errorKey: "auth.err.badCreds" };
  }
  if (account.status === "pending") {
    return { ok: false, error: "Your access request is waiting for admin approval.", errorKey: "auth.err.pending" };
  }
  if (account.status === "rejected") {
    return { ok: false, error: "Your access request was declined. Contact your admin.", errorKey: "auth.err.rejected" };
  }
  if (account.status === "disabled") {
    return { ok: false, error: "This account is disabled. Contact your admin.", errorKey: "auth.err.disabled" };
  }
  if (requiredRole && account.kind === "banker" && !account.roles.includes(requiredRole)) {
    const assigned = account.roles.map((r) => ROLE_LABEL[r]).join(", ");
    return {
      ok: false,
      error: `This account is assigned to ${assigned}, not ${ROLE_LABEL[requiredRole]}.`,
      errorKey: "auth.err.wrongRole",
      errorVars: { assigned, requested: ROLE_LABEL[requiredRole] },
    };
  }
  return { ok: true, account };
}

export function startSession(account: Account, activeRole?: StaffRole) {
  write(SESSION, account.id);
  const chosenRole =
    account.kind === "banker"
      ? activeRole && account.roles.includes(activeRole)
        ? activeRole
        : account.roles[0]
      : undefined;
  if (chosenRole) {
    write(SESSION_ROLE, chosenRole);
    write("rq-role", chosenRole);
  } else {
    try {
      window.localStorage.removeItem(SESSION_ROLE);
    } catch {}
  }
  logGrant(account.email, chosenRole ? `Signed in as ${ROLE_LABEL[chosenRole]}` : "Signed in");
}

export function getSession(): Account | null {
  const id = read<string | null>(SESSION, null);
  if (!id) return null;
  return loadAccounts().find((a) => a.id === id && a.status === "active") ?? null;
}

export function getSessionRole(): StaffRole | null {
  const r = read<StaffRole | null>(SESSION_ROLE, null);
  return r && ["agent", "l2", "l1", "exec"].includes(r) ? r : null;
}

export function endSession() {
  try {
    window.localStorage.removeItem(SESSION);
    window.localStorage.removeItem(SESSION_ROLE);
  } catch {}
}

export function landingFor(account: Account, role?: StaffRole) {
  if (account.kind === "borrower") return "/borrower";
  if (account.kind === "admin") return "/admin";
  const r = role ?? account.roles[0];
  return r === "agent" ? "/agent" : "/dashboard";
}

export function register(input: {
  name: string;
  email: string;
  password: string;
  kind: "banker" | "borrower";
  role?: StaffRole;
}): { ok: boolean; error?: string; errorKey?: string; status?: AccountStatus } {
  const list = loadAccounts();
  if (list.some((a) => a.email.toLowerCase() === input.email.trim().toLowerCase())) {
    return { ok: false, error: "An account with this email already exists.", errorKey: "auth.err.exists" };
  }
  const status: AccountStatus = input.kind === "borrower" ? "active" : "pending";
  list.push({
    id: "u-" + Math.random().toString(36).slice(2, 8),
    name: input.name.trim(),
    email: input.email.trim(),
    password: input.password,
    kind: input.kind,
    roles: input.kind === "banker" ? [input.role ?? "agent"] : [],
    agentId: input.kind === "banker" && (input.role ?? "agent") === "agent" ? "AG-01" : undefined,
    status,
    created: new Date().toISOString().slice(0, 10),
  });
  saveAccounts(list);
  logGrant(input.email, status === "pending" ? `Requested ${ROLE_LABEL[input.role ?? "agent"]} access` : "Registered as borrower");
  return { ok: true, status };
}

export const ROLE_LABEL: Record<StaffRole, string> = {
  agent: "Field Agent",
  l2: "Level-2 Manager",
  l1: "Level-1 Manager",
  exec: "Executive",
};

/** Strictly role-scoped screens aligned to Spec Section 2.1 & Modules M1–M15. */
export const NAV: { href: string; label: string; roles: StaffRole[] }[] = [
  { href: "/dashboard", label: "Command center", roles: ["l2", "l1", "exec"] },
  { href: "/agent", label: "Field worklist", roles: ["agent"] },
  { href: "/cases", label: "Cases", roles: ["agent", "l2", "l1", "exec"] },
  { href: "/intake", label: "Case intake", roles: ["l2"] },
  { href: "/allocation", label: "Allocation", roles: ["l2", "l1"] },
  { href: "/visits", label: "Visit review", roles: ["l2", "l1"] },
  { href: "/promises", label: "Promises & disputes", roles: ["agent", "l2", "l1"] },
  { href: "/payments", label: "Payments", roles: ["agent", "l2"] },
  { href: "/communications", label: "Communications", roles: ["l2", "l1"] },
  { href: "/irac", label: "IRAC monitor", roles: ["l1", "exec"] },
  { href: "/compliance", label: "Compliance hub", roles: ["l1", "exec"] },
  { href: "/leaderboard", label: "Leaderboard", roles: ["l2", "l1", "exec"] },
  { href: "/models", label: "Model governance", roles: ["l1", "exec"] },
  { href: "/config", label: "Rules & config", roles: ["l1", "exec"] },
  { href: "/simulation", label: "Simulation lab", roles: ["exec"] },
  { href: "/audit", label: "Audit trail", roles: ["agent", "l2", "l1", "exec"] },
];
