import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, Bookmark, Eye, Search, Share2, X } from 'lucide-react';
import { JOURNAL_POSTS, JournalPost, SITE_ORIGIN } from '../data/missionData';
import { SafeImage } from '../components/SafeImage';
import { fetchPublishedPosts } from '../lib/sanity';
import { fetchJournalViewCounts, recordJournalView } from '../lib/journalViews';
import { LocalizedContent, useLanguage } from '../i18n';
import { localizeJournalPost } from '../data/journalTranslations';
import { getPagePath } from '../routing';

interface JournalPageProps {
  selectedSlug: string | null;
  onSelectArticle: (slug: string | null) => void;
}

const CATEGORIES: ('All' | JournalPost['category'] | 'Saved')[] = [
  'All',
  'Field Reports',
  'Youth & Schools',
  'Discipleship',
  'Devotional',
  'Saved',
];

function getViewEventId(slug: string): string {
  const key = `hf_journal_view:${slug}`;
  try {
    const existing = sessionStorage.getItem(key);
    if (existing) return existing;
    const eventId = crypto.randomUUID();
    sessionStorage.setItem(key, eventId);
    return eventId;
  } catch {
    return crypto.randomUUID();
  }
}

function mergeViewCounts(
  current: Record<string, number>,
  incoming: Record<string, number>,
): Record<string, number> {
  const merged = { ...current };
  Object.entries(incoming).forEach(([slug, count]) => {
    merged[slug] = Math.max(merged[slug] || 0, count);
  });
  return merged;
}

export const JournalPage: React.FC<JournalPageProps> = ({
  selectedSlug,
  onSelectArticle,
}) => {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<'All' | JournalPost['category'] | 'Saved'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('hf_saved_articles');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [shareNotice, setShareNotice] = useState('');
  const [postsError, setPostsError] = useState(false);
  const [viewCounts, setViewCounts] = useState<Record<string, number>>({});
  const [viewCountsReady, setViewCountsReady] = useState(false);
  const [viewCountsUnavailable, setViewCountsUnavailable] = useState(false);
  const [expandedImage, setExpandedImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);
  const imageDialogRef = useRef<HTMLDialogElement>(null);

  const [publishedPosts, setPublishedPosts] = useState<JournalPost[]>([]);
  useEffect(() => {
    let alive = true;
    fetchPublishedPosts(language)
      .then((items) => { if (alive) setPublishedPosts(items); })
      .catch((error: unknown) => {
        console.error('Unable to load published blog articles:', error);
        if (alive) setPostsError(true);
      });
    return () => { alive = false; };
  }, [language]);
  // Keep code-published guides and devotionals available alongside CMS stories.
  const alwaysAvailableGuides = JOURNAL_POSTS
    .filter((post) => [
      'cloudflare-email-service-website-email-notifications',
      'kingdom-advancement-14-nets-for-men',
      'kingdom-advancement-19-revealing-christ',
      'kingdom-advancement-17-great-harvest-few-labourers',
      'kingdom-advancement-11-joy-in-heaven',
      'kingdom-advancement-12',
    ].includes(post.slug))
    .map((post) => localizeJournalPost(post, language));
  const posts = publishedPosts.length > 0
    ? [
        ...publishedPosts,
        ...alwaysAvailableGuides.filter((guide) => !publishedPosts.some((post) => post.slug === guide.slug)),
      ]
    : JOURNAL_POSTS.map((post) => localizeJournalPost(post, language));

  const activeArticle = selectedSlug
    ? posts.find((p) => p.slug === selectedSlug) || null
    : null;

  useEffect(() => {
    let alive = true;
    fetchJournalViewCounts()
      .then((counts) => {
        if (!alive) return;
        setViewCounts((current) => mergeViewCounts(current, counts));
        setViewCountsReady(true);
      })
      .catch((error: unknown) => {
        console.error('Unable to load article readership counts:', error);
        if (alive) setViewCountsUnavailable(true);
      });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    const slug = activeArticle?.slug;
    if (!slug) return;
    let alive = true;
    recordJournalView(slug, getViewEventId(slug))
      .then((count) => {
        if (!alive) return;
        setViewCounts((current) => mergeViewCounts(current, { [slug]: count }));
        setViewCountsReady(true);
        setViewCountsUnavailable(false);
      })
      .catch((error: unknown) => {
        console.error('Unable to record article readership:', error);
        if (alive) setViewCountsUnavailable(true);
      });
    return () => { alive = false; };
  }, [activeArticle?.slug]);

  useEffect(() => {
    const dialog = imageDialogRef.current;
    if (!dialog) return;
    if (expandedImage && !dialog.open) dialog.showModal();
    else if (!expandedImage && dialog.open) dialog.close();
  }, [expandedImage]);

  useEffect(() => {
    try {
      localStorage.setItem('hf_saved_articles', JSON.stringify(savedIds));
    } catch {
      // ignore storage quota
    }
  }, [savedIds]);

  useEffect(() => {
    if (!activeArticle) {
      setScrollProgress(0);
      return;
    }
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeArticle]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const shareArticle = async (post: JournalPost) => {
    const articleUrl = new URL(getPagePath('journal', post.slug), SITE_ORIGIN).toString();

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: articleUrl,
        });
        setShareNotice(t('Article shared.'));
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(articleUrl);
      setShareNotice(t('Article link copied to clipboard.'));
    } catch {
      setShareNotice(t('Unable to share the article. Copy its URL from the address bar.'));
    }
  };

  const handleArticleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    slug: string
  ) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onSelectArticle(slug);
  };

  const viewCount = (slug: string) => {
    if (!viewCountsReady) return null;
    const count = viewCounts[slug] || 0;
    const label = t('{{count}} {{unit}}', { count: count.toLocaleString(), unit: t(count === 1 ? 'view' : 'views') });
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-stone-500" aria-label={label}>
        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  };

  // Article Reading Mode
  if (activeArticle) {
    const isSaved = savedIds.includes(activeArticle.id);
    const activeArticleUrl = new URL(getPagePath('journal', activeArticle.slug), SITE_ORIGIN).toString();
    const relatedPosts = posts.filter((p) => p.id !== activeArticle.id).slice(0, 2);

    return (
      <LocalizedContent>
      <div>
        {/* Thin Reading Progress Bar */}
        <div className="fixed top-16 left-0 right-0 h-0.5 bg-stone-200 z-30">
          <div
            className="h-full bg-harvest-500 transition-[width] duration-100"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <article className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-16">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="inline-flex min-h-10 items-center gap-2 self-start text-sm font-semibold text-forest-900 transition-colors hover:text-harvest-600"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Harvest Field Blog</span>
            </button>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => toggleSave(activeArticle.id)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isSaved
                    ? 'border-forest-900 bg-forest-900 text-white'
                    : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isSaved ? 'Saved to Reading List' : 'Save Dispatch'}</span>
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${activeArticle.title} ${activeArticleUrl}`)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100"
              >WhatsApp</a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(activeArticleUrl)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100"
              >Facebook</a>
              <button
                type="button"
                onClick={() => void shareArticle(activeArticle)}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Share Article</span>
              </button>
            </div>
          </div>
          {shareNotice && (
            <p className="mb-6 text-sm text-forest-800" role="status" aria-live="polite">
              {shareNotice}
            </p>
          )}
          {viewCountsUnavailable && (
            <p className="mb-4 text-sm text-stone-500" role="status">
              Reader counts are temporarily unavailable.
            </p>
          )}

          <header className="max-w-3xl space-y-4 pb-8 border-b border-stone-200">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-semibold text-harvest-600">{t(activeArticle.category)}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.region}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
              {viewCountsReady && <span aria-hidden="true">·</span>}
              {viewCount(activeArticle.slug)}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest-950 leading-[1.12]">
              {activeArticle.title}
            </h1>
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
              {activeArticle.subtitle}
            </p>
            <p className="text-xs sm:text-sm font-medium text-stone-700 pt-1">
              By {activeArticle.author} <span aria-hidden="true">·</span> {activeArticle.authorRole}
            </p>
          </header>

          <figure className="my-7 max-w-4xl sm:my-8">
            <button
              type="button"
              onClick={() => setExpandedImage({
                src: activeArticle.coverImage,
                alt: activeArticle.title,
                caption: activeArticle.coverCaption,
              })}
              aria-label={`Open full-size cover image: ${activeArticle.title}`}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 text-left sm:aspect-[16/9]"
            >
              <SafeImage
                src={activeArticle.coverImage}
                alt={activeArticle.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-black/65 px-3 py-1.5 text-xs font-medium text-white">
                Open image
              </span>
            </button>
            <figcaption className="text-xs font-serif italic text-stone-500 mt-3">
              {activeArticle.coverCaption}
            </figcaption>
          </figure>

          {/* Asymmetric 70/30 Editorial Reading Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
            <div className="lg:col-span-8 max-w-2xl space-y-5 text-base sm:text-[17px] text-stone-800 leading-[1.78]">
              {activeArticle.bodyBlocks?.length ? activeArticle.bodyBlocks.map((block, index) => {
                if (block._type === 'image' && block.asset?.url) {
                  return (
                    <figure key={block._key || index} className="my-8">
                      <button
                        type="button"
                        onClick={() => setExpandedImage({
                          src: block.asset?.url || '',
                          alt: block.alt || activeArticle.title,
                          caption: block.caption,
                        })}
                        aria-label={`Open full-size image: ${block.alt || block.caption || activeArticle.title}`}
                        className="block w-full cursor-zoom-in overflow-hidden rounded-2xl bg-stone-100"
                      >
                        <img
                          src={block.asset.url}
                          alt={block.alt || activeArticle.title}
                          loading="lazy"
                          decoding="async"
                          className="mx-auto block max-h-[75svh] w-full rounded-2xl object-contain"
                        />
                      </button>
                      {block.caption && <figcaption className="mt-2 text-xs italic text-stone-500">{block.caption}</figcaption>}
                    </figure>
                  );
                }
                if (block._type === 'block') {
                  const content = (block.children || []).map((child, childIndex) => {
                    let node: React.ReactNode = child.text || '';
                    (child.marks || []).forEach((mark) => {
                      if (mark === 'strong') node = <strong>{node}</strong>;
                      else if (mark === 'em') node = <em>{node}</em>;
                      else if (mark === 'underline') node = <u>{node}</u>;
                      else if (mark === 'code') node = <code className="rounded bg-stone-100 px-1 py-0.5 text-[.9em]">{node}</code>;
                      else {
                        const definition = (block.markDefs || []).find((item) => item._key === mark);
                        if (definition?._type === 'link' && definition.href) {
                          node = <a href={definition.href} target="_blank" rel="noreferrer" className="font-medium text-harvest-700 underline underline-offset-4 hover:text-forest-900">{node}</a>;
                        }
                      }
                    });
                    return <React.Fragment key={childIndex}>{node}</React.Fragment>;
                  });
                  if (!(block.children || []).some((child) => child.text)) return null;
                  if (block.style === 'h2' || block.style === 'h3') {
                    return block.style === 'h2'
                      ? <h2 key={block._key || index} className="font-serif text-2xl font-semibold text-forest-950 mt-8">{content}</h2>
                      : <h3 key={block._key || index} className="font-serif text-xl font-semibold text-forest-950 mt-6">{content}</h3>;
                  }
                  return <p key={block._key || index} className={index === 0 ? 'editorial-dropcap' : ''}>{content}</p>;
                }
                return null;
              }) : activeArticle.body.map((para, index) => (
                <p key={index} className={index === 0 ? 'editorial-dropcap' : ''}>{para}</p>
              ))}
            </div>

            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="bg-limestone/70 border border-stone-200 rounded-xl p-5 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-harvest-600">
                  {activeArticle.marginNote.heading}
                </p>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {activeArticle.marginNote.detail}
                </p>
              </div>

              <div className="bg-white border border-stone-200 rounded-xl p-5 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                  Related Articles
                </p>
                <div className="space-y-4 divide-y divide-stone-100">
                  {relatedPosts.map((rel) => (
                    <a
                      key={rel.id}
                      href={getPagePath('journal', rel.slug)}
                      onClick={(event) => {
                        handleArticleLink(event, rel.slug);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="block w-full text-left pt-3 first:pt-0 space-y-1 cursor-pointer group"
                    >
                      <p className="text-xs text-stone-500">
                        {t(rel.category)} <span aria-hidden="true">·</span> {rel.date}
                      </p>
                      <p className="font-serif text-base font-semibold text-forest-950 group-hover:text-harvest-600 transition-colors leading-snug">
                        {rel.title}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </article>
        <dialog
          ref={imageDialogRef}
          aria-label="Article image viewer"
          onCancel={(event) => {
            event.preventDefault();
            setExpandedImage(null);
          }}
          onClose={() => setExpandedImage(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setExpandedImage(null);
          }}
          className="m-auto max-h-[calc(100dvh-1.5rem)] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-transparent p-0 text-white shadow-2xl backdrop:bg-black/85"
        >
          {expandedImage && (
            <div className="relative flex max-h-[calc(100dvh-1.5rem)] max-w-7xl flex-col items-center rounded-2xl bg-forest-950 p-3 pt-12 sm:p-5 sm:pt-14">
              <button
                type="button"
                autoFocus
                onClick={() => setExpandedImage(null)}
                aria-label="Close image viewer"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              <img
                src={expandedImage.src}
                alt={expandedImage.alt}
                className="max-h-[calc(100dvh-7rem)] max-w-full object-contain"
              />
              {expandedImage.caption && (
                <p className="mt-3 max-w-3xl text-center text-xs leading-relaxed text-white/80">
                  {expandedImage.caption}
                </p>
              )}
            </div>
          )}
        </dialog>
      </div>
      </LocalizedContent>
    );
  }

  // Filter logic for Journal Front Page
  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === 'All'
        ? true
        : activeCategory === 'Saved'
        ? savedIds.includes(post.id)
        : post.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.region.toLowerCase().includes(q) ||
      post.author.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
  const leadPost = filteredPosts.find((post) => post.featured) || filteredPosts[0];
  const latestPosts = filteredPosts.filter((post) => post.id !== leadPost?.id);

  return (
    <LocalizedContent>
      <section className="min-h-[calc(100vh-4.1rem)] bg-[#f8f7f3]">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-7 sm:px-6 sm:pt-10 lg:px-8 lg:pt-14">
          <header className="mb-7 border-b border-stone-200 pb-5 sm:mb-9 sm:pb-6">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-harvest-700">
              Harvest Field · Journal
            </p>
            <div className="mt-3 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-forest-950 sm:text-4xl lg:text-5xl">
                  Stories from the field
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
                  News and stories from Harvest Field Gospel Mission.
                </p>
              </div>
              <div className="relative w-full lg:max-w-sm">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stories..."
                  aria-label="Search blog articles"
                  className="min-h-12 w-full rounded-full border border-stone-300 bg-white py-3 pl-11 pr-4 text-sm shadow-sm outline-none transition focus:border-forest-800 focus:ring-2 focus:ring-forest-800/20"
                />
              </div>
            </div>
            <div
              className="mt-6 flex max-w-full flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter blog articles"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-10 shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    activeCategory === cat
                      ? 'border-forest-900 bg-forest-900 text-white'
                      : 'border-stone-300 bg-white text-stone-600 hover:border-forest-700 hover:text-forest-900'
                  }`}
                >
                  {cat === 'Saved' ? t('Saved ({{count}})', { count: savedIds.length }) : t(cat)}
                </button>
              ))}
            </div>
          </header>

          {postsError && (
            <p className="mb-4 text-sm text-stone-500" role="status">
              We could not refresh the latest blog articles just now. Please try again shortly.
            </p>
          )}
          {viewCountsUnavailable && (
            <p className="mb-4 text-sm text-stone-500" role="status">
              Reader counts are temporarily unavailable.
            </p>
          )}
          {shareNotice && (
            <p className="mb-4 text-sm text-forest-800" role="status" aria-live="polite">
              {shareNotice}
            </p>
          )}

          {!leadPost ? (
            <div className="rounded-3xl border border-stone-200 bg-white px-5 py-14 text-center shadow-sm sm:px-8">
              <h2 className="font-serif text-2xl font-semibold text-forest-950">No stories found</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-stone-600">
                {activeCategory === 'Saved'
                  ? 'You have not saved any stories yet. Open an article to bookmark it for later.'
                  : 'Try clearing your search or choosing another category.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-5 rounded-full bg-forest-900 px-5 py-2.5 text-xs font-semibold text-white"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <article className="grid overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm lg:grid-cols-[1.08fr_0.92fr]">
                <a
                  href={getPagePath('journal', leadPost.slug)}
                  onClick={(event) => handleArticleLink(event, leadPost.slug)}
                  className="group relative block aspect-[16/10] overflow-hidden bg-stone-200 sm:aspect-[16/9] lg:aspect-auto lg:min-h-[25rem]"
                  aria-label={t('Read {{title}}', { title: leadPost.title })}
                >
                  <SafeImage
                    src={leadPost.coverImage}
                    alt={leadPost.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-forest-900 shadow-sm">
                    Featured story
                  </span>
                </a>
                <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[.12em] text-harvest-700">
                    <span>{t(leadPost.category)}</span>
                    <span aria-hidden="true" className="text-stone-400">·</span>
                    <span className="font-medium tracking-normal text-stone-500">{leadPost.date}</span>
                    {viewCount(leadPost.slug)}
                  </div>
                  <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight text-forest-950 sm:text-3xl lg:text-4xl">
                    <a
                      href={getPagePath('journal', leadPost.slug)}
                      onClick={(event) => handleArticleLink(event, leadPost.slug)}
                      className="transition-colors hover:text-harvest-700"
                    >
                      {leadPost.title}
                    </a>
                  </h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-600 sm:text-base">
                    {leadPost.excerpt}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-stone-500">
                    <span>{t('By')} {leadPost.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadPost.readTime}</span>
                  </div>
                  <a
                    href={getPagePath('journal', leadPost.slug)}
                    onClick={(event) => handleArticleLink(event, leadPost.slug)}
                    className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
                  >
                    Read the story
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>

              {latestPosts.length > 0 && (
                <section className="mt-10 sm:mt-14" aria-label="More stories">
                  <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[.18em] text-harvest-700">
                        Keep exploring
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-semibold text-forest-950 sm:text-3xl">
                        More stories
                      </h2>
                    </div>
                    <p className="pb-1 text-xs text-stone-500 sm:text-sm">
                      {latestPosts.length} {latestPosts.length === 1 ? 'article' : 'articles'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {latestPosts.map((post) => (
                      <article
                        key={post.id}
                        className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                      >
                        <a
                          href={getPagePath('journal', post.slug)}
                          onClick={(event) => handleArticleLink(event, post.slug)}
                          className="block aspect-[16/10] overflow-hidden bg-stone-200"
                          aria-label={t('Read {{title}}', { title: post.title })}
                        >
                          <SafeImage
                            src={post.coverImage}
                            alt={post.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </a>
                        <div className="p-5">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-bold uppercase tracking-[.13em] text-harvest-700">
                            <span>{t(post.category)}</span>
                            <span aria-hidden="true" className="text-stone-400">·</span>
                            <span className="font-medium tracking-normal text-stone-500">{post.date}</span>
                            {viewCount(post.slug)}
                          </div>
                          <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-forest-950">
                            <a
                              href={getPagePath('journal', post.slug)}
                              onClick={(event) => handleArticleLink(event, post.slug)}
                              className="transition-colors hover:text-harvest-700"
                            >
                              {post.title}
                            </a>
                          </h3>
                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone-600">
                            {post.excerpt}
                          </p>
                          <div className="mt-4 flex items-center justify-between gap-3 border-t border-stone-100 pt-4 text-xs text-stone-500">
                            <span className="truncate">{post.author}</span>
                            <span className="shrink-0">{post.readTime}</span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}

        </div>
      </section>
    </LocalizedContent>
  );
};
