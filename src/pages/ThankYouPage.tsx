import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, CheckCircle2, HeartHandshake, LoaderCircle, RefreshCw, ShieldCheck, XCircle, Sparkles, Copy, Mail } from 'lucide-react';
import { LocalizedContent } from '../i18n';

type PaymentState =
  | { status: 'checking' }
  | { status: 'verified'; amount: number; donorName: string; reference: string }
  | { status: 'failed'; message: string; reference: string }
  | { status: 'pending'; message: string; reference: string }
  | { status: 'unverified'; message: string; reference: string }
  | { status: 'not-payment' };

const FORM_CONFIRMATIONS = {
  'prayer-request': {
    title: 'Your prayer request has reached our team.',
    message: 'Thank you for trusting us with what is on your heart. We will pray with you. If you asked us to follow up and shared contact details, a member of our team will be in touch.',
  },
  'join-interest': {
    title: 'Thank you for offering to serve.',
    message: 'We appreciate your willingness to serve. The mission team will review your interest and contact you using the details you provided.',
  },
  'contact-enquiry': {
    title: 'Your message has reached our team.',
    message: 'Thank you for getting in touch. Our team will review your message and reply using the contact details you shared.',
  },
  'ministry-invitation': {
    title: 'Thank you for inviting Harvest Field.',
    message: 'We are honoured that you are considering Harvest Field for your programme. Our team will review the details and contact the coordinator you listed.',
  },
} as const;

type FormName = keyof typeof FORM_CONFIRMATIONS;
const isFormName = (value: string | null): value is FormName =>
  value !== null && Object.prototype.hasOwnProperty.call(FORM_CONFIRMATIONS, value);

const formatNaira = (amount: number) =>
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);

export const ThankYouPage: React.FC = () => {
  const params = new URLSearchParams(window.location.search);
  const reference = params.get('reference') || params.get('trxref') || '';
  const formName = params.get('form');
  const formConfirmation = isFormName(formName) ? FORM_CONFIRMATIONS[formName] : null;
  const [payment, setPayment] = useState<PaymentState>(reference ? { status: 'checking' } : { status: 'not-payment' });
  const [attempt, setAttempt] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!reference) { setPayment({ status: 'not-payment' }); return; }
    let cancelled = false;
    setPayment({ status: 'checking' });
    fetch('/api/paystack/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reference }),
    })
      .then(async (response) => {
        const data = await response.json();
        if (cancelled) return;
        if (response.ok && data.verified && data.status === 'success') {
          setPayment({ status: 'verified', amount: Number(data.amount), donorName: data.donorName || '', reference });
        } else if (data.status === 'failed') {
          setPayment({ status: 'failed', message: data.message || 'This payment was not completed.', reference });
        } else if (data.status === 'pending') {
          setPayment({ status: 'pending', message: data.message || 'Your payment is still being confirmed.', reference });
        } else {
          setPayment({ status: 'unverified', message: data.message || 'We could not confirm this payment yet.', reference });
        }
      })
      .catch(() => {
        if (!cancelled) setPayment({ status: 'unverified', message: 'We could not reach Paystack to confirm your payment. Please try again shortly.', reference });
      });
    return () => { cancelled = true; };
  }, [reference, attempt]);

  const retry = () => setAttempt((value) => value + 1);
  const copyReference = async () => {
    try {
      await navigator.clipboard.writeText(reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return <LocalizedContent><main className="relative isolate flex min-h-[78vh] items-center justify-center overflow-hidden bg-[#f4f7f8] px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-28 top-0 h-80 w-80 rounded-full bg-emerald-200/50 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-amber-100/80 blur-3xl" />
      <div className="absolute inset-0 opacity-[0.22]" style={{ backgroundImage: 'radial-gradient(#0b7356 0.7px, transparent 0.7px)', backgroundSize: '18px 18px' }} />
    </div>

    <section className="w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_32px_100px_-45px_rgba(7,56,39,0.38)]">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-8">
        <a href="/" className="flex min-w-0 items-center gap-2 text-sm font-extrabold tracking-tight text-[#07386b]">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><HeartHandshake className="h-5 w-5" /></span>
          <span className="truncate">HARVEST FIELD <span className="font-medium text-slate-400">/ GIVING</span></span>
        </a>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500"><ShieldCheck className="h-3.5 w-3.5 text-emerald-700" /> Secure payment</span>
      </div>

      <div className="px-5 py-10 text-center sm:px-12 sm:py-14">
        {payment.status === 'checking' && <div className="mx-auto flex max-w-md flex-col items-center py-8" aria-live="polite">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 ring-8 ring-blue-50/60"><LoaderCircle className="h-11 w-11 animate-spin text-[#07386b]" /></div>
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.22em] text-[#008064]">Secure transaction check</p>
          <h1 className="mt-3 font-serif text-3xl font-bold text-[#07386b] sm:text-4xl">Confirming your gift</h1>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500 sm:text-base">Please keep this page open. We are checking your transaction directly with Paystack before showing the final result.</p>
        </div>}

        {payment.status === 'verified' && <div className="animate-[hf-payment-pop_650ms_cubic-bezier(.2,.8,.2,1)_both]">
          <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-emerald-200 bg-emerald-50 shadow-[0_0_0_10px_rgba(16,185,129,0.07)]" />
            <span className="absolute -right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-amber-400 text-white shadow-lg"><Sparkles className="h-4 w-4" /></span>
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#12a875] to-[#08734f] text-white shadow-[0_12px_28px_rgba(8,115,79,0.35)] ring-4 ring-white"><Check className="h-11 w-11 stroke-[3]" /></span>
          </div>
          <p className="mt-8 text-[11px] font-extrabold uppercase tracking-[0.25em] text-emerald-700">Payment confirmed · Paystack</p>
          <h1 className="mt-3 font-serif text-4xl font-bold leading-tight tracking-tight text-[#07386b] sm:text-5xl">Payment successful!</h1>
          <p className="mt-3 text-base text-slate-500 sm:text-lg">Thank you for standing with us{payment.donorName ? `, ${payment.donorName}` : ''}.</p>

          <div className="mx-auto mt-8 max-w-md rounded-3xl border border-emerald-100 bg-gradient-to-br from-[#f3fcf8] to-white p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Your gift</p>
            <p className="mt-2 break-words text-4xl font-extrabold tracking-tight text-[#08734f] sm:text-5xl">{formatNaira(payment.amount)}</p>
            <div className="mx-auto mt-6 h-px max-w-xs bg-emerald-100" />
            <div className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-emerald-800"><CheckCircle2 className="h-4 w-4" /> Verified successfully</div>
          </div>

          <p className="mx-auto mt-7 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">Your generosity helps us share the Gospel, encourage children and young people, and bring hope to communities. Multiple Multiplied Harvest In Jesus Name. Thanks a million, dearly beloved.</p>
          <div className="mx-auto mt-7 max-w-lg rounded-2xl bg-[#f8f7f2] px-5 py-5">
            <p className="font-serif text-lg italic leading-7 text-[#174a37]">“The Lord bless you and keep you; the Lord make His face shine upon you and be gracious to you.”</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-amber-700">Numbers 6:24–25</p>
          </div>
          <div className="mx-auto mt-7 max-w-md rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Transaction reference</p>
            <div className="mt-1 flex min-w-0 items-center justify-between gap-2">
              <span className="min-w-0 break-all font-mono text-xs text-slate-600">{payment.reference}</span>
              <button type="button" onClick={copyReference} className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-[#07386b] hover:bg-white" aria-label="Copy transaction reference"><Copy className="h-3.5 w-3.5" />{copied ? 'Copied' : 'Copy'}</button>
            </div>
          </div>
          <p className="mt-7 text-sm font-semibold text-[#07386b]">May God richly bless you and your household.</p>
          <p className="mt-1 text-xs text-slate-400">With gratitude and prayers · Harvest Field Gospel Mission International</p>
        </div>}

        {(payment.status === 'failed' || payment.status === 'pending' || payment.status === 'unverified') && <div className="mx-auto max-w-lg py-4" aria-live="polite">
          <div className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full ring-8 ${payment.status === 'failed' ? 'bg-rose-50 text-rose-600 ring-rose-50/70' : 'bg-amber-50 text-amber-600 ring-amber-50/70'}`}>
            {payment.status === 'failed' ? <XCircle className="h-12 w-12" /> : payment.status === 'pending' ? <LoaderCircle className="h-12 w-12 animate-spin" /> : <ShieldCheck className="h-12 w-12" />}
          </div>
          <p className={`mt-8 text-[11px] font-extrabold uppercase tracking-[0.22em] ${payment.status === 'failed' ? 'text-rose-600' : 'text-amber-700'}`}>{payment.status === 'failed' ? 'Transaction not completed' : payment.status === 'pending' ? 'Awaiting confirmation' : 'Verification needs attention'}</p>
          <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#07386b] sm:text-4xl">{payment.status === 'failed' ? 'Payment unsuccessful' : payment.status === 'pending' ? 'Your payment is processing' : 'We could not confirm your payment'}</h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500 sm:text-base">{payment.message}</p>
          <div className="mt-7 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Keep this transaction reference</p>
            <p className="mt-2 break-all font-mono text-xs text-slate-600">{payment.reference}</p>
          </div>
          {payment.status !== 'failed' && <button type="button" onClick={retry} className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#07386b] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/10 transition hover:bg-[#0b4b86] sm:w-auto"><RefreshCw className="h-4 w-4" /> Check payment again</button>}
          {payment.status === 'failed' && <a href="/partner" className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#07386b] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/10 transition hover:bg-[#0b4b86] sm:w-auto">Return to giving page <ArrowLeft className="h-4 w-4" /></a>}
          <p className="mt-5 text-xs leading-6 text-slate-400">If your bank account was debited but this page says unsuccessful, please do not pay again immediately. Contact our team with the reference so we can help you check it.</p>
          <a href="mailto:harvestfieldgospelsmission@gmail.com?subject=Paystack%20payment%20enquiry" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#08734f] hover:underline"><Mail className="h-4 w-4" /> Contact the mission</a>
        </div>}

        {payment.status === 'not-payment' && <div className="mx-auto max-w-lg py-6">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-8 ring-emerald-50/70"><HeartHandshake className="h-9 w-9" /></div>
          {formConfirmation ? <><h1 className="mt-7 font-serif text-3xl font-bold text-[#07386b] sm:text-4xl">{formConfirmation.title}</h1><p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">{formConfirmation.message}</p></> : <><h1 className="mt-7 font-serif text-3xl font-bold text-[#07386b] sm:text-4xl">Thank you for being part of the mission.</h1><p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">Your prayers, encouragement and support mean so much to us. May God bless you abundantly.</p></>}
        </div>}
      </div>

      <div className="border-t border-slate-100 bg-slate-50/80 px-5 py-5 text-center sm:px-8">
        <a href="/" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-bold text-[#07386b] shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50"><ArrowLeft className="h-4 w-4" /> Return to Harvest Field</a>
        <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">Secure giving · Powered by Paystack</p>
      </div>
    </section>
    <style>{`@keyframes hf-payment-pop { 0% { opacity: 0; transform: translateY(14px) scale(.97); } 100% { opacity: 1; transform: translateY(0) scale(1); } }`}</style>
  </main></LocalizedContent>;
};
