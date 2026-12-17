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
    expect(portfolio.stories.filter((s) => !s.featured)).toHaveLength(2);
    for (const s of portfolio.stories) expect(s.proposedRetest.length).toBeGreaterThan(0);
  });

  it('keeps personal metrics off and has no Swagger claim', () => {
    expect(portfolio.visibility.personalMetrics).toBe(false);
    expect(JSON.stringify(portfolio)).not.toMatch(/swagger/i);
  });

  it('has no metric-style figures in editorial content', () => {
    expect(JSON.stringify(portfolio)).not.toMatch(/\b\d{2,}\s*\+/);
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
