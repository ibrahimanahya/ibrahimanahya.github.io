import { useEffect } from 'react';
import { Link, useRouter } from '../lib/router';
import { useLang } from '../lib/i18n';
import { CaseDiagram } from '../components/CaseDiagram';
import { CaseStatus } from '../components/CaseStatus';
import { PaymentCase } from '../components/PaymentCase';
import { ORDERED_STORIES } from './Work';
import { caseStudy as C, caseStudyPath, contact, pages, paymentCase, storyLabels as S, ui, type Story } from '../data/portfolio';
import { NotFound } from './NotFound';

/** Same order as the Case Studies page (caseOrder). */
const ORDER = ORDERED_STORIES;

/**
 * Case study template (Phase 05B, IA §11): you are here → label and area → title → summary →
 * diagram → risk → my role → how I tested it → what I observed → completed verification →
 * retest plan (always labelled, never collapsed) → attribution → next case study → contact line.
 * The payment case is told in drawings instead (PaymentCase, V3-R-21).
 */
export function CaseStudyPage({ slug }: { slug: string }) {
  const { t, href } = useLang();
  const i = ORDER.findIndex((s) => s.slug === slug);
  if (i < 0) return <NotFound />;
  const st = ORDER[i];
  const next = ORDER[(i + 1) % ORDER.length];
  const email = contact.links.find((c) => c.id === 'email')!;
  const id = `cs-${st.slug}`;
  const drawn = st.slug === paymentCase.slug;
  return (
    <article className={`container cs${drawn ? ' v4 cs-drawn' : ''}`} aria-labelledby={id} data-testid="case-study">
      <nav className="crumbs" aria-label={t(C.youAreHere)}>
        <ol>
          <li>
            <Link to={href('work')}>{t(pages.work.title)}</Link>
          </li>
          <li aria-current="page">{t(st.title)}</li>
        </ol>
      </nav>
      <header className="cs-head">
        <p className="cs-meta">
          <span className="cs-area">{t(st.area)}</span>
          <span className="cs-anon">{t(ui.status.anonymized)}</span>
        </p>
        <h1 id={id}>{t(st.title)}</h1>
        {drawn && <p className="cs-intro">{t(paymentCase.intro)}</p>}
      </header>

      {drawn ? <PaymentCase story={st} id={id} /> : <CaseBody story={st} id={id} />}

      <footer className="cs-end">
        <p className="cs-next">
          <span className="cs-next-label">{t(C.next)}</span>
          <Link to={href(caseStudyPath(next.slug))} className="arrow" data-testid="next-case">
            {t(next.title)}
          </Link>
        </p>
        <p>
          <Link to={href('work')}>{t(C.all)}</Link>
        </p>
        <p className="cs-contact">
          {t(C.contact)}{' '}
          <a href={email.href}>
            <bdi dir="ltr">{email.value}</bdi>
          </a>
        </p>
      </footer>
    </article>
  );
}

/** The text template: summary, diagram, why it mattered, what I found, then the verification. */
function CaseBody({ story: st, id }: { story: Story; id: string }) {
  const { t } = useLang();
  return (
    <div className="cs-layout">
      {st.summary && (
        <aside className="cs-side">
          <p className="cs-side-title" aria-hidden="true">
            {t(C.summary)}
          </p>
          <dl className="cs-summary" aria-label={t(C.summary)} data-testid="case-summary">
            <div>
              <dt>{t(C.problem)}</dt>
              <dd>{t(st.summary.problem)}</dd>
            </div>
            <div>
              <dt>{t(C.role)}</dt>
              <dd>{t(st.summary.role)}</dd>
            </div>
            <div>
              <dt>{t(C.outcome)}</dt>
              <dd>
                <CaseStatus status={st.status} />
                {t(st.summary.outcome)}
              </dd>
            </div>
          </dl>
        </aside>
      )}

      <div className="cs-body">
        {st.diagram && (
          <section className="cs-explore" aria-labelledby={`${id}-explore`}>
            <h2 id={`${id}-explore`}>{t(S.explore)}</h2>
            <CaseDiagram diagram={st.diagram} />
          </section>
        )}
        <section aria-labelledby={`${id}-risk`}>
          <h2 id={`${id}-risk`}>{t(S.risk3)}</h2>
          <p>{t(st.risk)}</p>
        </section>
        <section aria-labelledby={`${id}-observed`} className="cs-found">
          <h2 id={`${id}-observed`}>{t(S.found)}</h2>
          <ul>
            {st.observed.map((x, k) => (
              <li key={k}>{t(x)}</li>
            ))}
          </ul>
        </section>
        {st.outcome && st.outcome.length > 0 && (
          <section aria-labelledby={`${id}-outcome`} className="cs-outcome" data-testid="case-outcome">
            <h2 id={`${id}-outcome`}>{t(S.outcome)}</h2>
            <ul>
              {st.outcome.map((x, k) => (
                <li key={k}>{t(x)}</li>
              ))}
            </ul>
          </section>
        )}
        <details className="cs-detail" data-testid="case-detail">
          <summary>{t(S.detail)}</summary>
          <section aria-labelledby={`${id}-role`}>
            <h3 id={`${id}-role`}>{t(S.role)}</h3>
            <p>{t(st.role)}</p>
          </section>
          <section aria-labelledby={`${id}-approach`}>
            <h3 id={`${id}-approach`}>{t(S.approach)}</h3>
            <ul>
              {st.approach.map((x, k) => (
                <li key={k}>{t(x)}</li>
              ))}
            </ul>
          </section>
        </details>
        {st.completedVerification.length > 0 && (
          <section aria-labelledby={`${id}-done`} data-testid="completed-verification">
            <h2 id={`${id}-done`}>{t(S.completed)}</h2>
            <ul>
              {st.completedVerification.map((x, k) => (
                <li key={k}>{t(x)}</li>
              ))}
            </ul>
          </section>
        )}
        {st.proposedRetest.length > 0 && (
          <section className="cs-proposed" aria-labelledby={`${id}-proposed`} data-testid="proposed-retest">
            <h2 id={`${id}-proposed`}>{t(S.proposed)}</h2>
            <p className="label label-proposed">{t(S.proposedNote)}</p>
            <ol>
              {st.proposedRetest.map((x, k) => (
                <li key={k}>{t(x)}</li>
              ))}
            </ol>
          </section>
        )}
        {st.attribution && <p className="cs-note">{t(st.attribution)}</p>}
      </div>
    </div>
  );
}

/**
 * In-app alias for an old URL (IA §8). The static build also writes a redirect page for each old path;
 * this covers links followed inside the app. Query and hash are kept.
 */
export function Redirect({ to, hashMap, hash }: { to: string; hashMap?: Record<string, string>; hash?: string }) {
  const { t, href } = useLang();
  const { route, navigate } = useRouter();
  const query = route.search.toString();
  // An old #hash can name a new page (hashMap value: path without language, may carry its own #hash).
  const mapped = hashMap && route.hash && Object.prototype.hasOwnProperty.call(hashMap, route.hash) ? hashMap[route.hash].split('#') : null;
  const target = mapped
    ? href(mapped[0]) + (query ? `?${query}` : '') + (mapped[1] ? `#${mapped[1]}` : '')
    : to + (query ? `?${query}` : '') + (hash ? `#${hash}` : route.hash ? `#${route.hash}` : '');
  useEffect(() => {
    navigate(target, { replace: true });
  }, [navigate, target]);
  return (
    <p className="container page-head" data-testid="redirect">
      {t(C.moved)} <a href={target}>{target}</a>
    </p>
  );
}
