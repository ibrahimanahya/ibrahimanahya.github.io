/**
 * Page titles and descriptions. Pure data (no imports other than portfolio.ts)
 * so scripts/postbuild.mjs can reuse the same logic.
 */
import { site, stories, aiWorkflow, caseStudy, pages, ui, type Lang } from '../data/portfolio.ts';

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
}

export function canonicalFor(lang: Lang, path: string) {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const prefix = lang === 'ar' ? '/ar/' : '/';
  return site.url + prefix + (clean ? `${clean}/` : '');
}

export const notFoundTitle = (lang: Lang) => `${ui.notFound.title[lang]} · ${site.name[lang]}`;

export function pageMeta(lang: Lang, path: string): PageMeta {
  const seg = path.split('/').filter(Boolean);
  let title = site.searchTitle[lang];
  let description = site.description[lang];
  if ((seg[0] === 'stories' || seg[0] === 'work') && seg[1] && seg[1] !== 'docutrail' && !seg[2]) {
    const s = stories.find((x) => x.slug === seg[1]);
    title = notFoundTitle(lang);
    description = ui.notFound.body[lang];
    if (s) {
      title = `${s.title[lang]} · ${caseStudy.searchTitle[lang]} · ${site.name[lang]}`;
      description = `${s.summary.problem[lang]} ${caseStudy.searchText[lang]}`;
    }
  } else if (seg[0] === 'ai-workflow' || (seg[0] === 'lab' && seg[1] === 'ai-workflow' && !seg[2])) {
    title = `${aiWorkflow.title[lang]} · ${site.name[lang]}`;
    description = aiWorkflow.intro[lang];
  } else if (seg[0] === 'lab' && !seg[1]) {
    title = `${pages.lab.searchTitle[lang]} · ${site.name[lang]}`;
    description = pages.lab.description[lang];
  } else if (seg[0] === 'work' && !seg[1]) {
    title = `${pages.work.searchTitle[lang]} · ${site.name[lang]}`;
    description = pages.work.description[lang];
  } else if ((seg[0] === 'about' || seg[0] === 'contact') && !seg[1]) {
    const pg = pages[seg[0]];
    title = `${pg.title[lang]} · ${site.name[lang]}`;
    description = pg.description[lang];
  } else if (seg.length) {
    title = notFoundTitle(lang);
    description = ui.notFound.body[lang];
  }
  return { title, description, canonical: canonicalFor(lang, path) };
}
