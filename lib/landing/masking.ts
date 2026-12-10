import type { MaskRow } from "./types";

export const MASKING: MaskRow[] = [
  {
    field: "Name",
    fieldHi: "नाम",
    agent: "full",
    l2: "full",
    l1: "initials",
    exec: "initials",
    borrower: "first",
  },
  {
    field: "Phone",
    fieldHi: "फ़ोन",
    agent: "phoneFull",
    l2: "phoneFull",
    l1: "phoneLast4",
    exec: "phoneLast4",
    borrower: "masked",
  },
  {
    field: "Address",
    fieldHi: "पता",
    agent: "addressFull",
    l2: "addressFull",
    l1: "addressCityPin",
    exec: "addressCity",
    borrower: "none",
  },
  {
    field: "Loan account",
    fieldHi: "ऋण खाता",
    agent: "last4",
    l2: "fullAccount",
    l1: "last4",
    exec: "last4",
    borrower: "last4",
  },
  {
    field: "PAN / Aadhaar",
    fieldHi: "PAN / आधार",
    agent: "never",
    l2: "never",
    l1: "never",
    exec: "never",
    borrower: "never",
  },
  {
    field: "Bureau score",
    fieldHi: "ब्यूरो स्कोर",
    agent: "band",
    l2: "value",
    l1: "band",
    exec: "band",
    borrower: "none",
  },
  {
    field: "Bank-statement signals",
    fieldHi: "बैंक-स्टेटमेंट संकेत",
    agent: "flagsOnly",
    l2: "flags",
    l1: "none",
    exec: "none",
    borrower: "none",
  },
];

type Label = { en: string; hi: string };

export const MASK_LABELS: Record<string, Label> = {
  full: { en: "Full", hi: "पूरा" },
  first: { en: "First name", hi: "पहला नाम" },
  initials: { en: "Initials", hi: "आद्याक्षर" },
  phoneFull: { en: "+91 98450 24417", hi: "+91 98450 24417" },
  phoneLast4: { en: "••••• 4417", hi: "••••• 4417" },
  masked: { en: "••••• 4417", hi: "••••• 4417" },
  addressFull: { en: "14, 5th Cross, Jayanagar 4th Block, Bengaluru", hi: "14, 5वीं क्रॉस, जयनगर 4थ ब्लॉक, बेंगलुरु" },
  addressCityPin: { en: "Bengaluru 560053", hi: "बेंगलुरु 560053" },
  addressCity: { en: "Bengaluru", hi: "बेंगलुरु" },
  none: { en: "Not shown", hi: "नहीं दिखाया" },
  last4: { en: "••••• 4417", hi: "••••• 4417" },
  fullAccount: { en: "RXPL-2024-884417", hi: "RXPL-2024-884417" },
  never: { en: "Never shown", hi: "कभी नहीं दिखाया" },
  band: { en: "Good · 700–749", hi: "अच्छा · 700–749" },
  value: { en: "742 · Nov 2026", hi: "742 · नवं 2026" },
  flagsOnly: { en: "2 flags", hi: "2 फ़्लैग" },
  flags: { en: "2 flags · source", hi: "2 फ़्लैग · स्रोत" },
};

export function maskLabel(token: string, lang: "en" | "hi"): string {
  return MASK_LABELS[token]?.[lang] ?? token;
}

export function isMaskedToken(token: string): boolean {
  return [
    "initials",
    "phoneLast4",
    "masked",
    "addressCityPin",
    "addressCity",
    "last4",
    "band",
    "flagsOnly",
    "flags",
    "none",
    "never",
  ].includes(token);
}

export function isNeverToken(token: string): boolean {
  return token === "never";
}
