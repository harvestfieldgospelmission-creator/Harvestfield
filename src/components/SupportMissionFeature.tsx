import React from 'react';
import { ArrowRight } from 'lucide-react';

interface SupportMissionFeatureProps {
  onGiveClick: () => void;
  onContactClick: () => void;
  headingLevel?: 'h1' | 'h2';
}

export const SupportMissionFeature: React.FC<SupportMissionFeatureProps> = ({
  onGiveClick,
  onContactClick,
  headingLevel = 'h2',
}) => {
  const Heading = headingLevel;

  return (
    <section aria-labelledby="support-mission-heading" className="space-y-6">
      <header className="space-y-3">
        <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-[#008064]">
          <span className="h-0.5 w-10 bg-[#008064]" aria-hidden="true" />
          Giving
        </p>
        <Heading
          id="support-mission-heading"
          className="font-sans text-3xl font-bold leading-tight tracking-tight text-[#07386b] sm:text-5xl lg:text-6xl"
        >
          Partner with the mission
        </Heading>
        <p className="max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
          Your generosity helps share the Gospel, strengthen communities and bring hope to children,
          young people and families.
        </p>
      </header>

      <div className="grid items-start gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="flex min-h-[16rem] flex-col items-start rounded-3xl bg-[#008064] p-5 text-white sm:min-h-[18rem] sm:p-6">
          <h3 className="font-sans text-2xl font-bold tracking-tight sm:text-3xl">
            Give to the mission
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            Choose an amount that is meaningful to you and make your gift through our secure online
            payment option.
          </p>
          <button
            type="button"
            onClick={onGiveClick}
            className="mt-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#07386b] transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#008064]"
          >
            Give online
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </article>

        <article className="flex flex-col justify-center rounded-3xl border border-[#d6e0ea] bg-[#f1f5f9] p-5 sm:p-6">
          <h3 className="max-w-md font-sans text-xl font-bold leading-tight tracking-tight text-[#07386b] sm:text-2xl">
            Stand with the people and places we serve
          </h3>
          <blockquote className="mt-4 border-l-4 border-harvest-500 bg-white/70 px-4 py-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            “Every man according as he purposeth in his heart, so let him give; not grudgingly, or
            of necessity: for God loveth a cheerful giver.”
            <cite className="mt-2 block text-xs font-bold not-italic uppercase tracking-wide text-rose-700">
              2 Corinthians 9:7
            </cite>
          </blockquote>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onGiveClick}
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-forest-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-forest-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 focus-visible:ring-offset-2"
            >
              Choose your gift
            </button>
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex min-h-10 items-center justify-center rounded-full border-2 border-[#07386b] px-4 py-2 text-sm font-semibold text-[#07386b] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 focus-visible:ring-offset-2"
            >
              Contact us
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
