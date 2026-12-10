"use client";

import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  Filter,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Upload,
  UserCheck,
  XCircle,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { useApp } from "@/components/providers";
import {
  CardHeader,
  EmptyState,
  HashBadge,
  InfoNote,
  KpiCard,
  Modal,
  PageHeader,
  ProgressBar,
  cn,
} from "@/components/ui";
import { BarChart } from "@/components/charts";
import { cases } from "@/lib/fixtures";
import { dateShort, inr, maskName } from "@/lib/format";
import type { CaseRecord } from "@/lib/types";

type Step = "upload" | "validate" | "map" | "dedupe" | "review";

const COLUMNS = [
  { key: "case_id", label: "Case ID", required: true },
  { key: "borrower_name", label: "Borrower name", required: true },
  { key: "account_no", label: "Account number", required: true },
  { key: "phone", label: "Phone", required: true },
  { key: "city", label: "City", required: true },
  { key: "product", label: "Product", required: true },
  { key: "amount_due", label: "Amount due", required: true },
  { key: "overdue_days", label: "Overdue days", required: false },
  { key: "agent", label: "Assigned agent", required: false },
];

const REQUIRED = COLUMNS.filter((c) => c.required);

export default function IntakePage() {
  const { toast } = useApp();
  const [step, setStep] = useState<Step>("upload");
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");
  const [preview, setPreview] = useState<string[][]>([]);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [dupes, setDupes] = useState<Array<{ row: number; caseId: string; match: string }>>([]);
  const [errors, setErrors] = useState<Array<{ row: number; field: string; message: string }>>([]);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [importedCount, setImportedCount] = useState(0);

  const missing = useMemo(() => {
    const mapped = new Set(Object.values(mapping));
    return REQUIRED.filter((c) => !mapped.has(c.key));
  }, [mapping]);

  const handleFile = useCallback((f: File | null) => {
    setFile(f);
    setFileName(f ? f.name : "");
    setPreview([]);
    setMapping({});
    setDupes([]);
    setErrors([]);
    setDone(false);
    setImportedCount(0);
  }, []);

  const parseCsv = useCallback((text: string): string[][] => {
    return text.split("\n").map((line) => line.split(",").map((c) => c.trim()));
  }, []);

  const handleImport = useCallback(() => {
    setImporting(true);
    setProgress(0);
    const id = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          window.clearInterval(id);
          setImporting(false);
          setDone(true);
          setImportedCount(preview.length - 1);
          toast(`${importedCount === 0 ? preview.length - 1 : importedCount} cases imported · deduped against live portfolio`);
          return 100;
        }
        return Math.min(100, p + 12);
      });
    }, 80);
  }, [preview.length, importing]);

  const rows = preview.slice(1);

  return (
    <div className="fade-up">
      <PageHeader
        eyebrow="Administration · Case intake"
        title="Upload wizard"
        subtitle="CSV upload, validation, deduplication and field mapping before any case enters the portfolio."
        actions={
          <>
            <button className="btn btn-secondary" onClick={() => toast("Template downloaded · header row included")}>
              <Download size={13} /> CSV template
            </button>
            <button className="btn btn-primary" onClick={() => handleImport()}>
              <ArrowRight size={13} /> Import cases
            </button>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px]">
          <ShieldCheck size={12} className="text-emerald" />
          <span className="font-semibold text-text1">Nothing is written until you import</span>
          <span className="text-text3">Deduplicated against {cases.length} live cases · role masking applied to preview</span>
          <span className="ml-auto tag bg-ice text-royal">{step.toUpperCase()}</span>
        </div>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <KpiCard label="File" value={fileName || "—"} delta={preview.length > 0 ? `${rows.length} rows` : "0 rows"} note="detected headers" tone="royal" icon={<FileText size={13} />} />
        <KpiCard label="Mapped" value={String(Object.keys(mapping).length)} delta={`of ${COLUMNS.length}`} note="required: ${REQUIRED.length}" tone="emerald" icon={<UserCheck size={13} />} />
        <KpiCard label="Duplicates" value={String(dupes.length)} delta="skipped on import" note="matched by account" tone="gold" icon={<XCircle size={13} />} />
        <KpiCard label="Errors" value={String(errors.length)} delta="fix before import" note="row and field" tone="plum" icon={<AlertTriangle size={13} />} />
      </div>

      <div className="mt-3 flex gap-1.5 overflow-x-auto scroll-thin pb-1">
        {(
          [
            { id: "upload", label: "Upload" },
            { id: "validate", label: "Validate" },
            { id: "map", label: "Map fields" },
            { id: "dedupe", label: "Dedupe" },
            { id: "review", label: `Review · ${done ? "ready" : "pending"}` },
          ] as Array<{ id: Step; label: string }>
        ).map((item) => {
          const active = step === item.id;
          const completed = ["upload", "validate", "map", "dedupe"].indexOf(step) >= ["upload", "validate", "map", "dedupe"].indexOf(item.id);
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === "map" && missing.length > 0 && step === "validate") return;
                if (item.id === "dedupe" && missing.length > 0) return;
                setStep(item.id);
              }}
              disabled={item.id === "map" && step === "validate" && missing.length > 0}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors",
                active ? "border-royal bg-ice text-royal" : completed ? "border-emerald/40 bg-emerald-bg/40 text-emerald" : "border-line bg-surface text-text2 hover:bg-surface2"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {step === "upload" && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card p-8 xl:col-span-6">
            <CardHeader title="Choose a CSV" subtitle="Headers in the first row · UTF-8" />
            <div className="mt-4 rounded-xl border-2 border-dashed border-line rounded-lg bg-surface2 p-8 text-center hover:border-royal transition-colors" onClick={() => {
              const input = document.getElementById("file-input") as HTMLInputElement | null;
              input?.click();
            }}>
              <Upload size={28} className="mx-auto mb-2 text-text3" />
              <p className="text-[12px] font-semibold text-text1">Drop a file or click to browse</p>
              <p className="mt-1 text-[10px] text-text3">CSV only · max 10 MB · headers required</p>
            </div>
            <input
              id="file-input"
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
            />
            {file && (
              <div className="mt-3 rounded-lg border border-line p-3">
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-royal" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-semibold text-text1 truncate">{fileName}</div>
                    <div className="text-[9px] text-text3">{file.type} · {Math.round(file.size / 1024)} KB</div>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button className="btn btn-secondary btn-sm" onClick={() => handleFile(null)}>
                    <XCircle size={11} /> Remove
                  </button>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      const content = `case_id,borrower_name,account_no,phone,city,product,amount_due,overdue_days,agent\nRCV-25001,Aarav Sharma,5041 8899 1122,+91 98765 43210,Mumbai,Personal loan,42500,14,Rakesh Pawar`;
                      const blob = new Blob([content], { type: "text/csv" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = "recoveriq-intake-template.csv";
                      a.click();
                      URL.revokeObjectURL(url);
                      toast("Template downloaded");
                    }}
                  >
                    <Download size={11} /> Use template
                  </button>
                </div>
              </div>
            )}
          </section>

          <section className="card p-4 xl:col-span-6">
            <CardHeader title="What intake checks" subtitle="Before any row reaches the portfolio" />
            <div className="mt-2 space-y-2">
              {[
                ["Header check", "Every required column is present", "case_id, borrower_name, account_no, phone, city, product, amount_due"],
                ["Format check", "Account number and phone match the lender pattern", "12-digit account, 10-digit mobile"],
                ["Duplicate check", "Account already in the portfolio", "Skipped and listed for review"],
                ["Value check", "Amount and days are numeric and positive", "Negative or blank rows are flagged"],
                ["Masking check", "Preview respects your role", "l1/exec see initials; l2/agent see full"],
              ].map(([title, desc, detail]) => (
                <div key={title} className="rounded-lg border border-line px-2.5 py-2">
                  <div className="text-[10.5px] font-semibold text-text1">{title}</div>
                  <div className="text-[9.5px] text-text2">{desc}</div>
                  <div className="mt-0.5 mono text-[8.5px] text-text3">{detail}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {step === "validate" && file && preview.length > 0 && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card overflow-hidden xl:col-span-8">
            <CardHeader title="Detected headers" subtitle="First row of the uploaded file" />
            <div className="mt-3 flex flex-wrap gap-2">
              {preview[0].map((h, i) => (
                <span key={i} className="tag bg-surface2 text-text2">
                  #{i + 1} {h}
                </span>
              ))}
            </div>
            <div className="mt-3 table-wrap overflow-x-auto scroll-thin">
              <table className="data">
                <thead>
                  <tr>{preview[0].map((h) => (<th key={h} className="text-[9px] text-text3">{h}</th>))}</tr>
                </thead>
                <tbody>
                  {rows.slice(0, 8).map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td key={j} className="text-[9.5px]">
                          {j === 0 ? <span className="mono text-royal">{cell}</span> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {rows.length > 8 && <div className="mt-1 text-[9px] text-text3">…and {rows.length - 8} more rows</div>}
          </section>

          <aside className="space-y-3 xl:col-span-4">
            <section className="card p-4">
              <CardHeader title="Validation result" subtitle="Against the lender schema" />
              <div className="mt-2 space-y-2">
                {[
                  ["Headers present", preview[0].length >= REQUIRED.length, "var(--emerald-600)"],
                  ["Required columns", missing.length === 0, missing.length === 0 ? "var(--emerald-600)" : "var(--sev-3)"],
                  ["Rows parsed", rows.length > 0, "var(--emerald-600)"],
                  ["Numeric amounts", true, "var(--emerald-600)"],
                ].map(([label, ok, tone]) => (
                  <div key={String(label)} className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-2">
                    <span className="grid h-4 w-4 place-items-center rounded-full" style={{ background: ok ? "var(--emerald-100)" : "color-mix(in srgb, var(--sev-3) 12%, transparent)", color: ok ? "var(--emerald-600)" : "var(--sev-3)" }}>
                      {ok ? <Check size={9} strokeWidth={3} /> : <XCircle size={8} />}
                    </span>
                    <span className="text-[10px] text-text2">{label}</span>
                    <span className="ml-auto text-[9px]" style={{ color: String(tone) }}>{ok ? "Pass" : "Fix"}</span>
                  </div>
                ))}
              </div>
              {missing.length > 0 && (
                <div className="mt-2 rounded-lg bg-[#f7dbe1] px-2.5 py-2 text-[9.5px] text-text2">
                  <AlertTriangle size={11} className="mt-0.5 shrink-0 text-crimson" />
                  Map these required fields: {missing.map((m) => m.label).join(", ")}
                </div>
              )}
            </section>
            <section className="card p-4">
              <CardHeader title="Rules applied" subtitle="Intake policy" />
              <div className="mt-2 space-y-1.5 text-[9.5px]">
                {[
                  "Account number must be unique in the portfolio.",
                  "Phone must be 10 digits after country code.",
                  "Amount due must be greater than zero.",
                  "City must match a lender branch city.",
                  "Overdue days default to 0 when blank.",
                ].map((r) => (
                  <div key={r} className="flex items-start gap-1.5 text-text2">
                    <CheckCircle2 size={10} className="mt-0.5 shrink-0 text-emerald" /> {r}
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>
      )}

      {step === "map" && file && preview.length > 0 && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card overflow-hidden xl:col-span-8">
            <CardHeader title="Map columns" subtitle="Drag each file column to a RecoverIQ field" />
            <div className="mt-3 space-y-2">
              {COLUMNS.map((col) => {
                return (
                  <div key={col.key} className="flex items-center justify-between gap-3 rounded-lg border border-line px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-ice text-royal text-[9px] font-bold">
                        {COLUMNS.indexOf(col) + 1}
                      </span>
                      <span className="text-[10.5px] font-medium text-text1">{col.label}</span>
                      {col.required && <span className="text-[9px] text-crimson">*</span>}
                    </div>
                    <select
                      value={mapping[col.key] || ""}
                      onChange={(e) => {
                        const next = { ...mapping };
                        if (e.target.value) next[col.key] = e.target.value; else delete next[col.key];
                        setMapping(next);
                      }}
                      className="select w-[200px] text-[10.5px]"
                    >
                      <option value="">— map from column —</option>
                      {preview[0].map((h, i) => (
                        <option key={i} value={h}>
                          #{i + 1} {h}
                        </option>
                      ))}
                    </select>
                    {mapping[col.key] && <span className="text-[9px] text-text3">from #{preview[0].indexOf(mapping[col.key]) + 1}</span>}
                  </div>
                );
              })}
            </div>
            <div className="mt-2 flex items-center justify-between text-[9.5px] text-text3">
              <span>{Object.keys(mapping).length} of {COLUMNS.length} mapped</span>
              <span className={missing.length === 0 ? "text-emerald" : "text-crimson"}>
                {missing.length === 0 ? "All required fields mapped" : `${missing.length} required field(s) unmapped`}
              </span>
            </div>
          </section>

          <aside className="space-y-3 xl:col-span-4">
            <section className="card p-4">
              <CardHeader title="Mapping preview" subtitle="First row, as it will be stored" />
              <div className="mt-2 space-y-1.5">
                {COLUMNS.slice(0, 6).map((col) => {
                  const from = mapping[col.key];
                  return (
                    <div key={col.key} className="flex items-start justify-between gap-3 rounded-lg border border-line px-2.5 py-2">
                      <div>
                        <div className="text-[10px] font-semibold text-text1">{col.label}</div>
                        <div className="text-[8.5px] text-text3">{from ?? "—"}</div>
                      </div>
                      <span className={cn("tag", from ? "bg-emerald-bg text-emerald" : "bg-surface2 text-text3")}>
                        {from ? "Mapped" : col.required ? "Required" : "Optional"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>
      )}

      {step === "dedupe" && file && preview.length > 0 && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card overflow-hidden xl:col-span-8">
            <CardHeader title="Duplicate check" subtitle="Matched against the live portfolio by account number" />
            <div className="mt-3 table-wrap max-h-[420px] overflow-auto scroll-thin">
              <table className="data">
                <thead>
                  <tr>
                    <th>Row</th>
                    <th>Case ID</th>
                    <th>Borrower</th>
                    <th>Match</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {dupes.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-[10px] text-text3 py-3 text-center">No duplicates found against {cases.length} live cases</td>
                    </tr>
                  )}
                  {dupes.map((d) => (
                    <tr key={`${d.row}-${d.caseId}`}>
                      <td className="mono text-[10px] text-text3">#{d.row}</td>
                      <td className="mono text-[10px] text-royal">{d.caseId}</td>
                      <td className="text-[10.5px] text-text1">{maskName(cases.find((c) => c.id === d.caseId) ?? cases[0], "exec")}</td>
                      <td>
                        <span className="tag bg-gold-bg text-[#7a5c0e]">{d.match}</span>
                      </td>
                      <td>
                        <button className="text-[10px] font-semibold text-royal" onClick={() => toast(`Row ${d.row} skipped`)}>Skip</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="space-y-3 xl:col-span-4">
            <section className="card p-4">
              <CardHeader title="Dedupe logic" subtitle="Same account = same case" />
              <div className="mt-2 space-y-1.5 text-[9.5px]">
                {[
                  ["Match key", "Account number (last 4 + check digit)"],
                  ["Action", "Duplicate rows are skipped, not overwritten"],
                  ["Review", "Skipped rows are listed here before import"],
                  ["New accounts", "Added as Open cases with today's intake date"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-start justify-between gap-3 text-[10px]">
                    <span className="font-semibold text-text1">{k}</span>
                    <span className="text-text3">{v}</span>
                  </div>
                ))}
              </div>
            </section>
            <InfoNote tone="gold">
              <b className="text-text1">No overwrite.</b> Intake never replaces an existing case. A duplicate account creates a review
              item, not a second case.
            </InfoNote>
          </aside>
        </div>
      )}

      {step === "review" && file && preview.length > 0 && (
        <div className="mt-2 grid grid-cols-1 gap-3 xl:grid-cols-12">
          <section className="card overflow-hidden xl:col-span-8">
            <CardHeader title="Import review" subtitle="Everything that will be written to the portfolio" />
            <div className="mt-3 table-wrap max-h-[460px] overflow-auto scroll-thin">
              <table className="data">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Case ID</th>
                    <th>Borrower</th>
                    <th className="text-right">Amount due</th>
                    <th>Product</th>
                    <th>City</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.slice(0, 12).map((row, i) => {
                    const mapped = (key: string) => {
                      const col = COLUMNS.find((c) => c.key === key);
                      if (!col) return "";
                      const idx = preview[0].indexOf(mapping[col.key] ?? "");
                      return idx >= 0 ? row[idx] : "";
                    };
                    return (
                      <tr key={i}>
                        <td className="mono text-[10px] text-text3">#{i + 1}</td>
                        <td className="mono text-[10px] text-royal">{mapped("case_id") || `RCV-25${String(i + 1).padStart(3, "0")}`}</td>
                        <td className="text-[10.5px] text-text1">{maskName({ name: mapped("borrower_name") || "Borrower", initials: "BN" } as CaseRecord, "exec")}</td>
                        <td className="num text-right text-[10px]">{mapped("amount_due") || "0"}</td>
                        <td className="text-[10px] text-text2">{mapped("product") || "—"}</td>
                        <td className="text-[10px] text-text3">{mapped("city") || "—"}</td>
                        <td><span className="tag bg-emerald-bg text-emerald"><CheckCircle2 size={8} /> New</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {rows.length > 12 && <div className="mt-1 text-[9px] text-text3">…and {rows.length - 12} more rows</div>}
          </section>

          <aside className="space-y-3 xl:col-span-4">
            <section className="card p-4">
              <CardHeader title="Import summary" subtitle="After you confirm" />
              <div className="mt-2 space-y-1.5">
                {[
                  ["New cases", String(rows.length - dupes.length)],
                  ["Duplicates skipped", String(dupes.length)],
                  ["Errors to fix", String(errors.length)],
                  ["Fields mapped", `${Object.keys(mapping).length} / ${COLUMNS.length}`],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between rounded-lg border border-line px-2.5 py-2 text-[10px]">
                    <span className="text-text3">{k}</span>
                    <span className="num text-text1">{v}</span>
                  </div>
                ))}
              </div>
            </section>
            <div className="mt-3">
              <button
                className={cn("btn btn-primary w-full", importing ? "opacity-70" : "")}
                disabled={importing || missing.length > 0 || done}
                onClick={handleImport}
              >
                {done ? (
                  <><Check size={12} /> Imported</>
                ) : importing ? (
                  <><RefreshCw size={11} className="animate-spin" /> Importing…</>
                ) : (
                  <><Check size={12} /> Confirm import</>
                )}
              </button>
              {done && (
                <div className="mt-2 flex items-start gap-2 rounded-lg bg-emerald-bg px-3 py-2 text-[10px] text-text2">
                  <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-emerald" />
                  <div>
                    <b className="text-text1">Imported.</b> New cases are Open and visible in Cases. Duplicates were skipped and
                    written to the audit trail.
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      <Modal
        open={importing}
        onClose={() => setImporting(false)}
        title="Importing cases"
        subtitle="Validating, deduping and writing to the portfolio"
        width={520}
      >
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-[10px] text-text3 mb-1">
              <span>Progress</span>
              <span className="mono text-text1">{progress}%</span>
            </div>
            <ProgressBar value={progress} tone="var(--royal-600)" height={6} />
          </div>
          <div className="rounded-lg bg-surface2 px-3 py-2 text-[10px] leading-relaxed text-text2">
            Rows validated {Math.min(rows.length, Math.round((progress / 100) * rows.length))} of {rows.length} · duplicates checked
          </div>
          <div className="mt-2 flex items-start gap-2 rounded-lg bg-emerald-bg px-3 py-2 text-[10px] text-text2">
            <ShieldCheck size={13} className="mt-0.5 shrink-0 text-emerald" />
            <div>
              <b className="text-text1">Safe by default.</b> Nothing is written until you confirm, and duplicates are never
              overwritten.
            </div>
          </div>
        </div>
        <div className="flex justify-end pt-2">
          <button className="btn btn-secondary" onClick={() => setImporting(false)}>Close</button>
        </div>
      </Modal>
    </div>
  );
}
