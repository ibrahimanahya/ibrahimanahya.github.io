/**
 * Page titles and descriptions. Pure data (no imports other than portfolio.ts
 * and the DocuTrail model) so scripts/postbuild.mjs can reuse the same logic.
 */
import { illustrativeReports, site, stories, aiWorkflow, docutrailText, pages, type Lang } from '../data/portfolio.ts';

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

/**
 * Names of DocuTrail test cases and requirements, by id. The app reads them from its data model,
 * postbuild from the CSV files, so this module stays free of Vite-only imports.
 */
export type DetailName = (kind: 'case' | 'requirement', id: string) => string | undefined;

/** Keeps a long requirement short enough for a search result, cutting at a word. */
function shorten(text: string, max = 100) {
  const t = text.trim().replace(/\.$/, '');
  if (t.length <= max) return `${t}.`;
  return `${t.slice(0, t.lastIndexOf(' ', max)).replace(/[,;:]$/, '')}…`;
}

export function pageMeta(lang: Lang, path: string, detailName?: DetailName): PageMeta {
  const base = `${site.name[lang]} · ${site.role[lang]}`;
  const seg = path.split('/').filter(Boolean);
  let title = base;
  let description = site.description[lang];
  if ((seg[0] === 'lab' || seg[0] === 'work') && seg[1] === 'docutrail') {
    title = `${docutrailText.title[lang]} · ${site.name[lang]}`;
    description = docutrailText.tagline[lang];
    // Pages that replaced the old one-page anchors (06B): explorer, requirements, reports.
    if (seg[2] && !seg[3]) {
      const k = seg[2] === 'cases' ? 'explorer' : seg[2] === 'requirements' ? 'requirements' : seg[2] === 'reports' ? 'reports' : null;
      if (k) {
        title = `${docutrailText.tabs[k][lang]} · DocuTrail · ${site.name[lang]}`;
        description = (k === 'explorer' ? docutrailText.meta.cases : k === 'requirements' ? docutrailText.requirements.intro : docutrailText.reports.intro)[lang];
      }
    }
    if ((seg[2] === 'cases' || seg[2] === 'requirements') && seg[3]) {
      const id = seg[3].toUpperCase();
      title = `${id} · ${title}`;
      const kind = seg[2] === 'cases' ? 'case' : 'requirement';
      const name = detailName?.(kind, id);
      const tail = (kind === 'case' ? docutrailText.meta.caseDetail : docutrailText.meta.requirementDetail)[lang];
      if (name) description = `${id}: ${shorten(name)} ${tail}`;
    }
    if (seg[2] === 'reports' && seg[3]) {
      const r = illustrativeReports.find((x) => x.id.toLowerCase() === seg[3].toLowerCase());
      if (r) {
        title = `${r.id} · ${r.title[lang]} · ${site.name[lang]}`;
        description = `${r.id}: ${r.title[lang]}. ${docutrailText.meta.reportDetail[lang]}`;
      }
    }
  } else if ((seg[0] === 'stories' || seg[0] === 'work') && seg[1] && seg[1] !== 'docutrail' && !seg[2]) {
    const s = stories.find((x) => x.slug === seg[1]);
    if (s) {
      title = `${s.title[lang]} · ${site.name[lang]}`;
      description = s.risk[lang];
    }
  } else if (seg[0] === 'ai-workflow' || (seg[0] === 'lab' && seg[1] === 'ai-workflow' && !seg[2])) {
    title = `${aiWorkflow.title[lang]} · ${site.name[lang]}`;
    description = aiWorkflow.intro[lang];
  } else if (seg[0] === 'lab' && !seg[1]) {
    title = `${pages.lab.title[lang]} · ${site.name[lang]}`;
    description = pages.lab.description[lang];
  } else if (seg[0] === 'work' && !seg[1]) {
    title = `${pages.work.title[lang]} · ${site.name[lang]}`;
    description = pages.work.description[lang];
  } else if ((seg[0] === 'about' || seg[0] === 'contact') && !seg[1]) {
    const pg = pages[seg[0]];
    title = `${pg.title[lang]} · ${site.name[lang]}`;
    description = pg.description[lang];
  }
  return { title, description, canonical: canonicalFor(lang, path) };
}
