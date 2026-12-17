import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { buildModel, parseRtm, parseTestCases, TEST_CASE_HEADERS, RTM_HEADERS } from '../../src/data/docutrail';
import { decisionTable, illustrativeReports, riskMatrix } from '../../src/data/portfolio';

const read = (p: string) => readFileSync(new URL(`../../${p}`, import.meta.url), 'utf8');
const tc = parseTestCases(read('src/content/docutrail/test-cases.csv'));
const rtm = parseRtm(read('src/content/docutrail/rtm.csv'));
const model = buildModel(tc, rtm);

describe('DocuTrail CSV parsing', () => {
  it('matches the expected headers exactly', () => {
    expect(TEST_CASE_HEADERS).toHaveLength(11);
    expect(Object.keys(tc[0])).toEqual([...TEST_CASE_HEADERS]);
    expect(Object.keys(rtm[0])).toEqual([...RTM_HEADERS]);
  });

  it('has 52 unique cases and 15 requirements', () => {
    expect(tc).toHaveLength(52);
    expect(model.stats.caseCount).toBe(52);
    expect(model.stats.requirementCount).toBe(15);
  });

  it('keeps quoted multi-line fields intact', () => {
    const multi = tc.filter((r) => r['Test Steps'].includes('\n'));
    expect(multi.length).toBe(28); // cross-checked with Python's csv module
    const c = model.cases.find((x) => x.id === 'TC-021')!;
    expect(c.steps.length).toBeGreaterThan(1);
  });

  it('reads execution from "Pass or Fail" and every case is Not Run', () => {
    expect(new Set(tc.map((r) => r['Pass or Fail']))).toEqual(new Set(['Not Run']));
    expect(model.stats.executedCount).toBe(0);
    expect(model.stats.passRate).toBeNull();
  });

  it('reads priority from the last column', () => {
    const last = TEST_CASE_HEADERS[TEST_CASE_HEADERS.length - 1];
    expect(last).toBe('Priority');
    for (const c of model.cases) expect(['Highest', 'High', 'Medium', 'Low']).toContain(c.priority);
  });

  it('joins Requirement / AC to Requirement ID with no orphans', () => {
    const ids = new Set(model.requirements.map((r) => r.id));
    for (const c of model.cases) expect(ids.has(c.requirementId)).toBe(true);
    for (const r of model.requirements) {
      expect(new Set(r.linkedCaseIds)).toEqual(new Set(r.listedCaseIds));
      expect(r.tcCount).toBe(r.linkedCaseIds.length);
    }
    expect(model.stats.linkedRequirementCount).toBe(15);
  });

  it('treats Covered as design linkage only', () => {
    for (const r of model.requirements) {
      expect(r.coverage).toBe('Covered');
      expect(r.execution).toBe('Not Run');
    }
  });

  it('references only existing IDs in editorial content', () => {
    const caseIds = new Set(model.cases.map((c) => c.id));
    const reqIds = new Set(model.requirements.map((r) => r.id));
    expect(illustrativeReports).toHaveLength(6);
    for (const r of illustrativeReports) {
      expect(reqIds.has(r.requirement)).toBe(true);
      for (const id of r.cases) {
        expect(caseIds.has(id)).toBe(true);
        expect(model.cases.find((c) => c.id === id)!.requirementId).toBe(r.requirement);
      }
    }
    for (const d of decisionTable) for (const id of d.tests) expect(caseIds.has(id)).toBe(true);
    for (const r of riskMatrix) for (const id of r.reqs) expect(reqIds.has(id)).toBe(true);
  });

  it('serves the workbook unchanged', () => {
    const expected = read('src/content/docutrail/DocuTrail-QA-Classic.xlsx.sha256').trim();
    const bytes = readFileSync(new URL('../../public/downloads/DocuTrail-QA-Classic.xlsx', import.meta.url));
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(expected);
  });
});
