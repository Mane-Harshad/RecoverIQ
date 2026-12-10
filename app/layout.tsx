import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./landing.css";
import "./rq.css";
import { AppProviders } from "@/components/providers";
import { SITE_URL } from "@/lib/landing/config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RecoverIQ — One case. One trail. Full visibility.",
    template: "%s · RecoverIQ",
  },
  description:
    "AI-assisted debt collections for banks and NBFCs. One shared case record, RBI classification by rule, confirmed payments and an audit trail that holds.",
  applicationName: "RecoverIQ",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0B1B3A" },
    { media: "(prefers-color-scheme: dark)", color: "#070F22" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('rq-theme');if(t!=='light'&&t!=='dark'&&t!=='system'){t='light';}if(t==='system'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;var l=localStorage.getItem('rq-lang');if(l==='hi'||l==='en'){document.documentElement.lang=l;}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
