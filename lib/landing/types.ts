export type TabGroupId = 1 | 2 | 3 | 4 | 5;

export interface DrawerFeature {
  id: string;
  text: string;
  textHi: string;
}

export interface Module {
  id: string;
  title: string;
  titleHi: string;
  oneLine: string;
  oneLineHi: string;
  tabGroup: TabGroupId;
  drawerFeatures: DrawerFeature[];
}

export interface TabGroup {
  id: TabGroupId;
  label: string;
  labelHi: string;
  moduleIds: string[];
}

export type LandingRoleId = "agent" | "l2" | "l1" | "exec" | "borrower";

export interface RoleScope {
  id: LandingRoleId;
  label: string;
  labelHi: string;
  scope: string;
  scopeHi: string;
  purpose: string;
  purposeHi: string;
  canDo: string[];
  canDoHi: string[];
  cannotDo: string[];
  cannotDoHi: string[];
  dashboardScope: "own" | "branch" | "region" | "portfolio";
}

export type PermissionGrant = "R" | "W" | "A" | "R/W" | "—" | "own" | "branch" | "region" | "portfolio" | "caution" | "all" | "raise";

export interface Permission {
  id: string;
  label: string;
  labelHi: string;
  /** One grant per role, in order [agent, l2, l1, exec, borrower]. */
  roles: PermissionGrant[];
}

export interface MaskRow {
  field: string;
  fieldHi: string;
  agent: string;
  l2: string;
  l1: string;
  exec: string;
  borrower: string;
}

export const LANDING_ROLE_IDS: LandingRoleId[] = ["agent", "l2", "l1", "exec", "borrower"];

export const TAB_GROUPS: TabGroup[] = [
  { id: 1, label: "Know your book", labelHi: "अपनी बुक जानें", moduleIds: ["M1", "M2", "M4"] },
  { id: 2, label: "Decide and assign", labelHi: "तय करें और सौंपें", moduleIds: ["M3", "M5", "M13"] },
  { id: 3, label: "Reach and prove", labelHi: "संपर्क और प्रमाण", moduleIds: ["M6", "M7", "M8"] },
  { id: 4, label: "Collect and resolve", labelHi: "वसूली और समाधान", moduleIds: ["M9", "M10", "M11"] },
  { id: 5, label: "Govern and scale", labelHi: "नियंत्रण और विस्तार", moduleIds: ["M12", "M14", "M15"] },
];
