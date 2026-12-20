import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { JOURNAL_POSTS, type PageId, SITE_ORIGIN } from '../src/data/missionData';
import { PAGE_METADATA } from '../src/data/pageMetadata';
import { getPagePath } from '../src/routing';

const publicPages: Exclude<PageId, 'admin'>[] = [
  'home',
  'mission',
  'ongoing-project',
  'academy',
  'ongoing-project',
  'prayer',
  'leadership',
  'gallery',
  'journal',
  'testimonials',
  'partner',
  'contact',
  'join',
];

const articlePaths = JOURNAL_POSTS.map((post) => getPagePath('journal', post.slug));
const pagePaths = publicPages.map((page) => getPagePath(page));
const urls = [...pagePaths, ...articlePaths];
const entries = urls
  .map((path) => `  <url><loc>${SITE_ORIGIN}${path}</loc></url>`)
  .join('\n');
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  entries,
  '</urlset>',
  '',
].join('\n');
const robots = `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;

const outputDirectory = resolve(process.cwd(), 'dist');
const htmlTemplate = readFileSync(resolve(outputDirectory, 'index.html'), 'utf8');

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceRequired(html: string, pattern: RegExp, replacement: string): string {
  if (!pattern.test(html)) {
    throw new Error(`Could not find required HTML metadata: ${pattern}`);
  }
  return html.replace(pattern, replacement);
}

function renderPageHtml(
  title: string,
  description: string,
  path: string,
  robotsDirective?: string,
): string {
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const canonicalUrl = `${SITE_ORIGIN}${path}`;
  let html = replaceRequired(htmlTemplate, /<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = replaceRequired(
    html,
    /<meta name="description" content="[^"]*"\s*\/>/i,
    `<meta name="description" content="${safeDescription}" />`,
  );
  html = replaceRequired(
    html,
    /<meta property="og:title" content="[^"]*"\s*\/>/i,
    `<meta property="og:title" content="${safeTitle}" />`,
  );
  html = replaceRequired(
    html,
    /<meta property="og:description" content="[^"]*"\s*\/>/i,
    `<meta property="og:description" content="${safeDescription}" />`,
  );
  html = replaceRequired(
    html,
    /<meta property="og:url" content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`,
  );
  html = replaceRequired(
    html,
    /<link rel="canonical" href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`,
  );

  if (robotsDirective) {
    html = replaceRequired(
      html,
      /<\/head>/i,
      `  <meta name="robots" content="${robotsDirective}" />\n  </head>`,
    );
  }

  return html;
}

function writeRoutePage(path: string, title: string, description: string, robotsDirective?: string): void {
  const segments = path.split('/').filter(Boolean);
  const filePath = segments.length
    ? resolve(outputDirectory, ...segments, 'index.html')
    : resolve(outputDirectory, 'index.html');
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, renderPageHtml(title, description, path, robotsDirective), 'utf8');
}

for (const page of publicPages) {
  const path = getPagePath(page);
  const metadata = PAGE_METADATA[page];
  writeRoutePage(path, metadata.title, metadata.description);
}

for (const post of JOURNAL_POSTS) {
  const path = getPagePath('journal', post.slug);
  writeRoutePage(`${path}`, `${post.title} | Harvest Field Journal`, post.excerpt);
}

writeRoutePage('/admin', PAGE_METADATA.admin.title, PAGE_METADATA.admin.description, 'noindex, nofollow');
writeFileSync(resolve(outputDirectory, 'sitemap.xml'), sitemap, 'utf8');
writeFileSync(resolve(outputDirectory, 'robots.txt'), robots, 'utf8');
