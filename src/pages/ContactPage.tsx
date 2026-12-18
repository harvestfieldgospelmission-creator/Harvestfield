import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { MISSION_INFO } from '../data/missionData';
import { LocalizedContent } from '../i18n';

const OFFICE_MAP_QUERY = `${MISSION_INFO.officeCoordinates.latitude},${MISSION_INFO.officeCoordinates.longitude}`;

export const ContactPage: React.FC = () => (
  <LocalizedContent>
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <header className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-harvest-600">Contact Us</p>
        <h1 className="font-serif text-4xl font-semibold leading-tight text-forest-950 sm:text-5xl">We&apos;re here to connect.</h1>
        <p className="text-base leading-relaxed text-stone-700 sm:text-lg">Contact us about a question, prayer request or mission visit.</p>
      </header>
      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <aside className="space-y-5 lg:col-span-5">
          <section className="rounded-2xl bg-forest-950 p-6 text-white sm:p-8">
            <h2 className="font-serif text-2xl font-semibold">Reach the mission team</h2>
            <div className="mt-6 space-y-4">
              {MISSION_INFO.phones.map(phone => <React.Fragment key={phone}><a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-sm text-stone-100 hover:text-harvest-400"><Phone className="h-4 w-4 text-harvest-400" />{phone}</a><a href={`https://wa.me/${phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label={`Message us on WhatsApp at ${phone}`} className="flex items-center gap-3 text-sm text-stone-100 hover:text-harvest-400"><MessageCircle className="h-4 w-4 text-harvest-400" />Message us on WhatsApp</a></React.Fragment>)}
              {MISSION_INFO.emails.map(email => <a key={email} href={`mailto:${email}`} className="flex items-center gap-3 break-all text-sm text-stone-100 hover:text-harvest-400"><Mail className="h-4 w-4 shrink-0 text-harvest-400" />{email}</a>)}
            </div>
          </section>
          <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 shrink-0 text-forest-800" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-semibold text-forest-950">Visit Us</h2>
            </div>
            <div className="mt-5 space-y-4 text-sm">
              <div><p className="font-semibold">Head Office</p><address className="mt-1 not-italic leading-relaxed text-stone-600">{MISSION_INFO.headOffice}</address></div>
              <p className="text-xs text-stone-500"><span className="font-semibold">Office Hours:</span> {MISSION_INFO.officeHours}</p>
              <div className="overflow-hidden rounded-xl border border-stone-200">
                <iframe
                  title="Map to Harvest Field Gospel Mission head office"
                  src={`https://maps.google.com/maps?q=${OFFICE_MAP_QUERY}&z=17&output=embed`}
                  className="h-64 w-full border-0 sm:h-72"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(OFFICE_MAP_QUERY)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-forest-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-500 focus-visible:ring-offset-2"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Open directions in Google Maps
              </a>
              <p className="text-xs leading-relaxed text-stone-500">Please contact the mission team before visiting so we can confirm the appropriate meeting location and arrangements.</p>
            </div>
          </section>
        </aside>
        <section className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-harvest-600">Send a message</p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">How can we help?</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">Complete this form and your message will be submitted securely through our website.</p>
          <form name="contact-enquiry" method="POST" action="/api/contact" className="mt-7 space-y-5">
            <input type="hidden" name="form-name" value="contact-enquiry" />
            <p className="hidden"><label>Do not fill this out: <input name="bot-field" /></label></p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">Your name *</label><input id="contact-name" name="name" type="text" autoComplete="name" required className="min-h-12 w-full rounded-lg border border-stone-300 bg-[#faf8f4] px-3.5 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-500 sm:text-sm" /></div>
              <div><label htmlFor="contact-reply" className="mb-1.5 block text-sm font-medium">Phone or email *</label><input id="contact-reply" name="reply_contact" type="text" required className="min-h-12 w-full rounded-lg border border-stone-300 bg-[#faf8f4] px-3.5 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-500 sm:text-sm" /></div>
            </div>
            <div><label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">Message *</label><textarea id="contact-message" name="message" rows={6} required className="min-h-36 w-full resize-y rounded-lg border border-stone-300 bg-[#faf8f4] px-3.5 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-500 sm:text-sm" placeholder="Tell us how we can help..." /></div>
            <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-forest-900 px-5 py-3 text-sm font-semibold text-white hover:bg-forest-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-harvest-500 focus-visible:ring-offset-2 sm:w-auto">Submit message</button>
            <p className="text-xs leading-relaxed text-stone-500">Please do not include passwords, financial account details or other highly sensitive information.</p>
          </form>
        </section>
      </div>
    </div>
  </LocalizedContent>
);
