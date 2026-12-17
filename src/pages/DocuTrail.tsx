import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import type { ReactNode } from 'react';
import { Badge, CaseFields, CaseLink, Code, ExecutionBadge, RequirementLink, TestExplorer, TestPanel } from '../components/Cases';
import { docutrail, findCase, findRequirement } from '../data/docutrail';
import { DOCUTRAIL, assets, caseStudy, decisionTable, docutrailText as T, illustrativeReports, pages, riskMatrix, ui } from '../data/portfolio';
import { NotFound } from './NotFound';
import { bugReports } from '../data/bugReports';

function Stats() {
  const { t } = useLang();
  const s = docutrail.stats;
  return (
    <section className="dt-section" aria-labelledby="dt-stats-title">
      <h2 id="dt-stats-title">{t(T.statsTitle)}</h2>
      <dl className="dt-stats" data-testid="docutrail-stats">
        <div>
          <dt>{t(T.stats.cases)}</dt>
          <dd>
            <strong data-stat="cases">{s.caseCount}</strong>
          </dd>
        </div>
        <div>
          <dt>{t(T.stats.requirements)}</dt>
          <dd>
            <strong data-stat="requirements">{s.requirementCount}</strong>
          </dd>
        </div>
        <div>
          <dt>
            {t(T.stats.linked)}
            <span className="dt-stat-note">{t(T.stats.linkedNote)}</span>
          </dt>
          <dd>
            <strong data-stat="linked">
              {s.linkedRequirementCount} / {s.requirementCount}
            </strong>
          </dd>
        </div>
        <div>
          <dt>
            {t(T.stats.executed)}
            <span className="dt-stat-note">{t(T.stats.executedNote)}</span>
          </dt>
          <dd>
            <strong data-stat="executed">{s.executedCount}</strong>
          </dd>
        </div>
      </dl>
    </section>
  );
}

/** "You are here" trail for every DocuTrail page (B-27): QA Lab / DocuTrail / … / this page. */
function Trail({ items, current }: { items: { to: string; label: string }[]; current: ReactNode }) {
  const { t, href } = useLang();
  const all = [{ to: 'lab', label: t(pages.lab.title) }, ...items];
  return (
    <nav className="crumbs" aria-label={t(caseStudy.youAreHere)}>
      <ol>
        {all.map((x) => (
          <li key={x.to}>
            <Link to={href(x.to)}>{x.label}</Link>
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

const DT_ITEM = { to: DOCUTRAIL, label: 'DocuTrail' };

/** Page head for the DocuTrail pages: trail, label, h1, optional intro. */
function DtHead({ trail, current, label, title, intro }: { trail: { to: string; label: string }[]; current: ReactNode; label: ReactNode; title: ReactNode; intro?: ReactNode }) {
  return (
    <header className="dt-head">
      <Trail items={trail} current={current} />
      <p className="cs-meta">{label}</p>
      <h1>{title}</h1>
      {intro}
    </header>
  );
}

function Why() {
  const { t } = useLang();
  const c = T.why.columns;
  return (
    <section id="why" className="dt-section" aria-labelledby="why-title">
      <h2 id="why-title">{t(T.tabs.why)}</h2>
      <p>{t(T.why.intro)}</p>
      <h3>{t(T.why.techniquesTitle)}</h3>
      <dl className="technique-list">
        {T.techniques.map((x, i) => (
          <div key={i}>
            <dt>{t(x.name)}</dt>
            <dd>{t(x.use)}</dd>
          </div>
        ))}
      </dl>
      <h3>{t(T.why.risksTitle)}</h3>
      <div className="table-wrap" tabIndex={0} role="region" aria-label={t(T.why.risksTitle)}>
        <table>
          <thead>
            <tr>
              <th scope="col">{t(c.risk)}</th>
              <th scope="col">{t(c.reqs)}</th>
              <th scope="col">{t(c.impact)}</th>
              <th scope="col">{t(c.likelihood)}</th>
              <th scope="col">{t(c.score)}</th>
              <th scope="col">{t(c.mitigation)}</th>
            </tr>
          </thead>
          <tbody>
            {[...riskMatrix]
              .sort((a, b) => b.impact * b.likelihood - a.impact * a.likelihood)
              .map((r, i) => (
                <tr key={i}>
                  <th scope="row">{t(r.risk)}</th>
                  <td>
                    <span className="id-group">
                      {r.reqs.map((id) => (
                        <RequirementLink key={id} id={id} />
                      ))}
                    </span>
                  </td>
                  <td>{r.impact}</td>
                  <td>{r.likelihood}</td>
                  <td>
                    <strong>{r.impact * r.likelihood}</strong>
                  </td>
                  <td>{t(r.mitigation)}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <h3>{t(T.why.decisionTitle)}</h3>
      <div className="table-wrap" tabIndex={0} role="region" aria-label={t(T.why.decisionTitle)}>
        <table>
          <thead>
            <tr>
              <th scope="col">{t(c.rule)}</th>
              <th scope="col">{t(c.condition)}</th>
              <th scope="col">{t(c.input)}</th>
              <th scope="col">{t(c.decision)}</th>
              <th scope="col">{t(c.tests)}</th>
            </tr>
          </thead>
          <tbody>
            {decisionTable.map((d) => (
              <tr key={d.rule}>
                <th scope="row">
                  <Code>{d.rule}</Code>
                </th>
                <td>{t(d.condition)}</td>
                <td>{t(d.input)}</td>
                <td>{t(d.decision)}</td>
                <td>
                  <span className="id-group">
                    {d.tests.map((id) => (
                      <CaseLink key={id} id={id} />
                    ))}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Requirements() {
  const { t, v } = useLang();
  return (
    <section className="dt-section" aria-label={t(T.tabs.requirements)}>
      <ul className="req-list">
        {docutrail.requirements.map((r) => (
          <li key={r.id} className="card req-card" data-req-id={r.id}>
            <div className="req-head">
              <RequirementLink id={r.id} />
              <span className="muted">{v(r.module)}</span>
            </div>
            <p lang="en" dir="ltr" className="source-inline">
              {r.text}
            </p>
            <dl className="meta-grid">
              <div>
                <dt>{t(T.requirements.linkage)}</dt>
                <dd>
                  <span className="id-group">
                    {r.linkedCaseIds.map((id) => (
                      <CaseLink key={id} id={id} />
                    ))}
                  </span>
                </dd>
              </div>
              <div>
                <dt>{t(ui.fields.execution)}</dt>
                <dd>
                  <ExecutionBadge value={r.execution} />
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Reports() {
  const { t, href, v } = useLang();
  return (
    <section id="reports" className="dt-section" aria-label={t(T.tabs.reports)}>
      <ul className="report-grid">
        {illustrativeReports.map((r) => (
          <li key={r.id} className="card report-card card-link" data-report-id={r.id}>
            <div className="report-head">
              <Code>{r.id}</Code>
              <Badge kind="illustrative">{t(ui.status.illustrative)}</Badge>
            </div>
            <h3>
              <Link to={href(`${DOCUTRAIL}/reports/${r.id}`)}>{t(r.title)}</Link>
            </h3>
            <p className="muted small">
              {t(ui.fields.severity)}: {v(r.severity)} · {t(ui.fields.priority)}: {v(r.priority)}
            </p>
            <p className="small">
              {t(ui.fields.linkedCases)}:{' '}
              <span className="id-group">
                {r.cases.map((id) => (
                  <CaseLink key={id} id={id} />
                ))}
              </span>
            </p>
          </li>
        ))}
      </ul>
      <div className="card template-card" id="bug-template" data-testid="bug-template">
        <div className="subhead">
          <h3>{t(T.bugTemplate.title)}</h3>
          <Badge kind="template">{t(ui.status.template)}</Badge>
        </div>
        <p>{t(T.bugTemplate.intro)}</p>
        <ol className="template-fields">
          {T.bugTemplate.fields.map((f, i) => (
            <li key={i}>
              <strong>{t(f.name)}</strong> <span className="muted">· {t(f.hint)}</span>
            </li>
          ))}
        </ol>
        <h4>{t(T.bugTemplate.severityTitle)}</h4>
        <dl className="meta-grid">
          {bugReports.severityGuide.map((g) => (
            <div key={g.level}>
              <dt>{v(g.level)}</dt>
              <dd lang="en" dir="ltr" className="source-inline small">
                {g.meaning}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="card template-card">
        <div className="subhead">
          <h3>{t(T.summaryTemplate.title)}</h3>
          <Badge kind="template">{t(ui.status.template)}</Badge>
        </div>
        <p>{t(T.summaryTemplate.body)}</p>
      </div>
    </section>
  );
}

function Files() {
  const { t } = useLang();
  return (
    <section id="files" className="dt-section" aria-labelledby="files-title">
      <h2 id="files-title">{t(T.tabs.files)}</h2>
      <p>
        <a href={assets.workbook.path} download={assets.workbook.fileName} className="button button-primary" data-testid="workbook-download">
          {t(T.downloads.workbook)}
        </a>
      </p>
      <p className="muted">{t(T.downloads.workbookNote)}</p>
    </section>
  );
}

/**
 * DocuTrail overview (Phase 06B, IA §11) at /lab/docutrail/: what and why, the limits (always
 * visible), numbers from the CSV, why these cases, a sample case, links to the three pages that
 * hold the explorer, the requirements and the reports, and the workbook.
 */
export function DocuTrailPage() {
  const { t, fmt, href } = useLang();
  const s = docutrail.stats;
  const inside = [
    { to: `${DOCUTRAIL}/cases`, title: T.tabs.explorer, text: fmt(T.inside.cases, { n: s.caseCount }), id: 'cases' },
    { to: `${DOCUTRAIL}/requirements`, title: T.tabs.requirements, text: fmt(T.inside.requirements, { n: s.requirementCount }), id: 'requirements' },
    { to: `${DOCUTRAIL}/reports`, title: T.tabs.reports, text: fmt(T.inside.reports, { n: illustrativeReports.length }), id: 'reports' },
  ];
  return (
    <article className="container dt" data-testid="docutrail">
      <DtHead
        trail={[]}
        current="DocuTrail"
        label={<span className="label label-fictional">{t(ui.status.fictional)}</span>}
        title={t(T.title)}
        intro={
          <>
            <p className="page-intro">{t(T.tagline)}</p>
            <p className="dt-limits" role="note" data-testid="docutrail-limits">
              {t(T.disclaimer)}
            </p>
          </>
        }
      />
      <section className="dt-section" aria-labelledby="dt-inside-title">
        <h2 id="dt-inside-title">{t(T.inside.title)}</h2>
        <ul className="dt-inside" data-testid="docutrail-inside">
          {inside.map((x) => (
            <li key={x.id}>
              <Link to={href(x.to)} className="arrow dt-link" data-inside={x.id}>
                {t(x.title)}
              </Link>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <Stats />
      <Why />
      <TestPanel caseId="TC-021" />
      <Files />
    </article>
  );
}

/** Test case explorer page (IA §8: was /work/docutrail/#explorer). Filters live in the query string. */
export function CasesPage() {
  const { t } = useLang();
  return (
    <div className="container dt" data-testid="cases-page">
      <DtHead
        trail={[DT_ITEM]}
        current={t(T.tabs.explorer)}
        label={<span className="label label-fictional">{t(ui.status.fictional)}</span>}
        title={t(T.tabs.explorer)}
        intro={<p className="dt-limits">{t(ui.panel.note)}</p>}
      />
      <section className="dt-section" aria-label={t(T.tabs.explorer)} id="explorer">
        <TestExplorer />
      </section>
    </div>
  );
}

/** Requirements and traceability page (IA §8: was /work/docutrail/#requirements). */
export function RequirementsPage() {
  const { t } = useLang();
  return (
    <div className="container dt" data-testid="requirements-page">
      <DtHead
        trail={[DT_ITEM]}
        current={t(T.tabs.requirements)}
        label={<span className="label label-fictional">{t(ui.status.fictional)}</span>}
        title={t(T.tabs.requirements)}
        intro={<p className="page-intro">{t(T.requirements.intro)}</p>}
      />
      <Requirements />
    </div>
  );
}

/** Illustrative reports, templates and files (IA §8: was #reports, #bug-template and #files). */
export function ReportsPage() {
  const { t } = useLang();
  return (
    <div className="container dt" data-testid="reports-page">
      <DtHead
        trail={[DT_ITEM]}
        current={t(T.tabs.reports)}
        label={<span className="label label-illustrative">{t(ui.status.illustrative)}</span>}
        title={t(T.tabs.reports)}
        intro={<p className="page-intro">{t(T.reports.intro)}</p>}
      />
      <Reports />
      <Files />
    </div>
  );
}

export function CasePage({ id }: { id: string }) {
  const { t, href } = useLang();
  const c = findCase(id);
  if (!c) return <NotFound />;
  const reports = illustrativeReports.filter((r) => r.cases.includes(c.id));
  return (
    <article className="container dt dt-detail" data-testid="case-page">
      <Trail items={[DT_ITEM, { to: `${DOCUTRAIL}/cases`, label: t(T.tabs.explorer) }]} current={<Code>{c.id}</Code>} />
      <header className="dt-head">
        <p className="cs-meta">
          <span className="label label-fictional">{t(ui.status.fictional)}</span>
          <ExecutionBadge value={c.execution} />
        </p>
        <h1 className="case-h1">
          <Code>{c.id}</Code> <span lang="en" dir="ltr">{c.title}</span>
        </h1>
        <p className="dt-limits" role="note">
          {t(ui.panel.note)}
        </p>
      </header>
      <CaseFields c={c} />
      {reports.length > 0 && (
        <p className="dt-related">
          {t(T.tabs.reports)}:{' '}
          {reports.map((r) => (
            <Link key={r.id} to={href(`${DOCUTRAIL}/reports/${r.id}`)} className="id-link" dir="ltr">
              {r.id}
            </Link>
          ))}
        </p>
      )}
    </article>
  );
}

export function RequirementPage({ id }: { id: string }) {
  const { t, v } = useLang();
  const r = findRequirement(id);
  if (!r) return <NotFound />;
  const cases = r.linkedCaseIds.map((cid) => findCase(cid)!);
  return (
    <div className="container page narrow">
      <Trail items={[DT_ITEM, { to: `${DOCUTRAIL}/requirements`, label: t(T.tabs.requirements) }]} current={<Code>{r.id}</Code>} />
      <p className="dt-module">{v(r.module)}</p>
      <h1>
        <Code>{r.id}</Code>
      </h1>
      <p lang="en" dir="ltr" className="lead">
        {r.text}
      </p>
      <dl className="meta-grid">
        <div>
          <dt>{t(ui.fields.coverage)}</dt>
          <dd>{v(r.coverage)}</dd>
        </div>
        <div>
          <dt>{t(ui.fields.execution)}</dt>
          <dd>
            <ExecutionBadge value={r.execution} />
          </dd>
        </div>
      </dl>
      <h2>{t(ui.fields.linkedCases)}</h2>
      <ul className="linked-cases" data-testid="linked-cases">
        {cases.map((c) => (
          <li key={c.id} className="card">
            <CaseLink id={c.id} /> <span lang="en" dir="ltr">{c.title}</span>
            <span className="muted small"> · {v(c.category)} · {v(c.priority)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ReportPage({ id }: { id: string }) {
  const { t, v, lang } = useLang();
  const r = illustrativeReports.find((x) => x.id.toLowerCase() === id.toLowerCase());
  const full = bugReports.reports.find((x) => x.id.toLowerCase() === id.toLowerCase());
  if (!r || !full) return <NotFound />;
  const P = T.reportPage;
  return (
    <div className="container page narrow">
      <Trail items={[DT_ITEM, { to: `${DOCUTRAIL}/reports`, label: t(T.tabs.reports) }]} current={<Code>{r.id}</Code>} />
      <div className="subhead">
        <Code>{r.id}</Code>
        <Badge kind="illustrative">{t(ui.status.illustrative)}</Badge>
      </div>
      <h1>{lang === 'ar' ? full.titleAr : full.titleEn}</h1>
      <p className="muted" lang={lang === 'ar' ? 'en' : 'ar'} dir={lang === 'ar' ? 'ltr' : 'rtl'}>
        {lang === 'ar' ? full.titleEn : full.titleAr}
      </p>
      <p className="notice" role="note">
        {t(T.reports.intro)}
      </p>
      <dl className="meta-grid">
        <div>
          <dt>{t(ui.fields.severity)}</dt>
          <dd>{v(r.severity)}</dd>
        </div>
        <div>
          <dt>{t(ui.fields.priority)}</dt>
          <dd>{v(r.priority)}</dd>
        </div>
        <div>
          <dt>{t(ui.fields.requirement)}</dt>
          <dd>
            <RequirementLink id={r.requirement} />
          </dd>
        </div>
        <div>
          <dt>{t(ui.fields.linkedCases)}</dt>
          <dd>
            <span className="id-group">
              {r.cases.map((cid) => (
                <CaseLink key={cid} id={cid} />
              ))}
            </span>
          </dd>
        </div>
      </dl>
      <p className="muted small">{t(P.sourceNote)}</p>
      <div className="source-text report-full" lang="en" dir="ltr" data-testid="full-report">
        <section>
          <h4>{t(ui.fields.severity)}</h4>
          <p>{full.fields.Severity}</p>
          <h4>{t(ui.fields.priority)}</h4>
          <p>{full.fields.Priority}</p>
          <h4>{t(P.reproducibility)}</h4>
          <p>{full.fields.Reproducibility}</p>
          <h4>{t(P.environment)}</h4>
          <p>{bugReports.environment}</p>
        </section>
        <section>
          <h4>{t(P.description)}</h4>
          <p>{full.description}</p>
        </section>
        <section>
          <h4>{t(P.preconditions)}</h4>
          <p>{full.preconditions}</p>
        </section>
        <section>
          <h4>{t(P.steps)}</h4>
          <ol className="steps">
            {full.steps.map((st, i) => (
              <li key={i}>{st}</li>
            ))}
          </ol>
        </section>
        <section>
          <h4>{t(ui.fields.expected)}</h4>
          <p>{full.expected}</p>
        </section>
        <section>
          <h4 className="fail-head">{t(ui.fields.actual)}</h4>
          <p>{full.actual}</p>
        </section>
        <section>
          <h4>{t(P.impact)}</h4>
          <p>{full.impact}</p>
        </section>
        <section>
          <h4>{t(P.evidence)}</h4>
          <p className="muted">{full.evidence}</p>
        </section>
      </div>
    </div>
  );
}
