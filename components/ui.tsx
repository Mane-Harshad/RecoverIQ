"use client";

import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Copy,
  Flame,
  Info,
  Leaf,
  Lock,
  Minus,
  Octagon,
  OctagonX,
  Triangle,
  TriangleAlert,
  X,
  type LucideIcon,
} from "lucide-react";
import clsx from "clsx";
import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { useApp } from "./providers";
import { CLASS_META, STATUS_META, TIER_META, inr } from "@/lib/format";
import type { CaseStatus, IracClass, Tier } from "@/lib/types";

export const cn = clsx;

const CLASS_ICONS: Record<IracClass, LucideIcon> = {
  Standard: CheckCircle2,
  "SMA-0": CircleDot,
  "SMA-1": Triangle,
  "SMA-2": TriangleAlert,
  "Sub-standard": Octagon,
  "Doubtful D1": Octagon,
  "Doubtful D2": Octagon,
  "Doubtful D3": Octagon,
  Loss: OctagonX,
};

const TIER_ICONS: Record<Tier, LucideIcon> = { 1: Flame, 2: CircleDot, 3: Leaf };

export function ClassBadge({
  cls,
  size = "sm",
  withRule = true,
  className,
}: {
  cls: IracClass;
  size?: "sm" | "md";
  withRule?: boolean;
  className?: string;
}) {
  const meta = CLASS_META[cls];
  const Icon = CLASS_ICONS[cls];
  return (
    <span
      className={cn("badge-class", className)}
      style={{
        color: "var(--text-1)",
        background: `color-mix(in srgb, ${meta.color} 13%, transparent)`,
        borderColor: `color-mix(in srgb, ${meta.color} 34%, transparent)`,
        fontSize: size === "md" ? 12 : 11,
        padding: size === "md" ? "4px 10px 4px 8px" : undefined,
      }}
      title={withRule ? meta.rule : undefined}
    >
      <Icon size={size === "md" ? 13 : 11.5} strokeWidth={2.2} style={{ color: meta.color }} />
      {meta.short}
    </span>
  );
}

export function TierChip({ tier, showLabel = true }: { tier: Tier; showLabel?: boolean }) {
  const meta = TIER_META[tier];
  const Icon = TIER_ICONS[tier];
  return (
    <span
      className="chip"
      style={{
        background: `color-mix(in srgb, ${meta.color} 12%, transparent)`,
        borderColor: `color-mix(in srgb, ${meta.color} 30%, transparent)`,
        color: "var(--text-1)",
      }}
    >
      <Icon size={11.5} style={{ color: meta.color }} />
      {showLabel ? meta.label : meta.short}
    </span>
  );
}

export function StatusPill({ status }: { status: CaseStatus }) {
  const meta = STATUS_META[status];
  return (
    <span
      className="chip"
      style={{
        background: `color-mix(in srgb, ${meta.color} 11%, transparent)`,
        borderColor: `color-mix(in srgb, ${meta.color} 26%, transparent)`,
        color: "var(--text-1)",
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: meta.color }} />
      {status}
    </span>
  );
}

export function DefaultFlag({ flagged }: { flagged: boolean }) {
  if (!flagged) return <span className="text-[11px] text-text3">—</span>;
  return (
    <span className="tag" style={{ background: "var(--gold-100)", color: "#7a5c0e" }}>
      <AlertTriangle size={10} />
      Default
    </span>
  );
}

export function MaskedField({
  value,
  masked = true,
  mono = false,
  className,
}: {
  value: string;
  masked?: boolean;
  mono?: boolean;
  className?: string;
}) {
  if (!masked) {
    return <span className={cn(mono && "mono", className)}>{value}</span>;
  }
  return (
    <span
      className={cn("inline-flex items-center gap-1", mono && "mono", className)}
      title="Partly hidden for your role"
    >
      <Lock size={10} className="text-text3" aria-hidden />
      <span aria-label="Partly hidden for your role">{value}</span>
    </span>
  );
}

export function MoneySplit({
  principal,
  interest,
  penal,
  compact = false,
}: {
  principal: number;
  interest: number;
  penal: number;
  compact?: boolean;
}) {
  const total = principal + interest + penal;
  const rows = [
    { label: "Principal", value: principal, color: "var(--chart-1)" },
    { label: "Interest", value: interest, color: "var(--chart-4)" },
    { label: "Penal charges", value: penal, color: "var(--gold-500)" },
  ];
  return (
    <div className="w-full">
      <div className="mb-2 flex h-2 w-full overflow-hidden rounded-full bg-surface2">
        {rows.map((r) => (
          <div
            key={r.label}
            style={{ width: `${(r.value / total) * 100}%`, background: r.color }}
            title={`${r.label} ${inr(r.value)}`}
          />
        ))}
      </div>
      <div className={cn("flex items-center", compact ? "gap-3 text-[10.5px]" : "gap-5 text-[11.5px]")}>
        {rows.map((r) => (
          <div key={r.label} className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: r.color }} />
            <span className="text-text3">{r.label}</span>
            <span className="num font-semibold text-text1">{inr(r.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ScoreGauge({
  score,
  size = 176,
  showBands = true,
}: {
  score: number;
  size?: number;
  showBands?: boolean;
}) {
  const clamped = Math.max(0, Math.min(100, score));
  const angle = 180 - clamped * 1.8;
  const polar = (deg: number, r: number) => {
    const rad = (deg * Math.PI) / 180;
    return { x: 100 + r * Math.cos(rad), y: 100 - r * Math.sin(rad) };
  };
  const arc = (from: number, to: number, r: number) => {
    const a = polar(from, r);
    const b = polar(to, r);
    const large = Math.abs(from - to) > 180 ? 1 : 0;
    return `M ${a.x} ${a.y} A ${r} ${r} 0 ${large} 1 ${b.x} ${b.y}`;
  };
  const needle = polar(angle, 64);
  const tone =
    clamped >= 70 ? "var(--sev-3)" : clamped >= 40 ? "var(--gold-500)" : "var(--emerald-600)";

  return (
    <div className="relative" style={{ width: size, height: size * 0.62 }}>
      <svg viewBox="0 0 200 116" width={size} height={size * 0.62} aria-label={`Risk score ${score} out of 100`}>
        <path d={arc(180, 0, 80)} fill="none" stroke="var(--surface-2)" strokeWidth={13} strokeLinecap="round" />
        {showBands && (
          <>
            <path d={arc(180, 109.8, 80)} fill="none" stroke="var(--emerald-600)" strokeWidth={13} opacity={0.9} />
            <path d={arc(109, 56, 80)} fill="none" stroke="var(--gold-500)" strokeWidth={13} opacity={0.9} />
            <path d={arc(55.2, 0, 80)} fill="none" stroke="var(--sev-3)" strokeWidth={13} opacity={0.9} />
          </>
        )}
        <line
          x1={100}
          y1={100}
          x2={needle.x}
          y2={needle.y}
          stroke="var(--text-1)"
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        <circle cx={100} cy={100} r={5} fill="var(--text-1)" />
        <circle cx={100} cy={100} r={2} fill="var(--surface)" />
        <text x={18} y={113} className="axis-label">
          0
        </text>
        <text x={174} y={113} className="axis-label">
          100
        </text>
      </svg>
      <div className="absolute inset-x-0 top-[44%] flex flex-col items-center">
        <span className="num text-[30px] font-bold leading-none tracking-tight" style={{ color: tone }}>
          {clamped}
        </span>
        <span className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-text3">Risk score</span>
      </div>
    </div>
  );
}

export function MiniScore({ score }: { score: number }) {
  const tone = score >= 70 ? "var(--sev-3)" : score >= 40 ? "var(--gold-500)" : "var(--emerald-600)";
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-12 overflow-hidden rounded-full bg-surface2">
        <div className="h-full rounded-full" style={{ width: `${score}%`, background: tone }} />
      </div>
      <span className="num text-[11.5px] font-semibold" style={{ color: tone }}>
        {score}
      </span>
    </div>
  );
}

export function Sparkline({
  data,
  width = 88,
  height = 26,
  color = "var(--royal-600)",
  fill = true,
}: {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  fill?: boolean;
}) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * (width - 2) + 1;
    const y = height - 2 - ((v - min) / span) * (height - 6);
    return [x, y];
  });
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L ${width - 1} ${height} L 1 ${height} Z`;
  return (
    <svg width={width} height={height} className="overflow-visible" aria-hidden>
      {fill && <path d={area} fill={color} opacity={0.08} />}
      <path d={line} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={2} fill={color} />
    </svg>
  );
}

export function KpiCard({
  label,
  value,
  delta,
  direction = "up",
  note,
  spark,
  tone = "royal",
  icon,
  href,
}: {
  label: string;
  value: string;
  delta?: string;
  direction?: "up" | "down" | "flat";
  note?: string;
  spark?: number[];
  tone?: "royal" | "emerald" | "gold" | "plum";
  icon?: ReactNode;
  href?: string;
}) {
  const toneVar = {
    royal: "var(--royal-600)",
    emerald: "var(--emerald-600)",
    gold: "var(--gold-500)",
    plum: "var(--plum-600)",
  }[tone];
  const DeltaIcon = direction === "up" ? ArrowUpRight : direction === "down" ? ArrowDownRight : Minus;
  const body = (
    <div className="card group relative overflow-hidden p-4 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-text3">{label}</span>
        {icon && (
          <span
            className="grid h-7 w-7 place-items-center rounded-lg"
            style={{ background: `color-mix(in srgb, ${toneVar} 11%, transparent)`, color: toneVar }}
          >
            {icon}
          </span>
        )}
      </div>
      <div className="mt-2 flex items-end justify-between gap-2">
        <span className="num text-[26px] font-bold leading-none tracking-[-0.04em] text-text1">{value}</span>
        {spark && <Sparkline data={spark} color={toneVar} />}
      </div>
      <div className="mt-2.5 flex items-center gap-2 text-[11px]">
        {delta && (
          <span
            className="inline-flex items-center gap-0.5 font-semibold"
            style={{ color: direction === "down" ? "var(--sev-3)" : direction === "up" ? "var(--emerald-600)" : "var(--text-3)" }}
          >
            <DeltaIcon size={12} />
            {delta}
          </span>
        )}
        {note && <span className="truncate text-text3">{note}</span>}
      </div>
      {href && (
        <ChevronRight
          size={14}
          className="absolute bottom-3.5 right-3.5 text-text3 opacity-0 transition-opacity group-hover:opacity-100"
        />
      )}
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="mb-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          {eyebrow && (
            <div className="mb-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-text3">{eyebrow}</div>
          )}
          <h1 className="text-[23px] font-bold leading-tight tracking-[-0.03em] text-text1">{title}</h1>
          {subtitle && <p className="mt-1 max-w-2xl text-[12.5px] text-text2">{subtitle}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children && <div className="mt-4">{children}</div>}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
  icon,
  className,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start justify-between gap-3", className)}>
      <div className="flex min-w-0 items-start gap-2.5">
        {icon && <span className="mt-0.5 text-text3">{icon}</span>}
        <div className="min-w-0">
          <h2 className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-text1">{title}</h2>
          {subtitle && <p className="mt-0.5 text-[11.5px] leading-snug text-text3">{subtitle}</p>}
        </div>
      </div>
      {action && <div className="flex shrink-0 items-center gap-1.5">{action}</div>}
    </div>
  );
}

export function ProgressBar({
  value,
  max = 100,
  tone = "var(--royal-600)",
  height = 6,
  label,
}: {
  value: number;
  max?: number;
  tone?: string;
  height?: number;
  label?: string;
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div>
      {label && (
        <div className="mb-1 flex justify-between text-[10.5px] text-text3">
          <span>{label}</span>
          <span className="num">{Math.round(pct)}%</span>
        </div>
      )}
      <div className="w-full overflow-hidden rounded-full bg-surface2" style={{ height }}>
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: tone }} />
      </div>
    </div>
  );
}

export function CapacityBar({ open, capacity }: { open: number; capacity: number }) {
  const pct = (open / capacity) * 100;
  const tone = pct >= 95 ? "var(--sev-3)" : pct >= 80 ? "var(--gold-500)" : "var(--emerald-600)";
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[10.5px]">
        <span className="text-text3">Capacity</span>
        <span className="num font-semibold" style={{ color: tone }}>
          {open} / {capacity}
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface2">
        <div className="h-full rounded-full" style={{ width: `${Math.min(100, pct)}%`, background: tone }} />
      </div>
    </div>
  );
}

export function SlaClock({
  hoursLeft,
  totalHours = 72,
  label,
}: {
  hoursLeft: number;
  totalHours?: number;
  label?: string;
}) {
  const pct = Math.max(0, Math.min(100, (hoursLeft / totalHours) * 100));
  const tone = hoursLeft <= 0 ? "var(--sev-3)" : pct < 25 ? "var(--gold-500)" : "var(--emerald-600)";
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-1.5 w-16 overflow-hidden rounded-full bg-surface2">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: tone }} />
      </div>
      <span className="num text-[10.5px] font-semibold" style={{ color: tone }}>
        {hoursLeft <= 0 ? "Overdue" : `${Math.round(hoursLeft)}h`}
      </span>
      {label && <span className="text-[10px] text-text3">{label}</span>}
    </div>
  );
}

export function HashBadge({ hash, truncate = true }: { hash: string; truncate?: boolean }) {
  const { toast, t } = useApp();
  return (
    <button
      className="group inline-flex max-w-full items-center gap-1.5 rounded-md border border-line bg-surface2 px-2 py-1 text-left transition-colors hover:border-royal"
      onClick={() => {
        navigator.clipboard?.writeText(hash);
        toast(t("toast.copied"));
      }}
      title="Copy hash"
    >
      <span className="mono truncate text-[10.5px] text-text2">{truncate ? `${hash.slice(0, 14)}…` : hash}</span>
      <Copy size={10} className="shrink-0 text-text3 group-hover:text-royal" />
    </button>
  );
}

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon?: ReactNode;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
      <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-surface2 text-text3">{icon ?? <Info size={18} />}</div>
      <h3 className="text-[13px] font-semibold text-text1">{title}</h3>
      <p className="mt-1 max-w-sm text-[11.5px] leading-relaxed text-text3">{body}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = 560,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-panel" style={{ maxWidth: width }} role="dialog" aria-modal="true" aria-label={title}>
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <h2 className="text-[15px] font-semibold text-text1">{title}</h2>
            {subtitle && <p className="mt-0.5 text-[11.5px] text-text3">{subtitle}</p>}
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={15} />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
        {footer && <div className="flex items-center justify-end gap-2 border-t border-line px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
}

export function Toggle({
  on,
  onChange,
  label,
  description,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <div>
        <div className="text-[12.5px] font-medium text-text1">{label}</div>
        {description && <div className="mt-0.5 text-[11px] text-text3">{description}</div>}
      </div>
      <button
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => onChange(!on)}
        className="relative h-5 w-9 shrink-0 rounded-full border transition-colors"
        style={{
          background: on ? "var(--royal-600)" : "var(--surface-2)",
          borderColor: on ? "var(--royal-600)" : "var(--line)",
        }}
      >
        <span
          className="absolute top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-all"
          style={{ left: on ? 18 : 3 }}
        />
      </button>
    </div>
  );
}

export function Avatar({ initials, size = 30, tone }: { initials: string; size?: number; tone?: string }) {
  return (
    <span
      className="inline-grid shrink-0 place-items-center rounded-full font-semibold"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: tone ? `color-mix(in srgb, ${tone} 16%, transparent)` : "var(--ice-100)",
        color: tone ?? "var(--royal-600)",
        border: `1px solid ${tone ? `color-mix(in srgb, ${tone} 26%, transparent)` : "var(--line)"}`,
      }}
    >
      {initials}
    </span>
  );
}

export function CheckRow({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <div className="flex items-start gap-2 py-1.5">
      <span
        className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full"
        style={{
          background: ok ? "var(--emerald-100)" : "color-mix(in srgb, var(--sev-3) 12%, transparent)",
          color: ok ? "var(--emerald-600)" : "var(--sev-3)",
        }}
      >
        {ok ? <Check size={10} strokeWidth={3} /> : <X size={10} strokeWidth={3} />}
      </span>
      <span className="text-[11.5px] leading-snug text-text2">{children}</span>
    </div>
  );
}

export function RiskLegend() {
  const items: IracClass[] = ["Standard", "SMA-0", "SMA-1", "SMA-2", "Sub-standard", "Doubtful D1", "Doubtful D2", "Doubtful D3", "Loss"];
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((c) => (
        <ClassBadge key={c} cls={c} />
      ))}
    </div>
  );
}

export function InfoNote({ children, tone = "royal" }: { children: ReactNode; tone?: "royal" | "gold" | "plum" | "emerald" }) {
  const map = {
    royal: { bg: "var(--ice-100)", fg: "var(--royal-600)" },
    gold: { bg: "var(--gold-100)", fg: "var(--gold-500)" },
    plum: { bg: "var(--plum-100)", fg: "var(--plum-600)" },
    emerald: { bg: "var(--emerald-100)", fg: "var(--emerald-600)" },
  }[tone];
  return (
    <div
      className="flex items-start gap-2 rounded-lg px-3 py-2.5 text-[11.5px] leading-relaxed"
      style={{ background: map.bg, color: "var(--text-2)" }}
    >
      <Info size={13} className="mt-0.5 shrink-0" style={{ color: map.fg }} />
      <div>{children}</div>
    </div>
  );
}
