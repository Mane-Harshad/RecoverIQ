"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useApp } from "@/components/providers";
import type { Lang } from "@/lib/i18n";

const THEMES = [
  { id: "light", Icon: Sun, key: "landing.theme.light" },
  { id: "dark", Icon: Moon, key: "landing.theme.dark" },
  { id: "system", Icon: Monitor, key: "landing.theme.system" },
] as const;

export function ThemeToggle() {
  const { theme, setTheme, t } = useApp();
  return (
    <div className="lp-theme" role="group" aria-label={t("landing.theme.label")}>
      {THEMES.map(({ id, Icon, key }) => (
        <button
          key={id}
          type="button"
          data-on={theme === id}
          aria-pressed={theme === id}
          aria-label={t(key)}
          title={t(key)}
          onClick={() => setTheme(id)}
        >
          <Icon size={15} strokeWidth={1.9} aria-hidden />
        </button>
      ))}
    </div>
  );
}

export function LanguageSwitch() {
  const { lang, setLang, t } = useApp();
  return (
    <div className="lp-lang" role="group" aria-label={t("landing.lang.label")}>
      {(["en", "hi"] as Lang[]).map((code) => (
        <button
          key={code}
          type="button"
          data-on={lang === code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code === "en" ? "EN" : "हिं"}
        </button>
      ))}
    </div>
  );
}
