"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, LogIn, ShieldCheck, Sparkles } from "lucide-react";
import { useApp } from "@/components/providers";
import { LanguageSwitch, ThemeToggle } from "@/components/landing/controls";
import { authenticate, DEMO, landingFor, startSession, type StaffRole } from "@/lib/session";
import { HeroScene } from "@/components/landing/figures";
import { LogoMark } from "@/components/landing/logo";

import { LIVE_MODE } from "@/lib/live-api";
import { LiveLogin } from "@/components/live-login";

type Tab = "banker" | "borrower";
const STAFF_ROLES: StaffRole[] = ["agent", "l2", "l1", "exec"];

export default function LoginPage() { return LIVE_MODE ? <LiveLogin /> : <PrototypeLogin />; }

function PrototypeLogin() {
  const { t, setRole } = useApp();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("banker");
  const [staffRole, setStaffRole] = useState<StaffRole>("l2");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  function go(e: string, p: string, expectedTab?: Tab | "admin", requiredRole?: StaffRole) {
    const checkTab = expectedTab ?? tab;
    const roleCheck = checkTab === "banker" ? (requiredRole ?? staffRole) : undefined;
    const res = authenticate(e, p, roleCheck);
    if (!res.ok) return setError(t(res.errorKey, res.errorVars));
    if (checkTab === "borrower" && res.account.kind !== "borrower") {
      return setError(t("auth.err.useBanker"));
    }
    if (checkTab === "banker" && res.account.kind === "borrower") {
      return setError(t("auth.err.useBorrower"));
    }
    const activeRole = res.account.kind === "banker" ? (roleCheck ?? res.account.roles[0]) : undefined;
    if (activeRole) setRole(activeRole);
    startSession(res.account, activeRole);
    router.push(landingFor(res.account, activeRole));
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    setError("");
    if (!email || !password) return setError(t("auth.err.missing"));
    go(email, password);
  }

  const demo = tab === "banker" ? DEMO[staffRole] : DEMO.borrower;

  return (
    <div className="rq-auth">
      <aside className="rq-auth-art">
        <Link
          href="/"
          style={{
            color: "#fff",
            textDecoration: "none",
            fontWeight: 800,
            fontSize: 22,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <LogoMark size={40} plate />
          <span>
            Recover<span style={{ color: "#5eead4" }}>IQ</span>
          </span>
        </Link>
        <div>
          <h2>{t("auth.art.loginTitle")}</h2>
          <p>{t("auth.art.loginDesc")}</p>
          <HeroScene />
        </div>
        <small style={{ opacity: 0.78 }}>{t("auth.art.loginFoot")}</small>
      </aside>

      <main className="rq-auth-main">
        <div className="rq-auth-topbar">
          <Link href="/" className="rq-btn rq-btn-ghost rq-btn-sm">
            <ArrowLeft size={14} /> {t("auth.backHome")}
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <LanguageSwitch />
            <ThemeToggle />
          </div>
        </div>

        <div className="rq-auth-box">
          <h1>{t("auth.signin.title")}</h1>
          <p className="sub">{t("auth.signin.sub")}</p>

          <div className="rq-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "banker"}
              data-on={tab === "banker"}
              onClick={() => {
                setTab("banker");
                setError("");
              }}
            >
              {t("auth.tab.banker")}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "borrower"}
              data-on={tab === "borrower"}
              onClick={() => {
                setTab("borrower");
                setError("");
              }}
            >
              {t("auth.tab.borrower")}
            </button>
          </div>

          {tab === "banker" && (
            <div className="rq-field">
              <label>{t("auth.selectRole")}</label>
              <div className="grid grid-cols-2 gap-1.5">
                {STAFF_ROLES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setStaffRole(r);
                      setError("");
                    }}
                    style={{
                      padding: "9px 10px",
                      borderRadius: 10,
                      border: `1px solid ${staffRole === r ? "var(--royal-600)" : "var(--line)"}`,
                      background: staffRole === r ? "var(--ice-100)" : "var(--surface)",
                      color: staffRole === r ? "var(--royal-600)" : "var(--text-2)",
                      fontSize: 12.5,
                      fontWeight: 700,
                      cursor: "pointer",
                      textAlign: "left",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <ShieldCheck size={13} />
                    <span>{t(`role.${r}`)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {error ? (
            <div className="rq-error" role="alert">
              {error}
            </div>
          ) : null}

          <form onSubmit={submit}>
            <div className="rq-field">
              <label htmlFor="em">{tab === "banker" ? t("auth.workEmail") : t("auth.email")}</label>
              <input
                id="em"
                className="rq-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={tab === "banker" ? `${staffRole}@demo.recoveriq.in` : "you@example.com"}
              />
            </div>
            <div className="rq-field" style={{ position: "relative" }}>
              <label htmlFor="pw">{t("auth.password")}</label>
              <input
                id="pw"
                className="rq-input"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
              <button
                type="button"
                aria-label={t("auth.showPw")}
                onClick={() => setShow(!show)}
                style={{
                  position: "absolute",
                  right: 12,
                  bottom: 12,
                  border: 0,
                  background: "none",
                  cursor: "pointer",
                  color: "var(--text-3)",
                }}
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <button type="submit" className="rq-btn rq-btn-primary" style={{ width: "100%" }}>
              <LogIn size={16} />{" "}
              {tab === "banker"
                ? t("auth.demo.enterRole", { role: t(`role.${staffRole}`) })
                : t("auth.signin.btn")}
            </button>
          </form>

          <div className="rq-demo-box">
            <b>
              <Sparkles size={13} style={{ verticalAlign: -2, marginRight: 5 }} />
              {tab === "banker"
                ? t("auth.demo.roleLabel", { role: t(`role.${staffRole}`) })
                : t("auth.demo.borrowerLabel")}
            </b>
            <code>
              {demo.email}
              <br />
              {demo.password}
            </code>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button
                type="button"
                className="rq-btn rq-btn-ghost rq-btn-sm"
                onClick={() => {
                  setEmail(demo.email);
                  setPassword(demo.password);
                  setError("");
                }}
              >
                {t("auth.demo.fill")}
              </button>
              <button
                type="button"
                className={`rq-btn rq-btn-sm ${tab === "banker" ? "rq-btn-primary" : "rq-btn-green"}`}
                onClick={() => go(demo.email, demo.password, tab, tab === "banker" ? staffRole : undefined)}
              >
                {tab === "banker"
                  ? t("auth.demo.enterRole", { role: t(`role.${staffRole}`) })
                  : t("auth.demo.enterBorrower")}
              </button>
            </div>
            <p style={{ margin: "10px 0 0", fontSize: 12, color: "var(--text-2)" }}>
              {tab === "banker" ? t("auth.demo.roleLockedHint") : t("auth.demo.borrowerHint")}
            </p>
          </div>

          <p className="rq-auth-link">
            {t("auth.newHere")} <Link href="/register">{t("auth.createAccount")}</Link> ·{" "}
            <Link
              href="/login?admin=1"
              onClick={(e) => {
                e.preventDefault();
                go(DEMO.admin.email, DEMO.admin.password, "admin");
              }}
            >
              {t("auth.adminDemo")}
            </Link>
          </p>
          <p style={{ marginTop: 10, fontSize: 11.5, color: "var(--text-3)", textAlign: "center" }}>
            {t("demo.storageNote")}
          </p>
        </div>
      </main>
    </div>
  );
}
