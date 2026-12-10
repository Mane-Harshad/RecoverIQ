"use client";

import Link from "next/link";
import { useApp } from "@/components/providers";

export function LogoMark({ size = 34, plate = false }: { size?: number; plate?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size, objectFit: "contain", display: "block", ...(plate ? { background: "#fff", borderRadius: "50%", padding: 2 } : {}) }}
    />
  );
}

export function Wordmark({ linked = true, size = 22, plate = false }: { linked?: boolean; size?: number; plate?: boolean }) {
  const { t } = useApp();
  const mark = (
    <span className="lp-logo" style={{ fontSize: size, display: "inline-flex", alignItems: "center", gap: 10 }} aria-label={t("landing.brand.aria")}>
      <LogoMark size={Math.round(size * 1.6)} plate={plate} />
      <span>
        Recover
        <span className="lp-logo-iq">IQ</span>
      </span>
    </span>
  );
  if (!linked) return mark;
  return (
    <Link href="/" aria-label={t("landing.brand.aria")}>
      {mark}
    </Link>
  );
}
