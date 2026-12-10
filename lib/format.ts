import { TODAY } from "./fixtures";
import type { CaseRecord, CaseStatus, IracClass, Role, Tier } from "./types";

export const CHART_COLORS = [
  "#0a7e72",
  "#00a878",
  "#d98a15",
  "#0284c7",
  "#1a3a63",
  "#e0705a",
  "#5b7594",
  "#8e1b3a",
];

export const SEV_COLORS = ["#009b72", "#c99a1e", "#e0705a", "#c42b4a", "#8e1b3a", "#661131", "#2b0a1a"];

export const CLASS_META: Record<
  IracClass,
  { color: string; tint: string; short: string; sev: number; rule: string }
> = {
  Standard: {
    color: "#14a37f",
    tint: "#d7f2e8",
    short: "Standard",
    sev: 0,
    rule: "No amount overdue at day-end.",
  },
  "SMA-0": {
    color: "#c9b02e",
    tint: "#f7ebc8",
    short: "SMA-0",
    sev: 1,
    rule: "1–30 days overdue at day-end. Set by RBI rules, not by the score.",
  },
  "SMA-1": {
    color: "#e0708a",
    tint: "#fbe4ea",
    short: "SMA-1",
    sev: 2,
    rule: "31–60 days overdue at day-end. Set by RBI rules, not by the score.",
  },
  "SMA-2": {
    color: "#c42b4a",
    tint: "#f7dbe1",
    short: "SMA-2",
    sev: 3,
    rule: "61–90 days overdue at day-end. Set by RBI rules, not by the score.",
  },
  "Sub-standard": {
    color: "#8e1b3a",
    tint: "#f0d9df",
    short: "Sub-standard",
    sev: 4,
    rule: "More than 90 days overdue, and NPA for 12 months or less.",
  },
  "Doubtful D1": {
    color: "#661131",
    tint: "#ecd9df",
    short: "Doubtful D1",
    sev: 5,
    rule: "Sub-standard for 12 months. Doubtful, up to 1 year.",
  },
  "Doubtful D2": {
    color: "#4a0d26",
    tint: "#e7d5dc",
    short: "Doubtful D2",
    sev: 5,
    rule: "Doubtful for 1–3 years.",
  },
  "Doubtful D3": {
    color: "#3a0a1e",
    tint: "#e2d0d8",
    short: "Doubtful D3",
    sev: 5,
    rule: "Doubtful for more than 3 years.",
  },
  Loss: {
    color: "#2b0a1a",
    tint: "#dccbd2",
    short: "Loss",
    sev: 6,
    rule: "Loss identified by the lender, auditors or RBI inspection, not fully written off.",
  },
};

export const TIER_META: Record<Tier, { label: string; short: string; color: string }> = {
  1: { label: "Tier 1 · High", short: "Tier 1", color: "#c42b4a" },
  2: { label: "Tier 2 · Medium", short: "Tier 2", color: "#c99a2e" },
  3: { label: "Tier 3 · Lower", short: "Tier 3", color: "#14a37f" },
};

export const STATUS_META: Record<CaseStatus, { color: string; tint: string }> = {
  Open: { color: "#4b627d", tint: "#e8eff6" },
  Active: { color: "#0a7e72", tint: "#e2f6f3" },
  "Promise Made": { color: "#0284c7", tint: "#e0f2fe" },
  "Payment Pending": { color: "#9a7418", tint: "#fef0d2" },
  Paid: { color: "#009b72", tint: "#d6f5ea" },
  Closed: { color: "#4b627d", tint: "#e8eff6" },
  Disputed: { color: "#c42b4a", tint: "#f7dbe1" },
  "Legal Handoff": { color: "#8e1b3a", tint: "#f0d9df" },
};

export function inr(value: number): string {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

export function inrShort(value: number): string {
  if (Math.abs(value) >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
  if (Math.abs(value) >= 100000) return `₹${(value / 100000).toFixed(1)} L`;
  return inr(value);
}

export function pct(value: number, digits = 1): string {
  return `${value.toFixed(digits)}%`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function dateShort(iso: string): string {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function dateShortNoYear(iso: string): string {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()]}`;
}

export function dateTime(iso: string): string {
  const d = new Date(iso);
  return `${dateShort(iso)}, ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function timeOnly(iso: string): string {
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function relative(iso: string): string {
  const diff = TODAY.getTime() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 60) return `${Math.max(1, mins)} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} hr${hrs > 1 ? "s" : ""} ago`;
  const days = Math.round(hrs / 24);
  if (days < 30) return `${days} day${days > 1 ? "s" : ""} ago`;
  const months = Math.round(days / 30);
  return `${months} month${months > 1 ? "s" : ""} ago`;
}

export function daysUntil(iso: string): number {
  return Math.ceil((new Date(iso).getTime() - TODAY.getTime()) / 86400000);
}

export function maskName(c: CaseRecord, role: Role): string {
  if (role === "l1" || role === "exec") {
    return c.name
      .split(" ")
      .map((p) => `${p[0]}.`)
      .join(" ");
  }
  return c.name;
}

export function maskAccount(c: CaseRecord, role: Role): string {
  return role === "l2" ? c.accountFull : `•••• ${c.accountLast4}`;
}

export function maskPhone(c: CaseRecord, role: Role): string {
  if (role === "agent" || role === "l2") return c.phone;
  const digits = c.phone.replace(/\D/g, "");
  return `+91 ••••• ${digits.slice(-4)}`;
}

export function maskAddress(c: CaseRecord, role: Role): string {
  if (role === "agent" || role === "l2") return c.address;
  if (role === "l1") return `${c.city} · ${c.pin}`;
  return c.city;
}

export function maskBureau(c: CaseRecord, role: Role): string {
  return role === "l2" ? String(c.bureauScore) : c.bureauBand;
}

export function classOrder(cls: IracClass): number {
  return CLASS_META[cls].sev;
}

export function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}
