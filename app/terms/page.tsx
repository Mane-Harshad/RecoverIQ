import type { Metadata } from "next";
import { LegalPage } from "@/components/landing/legal";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms for using the RecoverIQ website, including the regulatory position and the illustrative figures on the home page.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage kind="terms" />;
}
