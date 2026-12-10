import type { Metadata } from "next";
import { DashboardSwitch } from "@/components/dashboard-switch";

export const metadata: Metadata = { title: "Command Center" };

export default function DashboardPage() {
  return <DashboardSwitch />;
}
