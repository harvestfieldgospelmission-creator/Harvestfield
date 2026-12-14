import React from 'react';
import { ArrowRight, Building2, CheckCircle2, HandHeart, HeartHandshake, House, MapPin } from 'lucide-react';
import { PageId } from '../data/missionData';

interface OngoingProjectPageProps {
  onNavigate: (page: PageId) => void;
}

const PROJECT_PROGRESS_IMAGE = '/assets/projects/mission-house-progress.jpeg';
const PROJECT_PLAN_IMAGE = '/assets/projects/mission-house-floor-plan.webp';

export const OngoingProjectPage: React.FC<OngoingProjectPageProps> = ({ onNavigate }) => (
  <div className="bg-[#f8f7f3] text-stone-800">
    <section className="relative isolate overflow-hidden bg-[#07386b] text-white">
      <div className="absolute inset-0 -z-10 opacity-20">
        <img src={PROJECT_PROGRESS_IMAGE} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#052747] via-[#07386b]/95 to-[#07386b]/75" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-[#f4d48a]">
            <Building2 className="h-4 w-4" /> Our ongoing mission project
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            A Mission House for the Work of the Gospel
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-blue-50 sm:text-lg">
            We are building a four-bedroom bungalow to strengthen the work of Harvest Field Gospel Mission. The walls are rising, but the work is not finished. We invite you to help us take the next steps.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => onNavigate('partner')} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c9183e] px-7 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#a31333] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              Support this project <ArrowRight className="h-4 w-4" />
            </button>
            <a href="#project-progress" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              View project progress
            </a>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-blue-100/80">Every gift, prayer and act of partnership helps move this work forward.</p>
        </div>
        <figure className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-2xl">
          <img src={PROJECT_PROGRESS_IMAGE} alt="Current blockwork construction progress of the Harvest Field mission house" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="px-4 py-3 text-xs text-blue-50">The mission house project — construction in progress.</figcaption>
        </figure>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66c16]">Why this project matters</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#123b31] sm:text-4xl">A home base that helps the mission go further</h2>
        <p className="mt-5 text-base leading-8 text-stone-600">
          Gospel work needs more than a vision. It also needs a dependable place from which people can prepare, pray, coordinate and serve. This mission house is being developed to provide Harvest Field Gospel Mission with a practical base for ministry activity and the people who help carry it forward.
        </p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf2ee] text-[#14513f]"><House className="h-5 w-5" /></span>
          <h3 className="mt-4 font-serif text-xl font-semibold text-[#123b31]">A stable ministry base</h3>
          <p className="mt-2 text-sm leading-7 text-stone-600">A dedicated place to support the organisation and coordination of ongoing mission work.</p>
        </article>
        <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf2ee] text-[#14513f]"><HeartHandshake className="h-5 w-5" /></span>
          <h3 className="mt-4 font-serif text-xl font-semibold text-[#123b31]">Room to serve together</h3>
          <p className="mt-2 text-sm leading-7 text-stone-600">A practical setting for prayer, planning, fellowship and receiving ministry workers when needed.</p>
        </article>
        <article className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf2ee] text-[#14513f]"><Building2 className="h-5 w-5" /></span>
          <h3 className="mt-4 font-serif text-xl font-semibold text-[#123b31]">A lasting foundation</h3>
          <p className="mt-2 text-sm leading-7 text-stone-600">A long-term facility intended to strengthen the mission’s ability to organise and sustain its work.</p>
        </article>
      </div>
    </section>

    <section id="project-progress" className="border-y border-stone-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#a66c16]">The project on the ground</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#123b31] sm:text-4xl">See what has been started</h2>
            <p className="mt-5 text-sm leading-8 text-stone-600">
              This is a four-bedroom bungalow mission house project. The photographs show the building plan and the blockwork taking shape on site. They are a record of real progress — and a reminder that there is still work ahead before the house can be completed and put to use.
            </p>
            <div className="mt-6 rounded-2xl bg-[#f5f3ed] p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#123b31]"><MapPin className="h-4 w-4 text-[#a66c16]" /> Harvest Field Gospel Mission</p>
              <p className="mt-1 text-sm text-stone-600">Omoku, Rivers State, Nigeria</p>
            </div>
            <div className="mt-6 space-y-3">
              {['Four-bedroom bungalow design', 'Construction blockwork underway', 'Further building and finishing stages still to be funded'].map((item) => (
                <p key={item} className="flex items-start gap-3 text-sm leading-6 text-stone-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2d8065]" />{item}</p>
              ))}
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl border border-stone-200 bg-[#f8f7f3] shadow-sm sm:col-span-2">
              <img src={PROJECT_PROGRESS_IMAGE} alt="Block walls of the four-bedroom mission house under construction" className="max-h-[ thirty ] aspect-[4/3] w-full object-cover sm:aspect-[16/10]" />
              <figcaption className="px-4 py-3 text-xs leading-5 text-stone-600">Current site photograph: blockwork and room divisions taking shape.</figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl border border-stone-200 bg-[#f8f7f3] shadow-sm sm:col-span-2">
              <img src={PROJECT_PLAN_IMAGE} alt="Architectural floor plan for the four-bedroom bungalow mission house" className="w-full bg-white object-contain p-3" />
              <figcaption className="px-4 py-3 text-xs leading-5 text-stone-600">Architectural floor plan: four bedrooms, living and dining areas, kitchen and bathrooms.</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="grid items-center gap-10 rounded-3xl bg-[#103d32] p-7 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:p-14">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#f0cf83]">The need is still real</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Help us move from blockwork to a completed mission house.</h2>
          <p className="mt-5 text-sm leading-8 text-white/85">
            The progress made so far is encouraging, but construction cannot finish without the resources to continue. Support will help the mission meet the costs of the remaining construction stages, building materials, skilled labour and essential finishing work. We will continue sharing project photographs and updates so partners can follow the work.
          </p>
          <p className="mt-4 text-sm font-semibold leading-7 text-[#f5d994]">You do not have to carry the whole project to make a meaningful difference. Every contribution is part of the work.</p>
        </div>
        <div className="flex flex-col gap-3 lg:min-w-56">
          <button onClick={() => onNavigate('partner')} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c9183e] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#a31333] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <HandHeart className="h-4 w-4" /> Give towards the project
          </button>
          <button onClick={() => onNavigate('contact')} className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            Ask us about the project
          </button>
        </div>
      </div>
    </section>
  </div>
);
