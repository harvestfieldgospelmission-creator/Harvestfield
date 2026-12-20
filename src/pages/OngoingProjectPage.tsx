import React from 'react';
import { ArrowRight, Building2, CheckCircle2, HandHeart, HeartHandshake, House, MapPin } from 'lucide-react';
import { PageId } from '../data/missionData';
import { LocalizedContent } from '../i18n';

interface OngoingProjectPageProps {
  onNavigate: (page: PageId) => void;
}

const PROJECT_PROGRESS_IMAGE = '/assets/projects/mission-house-progress.jpeg';
const PROJECT_PLAN_IMAGE = '/assets/projects/mission-house-floor-plan.jpeg';
const PROJECT_HERO_IMAGE = '/assets/projects/mission-house-foundation-hero.jpeg';

const PROJECT_GALLERY = [
  {
    src: '/assets/projects/mission-house-foundation.jpeg',
    alt: 'Foundation and block walls beginning to take shape for the mission house',
    caption: 'Foundation work and early blockwork.',
  },
  {
    src: '/assets/projects/mission-house-survey-work.jpeg',
    alt: 'Surveying work on the mission house construction site',
    caption: 'Surveying and layout work on site.',
  },
  {
    src: '/assets/projects/mission-house-blockwork-progress.jpeg',
    alt: 'Room divisions and block walls of the mission house under construction',
    caption: 'Room divisions and block walls taking shape.',
  },
  {
    src: '/assets/projects/mission-house-room-layout.jpeg',
    alt: 'Mission house room layout with completed blockwork',
    caption: 'A wider view of the completed blockwork layout.',
  },
  {
    src: '/assets/projects/mission-house-site-overview.jpeg',
    alt: 'Mission house building site and blockwork overview',
    caption: 'Site overview during the construction stage.',
  },
  {
    src: '/assets/projects/mission-house-cement-supplies.jpeg',
    alt: 'Cement bags staged for the ongoing mission house construction',
    caption: 'Materials prepared for continuing the construction work.',
  },
];

export const OngoingProjectPage: React.FC<OngoingProjectPageProps> = ({ onNavigate }) => (
  <LocalizedContent>
  <div className="bg-[#f8f7f3] pb-20 text-stone-800 sm:pb-0">
    <section className="relative isolate overflow-hidden bg-[#07386b] text-white">
      <div className="absolute inset-0 -z-10 opacity-20">
        <img src={PROJECT_HERO_IMAGE} alt="" className="h-full w-full object-cover object-center" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#052747] via-[#07386b]/95 to-[#07386b]/75" />
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.16em] text-[#f4d48a] sm:mb-4 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[.18em]">
            <Building2 className="h-4 w-4" /> Our ongoing mission project
          </p>
          <h1 className="font-serif text-[2.2rem] font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
            A Mission House for the Work of the Gospel
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-blue-50 sm:mt-5 sm:text-lg sm:leading-8">
            We are building a four-bedroom bungalow to strengthen the work of Harvest Field Gospel Mission. The walls are rising, but the work is not finished. We invite you to help us take the next steps.
          </p>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-8 sm:flex sm:flex-row sm:gap-3">
            <button onClick={() => onNavigate('partner')} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c9183e] px-3 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-[#a31333] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-7 sm:text-sm">
              Support this project <ArrowRight className="h-4 w-4" />
            </button>
            <a href="#project-progress" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 px-3 py-3 text-center text-xs font-semibold text-white transition hover:bg-white/10 sm:px-7 sm:text-sm">
              View project progress
            </a>
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-blue-100/80 sm:mt-5 sm:text-xs">Every gift, prayer and act of partnership helps move this work forward.</p>
        </div>
        <figure className="overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-2xl sm:rounded-3xl">
          <img src={PROJECT_HERO_IMAGE} alt="Foundation and block walls of the mission house under construction" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="px-3 py-2 text-[11px] text-blue-50 sm:px-4 sm:py-3 sm:text-xs">The mission house — foundation and blockwork in progress.</figcaption>
        </figure>
      </div>
      <div className="border-t border-white/10 bg-[#052747]/70">
        <div className="mx-auto grid max-w-7xl grid-cols-3 px-2 py-3 text-center sm:px-6 sm:py-4 lg:px-8">
          <div className="border-r border-white/15 px-1">
            <strong className="block text-base text-[#f4d48a] sm:text-xl">4</strong>
            <span className="text-[9px] font-bold uppercase tracking-wider text-blue-100 sm:text-xs">Bedrooms</span>
          </div>
          <div className="border-r border-white/15 px-1">
            <strong className="block text-base text-[#f4d48a] sm:text-xl">In progress</strong>
            <span className="text-[9px] font-bold uppercase tracking-wider text-blue-100 sm:text-xs">Blockwork</span>
          </div>
          <div className="px-1">
            <strong className="block text-base text-[#f4d48a] sm:text-xl">Nigeria</strong>
            <span className="text-[9px] font-bold uppercase tracking-wider text-blue-100 sm:text-xs">Omoku</span>
          </div>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66c16]">Why this project matters</p>
        <h2 className="mt-3 font-serif text-[1.7rem] font-semibold leading-tight text-[#123b31] sm:text-4xl">A home base that helps the mission go further</h2>
        <p className="mt-4 text-sm leading-7 text-stone-600 sm:mt-5 sm:text-base sm:leading-8">
          Gospel work needs more than a vision. It also needs a dependable place from which people can prepare, pray, coordinate and serve. This mission house is being developed to provide Harvest Field Gospel Mission with a practical base for ministry activity and the people who help carry it forward.
        </p>
      </div>
      <div className="mt-7 grid gap-3 sm:mt-10 sm:gap-5 md:grid-cols-3">
        <article className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf2ee] text-[#14513f]"><House className="h-5 w-5" /></span>
          <h3 className="mt-4 font-serif text-xl font-semibold text-[#123b31]">A stable ministry base</h3>
          <p className="mt-2 text-sm leading-7 text-stone-600">A dedicated place to support the organisation and coordination of ongoing mission work.</p>
        </article>
        <article className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf2ee] text-[#14513f]"><HeartHandshake className="h-5 w-5" /></span>
          <h3 className="mt-4 font-serif text-xl font-semibold text-[#123b31]">Room to serve together</h3>
          <p className="mt-2 text-sm leading-7 text-stone-600">A practical setting for prayer, planning, fellowship and receiving ministry workers when needed.</p>
        </article>
        <article className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf2ee] text-[#14513f]"><Building2 className="h-5 w-5" /></span>
          <h3 className="mt-4 font-serif text-xl font-semibold text-[#123b31]">A lasting foundation</h3>
          <p className="mt-2 text-sm leading-7 text-stone-600">A long-term facility intended to strengthen the mission’s ability to organise and sustain its work.</p>
        </article>
      </div>
    </section>

    <section id="project-progress" className="scroll-mt-20 border-y border-stone-200 bg-white py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-7 lg:grid-cols-[.9fr_1.1fr] lg:gap-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66c16]">The project on the ground</p>
            <h2 className="mt-3 font-serif text-[1.7rem] font-semibold leading-tight text-[#123b31] sm:text-4xl">See what has been started</h2>
            <p className="mt-4 text-sm leading-7 text-stone-600 sm:mt-5 sm:leading-8">
              This is a four-bedroom bungalow mission house project. The photographs show the building plan and the blockwork taking shape on site. They are a record of real progress — and a reminder that there is still work ahead before the house can be completed and put to use.
            </p>
            <div className="mt-5 rounded-2xl bg-[#f5f3ed] p-4 sm:mt-6 sm:p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#123b31]"><MapPin className="h-4 w-4 text-[#a66c16]" /> Harvest Field Gospel Mission</p>
              <p className="mt-1 text-sm text-stone-600">Omoku, Rivers State, Nigeria</p>
            </div>
            <div className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
              {['Four-bedroom bungalow design', 'Construction blockwork underway', 'Further building and finishing stages still to be funded'].map((item) => (
                <p key={item} className="flex items-start gap-3 text-sm leading-6 text-stone-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2d8065]" />{item}</p>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-3 overflow-hidden rounded-2xl border border-stone-200 sm:mt-6" aria-label="Construction progress stages">
              {[
                ['01', 'Plan'],
                ['02', 'Blockwork'],
                ['03', 'Finish'],
              ].map(([number, label], index) => (
                <div key={number} className={`px-2 py-3 text-center ${index < 2 ? 'border-r border-stone-200' : ''} ${index === 1 ? 'bg-[#eaf2ee]' : 'bg-white'}`}>
                  <span className={`block text-[10px] font-bold ${index === 1 ? 'text-[#14513f]' : 'text-stone-400'}`}>{number}</span>
                  <span className={`mt-1 block text-[10px] font-bold sm:text-xs ${index === 1 ? 'text-[#14513f]' : 'text-stone-500'}`}>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
            <figure className="overflow-hidden rounded-2xl border border-stone-200 bg-[#f8f7f3] shadow-sm sm:col-span-2">
              <img src={PROJECT_PROGRESS_IMAGE} alt="Block walls of the four-bedroom mission house under construction" className="aspect-[16/10] w-full object-cover sm:aspect-[16/10]" />
              <figcaption className="px-3 py-2.5 text-[11px] leading-5 text-stone-600 sm:px-4 sm:py-3 sm:text-xs">Current site photograph: blockwork and room divisions taking shape.</figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-stone-200 bg-[#f8f7f3] shadow-sm sm:col-span-2">
              <img src={PROJECT_PLAN_IMAGE} alt="Architectural floor plan for the four-bedroom bungalow mission house" className="w-full bg-white object-contain p-3" />
              <figcaption className="px-3 py-2.5 text-[11px] leading-5 text-stone-600 sm:px-4 sm:py-3 sm:text-xs">Architectural floor plan: four bedrooms, living and dining areas, kitchen and bathrooms.</figcaption>
            </figure>
            {PROJECT_GALLERY.map((image) => (
              <figure key={image.src} className="overflow-hidden rounded-2xl border border-stone-200 bg-[#f8f7f3] shadow-sm">
                <img src={image.src} alt={image.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <figcaption className="px-3 py-2.5 text-[11px] leading-5 text-stone-600 sm:px-4 sm:py-3 sm:text-xs">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="grid items-center gap-6 rounded-2xl bg-[#103d32] p-5 text-white sm:gap-10 sm:rounded-3xl sm:p-10 lg:grid-cols-[1fr_auto] lg:p-14">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#f0cf83]">The need is still real</p>
          <h2 className="mt-3 font-serif text-[1.7rem] font-semibold leading-tight sm:text-4xl">Help us move from blockwork to a completed mission house.</h2>
          <p className="mt-4 text-sm leading-7 text-white/85 sm:mt-5 sm:leading-8">
            The progress made so far is encouraging, but construction cannot finish without the resources to continue. Support will help the mission meet the costs of the remaining construction stages, building materials, skilled labour and essential finishing work. We will continue sharing project photographs and updates so partners can follow the work.
          </p>
          <p className="mt-4 text-sm font-semibold leading-7 text-[#f5d994]">You do not have to carry the whole project to make a meaningful difference. Every contribution is part of the work.</p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-col sm:gap-3 lg:min-w-56">
          <button onClick={() => onNavigate('partner')} className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-[#c9183e] px-3 py-3 text-xs font-bold text-white transition hover:bg-[#a31333] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-6 sm:text-sm">
            <HandHeart className="h-4 w-4" /> Give towards the project
          </button>
          <button onClick={() => onNavigate('contact')} className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-3 py-3 text-center text-xs font-semibold text-white transition hover:bg-white/10 sm:px-6 sm:text-sm">
            Ask us about the project
          </button>
        </div>
      </div>
    </section>
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-200 bg-white/95 px-3 pb-[max(.65rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur sm:hidden">
      <button onClick={() => onNavigate('partner')} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#c9183e] px-5 text-sm font-bold text-white shadow-lg shadow-red-950/15">
        <HandHeart className="h-4 w-4" /> Help complete this mission house
      </button>
    </div>
  </div>
  </LocalizedContent>
);
