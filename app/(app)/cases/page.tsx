import type { Metadata } from "next";
import { CasesTable } from "@/components/cases-table";

export const metadata: Metadata = { title: "Cases" };

export default async function CasesPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const params = await searchParams;
  return <CasesTable initialView={params.view ?? "needs"} />;
}
