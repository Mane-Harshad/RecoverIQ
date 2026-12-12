'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  Lock,
  PhoneCall,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { LogoMark } from '@/components/landing/logo';
import {
  fetchBorrowerSession,
  requestBorrowerOtp,
  submitBorrowerAction,
  verifyBorrowerOtp,
  type BorrowerSessionView,
} from '@/lib/live-api';

const currency = (paise: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(paise / 100);
const errMsg = (e: unknown) => (e instanceof Error ? e.message : 'Request failed');

function BorrowerPortalInner() {
  const params = useSearchParams();
  const initialToken = params.get('token') ?? '';

  const [tokenInput, setTokenInput] = useState(initialToken);
  const [activeToken, setActiveToken] = useState(initialToken);
  const [borrowerSession, setBorrowerSession] = useState('');
  const [view, setView] = useState<BorrowerSessionView | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // OTP state
  const [otpInput, setOtpInput] = useState('');
  const [demoOtp, setDemoOtp] = useState('');

  // Self-service action tabs
  const [tab, setTab] = useState<'payment_intent' | 'promise' | 'callback' | 'dispute'>('payment_intent');
  const [amountRupees, setAmountRupees] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [note, setNote] = useState('');

  const loadSession = useCallback(async (tok: string, sess: string) => {
    if (!tok) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetchBorrowerSession(tok, sess || undefined);
      setView(res);
      if (res.amount_split && !amountRupees) {
        setAmountRupees(String(Math.round((res.cure_ladder?.avoid_next_class?.amount_paise ?? res.amount_split.total_paise) / 100)));
      }
    } catch (e) {
      setView(null);
      setError(errMsg(e));
    } finally {
      setLoading(false);
    }
  }, [amountRupees]);

  useEffect(() => {
    if (initialToken) {
      setActiveToken(initialToken);
      loadSession(initialToken, '');
    }
  }, [initialToken, loadSession]);

  return (
    <div className="min-h-screen bg-paper text-text1">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold">
            <LogoMark size={28} plate />
            <span>
              Recover<span className="text-royal">IQ</span> · Borrower Self-Cure
            </span>
          </div>
          <Link href="/" className="btn btn-secondary">
            <ArrowLeft size={14} /> Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6 space-y-4">
        {!activeToken && (
          <section className="card p-5 space-y-3">
            <h1 className="font-bold text-[18px]">Open your secure loan link</h1>
            <p className="text-[13px] text-text3">
              No password login is required. Paste the one-time token from a nudge sent on Communications, or open the link generated there.
            </p>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const clean = tokenInput.trim();
                setActiveToken(clean);
                loadSession(clean, '');
              }}
            >
              <input
                className="input flex-1"
                placeholder="Paste borrower link token"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                required
              />
              <button className="btn btn-primary">Open link</button>
            </form>
          </section>
        )}

        {loading && (
          <div className="card p-5" role="status">
            Loading borrower link…
          </div>
        )}
        {error && (
          <div role="alert" className="card p-4 text-[13px] text-red-600 font-semibold">
            {error}
          </div>
        )}
        {notice && (
          <div role="status" className="card p-4 text-[13px] font-semibold">
            {notice}
          </div>
        )}

        {view && !view.otp_verified && (
          <section className="card p-5 space-y-4">
            <div className="flex items-center gap-2 text-royal font-bold">
              <Lock size={18} /> OTP Verification Required
            </div>
            <p className="text-[13px] text-text3">
              For your privacy, no balances or overdue details are displayed before OTP verification.
            </p>
            <dl className="grid grid-cols-3 gap-3 rounded-lg bg-surface2 p-3 text-[12.5px]">
              <div>
                <dt className="text-text3">Lender</dt>
                <dd className="font-bold">{view.lender_name}</dd>
              </div>
              <div>
                <dt className="text-text3">Loan account</dt>
                <dd className="font-bold num">{view.masked_account}</dd>
              </div>
              <div>
                <dt className="text-text3">Language</dt>
                <dd className="font-bold">{view.language}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={async () => {
                  setError('');
                  try {
                    const res = await requestBorrowerOtp(activeToken);
                    setDemoOtp(res.demo_otp);
                    setNotice(`Sandbox OTP generated (expires in ${res.expires_in_seconds}s).`);
                  } catch (e) {
                    setError(errMsg(e));
                  }
                }}
              >
                <Smartphone size={14} /> Request 6-digit OTP
              </button>
            </div>

            {demoOtp && (
              <div className="rounded-lg border border-line bg-surface2 p-3 text-[12.5px]">
                Sandbox OTP (dev mode only): <b className="num text-royal">{demoOtp}</b>
              </div>
            )}

            <form
              className="flex flex-wrap gap-2"
              onSubmit={async (e) => {
                e.preventDefault();
                setError('');
                setNotice('');
                try {
                  const res = await verifyBorrowerOtp(activeToken, otpInput.trim());
                  setBorrowerSession(res.borrower_session);
                  await loadSession(activeToken, res.borrower_session);
                  setNotice('OTP verified.');
                } catch (ex) {
                  setError(errMsg(ex));
                }
              }}
            >
              <input
                className="input w-44 num"
                placeholder="6-digit OTP"
                pattern="[0-9]{6}"
                maxLength={6}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                required
              />
              <button className="btn btn-primary">
                <ShieldCheck size={14} /> Verify OTP
              </button>
            </form>
          </section>
        )}

        {view && view.otp_verified && view.amount_split && (
          <div className="space-y-4">
            <section className="card p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] uppercase text-text3 font-semibold">{view.lender_name}</div>
                  <h1 className="font-bold text-[18px]">
                    Account {view.masked_account} · {view.product_type}
                  </h1>
                </div>
                <div className="text-right text-[12px]">
                  <div className="font-bold">{view.current_class ?? 'Open'} ({view.overdue_days ?? 0} DPD)</div>
                  <div className="text-text3">Status: {view.status}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 rounded-lg bg-surface2 p-3 text-[12.5px]">
                <div>
                  <div className="text-text3 text-[11px]">Principal</div>
                  <div className="font-bold num">{currency(view.amount_split.principal_paise)}</div>
                </div>
                <div>
                  <div className="text-text3 text-[11px]">Interest</div>
                  <div className="font-bold num">{currency(view.amount_split.interest_paise)}</div>
                </div>
                <div>
                  <div className="text-text3 text-[11px]">Penal charges</div>
                  <div className="font-bold num">{currency(view.amount_split.penal_paise)}</div>
                </div>
                <div>
                  <div className="text-text3 text-[11px]">Total due</div>
                  <div className="font-bold num text-royal">{currency(view.amount_split.total_paise)}</div>
                </div>
              </div>

              {view.cure_ladder && (
                <div className="rounded-lg border border-line p-3 text-[12.5px]">
                  <div className="font-bold mb-1">Recommended cure option</div>
                  <div>{view.cure_ladder.summary}</div>
                </div>
              )}
            </section>

            <section className="card p-5 space-y-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['payment_intent', 'Pay dues', CreditCard],
                    ['promise', 'Promise to pay', CalendarClock],
                    ['callback', 'Request callback', PhoneCall],
                    ['dispute', 'Raise dispute', AlertTriangle],
                  ] as const
                ).map(([id, label, Icon]) => (
                  <button
                    key={id}
                    type="button"
                    className={tab === id ? 'btn btn-primary' : 'btn btn-secondary'}
                    onClick={() => setTab(id)}
                  >
                    <Icon size={14} /> {label}
                  </button>
                ))}
              </div>

              <form
                className="space-y-3 text-[12.5px]"
                onSubmit={async (e) => {
                  e.preventDefault();
                  setError('');
                  setNotice('');
                  try {
                    const paise = amountRupees ? Math.round(Number(amountRupees) * 100) : undefined;
                    const res = await submitBorrowerAction(activeToken, borrowerSession, {
                      action_type: tab,
                      ...(tab === 'payment_intent' || tab === 'promise' ? { amount_paise: paise } : {}),
                      ...(tab === 'promise' ? { target_date: targetDate } : {}),
                      ...(note.trim() ? { reason_or_note: note.trim() } : {}),
                    });
                    setNotice(
                      tab === 'dispute'
                        ? `Dispute recorded. Case status is now ${res.case_status} and all recovery nudges are paused.`
                        : tab === 'payment_intent'
                          ? 'Payment intent created (Pending gateway confirmation; never marked Paid prematurely).'
                          : `Request submitted (${res.action_type}).`,
                    );
                    setNote('');
                    await loadSession(activeToken, borrowerSession);
                  } catch (ex) {
                    setError(errMsg(ex));
                  }
                }}
              >
                {(tab === 'payment_intent' || tab === 'promise') && (
                  <label className="block">
                    <span className="text-text3 block mb-1">Amount (INR)</span>
                    <input
                      type="number"
                      min={1}
                      className="input w-full"
                      value={amountRupees}
                      onChange={(e) => setAmountRupees(e.target.value)}
                      required
                    />
                  </label>
                )}
                {tab === 'promise' && (
                  <label className="block">
                    <span className="text-text3 block mb-1">Promise date</span>
                    <input
                      type="date"
                      className="input w-full"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      required
                    />
                  </label>
                )}
                <label className="block">
                  <span className="text-text3 block mb-1">
                    {tab === 'dispute' ? 'Dispute reason (required)' : 'Note / preferred callback time'}
                  </span>
                  <input
                    className="input w-full"
                    placeholder={
                      tab === 'dispute'
                        ? 'e.g. Wrong amount / Already paid / Not my loan'
                        : 'Optional details'
                    }
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    required={tab === 'dispute'}
                  />
                </label>
                <button className="btn btn-primary">
                  <CheckCircle2 size={14} /> Submit {tab.replace('_', ' ')}
                </button>
              </form>
            </section>

            {view.actions && view.actions.length > 0 && (
              <section className="card p-4">
                <h2 className="font-bold text-[14px] mb-2">Your recorded actions</h2>
                <div className="divide-y divide-line text-[12px]">
                  {view.actions.map((a) => (
                    <div key={a.id} className="py-2 flex justify-between gap-2">
                      <div>
                        <b className="uppercase">{a.action_type}</b> · {a.status}
                        {a.reason_or_note && <div className="text-text3">{a.reason_or_note}</div>}
                      </div>
                      <div className="text-right num">
                        {a.amount_paise ? currency(a.amount_paise) : ''}
                        <div className="text-[11px] text-text3">{a.target_date ?? a.created_at.slice(0, 10)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export function LiveBorrowerPortal() {
  return (
    <Suspense fallback={<div className="p-6">Loading borrower portal…</div>}>
      <BorrowerPortalInner />
    </Suspense>
  );
}
