/**
 * Full illustrative bug reports, parsed from the unchanged DocuTrail source
 * (bug-reports/illustrative-bug-reports.md). English source text, shown LTR.
 */
import raw from '../content/docutrail/illustrative-bug-reports.md?raw';

export interface FullBugReport {
  id: string;
  titleEn: string;
  titleAr: string;
  fields: Record<string, string>;
  description: string;
  preconditions: string;
  steps: string[];
  expected: string;
  actual: string;
  impact: string;
  evidence: string;
}

const strip = (s: string) => s.replace(/\*\*|\*/g, '').trim();

export function parseBugReports(md: string) {
  const env = strip(md.match(/Standard environment for all reports:\s*(.+)/)?.[1] ?? '');
  const severityGuide = [...md.matchAll(/^\| (Critical|Major|Minor|Trivial) \| (.+) \|$/gm)].map((m) => ({
    level: m[1],
    meaning: m[2].trim(),
  }));
  const blocks = md.split(/^## /m).slice(1).filter((b) => b.startsWith('BUG-'));
  const reports: FullBugReport[] = blocks.map((b) => {
    const [head] = b.split('\n');
    const [left, titleAr = ''] = head.split(' | ');
    const [id, titleEn] = left.split(' — ');
    const fields: Record<string, string> = {};
    for (const m of b.matchAll(/^\| (Severity|Priority|Reproducibility|Linked) \| (.+) \|$/gm)) fields[m[1]] = strip(m[2]);
    const para = (label: string) => strip(b.match(new RegExp(`\\*\\*${label}:\\*\\*\\s*(.+)`))?.[1] ?? '');
    const stepsBlock = b.split('**Steps to Reproduce**')[1]?.split('**Expected Result')[0] ?? '';
    const steps = stepsBlock
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => /^\d+\./.test(s))
      .map((s) => strip(s.replace(/^\d+\.\s*/, '')));
    return {
      id: id.trim(),
      titleEn: titleEn.trim(),
      titleAr: titleAr.trim(),
      fields,
      description: para('Description'),
      preconditions: para('Preconditions'),
      steps,
      expected: para('Expected Result'),
      actual: para('Actual Result'),
      impact: para('Business Impact'),
      evidence: para('Evidence Reference'),
    };
  });
  return { environment: env, severityGuide, reports };
}

export const bugReports = parseBugReports(raw);
