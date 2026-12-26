import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Design tokens (Phase 03, src/design/tokens.css) and how the app loads them (Phase 04A).
 * - V3-R-16: Navy & Teal, light by default, dark by choice (data-theme on <html>).
 * - Every text colour must reach WCAG AA 4.5:1 on every background; control borders and focus 3:1.
 */
const css = readFileSync(join(__dirname, '../../src/design/tokens.css'), 'utf8');

function block(selectorStart: string): Record<string, string> {
  const i = css.indexOf(selectorStart);
  expect(i, `missing block ${selectorStart}`).toBeGreaterThanOrEqual(0);
  const open = css.indexOf('{', i);
  let depth = 0;
  let end = open;
  for (let j = open; j < css.length; j++) {
    if (css[j] === '{') depth++;
    if (css[j] === '}') depth--;
    if (depth === 0) { end = j; break; }
  }
  const body = css.slice(open + 1, end);
  const out: Record<string, string> = {};
  for (const m of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[m[1]] = m[2].trim();
  return out;
}

const light = block(':root {');
const dark = { ...light, ...block(":root[data-theme='dark'] {") };

function hex(v: string, theme: Record<string, string>): string {
  const ref = v.match(/^var\((--[\w-]+)\)$/);
  if (ref) return hex(theme[ref[1]], theme);
  expect(v).toMatch(/^#[0-9a-f]{6}$/i);
  return v;
}
function lum(h: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a: string, b: string) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** Every pair the stylesheets use: [foregrounds, backgrounds, minimum ratio]. Listed in docs/COLOR_SYSTEM.md. */
const PAGE = ['background', 'surface', 'surface-secondary', 'band'].map((n) => `--color-${n}`);
const STATUSES = ['passed', 'failed', 'blocked', 'in-progress', 'not-run', 'retest'];
const PAIRS: [string[], string[], number][] = [
  // Text
  [['--color-heading', '--color-text', '--color-text-secondary', '--color-accent', '--color-accent-hover'], PAGE, 4.5],
  [['--color-heading', '--color-text', '--color-accent'], ['--color-accent-soft'], 4.5],
  [['--color-button-text'], ['--color-accent', '--color-accent-hover', '--status-failed'], 4.5],
  // Statuses as text: on cards, on the page, and on their own tint
  [STATUSES.map((s) => `--status-${s}`), ['--color-background', '--color-surface'], 4.5],
  [STATUSES.filter((s) => s !== 'not-run').map((s) => `--status-${s}`), PAGE, 4.5],
  ...STATUSES.map((s): [string[], string[], number] => [['--color-heading', '--color-text', `--status-${s}`], [`--status-${s}-soft`], 4.5]),
  // Navy panel
  [['--color-panel-heading', '--color-panel-text', '--color-panel-accent'], ['--color-panel', '--color-panel-raised'], 4.5],
  // Case covers, the recorded run and the navy band (V3-R-21)
  [['--cover-heading', '--cover-text'], ['--cover-mint', '--cover-slate'], 4.5],
  [['--cover-navy-heading', '--cover-navy-text', '--art-passed-bright', '--art-line', '--color-panel-accent'], ['--cover-navy', '--art-ink'], 4.5],
  [['--art-ink'], ['--art-teal-bright', '--art-mint', '--art-paper'], 4.5],
  [['--art-paper-text'], ['--art-paper'], 4.5],
  [['--art-paper'], ['--art-passed', '--art-failed'], 4.5],
  // Lines and ticks that carry meaning in the drawings
  [['--art-should', '--art-wrong', '--art-flow', '--art-link', '--cover-passed'], ['--cover-mint', '--cover-slate'], 3],
  [['--art-failed-bright', '--art-teal-bright'], ['--cover-navy'], 3],
  // Control outlines, focus rings, dots
  [['--color-border-interactive', '--color-focus', '--color-available'], PAGE, 3],
  [['--color-signature'], ['--color-background'], 3], // large decorative text
];

describe('design tokens', () => {
  it('light is the default; dark needs data-theme and never follows the system by itself', () => {
    expect(css).not.toMatch(/prefers-color-scheme/);
    expect(light['--color-background']).toBe('#f8fafc');
    expect(dark['--color-background']).toBe('#0b1120');
  });

  it('dark overrides only colours that exist in light', () => {
    for (const name of Object.keys(block(":root[data-theme='dark'] {"))) expect(Object.keys(light)).toContain(name);
  });

  it('no stylesheet or component outside tokens.css has a colour of its own', () => {
    const src = join(__dirname, '../../src');
    const files = readdirSync(src, { recursive: true, encoding: 'utf8' }).filter((f) => /\.(css|tsx)$/.test(f) && !/tokens\.css$/.test(f));
    expect(files.length).toBeGreaterThan(10);
    for (const f of files) {
      if (f.endsWith('base.css')) continue; // not imported by the app; its print rule is black on white
      expect(readFileSync(join(src, f), 'utf8'), f).not.toMatch(/#[0-9a-f]{3,8}\b(?=[;,) ])|\b(rgb|hsl)a?\(/i);
    }
  });

  it('the browser bar colours in theme.ts and index.html match the page background', () => {
    for (const f of ['src/lib/theme.ts', 'index.html']) {
      const text = readFileSync(join(__dirname, '../..', f), 'utf8');
      expect(text, f).toContain(light['--color-background']);
      expect(text, f).toContain(dark['--color-background']);
    }
  });

  for (const [name, theme] of Object.entries({ light, dark })) {
    it(`${name}: every colour pair in use reaches its WCAG 2.2 AA ratio`, () => {
      const low: string[] = [];
      for (const [fgs, bgs, min] of PAIRS) for (const fg of fgs) for (const bg of bgs) {
        const r = ratio(hex(theme[fg], theme), hex(theme[bg], theme));
        if (process.env.CONTRAST_TABLE) console.log(`CT|${name}|${fg}|${hex(theme[fg], theme)}|${bg}|${hex(theme[bg], theme)}|${r.toFixed(2)}|${min}`);
        if (r < min) low.push(`${fg} on ${bg} = ${r.toFixed(2)}, needs ${min}`);
      }
      expect(low).toEqual([]);
    });
  }

  // Phase 04A: tokens come first, the old stylesheet reads them through bridged variables,
  // and the new chrome (header, hero) comes last so its class rules win.
  it('the app imports tokens, then the old stylesheet, then the new layers (chrome, components, home, pages)', () => {
    const main = readFileSync(join(__dirname, '../../src/main.tsx'), 'utf8');
    const order = ["'./design/tokens.css'", "'./styles.css'", "'./design/chrome.css'", "'./design/components.css'", "'./design/home.css'", "'./design/pages.css'", "'./design/v3.css'", "'./design/v4.css'"].map((f) => main.indexOf(f));
    expect(order.every((i) => i >= 0), order.join(',')).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it('the app does not import base.css yet (its element rules would restyle pages rebuilt in later phases)', () => {
    const main = readFileSync(join(__dirname, '../../src/main.tsx'), 'utf8');
    expect(main).not.toMatch(/design\/base\.css/);
  });

  it('the old stylesheet has no colour palette of its own any more', () => {
    const old = readFileSync(join(__dirname, '../../src/styles.css'), 'utf8');
    const rootBlock = old.slice(old.indexOf(':root {'), old.indexOf('}', old.indexOf(':root {')));
    expect(rootBlock).not.toMatch(/#[0-9a-f]{3,6}\b/i);
    expect(old).not.toMatch(/prefers-color-scheme/);
    expect(old).not.toMatch(/data-theme/);
  });

  it('loads only IBM Plex weights 400, 600 and 700 (mono 400/500), and only the Arabic subset of Plex Sans Arabic', () => {
    const main = readFileSync(join(__dirname, '../../src/main.tsx'), 'utf8');
    const fonts = [...main.matchAll(/@fontsource\/([\w-]+)\/([\w-]+)\.css/g)].map((m) => `${m[1]}/${m[2]}`);
    expect(fonts.sort()).toEqual([
      'ibm-plex-mono/latin-400',
      'ibm-plex-mono/latin-500',
      'ibm-plex-sans-arabic/arabic-400',
      'ibm-plex-sans-arabic/arabic-600',
      'ibm-plex-sans-arabic/arabic-700',
      'ibm-plex-sans/latin-400',
      'ibm-plex-sans/latin-600',
      'ibm-plex-sans/latin-700',
    ]);
  });
});
