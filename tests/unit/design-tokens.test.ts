import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Phase 03 design tokens (src/design/tokens.css).
 * - The dark palette is declared twice (system preference and explicit choice); both must match.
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
const darkMedia = block(":root:not([data-theme='light'])");
const darkExplicit = block(":root[data-theme='dark']");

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
  it('dark palette is identical for system preference and explicit choice', () => {
    const strip = (o: Record<string, string>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.toLowerCase()]));
    expect(strip(darkExplicit)).toEqual(strip(darkMedia));
  });

  for (const [name, overrides] of [['light', {}], ['dark', darkExplicit]] as const) {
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

  it('the app does not import the new design layer yet (Phase 03 must not restyle live pages)', () => {
    const main = readFileSync(join(__dirname, '../../src/main.tsx'), 'utf8');
    expect(main).not.toMatch(/design\/(tokens|base)\.css/);
  });
});
