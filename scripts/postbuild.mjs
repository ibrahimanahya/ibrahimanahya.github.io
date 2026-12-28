/**
 * Post-build for GitHub Pages (static hosting, no server rewrites):
 *  - writes an index.html copy for every known route (EN and /ar/) so deep links
 *    return 200 with the right <title>, description, canonical, lang and dir;
 *  - writes 404.html (SPA fallback for unknown paths);
 *  - writes the text of each page into its file, so it can be read without JavaScript;
 *  - writes the structured data of each page, llms.txt and sitemap.xml.
 * Route IDs come from the same CSV files and portfolio.ts the app uses.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stories, site, ui } from '../src/data/portfolio.ts';
import { pageMeta, canonicalFor, notFoundTitle } from '../src/lib/meta.ts';
import { schemaFor, llmsTxt } from '../src/lib/schema.ts';
// Written by `vite build --ssr` just before this script runs.
import { render as renderPage } from '../.ssr/entry-server.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

// The fictional DocuTrail project was removed (V3-R-13). Its old top-level URLs get redirect pages
// to the QA Lab below; deeper ones fall through to 404.html, where the app redirects them too.
const removedDocutrail = ['lab/docutrail', 'lab/docutrail/cases', 'lab/docutrail/requirements', 'lab/docutrail/reports', 'work/docutrail'];

export const routes = [
  '',
  'work',
  'lab',
  'lab/ai-workflow',
  'contact',
  ...stories.map((s) => `work/${s.slug}`),
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/*
 * Font preload per language (Phase 09, B-14): the body (400) and heading (600) files of the
 * page's script, so text renders in IBM Plex sooner and re-wraps less when the font swaps in.
 * English pages never preload the Arabic files (they are not used there).
 */
const assetFiles = readdirSync(join(dist, 'assets'));
const fontFile = (re) => {
  const f = assetFiles.find((n) => re.test(n));
  if (!f) throw new Error(`postbuild: font file not found for ${re}`);
  return `/assets/${f}`;
};
const PRELOAD = {
  en: [fontFile(/^ibm-plex-sans-latin-400-normal-.*\.woff2$/), fontFile(/^ibm-plex-sans-latin-600-normal-.*\.woff2$/)],
  ar: [fontFile(/^ibm-plex-sans-arabic-arabic-400-normal-.*\.woff2$/), fontFile(/^ibm-plex-sans-arabic-arabic-600-normal-.*\.woff2$/)],
};
const preloadTags = (lang) =>
  PRELOAD[lang].map((f) => `<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>`).join('\n    ');

/** The line for visitors without JavaScript, taken from the template and written again for Arabic pages. */
const note = template.match(/<p style="padding:1rem[^]*?<\/p>/)?.[0];
if (!note) throw new Error('postbuild: no <noscript> line in the template');
const NOTE = {
  en: note,
  ar: note
    .replace(`${site.name.en}, ${site.role.en}, ${site.location.en}. Email:`, `${site.name.ar}، ${site.role.ar}، ${site.location.ar}. البريد الإلكتروني:`)
    .replace('>LinkedIn<', '>لينكدإن<'),
};
if (/Email|Amman/.test(NOTE.ar)) throw new Error('postbuild: the Arabic <noscript> line is not translated');

function render(lang, path) {
  const m = pageMeta(lang, path);
  const en = canonicalFor('en', path);
  const ar = canonicalFor('ar', path);
  let html = template
    .replace('<html lang="en" dir="ltr">', `<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(m.description)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${m.canonical}"`)
    .replace(/(<link rel="alternate" hreflang="en" href=")[^"]*"/, `$1${en}"`)
    .replace(/(<link rel="alternate" hreflang="ar" href=")[^"]*"/, `$1${ar}"`)
    .replace(/(<link rel="alternate" hreflang="x-default" href=")[^"]*"/, `$1${en}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(m.title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(m.description)}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${m.canonical}"`);
  html = html.replace('<script type="module"', `${preloadTags(lang)}\n    <script type="module"`);
  const type = path === '' ? 'profile' : path.startsWith('work/') ? 'article' : 'website';
  // Functions, not strings: page text may hold a "$", which has a meaning in a replacement string.
  html = html
    .replace('property="og:type" content="profile"', `property="og:type" content="${type}"`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(schemaFor(lang, path)).replace(/</g, '\\u003c')}</script>`)
    .replace('<div id="root"></div>', () => `<div id="root">${renderPage((lang === 'ar' ? '/ar/' : '/') + (path ? `${path}/` : ''))}</div>`);
  if (!html.includes('<h1')) throw new Error(`postbuild: no page text for ${lang} /${path}`);
  if (lang === 'ar') html = html.replace(NOTE.en, () => NOTE.ar);
  if (lang === 'ar') html = html.replace('content="en_US"', 'content="ar_JO"').replace('content="ar_JO" />\n    <meta name="twitter', 'content="en_US" />\n    <meta name="twitter');
  return html;
}

let count = 0;
for (const lang of ['en', 'ar']) {
  for (const path of routes) {
    const dir = join(dist, lang === 'ar' ? 'ar' : '', path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), render(lang, path));
    count++;
  }
}
/*
 * Redirect pages for old URLs (IA §8). Each one: meta refresh (no JS), canonical to the new URL,
 * noindex, a script that keeps ?query and #hash (and can map an old #hash to a new page), and a
 * visible link in the page language.
 */
export const redirects = [
  ...stories.map((s) => ({ from: `stories/${s.slug}`, to: `work/${s.slug}` })),
  { from: 'ai-workflow', to: 'lab/ai-workflow' },
  ...removedDocutrail.map((from) => ({ from, to: 'lab' })),
  // Portfolio 3.0 (V3-D-006): the About page retires; the home page is the About experience.
  // Every old #anchor lands on #about, next to the CV link.
  { from: 'about', to: '', hash: 'about' },
];

const MOVED = { en: 'This page moved to', ar: 'نُقلت هذه الصفحة إلى' };
function redirectPage(lang, to, hashMap, hash) {
  const target = (lang === 'ar' ? '/ar/' : '/') + (to ? to + '/' : '');
  const canonical = canonicalFor(lang, to);
  // hashMap values are paths without the language prefix and may carry their own #hash: the old
  // anchor picks the new page, the ?query is kept.
  const prefix = JSON.stringify(lang === 'ar' ? '/ar/' : '/');
  const map = hashMap
    ? `var m=${JSON.stringify(hashMap)};var h=location.hash.slice(1);if(Object.prototype.hasOwnProperty.call(m,h)){var v=m[h].split('#');location.replace(${prefix}+v[0]+'/'+location.search+(v[1]?'#'+v[1]:''));}else `
    : '';
  return `<!doctype html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(MOVED[lang])} ${esc(target)}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${canonical}">
<meta http-equiv="refresh" content="0; url=${target}${hash ? '#' + hash : ''}">
<script>${map}location.replace(${JSON.stringify(target)}+location.search+${hash ? JSON.stringify('#' + hash) : 'location.hash'});</script>
</head>
<body>
<p>${esc(MOVED[lang])} <a href="${target}">${esc(target)}</a></p>
</body>
</html>
`;
}

let redirectCount = 0;
for (const lang of ['en', 'ar']) {
  for (const r of redirects) {
    const dir = join(dist, lang === 'ar' ? 'ar' : '', r.from);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), redirectPage(lang, r.to, r.hashMap, r.hash));
    redirectCount++;
  }
}

// One file answers every unknown address in both languages, so without JavaScript it says it in both.
const lost = ['en', 'ar']
  .map((l) => `<div lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}" style="padding:1rem;font-family:system-ui"><h1>${esc(ui.notFound.title[l])}</h1><p>${esc(ui.notFound.body[l])} <a href="${l === 'ar' ? '/ar/' : '/'}">${esc(ui.notFound.home[l])}</a></p></div>`)
  .join('');
writeFileSync(join(dist, '404.html'), template.replace(/<title>[^<]*<\/title>/, `<title>${esc(notFoundTitle('en'))}</title>`).replace(NOTE.en, () => lost + NOTE.en));

const urls = routes
  .filter((p) => !p.includes('/cases/') && !p.includes('/requirements/') && !p.includes('/reports/'))
  .flatMap((p) => {
    const links = ['en', 'ar'].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${canonicalFor(l, p)}"/>`).join('');
    return ['en', 'ar'].map((l) => ({ url: canonicalFor(l, p), links }));
  });
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls
    .map(({ url, links }) => `  <url><loc>${url}</loc>${links}</url>`)
    .join('\n')}\n</urlset>\n`,
);
writeFileSync(join(dist, 'llms.txt'), llmsTxt());
console.log(`postbuild: ${count} route pages, ${redirectCount} redirect pages, 404.html, sitemap.xml (${urls.length} URLs) for ${site.url}`);
