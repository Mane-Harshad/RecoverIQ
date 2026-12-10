"use client";

import { useId, type ReactNode } from "react";
import { CLASS_META, CHART_COLORS, inrShort } from "@/lib/format";
import type { IracClass } from "@/lib/types";

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

function smooth(points: Array<[number, number]>): string {
  if (points.length < 2) return "";
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

function rgba(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* ------------------------------------------------------------------ */
/* line / area chart                                                   */
/* ------------------------------------------------------------------ */

export interface SeriesPoint {
  label: string;
  value: number;
  target?: number;
}

export function LineArea({
  data,
  height = 200,
  color = "var(--royal-600)",
  targetColor = "var(--text-3)",
  suffix = "",
  yMax,
  showTarget = false,
  showArea = true,
  format = (v: number) => String(v),
}: {
  data: SeriesPoint[];
  height?: number;
  color?: string;
  targetColor?: string;
  suffix?: string;
  yMax?: number;
  showTarget?: boolean;
  showArea?: boolean;
  format?: (v: number) => string;
}) {
  const id = useId().replace(/:/g, "");
  const W = 640;
  const H = height;
  const padL = 40;
  const padR = 14;
  const padT = 12;
  const padB = 26;
  const all = data.flatMap((d) => [d.value, d.target ?? d.value]);
  const max = yMax ?? Math.max(...all) * 1.12;
  const min = 0;
  const x = (i: number) => padL + (i / (data.length - 1)) * (W - padL - padR);
  const y = (v: number) => padT + (1 - (v - min) / (max - min)) * (H - padT - padB);
  const pts = data.map((d, i) => [x(i), y(d.value)] as [number, number]);
  const line = smooth(pts);
  const area = `${line} L ${x(data.length - 1)} ${H - padB} L ${padL} ${H - padB} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label="Trend chart">
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0.01" />
        </linearGradient>
      </defs>
      {ticks.map((t) => {
        const yy = padT + t * (H - padT - padB);
        const v = max - t * (max - min);
        return (
          <g key={t}>
            <line x1={padL} y1={yy} x2={W - padR} y2={yy} className="grid-faint" strokeDasharray="2 4" />
            <text x={padL - 7} y={yy + 3} textAnchor="end" className="axis-label">
              {format(v)}
            </text>
          </g>
        );
      })}
      {showArea && <path d={area} fill={`url(#g${id})`} />}
      {showTarget && data[0].target !== undefined && (
        <path
          d={smooth(data.map((d, i) => [x(i), y(d.target ?? 0)] as [number, number]))}
          fill="none"
          stroke={targetColor}
          strokeWidth={1.3}
          strokeDasharray="4 4"
          opacity={0.8}
        />
      )}
      <path d={line} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" className="draw" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r={8} fill="transparent">
            <title>{`${data[i].label}: ${format(data[i].value)}${suffix}`}</title>
          </circle>
          <circle cx={p[0]} cy={p[1]} r={2.4} fill="var(--surface)" stroke={color} strokeWidth={1.6} />
        </g>
      ))}
      {data.map((d, i) =>
        i % Math.ceil(data.length / 6) === 0 || i === data.length - 1 ? (
          <text key={d.label} x={x(i)} y={H - 8} textAnchor="middle" className="axis-label">
            {d.label}
          </text>
        ) : null
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* donut                                                               */
/* ------------------------------------------------------------------ */

export function Donut({
  data,
  size = 180,
  thickness = 18,
  centerLabel,
  centerValue,
  colors = CHART_COLORS,
}: {
  data: Array<{ label: string; value: number }>;
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string;
  colors?: string[];
}) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const r = 42;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="Distribution">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--surface-2)" strokeWidth={thickness / 2} />
        {data.map((d, i) => {
          const len = (d.value / total) * c;
          const el = (
            <circle
              key={d.label}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={colors[i % colors.length]}
              strokeWidth={thickness / 2}
              strokeDasharray={`${Math.max(0, len - 1.5)} ${c - Math.max(0, len - 1.5)}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 50 50)"
              strokeLinecap="butt"
            >
              <title>{`${d.label}: ${d.value}`}</title>
            </circle>
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="num text-[21px] font-bold leading-none text-text1">{centerValue}</span>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-text3">{centerLabel}</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* stacked bar                                                         */
/* ------------------------------------------------------------------ */

export function StackedBar({
  segments,
  height = 14,
  rounded = true,
}: {
  segments: Array<{ label: string; value: number; color: string }>;
  height?: number;
  rounded?: boolean;
}) {
  const total = segments.reduce((s, d) => s + d.value, 0) || 1;
  return (
    <div
      className="flex w-full overflow-hidden bg-surface2"
      style={{ height, borderRadius: rounded ? 99 : 4 }}
      role="img"
      aria-label="Stacked distribution"
    >
      {segments.map((s) => (
        <div
          key={s.label}
          title={`${s.label}: ${s.value}`}
          style={{ width: `${(s.value / total) * 100}%`, background: s.color }}
        />
      ))}
    </div>
  );
}

export function Legend({
  items,
  columns,
}: {
  items: Array<{ label: string; color: string; value?: string }>;
  columns?: number;
}) {
  return (
    <div
      className="grid gap-x-4 gap-y-1.5"
      style={{ gridTemplateColumns: `repeat(${columns ?? 2}, minmax(0, 1fr))` }}
    >
      {items.map((i) => (
        <div key={i.label} className="flex items-center justify-between gap-2 text-[10.5px]">
          <span className="flex min-w-0 items-center gap-1.5 text-text2">
            <span className="h-2 w-2 shrink-0 rounded-sm" style={{ background: i.color }} />
            <span className="truncate">{i.label}</span>
          </span>
          {i.value && <span className="num shrink-0 font-semibold text-text1">{i.value}</span>}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* bars                                                                */
/* ------------------------------------------------------------------ */

export function BarChart({
  data,
  height = 180,
  color = "var(--royal-600)",
  target,
  format = (v: number) => String(v),
  horizontal = false,
}: {
  data: Array<{ label: string; value: number; color?: string }>;
  height?: number;
  color?: string;
  target?: number;
  format?: (v: number) => string;
  horizontal?: boolean;
}) {
  const max = Math.max(...data.map((d) => d.value), target ?? 0) * 1.12;
  if (horizontal) {
    return (
      <div className="space-y-2.5" role="img" aria-label="Bar chart">
        {data.map((d) => (
          <div key={d.label}>
            <div className="mb-1 flex items-center justify-between text-[10.5px]">
              <span className="text-text2">{d.label}</span>
              <span className="num font-semibold text-text1">{format(d.value)}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface2">
              <div
                className="h-full rounded-full"
                style={{ width: `${(d.value / max) * 100}%`, background: d.color ?? color }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }
  const W = 640;
  const H = height;
  const padB = 26;
  const padT = 12;
  const bw = (W - 24) / data.length;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label="Bar chart">
      {[0, 0.5, 1].map((t) => {
        const yy = padT + t * (H - padT - padB);
        return <line key={t} x1={12} y1={yy} x2={W - 12} y2={yy} className="grid-faint" strokeDasharray="2 4" />;
      })}
      {target !== undefined && (
        <line
          x1={12}
          x2={W - 12}
          y1={padT + (1 - target / max) * (H - padT - padB)}
          y2={padT + (1 - target / max) * (H - padT - padB)}
          stroke="var(--gold-500)"
          strokeWidth={1.2}
          strokeDasharray="5 4"
        />
      )}
      {data.map((d, i) => {
        const h = (d.value / max) * (H - padT - padB);
        return (
          <g key={d.label}>
            <rect
              x={12 + i * bw + bw * 0.24}
              y={H - padB - h}
              width={bw * 0.52}
              height={h}
              rx={3}
              fill={d.color ?? color}
              className="grow-bar"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <title>{`${d.label}: ${format(d.value)}`}</title>
            </rect>
            <text x={12 + i * bw + bw / 2} y={H - 8} textAnchor="middle" className="axis-label">
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* fan chart                                                           */
/* ------------------------------------------------------------------ */

export function FanChart({
  data,
  height = 230,
  color = "var(--plum-600)",
}: {
  data: Array<{ day: number; expected: number; low: number; high: number }>;
  height?: number;
  color?: string;
}) {
  const id = useId().replace(/:/g, "");
  const W = 640;
  const H = height;
  const padL = 40;
  const padR = 14;
  const padT = 12;
  const padB = 26;
  const max = Math.max(...data.map((d) => d.high)) * 1.08;
  const x = (i: number) => padL + (i / (data.length - 1)) * (W - padL - padR);
  const y = (v: number) => padT + (1 - v / max) * (H - padT - padB);
  const high = data.map((d, i) => [x(i), y(d.high)] as [number, number]);
  const low = data.map((d, i) => [x(i), y(d.low)] as [number, number]);
  const mid = data.map((d, i) => [x(i), y(d.expected)] as [number, number]);
  const band = `${smooth(high)} L ${low[low.length - 1][0]} ${low[low.length - 1][1]} ${smooth([...low].reverse()).replace(/^M/, "L")} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label="Slippage forecast fan chart">
      <defs>
        <linearGradient id={`fan${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0.04" />
        </linearGradient>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const yy = padT + t * (H - padT - padB);
        return (
          <g key={t}>
            <line x1={padL} y1={yy} x2={W - padR} y2={yy} className="grid-faint" strokeDasharray="2 4" />
            <text x={padL - 7} y={yy + 3} textAnchor="end" className="axis-label">
              ₹{(max * (1 - t)).toFixed(1)} Cr
            </text>
          </g>
        );
      })}
      <path d={band} fill={`url(#fan${id})`} stroke="none" />
      <path d={smooth(high)} fill="none" stroke={color} strokeWidth={0.9} opacity={0.4} />
      <path d={smooth(low)} fill="none" stroke={color} strokeWidth={0.9} opacity={0.4} />
      <path d={smooth(mid)} fill="none" stroke={color} strokeWidth={2.2} className="draw" />
      {data.map((d, i) =>
        i % 5 === 0 || i === data.length - 1 ? (
          <text key={d.day} x={x(i)} y={H - 8} textAnchor="middle" className="axis-label">
            {d.day === 0 ? "Today" : `+${d.day}d`}
          </text>
        ) : null
      )}
      <circle cx={x(data.length - 1)} cy={y(data[data.length - 1].expected)} r={3} fill={color} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* heatmap                                                             */
/* ------------------------------------------------------------------ */

export function Heatmap({
  rows,
  columns,
  values,
  baseColor = "#0a7e72",
  rowWidth = 110,
  cellHeight = 30,
  format = (v: number) => String(v),
}: {
  rows: string[];
  columns: string[];
  values: number[][];
  baseColor?: string;
  rowWidth?: number;
  cellHeight?: number;
  format?: (v: number) => string;
}) {
  const max = Math.max(...values.flat()) || 1;
  return (
    <div className="overflow-x-auto scroll-thin">
      <div style={{ minWidth: rowWidth + columns.length * 56 }}>
        <div className="flex" style={{ paddingLeft: rowWidth }}>
          {columns.map((c) => (
            <div key={c} className="flex-1 text-center text-[9.5px] font-semibold uppercase tracking-wide text-text3">
              {c}
            </div>
          ))}
        </div>
        {rows.map((r, ri) => (
          <div key={r} className="mt-1 flex items-center" style={{ height: cellHeight }}>
            <div className="shrink-0 pr-2 text-right text-[10.5px] text-text2" style={{ width: rowWidth }}>
              {r}
            </div>
            <div className="flex flex-1 gap-1">
              {columns.map((c, ci) => {
                const v = values[ri][ci];
                const alpha = v === 0 ? 0.04 : 0.12 + (v / max) * 0.8;
                return (
                  <div
                    key={c}
                    className="flex flex-1 items-center justify-center rounded-[4px] text-[10px] font-semibold"
                    style={{
                      background: rgba(baseColor, alpha),
                      color: alpha > 0.5 ? "#fff" : "var(--text-2)",
                      height: cellHeight - 4,
                    }}
                    title={`${r} · ${c}: ${format(v)}`}
                  >
                    {v}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* sankey                                                              */
/* ------------------------------------------------------------------ */

export function Sankey({
  flows,
  height = 280,
}: {
  flows: Array<{ from: string; to: string; count: number; amount: number }>;
  height?: number;
}) {
  const left = Array.from(new Set(flows.map((f) => f.from)));
  const right = Array.from(new Set(flows.map((f) => f.to)));
  const W = 640;
  const H = height;
  const nodeW = 11;
  const padT = 18;
  const gap = 10;
  const leftTotals = left.map((n) => flows.filter((f) => f.from === n).reduce((s, f) => s + f.count, 0));
  const rightTotals = right.map((n) => flows.filter((f) => f.to === n).reduce((s, f) => s + f.count, 0));
  const leftTotal = leftTotals.reduce((s, v) => s + v, 0) || 1;
  const rightTotal = rightTotals.reduce((s, v) => s + v, 0) || 1;
  const usable = H - padT * 2 - gap * (Math.max(left.length, right.length) - 1);
  const leftH = leftTotals.map((v) => (v / leftTotal) * usable);
  const rightH = rightTotals.map((v) => (v / rightTotal) * usable);
  const leftY: number[] = [];
  let acc = padT;
  leftH.forEach((h) => {
    leftY.push(acc);
    acc += h + gap;
  });
  const rightY: number[] = [];
  acc = padT;
  rightH.forEach((h) => {
    rightY.push(acc);
    acc += h + gap;
  });
  const leftOff = left.map(() => 0);
  const rightOff = right.map(() => 0);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label="Class migration flows">
      {flows.map((f, i) => {
        const li = left.indexOf(f.from);
        const ri = right.indexOf(f.to);
        const lh = (f.count / leftTotal) * usable;
        const rh = (f.count / rightTotal) * usable;
        const y1 = leftY[li] + leftOff[li];
        const y2 = rightY[ri] + rightOff[ri];
        leftOff[li] += lh;
        rightOff[ri] += rh;
        const color = CLASS_META[f.from as IracClass]?.color ?? CHART_COLORS[i % 8];
        const x1 = 160;
        const x2 = W - 160;
        return (
          <path
            key={`${f.from}-${f.to}`}
            d={`M ${x1} ${y1} C ${x1 + 150} ${y1}, ${x2 - 150} ${y2}, ${x2} ${y2} L ${x2} ${y2 + rh} C ${x2 - 150} ${y2 + rh}, ${x1 + 150} ${y1 + lh}, ${x1} ${y1 + lh} Z`}
            fill={color}
            opacity={0.16}
            stroke={color}
            strokeOpacity={0.12}
          >
            <title>{`${f.from} → ${f.to}: ${f.count} cases · ${inrShort(f.amount)}`}</title>
          </path>
        );
      })}
      {left.map((n, i) => {
        const color = CLASS_META[n as IracClass]?.color ?? CHART_COLORS[i % 8];
        return (
          <g key={n}>
            <rect x={160 - nodeW} y={leftY[i]} width={nodeW} height={leftH[i]} rx={2.5} fill={color} />
            <text x={160 - nodeW - 7} y={leftY[i] + leftH[i] / 2 + 3} textAnchor="end" className="axis-label" style={{ fontSize: 10, fill: "var(--text-2)" }}>
              {n}
            </text>
            <text x={160 - nodeW - 7} y={leftY[i] + leftH[i] / 2 + 14} textAnchor="end" className="axis-label" style={{ fontSize: 9 }}>
              {leftTotals[i]}
            </text>
          </g>
        );
      })}
      {right.map((n, i) => {
        const color = CLASS_META[n as IracClass]?.color ?? CHART_COLORS[i % 8];
        return (
          <g key={n}>
            <rect x={W - 160} y={rightY[i]} width={nodeW} height={rightH[i]} rx={2.5} fill={color} />
            <text x={W - 160 + nodeW + 7} y={rightY[i] + rightH[i] / 2 + 3} className="axis-label" style={{ fontSize: 10, fill: "var(--text-2)" }}>
              {n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* waterfall                                                           */
/* ------------------------------------------------------------------ */

export function Waterfall({
  items,
  height = 200,
  format = (v: number) => inrShort(v),
}: {
  items: Array<{ label: string; value: number; color?: string }>;
  height?: number;
  format?: (v: number) => string;
}) {
  const W = 640;
  const H = height;
  const padB = 30;
  const padT = 16;
  const total = items.reduce((s, i) => s + i.value, 0);
  const max = total * 1.15;
  const bw = (W - 20) / (items.length + 1);
  let acc = 0;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} role="img" aria-label="Cost waterfall">
      {[0, 0.5, 1].map((t) => (
        <line
          key={t}
          x1={10}
          x2={W - 10}
          y1={padT + t * (H - padT - padB)}
          y2={padT + t * (H - padT - padB)}
          className="grid-faint"
          strokeDasharray="2 4"
        />
      ))}
      {items.map((item, i) => {
        const h = (item.value / max) * (H - padT - padB);
        const y = H - padB - ((acc + item.value) / max) * (H - padT - padB);
        acc += item.value;
        return (
          <g key={item.label}>
            <rect
              x={10 + i * bw + bw * 0.2}
              y={y}
              width={bw * 0.6}
              height={h}
              rx={3}
              fill={item.color ?? CHART_COLORS[i]}
            >
              <title>{`${item.label}: ${format(item.value)}`}</title>
            </rect>
            <text x={10 + i * bw + bw / 2} y={y - 4} textAnchor="middle" className="axis-label" style={{ fill: "var(--text-2)", fontSize: 9.5 }}>
              {format(item.value)}
            </text>
            <text x={10 + i * bw + bw / 2} y={H - 10} textAnchor="middle" className="axis-label">
              {item.label}
            </text>
          </g>
        );
      })}
      <rect
        x={10 + items.length * bw + bw * 0.2}
        y={padT}
        width={bw * 0.6}
        height={H - padT - padB}
        rx={3}
        fill="var(--text-1)"
        opacity={0.85}
      >
        <title>{`Total: ${format(total)}`}</title>
      </rect>
      <text x={10 + items.length * bw + bw / 2} y={padT - 5} textAnchor="middle" className="axis-label" style={{ fill: "var(--text-2)", fontSize: 9.5 }}>
        {format(total)}
      </text>
      <text x={10 + items.length * bw + bw / 2} y={H - 10} textAnchor="middle" className="axis-label">
        Total
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* radar                                                               */
/* ------------------------------------------------------------------ */

export function Radar({
  axes,
  values,
  size = 230,
  color = "var(--plum-600)",
}: {
  axes: string[];
  values: number[];
  size?: number;
  color?: string;
}) {
  const c = size / 2;
  const r = size * 0.36;
  const point = (i: number, v: number) => {
    const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    return [c + Math.cos(a) * r * (v / 100), c + Math.sin(a) * r * (v / 100)];
  };
  const poly = values.map((v, i) => point(i, v).join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} role="img" aria-label="Composite score radar">
      {[25, 50, 75, 100].map((ring) => (
        <polygon
          key={ring}
          points={axes.map((_, i) => point(i, ring).join(",")).join(" ")}
          fill="none"
          stroke="var(--line)"
          strokeWidth={0.7}
          opacity={0.8}
        />
      ))}
      {axes.map((a, i) => {
        const p = point(i, 100);
        return <line key={a} x1={c} y1={c} x2={p[0]} y2={p[1]} stroke="var(--line)" strokeWidth={0.7} />;
      })}
      <polygon points={poly} fill={rgba("#0284c7", 0.16)} stroke={color} strokeWidth={1.8} />
      {values.map((v, i) => {
        const p = point(i, v);
        return <circle key={i} cx={p[0]} cy={p[1]} r={2.6} fill={color} />;
      })}
      {axes.map((a, i) => {
        const p = point(i, 122);
        return (
          <text
            key={a}
            x={p[0]}
            y={p[1]}
            textAnchor={p[0] > c + 4 ? "start" : p[0] < c - 4 ? "end" : "middle"}
            dominantBaseline="middle"
            className="axis-label"
            style={{ fontSize: 8.5 }}
          >
            {a}
          </text>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* funnel                                                              */
/* ------------------------------------------------------------------ */

export function Funnel({ data, height = 220 }: { data: Array<{ label: string; value: number }>; height?: number }) {
  const W = 640;
  const max = data[0]?.value || 1;
  const rowH = height / data.length;
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" height={height} role="img" aria-label="Delivery funnel">
      {data.map((d, i) => {
        const topW = (d.value / max) * (W * 0.68);
        const next = data[i + 1];
        const botW = next ? (next.value / max) * (W * 0.68) : topW * 0.82;
        const y = i * rowH;
        const cx = W * 0.34;
        const points = `${cx - topW / 2},${y + 2} ${cx + topW / 2},${y + 2} ${cx + botW / 2},${y + rowH - 6} ${cx - botW / 2},${y + rowH - 6}`;
        return (
          <g key={d.label}>
            <polygon points={points} fill={CHART_COLORS[i % 8]} opacity={0.88}>
              <title>{`${d.label}: ${d.value.toLocaleString("en-IN")}`}</title>
            </polygon>
            <text x={cx} y={y + rowH / 2 - 1} textAnchor="middle" fill="#fff" style={{ fontSize: 11, fontWeight: 600 }}>
              {d.value.toLocaleString("en-IN")}
            </text>
            <text x={W * 0.34 + (W * 0.68) / 2 + 16} y={y + rowH / 2 + 3} className="axis-label" style={{ fontSize: 10, fill: "var(--text-2)" }}>
              {d.label}
            </text>
            <text x={W * 0.34 + (W * 0.68) / 2 + 16} y={y + rowH / 2 + 15} className="axis-label" style={{ fontSize: 9 }}>
              {i === 0 ? "100%" : `${((d.value / max) * 100).toFixed(0)}% of sent`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* India sentiment map                                                 */
/* ------------------------------------------------------------------ */

const INDIA_PATH =
  "M152 34 C160 46 158 58 148 66 C136 74 128 84 124 96 C120 110 110 122 100 136 C88 152 78 170 70 190 C64 206 62 222 70 236 C78 250 92 254 100 264 C110 276 116 290 122 304 C128 318 134 330 142 344 C148 356 152 372 158 388 C162 400 168 414 172 424 C176 414 180 402 184 392 C190 378 196 364 200 350 C206 334 214 320 222 308 C232 294 242 282 252 272 C262 262 272 256 276 246 C280 236 274 226 268 218 C278 216 288 220 298 224 C308 228 318 228 322 218 C326 208 320 198 314 190 C306 180 296 172 288 164 C278 154 272 142 262 132 C252 122 242 114 232 104 C220 92 208 80 196 66 C184 52 168 40 152 34 Z";

export function IndiaMap({
  states,
}: {
  states: Array<{ state: string; x: number; y: number; notes: number; label: string; tone: string; trend: number }>;
}) {
  const toneColor: Record<string, string> = {
    positive: "#14a37f",
    neutral: "#c99a2e",
    negative: "#c42b4a",
    unknown: "#7b8aa8",
  };
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div className="relative mx-auto w-full max-w-[320px]">
        <svg viewBox="0 0 400 460" width="100%" role="img" aria-label="India state sentiment map">
          <defs>
            <linearGradient id="indiaFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0a7e72" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <path d={INDIA_PATH} fill="url(#indiaFill)" stroke="var(--line)" strokeWidth={1.2} />
          {states.map((s) => (
            <g key={s.state}>
              <circle
                cx={s.x}
                cy={s.y}
                r={s.tone === "unknown" ? 3.5 : 4 + Math.sqrt(s.notes) / 18}
                fill={toneColor[s.tone]}
                opacity={s.tone === "unknown" ? 0.5 : 0.9}
                stroke="var(--surface)"
                strokeWidth={1.5}
              >
                <title>{`${s.state}: ${s.label} · ${s.notes} notes`}</title>
              </circle>
              {s.tone !== "unknown" && (
                <text x={s.x + 7} y={s.y + 3} className="axis-label" style={{ fontSize: 8.5, fill: "var(--text-2)" }}>
                  {s.state}
                </text>
              )}
            </g>
          ))}
        </svg>
      </div>
      <div className="flex-1 space-y-1.5">
        {states.slice(0, 6).map((s) => (
          <div key={s.state} className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-surface2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: toneColor[s.tone] }} />
              <span className="truncate text-[11.5px] font-medium text-text1">{s.state}</span>
              {s.tone === "unknown" && <span className="tag bg-surface2 text-text3">Not enough data</span>}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="num text-[10.5px] text-text3">{s.notes.toLocaleString("en-IN")}</span>
              <span className="text-[10.5px] font-semibold" style={{ color: toneColor[s.tone] }}>
                {s.label}
              </span>
            </div>
          </div>
        ))}
        <div className="flex flex-wrap gap-3 pt-1 text-[10px] text-text3">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald" /> Cooperative</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-gold" /> Neutral</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-crimson" /> Strained</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-text3" /> Not enough data</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* field map                                                           */
/* ------------------------------------------------------------------ */

export function FieldMap({
  pins,
  height = 260,
  geofence = false,
}: {
  pins: Array<{ x: number; y: number; label: string; tone: string; verified?: boolean }>;
  height?: number;
  geofence?: boolean;
}) {
  const toneColor: Record<string, string> = {
    tier1: "#c42b4a",
    tier2: "#d98a15",
    tier3: "#009b72",
    verified: "#009b72",
    unverified: "#0284c7",
    home: "#0a7e72",
  };
  return (
    <div className="relative overflow-hidden rounded-lg border border-line" style={{ height, background: "var(--surface-2)" }}>
      <svg width="100%" height="100%" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Field map">
        <rect width="400" height="260" fill="var(--surface-2)" />
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 22} x2={400} y2={i * 22} stroke="var(--line)" strokeWidth={i % 3 === 0 ? 1.4 : 0.6} opacity={0.8} />
        ))}
        {Array.from({ length: 19 }, (_, i) => (
          <line key={`v${i}`} x1={i * 22} y1={0} x2={i * 22} y2={260} stroke="var(--line)" strokeWidth={i % 4 === 0 ? 1.4 : 0.6} opacity={0.8} />
        ))}
        <path d="M0 150 C80 130 140 180 220 160 C300 140 340 170 400 150" fill="none" stroke="#3e9bc9" strokeWidth={7} opacity={0.18} />
        <path d="M120 0 C130 60 110 120 140 180 C160 220 150 240 160 260" fill="none" stroke="var(--text-3)" strokeWidth={5} opacity={0.12} />
        {geofence && (
          <>
            <circle cx={205} cy={132} r={54} fill="#0a7e72" fillOpacity={0.07} stroke="#0a7e72" strokeDasharray="4 4" strokeWidth={1.2} />
            <circle cx={205} cy={132} r={3.5} fill="#0a7e72" />
            <circle cx={262} cy={96} r={5} fill="#0284c7" stroke="#fff" strokeWidth={1.5} />
            <line x1={205} y1={132} x2={262} y2={96} stroke="#0284c7" strokeWidth={1.2} strokeDasharray="3 3" />
          </>
        )}
        {pins.map((p, i) => (
          <g key={`${p.label}-${i}`}>
            <circle cx={p.x} cy={p.y} r={11} fill={toneColor[p.tone] ?? "#0a7e72"} opacity={0.14} />
            <circle cx={p.x} cy={p.y} r={5} fill={toneColor[p.tone] ?? "#0a7e72"} stroke="var(--surface)" strokeWidth={1.5}>
              <title>{p.label}</title>
            </circle>
            <text x={p.x + 8} y={p.y + 3} className="axis-label" style={{ fontSize: 8, fill: "var(--text-2)" }}>
              {p.label}
            </text>
          </g>
        ))}
      </svg>
      <div className="absolute bottom-2 left-2 flex gap-2 rounded-md border border-line bg-surface/90 px-2 py-1 text-[9px] text-text2 backdrop-blur">
        <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald" /> Verified</span>
        <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-plum" /> Unverified</span>
        <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-royal" /> Address</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* misc                                                                */
/* ------------------------------------------------------------------ */

export function GaugeArc({
  value,
  label,
  sublabel,
  size = 150,
  color = "var(--emerald-600)",
}: {
  value: number;
  label?: string;
  sublabel?: string;
  size?: number;
  color?: string;
}) {
  const r = 40;
  const c = Math.PI * r;
  const filled = (Math.min(100, value) / 100) * c;
  return (
    <div className="relative" style={{ width: size, height: size * 0.6 }}>
      <svg viewBox="0 0 100 56" width={size} height={size * 0.6} role="img" aria-label={label ?? "Gauge"}>
        <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="var(--surface-2)" strokeWidth={9} strokeLinecap="round" />
        <path
          d="M 10 50 A 40 40 0 0 1 90 50"
          fill="none"
          stroke={color}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${c}`}
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
        <span className="num text-[24px] font-bold leading-none" style={{ color: "var(--text-1)" }}>
          {value}%
        </span>
        {sublabel && <span className="mt-0.5 text-[9.5px] text-text3">{sublabel}</span>}
      </div>
    </div>
  );
}

export function ChartFrame({ children, height }: { children: ReactNode; height?: number }) {
  return (
    <div className="w-full" style={{ minHeight: height }}>
      {children}
    </div>
  );
}
