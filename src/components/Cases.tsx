import { useId, useMemo, useState } from 'react';
import { Link, useRouter } from '../lib/router';
import { useLang } from '../lib/i18n';
import { docutrail, type TestCase } from '../data/docutrail';
import { docutrailText, ui } from '../data/portfolio';

export function Badge({ kind, children }: { kind: 'notrun' | 'illustrative' | 'template' | 'fictional' | 'anon' | 'priority' | 'neutral' | 'fail'; children: React.ReactNode }) {
  return <span className={`badge badge-${kind}`}>{children}</span>;
}

export function ExecutionBadge({ value }: { value: string }) {
  const { v } = useLang();
  const kind = value === 'Fail' ? 'fail' : value === 'Not Run' ? 'notrun' : 'neutral';
  return (
    <Badge kind={kind}>
      <span className="dot" aria-hidden="true" />
      {v(value)}
    </Badge>
  );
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
    <Link to={href(`work/docutrail/cases/${id}`)} className="id-link" dir="ltr">
      {id}
    </Link>
  );
}

export function RequirementLink({ id }: { id: string }) {
  const { href } = useLang();
  return (
    <Link to={href(`work/docutrail/requirements/${id}`)} className="id-link" dir="ltr">
      {id}
    </Link>
  );
}

/** Field list for one case. Test data stays in English (source language) and LTR. */
export function CaseFields({ c, compact = false }: { c: TestCase; compact?: boolean }) {
  const { t, v } = useLang();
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
            <h4>{t(ui.fields.preconditions)}</h4>
            <p className="prewrap">{c.preconditions}</p>
          </section>
        )}
        <section>
          <h4>{t(ui.fields.steps)}</h4>
          <ol className="steps">
            {c.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </section>
        <section>
          <h4>{t(ui.fields.expected)}</h4>
          <p>{c.expected}</p>
        </section>
        {!compact && (
          <section className="execution-fields">
            <h4>{t(ui.fields.actual)}</h4>
            <p className="muted">{c.actual || t(ui.fields.empty)}</p>
            <h4>{t(ui.fields.notes)}</h4>
            <p className="muted">{c.notes || t(ui.fields.empty)}</p>
          </section>
        )}
      </div>
    </div>
  );
}

/** Compact panel on the first screen: one real design example, clearly Not Run. */
export function TestPanel({ caseId }: { caseId: string }) {
  const { t, href } = useLang();
  const c = docutrail.cases.find((x) => x.id === caseId);
  if (!c) return null;
  return (
    <aside className="test-panel" aria-labelledby="panel-title" data-testid="hero-panel">
      <div className="panel-head">
        <p className="eyebrow" id="panel-title">
          {t(ui.panel.title)}
        </p>
        <ExecutionBadge value={c.execution} />
      </div>
      <p className="panel-id">
        <Code>{c.id}</Code>
      </p>
      <p className="panel-title" lang="en" dir="ltr">
        {c.title}
      </p>
      <CaseFields c={c} compact />
      <p className="panel-note">{t(ui.panel.note)}</p>
      <Link to={href(`work/docutrail/cases/${c.id}`)} className="text-link">
        {t(ui.panel.open)}
      </Link>
    </aside>
  );
}

function CaseRow({ c, open, onToggle }: { c: TestCase; open: boolean; onToggle: () => void }) {
  const { t, v, href } = useLang();
  const regionId = useId();
  return (
    <li className={`case-row${open ? ' is-open' : ''}`} data-testid="case-row" data-case-id={c.id}>
      <h3 className="case-row-head">
        <button type="button" aria-expanded={open} aria-controls={regionId} onClick={onToggle} className="case-toggle">
          <Code>{c.id}</Code>
          <span className="case-title" lang="en" dir="ltr">
            {c.title}
          </span>
          <span className="case-tags">
            <span className="tag">{v(c.category)}</span>
            <span className={`tag tag-${c.priority.toLowerCase()}`}>{v(c.priority)}</span>
          </span>
          <span className="chevron" aria-hidden="true" />
        </button>
      </h3>
      <div id={regionId} role="region" aria-label={c.id} hidden={!open} className="case-body">
        {open && (
          <>
            <CaseFields c={c} />
            <Link to={href(`work/docutrail/cases/${c.id}`)} className="text-link">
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
        <button type="button" className="button button-ghost" onClick={reset} disabled={!filtered}>
          {t(docutrailText.explorer.reset)}
        </button>
      </form>
      <p id={ids.status} className="results-count" role="status" aria-live="polite" data-testid="results-count">
        {fmt(docutrailText.explorer.results, { n: results.length, total })}
      </p>
      <p className="muted small">{t(ui.sourceLanguageNote)}</p>
      {results.length === 0 ? (
        <div className="empty-state" data-testid="empty-state">
          <p className="empty-title">{t(docutrailText.explorer.emptyTitle)}</p>
          <p>{t(docutrailText.explorer.emptyBody)}</p>
          <button type="button" className="button" onClick={reset}>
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
