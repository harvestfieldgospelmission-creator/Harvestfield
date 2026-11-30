import React from 'react';
import { ArrowRight, HeartHandshake, MessageSquareQuote, Sparkles } from 'lucide-react';
import type { PageId } from '../data/missionData';
import { useLanguage } from '../i18n';

interface TestimonialsPageProps {
  onNavigate: (page: PageId) => void;
}

const COPY = {
  en: {
    eyebrow: 'Stories of grace',
    title: 'Lives touched. Hope renewed.',
    intro: 'Every testimony is a reminder of what God can do through the Gospel, faithful service and a caring community.',
    section: 'Voices from the mission field',
    sectionIntro: 'Real experiences from people whose lives have crossed paths with Harvest Field Gospel Mission.',
    emptyTitle: 'Testimonies are coming soon',
    emptyText: 'We are preparing stories from our mission fields, school outreaches and community work. Visit again soon to read them.',
    invitation: 'Has Harvest Field been part of your story?',
    invitationText: 'We would be honoured to hear how the mission has encouraged, supported or impacted you.',
    contact: 'Share your story',
    note: 'Shared testimonies will be published with care and respect for each person’s permission and privacy.',
  },
  fr: {
    eyebrow: 'Récits de grâce',
    title: 'Des vies touchées. Une espérance renouvelée.',
    intro: 'Chaque témoignage rappelle ce que Dieu peut accomplir par l’Évangile, un service fidèle et une communauté attentionnée.',
    section: 'Voix du terrain missionnaire',
    sectionIntro: 'Des expériences vécues par des personnes dont le parcours a croisé celui de Harvest Field Gospel Mission.',
    emptyTitle: 'Les témoignages arrivent bientôt',
    emptyText: 'Nous préparons des récits issus de nos champs missionnaires, de nos actions dans les écoles et de notre engagement communautaire. Revenez bientôt les découvrir.',
    invitation: 'Harvest Field fait-il partie de votre histoire ?',
    invitationText: 'Nous serions honorés de savoir comment la mission vous a encouragé, soutenu ou marqué.',
    contact: 'Partager votre témoignage',
    note: 'Les témoignages seront publiés avec soin et dans le respect du consentement et de la vie privée de chacun.',
  },
  es: {
    eyebrow: 'Historias de gracia',
    title: 'Vidas transformadas. Esperanza renovada.',
    intro: 'Cada testimonio nos recuerda lo que Dios puede hacer por medio del Evangelio, el servicio fiel y una comunidad solidaria.',
    section: 'Voces del campo misionero',
    sectionIntro: 'Experiencias reales de personas cuyas vidas se han cruzado con Harvest Field Gospel Mission.',
    emptyTitle: 'Los testimonios llegarán pronto',
    emptyText: 'Estamos preparando historias de nuestros campos misioneros, actividades escolares y labor comunitaria. Vuelve pronto para leerlas.',
    invitation: '¿Harvest Field ha sido parte de tu historia?',
    invitationText: 'Nos encantaría saber cómo la misión te ha animado, apoyado o impactado.',
    contact: 'Compartir tu historia',
    note: 'Los testimonios se publicarán con cuidado y respetando el consentimiento y la privacidad de cada persona.',
  },
} as const;

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const copy = COPY[language];

  return (
    <div className="bg-[#f7f8f5]">
      <section className="relative isolate overflow-hidden bg-[#07386b] text-white">
        <div aria-hidden="true" className="absolute inset-0 opacity-20">
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/30" />
          <div className="absolute -right-4 -top-12 h-52 w-52 rounded-full border border-white/30" />
          <div className="absolute -bottom-36 left-[-4rem] h-80 w-80 rounded-full bg-[#008064]/50 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
          <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#e5b94f]">
            <Sparkles className="h-4 w-4" aria-hidden="true" /> {copy.eyebrow}
          </p>
          <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{copy.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-blue-50/85 sm:text-lg">{copy.intro}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#008064]">{copy.eyebrow}</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#07386b] sm:text-4xl">{copy.section}</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{copy.sectionIntro}</p>
        </div>

        <div className="mt-9 rounded-3xl border border-[#dce5e2] bg-white px-6 py-14 text-center shadow-[0_18px_50px_rgba(7,56,107,0.06)] sm:px-12 sm:py-20">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e8f2ef] text-[#008064]">
            <MessageSquareQuote className="h-8 w-8" aria-hidden="true" />
          </div>
          <h3 className="mt-6 font-serif text-2xl font-semibold text-[#07386b] sm:text-3xl">{copy.emptyTitle}</h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">{copy.emptyText}</p>
        </div>

        <div className="mt-10 grid gap-6 rounded-3xl bg-[#edf3f1] p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
          <div className="flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#008064] sm:flex">
              <HeartHandshake className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#07386b]">{copy.invitation}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">{copy.invitationText}</p>
              <p className="mt-4 max-w-2xl text-xs leading-relaxed text-slate-500">{copy.note}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c9183e] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a31333] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#07386b] focus-visible:ring-offset-2"
          >
            {copy.contact} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
