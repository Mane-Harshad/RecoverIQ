'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertTriangle, Banknote, CheckCircle2, Handshake, Play, RefreshCw, ShieldAlert, XCircle } from 'lucide-react';
import { KpiCard, PageHeader } from '@/components/ui';
import {
  ApiError,
  createDispute,
  createPromise,
  evaluatePromisesDayEnd,
  fetchAllCases,
  fetchDisputes,
  fetchPayments,
  fetchPromises,
  flagHardship,
  initiatePayment,
  reconcileCashPayment,
  refuseDirectMarkPaid,
  resolveDispute,
  sandboxConfirmPayment,
  type DisputeItem,
  type LiveCase,
  type LiveStaff,
  type PaymentItem,
  type PromiseItem,
} from '@/lib/live-api';

const currency = (paise: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(paise / 100);
const errMsg = (e: unknown) => (e instanceof Error ? e.message : 'Request failed');

export function LivePayments({ staff }: { staff: LiveStaff }) {
  const router = useRouter();
  const [items, setItems] = useState<PaymentItem[]>([]);
  const [summary, setSummary] = useState({ total_confirmed_paise: 0, pending_count: 0, mismatch_count: 0 });
  const [cases, setCases] = useState<LiveCase[]>([]);
  const [caseId, setCaseId] = useState('');
  const [amountInr, setAmountInr] = useState('5500');
  const [mode, setMode] = useState<'upi_qr' | 'payment_link' | 'net_banking' | 'card' | 'cash'>('upi_qr');
  const [banner, setBanner] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [rev, setRev] = useState(0);

  const reload = useCallback(() => setRev((v) => v + 1), []);

  useEffect(() => {
    const c = new AbortController();
    Promise.all([fetchPayments(c.signal), fetchAllCases(c.signal)])
      .then(([payRes, caseList]) => {
        if (c.signal.aborted) return;
        setItems(payRes.items);
        setSummary(payRes.summary);
        setCases(caseList);
        if (!caseId && caseList.length) setCaseId(caseList[0].id);
      })
      .catch((e) => {
        if (!c.signal.aborted && e instanceof ApiError && e.status === 401) router.replace('/login');
      });
    return () => c.abort();
  }, [rev, router, caseId]);

  const isManager = staff.role === 'l1' || staff.role === 'l2';

  return (
    <div className="fade-up space-y-4">
      <PageHeader
        eyebrow="Money · Gateway-confirmed only"
        title="Payments & reconciliation"
        subtitle="Paid is applied only after signed gateway webhook confirmation (oldest due first). Replays are idempotent."
        actions={
          <button className="btn btn-secondary" onClick={reload}>
            <RefreshCw size={14} /> Refresh
          </button>
        }
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <KpiCard label="Confirmed recovered" value={currency(summary.total_confirmed_paise)} icon={<Banknote size={14} />} />
        <KpiCard label="Pending gateway / cash" value={String(summary.pending_count)} tone="gold" />
        <KpiCard label="Settlement mismatches" value={String(summary.mismatch_count)} tone="plum" />
      </div>

      {banner && (
        <div role={banner.ok ? 'status' : 'alert'} className="card p-3 text-[12.5px]">
          <span className={banner.ok ? 'font-semibold' : 'text-red-600 font-semibold'}>{banner.text}</span>
        </div>
      )}

      <section className="card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold text-[14px]">Initiate collection (Pending until webhook)</h2>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={!caseId || busy}
            onClick={async () => {
              setBusy(true);
              try {
                await refuseDirectMarkPaid(caseId);
              } catch (ex) {
                setBanner({ ok: false, text: errMsg(ex) });
              } finally {
                setBusy(false);
              }
            }}
          >
            <XCircle size={14} /> Test direct Mark-Paid (T6)
          </button>
        </div>

        <form
          className="grid gap-2 md:grid-cols-4 text-[12px]"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!caseId) return;
            setBusy(true);
            setBanner(null);
            try {
              const res = await initiatePayment(caseId, {
                amount_paise: Math.round(Number(amountInr) * 100),
                mode,
              });
              setBanner({
                ok: true,
                text: `Created ${res.status.toUpperCase()} payment ${res.id.slice(0, 8)} (${currency(res.amount_paise)}). ${res.qr_payload ?? ''}`,
              });
              reload();
            } catch (ex) {
              setBanner({ ok: false, text: errMsg(ex) });
            } finally {
              setBusy(false);
            }
          }}
        >
          <select className="select md:col-span-2" value={caseId} onChange={(e) => setCaseId(e.target.value)} required>
            {cases.map((c) => (
              <option key={c.id} value={c.id}>
                {c.account_no} · {c.irac?.current_class ?? '—'} · Arrears {c.irac ? currency(c.irac.arrears_paise) : '—'}
              </option>
            ))}
          </select>
          <input type="number" min={1} className="input" value={amountInr} onChange={(e) => setAmountInr(e.target.value)} required />
          <div className="flex gap-2">
            <select className="select flex-1" value={mode} onChange={(e) => setMode(e.target.value as typeof mode)}>
              <option value="upi_qr">UPI QR</option>
              <option value="payment_link">Payment Link</option>
              <option value="net_banking">Net Banking</option>
              <option value="card">Card</option>
              <option value="cash">Cash (Pending deposit)</option>
            </select>
            <button disabled={busy} className="btn btn-primary">
              Initiate
            </button>
          </div>
        </form>
      </section>

      <section className="card overflow-hidden">
        <div className="border-b border-line p-3 font-bold text-[14px]">Payment & reconciliation ledger ({items.length})</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-surface2 text-text3">
              <tr>
                <th className="p-3">Account</th>
                <th className="p-3">Mode</th>
                <th className="p-3 num">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Receipt / Settlement</th>
                <th className="p-3">Webhook / Reconcile actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id} className="border-t border-line">
                  <td className="p-3">
                    <Link href={'/cases/' + encodeURIComponent(p.case_id)} className="font-semibold text-royal">
                      {p.account_no ?? p.case_id.slice(0, 8)}
                    </Link>
                  </td>
                  <td className="p-3 uppercase">{p.mode}</td>
                  <td className="p-3 num font-semibold">{currency(p.amount_paise)}</td>
                  <td className="p-3 font-semibold">{p.status}</td>
                  <td className="p-3 text-[11px]">
                    {p.receipt_no ?? 'Pending'} · {p.settlement_status}
                  </td>
                  <td className="p-3 flex flex-wrap gap-1.5">
                    {p.status === 'pending' && p.mode !== 'cash' && (
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={async () => {
                          const r = await sandboxConfirmPayment({ payment_id: p.id, status: 'paid' });
                          setBanner({
                            ok: true,
                            text: `Webhook confirmed (${r.receipt_no}). Class: ${r.current_class ?? '—'}, Case: ${r.case_status}`,
                          });
                          reload();
                        }}
                      >
                        Confirm webhook
                      </button>
                    )}
                    {p.status === 'pending' && p.mode === 'cash' && isManager && (
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={async () => {
                          await reconcileCashPayment(p.id, `CASH-${p.id.slice(0, 6).toUpperCase()}`);
                          setBanner({ ok: true, text: 'Cash deposit reconciled.' });
                          reload();
                        }}
                      >
                        Reconcile cash
                      </button>
                    )}
                    {p.status === 'paid' && (
                      <>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={async () => {
                            const r = await sandboxConfirmPayment({
                              payment_id: p.id,
                              status: 'paid',
                              gateway_payment_id: p.gateway_payment_id ?? undefined,
                            });
                            setBanner({ ok: true, text: `Replay result: idempotent_replay=${String(r.idempotent_replay)}, posted=${String(r.posted)}` });
                          }}
                        >
                          Replay webhook (T5)
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={async () => {
                            const r = await sandboxConfirmPayment({
                              payment_id: p.id,
                              status: 'refunded',
                              gateway_payment_id: p.gateway_payment_id ?? undefined,
                            });
                            setBanner({ ok: true, text: `Refunded: case restored to ${r.case_status} (${r.current_class ?? '—'}).` });
                            reload();
                          }}
                        >
                          Simulate refund
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!items.length && <p className="p-6 text-center text-text3">No payments initiated yet.</p>}
        </div>
      </section>
    </div>
  );
}

export function LivePromises({ staff }: { staff: LiveStaff }) {
  const router = useRouter();
  const [promises, setPromises] = useState<PromiseItem[]>([]);
  const [disputes, setDisputes] = useState<DisputeItem[]>([]);
  const [cases, setCases] = useState<LiveCase[]>([]);
  const [caseId, setCaseId] = useState('');
  const [ptpAmount, setPtpAmount] = useState('5000');
  const [ptpDate, setPtpDate] = useState(new Date().toISOString().slice(0, 10));
  const [dispType, setDispType] = useState<'wrong_amount' | 'not_my_loan' | 'already_paid' | 'harassment' | 'bureau_correction'>('wrong_amount');
  const [dispDesc, setDispDesc] = useState('');
  const [notice, setNotice] = useState('');
  const [rev, setRev] = useState(0);

  const reload = useCallback(() => setRev((v) => v + 1), []);

  useEffect(() => {
    const c = new AbortController();
    Promise.all([fetchPromises(c.signal), fetchDisputes(c.signal), fetchAllCases(c.signal)])
      .then(([pRes, dRes, caseList]) => {
        if (c.signal.aborted) return;
        setPromises(pRes.items);
        setDisputes(dRes.items);
        setCases(caseList);
        if (!caseId && caseList.length) setCaseId(caseList[0].id);
      })
      .catch((e) => {
        if (!c.signal.aborted && e instanceof ApiError && e.status === 401) router.replace('/login');
      });
    return () => c.abort();
  }, [rev, router, caseId]);

  const isManager = staff.role === 'l1' || staff.role === 'l2';

  return (
    <div className="fade-up space-y-4">
      <PageHeader
        eyebrow="Commitments & Grievances"
        title="Promises-to-pay, disputes & hardship"
        subtitle="Track PTP commitments, auto-flag broken promises at day-end, and route disputes with RBI SLA clocks."
        actions={
          <>
            <button className="btn btn-secondary" onClick={reload}>
              <RefreshCw size={14} /> Refresh
            </button>
            {isManager && (
              <button
                className="btn btn-primary"
                onClick={async () => {
                  const res = await evaluatePromisesDayEnd();
                  setNotice(`Evaluated promises (${res.evaluated_as_of}): ${res.marked_broken} broken, ${res.escalated} escalated.`);
                  reload();
                }}
              >
                <Play size={14} /> Evaluate broken PTPs
              </button>
            )}
          </>
        }
      />

      {notice && <div role="status" className="card p-3 text-[12.5px] font-semibold">{notice}</div>}

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card p-4 space-y-3">
          <h2 className="font-bold text-[14px] flex items-center gap-1.5">
            <Handshake size={15} className="text-royal" /> Record promise-to-pay
          </h2>
          <form
            className="grid gap-2 md:grid-cols-3 text-[12px]"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!caseId) return;
              await createPromise(caseId, { amount_paise: Math.round(Number(ptpAmount) * 100), due_date: ptpDate, channel: 'field' });
              setNotice('Promise-to-pay recorded.');
              reload();
            }}
          >
            <select className="select md:col-span-3" value={caseId} onChange={(e) => setCaseId(e.target.value)}>
              {cases.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.account_no} ({c.status})
                </option>
              ))}
            </select>
            <input type="number" min={1} className="input" value={ptpAmount} onChange={(e) => setPtpAmount(e.target.value)} required />
            <input type="date" className="input" value={ptpDate} onChange={(e) => setPtpDate(e.target.value)} required />
            <button className="btn btn-primary">Save PTP</button>
          </form>
        </section>

        <section className="card p-4 space-y-3">
          <h2 className="font-bold text-[14px] flex items-center gap-1.5">
            <ShieldAlert size={15} className="text-royal" /> Raise dispute or hardship
          </h2>
          <form
            className="grid gap-2 md:grid-cols-3 text-[12px]"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!caseId || !dispDesc.trim()) return;
              await createDispute(caseId, { dispute_type: dispType, description: dispDesc.trim() });
              setDispDesc('');
              setNotice('Dispute opened; outbound nudges paused automatically.');
              reload();
            }}
          >
            <select className="select" value={dispType} onChange={(e) => setDispType(e.target.value as typeof dispType)}>
              <option value="wrong_amount">Wrong amount</option>
              <option value="not_my_loan">Not my loan</option>
              <option value="already_paid">Already paid</option>
              <option value="harassment">Conduct / harassment</option>
              <option value="bureau_correction">Bureau correction (30d/21d SLA)</option>
            </select>
            <input
              className="input md:col-span-2"
              placeholder="Dispute description"
              value={dispDesc}
              onChange={(e) => setDispDesc(e.target.value)}
              required
            />
            <button className="btn btn-primary">Open dispute</button>
            <button
              type="button"
              className="btn btn-secondary md:col-span-2"
              onClick={async () => {
                if (!caseId) return;
                await flagHardship(caseId, dispDesc.trim() || 'Borrower financial hardship');
                setNotice('Hardship route activated; pressure messaging stopped.');
                reload();
              }}
            >
              <AlertTriangle size={14} /> Flag hardship instead
            </button>
          </form>
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card p-4">
          <h3 className="font-bold mb-2">Promise-to-pay ledger ({promises.length})</h3>
          <div className="divide-y divide-line text-[12px]">
            {promises.map((p) => (
              <div key={p.id} className="py-2 flex justify-between gap-2">
                <div>
                  <b>{p.account_no ?? p.case_id.slice(0, 8)}</b> · {currency(p.amount_paise)} due {p.due_date}
                  <div className="text-[11px] text-text3">
                    {p.channel} {p.escalated_task_id && `· Escalation ${p.escalated_task_id}`}
                  </div>
                </div>
                <span className="font-bold uppercase">{p.status}</span>
              </div>
            ))}
            {!promises.length && <p className="text-[12px] text-text3">No promises recorded.</p>}
          </div>
        </section>

        <section className="card p-4">
          <h3 className="font-bold mb-2">Disputes & SLA queue ({disputes.length})</h3>
          <div className="divide-y divide-line text-[12px]">
            {disputes.map((d) => (
              <div key={d.id} className="py-2 space-y-1">
                <div className="flex justify-between font-semibold">
                  <span>
                    {d.account_no ?? d.case_id.slice(0, 8)} · {d.dispute_type} (Owner: {d.owner_role.toUpperCase()})
                  </span>
                  <span className="uppercase">{d.status}</span>
                </div>
                <div className="text-[11.5px] text-text3">
                  {d.description} · SLA: {d.sla_due_date}
                  {d.lender_sla_due_date && ` (21d lender: ${d.lender_sla_due_date})`}
                </div>
                {d.status === 'open' && isManager && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={async () => {
                      await resolveDispute(d.id, { resolution_note: 'Reviewed and resolved by manager' });
                      setNotice('Dispute resolved.');
                      reload();
                    }}
                  >
                    <CheckCircle2 size={12} /> Resolve dispute
                  </button>
                )}
              </div>
            ))}
            {!disputes.length && <p className="text-[12px] text-text3">No disputes recorded.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}
