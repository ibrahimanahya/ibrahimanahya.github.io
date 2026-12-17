import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { Badge, CaseFields, CaseLink, Code, ExecutionBadge, RequirementLink, TestExplorer } from '../components/Cases';
import { docutrail, findCase, findRequirement } from '../data/docutrail';
import { assets, decisionTable, docutrailText as T, illustrativeReports, riskMatrix, ui } from '../data/portfolio';
import { NotFound } from './NotFound';
import { bugReports } from '../data/bugReports';

function Stats() {
  const { t } = useLang();
  const s = docutrail.stats;
  return (
    <ul className="stat-grid" data-testid="docutrail-stats">
      <li className="card">
        <strong data-stat="cases">{s.caseCount}</strong>
        <span>{t(T.stats.cases)}</span>
      </li>
      <li className="card">
        <strong data-stat="requirements">{s.requirementCount}</strong>
        <span>{t(T.stats.requirements)}</span>
      </li>
      <li className="card">
        <strong data-stat="linked">
          {s.linkedRequirementCount} / {s.requirementCount}
        </strong>
        <span>{t(T.stats.linked)}</span>
        <span className="muted small">{t(T.stats.linkedNote)}</span>
      </li>
      <li className="card">
        <strong data-stat="executed">{s.executedCount}</strong>
        <span>{t(T.stats.executed)}</span>
        <span className="muted small">{t(T.stats.executedNote)}</span>
      </li>
    </ul>
  );
}

function Why() {
  const { t } = useLang();
  const c = T.why.columns;
  return (
    <section id="why" className="section-block" aria-labelledby="why-title">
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
    <section id="requirements" className="section-block" aria-labelledby="req-title">
      <h2 id="req-title">{t(T.tabs.requirements)}</h2>
      <p>{t(T.requirements.intro)}</p>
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
    <section id="reports" className="section-block" aria-labelledby="reports-title">
      <div className="subhead">
        <h2 id="reports-title">{t(T.tabs.reports)}</h2>
        <Badge kind="illustrative">{t(ui.status.illustrative)}</Badge>
      </div>
      <p>{t(T.reports.intro)}</p>
      <ul className="report-grid">
        {illustrativeReports.map((r) => (
          <li key={r.id} className="card report-card card-link" data-report-id={r.id}>
            <div className="report-head">
              <Code>{r.id}</Code>
              <Badge kind="illustrative">{t(ui.status.illustrative)}</Badge>
            </div>
            <h3>
              <Link to={href(`work/docutrail/reports/${r.id}`)}>{t(r.title)}</Link>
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
    <section id="files" className="section-block" aria-labelledby="files-title">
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

export function DocuTrailPage() {
  const { t, href } = useLang();
  const tabs = ['why', 'explorer', 'requirements', 'reports', 'files'] as const;
  return (
    <div className="container page">
      <p>
        <Link to={href('#work')} className="text-link back-link">
          {t(ui.backToWork)}
        </Link>
      </p>
      <div className="subhead">
        <h1>{t(T.title)}</h1>
        <Badge kind="fictional">{t(ui.status.fictional)}</Badge>
      </div>
      <p className="lead">{t(T.tagline)}</p>
      <p className="notice" role="note">
        {t(T.disclaimer)}
      </p>
      <Stats />
      <nav className="subnav" aria-label="DocuTrail">
        <ul>
          {tabs.map((k) => (
            <li key={k}>
              <a href={`#${k}`}>{t(T.tabs[k])}</a>
            </li>
          ))}
        </ul>
      </nav>
      <Why />
      <section id="explorer" className="section-block" aria-labelledby="explorer-title">
        <h2 id="explorer-title">{t(T.tabs.explorer)}</h2>
        <TestExplorer />
      </section>
      <Requirements />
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
    <div className="container page narrow">
      <p>
        <Link to={href('work/docutrail#explorer')} className="text-link back-link">
          {t(ui.backToDocutrail)}
        </Link>
      </p>
      <p className="eyebrow">{t(T.title)}</p>
      <h1 className="case-h1">
        <Code>{c.id}</Code> <span lang="en" dir="ltr">{c.title}</span>
      </h1>
      <p className="notice" role="note">
        {t(ui.panel.note)}
      </p>
      <CaseFields c={c} />
      {reports.length > 0 && (
        <p>
          {t(T.tabs.reports)}:{' '}
          {reports.map((r) => (
            <Link key={r.id} to={href(`work/docutrail/reports/${r.id}`)} className="id-link" dir="ltr">
              {r.id}
            </Link>
          ))}
        </p>
      )}
    </div>
  );
}

export function RequirementPage({ id }: { id: string }) {
  const { t, v, href } = useLang();
  const r = findRequirement(id);
  if (!r) return <NotFound />;
  const cases = r.linkedCaseIds.map((cid) => findCase(cid)!);
  return (
    <div className="container page narrow">
      <p>
        <Link to={href('work/docutrail#requirements')} className="text-link back-link">
          {t(ui.backToDocutrail)}
        </Link>
      </p>
      <p className="eyebrow">
        {t(T.title)} · {v(r.module)}
      </p>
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
  const { t, v, href, lang } = useLang();
  const r = illustrativeReports.find((x) => x.id.toLowerCase() === id.toLowerCase());
  const full = bugReports.reports.find((x) => x.id.toLowerCase() === id.toLowerCase());
  if (!r || !full) return <NotFound />;
  const P = T.reportPage;
  return (
    <div className="container page narrow">
      <p>
        <Link to={href('work/docutrail#reports')} className="text-link back-link">
          {t(ui.backToDocutrail)}
        </Link>
      </p>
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
