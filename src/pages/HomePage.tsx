import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Expand,
  HandHeart,
  Heart,
  Newspaper,
  Pause,
  Play,
} from 'lucide-react';
import {
  FOUNDER_PROFILE,
  GALLERY_PHOTOS,
  JOURNAL_POSTS,
  MANDATES,
  MISSION_INFO,
  PageId,
} from '../data/missionData';
import { SafeImage } from '../components/SafeImage';
import { SupportMissionFeature } from '../components/SupportMissionFeature';
import { LocalizedContent, useLanguage } from '../i18n';
import { localizeGalleryPhoto } from '../data/galleryTranslations';
import { localizeJournalPost } from '../data/journalTranslations';
import { getPagePath } from '../routing';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectArticle: (slug: string) => void;
  onOpenPhoto: (photoId: string) => void;
}

const HERO_SPOTS = [
  {
    id: 'students-conference-auditorium',
    photoId: 'g31',
    label: 'Students Coming for Students Conference',
    heading: 'Taking the Gospel to the nations. Bringing hope to every generation.',
    image: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 5.46.53 PM.jpeg',
    location: 'Harvest Field Student Conference',
    caption: 'Students arriving for the Students’ Conference.',
    isFlyer: false,
  },
  {
    id: 'community-support',
    photoId: 'g32',
    label: 'Community Support',
    heading: 'Practical care. Lasting hope. The Gospel in action.',
    image: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 5.01.52 PM.jpeg',
    location: 'Harvest Field Community Outreach',
    caption: 'Mission representatives present food items and drinking water for community support.',
    isFlyer: false,
  },
  {
    id: 'students-conference',
    photoId: 'g33',
    label: 'Students Praying at Students Conference',
    heading: 'Faith in action across every generation.',
    image: '/assets/replacement-photos/WhatsApp Image 2026-11-16 at 5.46.14 PM.jpeg',
    location: 'Harvest Field Student Conference',
    caption: 'Students come together for the Students Conference.',
    isFlyer: false,
  },
  {
    id: 'mercy-and-manifestation-2027',
    photoId: 'g90',
    label: 'Mercy and Manifestation 2027 flyer',
    heading: 'Mercy and Manifestation 2027',
    image: '/assets/field/mercy-and-manifestation-2027.jpeg',
    location: 'Omoku, Rivers State',
    caption: 'Official flyer for the Mercy and Manifestation 2027 programme.',
    isFlyer: true,
  },
];

type HomePrayerType = 'Salvation Decision' | 'Prayer Request' | 'Mission Inquiry';

const HOME_PRAYER_CONFIRMATIONS: Record<HomePrayerType, { title: string; message: string }> = {
  'Salvation Decision': {
    title: 'We are glad you shared this step of faith.',
    message: 'Thank you for letting us know. Our team would be honoured to encourage you as you begin following Jesus. If you shared contact details, we will reach out.',
  },
  'Prayer Request': {
    title: 'Your prayer request has reached our team.',
    message: 'Thank you for trusting us with what is on your heart. We will pray with you. If you asked us to follow up and shared contact details, a member of our team will be in touch.',
  },
  'Mission Inquiry': {
    title: 'Thank you for your interest in serving.',
    message: 'We are encouraged by your desire to take part. Our team will review your message and follow up using the contact details you provided.',
  },
};

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectArticle,
  onOpenPhoto,
}) => {
  const { t } = useTranslation();
  const handleArticleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    slug: string
  ) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onSelectArticle(slug);
  };

  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroHovered, setHeroHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedMandate, setExpandedMandate] = useState<string>(MANDATES[0].id);

  // Salvation / Prayer quick response state
  const [prayerName, setPrayerName] = useState('');
  const [prayerContact, setPrayerContact] = useState('');
  const [prayerMessage, setPrayerMessage] = useState('');
  const [prayerSubmitting, setPrayerSubmitting] = useState(false);
  const [prayerError, setPrayerError] = useState<string | null>(null);
  const [prayerType, setPrayerType] = useState<HomePrayerType | null>(null);
  const [prayerSent, setPrayerSent] = useState(false);
  const prayerConfirmation = HOME_PRAYER_CONFIRMATIONS[prayerType ?? 'Prayer Request'];
  const localizedPrayerConfirmation = { title: t(prayerConfirmation.title), message: t(prayerConfirmation.message) };

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    motionPreference.addEventListener('change', updateMotionPreference);
    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    if (heroPaused || heroHovered || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setHeroIndex((index) => (index + 1) % HERO_SPOTS.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, [heroHovered, heroIndex, heroPaused, prefersReducedMotion]);

  const { language } = useLanguage();
  const heroSpot = HERO_SPOTS[heroIndex];
  const localizedHeroSpot = { ...heroSpot, label: t(heroSpot.label), heading: t(heroSpot.heading), location: t(heroSpot.location), caption: t(heroSpot.caption) };
  const localizedJournalPosts = JOURNAL_POSTS.map((post) => localizeJournalPost(post, language));
  const localizedGalleryPhotos = GALLERY_PHOTOS.map((photo) => localizeGalleryPhoto(photo, language));

  const categories = ['All', 'Evangelism', 'Youth & Schools', 'Training', 'Global Missions'];
  const filteredMandates =
    activeCategory === 'All'
      ? MANDATES
      : MANDATES.filter((m) => m.category === activeCategory);

  const featuredPost = localizedJournalPosts[0];
  const secondaryPosts = localizedJournalPosts.slice(1, 3);
  const previewGallery = localizedGalleryPhotos.slice(0, 6);
  const heroControls = (
    <div className={`flex max-w-sm items-center justify-between pt-1 ${heroSpot.isFlyer ? 'rounded-full border border-white/40 bg-black/55 px-3 py-1' : ''}`}>
      <div className="flex items-center gap-2" role="group" aria-label={t('Choose hero image')}>
        {HERO_SPOTS.map((spot, index) => (
          <button
            key={spot.id}
            type="button"
            onClick={() => setHeroIndex(index)}
            aria-label={t('Show {{label}} image', { label: spot.label })}
            aria-pressed={heroIndex === index}
            className="inline-flex h-8 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span className={`h-2 rounded-full transition-all ${heroIndex === index ? 'w-7 bg-harvest-400' : 'w-2 bg-white/70'}`} />
          </button>
        ))}
      </div>
      {!prefersReducedMotion && (
        <button
          type="button"
          onClick={() => {
            if (heroPaused) setHeroHovered(false);
            setHeroPaused(!heroPaused);
          }}
          aria-label={heroPaused ? t('Resume slideshow') : t('Pause slideshow')}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/20 text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {heroPaused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </div>
  );

  const handlePrayerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerType || !prayerName.trim() || !prayerMessage.trim()) return;
    setPrayerError(null);
    setPrayerSubmitting(true);

    const form = new URLSearchParams({
      'form-name': 'prayer-request',
      name: prayerName.trim(),
      reply_contact: prayerContact.trim(),
      prayer_request: `Request type: ${prayerType}\n\nMessage:\n${prayerMessage.trim()}`,
    });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: form.toString(),
      });
      if (!response.ok) {
        setPrayerError(t(t('We could not send your request right now. Please try again in a few minutes or contact our office.')));
        return;
      }
      setPrayerSent(true);
      setPrayerName('');
      setPrayerContact('');
      setPrayerMessage('');
    } catch {
      setPrayerError('We could not send your request right now. Please try again in a few minutes or contact our office.');
    } finally {
      setPrayerSubmitting(false);
    }
  };

  return (
    <LocalizedContent>
    <div>
      {/* Cinematic mission welcome — uses the ministry's own field photographs */}
      <section
        className={`relative isolate overflow-hidden ${heroSpot.isFlyer ? 'aspect-[16/9] max-h-[85svh] bg-[#f4f3e7]' : 'min-h-[70svh] bg-forest-950'}`}
        onMouseEnter={() => setHeroHovered(true)}
        onMouseLeave={() => setHeroHovered(false)}
        role="region"
        aria-roledescription="carousel"
        aria-label={t('Harvest Field Gospel Mission photographs')}
      >
        <div className="absolute inset-0" aria-hidden="true">
          {HERO_SPOTS.map((spot, index) => (
            <img
              key={spot.id}
              src={spot.image}
              alt={spot.isFlyer ? 'Mercy and Manifestation 2027 programme flyer in Omoku, Rivers State.' : ''}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${spot.isFlyer ? 'bg-[#f4f3e7] object-contain' : 'object-cover object-[center_28%]'} ${
                index === heroIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          {!heroSpot.isFlyer && <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,24,15,0.82)_0%,rgba(5,24,15,0.56)_48%,rgba(5,24,15,0.08)_100%),linear-gradient(0deg,rgba(5,24,15,0.22),transparent_55%)]" />}
        </div>

        <div className={`relative z-10 mx-auto flex ${heroSpot.isFlyer ? 'aspect-[16/9] max-h-[85svh] items-end justify-center px-3 py-2 sm:px-8' : 'min-h-[70svh] max-w-7xl items-center px-5 py-4 sm:px-8 sm:py-6 lg:px-10'}`}>
          {heroSpot.isFlyer ? heroControls : (
          <div className="max-w-3xl space-y-4 text-white sm:space-y-5">
            <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-harvest-400">
              <span className="h-px w-9 bg-harvest-400" />
              {t('A Gospel Mission to the Nations')}
            </p>
            <h1
              key={heroSpot.id}
              className="hf-hero-heading max-w-2xl font-serif text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-6xl"
            >
              {localizedHeroSpot.heading}
            </h1>
            <p className="hidden max-w-2xl text-sm leading-relaxed text-stone-200 sm:block sm:text-base lg:text-xl">
              {t('From rural communities to cross-border mission fields, Harvest Field Gospel Mission Int’l equips believers to share Christ, serve people and strengthen local communities.')}
            </p>
            <div className="flex w-full max-w-xl flex-row flex-nowrap gap-2 pt-2 sm:gap-3">
              <button
                type="button"
                onClick={() => onNavigate('join')}
                className="hf-hero-cta inline-flex min-h-12 w-1/2 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-harvest-500 px-2.5 py-3 text-xs font-semibold text-white shadow-lg shadow-black/15 transition-colors hover:bg-harvest-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:gap-2 sm:px-6 sm:text-sm"
              >
                <span>{t('Join Us')}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('mission')}
                className="inline-flex min-h-12 w-1/2 min-w-0 flex-1 items-center justify-center rounded-lg border border-white/55 bg-white/10 px-2.5 py-3 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:w-auto sm:px-6 sm:text-sm"
              >
                <span className="sm:hidden">{t('Explore')}</span>
                <span className="hidden sm:inline">{t('Discover Our Mission')}</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/20 pt-5 text-xs font-medium text-stone-200 sm:text-sm">
              <span>{localizedHeroSpot.location}</span>
              <span className="text-harvest-400" aria-hidden="true">•</span>
              <span>{t('Rural & Foreign Missions')}</span>
            </div>

            {heroControls}
          </div>
          )}
        </div>
      </section>

      <section aria-label={t('Explore Harvest Field')} className="bg-[#f1f5f9] py-8 sm:py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          <article className="flex min-h-[13rem] flex-col rounded-2xl border border-[#d6e0ea] bg-white p-4 sm:min-h-[15rem] sm:p-5">
            <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#07386b] text-white">
              <BookOpen className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-semibold leading-tight text-[#07386b]">{t('Explore our mission')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t('Discover how we share the Gospel, equip believers, and serve communities.')}</p>
            <button type="button" onClick={() => onNavigate('mission')} className="mt-auto inline-flex min-h-10 items-center gap-2 pt-4 text-left text-sm font-semibold text-[#008064] transition-colors hover:text-forest-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800">
              {t('See our mission')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>
          <article className="flex min-h-[13rem] flex-col rounded-2xl border border-[#008064] bg-white p-4 shadow-[0_16px_40px_rgba(7,56,107,0.08)] sm:min-h-[15rem] sm:p-5">
            <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#399c87] text-white">
              <Heart className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-semibold leading-tight text-[#07386b]">{t('Give to the mission')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t('Help carry the Gospel and practical care to people in our mission fields.')}</p>
            <button type="button" onClick={() => onNavigate('partner')} className="mt-auto inline-flex min-h-10 items-center gap-2 pt-4 text-left text-sm font-semibold text-[#008064] transition-colors hover:text-forest-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800">
              {t('Support the mission')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>

          <article className="flex min-h-[13rem] flex-col rounded-2xl border border-[#d6e0ea] bg-white p-4 sm:min-h-[15rem] sm:p-5">
            <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0d4f86] text-white">
              <HandHeart className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-semibold leading-tight text-[#07386b]">{t('Pray with us')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t('Share a request or stand with our mission workers and communities in prayer.')}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('prayer')}
              className="mt-auto inline-flex min-h-10 items-center gap-2 pt-4 text-left text-sm font-semibold text-[#008064] transition-colors hover:text-forest-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
            >
              {t('Send a prayer request')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </article>
        </div>
      </section>

      {/* 1. Split Editorial Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 lg:pt-10 lg:pb-10">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Typography Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-medium text-stone-600 tracking-wide">
                {t('Omoku, Rivers State, Nigeria')} <span aria-hidden="true">·</span> {t('Rural & Foreign Missions')}
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[3.1rem] font-semibold tracking-tight text-forest-950 leading-[1.08]">
                {t('Our work, from Omoku to the mission fields.')}
              </h2>

              <p className="text-base sm:text-lg text-stone-700 leading-relaxed max-w-2xl">
                {t('Harvest Field Gospel Mission Int’l is a fellowship equipped for rural and foreign evangelism, intensive school outreaches, Christian counseling, and Harvest Field Academy—led by {{founder}}.', { founder: FOUNDER_PROFILE.name })}
              </p>
            </div>
          </div>

          {/* Right Framed Visual Showcase */}
          <div className="w-full lg:col-span-5 lg:mx-auto lg:max-w-[480px]">
            <button
              type="button"
              onClick={() => onOpenPhoto(heroSpot.photoId)}
              className="group relative block aspect-[4/3] min-h-[240px] w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 sm:min-h-[280px] lg:max-h-[400px] lg:min-h-0"
              aria-label={t('Open {{location}} photograph in gallery', { location: localizedHeroSpot.location })}
            >
              <SafeImage
                src={heroSpot.image}
                alt={localizedHeroSpot.caption}
                className="w-full h-full lg:h-full object-cover object-[center_28%] group-hover:scale-105 transition-transform duration-500 ease-out"
                fallbackTitle={localizedHeroSpot.location}
              />
              <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Expand className="w-4 h-4" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                <p className="text-xs font-medium text-harvest-400 mb-1">
                  {localizedHeroSpot.location}
                </p>
                <p className="text-sm sm:text-base font-medium leading-snug text-stone-100">
                  {localizedHeroSpot.caption}
                </p>
              </div>
            </button>
          </div>
        </div>

      </section>

      {/* 3. {t('What We Do')} — Core Mandates Showcase */}
      <section className="border-t border-stone-200/80 bg-limestone/45 py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-harvest-600">
                What We Do
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-950">
                {t('Expressions of one Great Commission mandate.')}
              </h2>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-stone-200/70 rounded-lg self-start lg:self-auto"
              role="tablist"
              aria-label={t('Filter mission programs')}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 ${
                    activeCategory === cat
                      ? 'bg-white text-forest-950 shadow-sm'
                      : 'text-stone-700 hover:text-stone-950'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMandates.map((item) => {
              const isExpanded = expandedMandate === item.id;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#d6e0ea] bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setExpandedMandate(isExpanded ? '' : item.id)}
                      className="block w-full aspect-[16/9] bg-stone-200 overflow-hidden cursor-pointer focus-visible:outline-none"
                      aria-label={t('Toggle details for {{title}}', { title: item.title })}
                    >
                      <SafeImage
                        src={item.image}
                        alt={t(item.imageAlt)}
                        className="w-full h-full object-cover object-[center_28%] group-hover:scale-105 transition-transform duration-500 ease-out"
                        fallbackTitle={item.title}
                      />
                    </button>
                    <div className="p-4 space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-stone-500">
                        <span className="font-mono font-semibold text-harvest-600 tabular-nums">
                          {item.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{t(item.category)}</span>
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-forest-950 leading-snug">
                        {t(item.title)}
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {t(isExpanded ? item.description : item.summary)}
                      </p>
                      {isExpanded && (
                        <div className="pt-3 space-y-3 border-t border-stone-100">
                          <ul className="space-y-1.5 text-xs text-stone-700">
                            {item.highlights.map((hl) => (
                              <li key={hl} className="leading-relaxed">
                                • {t(hl)}
                              </li>
                            ))}
                          </ul>
                          <button
                            type="button"
                            onClick={() => onNavigate('partner')}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-harvest-600 hover:text-forest-900 transition-colors cursor-pointer"
                          >
                            <span>{t('Support This Ministry Track')}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="px-4 pb-4">
                    <button
                      type="button"
                      onClick={() => setExpandedMandate(isExpanded ? '' : item.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-900 hover:text-harvest-600 transition-colors cursor-pointer py-1"
                    >
                      <span>{isExpanded ? t('Show Less') : t('Read Program Details')}</span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isExpanded ? 'rotate-90' : ''
                        }`}
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Field Galleries Preview */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-harvest-600">
              {t('Visual Witness')}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-950">
              {t('Pictures from the field.')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('gallery')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-harvest-600 transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            <span>{t('Open Full Gallery ({{count}} items)', { count: GALLERY_PHOTOS.length })}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {previewGallery.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onOpenPhoto(photo.id)}
              className="group text-left bg-white border border-[#d6e0ea] rounded-2xl overflow-hidden shadow-sm transition-shadow duration-200 hover:shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
            >
              <div className="relative aspect-[4/3] w-full bg-stone-200 overflow-hidden">
                <SafeImage
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-end p-3">
                  <span className="text-xs font-medium text-white bg-black/60 px-2.5 py-1 rounded-md">
                    {t('View Photo')}
                  </span>
                </div>
              </div>
              <div className="space-y-1 p-2.5 sm:p-3">
                <p className="text-[10px] leading-snug text-stone-500 sm:text-xs">
                  {t(photo.region)} <span aria-hidden="true">·</span> {photo.program}
                </p>
                <p className="line-clamp-2 font-serif text-sm font-semibold leading-snug text-forest-950 transition-colors group-hover:text-forest-800 sm:text-base">
                  {photo.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Mission Journal / Editorial Dispatches Preview */}
      <section className="border-t border-[#d6e0ea] bg-[#f1f5f9] py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#008064]">
                {t('From the Blog')}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#07386b]">
                {t('Stories, testimonies & teaching from the mission field.')}
              </h2>
            </div>
            <a
              href={getPagePath('journal')}
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                onNavigate('journal');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#008064] hover:text-forest-900 transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>{t('Explore All Articles')}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[featuredPost, ...secondaryPosts].map((post) => (
              <article
                key={post.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d6e0ea] bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg"
              >
                <a
                  href={getPagePath('journal', post.slug)}
                  onClick={(event) => handleArticleLink(event, post.slug)}
                  className="block aspect-[16/9] w-full overflow-hidden bg-slate-200"
                  aria-label={t('Read {{title}}', { title: post.title })}
                >
                  <SafeImage
                    src={post.coverImage}
                    alt={post.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </a>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="font-bold uppercase tracking-[0.12em] text-[#008064]">
                      {post.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t(post.category)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-3 line-clamp-2 font-serif text-lg font-semibold leading-snug text-[#07386b]">
                    <a
                      href={getPagePath('journal', post.slug)}
                      onClick={(event) => handleArticleLink(event, post.slug)}
                      className="transition-colors hover:text-forest-800"
                    >
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {post.excerpt}
                  </p>
                  <a
                    href={getPagePath('journal', post.slug)}
                    onClick={(event) => handleArticleLink(event, post.slug)}
                    className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-bold text-[#c9183e] transition-colors hover:text-[#a31333]"
                  >
                    <span>{t('Read more')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Gospel Invitation & Interactive Prayer Card */}
      <section className="bg-forest-950 py-8 text-white lg:py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-harvest-400">
              {t('An Open Invitation')}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-tight">
              {t(MISSION_INFO.salvationCall.headline)}
            </h2>
            <p className="text-base sm:text-lg text-stone-200 leading-relaxed">
              {t(MISSION_INFO.salvationCall.body)}
            </p>
            <p className="font-serif italic text-xl text-harvest-400">
              {t(MISSION_INFO.salvationCall.closing)}
            </p>
            <div className="pt-4 border-t border-forest-800 space-y-2 text-sm text-stone-300">
              <p className="font-medium text-white">{t('Need someone to pray with you right now?')}</p>
              <p>
                {t('Call our counseling desk Monday–Friday (9:00 AM – 3:00 PM) or send your prayer request directly using this form.')}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 text-stone-900 sm:p-6 lg:col-span-6">
            {prayerSent ? (
              <div role="status" aria-live="polite" className="space-y-3 py-6 text-center">
                <CheckCircle2 className="w-10 h-10 text-forest-900 mx-auto" />
                <h3 className="font-serif text-2xl font-semibold text-forest-950">
                  {localizedPrayerConfirmation.title}
                </h3>
                <p className="text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
                  {localizedPrayerConfirmation.message}
                </p>
                <button
                  type="button"
                  onClick={() => setPrayerSent(false)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg transition-colors cursor-pointer"
                >
                  {t('Send Another Request')}
                </button>
              </div>
            ) : (
              <form onSubmit={handlePrayerSubmit} className="space-y-3">
                {prayerError && (
                  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm leading-relaxed text-red-800">
                    {prayerError}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  {(['Salvation Decision', 'Prayer Request', 'Mission Inquiry'] as const).map(
                    (type) => (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={prayerType === type}
                        onClick={() => {
                          setPrayerError(null);
                          setPrayerType((current) => current === type ? null : type);
                        }}
                        className={`inline-flex min-h-10 items-center justify-center rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          prayerType === type
                            ? 'bg-forest-900 text-white'
                            : 'bg-stone-200/70 text-stone-700 hover:bg-stone-200'
                        }`}
                      >
                        {t(type)}
                      </button>
                    )
                  )}
                </div>

                <div
                  className={`grid transition-all duration-500 ease-in-out ${prayerType ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'}`}
                  aria-hidden={!prayerType}
                >
                  <div className="overflow-hidden space-y-3">
                    {prayerType && (
                      <>
                        <p className="text-xs font-semibold text-forest-900">{prayerType === 'Salvation Decision' ? t('We would be honoured to walk with you as you begin following Jesus.') : prayerType === 'Prayer Request' ? t('Share what is on your heart. Our team will be glad to pray with you.') : t('Tell us how you would like to connect with the mission.')}</p>
                        <div>
                          <label htmlFor="home-prayer-name" className="block text-xs font-semibold text-stone-700 mb-1.5">{t('Full Name')}</label>
                          <input id="home-prayer-name" type="text" required value={prayerName} onChange={(e) => setPrayerName(e.target.value)} placeholder={t('Enter your name')} className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-800" />
                        </div>
                        <div>
                          <label htmlFor="home-prayer-contact" className="block text-xs font-semibold text-stone-700 mb-1.5">{t('Phone or Email (Optional)')}</label>
                          <input id="home-prayer-contact" type="text" value={prayerContact} onChange={(e) => setPrayerContact(e.target.value)} placeholder={t('+234 ... or email@example.com')} className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-800" />
                        </div>
                        <div>
                          <label htmlFor="home-prayer-msg" className="block text-xs font-semibold text-stone-700 mb-1.5">{prayerType === 'Mission Inquiry' ? t('How would you like to get involved?') : prayerType === 'Salvation Decision' ? t('Your Note or Prayer') : t('Your Prayer Request')}</label>
                          <textarea id="home-prayer-msg" rows={3} required value={prayerMessage} onChange={(e) => setPrayerMessage(e.target.value)} placeholder={prayerType === 'Mission Inquiry' ? t('Ask about going, praying, giving, or serving with a mission team...') : t('Share how we can pray with you or how you would like to connect...')} className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest-800" />
                        </div>
                        <button type="submit" disabled={prayerSubmitting} aria-busy={prayerSubmitting} className="w-full min-h-11 px-4 py-3 text-sm font-semibold text-white bg-forest-900 hover:bg-forest-800 disabled:cursor-wait disabled:opacity-70 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-forest-800">
                          {prayerSubmitting ? t('Sending...') : <>{t('Submit')} {t(prayerType)}</>}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Support mission feature before the site footer */}
      <section className="border-t border-stone-200/80 bg-white py-8 lg:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SupportMissionFeature
            onGiveClick={() => onNavigate('partner')}
            onContactClick={() => onNavigate('contact')}
          />
        </div>
      </section>
    </div>
    </LocalizedContent>
  );
};
