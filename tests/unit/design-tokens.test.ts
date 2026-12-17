import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Design tokens (Phase 03, src/design/tokens.css) and how the app loads them (Phase 04A).
 * - Portfolio 3.0 (V3-D-011): one light theme; no dark palette and no theme switch.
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

function hex(v: string, theme: Record<string, string>): string {
  const ref = v.match(/^var\((--[\w-]+)\)$/);
  if (ref) return hex(theme[ref[1]] ?? light[ref[1]], theme);
  expect(v).toMatch(/^#[0-9a-f]{6}$/i);
  return v;
}
function lum(h: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a: string, b: string) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

const texts = ['--color-text', '--color-text-muted', '--color-accent', '--color-accent-hover', '--color-success', '--color-warning', '--color-danger', '--color-info', '--label-fictional-fg'];
const backgrounds = ['--color-bg', '--color-surface', '--color-sunken'];

describe('design tokens', () => {
  it('has one light theme: no dark palette, no theme attribute, no colour-scheme media query', () => {
    expect(css).not.toMatch(/prefers-color-scheme/);
    expect(css).not.toMatch(/data-theme/);
    expect(existsSync(join(__dirname, '../../src/lib/theme.ts'))).toBe(false);
  });

  for (const [name, overrides] of [['light', {}]] as const) {
    const theme = { ...light, ...overrides };
    it(`${name}: text colours reach 4.5:1 on every background`, () => {
      for (const fg of texts) for (const bg of backgrounds) {
        const r = ratio(hex(theme[fg], theme), hex(theme[bg], theme));
        expect(r, `${fg} on ${bg} = ${r.toFixed(2)}`).toBeGreaterThanOrEqual(4.5);
      }
    });
    it(`${name}: buttons and labels reach 4.5:1`, () => {
      const pairs: [string, string][] = [
        ['--color-on-ink', '--color-ink-button'],
        ['--color-on-accent', '--color-accent'],
        ['--color-on-accent', '--color-accent-hover'],
        ['--label-fictional-fg', '--label-fictional-bg'],
        ['--color-text', '--label-notrun-bg'],
        // Phase 04A: soft tints used by the old stylesheet (ID links, badges) and the pressed theme button.
        ['--color-accent', '--color-accent-soft'],
        ['--color-text', '--color-accent-soft'],
        ['--color-danger', '--color-danger-soft'],
        ['--color-text', '--color-danger-soft'],
        ['--color-text', '--label-fictional-bg'],
        ['--color-bg', '--color-text'],
        // Portfolio 3.0: finding text on its tint, QA Lab panel text.
        ['--color-finding', '--color-finding-soft'],
        ['--color-finding', '--color-surface'],
        ['--lab-text', '--lab-bg'],
        ['--lab-muted', '--lab-bg'],
        ['--lab-muted', '--lab-panel'],
        ['--lab-accent', '--lab-panel'],
      ];
      for (const [fg, bg] of pairs) {
        const r = ratio(hex(theme[fg], theme), hex(theme[bg], theme));
        expect(r, `${fg} on ${bg} = ${r.toFixed(2)}`).toBeGreaterThanOrEqual(4.5);
      }
    });
    it(`${name}: control borders and focus reach 3:1`, () => {
      for (const fg of ['--color-border-strong', '--color-focus']) for (const bg of backgrounds) {
        const r = ratio(hex(theme[fg], theme), hex(theme[bg], theme));
        expect(r, `${fg} on ${bg} = ${r.toFixed(2)}`).toBeGreaterThanOrEqual(3);
      }
    });
  }

  // Phase 04A: tokens come first, the old stylesheet reads them through bridged variables,
  // and the new chrome (header, hero) comes last so its class rules win.
  it('the app imports tokens, then the old stylesheet, then the new layers (chrome, components, home, pages)', () => {
    const main = readFileSync(join(__dirname, '../../src/main.tsx'), 'utf8');
    const order = ["'./design/tokens.css'", "'./styles.css'", "'./design/chrome.css'", "'./design/components.css'", "'./design/home.css'", "'./design/pages.css'", "'./design/v3.css'"].map((f) => main.indexOf(f));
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
