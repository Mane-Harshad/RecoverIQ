import type { Permission } from "./types";

/**
 * Role order for the grant array: [agent, l2, l1, exec, borrower].
 * R = read, W = write, A = approve, — = none.
 * Scope words (own, branch, region, portfolio, caution, all, raise)
 * describe the level of access in place of a single letter.
 */
export const PERMISSIONS: Permission[] = [
  {
    id: "P1",
    label: "View own worklist and case history",
    labelHi: "अपनी कार्यसूची और केस इतिहास देखें",
    roles: ["R/W", "R", "—", "—", "—"],
  },
  {
    id: "P2",
    label: "View team or branch cases",
    labelHi: "टीम या शाखा के केस देखें",
    roles: ["—", "R/W", "R", "R", "—"],
  },
  {
    id: "P3",
    label: "Allocate or reassign cases",
    labelHi: "केस आवंटित या पुनःआवंटित करें",
    roles: ["—", "W", "W", "—", "—"],
  },
  {
    id: "P4",
    label: "Record visit, call, note or promise",
    labelHi: "विज़िट, कॉल, टिप्पणी या वादा दर्ज करें",
    roles: ["W", "R", "R", "R", "W"],
  },
  {
    id: "P5",
    label: "Start or collect a payment",
    labelHi: "भुगतान शुरू या वसूल करें",
    roles: ["W", "R", "R", "R", "W"],
  },
  {
    id: "P6",
    label: "Override a risk score, reason required",
    labelHi: "जोखिम स्कोर ओवरराइड करें, कारण आवश्यक",
    roles: ["—", "W", "W", "—", "—"],
  },
  {
    id: "P7",
    label: "Resolve a dispute",
    labelHi: "विवाद का समाधान करें",
    roles: ["—", "W", "R", "R", "raise"],
  },
  {
    id: "P8",
    label: "Dashboards",
    labelHi: "डैशबोर्ड",
    roles: ["own", "branch", "region", "portfolio", "—"],
  },
  {
    id: "P9",
    label: "Sentiment view",
    labelHi: "भावना दृश्य",
    roles: ["caution", "branch", "region", "all", "—"],
  },
  {
    id: "P10",
    label: "Propose a configuration change",
    labelHi: "कॉन्फ़िगरेशन परिवर्तन प्रस्तावित करें",
    roles: ["—", "—", "W", "R", "—"],
  },
  {
    id: "P11",
    label: "Approve a configuration change",
    labelHi: "कॉन्फ़िगरेशन परिवर्तन स्वीकृत करें",
    roles: ["—", "—", "—", "A", "—"],
  },
  {
    id: "P12",
    label: "View audit trail",
    labelHi: "ऑडिट ट्रेल देखें",
    roles: ["own", "branch", "region", "all", "—"],
  },
  {
    id: "P13",
    label: "Export legal evidence pack",
    labelHi: "कानूनी साक्ष्य पैक निर्यात करें",
    roles: ["—", "W", "R", "R", "—"],
  },
];
