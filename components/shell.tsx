"use client";

import { useEffect, useState, type ComponentType } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeftRight,
  Award,
  Banknote,
  Briefcase,
  Cpu,
  FileCheck2,
  FileSpreadsheet,
  FlaskConical,
  Handshake,
  LayoutDashboard,
  Lock,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Network,
  Scale,
  ShieldCheck,
  Sliders,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers";
import { LogoMark } from "@/components/landing/logo";
import { LanguageSwitch, ThemeToggle } from "@/components/landing/controls";
import { endSession, getSession, getSessionRole, NAV, type Account, type StaffRole } from "@/lib/session";

import { LIVE_MODE, liveMe, liveLogout, ApiError, type LiveStaff } from "@/lib/live-api";
import { LiveWorkspace, LIVE_ROUTES } from "@/components/live-workspace";

type NavGroup = "workspace" | "field" | "insight" | "admin";

const NAV_META: Record<
  string,
  { key: string; group: NavGroup; Icon: ComponentType<{ size?: number; className?: string }> }
> = {
  "/dashboard": { key: "nav.dashboard", group: "workspace", Icon: LayoutDashboard },
  "/agent": { key: "nav.agent", group: "field", Icon: Briefcase },
  "/cases": { key: "nav.cases", group: "workspace", Icon: Briefcase },
  "/intake": { key: "nav.intake", group: "admin", Icon: FileSpreadsheet },
  "/irac": { key: "nav.irac", group: "insight", Icon: Scale },
  "/allocation": { key: "nav.allocation", group: "workspace", Icon: Network },
  "/visits": { key: "nav.visits", group: "field", Icon: MapPin },
  "/promises": { key: "nav.promises", group: "field", Icon: Handshake },
  "/payments": { key: "nav.payments", group: "field", Icon: Banknote },
  "/communications": { key: "nav.communications", group: "field", Icon: MessageSquare },
  "/compliance": { key: "nav.compliance", group: "admin", Icon: ShieldCheck },
  "/leaderboard": { key: "nav.leaderboard", group: "insight", Icon: Award },
  "/models": { key: "nav.models", group: "insight", Icon: Cpu },
  "/config": { key: "nav.config", group: "admin", Icon: Sliders },
  "/simulation": { key: "nav.simulation", group: "insight", Icon: FlaskConical },
  "/audit": { key: "nav.audit", group: "admin", Icon: FileCheck2 },
};

const GROUPS: Array<{ id: NavGroup; labelKey: string }> = [
  { id: "workspace", labelKey: "nav.workspace" },
  { id: "field", labelKey: "nav.field" },
  { id: "insight", labelKey: "nav.insight" },
  { id: "admin", labelKey: "nav.admin" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { role, setRole, t } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const [me, setMe] = useState<Account | null>(null);
  const [open, setOpen] = useState(false);
  const [liveStaff,setLiveStaff]=useState<LiveStaff|null>(null);
  const [sessionError,setSessionError]=useState("");

  useEffect(() => {
    if (LIVE_MODE) {
      let cancelled=false;
      setSessionError("");
      liveMe().then(staff=>{ if(cancelled)return;const r:StaffRole=staff.role==="executive"?"exec":staff.role;setRole(r);setLiveStaff(staff);setMe({id:staff.id,name:staff.username,email:staff.username,password:"",kind:"banker",roles:[r],status:"active",created:""}); }).catch(e=>{if(cancelled)return;setMe(null);setLiveStaff(null);if(e instanceof ApiError&&e.status===401)router.replace("/login");else setSessionError(e instanceof Error?e.message:"Unable to verify session");});
      return ()=>{cancelled=true;};
    }
    const s = getSession();
    if (!s) return router.replace("/login");
    if (s.kind === "borrower") return router.replace("/borrower");
    if (s.kind === "admin") return router.replace("/admin");
    setMe(s);
    const pinned = getSessionRole();
    const resolved = pinned && s.roles.includes(pinned) ? pinned : s.roles[0];
    if (resolved !== role) setRole(resolved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, pathname]);

  useEffect(() => setOpen(false), [pathname]);

  if (!me) return LIVE_MODE ? <div className="p-6"><p role="status">{sessionError || "Verifying staff session…"}</p>{sessionError&&<Link href="/login" className="btn btn-secondary mt-3">Return to sign in</Link>}</div> : null;
  const current = (me.roles.includes(role as StaffRole) ? role : me.roles[0]) as StaffRole;
  const items = NAV.filter((n) => n.roles.includes(current) && (!LIVE_MODE || LIVE_ROUTES.includes(n.href)));
  const route = NAV.find((n) => pathname === n.href || pathname.startsWith(n.href + "/"));
  const allowed = LIVE_MODE ? !!route && LIVE_ROUTES.includes(route.href) && route.roles.includes(current) : !route || route.roles.includes(current);
  const homeHref = current === "agent" ? "/agent" : "/dashboard";

  return (
    <div className="rq-app">
      <div className="rq-side-backdrop" data-open={open} onClick={() => setOpen(false)} aria-hidden />
      <aside className="rq-side scroll-thin" data-open={open}>
        <Link href="/" className="brand" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <LogoMark size={34} plate />
          <span>
            Recover<span className="iq">IQ</span>
          </span>
        </Link>

        <div
          style={{
            margin: "0 6px 8px",
            padding: "8px 10px",
            borderRadius: 10,
            background: "rgba(94, 234, 212, 0.1)",
            border: "1px solid rgba(94, 234, 212, 0.22)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 11.5,
            fontWeight: 700,
            color: "#99f6e4",
          }}
        >
          <span>{t("shell.roleView", { role: t(`role.${current}`) })}</span>
          <Lock size={12} />
        </div>

        {GROUPS.map((grp) => {
          const groupItems = items.filter((n) => (NAV_META[n.href]?.group ?? "workspace") === grp.id);
          if (!groupItems.length) return null;
          return (
            <div key={grp.id}>
              <div className="sec">{t(grp.labelKey)}</div>
              {groupItems.map((n) => {
                const meta = NAV_META[n.href];
                const Icon = meta?.Icon ?? LayoutDashboard;
                const active = pathname === n.href || pathname.startsWith(n.href + "/");
                return (
                  <Link key={n.href} href={n.href} className="item" data-on={active}>
                    <Icon size={15} className="shrink-0 opacity-90" />
                    <span className="truncate">{meta ? t(meta.key) : n.label}</span>
                  </Link>
                );
              })}
            </div>
          );
        })}

        <div className="me">
          <b>{me.name}</b>
          <div className="truncate opacity-80">{me.email}</div>
          <div style={{ display: "grid", gap: 6, marginTop: 10 }}>
            <Link
              href="/login"
              className="rq-btn rq-btn-sm"
              style={{
                width: "100%",
                background: "rgba(255,255,255,0.1)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.14)",
              }}
            >
              <ArrowLeftRight size={12} /> {t("shell.switchUser")}
            </Link>
            <button
              type="button"
              className="rq-btn rq-btn-sm"
              style={{
                width: "100%",
                background: "transparent",
                color: "#cde2ec",
                borderColor: "rgba(255,255,255,0.12)",
              }}
              onClick={async () => {
                if(LIVE_MODE){try{await liveLogout();setMe(null);setLiveStaff(null);router.replace("/login");}catch(e){if(e instanceof ApiError&&e.status===401){router.replace("/login");return;}setSessionError(e instanceof Error?e.message:"Logout failed");}return;}
                endSession();
                router.push("/login");
              }}
            >
              <LogOut size={12} /> {t("top.signout")}
            </button>
          </div>
        </div>
      </aside>

      <div style={{ minWidth: 0, display: "flex", flexDirection: "column" }}>
        <header className="rq-top">
          <button
            type="button"
            className="rq-btn rq-btn-ghost rq-btn-sm rq-menu"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>

          {me.roles.length > 1 ? (
            <div className="rq-roles" role="group" aria-label={t("top.role")}>
              {me.roles.map((r) => (
                <button key={r} type="button" data-on={current === r} onClick={() => setRole(r)}>
                  {t(`role.${r}`)}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-ice px-3 py-1.5 text-[12px] font-bold text-royal">
                <ShieldCheck size={13} />
                {t(`role.${current}`)}
              </span>
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-text3">
                <Lock size={11} /> {t("shell.lockedBadge")}
              </span>
            </div>
          )}

          <span className="grow" />
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-line bg-surface2 px-2.5 py-1 text-[11px] font-semibold text-text2">
            <Activity size={11} className="text-emerald" />
            {LIVE_MODE ? "Backend connected" : t("top.live")}
          </span>
          <LanguageSwitch />
          <ThemeToggle />
        </header>

        <main className="rq-content">
          {sessionError && <div className="card p-3 mb-3" role="alert">{sessionError}</div>}
          {allowed ? (
            LIVE_MODE ? (liveStaff ? <LiveWorkspace key={liveStaff.id+pathname} pathname={pathname} staff={liveStaff}/> : null) : children
          ) : (
            <div className="rq-denied">
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: "var(--ice-100)",
                  color: "var(--royal-600)",
                  display: "grid",
                  placeItems: "center",
                  margin: "0 auto",
                }}
              >
                <Lock size={28} />
              </div>
              <h2>{LIVE_MODE && route && !LIVE_ROUTES.includes(route.href) ? "Module not connected yet" : t("shell.deniedTitle", { role: t(`role.${current}`) })}</h2>
              <p>
                {LIVE_MODE && route && !LIVE_ROUTES.includes(route.href) ? "This workflow is still being migrated to the backend. No prototype records are shown in connected mode." : t("shell.deniedBody", {
                  roles: route?.roles.map((r) => t(`role.${r}`)).join(", ") ?? "",
                })}
              </p>
              <Link href={homeHref} className="rq-btn rq-btn-primary">
                {t("shell.backDash")}
              </Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
