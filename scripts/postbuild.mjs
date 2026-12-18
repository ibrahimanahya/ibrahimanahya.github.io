/**
 * Post-build for GitHub Pages (static hosting, no server rewrites):
 *  - writes an index.html copy for every known route (EN and /ar/) so deep links
 *    return 200 with the right <title>, description, canonical, lang and dir;
 *  - writes 404.html (SPA fallback for unknown paths);
 *  - writes sitemap.xml.
 * Route IDs come from the same CSV files and portfolio.ts the app uses.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import Papa from 'papaparse';
import { stories, illustrativeReports, site, DOCUTRAIL, docutrailHashMap } from '../src/data/portfolio.ts';
import { pageMeta, canonicalFor } from '../src/lib/meta.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const csv = (p) =>
  Papa.parse(readFileSync(join(root, p), 'utf8').replace(/^\uFEFF/, ''), { header: true, skipEmptyLines: 'greedy' }).data;
const caseRows = csv('src/content/docutrail/test-cases.csv');
const reqRows = csv('src/content/docutrail/rtm.csv');
const caseIds = caseRows.map((r) => r['TC ID']);
const reqIds = reqRows.map((r) => r['Requirement ID']);
// Same names the app reads from its data model (src/App.tsx), for per-page descriptions.
const detailName = (kind, id) =>
  kind === 'case'
    ? caseRows.find((r) => r['TC ID'] === id)?.['Test Case']
    : reqRows.find((r) => r['Requirement ID'] === id)?.['Requirement'];

// DocuTrail moved from /work/docutrail/ to /lab/docutrail/ in Phase 06B (IA §8); old paths get redirect pages below.
const docutrailPaths = [
  ...caseIds.map((id) => `cases/${id}`),
  ...reqIds.map((id) => `requirements/${id}`),
  ...illustrativeReports.map((r) => `reports/${r.id}`),
];

export const routes = [
  '',
  'work',
  'lab',
  'lab/ai-workflow',
  DOCUTRAIL,
  `${DOCUTRAIL}/cases`,
  `${DOCUTRAIL}/requirements`,
  `${DOCUTRAIL}/reports`,
  'contact',
  ...stories.map((s) => `work/${s.slug}`),
  ...docutrailPaths.map((p) => `${DOCUTRAIL}/${p}`),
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

function render(lang, path) {
  const m = pageMeta(lang, path, detailName);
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
 * visible link in the page language. Later phases add DocuTrail entries.
 */
export const redirects = [
  ...stories.map((s) => ({ from: `stories/${s.slug}`, to: `work/${s.slug}` })),
  { from: 'ai-workflow', to: 'lab/ai-workflow' },
  { from: 'work/docutrail', to: DOCUTRAIL, hashMap: docutrailHashMap },
  ...docutrailPaths.map((p) => ({ from: `work/docutrail/${p}`, to: `${DOCUTRAIL}/${p}` })),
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

writeFileSync(join(dist, '404.html'), template.replace(/<title>[^<]*<\/title>/, '<title>Page not found · Ibrahim Nahya</title>'));

const urls = routes
  .filter((p) => !p.includes('/cases/') && !p.includes('/requirements/') && !p.includes('/reports/'))
  .flatMap((p) => ['en', 'ar'].map((l) => canonicalFor(l, p)));
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
console.log(`postbuild: ${count} route pages, ${redirectCount} redirect pages, 404.html, sitemap.xml (${urls.length} URLs) for ${site.url}`);
