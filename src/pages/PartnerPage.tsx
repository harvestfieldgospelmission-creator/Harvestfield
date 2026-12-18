import React, { useState } from 'react';
import { Heart, Users, HandHeart, ShieldCheck, CreditCard, LoaderCircle, LockKeyhole } from 'lucide-react';
import { PageId } from '../data/missionData';
import { BankAccountsGrid } from '../components/BankAccountsGrid';
import { SupportMissionFeature } from '../components/SupportMissionFeature';
import { LocalizedContent } from '../i18n';

interface PartnerPageProps { onNavigate: (page: PageId) => void; }

const SUGGESTED_AMOUNTS = [1000, 5000, 10000, 25000];
const formatNaira = (amount: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

export const PartnerPage: React.FC<PartnerPageProps> = ({ onNavigate }) => {
  const [amount, setAmount] = useState('');
  const [email, setEmail] = useState('');
  const [donorName, setDonorName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const numericAmount = Number(amount);
  const amountForDisplay = Number.isFinite(numericAmount) && numericAmount > 0
    ? formatNaira(numericAmount)
    : 'Enter an amount to see your total.';
  const scrollToGivingDetails = () => document.getElementById('giving-details')?.scrollIntoView({ behavior: 'smooth' });
  const startPayment = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError(''); const value = Number(amount);
    if (!Number.isFinite(value) || value < 100 || value > 5000000) { setError('Please enter an amount between ₦100 and ₦5,000,000.'); return; }
    setLoading(true);
    try {
      const response = await fetch('/api/paystack/initialize', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amount: value, email, name: donorName }) });
      const responseText = await response.text();
      let data: { authorization_url?: string; message?: string } = {};
      try { data = responseText ? JSON.parse(responseText) as typeof data : {}; }
      catch { throw new Error('The payment service returned an unexpected response. Please try again in a moment.'); }
      if (!response.ok || !data.authorization_url) throw new Error(data.message || `The payment service could not start checkout (HTTP ${response.status}). Please try again.`);
      window.location.assign(data.authorization_url);
    } catch (err) { setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.'); setLoading(false); }
  };
  return <LocalizedContent><div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
    <SupportMissionFeature headingLevel="h1" onGiveClick={scrollToGivingDetails} onContactClick={() => onNavigate('contact')} />
    <section aria-label="Other ways to support the mission" className="grid gap-4 sm:grid-cols-2">
      <article className="flex items-start gap-4 rounded-2xl border border-stone-200 bg-white p-6"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-900"><Heart className="h-5 w-5" /></span><div><h2 className="font-semibold text-forest-950">Pray with us</h2><p className="mt-1 text-sm leading-relaxed text-stone-600">Stand with our mission workers, churches and outreach communities in prayer.</p><button type="button" onClick={() => onNavigate('prayer')} className="mt-3 text-sm font-semibold text-forest-900 underline underline-offset-4">Send a prayer request</button></div></article>
      <article className="flex items-start gap-4 rounded-2xl border border-stone-200 bg-white p-6"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-900"><Users className="h-5 w-5" /></span><div><h2 className="font-semibold text-forest-950">Serve with us</h2><p className="mt-1 text-sm leading-relaxed text-stone-600">Take part in evangelism, discipleship or community outreach.</p><button type="button" onClick={() => onNavigate('join')} className="mt-3 text-sm font-semibold text-forest-900 underline underline-offset-4">Explore serving</button></div></article>
    </section>
    <section id="giving-details" aria-labelledby="giving-details-heading" className="scroll-mt-24 space-y-7">
      <div className="max-w-2xl space-y-2"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-harvest-600">Secure online giving</p><h2 id="giving-details-heading" className="font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">Give a gift of hope</h2><p className="text-sm leading-relaxed text-stone-600">Enter the amount you would like to give. You will complete your donation securely on Paystack.</p></div>
      <div className="grid gap-7 lg:grid-cols-[1fr_0.85fr]">
        <form onSubmit={startPayment} className="space-y-5 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <div>
            <label htmlFor="donation-amount" className="mb-2 block text-sm font-semibold text-forest-950">Donation amount (NGN)</label>
            <div className="flex overflow-hidden rounded-xl border border-stone-300 focus-within:border-forest-700 focus-within:ring-2 focus-within:ring-forest-100">
              <span className="flex items-center bg-stone-50 px-4 font-semibold text-stone-600" aria-hidden="true">₦</span>
              <input id="donation-amount" type="number" min="100" max="5000000" step="0.01" required value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount" className="min-h-14 w-full min-w-0 border-0 px-4 text-lg font-semibold text-forest-950 outline-none focus:ring-0" />
            </div>
            <p className="mt-2 text-xs text-stone-500">Minimum ₦100; maximum ₦5,000,000. Enter up to two decimal places.</p>
            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold text-stone-600">Choose an amount or enter your own.</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {SUGGESTED_AMOUNTS.map((suggestedAmount) => (
                  <button
                    key={suggestedAmount}
                    type="button"
                    onClick={() => setAmount(String(suggestedAmount))}
                    aria-pressed={amount === String(suggestedAmount)}
                    className={`min-h-11 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 ${
                      amount === String(suggestedAmount)
                        ? 'border-forest-800 bg-forest-50 text-forest-950'
                        : 'border-stone-300 bg-white text-stone-700 hover:border-forest-700'
                    }`}
                  >
                    {formatNaira(suggestedAmount)}
                  </button>
                ))}
              </div>
            </div>
            <div aria-live="polite" className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/70 px-4 py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-forest-950">Amount to pay</span>
                <span className="text-lg font-bold text-forest-900">{amountForDisplay}</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-stone-600">This is the donation amount sent to Paystack. Any applicable charges will be shown at checkout.</p>
            </div>
          </div>
          <div><label htmlFor="donor-name" className="mb-2 block text-sm font-semibold text-forest-950">Your name <span className="font-normal text-stone-400">(optional)</span></label><input id="donor-name" value={donorName} onChange={(e) => setDonorName(e.target.value)} maxLength={100} autoComplete="name" placeholder="Enter your name" className="min-h-12 w-full rounded-xl border border-stone-300 px-4 outline-none focus:border-forest-700 focus:ring-2 focus:ring-forest-100" /></div>
          <div><label htmlFor="donor-email" className="mb-2 block text-sm font-semibold text-forest-950">Email address</label><input id="donor-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" className="min-h-12 w-full rounded-xl border border-stone-300 px-4 outline-none focus:border-forest-700 focus:ring-2 focus:ring-forest-100" /><p className="mt-2 text-xs text-stone-500">Paystack uses this to send your payment receipt.</p></div>
          {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={loading} className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-forest-900 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-forest-800 disabled:cursor-not-allowed disabled:opacity-60">{loading ? <><LoaderCircle className="h-5 w-5 animate-spin" /> Connecting securely...</> : <><CreditCard className="h-5 w-5" /> Proceed to secure payment</>}</button>
          <p className="flex items-center justify-center gap-2 text-center text-xs text-stone-500"><LockKeyhole className="h-3.5 w-3.5" /> Secure checkout powered by Paystack</p>
        </form>
        <aside className="rounded-3xl bg-[#f1f5f9] p-6 sm:p-8"><ShieldCheck className="h-8 w-8 text-forest-800" /><h3 className="mt-4 font-serif text-2xl font-semibold text-forest-950">Your generosity carries hope</h3><p className="mt-3 leading-7 text-stone-600">Your gift helps take the Gospel to communities, support school outreach, equip believers and encourage families in need.</p><blockquote className="mt-6 border-l-4 border-harvest-500 bg-white/70 px-5 py-5 leading-7 text-stone-700">“God loveth a cheerful giver.”<cite className="mt-2 block text-sm font-semibold not-italic text-forest-800">2 Corinthians 9:7</cite></blockquote></aside>
      </div>
    </section>
    <section className="space-y-5"><div className="max-w-2xl"><h2 className="font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">Prefer to give by bank transfer?</h2><p className="mt-2 text-sm leading-relaxed text-stone-600">You can still support the mission directly through one of the bank accounts below.</p></div><BankAccountsGrid /></section>
    <section className="rounded-2xl border border-stone-200 bg-[#f1f5f9] p-5 sm:p-6"><div className="flex items-start gap-3"><HandHeart className="mt-0.5 h-5 w-5 shrink-0 text-forest-900" /><div className="space-y-2"><h2 className="font-semibold text-forest-950">Need help with your gift?</h2><p className="text-sm leading-relaxed text-stone-700">Contact the mission if you have a question about giving or your payment.</p><button type="button" onClick={() => onNavigate('contact')} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-forest-900 px-4 py-2 text-sm font-semibold text-white hover:bg-forest-800">Contact the mission</button></div></div></section>
  </div></LocalizedContent>;
};