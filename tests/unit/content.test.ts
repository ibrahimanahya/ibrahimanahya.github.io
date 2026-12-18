import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import * as portfolio from '../../src/data/portfolio';

const root = new URL('../../', import.meta.url).pathname;
const denylist = new Set(
  readFileSync(join(root, 'scripts/denylist.sha256'), 'utf8')
    .split('\n')
    .filter((l) => l.trim() && !l.startsWith('#'))
    .map((l) => l.split(/\s+/)[0]),
);

function walkL(value: unknown, path: string, out: string[]) {
  if (value && typeof value === 'object') {
    const o = value as Record<string, unknown>;
    if ('en' in o && 'ar' in o && typeof o.en === 'string' && typeof o.ar === 'string') {
      if (!o.en.trim() || !o.ar.trim()) out.push(path);
      return;
    }
    for (const [k, v] of Object.entries(o)) walkL(v, `${path}.${k}`, out);
  }
}

function deniedWords(text: string) {
  const words = new Set(text.toLowerCase().match(/[a-z0-9]+/g) ?? []);
  return [...words].filter((w) => denylist.has(createHash('sha256').update(w).digest('hex')));
}

function files(dir: string, exts: string[]): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return files(p, exts);
    return exts.some((e) => p.endsWith(e)) ? [p] : [];
  });
}

describe('bilingual content', () => {
  it('has English and Arabic for every editorial string', () => {
    const missing: string[] = [];
    walkL(portfolio, 'portfolio', missing);
    expect(missing).toEqual([]);
  });

  it('features the three professional stories first and keeps two additional ones', () => {
    const featured = portfolio.stories.filter((s) => s.featured).map((s) => s.slug);
    expect(featured).toEqual(['payment-disabled-service', 'bulk-splitting-ownership', 'partial-external-sync']);
    // Two earlier stories plus three written from the CV text in Portfolio 3.0 (V3-D-010).
    expect(portfolio.stories.filter((s) => !s.featured)).toHaveLength(5);
    for (const s of portfolio.stories.filter((x) => !x.outcome && x.slug !== 'government-integration')) expect(s.proposedRetest.length, s.slug).toBeGreaterThan(0);
  });

  // Phase 04B: home teasers and diagrams come from each story; diagrams add no figures.
  it('gives each featured story an approved teaser and a diagram without numbers', () => {
    const featured = portfolio.stories.filter((s) => s.featured);
    expect(featured.map((s) => s.diagram?.kind)).toEqual(['decision', 'boundary', 'states']);
    for (const s of featured) {
      expect(s.teaser, s.slug).toBeTruthy();
      // Only the visible text counts: failedRow, limitIndex and failedInto are positions, not figures.
      const text = JSON.stringify(s.diagram, (k, v) => (['failedRow', 'limitIndex', 'failedInto'].includes(k) ? undefined : v));
      expect(text, s.slug).not.toMatch(/\d/);
    }
    // Non-featured stories may only carry the Portfolio 3.0 diagrams built from CV figures.
    for (const s of portfolio.stories.filter((x) => !x.featured)) expect([undefined, 'race', 'bars'], s.slug).toContain(s.diagram?.kind);
  });

  // IA §8: case studies live at /work/<slug>/, next to /work/docutrail/; a slug must never collide.
  it('case study slugs are unique, URL-safe and never collide with DocuTrail', () => {
    const slugs = portfolio.stories.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) {
      expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(['docutrail', 'cases', 'requirements', 'reports']).not.toContain(s);
    }
    expect(portfolio.caseStudyPath('tenant-validation')).toBe('work/tenant-validation');
  });

  it('has no Swagger claim', () => {
    expect(JSON.stringify(portfolio)).not.toMatch(/swagger/i);
  });

  // Figures come only from the CV and only with Ibrahim's approval: Q-1 (500+, 750+) and V3-D-010 (95+, 100+).
  it('has no metric-style figures except the approved CV figures', () => {
    const json = JSON.stringify(portfolio);
    const en = [...json.matchAll(/\b\d{2,}\s*\+|more than (\d+)/gi)].map((m) => (m[1] ? `${m[1]}+` : m[0].replace(/\s/g, '')));
    const ar = [...json.matchAll(/أكثر من (\d+)/g)].map((m) => `${m[1]}+`);
    const approved = ['500+', '750+', '95+', '100+'];
    for (const f of [...en, ...ar]) expect(approved, f).toContain(f);
  });

  // D-025: the employer is named in the hero and in experience only, never in a professional story.
  // Refinement R2 (owner decision 11, brief §6.4): the employer no longer defines the hero; it stays in the experience entry and the CV.
  it('names the current employer only in the experience entry', () => {
    const name = /fekra|فكرة للذكاء/i;
    const { ui, experience, stories, ...rest } = portfolio;
    const { hero, ...uiRest } = ui;
    const heroRest = hero;
    expect(experience[0].org.en).toMatch(name);
    expect(experience[0].org.ar).toMatch(name);
    expect(JSON.stringify(stories)).not.toMatch(name);
    expect(JSON.stringify(experience.slice(1))).not.toMatch(name);
    expect(JSON.stringify({ ...experience[0], org: null })).not.toMatch(name);
    expect(JSON.stringify(rest)).not.toMatch(name);
    expect(JSON.stringify(uiRest)).not.toMatch(name);
    expect(JSON.stringify(heroRest)).not.toMatch(name);
    for (const f of files(join(root, 'src'), ['.ts', '.tsx', '.css', '.csv']).filter((f) => !f.endsWith('portfolio.ts')))
      expect(readFileSync(f, 'utf8'), f).not.toMatch(name);
  });
});

describe('public boundary', () => {
  it('source data and pages contain no denylisted private words', () => {
    const src = files(join(root, 'src'), ['.ts', '.tsx', '.css', '.csv']);
    for (const f of src) expect(deniedWords(readFileSync(f, 'utf8')), f).toEqual([]);
  });

  it('built site contains no denylisted private words', () => {
    const dist = join(root, 'dist');
    if (!existsSync(dist)) return; // run `npm run build` first
    for (const f of files(dist, ['.html', '.js', '.css', '.xml', '.txt']))
      expect(deniedWords(readFileSync(f, 'utf8')), f).toEqual([]);
  });

  it('enables Download CV only when the public PDF exists', () => {
    if (portfolio.visibility.cvDownload) expect(existsSync(join(root, 'public', portfolio.assets.cv.path))).toBe(true);
  });
});
