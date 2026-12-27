import { useEffect } from 'react';
import { Link, useRouter } from '../lib/router';
import { useLang } from '../lib/i18n';
import { CaseCover } from '../components/CaseCover';
import { CaseDiagram } from '../components/CaseDiagram';
import { CaseFigure } from '../components/CaseFigure';
import { CaseStatus } from '../components/CaseStatus';
import { Icon } from '../components/Icon';
import { ORDERED_STORIES } from './Work';
import { caseStudy as C, pages, storyLabels as S, type L } from '../data/portfolio';
import { NotFound } from './NotFound';

/** Same order as the Case Studies page (caseOrder). */
const ORDER = ORDERED_STORIES;

/**
 * Case study page (V3-R-22), one order for all eight: what the problem was → a picture of it → how I
 * investigated it → how it ended and who did what → test design for those who want it → next case.
 * Only the picture changes form (CaseFigure).
 */
export function CaseStudyPage({ slug }: { slug: string }) {
  const { t, href } = useLang();
  const i = ORDER.findIndex((s) => s.slug === slug);
  if (i < 0) return <NotFound />;
  const st = ORDER[i];
  const next = ORDER[(i + 1) % ORDER.length];
  const id = `cs-${st.slug}`;
  return (
    <article className="container v4 case" aria-labelledby={id} data-testid="case-study">
      <nav className="crumbs" aria-label={t(C.youAreHere)}>
        <ol>
          <li>
            <Link to={href('work')}>{t(pages.work.title)}</Link>
          </li>
          <li aria-current="page">{t(st.title)}</li>
        </ol>
      </nav>
      <header className="case-head">
        <p className="case-area">{t(st.area)}</p>
        <h1 id={id}>{t(st.title)}</h1>
        <p className="case-intro">{t(st.summary.problem)}</p>
        <p className="case-risk">{t(st.risk)}</p>
      </header>

      <section className="case-problem" aria-labelledby={`${id}-problem`}>
        <h2 id={`${id}-problem`} className="sr-only">
          {t(S.problem)}
        </h2>
        <CaseFigure slug={st.slug} />
      </section>

      <section className="case-part case-split" aria-labelledby={`${id}-role`} data-testid="case-investigation">
        <div>
          <h2 id={`${id}-role`}>{t(S.role)}</h2>
          <p>{t(st.role)}</p>
        </div>
        {st.approach.length + st.observed.length > 0 && (
          <div className="case-lists">
            <CaseList title={S.approach} items={st.approach} />
            <CaseList title={S.found} items={st.observed} className="is-found" />
          </div>
        )}
      </section>

      <section className="case-band" aria-labelledby={`${id}-outcome`} data-testid="case-outcome">
        <div className="case-outcome">
          <h2 id={`${id}-outcome`}>{t(S.outcome)}</h2>
          <CaseStatus status={st.status} />
          {st.summary.outcome && <p>{t(st.summary.outcome)}</p>}
        </div>
        <ol className="trail" role="list" data-testid="case-trail">
          {st.trail.map((x, k) => (
            <li key={k} className={`is-${x.by}${k === st.trail.length - 1 ? ' is-end' : ''}`}>
              <b>{t(x.by === 'me' ? S.me : S.team)}</b>
              {t(x.text)}
            </li>
          ))}
        </ol>
        {st.attribution && <p className="case-note">{t(st.attribution)}</p>}
      </section>

      {(st.diagram || st.proposedRetest.length > 0) && (
        <details className="deeper" data-testid="case-detail">
          <summary>
            <Icon name="plus" />
            {t(S.detail)}
          </summary>
          <div className="deeper-body">
            {st.diagram && <CaseDiagram diagram={st.diagram} />}
            {st.completedVerification.length > 1 && (
              <ul>
                {st.completedVerification.map((x, k) => (
                  <li key={k}>{t(x)}</li>
                ))}
              </ul>
            )}
            {st.proposedRetest.length > 0 && (
              <section aria-labelledby={`${id}-retest`} data-testid="retest-steps">
                <h3 id={`${id}-retest`}>{t(S.proposed)}</h3>
                <p>{t(S.proposedNote)}</p>
                <ol>
                  {st.proposedRetest.map((x, k) => (
                    <li key={k}>{t(x)}</li>
                  ))}
                </ol>
              </section>
            )}
          </div>
        </details>
      )}

      <footer className="case-next">
        <h2>{t(C.next)}</h2>
        <CaseCover story={next} heading="h3" wide />
        <p>
          <Link to={href('work')} className="go">
            {t(C.all)}
          </Link>
        </p>
      </footer>
    </article>
  );
}

/** A titled list, or nothing when the picture above already says it all. */
function CaseList({ title, items, className }: { title: L; items: L[]; className?: string }) {
  const { t } = useLang();
  if (!items.length) return null;
  return (
    <>
      <h3>{t(title)}</h3>
      <ul className={className}>
        {items.map((x, k) => (
          <li key={k}>{t(x)}</li>
        ))}
      </ul>
    </>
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
