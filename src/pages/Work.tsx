import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { CaseDiagram } from '../components/CaseDiagram';
import { caseOrder, caseStudyPath, pages, stories, ui } from '../data/portfolio';

export const ORDERED_STORIES = caseOrder.map((slug) => stories.find((s) => s.slug === slug)!).filter(Boolean);

/**
 * Case Studies overview (Portfolio 3.0, IA v3 §1; URL stays /work/, V3-D-006).
 * Lead case large, then a grid: each card shows the problem title, area, a small diagram
 * where the story has one, and the outcome so far.
 */
export function WorkPage() {
  const { t, href } = useLang();
  const w = pages.work;
  const [lead, ...rest] = ORDERED_STORIES;
  return (
    <>
      <header className="container page-head v3-page-head">
        <h1>{t(w.title)}</h1>
        <p className="page-intro">{t(w.intro)}</p>
        <p className="page-label">
          <span className="label label-anon">{t(ui.status.anonymized)}</span>
          <span className="page-label-note">{t(w.anonNote)}</span>
        </p>
      </header>
      <section className="container page-body" aria-label={t(w.listLabel)}>
        <ol className="cs-grid" data-testid="work-list">
          {[lead, ...rest].map((st, i) => (
            <li key={st.slug} className={`cs-card${i === 0 ? ' is-lead' : ''}`}>
              <p className="meta">{t(st.area)}</p>
              <h2>
                <Link to={href(caseStudyPath(st.slug))} className="stretched">
                  {t(st.title)}
                </Link>
              </h2>
              {st.summary && <p className="cs-card-problem">{t(st.summary.problem)}</p>}
              {st.diagram && <CaseDiagram diagram={st.diagram} compact />}
              {st.summary && (
                <p className="cs-card-out">
                  <span className="cs-card-out-k">{t(ui.caseOutcome)}</span> {t(st.summary.outcome)}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
