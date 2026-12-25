import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { Code } from '../components/Code';
import { aiWorkflow, futureProjects, home, pages, sections, visibility } from '../data/portfolio';

/** The three AI workflow steps that show the rule best: data, evidence, approval. */
const AI_STEPS = [2, 5, 7];

/**
 * QA Lab landing: the practice projects, each with a short excerpt copied from its public
 * repository, then the AI workflow as "who does what". The fictional DocuTrail project was
 * removed on Ibrahim's request (V3-R-13).
 */
export function LabPage() {
  const { t, href } = useLang();
  const lab = pages.lab;
  const L = home.lab;
  const projects = visibility.futureProjects ? futureProjects.filter((p) => p.visible && p.href) : [];
  return (
    <>
      <header className="container page-head lab-head">
        <h1>{t(lab.title)}</h1>
        <p className="page-intro">{t(lab.intro)}</p>
      </header>
      <div className="container lab-page">
        {projects.length > 0 && (
          <section className="v3-section lab-practice" aria-labelledby="lab-practice">
            <h2 id="lab-practice">{t(L.projectsTitle)}</h2>
            <ul className="lab-projects" data-testid="lab-projects">
              {projects.map((p) => (
                <li key={p.id} className={p.excerpt ? 'lab-project has-code' : 'lab-project'}>
                  <div className="lab-project-text">
                    <p className="meta lab-kind">{t(sections.labPreview.practiceLabel)}</p>
                    <h3>{t(p.title)}</h3>
                    <p>{t(p.summary)}</p>
                    <p className="lab-tools" dir="ltr">
                      {p.tools.join(' · ')}
                    </p>
                    <p>
                      <a href={p.href!} target="_blank" rel="noopener noreferrer" className="arrow">
                        {t(lab.viewRepo)} <span className="sr-only">({t(p.title)}, {t(lab.onGithub)})</span>
                      </a>
                    </p>
                  </div>
                  {p.excerpt && (
                    <figure className="lab-code">
                      <figcaption>
                        <code dir="ltr">{p.excerpt.file}</code>
                      </figcaption>
                      <pre dir="ltr" tabIndex={0} aria-label={`${p.excerpt.lang}: ${p.excerpt.file}`}>
                        <Code source={p.excerpt.code} />
                      </pre>
                      <p className="lab-code-note">{t(p.excerpt.note)}</p>
                    </figure>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="v3-section lab-ai" aria-labelledby="lab-ai" data-testid="lab-ai">
          <h2 id="lab-ai">{t(sections.ai.title)}</h2>
          <p className="v3-lede">{t(lab.aiTeaser)}</p>
          <table className="lab-who">
            <caption className="sr-only">{t(lab.aiWho)}</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">{t(lab.aiWho)}</span>
                </th>
                <th scope="col">{t(lab.aiAssistant)}</th>
                <th scope="col">{t(lab.aiMe)}</th>
              </tr>
            </thead>
            <tbody>
              {AI_STEPS.map((i) => {
                const step = aiWorkflow.steps[i];
                return (
                  <tr key={i}>
                    <th scope="row">{t(step.title)}</th>
                    <td data-label={t(lab.aiAssistant)}>{t(step.ai)}</td>
                    <td data-label={t(lab.aiMe)}>{t(step.me)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="section-more">
            <Link to={href('lab/ai-workflow')} className="arrow lab-link">
              {t(sections.ai.more)}
            </Link>
          </p>
        </section>
      </div>
    </>
  );
}
