import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { aiWorkflow, ui } from '../data/portfolio';

export function AiWorkflowPage() {
  const { t, href } = useLang();
  return (
    <article className="container page narrow">
      <p>
        <Link to={href('#work')} className="text-link back-link">
          {t(ui.backToWork)}
        </Link>
      </p>
      <h1>{t(aiWorkflow.title)}</h1>
      <p className="lead">{t(aiWorkflow.intro)}</p>
      <ol className="workflow">
        {aiWorkflow.steps.map((s, i) => (
          <li key={i} className="card">
            <h2 className="h3-size">
              <span className="step-num" aria-hidden="true">
                {i + 1}
              </span>
              {t(s.title)}
            </h2>
            <dl className="who">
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
      <h2>{t(aiWorkflow.guardrailsTitle)}</h2>
      <ul className="bullets">
        {aiWorkflow.guardrails.map((g, i) => (
          <li key={i}>{t(g)}</li>
        ))}
      </ul>
      <p className="notice">{t(aiWorkflow.ownership)}</p>
    </article>
  );
}
