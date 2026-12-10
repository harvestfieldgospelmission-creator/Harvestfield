import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, HeartHandshake, LoaderCircle, ShieldCheck } from 'lucide-react';
import { LocalizedContent } from '../i18n';

type PaymentState = { status: 'checking' } | { status: 'verified'; amount: number; donorName: string } | { status: 'unverified'; message: string } | { status: 'not-payment' };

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

export const ThankYouPage: React.FC = () => {
  const formName = new URLSearchParams(window.location.search).get('form');
  const formConfirmation = isFormName(formName) ? FORM_CONFIRMATIONS[formName] : null;
  const [payment, setPayment] = useState<PaymentState>({ status: 'checking' });
  useEffect(() => {
    const reference = new URLSearchParams(window.location.search).get('reference');
    if (!reference) { setPayment({ status: 'not-payment' }); return; }
    let cancelled = false;
    fetch('/api/paystack/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reference }) })
      .then(async (response) => { const data = await response.json(); if (cancelled) return; if (response.ok && data.verified) setPayment({ status: 'verified', amount: data.amount, donorName: data.donorName || '' }); else setPayment({ status: 'unverified', message: data.message || 'We could not confirm this payment yet.' }); })
      .catch(() => { if (!cancelled) setPayment({ status: 'unverified', message: 'We could not verify your payment right now. Please try again shortly.' }); });
    return () => { cancelled = true; };
  }, []);
  return <LocalizedContent><main className="relative isolate flex min-h-[76vh] items-center justify-center overflow-hidden bg-gradient-to-br from-[#f7faf8] via-white to-[#fffaf0] px-4 py-14 sm:px-6 lg:px-8">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"><div className="absolute -left-24 top-8 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl" /><div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" /></div>
    <section className="w-full max-w-3xl rounded-[2rem] border border-white bg-white/90 px-6 py-12 text-center shadow-[0_30px_100px_-45px_rgba(7,56,39,0.35)] backdrop-blur sm:px-14 sm:py-16">
      {payment.status === 'checking' && <div className="mx-auto flex max-w-md flex-col items-center"><LoaderCircle className="h-12 w-12 animate-spin text-emerald-700" /><h1 className="mt-6 font-serif text-3xl font-semibold text-[#07386b]">Confirming your gift</h1><p className="mt-3 leading-7 text-stone-600">Please wait while we securely confirm your payment with Paystack.</p></div>}
      {payment.status === 'verified' && <><div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-8 ring-emerald-50/70"><CheckCircle2 className="h-10 w-10" /></div><p className="mt-8 text-xs font-bold uppercase tracking-[0.24em] text-emerald-700">A gift that makes a difference</p><h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#07386b] sm:text-5xl">Thanks for standing with us{payment.donorName ? `, ${payment.donorName}` : ''}.</h1><p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-stone-600">Your donation of <strong className="text-emerald-800">₦{payment.amount.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> has been successfully received. Multiple Multiplied Harvest In Jesus Name. Thanks a million dearly beloved. Your generosity helps us share the Gospel, encourage children and young people, and bring hope to communities.</p><div className="mx-auto mt-8 max-w-xl rounded-2xl border border-amber-200 bg-amber-50/80 px-6 py-6"><HeartHandshake className="mx-auto h-7 w-7 text-amber-700" /><p className="mt-3 font-serif text-xl italic leading-8 text-[#174a37]">“The Lord bless you and keep you; the Lord make His face shine upon you and be gracious to you.”</p><p className="mt-2 text-sm font-semibold text-amber-800">Numbers 6:24–25</p><p className="mt-4 font-semibold text-[#174a37]">May God richly bless you and your household. Thank you for standing with the mission.</p></div><p className="mt-7 text-sm text-stone-500">With gratitude and prayers,<br /><strong className="text-[#07386b]">Harvest Field Gospel Mission International</strong></p></>}
      {payment.status === 'unverified' && <><ShieldCheck className="mx-auto h-14 w-14 text-amber-600" /><h1 className="mt-6 font-serif text-3xl font-semibold text-[#07386b] sm:text-4xl">We are checking your gift</h1><p className="mx-auto mt-4 max-w-xl leading-8 text-stone-600">{payment.message}</p><p className="mt-3 text-sm text-stone-500">Please keep your Paystack receipt or reference. Do not make a second payment until you have checked your transaction.</p></>}
      {payment.status === 'not-payment' && <><HeartHandshake className="mx-auto h-14 w-14 text-emerald-700" />{formConfirmation ? <><h1 className="mt-6 font-serif text-3xl font-semibold text-[#07386b] sm:text-4xl">{formConfirmation.title}</h1><p className="mx-auto mt-4 max-w-xl leading-8 text-stone-600">{formConfirmation.message}</p></> : <><h1 className="mt-6 font-serif text-3xl font-semibold text-[#07386b] sm:text-4xl">Thank you for being part of the mission.</h1><p className="mx-auto mt-4 max-w-xl leading-8 text-stone-600">Your prayers, encouragement and support mean so much to us. May God bless you abundantly.</p></>}</>}
      {payment.status !== 'checking' && <a href="/" className="mt-9 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#07386b] px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0b4b86]"><ArrowLeft className="h-4 w-4" /> Return to our website</a>}
    </section>
  </main></LocalizedContent>;
};