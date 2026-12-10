import type { Metadata } from "next";
import { LegalPage } from "@/components/landing/legal";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How RecoverIQ handles walkthrough requests, and why borrower data stays with the deploying bank or NBFC.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <LegalPage kind="privacy" />;
}
