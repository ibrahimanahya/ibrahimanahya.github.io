import { useLang } from '../lib/i18n';
import { CaseCover } from '../components/CaseCover';
import { CaseStatus } from '../components/CaseStatus';
import { caseOrder, pages, stories } from '../data/portfolio';

export const ORDERED_STORIES = caseOrder.map((slug) => stories.find((s) => s.slug === slug)!).filter(Boolean);

/** Case Studies overview (URL stays /work/, V3-D-006): one cover per case, with the problem, the status and the outcome. */
export function WorkPage() {
  const { t } = useLang();
  const w = pages.work;
  return (
    <div className="v4">
      <header className="container page-top">
        <h1>{t(w.title)}</h1>
        <p className="page-top-intro">{t(w.intro)}</p>
        <p className="page-top-note">{t(w.anonNote)}</p>
        <p className="page-top-note">{t(w.statusNote)}</p>
      </header>
      <section className="container page-end" aria-label={t(w.listLabel)}>
        <ol className="covers" role="list" data-testid="work-list">
          {ORDERED_STORIES.map((story) => (
            <li key={story.slug}>
              <CaseCover story={story} heading="h2">
                <p>{t(story.summary!.problem)}</p>
                <div className="cover-end">
                  <CaseStatus status={story.status} />
                  <p className="cover-outcome">{t(story.summary!.outcome)}</p>
                </div>
              </CaseCover>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
