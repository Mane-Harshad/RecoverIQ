"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "./providers";
import { ExecutiveDashboard } from "./dashboard-exec";
import { ManagerDashboard } from "./dashboard-manager";

export function DashboardSwitch() {
  const { role } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (role === "agent") router.replace("/agent");
  }, [role, router]);

  if (role === "agent") {
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <div className="text-center">
          <div className="skeleton mx-auto h-2 w-32" />
          <p className="mt-3 text-[12px] text-text3">Opening your field worklist…</p>
        </div>
      </div>
    );
  }
  return role === "exec" ? <ExecutiveDashboard /> : <ManagerDashboard />;
}
