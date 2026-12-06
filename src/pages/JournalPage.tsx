import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight, Bookmark, Search, Share2 } from 'lucide-react';
import { JOURNAL_POSTS, JournalPost, SITE_ORIGIN } from '../data/missionData';
import { SafeImage } from '../components/SafeImage';
import { fetchPublishedPosts } from '../lib/sanity';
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
  // Keep this official Cloudflare Email Service explainer available alongside CMS stories.
  // Other editorial starter stories remain a fallback only until the first CMS article is published.
  const alwaysAvailableGuides = JOURNAL_POSTS
    .filter((post) => [
      'cloudflare-email-service-website-email-notifications',
      'kingdom-advancement-14-nets-for-men',
      'kingdom-advancement-19-revealing-christ',
      'kingdom-advancement-17-great-harvest-few-labourers',
      'kingdom-advancement-11-joy-in-heaven',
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
        setShareNotice('Article shared.');
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(articleUrl);
      setShareNotice('Article link copied to clipboard.');
    } catch {
      setShareNotice('Unable to share the article. Copy its URL from the address bar.');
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

        <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest-900 hover:text-harvest-600 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Harvest Field Blog</span>
            </button>

            <button
              type="button"
              onClick={() => toggleSave(activeArticle.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-forest-900 text-white border-forest-900'
                  : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>{isSaved ? 'Saved to Reading List' : 'Save Dispatch'}</span>
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${activeArticle.title} ${activeArticleUrl}`)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100"
            >WhatsApp</a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(activeArticleUrl)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100"
            >Facebook</a>
            <button
              type="button"
              onClick={() => void shareArticle(activeArticle)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Share Article</span>
            </button>
          </div>
          {shareNotice && (
            <p className="mb-6 text-sm text-forest-800" role="status" aria-live="polite">
              {shareNotice}
            </p>
          )}

          <header className="max-w-3xl space-y-4 pb-8 border-b border-stone-200">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-semibold text-harvest-600">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.region}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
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

          <figure className="my-8 max-w-4xl">
            <div className="aspect-[16/9] bg-stone-200 rounded-2xl overflow-hidden border border-stone-200">
              <SafeImage
                src={activeArticle.coverImage}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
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
                      <img src={block.asset.url} alt={block.alt || activeArticle.title} loading="lazy" className="w-full rounded-xl object-cover" />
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
                        {rel.category} <span aria-hidden="true">·</span> {rel.date}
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
  const [leadPost, ...latestPosts] = filteredPosts;

  return (
    <LocalizedContent>
      <section className="min-h-[calc(100vh-4.1rem)] bg-white">
        <div className="mx-auto max-w-3xl px-0 pb-8 sm:px-6 sm:pt-8 lg:px-8">
          <header className="mx-3 mb-4 border-b border-stone-200 pb-3 sm:mx-0 sm:mb-5">
            <p className="text-[9px] font-bold uppercase tracking-[.18em] text-harvest-700">
              Harvest Field · Journal
            </p>
            <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-serif text-2xl font-semibold leading-tight tracking-tight text-forest-950 sm:text-3xl">
                  Stories from the field
                </h1>
                <p className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm">
                  News and stories from Harvest Field Gospel Mission.
                </p>
              </div>
              <div className="relative w-full sm:max-w-[15rem]">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stories..."
                  aria-label="Search blog articles"
                  className="w-full rounded-full border border-stone-300 bg-white py-2 pl-10 pr-4 text-xs focus:outline-none focus:ring-2 focus:ring-forest-800"
                />
              </div>
            </div>
            <div
              className="mt-3 flex max-w-full flex-nowrap items-center gap-4 overflow-x-auto"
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
                  className={`shrink-0 border-b-2 px-0.5 pb-2 text-[10px] font-semibold transition-colors ${
                    activeCategory === cat
                      ? 'border-harvest-600 text-forest-950'
                      : 'border-transparent text-stone-500 hover:text-forest-900'
                  }`}
                >
                  {cat === 'Saved' ? `Saved (${savedIds.length})` : cat}
                </button>
              ))}
            </div>
          </header>

          {postsError && (
            <p className="mx-2 mb-2 mt-1 text-[10px] text-stone-500 sm:mx-0" role="status">
              We could not refresh the latest blog articles just now. Please try again shortly.
            </p>
          )}
          {shareNotice && (
            <p className="mx-3 mb-3 mt-2 text-xs text-forest-800 sm:mx-0" role="status" aria-live="polite">
              {shareNotice}
            </p>
          )}

          {!leadPost ? (
            <div className="px-4 py-12 text-center">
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
              <article className="border-b border-stone-200">
                <a
                  href={getPagePath('journal', leadPost.slug)}
                  onClick={(event) => handleArticleLink(event, leadPost.slug)}
                  className="group block overflow-hidden bg-stone-100"
                  aria-label={t('Read {{title}}', { title: leadPost.title })}
                >
                  <div className="aspect-[2.08/1]">
                    <SafeImage
                      src={leadPost.coverImage}
                      alt={leadPost.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </a>
                <div className="px-2 pb-4 pt-3 sm:px-0 sm:pb-6">
                  <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#bd5200]">
                    {leadPost.category} <span className="px-1 text-stone-400">·</span> {leadPost.date}
                  </p>
                  <h2
                    className="mt-1 font-serif text-[19px] font-semibold leading-[1.22] text-stone-950 sm:text-2xl"
                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                  >
                    <a
                      href={getPagePath('journal', leadPost.slug)}
                      onClick={(event) => handleArticleLink(event, leadPost.slug)}
                      className="transition-colors hover:text-forest-800"
                    >
                      {leadPost.title}
                    </a>
                  </h2>
                </div>
              </article>

              {latestPosts.length > 0 && (
                <section aria-label="More stories">
                  <div className="divide-y divide-stone-200 border-b border-stone-200">
                    {latestPosts.map((post) => (
                      <article key={post.id} className="flex gap-2.5 px-2 py-3 sm:gap-4 sm:px-0 sm:py-4">
                        <a
                          href={getPagePath('journal', post.slug)}
                          onClick={(event) => handleArticleLink(event, post.slug)}
                          className="h-14 w-14 shrink-0 overflow-hidden bg-stone-100 sm:h-20 sm:w-20"
                          aria-label={t('Read {{title}}', { title: post.title })}
                        >
                          <SafeImage
                            src={post.coverImage}
                            alt={post.title}
                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                          />
                        </a>
                        <div className="flex min-w-0 flex-1 flex-col justify-center py-0.5">
                          <p className="text-[9px] font-bold uppercase tracking-[.13em] text-[#bd5200]">
                            {post.category}
                          </p>
                          <h3
                            className="mt-0.5 font-serif text-[14px] font-semibold leading-[1.2] text-stone-950 sm:text-base"
                            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                          >
                            <a
                              href={getPagePath('journal', post.slug)}
                              onClick={(event) => handleArticleLink(event, post.slug)}
                              className="transition-colors hover:text-forest-800"
                            >
                              {post.title}
                            </a>
                          </h3>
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
