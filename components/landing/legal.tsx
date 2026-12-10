"use client";

import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useApp } from "@/components/providers";
import { Wordmark } from "./logo";
import { LanguageSwitch, ThemeToggle } from "./controls";
import { BOOKING_EMAIL } from "@/lib/landing/config";

type Section = { heading: string; headingHi: string; body: string; bodyHi: string };

const PRIVACY: Section[] = [
  {
    heading: "What this site collects",
    headingHi: "यह साइट क्या एकत्र करती है",
    body:
      "If you request a walkthrough, the form prepares an email in your own mail app with your work email and organisation type. Nothing is sent until you press send there. This marketing site does not ask for borrower data.",
    bodyHi:
      "यदि आप वॉकथ्रू का अनुरोध करते हैं, फ़ॉर्म आपके ही मेल ऐप में आपके कार्य ईमेल और संस्था के प्रकार के साथ एक ईमेल तैयार करता है। जब तक आप वहाँ भेजें नहीं दबाते, कुछ नहीं भेजा जाता। यह मार्केटिंग साइट उधारकर्ता डेटा नहीं माँगती।",
  },
  {
    heading: "How it is used",
    headingHi: "इसका उपयोग कैसे होता है",
    body:
      "We use your work email only to reply and arrange the walkthrough. We do not sell it or add you to a bulk list.",
    bodyHi:
      "हम आपके कार्य ईमेल का उपयोग केवल उत्तर देने और वॉकथ्रू तय करने के लिए करते हैं। हम इसे बेचते नहीं और किसी थोक सूची में नहीं जोड़ते।",
  },
  {
    heading: "Borrower data stays with the institution",
    headingHi: "उधारकर्ता डेटा संस्था के पास रहता है",
    body:
      "Inside the product, borrower records belong to the deploying bank or NBFC. Access is limited by role, masked by field, and logged in a tamper-evident audit trail.",
    bodyHi:
      "उत्पाद के भीतर, उधारकर्ता रिकॉर्ड तैनात करने वाले बैंक या NBFC के होते हैं। पहुँच भूमिका से सीमित, क्षेत्र से मास्क और छेड़छाड़-स्पष्ट ऑडिट ट्रेल में दर्ज होती है।",
  },
  {
    heading: "Contact",
    headingHi: "संपर्क",
    body: `For a privacy question, write to ${BOOKING_EMAIL}.`,
    bodyHi: `गोपनीयता संबंधी प्रश्न के लिए ${BOOKING_EMAIL} पर लिखें।`,
  },
];

const TERMS: Section[] = [
  {
    heading: "Use of this site",
    headingHi: "इस साइट का उपयोग",
    body:
      "This site describes RecoverIQ and lets you request a walkthrough. It is informational and does not by itself create a contract or a service commitment.",
    bodyHi:
      "यह साइट RecoverIQ का परिचय देती है और वॉकथ्रू का अनुरोध करने देती है। यह जानकारीपूर्ण है और स्वयं कोई अनुबंध या सेवा प्रतिबद्धता नहीं बनाती।",
  },
  {
    heading: "Regulatory position",
    headingHi: "नियामक स्थिति",
    body:
      "RecoverIQ is built around RBI's IRAC rules for classification. It is not RBI-approved, certified or endorsed, and it does not guarantee any recovery or compliance outcome. Each institution remains responsible for its own policies, records and filings.",
    bodyHi:
      "RecoverIQ वर्गीकरण के लिए RBI के IRAC नियमों पर आधारित है। यह RBI से अनुमोदित, प्रमाणित या समर्थित नहीं है, और किसी वसूली या अनुपालन परिणाम की गारंटी नहीं देता। प्रत्येक संस्था अपनी नीतियों, रिकॉर्ड और फाइलिंग के लिए उत्तरदायी है।",
  },
  {
    heading: "Figures on this page",
    headingHi: "इस पेज के आंकड़े",
    body:
      "The case, scores and amounts shown on the home page illustrate how the product works. They are not customer results.",
    bodyHi:
      "होम पेज पर दिखाए गए केस, स्कोर और राशियाँ दर्शाती हैं कि उत्पाद कैसे काम करता है। ये किसी ग्राहक के परिणाम नहीं हैं।",
  },
  {
    heading: "Contact",
    headingHi: "संपर्क",
    body: `Questions about these terms: ${BOOKING_EMAIL}.`,
    bodyHi: `इन शर्तों पर प्रश्न: ${BOOKING_EMAIL}।`,
  },
];

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { t, lang } = useApp();
  const sections = kind === "privacy" ? PRIVACY : TERMS;
  const heading = kind === "privacy" ? t("landing.footer.privacy") : t("landing.footer.terms");

  return (
    <div className="lp">
      <header className="lp-nav" data-scrolled="true">
        <div className="lp-container lp-nav-inner">
          <Wordmark />
          <div className="lp-nav-actions" style={{ marginLeft: "auto" }}>
            <LanguageSwitch />
            <ThemeToggle />
            <Link href="/" className="lp-btn lp-btn-secondary lp-btn-sm">
              <ArrowLeft size={15} aria-hidden />
              {t("landing.brand.aria")}
            </Link>
          </div>
        </div>
      </header>

      <main id="main" className="lp-section" style={{ minHeight: "70vh" }}>
        <div className="lp-container" style={{ maxWidth: 800 }}>
          <div className="lp-legal-tools">
            <LanguageSwitch />
            <Link href="/" className="lp-link">
              ← {lang === "hi" ? "होम" : "Home"}
            </Link>
          </div>
          <span className="lp-eyebrow">
            <ShieldCheck size={14} aria-hidden />
            RecoverIQ
          </span>
          <h1 className="lp-h1" style={{ fontSize: "clamp(34px, 5vw, 48px)", maxWidth: "100%" }}>
            {heading}
          </h1>
          <p className="lp-small" style={{ marginTop: 10 }}>
            {lang === "hi" ? "अंतिम अद्यतन: 02 दिसंबर 2026" : "Last updated: 02 December 2026"}
          </p>

          <div style={{ display: "grid", gap: 30, marginTop: 40 }}>
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="lp-h3">{lang === "hi" ? section.headingHi : section.heading}</h2>
                <p className="lp-body" style={{ marginTop: 8, fontSize: 15 }}>
                  {lang === "hi" ? section.bodyHi : section.body}
                </p>
              </section>
            ))}
          </div>

          <p style={{ marginTop: 44 }}>
            <Link href="/" className="lp-link">
              {lang === "hi" ? "होम पर वापस जाएँ" : "Back to home"}
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
