import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/landing/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard", "/cases", "/irac", "/allocation", "/agent", "/visits", "/communications", "/payments", "/promises", "/leaderboard", "/compliance", "/audit", "/models", "/config", "/simulation", "/intake", "/borrower", "/login"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
