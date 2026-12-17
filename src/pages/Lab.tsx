import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { docutrail } from '../data/docutrail';
import { DOCUTRAIL, docutrailText, futureProjects, pages, sections, ui, visibility } from '../data/portfolio';

/**
 * QA Lab landing (Phase 06A, IA §11): what "outside paid work" means, then DocuTrail (fictional,
 * with its limits always visible), the practice projects (each labelled), and the AI workflow.
 * Each block: label and heading on the left from 900px, content on the right, hairline rules.
 */
export function LabPage() {
  const { t, href } = useLang();
  const lab = pages.lab;
  const lp = sections.labPreview;
  const s = docutrail.stats;
  const projects = visibility.futureProjects ? futureProjects.filter((p) => p.visible && p.href) : [];
  return (
    <>
      <header className="container page-head">
        <h1>{t(lab.title)}</h1>
        <p className="page-intro">{t(lab.intro)}</p>
      </header>
      <div className="container page-body lab">
        <section className="page-block" aria-labelledby="lab-docutrail" data-testid="lab-docutrail">
          <div className="page-block-head">
            <p className="lab-label">
              <span className="label label-fictional">{t(ui.status.fictional)}</span>
            </p>
            <h2 id="lab-docutrail">DocuTrail</h2>
          </div>
          <div className="page-block-body">
            <p>{t(lab.docutrailIntro)}</p>
            <p className="lab-counts" data-testid="lab-counts">
              <span>
                <strong>{s.caseCount}</strong> {t(lp.designed)}
              </span>
              <span aria-hidden="true"> · </span>
              <span>
                <strong>{s.requirementCount}</strong> {t(docutrailText.stats.requirements)}
              </span>
              <span aria-hidden="true"> · </span>
              <span>
                <strong>{s.executedCount}</strong> {t(lp.executed)}
              </span>
            </p>
            <p className="lab-limits" data-testid="lab-limits">
              {t(lab.docutrailLimits)}
            </p>
            <p>
              <Link to={href(DOCUTRAIL)} className="arrow lab-link">
                {t(lp.open)}
              </Link>
            </p>
          </div>
        </section>

        {projects.length > 0 && (
          <section className="page-block" aria-labelledby="lab-practice">
            <div className="page-block-head">
              <h2 id="lab-practice">{t(lp.practiceTitle)}</h2>
            </div>
            <div className="page-block-body">
              <p>{t(lab.practiceIntro)}</p>
              <ul className="lab-projects" data-testid="lab-projects">
                {projects.map((p) => (
                  <li key={p.id}>
                    <p className="lab-label">
                      <span className="label label-practice">{t(lp.practiceLabel)}</span>
                    </p>
                    <h3>
                      <a href={p.href!} target="_blank" rel="noopener noreferrer">
                        {t(p.title)}
                      </a>{' '}
                      <span className="lab-where">{t(lab.onGithub)}</span>
                    </h3>
                    <p>{t(p.summary)}</p>
                    <p className="lab-tools" dir="ltr">
                      {p.tools.join(' · ')}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="page-block" aria-labelledby="lab-ai" data-testid="lab-ai">
          <div className="page-block-head">
            <h2 id="lab-ai">{t(sections.ai.title)}</h2>
          </div>
          <div className="page-block-body">
            <p>{t(lab.aiTeaser)}</p>
            <p>
              <Link to={href('lab/ai-workflow')} className="arrow lab-link">
                {t(sections.ai.more)}
              </Link>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
