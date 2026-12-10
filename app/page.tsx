import type { Metadata } from "next";
import Link from "next/link";
import { LandingPage } from "@/components/landing/landing-page";
import { SITE_URL } from "@/lib/landing/config";
import { dictionary } from "@/lib/i18n";

const title = "RecoverIQ — AI-assisted debt collections for banks and NBFCs";
const description =
  "One case per loan, RBI classification by rule, role-based access and payments confirmed by the gateway. RecoverIQ gives collections teams one trail from first overdue day to closed case.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "RecoverIQ",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const faq = [1, 2, 3, 4, 5, 6].map((index) => ({
  "@type": "Question",
  name: dictionary[`landing.faq.q${index}`].en,
  acceptedAnswer: {
    "@type": "Answer",
    text: dictionary[`landing.faq.a${index}`].en,
  },
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "RecoverIQ",
      url: SITE_URL,
      description: "AI-assisted debt collections software for banks and NBFCs in India.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "RecoverIQ",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: ["en-IN", "hi-IN"],
    },
    {
      "@type": "SoftwareApplication",
      name: "RecoverIQ",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: SITE_URL,
      description,
      publisher: { "@id": `${SITE_URL}/#organization` },
      featureList: [
        "RBI IRAC classification by rule",
        "Role-based access control and field-level masking",
        "Payment confirmation from the gateway",
        "Tamper-evident audit trail",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faq,
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPage />
      <noscript>
        <div style={{ padding: 24, textAlign: "center" }}>
          <p>
            RecoverIQ needs JavaScript for the interactive parts of this page.{" "}
            <Link href="/login">Sign in</Link> to continue.
          </p>
        </div>
      </noscript>
    </>
  );
}
