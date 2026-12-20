import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Camera,
  ChevronDown,
  Compass,
  GraduationCap,
  HandHeart,
  Heart,
  Home,
  Mail,
  Menu,
  MessageCircle,
  Users,
  UserPlus,
  X,
  type LucideIcon,
} from 'lucide-react';
import { PageId } from '../data/missionData';
import { getPagePath } from '../routing';
import { useTranslation } from 'react-i18next';
import { LocalizedContent, useLanguage } from '../i18n';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_GROUPS: { label: string; items: { id: PageId; label: string }[] }[] = [
  {
    label: 'nav.groups.about',
    items: [
      { id: 'mission', label: 'nav.about' },
      { id: 'leadership', label: 'nav.leadership' },
    ],
  },
  {
    label: 'nav.groups.work',
    items: [
      { id: 'academy', label: 'nav.academy' },
      { id: 'ongoing-project', label: 'Ongoing Project' },
    ],
  },
  {
    label: 'nav.groups.resources',
    items: [
      { id: 'gallery', label: 'nav.gallery' },
      { id: 'journal', label: 'nav.journal' },
      { id: 'testimonials', label: 'Testimonials' },
    ],
  },
  {
    label: 'nav.groups.connect',
    items: [
      { id: 'prayer', label: 'nav.prayer' },
      { id: 'partner', label: 'nav.support' },
      { id: 'join', label: 'nav.join' },
      { id: 'contact', label: 'nav.contact' },
    ],
  },
];

const MOBILE_LINK_CLASS =
  'flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-black transition-colors hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800';
const DESKTOP_LINK_CLASS =
  'block rounded-lg px-3 py-2.5 text-sm text-stone-700 transition-colors hover:bg-stone-100 hover:text-forest-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800';
const MOBILE_LINK_ICONS: Partial<Record<PageId, LucideIcon>> = {
  home: Home,
  mission: Compass,
  leadership: Users,
  academy: GraduationCap,
  'ongoing-project': Building2,
  gallery: Camera,
  journal: BookOpen,
  testimonials: MessageCircle,
  prayer: Heart,
  partner: HandHeart,
  join: UserPlus,
  contact: Mail,
};

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();
  const mobileMenuRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const closeNavigation = useCallback((restoreFocus = false) => {
    if (mobileOpen && (restoreFocus || mobileMenuRef.current?.contains(document.activeElement))) {
      menuToggleRef.current?.focus();
    }
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen && !openDropdown) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (mobileOpen && (mobileMenuRef.current?.contains(event.target) || menuToggleRef.current?.contains(event.target))) return;
      closeNavigation();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeNavigation();
      }
    };

    if (mobileOpen) document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      if (mobileOpen) document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [closeNavigation, mobileOpen, openDropdown]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleResize = () => {
      if (window.innerWidth >= 1024) closeNavigation();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [closeNavigation, mobileOpen]);

  const languageSelector = (className: string, compact = false) => (
    <label className={className}>
      <span className="sr-only">{t('nav.selectLanguage')}</span>
      <select
        value={language}
        onChange={(event) => {
          const value = event.currentTarget.value;
          if (['en', 'fr', 'es', 'de', 'pt', 'ha', 'sw'].includes(value)) setLanguage(value as typeof language);
        }}
        aria-label={t('nav.selectLanguage')}
        className={compact
          ? "h-9 w-full rounded-full border border-stone-300 bg-white px-2 text-[10px] font-bold uppercase tracking-wide text-forest-950 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
          : "h-10 w-full rounded-lg border border-stone-300 bg-white px-2.5 text-xs font-semibold text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"}
      >
        <option value="en">{compact ? 'EN' : 'English'}</option>
        <option value="fr">{compact ? 'FR' : 'Français'}</option>
        <option value="es">{compact ? 'ES' : 'Español'}</option>
        <option value="de">{compact ? 'DE' : 'Deutsch'}</option>
        <option value="pt">{compact ? 'PT' : 'Português'}</option>
        <option value="ha">{compact ? 'HA' : 'Hausa'}</option>
        <option value="sw">{compact ? 'SW' : 'Kiswahili'}</option>
      </select>
    </label>
  );

  const handleNav = (page: PageId) => {
    closeNavigation();
    onNavigate(page);
  };

  const pageLink = (id: PageId, label: string, className: string, icon?: React.ReactNode) => (
    <a
      key={id}
      href={getPagePath(id)}
      aria-current={currentPage === id ? 'page' : undefined}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        handleNav(id);
      }}
      className={className}
    >
      {icon ? (
        <>
          <span className="flex h-8 w-8 max-[700px]:h-7 max-[700px]:w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#78c9b2]">
            {icon}
          </span>
          <span>{label}</span>
        </>
      ) : label}
    </a>
  );
  const mobilePageLink = (id: PageId, label: string) => {
    const Icon = MOBILE_LINK_ICONS[id];
    const active = currentPage === id;
    return pageLink(
      id,
      label,
      `group flex min-h-10 w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 sm:text-[13px] ${
        active
          ? 'bg-forest-50 text-forest-900'
          : 'text-black hover:bg-stone-100'
      }`,
      Icon ? <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? 'text-forest-800' : 'text-forest-700'}`} aria-hidden="true" /> : undefined,
    );
  };

  return (
    <LocalizedContent>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-[#07386b] text-white shadow-[0_8px_30px_rgba(5,45,86,0.16)] backdrop-blur-xl">
        <div className="mx-auto flex h-[4.1rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-5 lg:px-8">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="inline-flex shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:justify-self-start"
          >
            <img
              src="/assets/harvest-field-logo.png"
              alt="Harvest Field Gospel Mission International"
              className="h-12 w-auto max-w-[38vw] object-contain brightness-0 invert sm:h-[3.6rem] sm:max-w-[11rem]"
            />
          </button>

          <nav className="hidden items-center gap-1 lg:flex xl:gap-2" aria-label="Primary navigation">
            {pageLink('home', t('nav.home'), `relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${currentPage === 'home' ? 'text-white' : 'text-white/75'}`)}
            {NAV_GROUPS.map((group) => {
              const isGroupActive = group.items.some((item) => item.id === currentPage);
              const isOpen = openDropdown === group.label;
              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                  onFocus={() => setOpenDropdown(group.label)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenDropdown(null);
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${isGroupActive ? 'text-white' : 'text-white/80'}`}
                  >
                    {t(group.label)}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    className={`absolute left-0 top-full z-50 mt-2 w-60 rounded-xl border border-stone-200 bg-white p-2 shadow-xl transition-all duration-150 ${isOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'}`}
                  >
                    {group.items.filter((item) => item.id !== 'join').map((item) => pageLink(
                      item.id,
                      t(item.label),
                      `${DESKTOP_LINK_CLASS} ${currentPage === item.id ? 'bg-forest-50 font-semibold text-forest-900' : ''}`,
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="relative z-[80] flex shrink-0 items-center gap-2 lg:justify-self-end">
            <button
              type="button"
              onClick={() => handleNav('partner')}
              className="hidden min-h-11 items-center gap-2 rounded-full bg-[#c9183e] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#a31333] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#07386b] xl:inline-flex"
            >
              {t('nav.give')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            {languageSelector('block w-12 sm:hidden', true)}
            {languageSelector('hidden sm:block')}
            <button
              type="button"
              ref={menuToggleRef}
              onClick={() => setMobileOpen((previous) => !previous)}
              className="relative z-[80] inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-white shadow-sm transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white lg:hidden"
              aria-label={mobileOpen ? t('nav.close') : t('nav.open')}
              aria-expanded={mobileOpen}
              aria-controls="hf-mobile-navigation"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <nav
          ref={mobileMenuRef}
          id="hf-mobile-navigation"
          aria-label="Mobile navigation"
          aria-hidden={!mobileOpen}
          inert={!mobileOpen}
          className={`absolute left-2 right-2 top-full z-[60] max-h-[calc(100dvh-5rem)] w-auto origin-top overflow-y-auto overscroll-contain rounded-b-2xl border border-stone-200 bg-white text-stone-800 shadow-[0_18px_45px_rgba(5,45,86,.22)] transition-[opacity,transform,visibility] duration-200 ease-out motion-safe:will-change-[opacity,transform] sm:left-auto sm:right-6 sm:w-[min(24rem,calc(100vw-3rem))] motion-reduce:transition-none lg:hidden ${mobileOpen ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible -translate-y-2 scale-[0.98] opacity-0'}`}
        >
          <div className="bg-white px-4 py-2 text-black">
            <div className="flex flex-col">
              <div className="border-b border-stone-200 pb-2">
                {pageLink(
                  'home',
                  t('nav.home'),
                  `${MOBILE_LINK_CLASS} ${currentPage === 'home' ? 'bg-forest-50 text-forest-900' : ''}`,
                  <Home className="h-4 w-4 text-forest-700" aria-hidden="true" />,
                )}
              </div>
              <div className="flex flex-col">
                {NAV_GROUPS.map((group) => (
                  <section key={group.label} className="border-b border-stone-200 py-2 last:border-b-0">
                    <h2 className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-black">
                      {t(group.label)}
                    </h2>
                    <div className="flex flex-col gap-0.5">
                      {group.items.map((item) => mobilePageLink(item.id, t(item.label)))}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-stone-200 bg-white p-3">
            <button
              type="button"
              onClick={() => handleNav('partner')}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#c9183e] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#a31333] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
            >
              {t('nav.give')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </nav>

      </header>
    </LocalizedContent>
  );
};
