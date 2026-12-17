import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { aiWorkflow, caseStudy, pages } from '../data/portfolio';

/**
 * AI-assisted QA workflow (moved to /lab/ai-workflow/ in Phase 06A, IA §8). Same text as before;
 * the "Back to work" link became a "You are here" trail to the QA Lab (B-27), and the steps are
 * a numbered list with hairline rules instead of cards.
 */
export function AiWorkflowPage() {
  const { t, href } = useLang();
  return (
    <article className="container cs aiw" data-testid="ai-workflow">
      <nav className="crumbs" aria-label={t(caseStudy.youAreHere)}>
        <ol>
          <li>
            <Link to={href('lab')}>{t(pages.lab.title)}</Link>
          </li>
          <li aria-current="page">{t(aiWorkflow.title)}</li>
        </ol>
      </nav>
      <header className="cs-head">
        <h1>{t(aiWorkflow.title)}</h1>
        <p className="aiw-intro">{t(aiWorkflow.intro)}</p>
      </header>
      <ol className="aiw-steps">
        {aiWorkflow.steps.map((s, i) => (
          <li key={i}>
            <h2>{t(s.title)}</h2>
            <dl>
              <div>
                <dt>{t(aiWorkflow.labels.ai)}</dt>
                <dd>{t(s.ai)}</dd>
              </div>
              <div>
                <dt>{t(aiWorkflow.labels.me)}</dt>
                <dd>{t(s.me)}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
      <section className="aiw-guardrails" aria-labelledby="aiw-guardrails">
        <h2 id="aiw-guardrails">{t(aiWorkflow.guardrailsTitle)}</h2>
        <ul>
          {aiWorkflow.guardrails.map((g, i) => (
            <li key={i}>{t(g)}</li>
          ))}
        </ul>
      </section>
      <p className="cs-note">{t(aiWorkflow.ownership)}</p>
    </article>
  );
}
