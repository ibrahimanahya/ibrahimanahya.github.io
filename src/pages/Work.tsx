import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { caseStudyPath, pages, stories, ui } from '../data/portfolio';

/**
 * Work overview (Phase 05A, IA §11): intro, anonymization note, then all five case studies,
 * featured first. Each item: area and technique, problem title (the link), one-line risk.
 */
export function WorkPage() {
  const { t, href } = useLang();
  const w = pages.work;
  const ordered = [...stories.filter((s) => s.featured), ...stories.filter((s) => !s.featured)];
  return (
    <>
      <header className="container page-head">
        <h1>{t(w.title)}</h1>
        <p className="page-intro">{t(w.intro)}</p>
        <p className="page-label">
          <span className="label label-anon">{t(ui.status.anonymized)}</span>
          <span className="page-label-note">{t(w.anonNote)}</span>
        </p>
      </header>
      <section className="container page-body" aria-label={t(w.listLabel)}>
        <ol className="work-list" data-testid="work-list">
          {ordered.map((st) => (
            <li key={st.slug} className="work-item">
              <p className="work-area">{t(st.area)}</p>
              <h2>
                <Link to={href(caseStudyPath(st.slug))}>{t(st.title)}</Link>
              </h2>
              <p className="work-risk">{t(st.risk)}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
