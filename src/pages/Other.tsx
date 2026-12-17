import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { Badge } from '../components/Cases';
import { aiWorkflow, stories, storyLabels as S, ui } from '../data/portfolio';
import { NotFound } from './NotFound';

export function StoryPage({ slug }: { slug: string }) {
  const { t, href } = useLang();
  const st = stories.find((s) => s.slug === slug);
  if (!st) return <NotFound />;
  return (
    <article className="container page narrow story">
      <p>
        <Link to={href('#work')} className="text-link back-link">
          {t(ui.backToWork)}
        </Link>
      </p>
      <Badge kind="anon">{t(ui.status.anonymized)}</Badge>
      <p className="eyebrow">{t(st.area)}</p>
      <h1>{t(st.title)}</h1>
      <section>
        <h2>{t(S.risk)}</h2>
        <p>{t(st.risk)}</p>
      </section>
      <section>
        <h2>{t(S.role)}</h2>
        <p>{t(st.role)}</p>
      </section>
      <section>
        <h2>{t(S.observed)}</h2>
        <ul className="bullets">
          {st.observed.map((x, i) => (
            <li key={i}>{t(x)}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{t(S.approach)}</h2>
        <ul className="bullets">
          {st.approach.map((x, i) => (
            <li key={i}>{t(x)}</li>
          ))}
        </ul>
      </section>
      {st.completedVerification.length > 0 && (
        <section data-testid="completed-verification">
          <h2>{t(S.completed)}</h2>
          <ul className="bullets">
            {st.completedVerification.map((x, i) => (
              <li key={i}>{t(x)}</li>
            ))}
          </ul>
        </section>
      )}
      <section className="card proposed" data-testid="proposed-retest">
        <h2>{t(S.proposed)}</h2>
        <p className="muted small">{t(S.proposedNote)}</p>
        <ol>
          {st.proposedRetest.map((x, i) => (
            <li key={i}>{t(x)}</li>
          ))}
        </ol>
      </section>
      {st.attribution && <p className="muted small">{t(st.attribution)}</p>}
    </article>
  );
}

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
