"use client";

import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  CreditCard,
  Lock,
  LogOut,
  Phone,
  PhoneCall,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { endSession, getSession, type Account } from "@/lib/session";
import { useApp } from "@/components/providers";
import { LanguageSwitch, ThemeToggle } from "@/components/landing/controls";
import { LogoMark } from "@/components/landing/logo";
import { CardHeader, MoneySplit, cn } from "@/components/ui";
import { cases } from "@/lib/fixtures";
import { dateShort, inr, maskAccount, maskName } from "@/lib/format";
import { LIVE_MODE } from "@/lib/live-api";
import { LiveBorrowerPortal } from "@/components/live-borrower";
import type { CaseRecord } from "@/lib/types";

type Step = "welcome" | "otp" | "dashboard";
type ActionTab = "pay" | "promise" | "callback" | "dispute" | "hardship";

export default function BorrowerPage() {
  if (LIVE_MODE) return <LiveBorrowerPortal />;
  return <PrototypeBorrowerPage />;
}

function PrototypeBorrowerPage() {
  const { lang, toast } = useApp();
  const router = useRouter();
  const [me, setMe] = useState<Account | null>(null);
  const [step, setStep] = useState<Step>("welcome");
  const [phone, setPhone] = useState("9876543210");
  const [otp, setOtp] = useState("");
  const [otpStep, setOtpStep] = useState<"sent" | "verifying" | "verified">("sent");
  const [selected, setSelected] = useState<CaseRecord | null>(null);
  const [tab, setTab] = useState<ActionTab>("pay");
  const [amount, setAmount] = useState("");
  const [payMode, setPayMode] = useState<"UPI" | "Net banking" | "Card">("UPI");
  const [sent, setSent] = useState(false);
  const [callbackDone, setCallbackDone] = useState(false);
  const [callbackWindow, setCallbackWindow] = useState("10:00–12:00");
  const [disputeType, setDisputeType] = useState("Wrong amount");
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    const s = getSession();
    if (!s) router.replace("/login");
    else if (s.kind === "banker") router.replace("/dashboard");
    else if (s.kind === "admin") router.replace("/admin");
    else {
      setMe(s);
      if (s.demo) {
        setSelected(cases[5]);
        setAmount(String(cases[5].cureAmount));
        setStep("dashboard");
      }
    }
  }, [router]);

  const tx = (en: string, hi: string) => (lang === "hi" ? hi : en);

  const verifyOtp = () => {
    if (otp.length !== 6) {
      toast(tx("Enter a 6-digit OTP", "6-अंकों का OTP दर्ज करें"), "warn");
      return;
    }
    setOtpStep("verifying");
    window.setTimeout(() => {
      setOtpStep("verified");
      const loan = cases[5];
      setSelected(loan);
      setAmount(String(loan.cureAmount));
      setStep("dashboard");
      toast(tx("OTP verified · showing your loan only", "OTP सत्यापित · केवल आपका ऋण दिखाया जा रहा है"));
    }, 550);
  };

  const pay = () => {
    const v = Math.max(1, Number(amount) || selected?.cureAmount || 0);
    setSent(true);
    toast(tx(`Payment link created · ₹${v.toLocaleString("en-IN")}`, `भुगतान लिंक बनाया गया · ₹${v.toLocaleString("en-IN")}`));
  };

  const signOut = () => {
    endSession();
    router.push("/login");
  };

  if (!me) return null;

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-line bg-surface px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center gap-2 font-bold text-text1">
              <LogoMark size={32} />
              <span className="text-[18px] tracking-tight">
                Recover<span style={{ color: "var(--royal-600)" }}>IQ</span>
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-line bg-surface2 px-3 py-1 text-[11px] font-semibold text-text2">
              <Lock size={11} className="text-royal" />
              {tx("Borrower Self-Cure Portal", "उधारकर्ता स्व-समाधान पोर्टल")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitch />
            <ThemeToggle />
            <Link href="/login" className="btn btn-secondary btn-sm hidden sm:inline-flex">
              {tx("Switch demo", "डेमो बदलें")}
            </Link>
            <button type="button" className="btn btn-secondary btn-sm" onClick={signOut}>
              <LogOut size={12} /> {tx("Sign out", "साइन आउट")}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 fade-up">
        {step !== "dashboard" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <section className="card p-6 sm:p-8 lg:col-span-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal text-white">
                  <Smartphone size={20} />
                </span>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-text3">
                    {tx("One-time verification · Own loan only", "वन-टाइम सत्यापन · केवल अपना ऋण")}
                  </div>
                  <h1 className="text-[22px] font-bold text-text1">
                    {tx(`Welcome, ${me.name}`, `स्वागत है, ${me.name}`)}
                  </h1>
                </div>
              </div>

              {step === "welcome" && (
                <div className="space-y-4">
                  <p className="text-[13.5px] leading-relaxed text-text2">
                    {tx(
                      "Verify your registered mobile number to inspect your overdue breakdown, pay securely, record a promise, request a callback, or raise a dispute.",
                      "अपना बकाया विवरण देखने, सुरक्षित भुगतान करने, वादा दर्ज करने, कॉलबैक का अनुरोध करने या विवाद दर्ज करने के लिए अपना पंजीकृत मोबाइल नंबर सत्यापित करें।"
                    )}
                  </p>
                  <div>
                    <label className="label">{tx("Registered mobile number", "पंजीकृत मोबाइल नंबर")}</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      maxLength={10}
                      placeholder="9876543210"
                      className="input max-w-sm text-[14px]"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      className="btn btn-primary"
                      disabled={phone.length !== 10}
                      onClick={() => {
                        setOtpStep("sent");
                        setStep("otp");
                      }}
                    >
                      <Phone size={13} /> {tx("Send OTP", "OTP भेजें")}
                    </button>
                  </div>
                </div>
              )}

              {step === "otp" && (
                <div className="space-y-4">
                  <p className="text-[13.5px] font-semibold text-text1">
                    {tx("Enter the 6-digit OTP sent to", "भेजा गया 6-अंकों का OTP दर्ज करें")}{" "}
                    <span className="text-royal">+91 {phone}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <input
                        key={i}
                        type="text"
                        maxLength={1}
                        value={otp[i] || ""}
                        onChange={(e) => {
                          const v = e.target.value.replace(/\D/g, "");
                          setOtp((prev) => prev.slice(0, i) + v + prev.slice(i + 1));
                        }}
                        className="input h-12 w-12 text-center text-[17px] font-bold text-text1"
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button type="button" className="btn btn-quiet btn-sm" onClick={() => setOtp("482910")}>
                      <Sparkles size={12} /> {tx("Fill demo OTP (482910)", "डेमो OTP भरें (482910)")}
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={() => setStep("welcome")}>
                      <ArrowLeft size={12} /> {tx("Back", "वापस")}
                    </button>
                    <button className="btn btn-primary" disabled={otp.length < 6} onClick={verifyOtp}>
                      {tx("Verify OTP", "OTP सत्यापित करें")}
                    </button>
                  </div>
                  {otpStep === "verifying" && (
                    <div className="flex items-center gap-2 text-[12px] text-text3">
                      <RefreshCw size={13} className="animate-spin" /> {tx("Verifying…", "सत्यापन हो रहा है…")}
                    </div>
                  )}
                </div>
              )}
            </section>

            <aside className="space-y-4 lg:col-span-5">
              <div className="card p-5">
                <CardHeader
                  title={tx("Your privacy and rights", "आपकी गोपनीयता और अधिकार")}
                  subtitle={tx("RBI Fair Practices & Digital Lending standards", "RBI निष्पक्ष व्यवहार और डिजिटल लेंडिंग मानक")}
                />
                <ul className="mt-3 space-y-2.5 text-[12.5px] text-text2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald" />
                    <span>{tx("Principal, interest, and penal charges are shown separately and never compounded.", "मूलधन, ब्याज और दंड शुल्क अलग दिखते हैं और चक्रवृद्धि नहीं होते।")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald" />
                    <span>{tx("No access to your phone contacts, call logs, or personal files.", "आपके फ़ोन संपर्कों, कॉल लॉग या निजी फ़ाइलों तक कोई पहुँच नहीं।")}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald" />
                    <span>{tx("Raising a dispute immediately pauses automated calls and reminders.", "विवाद दर्ज करने पर सभी स्वचालित कॉल और रिमाइंडर तुरंत रुक जाते हैं।")}</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        )}

        {step === "dashboard" && selected && (
          <div className="space-y-6">
            {/* Top Banner */}
            <div className="card flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="flex items-center gap-3.5">
                <AvatarCircle initials={selected.initials} />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-[20px] font-bold text-text1">
                      {tx(`Hello, ${maskName(selected, "agent")}`, `नमस्ते, ${maskName(selected, "agent")}`)}
                    </h1>
                    <ClassBadgeInline cls={selected.cls} />
                    <span className="tag bg-emerald-bg text-emerald">
                      <CheckCircle2 size={10} /> {tx("OTP Verified", "OTP सत्यापित")}
                    </span>
                  </div>
                  <div className="mono mt-0.5 text-[11.5px] text-text3">
                    {selected.id} · {maskAccount(selected, "agent")} · {selected.product} · {selected.city}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-xl bg-surface2 px-4 py-2 text-right">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-text3">
                    {tx("Total Amount Due", "कुल देय राशि")}
                  </div>
                  <div className="num text-[22px] font-bold leading-tight text-text1">{inr(selected.amountDue)}</div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setStep("welcome")}
                >
                  <RefreshCw size={12} /> {tx("Re-verify OTP", "OTP फिर जाँचें")}
                </button>
              </div>
            </div>

            {/* Main 2-column Desktop Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
              {/* Left Column: Breakdown + Cure Ladder + Privacy */}
              <div className="space-y-4 lg:col-span-5">
                <section className="card p-5">
                  <CardHeader
                    title={tx("Key Fact Statement · Dues Split", "मुख्य तथ्य विवरण · देय विभाजन")}
                    subtitle={tx("Penal charges are disclosed separately and never compounded", "दंड शुल्क अलग दिखता है और चक्रवृद्धि नहीं होता")}
                  />
                  <div className="mt-4">
                    <MoneySplit principal={selected.principal} interest={selected.interest} penal={selected.penal} />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2.5 text-[11.5px]">
                    <div className="rounded-xl bg-surface2 p-3">
                      <div className="text-text3">{tx("Principal", "मूलधन")}</div>
                      <div className="num mt-0.5 text-[14px] font-bold text-text1">{inr(selected.principal)}</div>
                    </div>
                    <div className="rounded-xl bg-surface2 p-3">
                      <div className="text-text3">{tx("Interest", "ब्याज")}</div>
                      <div className="num mt-0.5 text-[14px] font-bold text-text1">{inr(selected.interest)}</div>
                    </div>
                    <div className="rounded-xl bg-surface2 p-3">
                      <div className="text-text3">{tx("Penal", "दंड शुल्क")}</div>
                      <div className="num mt-0.5 text-[14px] font-bold text-text1">{inr(selected.penal)}</div>
                    </div>
                  </div>
                </section>

                <section className="card p-5" style={{ borderColor: "color-mix(in srgb, var(--emerald-600) 38%, var(--line))" }}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[10.5px] font-bold uppercase tracking-wider text-emerald">
                        {tx("Recommended Cure Ladder", "सुझावित क्योर सीढ़ी")}
                      </div>
                      <h2 className="mt-1 text-[16px] font-bold text-text1">
                        {tx(`Pay ${inr(selected.cureAmount)} by ${dateShort(selected.cureBy)}`, `${dateShort(selected.cureBy)} तक ${inr(selected.cureAmount)} चुकाएँ`)}
                      </h2>
                      <p className="mt-1 text-[12px] text-text2">
                        {tx(
                          `Prevents moving to the next overdue stage. Pay ${inr(selected.amountDue)} to clear all arrears and return to Standard.`,
                          `अगली अतिदेय श्रेणी में जाने से बचाता है। सभी बकाया चुकाने और Standard में लौटने के लिए ${inr(selected.amountDue)} दें।`
                        )}
                      </p>
                    </div>
                    <CalendarClock size={20} className="shrink-0 text-emerald" />
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm mt-3 w-full"
                    onClick={() => {
                      setTab("pay");
                      setAmount(String(selected.cureAmount));
                      setSent(false);
                    }}
                  >
                    {tx(`Pay cure amount (${inr(selected.cureAmount)})`, `क्योर राशि चुकाएँ (${inr(selected.cureAmount)})`)}
                  </button>
                </section>

                <div className="card p-4 text-[11.5px] text-text2 flex items-start gap-2.5">
                  <Lock size={14} className="mt-0.5 shrink-0 text-royal" />
                  <div>
                    <b className="text-text1">{tx("Private to you only.", "केवल आपके लिए निजी।")}</b>{" "}
                    {tx(
                      "Internal staff risk scores, collection notes, and other borrowers' accounts are never accessible on this portal.",
                      "आंतरिक स्टाफ़ जोखिम स्कोर, नोट्स या अन्य उधारकर्ताओं के खाते इस पोर्टल पर कभी दिखाई नहीं देते।"
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Full Action Workspace */}
              <div className="card p-5 sm:p-6 lg:col-span-7">
                <div className="flex flex-wrap gap-2 border-b border-line pb-4">
                  {(
                    [
                      { id: "pay", label: tx("Pay now", "अभी भुगतान करें"), Icon: CreditCard },
                      { id: "promise", label: tx("Promise to pay", "वादा करें"), Icon: CheckCircle2 },
                      { id: "callback", label: tx("Request callback", "कॉलबैक माँगें"), Icon: PhoneCall },
                      { id: "dispute", label: tx("Raise dispute", "विवाद दर्ज करें"), Icon: AlertTriangle },
                      { id: "hardship", label: tx("Hardship support", "कठिनाई सहायता"), Icon: ShieldCheck },
                    ] as Array<{ id: ActionTab; label: string; Icon: typeof CreditCard }>
                  ).map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setTab(id);
                        setSent(false);
                      }}
                      className={cn(
                        "btn btn-sm",
                        tab === id ? "btn-primary" : "btn-secondary"
                      )}
                    >
                      <Icon size={13} />
                      {label}
                    </button>
                  ))}
                </div>

                <div className="mt-5">
                  {tab === "pay" && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-[16px] font-bold text-text1">{tx("Make a secure payment", "सुरक्षित भुगतान करें")}</h3>
                        <p className="mt-0.5 text-[12px] text-text3">
                          {tx("Confirmed only when the payment gateway verifies your transaction. Instant digital receipt issued.", "भुगतान गेटवे से सत्यापन के बाद ही पुष्ट माना जाता है। तुरंत डिजिटल रसीद मिलती है।")}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="label">{tx("Amount (INR)", "राशि (₹)")}</label>
                          <input
                            type="number"
                            value={amount}
                            onChange={(e) => {
                              setAmount(e.target.value);
                              setSent(false);
                            }}
                            placeholder={tx("Enter amount", "राशि दर्ज करें")}
                            className="input text-[14px] font-semibold"
                          />
                          <div className="mt-2 flex gap-2">
                            <button
                              type="button"
                              className="tag bg-surface2 text-text2 cursor-pointer"
                              onClick={() => { setAmount(String(selected.cureAmount)); setSent(false); }}
                            >
                              {tx("Cure", "क्योर")}: {inr(selected.cureAmount)}
                            </button>
                            <button
                              type="button"
                              className="tag bg-surface2 text-text2 cursor-pointer"
                              onClick={() => { setAmount(String(selected.amountDue)); setSent(false); }}
                            >
                              {tx("Full arrears", "पूरा बकाया")}: {inr(selected.amountDue)}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="label">{tx("Payment mode", "भुगतान माध्यम")}</label>
                          <div className="grid grid-cols-3 gap-2">
                            {(["UPI", "Net banking", "Card"] as const).map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => setPayMode(m)}
                                className={cn(
                                  "rounded-lg border px-2 py-2 text-[12px] font-semibold",
                                  payMode === m ? "border-royal bg-ice text-royal" : "border-line text-text2 hover:bg-surface2"
                                )}
                              >
                                {m}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <button className="btn btn-primary" disabled={!amount || Number(amount) <= 0 || sent} onClick={pay}>
                        {sent ? (
                          <>
                            <Check size={14} /> {tx("Payment link created", "भुगतान लिंक बन गया")}
                          </>
                        ) : (
                          <>
                            <ArrowRight size={14} /> {tx(`Pay via ${payMode}`, `${payMode} से भुगतान करें`)}
                          </>
                        )}
                      </button>

                      {sent && (
                        <div className="flex items-start gap-2.5 rounded-xl bg-emerald-bg px-4 py-3 text-[12px] text-text2">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald" />
                          <div>
                            <b className="text-text1">{tx("Gateway order pending confirmation.", "गेटवे ऑर्डर पुष्टि के लिए प्रतीक्षारत है।")}</b>{" "}
                            {tx(
                              "Your account stays Pending until the signed gateway webhook confirms payment, preventing double posting.",
                              "हस्ताक्षरित गेटवे पुष्टि मिलने तक आपका भुगतान Pending रहता है ताकि दोहरी पोस्टिंग न हो।"
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {tab === "promise" && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-[16px] font-bold text-text1">{tx("Record a Promise-to-Pay", "भुगतान का वादा दर्ज करें")}</h3>
                        <p className="mt-0.5 text-[12px] text-text3">
                          {tx("Commit to a date and amount. A promise becomes Kept only when confirmed payment arrives.", "तारीख और राशि दर्ज करें। पुष्ट भुगतान आने पर ही वादा पूरा माना जाता है।")}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="label">{tx("Promise amount", "वादा राशि")}</label>
                          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="input text-[14px]" />
                        </div>
                        <div>
                          <label className="label">{tx("Pay by date", "भुगतान की तारीख")}</label>
                          <input type="date" defaultValue="2026-12-08" className="input text-[14px]" />
                        </div>
                      </div>
                      <button
                        className="btn btn-primary"
                        disabled={!amount || sent}
                        onClick={() => {
                          setSent(true);
                          toast(tx("Promise recorded · reminder on the due date", "वादा दर्ज · तय तारीख पर रिमाइंडर मिलेगा"));
                        }}
                      >
                        <ArrowRight size={14} /> {tx("Record promise", "वादा दर्ज करें")}
                      </button>
                    </div>
                  )}

                  {tab === "callback" && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-[16px] font-bold text-text1">{tx("Request a callback in your preferred window", "अपनी पसंद के समय कॉलबैक माँगें")}</h3>
                        <p className="mt-0.5 text-[12px] text-text3">
                          {tx("Calls happen strictly between 08:00 and 19:00 and respect your language preference.", "कॉल केवल 08:00 से 19:00 के बीच और आपकी भाषा में की जाती है।")}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="label">{tx("Preferred time slot", "पसंदीदा समय")}</label>
                          <select className="select" value={callbackWindow} onChange={(e) => setCallbackWindow(e.target.value)}>
                            <option value="10:00–12:00">10:00 – 12:00</option>
                            <option value="12:00–15:00">12:00 – 15:00</option>
                            <option value="17:00–19:00">17:00 – 19:00</option>
                          </select>
                        </div>
                        <div>
                          <label className="label">{tx("Preferred language", "पसंदीदा भाषा")}</label>
                          <input className="input" defaultValue={selected.language} readOnly />
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary"
                        disabled={callbackDone}
                        onClick={() => {
                          setCallbackDone(true);
                          toast(tx(`Callback scheduled for ${callbackWindow}`, `${callbackWindow} के लिए कॉलबैक तय किया गया`));
                        }}
                      >
                        <PhoneCall size={14} /> {callbackDone ? tx("Callback scheduled", "कॉलबैक तय हो गया") : tx("Schedule callback", "कॉलबैक तय करें")}
                      </button>
                    </div>
                  )}

                  {tab === "dispute" && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-[16px] font-bold text-text1">{tx("Raise a dispute", "विवाद दर्ज करें")}</h3>
                        <p className="mt-0.5 text-[12px] text-text3">
                          {tx("All automated nudges pause immediately while your dispute is reviewed within the 30-day grievance window.", "विवाद दर्ज होते ही सभी रिमाइंडर तुरंत रुक जाते हैं और 30-दिन की समय-सीमा में समीक्षा होती है।")}
                        </p>
                      </div>
                      <div>
                        <label className="label">{tx("Dispute category", "विवाद का प्रकार")}</label>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {["Wrong amount", "Already paid", "Not my loan", "Conduct issue"].map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => setDisputeType(cat)}
                              className={cn(
                                "rounded-lg border px-3 py-2 text-[11.5px] font-semibold",
                                disputeType === cat ? "border-royal bg-ice text-royal" : "border-line text-text2 hover:bg-surface2"
                              )}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="label">{tx("Describe the issue", "समस्या का विवरण लिखें")}</label>
                        <textarea rows={3} className="textarea" placeholder={tx("Share transaction reference or details...", "लेन-देन संदर्भ या विवरण लिखें...")} />
                      </div>
                      <button
                        className="btn btn-primary"
                        disabled={resolved}
                        onClick={() => {
                          setResolved(true);
                          toast(tx("Dispute raised · nudges paused · 30-day clock started", "विवाद दर्ज · रिमाइंडर रुके · 30-दिन की समय-सीमा शुरू"));
                        }}
                      >
                        <AlertTriangle size={14} /> {tx("Submit dispute", "विवाद सबमिट करें")}
                      </button>
                      {resolved && (
                        <div className="flex items-start gap-2.5 rounded-xl bg-plum-bg px-4 py-3 text-[12px] text-text2">
                          <AlertTriangle size={15} className="mt-0.5 shrink-0 text-plum" />
                          <div>
                            <b className="text-text1">{tx("Dispute recorded · Reminders paused.", "विवाद दर्ज · रिमाइंडर रुके।")}</b>{" "}
                            {tx("Routed to the grievance desk. You will hear back inside 30 days.", "शिकायत अधिकारी को भेजा गया। 30 दिनों के भीतर उत्तर मिलेगा।")}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {tab === "hardship" && (
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-[16px] font-bold text-text1">{tx("Hardship & relief options", "कठिनाई सहायता विकल्प")}</h3>
                        <p className="mt-0.5 text-[12px] text-text3">
                          {tx("Facing job loss or medical expense? Pressure messaging stops when you request a hardship review.", "नौकरी छूटना या चिकित्सा खर्च? कठिनाई समीक्षा का अनुरोध करने पर दबाव संदेश बंद हो जाते हैं।")}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {[
                          tx("Revised instalment plan", "संशोधित किस्त योजना"),
                          tx("Temporary pause (moratorium)", "अस्थायी विराम (मोरेटोरियम)"),
                          tx("Settlement proposal", "निपटान प्रस्ताव"),
                          tx("Financial counselor referral", "वित्तीय सलाहकार सहायता"),
                        ].map((o) => (
                          <button
                            key={o}
                            type="button"
                            className="rounded-xl border border-line bg-surface2/60 px-4 py-3 text-left text-[12.5px] font-semibold text-text1 hover:border-royal hover:bg-ice/60 transition-colors"
                            onClick={() => toast(tx(`${o} requested · manager will reach out`, `${o} का अनुरोध किया गया · प्रबंधक संपर्क करेंगे`))}
                          >
                            {o}
                          </button>
                        ))}
                      </div>
                      <div className="rounded-xl bg-gold-bg px-4 py-3 text-[12px] text-text2">
                        <b className="text-text1">{tx("Your dignity is protected.", "आपकी गरिमा सुरक्षित है।")}</b>{" "}
                        {tx("No workplace or neighbour will ever be contacted about this account.", "इस खाते के बारे में आपके कार्यस्थल या पड़ोसियों से कभी संपर्क नहीं किया जाएगा।")}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function ClassBadgeInline({ cls }: { cls: string }) {
  const meta: Record<string, { color: string; bg: string; label: string }> = {
    Standard: { color: "#009b72", bg: "#d6f5ea", label: "Standard" },
    "SMA-0": { color: "#9a7418", bg: "#fef0d2", label: "SMA-0" },
    "SMA-1": { color: "#c42b4a", bg: "#fbe4ea", label: "SMA-1" },
    "SMA-2": { color: "#c42b4a", bg: "#f7dbe1", label: "SMA-2" },
    "Sub-standard": { color: "#8e1b3a", bg: "#f7dbe1", label: "Sub-standard" },
    "Doubtful D1": { color: "#4a0d26", bg: "#ebd7de", label: "Doubtful" },
    "Doubtful D2": { color: "#4a0d26", bg: "#ebd7de", label: "Doubtful" },
    "Doubtful D3": { color: "#4a0d26", bg: "#ebd7de", label: "Doubtful" },
    Loss: { color: "#2b0a1a", bg: "#e2d0d8", label: "Loss" },
  };
  const m = meta[cls];
  if (!m) return null;
  return (
    <span className="tag" style={{ background: m.bg, color: m.color }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.color }} /> {m.label}
    </span>
  );
}

function AvatarCircle({ initials }: { initials: string }) {
  return (
    <span
      className="inline-grid shrink-0 place-items-center rounded-full bg-royal text-white"
      style={{ width: 42, height: 42, fontSize: 14, fontWeight: 700 }}
    >
      {initials}
    </span>
  );
}
