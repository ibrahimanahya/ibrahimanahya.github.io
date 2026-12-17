import { useId, useMemo, useState } from 'react';
import { Link, useRouter } from '../lib/router';
import { useLang } from '../lib/i18n';
import { docutrail, type TestCase } from '../data/docutrail';
import { DOCUTRAIL, docutrailText, ui } from '../data/portfolio';

/**
 * Status and honesty labels. Since Phase 06C they use the design-system label (text first,
 * small square marker, no pills) instead of the old rounded badge.
 */
export function Badge({ kind, children }: { kind: 'notrun' | 'illustrative' | 'template' | 'fictional' | 'anon' | 'priority' | 'neutral' | 'fail'; children: React.ReactNode }) {
  return <span className={`label label-${kind === 'priority' ? 'neutral' : kind}`}>{children}</span>;
}

export function ExecutionBadge({ value }: { value: string }) {
  const { v } = useLang();
  const kind = value === 'Fail' ? 'fail' : value === 'Not Run' ? 'notrun' : 'neutral';
  return <Badge kind={kind}>{v(value)}</Badge>;
}

/** Code-like identifiers always render left-to-right, even in Arabic. */
export function Code({ children }: { children: React.ReactNode }) {
  return (
    <bdi className="code" dir="ltr">
      {children}
    </bdi>
  );
}

export function CaseLink({ id }: { id: string }) {
  const { href } = useLang();
  return (
    <Link to={href(`${DOCUTRAIL}/cases/${id}`)} className="id-link" dir="ltr">
      {id}
    </Link>
  );
}

export function RequirementLink({ id }: { id: string }) {
  const { href } = useLang();
  return (
    <Link to={href(`${DOCUTRAIL}/requirements/${id}`)} className="id-link" dir="ltr">
      {id}
    </Link>
  );
}

/** Field list for one case. Test data stays in English (source language) and LTR. */
export function CaseFields({ c, compact = false, level = 3 }: { c: TestCase; compact?: boolean; level?: 2 | 3 }) {
  const { t, v } = useLang();
  // Field headings follow the page outline (h2 on the case page, h3 under a section or row heading).
  const H = `h${level}` as 'h2' | 'h3';
  return (
    <div className="case-fields">
      <dl className="meta-grid">
        <div>
          <dt>{t(ui.fields.requirement)}</dt>
          <dd>
            <RequirementLink id={c.requirementId} />
          </dd>
        </div>
        <div>
          <dt>{t(ui.fields.module)}</dt>
          <dd>{v(c.module)}</dd>
        </div>
        <div>
          <dt>{t(ui.fields.category)}</dt>
          <dd>{v(c.category)}</dd>
        </div>
        <div>
          <dt>{t(ui.fields.priority)}</dt>
          <dd>{v(c.priority)}</dd>
        </div>
        <div>
          <dt>{t(ui.fields.execution)}</dt>
          <dd>
            <ExecutionBadge value={c.execution} />
          </dd>
        </div>
      </dl>
      <div className="source-text" lang="en" dir="ltr">
        {!compact && (
          <section>
            <H>{t(ui.fields.preconditions)}</H>
            <p className="prewrap">{c.preconditions}</p>
          </section>
        )}
        <section>
          <H>{t(ui.fields.steps)}</H>
          <ol className="steps">
            {c.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </section>
        <section>
          <H>{t(ui.fields.expected)}</H>
          <p>{c.expected}</p>
        </section>
        {!compact && (
          <section className="execution-fields">
            <H>{t(ui.fields.actual)}</H>
            <p className="muted">{c.actual || t(ui.fields.empty)}</p>
            <H>{t(ui.fields.notes)}</H>
            <p className="muted">{c.notes || t(ui.fields.empty)}</p>
          </section>
        )}
      </div>
    </div>
  );
}

/** Sample case on the DocuTrail overview (IA §11, B-23): one real design example, clearly Not Run. */
export function TestPanel({ caseId }: { caseId: string }) {
  const { t, href } = useLang();
  const c = docutrail.cases.find((x) => x.id === caseId);
  if (!c) return null;
  return (
    <section className="dt-section dt-sample" aria-labelledby="dt-sample-title" data-testid="sample-case">
      <h2 id="dt-sample-title">{t(docutrailText.sample.title)}</h2>
      <p className="dt-sample-id">
        <Code>{c.id}</Code>{' '}
        <span lang="en" dir="ltr">
          {c.title}
        </span>
      </p>
      <CaseFields c={c} compact />
      <p className="dt-note">{t(ui.panel.note)}</p>
      <Link to={href(`${DOCUTRAIL}/cases/${c.id}`)} className="arrow dt-link">
        {t(docutrailText.sample.open)}
      </Link>
    </section>
  );
}

function CaseRow({ c, open, onToggle }: { c: TestCase; open: boolean; onToggle: () => void }) {
  const { t, v, href } = useLang();
  const regionId = useId();
  return (
    <li className={`case-row${open ? ' is-open' : ''}`} data-testid="case-row" data-case-id={c.id}>
      <h2 className="case-row-head">
        <button type="button" aria-expanded={open} aria-controls={regionId} onClick={onToggle} className="case-toggle">
          <Code>{c.id}</Code>
          <span className="case-title" lang="en" dir="ltr">
            {c.title}
          </span>
          <span className="case-tags">
            {v(c.category)} · <span className={`case-priority case-priority-${c.priority.toLowerCase()}`}>{v(c.priority)}</span>
          </span>
          <span className="case-marker" aria-hidden="true" />
        </button>
      </h2>
      <div id={regionId} role="region" aria-label={c.id} hidden={!open} className="case-body">
        {open && (
          <>
            <CaseFields c={c} />
            <Link to={href(`${DOCUTRAIL}/cases/${c.id}`)} className="arrow dt-link">
              {t(docutrailText.explorer.permalink)}
            </Link>
          </>
        )}
      </div>
    </li>
  );
}

export function TestExplorer() {
  const { t, v, fmt } = useLang();
  const { route, navigate } = useRouter();
  const q = route.search.get('q') ?? '';
  const moduleF = route.search.get('module') ?? '';
  const category = route.search.get('category') ?? '';
  const priority = route.search.get('priority') ?? '';
  const [openId, setOpenId] = useState<string | null>(null);
  const ids = { q: useId(), m: useId(), c: useId(), p: useId(), status: useId() };

  const setParam = (key: string, value: string) => {
    const params = new URLSearchParams(route.search);
    if (value) params.set(key, value);
    else params.delete(key);
    const qs = params.toString();
    navigate(`${window.location.pathname}${qs ? `?${qs}` : ''}`, { replace: true, keepScroll: true });
  };

  const reset = () => navigate(window.location.pathname, { replace: true, keepScroll: true });

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return docutrail.cases.filter((c) => {
      if (moduleF && c.module !== moduleF) return false;
      if (category && c.category !== category) return false;
      if (priority && c.priority !== priority) return false;
      if (!needle) return true;
      return [c.id, c.title, c.preconditions, c.steps.join(' '), c.expected, c.requirementId, c.module]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }, [q, moduleF, category, priority]);

  const total = docutrail.cases.length;
  const filtered = Boolean(q || moduleF || category || priority);

  return (
    <div className="explorer">
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="field field-search">
          <label htmlFor={ids.q}>{t(docutrailText.explorer.search)}</label>
          <input
            id={ids.q}
            type="search"
            value={q}
            placeholder={t(docutrailText.explorer.searchPlaceholder)}
            onChange={(e) => setParam('q', e.target.value)}
            autoComplete="off"
          />
        </div>
        <div className="field">
          <label htmlFor={ids.m}>{t(docutrailText.explorer.module)}</label>
          <select id={ids.m} value={moduleF} onChange={(e) => setParam('module', e.target.value)}>
            <option value="">{t(docutrailText.explorer.all)}</option>
            {docutrail.facets.modules.map((m) => (
              <option key={m} value={m}>
                {v(m)}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor={ids.c}>{t(docutrailText.explorer.category)}</label>
          <select id={ids.c} value={category} onChange={(e) => setParam('category', e.target.value)}>
            <option value="">{t(docutrailText.explorer.all)}</option>
            {docutrail.facets.categories.map((m) => (
              <option key={m} value={m}>
                {v(m)}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor={ids.p}>{t(docutrailText.explorer.priority)}</label>
          <select id={ids.p} value={priority} onChange={(e) => setParam('priority', e.target.value)}>
            <option value="">{t(docutrailText.explorer.all)}</option>
            {docutrail.facets.priorities.map((m) => (
              <option key={m} value={m}>
                {v(m)}
              </option>
            ))}
          </select>
        </div>
        <button type="button" className="btn btn-secondary" onClick={reset} disabled={!filtered}>
          {t(docutrailText.explorer.reset)}
        </button>
      </form>
      <p id={ids.status} className="results-count" role="status" aria-live="polite" data-testid="results-count">
        {fmt(docutrailText.explorer.results, { n: results.length, total })}
      </p>
      <p className="explorer-note">{t(ui.sourceLanguageNote)}</p>
      {results.length === 0 ? (
        <div className="empty-state" data-testid="empty-state">
          <p className="empty-title">{t(docutrailText.explorer.emptyTitle)}</p>
          <p>{t(docutrailText.explorer.emptyBody)}</p>
          <button type="button" className="btn btn-secondary" onClick={reset}>
            {t(docutrailText.explorer.reset)}
          </button>
        </div>
      ) : (
        <ul className="case-list">
          {results.map((c) => (
            <CaseRow key={c.id} c={c} open={openId === c.id} onToggle={() => setOpenId(openId === c.id ? null : c.id)} />
          ))}
        </ul>
      )}
    </div>
  );
}
