"use client";

/* Original animated flat-vector figures in RecoverIQ's Teal & Navy brand palette. */

function Person({
  x,
  y,
  skin = "#f2c19c",
  shirt,
  pants = "#0b1f3a",
  hair = "#0b1f3a",
  s = 1,
  wave = false,
  briefcase = false,
  delay = 0,
}: {
  x: number;
  y: number;
  skin?: string;
  shirt: string;
  pants?: string;
  hair?: string;
  s?: number;
  wave?: boolean;
  briefcase?: boolean;
  delay?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="rq-bob" style={{ animationDelay: `${delay}s` }}>
        {/* torso */}
        <rect x="-15" y="22" width="30" height="44" rx="13" fill={shirt} />
        {/* collar detail */}
        <path d="M-6 22 L0 30 L6 22" fill="#ffffff" opacity="0.28" />
        {/* legs */}
        <rect x="-11" y="64" width="9" height="33" rx="4.5" fill={pants} />
        <rect x="2" y="64" width="9" height="33" rx="4.5" fill={pants} />
        {/* shoes */}
        <ellipse cx="-6.5" cy="97" rx="6" ry="3" fill="#071324" />
        <ellipse cx="6.5" cy="97" rx="6" ry="3" fill="#071324" />
        {/* head */}
        <circle cx="0" cy="8" r="14.5" fill={skin} />
        <path d="M-14.5 6 Q-12 -10 2 -9 Q15 -8 14.5 6 Q7 -1 -4 0 Q-11 1 -14.5 6Z" fill={hair} />
        <circle cx="-4.8" cy="9" r="1.5" fill="#0b1f3a" />
        <circle cx="4.8" cy="9" r="1.5" fill="#0b1f3a" />
        <path d="M-3.5 14.5 Q0 17.5 3.5 14.5" stroke="#0b1f3a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* left arm */}
        <rect x="-24" y="25" width="9" height="29" rx="4.5" fill={shirt} />
        {briefcase && (
          <g transform="translate(-30 50)">
            <rect width="18" height="13" rx="3" fill="#b46914" />
            <rect x="5" y="-3" width="8" height="4" rx="1.5" fill="none" stroke="#b46914" strokeWidth="1.8" />
            <rect x="7" y="5" width="4" height="2.5" rx="1" fill="#fef0d2" />
          </g>
        )}
        {/* right arm */}
        <g className={wave ? "rq-wave" : undefined} style={{ transformOrigin: "20px 28px" }}>
          <rect
            x="15"
            y="24"
            width="9"
            height="29"
            rx="4.5"
            fill={shirt}
            transform={wave ? "rotate(-34 20 28)" : undefined}
          />
        </g>
      </g>
    </g>
  );
}

function Gear({ x, y, r = 18, fill = "#0a7e72", reverse = false }: { x: number; y: number; r?: number; fill?: string; reverse?: boolean }) {
  const teeth = 8;
  const inner = r * 0.72;
  const outer = r;
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a1 = (i * Math.PI) / teeth;
    const a2 = ((i + 0.55) * Math.PI) / teeth;
    const rad = i % 2 === 0 ? outer : inner;
    pts.push(`${(Math.cos(a1) * rad).toFixed(1)},${(Math.sin(a1) * rad).toFixed(1)}`);
    pts.push(`${(Math.cos(a2) * rad).toFixed(1)},${(Math.sin(a2) * rad).toFixed(1)}`);
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={reverse ? "rq-spin-rev" : "rq-spin"}>
        <polygon points={pts.join(" ")} fill={fill} opacity="0.22" />
        <circle cx="0" cy="0" r={r * 0.36} fill="var(--paper, #f5f9fa)" />
      </g>
    </g>
  );
}

export function HeroScene() {
  return (
    <svg
      className="rq-scene"
      viewBox="0 0 560 430"
      role="img"
      aria-label="Borrower, field specialist and banker connected around one shared RecoverIQ case"
    >
      <defs>
        <linearGradient id="hs-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0a7e72" stopOpacity=".20" />
          <stop offset="0.55" stopColor="#0284c7" stopOpacity=".14" />
          <stop offset="1" stopColor="#0b1f3a" stopOpacity=".12" />
        </linearGradient>
        <linearGradient id="hs-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#edf7f6" />
        </linearGradient>
        <linearGradient id="hs-wave" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b1f3a" stopOpacity=".09" />
          <stop offset="1" stopColor="#00a878" stopOpacity=".14" />
        </linearGradient>
        <path id="hs-path1" d="M138 242 Q200 132 276 176" />
        <path id="hs-path2" d="M418 244 Q358 138 302 178" />
      </defs>

      {/* Ambient backdrop & subtle wave */}
      <ellipse cx="280" cy="204" rx="250" ry="184" fill="url(#hs-bg)" className="rq-pulse" />
      <path d="M24 352 Q165 304 290 342 T536 320 L536 408 L24 408 Z" fill="url(#hs-wave)" />

      {/* Rotating engineering gears & floating accents */}
      <Gear x={94} y={84} r={24} fill="#0a7e72" />
      <Gear x={128} y={62} r={14} fill="#0284c7" reverse />
      <Gear x={468} y={88} r={22} fill="#0b1f3a" reverse />
      <circle cx="510" cy="148" r="6" fill="#00a878" className="rq-float" style={{ animationDelay: ".7s" }} />
      <circle cx="62" cy="166" r="5" fill="#d98a15" className="rq-float" style={{ animationDelay: "1.2s" }} />

      {/* Dashed connector arcs */}
      <path d="M138 242 Q200 132 276 176" fill="none" stroke="#0a7e72" strokeWidth="1.8" strokeDasharray="5 5" opacity="0.45" />
      <path d="M418 244 Q358 138 302 178" fill="none" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="5 5" opacity="0.45" />

      {/* Central RecoverIQ Case Hub */}
      <g className="rq-float" style={{ animationDuration: "5s" }}>
        <rect x="176" y="76" width="208" height="172" rx="18" fill="url(#hs-card)" stroke="#c7dfe2" strokeWidth="1.4" />
        {/* Navy header bar */}
        <rect x="176" y="76" width="208" height="32" rx="18" fill="#0b1f3a" />
        <rect x="176" y="94" width="208" height="14" fill="#0b1f3a" />
        <circle cx="194" cy="92" r="4" fill="#00a878" />
        <rect x="204" y="88.5" width="76" height="7" rx="3.5" fill="#ffffff" opacity="0.88" />
        <rect x="322" y="87" width="46" height="10" rx="5" fill="#0a7e72" />

        {/* Case skeleton lines */}
        <rect x="194" y="120" width="104" height="7" rx="3.5" fill="#cfe3e5" />
        <rect x="194" y="133" width="76" height="6" rx="3" fill="#deecef" />

        {/* Animated semicircular / ring score gauge */}
        <circle cx="230" cy="192" r="30" fill="none" stroke="#e2f0f1" strokeWidth="9" />
        <circle
          cx="230"
          cy="192"
          r="30"
          fill="none"
          stroke="#0a7e72"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="188"
          strokeDashoffset="188"
          transform="rotate(-90 230 192)"
        >
          <animate attributeName="stroke-dashoffset" values="188;44;44;188" dur="6s" repeatCount="indefinite" />
        </circle>
        <text x="230" y="197" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0b1f3a">
          78
        </text>

        {/* Verified emerald-teal shield */}
        <g transform="translate(296 154)">
          <path d="M26 2 L48 11 V28 Q48 45 26 54 Q4 45 4 28 V11Z" fill="#d6f5ea" stroke="#009b72" strokeWidth="2" />
          <path
            d="M17 28 l7 7 l14 -15"
            stroke="#009b72"
            strokeWidth="3.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="34"
            strokeDashoffset="34"
          >
            <animate attributeName="stroke-dashoffset" values="34;34;0;0;34" keyTimes="0;.35;.55;.9;1" dur="6s" repeatCount="indefinite" />
          </path>
        </g>
        {/* Trend arrow accent */}
        <path d="M286 226 L310 218 L330 222 L362 206" fill="none" stroke="#0284c7" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Flowing rupee coins from Borrower -> Case Hub */}
      {[0, 1.3, 2.6].map((d) => (
        <g key={d}>
          <circle r="8.5" fill="#fef0d2" stroke="#d98a15" strokeWidth="1.6">
            <animateMotion dur="3.9s" begin={`${d}s`} repeatCount="indefinite">
              <mpath href="#hs-path1" />
            </animateMotion>
            <animate attributeName="opacity" values="0;1;1;0" dur="3.9s" begin={`${d}s`} repeatCount="indefinite" />
          </circle>
          <text fontSize="9.5" fontWeight="800" fill="#9a5e04" textAnchor="middle" dy="3.2">
            ₹
            <animateMotion dur="3.9s" begin={`${d}s`} repeatCount="indefinite">
              <mpath href="#hs-path1" />
            </animateMotion>
            <animate attributeName="opacity" values="0;1;1;0" dur="3.9s" begin={`${d}s`} repeatCount="indefinite" />
          </text>
        </g>
      ))}

      {/* Flowing verified slips from Banker -> Case Hub */}
      {[0.7, 2.0].map((d) => (
        <rect key={d} width="13" height="9" rx="2.5" x="-6.5" y="-4.5" fill="#0284c7">
          <animateMotion dur="3.9s" begin={`${d}s`} repeatCount="indefinite">
            <mpath href="#hs-path2" />
          </animateMotion>
          <animate attributeName="opacity" values="0;1;1;0" dur="3.9s" begin={`${d}s`} repeatCount="indefinite" />
        </rect>
      ))}

      {/* Left: Borrower with smartphone */}
      <Person x={96} y={242} shirt="#009b72" pants="#0b1f3a" hair="#1a2c42" wave />
      <g className="rq-bob" style={{ animationDelay: ".25s" }}>
        <rect x="113" y="256" width="18" height="30" rx="4.5" fill="#0b1f3a" />
        <rect x="116" y="260" width="12" height="20" rx="2" fill="#2dd4bf" />
        <text x="122" y="274" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0b1f3a">₹</text>
      </g>

      {/* Right: Banker / Analyst with recovery analytics screen */}
      <Person x={456} y={242} shirt="#0a7e72" pants="#0b1f3a" hair="#0b1f3a" skin="#e6b08a" delay={0.4} />
      <g transform="translate(388 292)">
        <rect width="126" height="76" rx="11" fill="#ffffff" stroke="#c7dfe2" strokeWidth="1.3" />
        <rect x="10" y="10" width="44" height="5" rx="2.5" fill="#0b1f3a" opacity="0.7" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={14 + i * 21}
            y={22}
            width="13"
            height="42"
            rx="3.5"
            fill={["#0b1f3a", "#0a7e72", "#00a878", "#0284c7", "#d98a15"][i]}
            style={{
              transformOrigin: `${20.5 + i * 21}px 64px`,
              animation: `rq-grow 3.1s ease-in-out ${i * 0.24}s infinite`,
            }}
          />
        ))}
      </g>

      {/* Bottom road + walking field specialist with GPS pin */}
      <path d="M34 396 H526" stroke="#b9d6da" strokeWidth="3" strokeDasharray="5 10" strokeLinecap="round" className="rq-road" />
      <g>
        <animateTransform attributeName="transform" type="translate" values="66 0;360 0;66 0" dur="14s" repeatCount="indefinite" />
        <g transform="translate(0 316) scale(.60)">
          <Person x={0} y={0} shirt="#0284c7" pants="#0b1f3a" hair="#1a2c42" briefcase delay={0.1} />
        </g>
        <g className="rq-bounce">
          <path d="M0 292 c-10 -12 -10 -26 0 -26 s10 14 0 26z" fill="#0a7e72" transform="translate(0 -4)" />
          <circle cx="0" cy="279" r="3.6" fill="#ffffff" />
        </g>
      </g>
    </svg>
  );
}

export function MiniFigure({ kind }: { kind: "banker" | "borrower" | "admin" }) {
  const color = kind === "banker" ? "#0a7e72" : kind === "borrower" ? "#009b72" : "#0b1f3a";
  const halo = kind === "banker" ? "#0a7e72" : kind === "borrower" ? "#00a878" : "#0284c7";
  return (
    <svg className="rq-mini" viewBox="0 0 220 138" aria-hidden>
      <ellipse cx="110" cy="72" rx="96" ry="56" fill={halo} opacity=".11" className="rq-pulse" />
      <Gear x={182} y={32} r={14} fill={halo} />
      <Person x={66} y={24} shirt={color} pants="#0b1f3a" hair="#1a2c42" s={0.92} wave delay={0.2} />
      {kind === "banker" && (
        <g transform="translate(114 48)">
          <rect width="74" height="54" rx="10" fill="#ffffff" stroke="#c7dfe2" strokeWidth="1.2" />
          <rect x="8" y="8" width="32" height="4.5" rx="2" fill="#0b1f3a" opacity="0.65" />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={11 + i * 14}
              y={18}
              width="9"
              height="28"
              rx="2.5"
              fill={["#0b1f3a", "#0a7e72", "#00a878", "#0284c7"][i]}
              style={{
                transformOrigin: `${15.5 + i * 14}px 46px`,
                animation: `rq-grow 3s ease-in-out ${i * 0.22}s infinite`,
              }}
            />
          ))}
        </g>
      )}
      {kind === "borrower" && (
        <g>
          <path d="M90 64 Q134 22 172 68" fill="none" stroke="#009b72" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.5" />
          <circle r="7.5" fill="#fef0d2" stroke="#d98a15" strokeWidth="1.6">
            <animateMotion dur="2.6s" repeatCount="indefinite" path="M90 64 Q134 22 172 68" />
          </circle>
          <g transform="translate(152 62)">
            <path d="M20 0 L38 7 V21 Q38 35 20 42 Q2 35 2 21 V7Z" fill="#d6f5ea" stroke="#009b72" strokeWidth="2" />
            <path d="M12 21 l6 6 l10 -11" stroke="#009b72" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )}
      {kind === "admin" && (
        <g transform="translate(126 48)">
          <rect x="0" y="10" width="66" height="44" rx="9" fill="#ffffff" stroke="#c7dfe2" strokeWidth="1.2" />
          <rect x="9" y="20" width="24" height="5" rx="2.5" fill="#0a7e72" />
          <rect x="9" y="30" width="38" height="4" rx="2" fill="#cfe3e5" />
          <rect x="9" y="39" width="30" height="4" rx="2" fill="#cfe3e5" />
          <g transform="translate(40 0)" className="rq-float">
            <path d="M18 0 L34 6 V19 Q34 31 18 38 Q2 31 2 19 V6Z" fill="#e2f6f3" stroke="#0a7e72" strokeWidth="2" />
            <path d="M11 19 l5 5 l10 -10" stroke="#0a7e72" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )}
    </svg>
  );
}

export function SpotFigure({ kind }: { kind: "clock" | "target" | "files" }) {
  return (
    <svg className="rq-spot" viewBox="0 0 64 64" aria-hidden>
      <circle cx="32" cy="32" r="28" fill="var(--ice-100, #e2f6f3)" />
      {kind === "clock" && (
        <g>
          <circle cx="32" cy="32" r="16" fill="#ffffff" stroke="#0a7e72" strokeWidth="2.4" />
          <line x1="32" y1="32" x2="32" y2="21" stroke="#0b1f3a" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="32" y1="32" x2="41" y2="35" stroke="#00a878" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="48" cy="18" r="6" fill="#d98a15" className="rq-pulse" />
        </g>
      )}
      {kind === "target" && (
        <g>
          <circle cx="32" cy="32" r="17" fill="#ffffff" stroke="#0284c7" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="10" fill="none" stroke="#0a7e72" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="4" fill="#00a878" className="rq-pulse" />
          <path d="M46 18 L34 30" stroke="#0b1f3a" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}
      {kind === "files" && (
        <g>
          <rect x="18" y="16" width="20" height="26" rx="4" fill="#ffffff" stroke="#0b1f3a" strokeWidth="2" />
          <rect x="26" y="22" width="20" height="26" rx="4" fill="#e2f6f3" stroke="#0a7e72" strokeWidth="2" className="rq-bob" />
          <line x1="31" y1="30" x2="41" y2="30" stroke="#0a7e72" strokeWidth="2" strokeLinecap="round" />
          <line x1="31" y1="36" x2="39" y2="36" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
