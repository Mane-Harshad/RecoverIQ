"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, UserPlus } from "lucide-react";
import { useApp } from "@/components/providers";
import { LanguageSwitch, ThemeToggle } from "@/components/landing/controls";
import { authenticate, landingFor, register, ROLE_LABEL, startSession, type StaffRole } from "@/lib/session";
import { HeroScene } from "@/components/landing/figures";
import { LogoMark } from "@/components/landing/logo";

export default function RegisterPage() {
  const { t } = useApp();
  const router = useRouter();
  const [kind, setKind] = useState<"banker" | "borrower">("borrower");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<StaffRole>("agent");
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setDone("");
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || password.length < 6) {
      return setError(t("auth.err.regInvalid"));
    }
    const res = register({ name, email, password, kind, role });
    if (!res.ok) return setError(res.errorKey ? t(res.errorKey) : res.error ?? "Could not register.");
    if (res.status === "active") {
      const auth = authenticate(email, password);
      if (auth.ok) {
        startSession(auth.account);
        return router.push(landingFor(auth.account));
      }
    }
    setDone(t("auth.reg.done"));
  }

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
          <h2>{t("auth.art.regTitle")}</h2>
          <p>{t("auth.art.regDesc")}</p>
          <HeroScene />
        </div>
        <small style={{ opacity: 0.78 }}>{t("auth.art.regFoot")}</small>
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
          <h1>{t("auth.reg.title")}</h1>
          <p className="sub">{t("auth.reg.sub")}</p>

          <div className="rq-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={kind === "borrower"}
              data-on={kind === "borrower"}
              onClick={() => {
                setKind("borrower");
                setError("");
                setDone("");
              }}
            >
              {t("auth.reg.borrower")}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={kind === "banker"}
              data-on={kind === "banker"}
              onClick={() => {
                setKind("banker");
                setError("");
                setDone("");
              }}
            >
              {t("auth.reg.banker")}
            </button>
          </div>

          {error ? <div className="rq-error" role="alert">{error}</div> : null}
          {done ? <div className="rq-ok" role="status">{done}</div> : null}

          <form onSubmit={submit}>
            <div className="rq-field">
              <label htmlFor="reg-name">{t("auth.reg.name")}</label>
              <input id="reg-name" className="rq-input" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="rq-field">
              <label htmlFor="reg-email">{t("auth.email")}</label>
              <input id="reg-email" className="rq-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="rq-field">
              <label htmlFor="reg-pw">{t("auth.password")}</label>
              <input id="reg-pw" className="rq-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {kind === "banker" ? (
              <div className="rq-field">
                <label htmlFor="reg-role">{t("auth.reg.role")}</label>
                <select id="reg-role" className="rq-input" value={role} onChange={(e) => setRole(e.target.value as StaffRole)}>
                  {(Object.keys(ROLE_LABEL) as StaffRole[]).map((r) => (
                    <option key={r} value={r}>
                      {t(`role.${r}`)}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}
            <button className="rq-btn rq-btn-primary" style={{ width: "100%" }} type="submit">
              <UserPlus size={16} /> {kind === "banker" ? t("auth.reg.reqBtn") : t("auth.reg.createBtn")}
            </button>
          </form>

          <p className="rq-auth-link">
            {t("auth.reg.already")} <Link href="/login">{t("auth.signin.btn")}</Link>
          </p>
          <p style={{ marginTop: 10, fontSize: 11.5, color: "var(--text-3)", textAlign: "center" }}>
            {t("demo.storageNote")}
          </p>
        </div>
      </main>
    </div>
  );
}
