import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { parseBugReports } from '../../src/data/bugReports';
import { illustrativeReports } from '../../src/data/portfolio';

const md = readFileSync(new URL('../../src/content/docutrail/illustrative-bug-reports.md', import.meta.url), 'utf8');
const parsed = parseBugReports(md);

describe('illustrative bug reports', () => {
  it('parses all six reports with every section', () => {
    expect(parsed.reports.map((r) => r.id)).toEqual(['BUG-001', 'BUG-002', 'BUG-003', 'BUG-004', 'BUG-005', 'BUG-006']);
    for (const r of parsed.reports) {
      for (const k of ['description', 'preconditions', 'expected', 'actual', 'impact', 'evidence'] as const) expect(r[k], `${r.id} ${k}`).not.toBe('');
      expect(r.steps.length, r.id).toBeGreaterThan(0);
      expect(Object.keys(r.fields)).toEqual(['Severity', 'Priority', 'Reproducibility', 'Linked']);
      expect(r.titleAr).not.toBe('');
    }
    expect(parsed.environment).toContain('Staging');
    expect(parsed.severityGuide.map((s) => s.level)).toEqual(['Critical', 'Major', 'Minor', 'Trivial']);
  });

  it('matches the linked cases used on the site', () => {
    for (const r of parsed.reports) {
      const site = illustrativeReports.find((x) => x.id === r.id)!;
      for (const id of site.cases) expect(r.fields.Linked).toContain(id);
      expect(r.fields.Linked).toContain(site.requirement);
    }
  });
});
