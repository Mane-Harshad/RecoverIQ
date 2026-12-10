"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, Info, X, TriangleAlert } from "lucide-react";
import { translate, type Lang } from "@/lib/i18n";
import type { Role } from "@/lib/types";

type Theme = "light" | "dark" | "system";
type ToastTone = "success" | "info" | "warn" | "error";

function resolveTheme(stored: Theme | null): "light" | "dark" {
  if (stored === "light") return "light";
  if (stored === "dark") return "dark";
  if (stored === "system") {
    return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "light";
}

interface Toast {
  id: number;
  message: string;
  tone: ToastTone;
}

interface AppContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  role: Role;
  setRole: (r: Role) => void;
  toast: (message: string, tone?: ToastTone) => void;
  simulation: boolean;
  setSimulation: (v: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [lang, setLangState] = useState<Lang>("en");
  const [role, setRoleState] = useState<Role>("exec");
  const [simulation, setSimulationState] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(1);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("rq-theme") as Theme | null;
    const initialTheme = resolveTheme(storedTheme);
    setThemeState(initialTheme);
    document.documentElement.dataset.theme = initialTheme;

    const storedLang = window.localStorage.getItem("rq-lang") as Lang | null;
    if (storedLang === "en" || storedLang === "hi") setLangState(storedLang);

    const storedRole = window.localStorage.getItem("rq-role") as Role | null;
    if (storedRole && ["agent", "l2", "l1", "exec"].includes(storedRole)) setRoleState(storedRole);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    const resolved = next === "system" ? resolveTheme("system") : next;
    document.documentElement.dataset.theme = resolved;
    window.localStorage.setItem("rq-theme", next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : theme === "dark" ? "system" : "light");
  }, [theme, setTheme]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem("rq-lang", next);
    document.documentElement.lang = next;
  }, []);

  const setRole = useCallback((next: Role) => {
    setRoleState(next);
    window.localStorage.setItem("rq-role", next);
  }, []);

  const setSimulation = useCallback((v: boolean) => {
    setSimulationState(v);
    window.localStorage.setItem("rq-simulation", v ? "on" : "off");
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => translate(lang, key, vars),
    [lang]
  );

  const toast = useCallback((message: string, tone: ToastTone = "success") => {
    const id = idRef.current++;
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 4200);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      lang,
      setLang,
      t,
      role,
      setRole,
      toast,
      simulation,
      setSimulation,
    }),
    [theme, setTheme, toggleTheme, lang, setLang, t, role, setRole, toast, simulation, setSimulation]
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex w-[340px] flex-col gap-2 no-print">
        {toasts.map((item) => (
          <div
            key={item.id}
            className="card-raise fade-up flex items-start gap-2.5 px-3.5 py-3"
            role="status"
          >
            <span className="mt-0.5">
              {item.tone === "success" ? (
                <CheckCircle2 size={16} style={{ color: "var(--emerald-600)" }} />
              ) : item.tone === "warn" || item.tone === "error" ? (
                <TriangleAlert size={16} style={{ color: item.tone === "error" ? "var(--sev-3)" : "var(--gold-500)" }} />
              ) : (
                <Info size={16} style={{ color: "var(--royal-600)" }} />
              )}
            </span>
            <p className="flex-1 text-[12.5px] font-medium leading-snug text-text1">{item.message}</p>
            <button
              className="icon-btn !h-6 !w-6"
              onClick={() => setToasts((prev) => prev.filter((x) => x.id !== item.id))}
              aria-label="Dismiss"
            >
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProviders");
  return ctx;
}
