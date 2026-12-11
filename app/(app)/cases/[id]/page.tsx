import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseDetail } from "@/components/case-detail";
import { LIVE_MODE } from "@/lib/live-api";
import { cases } from "@/lib/fixtures";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return { title: `Case ${id}` };
}

export default async function CasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (LIVE_MODE) return null; // Live workspace fetches the authorized case by ID.
  const record = cases.find((c) => c.id === id);
  if (!record) notFound();
  return <CaseDetail record={record} />;
}
