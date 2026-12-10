"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/providers";
import { LanguageSwitch, ThemeToggle } from "@/components/landing/controls";
import { LogoMark } from "@/components/landing/logo";
import {
  authenticate,
  DEMO,
  endSession,
  getSession,
  loadAccounts,
  loadEvents,
  logGrant,
  ROLE_LABEL,
  saveAccounts,
  startSession,
  type Account,
  type GrantEvent,
  type StaffRole,
} from "@/lib/session";

const ROLES = Object.keys(ROLE_LABEL) as StaffRole[];

export default function AdminPage() {
  const { t } = useApp();
  const router = useRouter();
  const [me, setMe] = useState<Account | null>(null);
  const [users, setUsers] = useState<Account[]>([]);
  const [events, setEvents] = useState<GrantEvent[]>([]);

  useEffect(() => {
    const s = getSession();
    if (!s) return router.replace("/login");
    if (s.kind !== "admin") return router.replace(s.kind === "borrower" ? "/borrower" : "/dashboard");
    setMe(s);
    setUsers(loadAccounts());
    setEvents(loadEvents());
  }, [router]);

  function update(id: string, patch: Partial<Account>, text: string) {
    const next = users.map((u) => (u.id === id ? { ...u, ...patch } : u));
    setUsers(next);
    saveAccounts(next);
    logGrant(me?.email ?? "admin", text);
    setEvents(loadEvents());
  }

  function toggleRole(u: Account, r: StaffRole) {
    const roles = u.roles.includes(r) ? u.roles.filter((x) => x !== r) : [...u.roles, r];
    if (!roles.length) return;
    update(u.id, { roles }, `${me?.email} set ${u.email} roles to ${roles.map((x) => ROLE_LABEL[x]).join(", ")}`);
  }

  function switchToBankerDemo() {
    const res = authenticate(DEMO.banker.email, DEMO.banker.password);
    if (res.ok) {
      startSession(res.account);
      router.push("/dashboard");
    }
  }

  if (!me) return null;
  const pending = users.filter((u) => u.status === "pending");
  const bankers = users.filter((u) => u.kind === "banker");
  const borrowers = users.filter((u) => u.kind === "borrower");

  return (
    <div className="rq-admin fade-up">
      <div className="rq-admin-head">
        <LogoMark size={34} />
        <ShieldCheck size={24} style={{ color: "var(--royal-600)" }} />
        <h1>{t("admin.title")}</h1>
        <span style={{ flex: 1 }} />
        <LanguageSwitch />
        <ThemeToggle />
        <button type="button" className="rq-btn rq-btn-primary rq-btn-sm" onClick={switchToBankerDemo}>
          {t("admin.switchDemo")}
        </button>
        <Link href="/" className="rq-btn rq-btn-ghost rq-btn-sm">
          {t("admin.landing")}
        </Link>
        <button
          type="button"
          className="rq-btn rq-btn-ghost rq-btn-sm"
          onClick={() => {
            endSession();
            router.push("/login");
          }}
        >
          <LogOut size={14} /> {t("top.signout")}
        </button>
      </div>

      <div className="rq-kpis">
        <div className="rq-kpi"><b>{users.length}</b><span>{t("admin.total")}</span></div>
        <div className="rq-kpi"><b>{pending.length}</b><span>{t("admin.waiting")}</span></div>
        <div className="rq-kpi"><b>{bankers.length}</b><span>{t("admin.bankers")}</span></div>
        <div className="rq-kpi"><b>{borrowers.length}</b><span>{t("admin.borrowers")}</span></div>
      </div>

      <section className="rq-panel">
        <h3>{t("admin.requests")}</h3>
        {pending.length === 0 ? (
          <p style={{ color: "var(--text-2)", fontSize: 13.5 }}>{t("admin.noPending")}</p>
        ) : (
          <table className="rq-table">
            <thead>
              <tr>
                <th>{t("admin.th.name")}</th>
                <th>{t("admin.th.email")}</th>
                <th>{t("admin.th.reqRole")}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {pending.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.roles.map((r) => t(`role.${r}`)).join(", ")}</td>
                  <td style={{ display: "flex", gap: 6 }}>
                    <button
                      type="button"
                      className="rq-btn rq-btn-green rq-btn-sm"
                      onClick={() => update(u.id, { status: "active" }, `${me.email} approved ${u.email}`)}
                    >
                      {t("admin.approve")}
                    </button>
                    <button
                      type="button"
                      className="rq-btn rq-btn-ghost rq-btn-sm"
                      onClick={() => update(u.id, { status: "rejected" }, `${me.email} declined ${u.email}`)}
                    >
                      {t("admin.decline")}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="rq-panel">
        <h3>{t("admin.usersTitle")}</h3>
        <table className="rq-table">
          <thead>
            <tr>
              <th>{t("admin.th.name")}</th>
              <th>{t("admin.th.email")}</th>
              <th>{t("admin.th.type")}</th>
              <th>{t("admin.th.roles")}</th>
              <th>{t("admin.th.status")}</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td style={{ textTransform: "capitalize" }}>{u.kind}</td>
                <td>
                  {u.kind === "banker" ? (
                    <div className="rq-chips">
                      {ROLES.map((r) => (
                        <button
                          key={r}
                          type="button"
                          className="rq-chip"
                          data-on={u.roles.includes(r)}
                          onClick={() => toggleRole(u, r)}
                        >
                          {t(`role.${r}`)}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <span style={{ color: "var(--text-3)" }}>
                      {u.kind === "borrower" ? t("admin.ownLoan") : t("admin.adminLabel")}
                    </span>
                  )}
                </td>
                <td>
                  <span className={`rq-pill ${u.status}`}>{u.status}</span>
                </td>
                <td>
                  {u.kind !== "admin" ? (
                    <button
                      type="button"
                      className="rq-btn rq-btn-ghost rq-btn-sm"
                      onClick={() =>
                        update(
                          u.id,
                          { status: u.status === "active" ? "disabled" : "active" },
                          `${me.email} ${u.status === "active" ? "disabled" : "enabled"} ${u.email}`
                        )
                      }
                    >
                      {u.status === "active" ? t("admin.disable") : t("admin.enable")}
                    </button>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rq-panel">
        <h3>{t("admin.logTitle")}</h3>
        <ul className="rq-log">
          {events.length === 0 ? (
            <li>{t("admin.noEvents")}</li>
          ) : (
            events.slice(0, 12).map((e, i) => (
              <li key={i}>
                <b>{new Date(e.at).toLocaleTimeString()}</b> · {e.by} · {e.text}
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}
