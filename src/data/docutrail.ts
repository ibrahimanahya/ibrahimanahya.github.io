/**
 * DocuTrail data layer.
 *
 * The CSV snapshots are copied unchanged from the DocuTrail QA project
 * (test-cases/test-cases.csv and traceability/rtm.csv). They are parsed with
 * Papa Parse, which keeps quoted multi-line fields intact. Every count shown on
 * the site is derived from these rows; nothing is typed in by hand.
 */
import Papa from 'papaparse';
import testCasesCsv from '../content/docutrail/test-cases.csv?raw';
import rtmCsv from '../content/docutrail/rtm.csv?raw';

/** Headers exactly as they appear in test-cases.csv (and the workbook). */
export const TEST_CASE_HEADERS = [
  'TC ID',
  'Category',
  'Requirement / AC',
  'Test Case',
  'Preconditions / Test Data',
  'Test Steps',
  'Expected Result',
  'Actual Result',
  'Pass or Fail',
  'Bug ID / Notes',
  'Priority',
] as const;

/** Headers exactly as they appear in rtm.csv (and the workbook RTM sheet). */
export const RTM_HEADERS = [
  'Requirement ID',
  'Module',
  'Requirement',
  'Test Case IDs',
  'Test Types',
  'TC Count',
  'Coverage',
  'Execution Status',
] as const;

export type TestCaseRow = Record<(typeof TEST_CASE_HEADERS)[number], string>;
export type RtmRow = Record<(typeof RTM_HEADERS)[number], string>;

export interface TestCase {
  id: string;
  category: string;
  requirementId: string;
  title: string;
  preconditions: string;
  steps: string[];
  expected: string;
  actual: string;
  /** Execution result, read from the "Pass or Fail" column. */
  execution: string;
  notes: string;
  /** Priority, read from the last column. */
  priority: string;
  /** Module, joined from the RTM through Requirement / AC → Requirement ID. */
  module: string;
}

export interface Requirement {
  id: string;
  module: string;
  text: string;
  listedCaseIds: string[];
  testTypes: string;
  tcCount: number;
  /** Design linkage only. "Covered" never means executed. */
  coverage: string;
  execution: string;
  /** Cases found by joining test cases on Requirement / AC. */
  linkedCaseIds: string[];
}

function parse<T>(raw: string, expected: readonly string[]): { rows: T[]; headers: string[] } {
  const result = Papa.parse<T>(raw.replace(/^\uFEFF/, ''), {
    header: true,
    skipEmptyLines: 'greedy',
  });
  if (result.errors.length) {
    throw new Error(`CSV parse error: ${result.errors[0].message} (row ${result.errors[0].row})`);
  }
  const headers = result.meta.fields ?? [];
  const same = headers.length === expected.length && headers.every((h, i) => h === expected[i]);
  if (!same) throw new Error(`Unexpected CSV headers: ${headers.join(' | ')}`);
  return { rows: result.data, headers };
}

export function parseTestCases(raw: string): TestCaseRow[] {
  return parse<TestCaseRow>(raw, TEST_CASE_HEADERS).rows;
}

export function parseRtm(raw: string): RtmRow[] {
  return parse<RtmRow>(raw, RTM_HEADERS).rows;
}

function splitSteps(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s.replace(/^\d+\.\s*/, ''));
}

export function buildModel(tcRows: TestCaseRow[], rtmRows: RtmRow[]) {
  const moduleByReq = new Map(rtmRows.map((r) => [r['Requirement ID'], r['Module']]));
  const cases: TestCase[] = tcRows.map((r) => ({
    id: r['TC ID'].trim(),
    category: r['Category'].trim(),
    requirementId: r['Requirement / AC'].trim(),
    title: r['Test Case'],
    preconditions: r['Preconditions / Test Data'],
    steps: splitSteps(r['Test Steps']),
    expected: r['Expected Result'],
    actual: r['Actual Result'],
    execution: r['Pass or Fail'].trim(),
    notes: r['Bug ID / Notes'],
    priority: r['Priority'].trim(),
    module: moduleByReq.get(r['Requirement / AC'].trim()) ?? 'Unlinked',
  }));

  const requirements: Requirement[] = rtmRows.map((r) => {
    const id = r['Requirement ID'].trim();
    return {
      id,
      module: r['Module'],
      text: r['Requirement'],
      listedCaseIds: r['Test Case IDs'].split(',').map((s) => s.trim()).filter(Boolean),
      testTypes: r['Test Types'],
      tcCount: Number(r['TC Count']),
      coverage: r['Coverage'],
      execution: r['Execution Status'],
      linkedCaseIds: cases.filter((c) => c.requirementId === id).map((c) => c.id),
    };
  });

  const executed = cases.filter((c) => c.execution === 'Pass' || c.execution === 'Fail');
  const stats = {
    caseCount: new Set(cases.map((c) => c.id)).size,
    requirementCount: requirements.length,
    columnCount: TEST_CASE_HEADERS.length,
    linkedRequirementCount: requirements.filter((r) => r.linkedCaseIds.length > 0).length,
    executedCount: executed.length,
    notRunCount: cases.filter((c) => c.execution === 'Not Run').length,
    passCount: cases.filter((c) => c.execution === 'Pass').length,
    failCount: cases.filter((c) => c.execution === 'Fail').length,
    /** Never computed when nothing ran. */
    passRate: executed.length ? cases.filter((c) => c.execution === 'Pass').length / executed.length : null,
  };

  const unique = <T,>(xs: T[]) => [...new Set(xs)];
  const priorityOrder = ['Highest', 'High', 'Medium', 'Low'];
  const facets = {
    modules: unique(cases.map((c) => c.module)).sort(),
    categories: unique(cases.map((c) => c.category)),
    priorities: unique(cases.map((c) => c.priority)).sort(
      (a, b) => priorityOrder.indexOf(a) - priorityOrder.indexOf(b),
    ),
  };

  return { cases, requirements, stats, facets };
}

export const docutrail = buildModel(parseTestCases(testCasesCsv), parseRtm(rtmCsv));

export function findCase(id: string) {
  return docutrail.cases.find((c) => c.id.toLowerCase() === id.toLowerCase());
}
export function findRequirement(id: string) {
  return docutrail.requirements.find((r) => r.id.toLowerCase() === id.toLowerCase());
}
