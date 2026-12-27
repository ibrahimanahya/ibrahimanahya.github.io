import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { Icon, type IconName } from '../components/Icon';
import { aiWorkflow as W, caseStudy, caseStudyPath, pages } from '../data/portfolio';

const SIGNS: Record<string, IconName> = { keep: 'check', fix: 'edit', cut: 'cross', add: 'plus' };

/**
 * AI-assisted QA workflow (/lab/ai-workflow/, IA §8). Since V3-R-22 it opens with one worked example,
 * then who is responsible for what and the guardrails. The nine steps are the detail behind it.
 */
export function AiWorkflowPage() {
  const { t, href } = useLang();
  const E = W.example;
  return (
    <article className="container v4 aiw" data-testid="ai-workflow">
      <nav className="crumbs" aria-label={t(caseStudy.youAreHere)}>
        <ol>
          <li>
            <Link to={href('lab')}>{t(pages.lab.title)}</Link>
          </li>
          <li aria-current="page">{t(W.title)}</li>
        </ol>
      </nav>
      <header className="case-head">
        <h1>{t(W.title)}</h1>
        <p className="case-intro">{t(W.intro)}</p>
      </header>

      <section className="aiw-example" aria-labelledby="aiw-example">
        <h2 id="aiw-example">{t(E.title)}</h2>
        <p className="aiw-req">
          <b>{t(E.requirementLabel)}</b>
          {t(E.requirement)}
        </p>
        <ul className="picks" role="list" data-testid="ai-decisions">
          {E.rows.map((r, i) => (
            <li key={i} className={`is-${r.kind}`}>
              <b>
                <Icon name={SIGNS[r.kind]} />
                {t(r.verdict)}
              </b>
              <span>
                {r.final ? t(r.final) : <s>{t(r.draft!)}</s>}
                <small>{t(r.why)}</small>
              </span>
            </li>
          ))}
        </ul>
        <p className="fig-note">{t(E.note)}</p>
        <details className="deeper" data-testid="ai-compare">
          <summary>
            <Icon name="plus" />
            {t(E.compare)}
          </summary>
        <table className="review" data-testid="ai-example">
          <thead>
            <tr>
              {E.heads.map((h, i) => (
                <th key={i} scope="col">
                  {t(h)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {E.rows.map((r, i) => (
              <tr key={i} className={`is-${r.kind}`}>
                <td className="review-draft" data-label={t(E.heads[0])}>
                  {r.draft ? <span>{t(r.draft)}</span> : <i>{t(E.nothing)}</i>}
                </td>
                <td className="review-mine" data-label={t(E.heads[1])}>
                  <span>
                    <b>
                      <Icon name={SIGNS[r.kind]} />
                      {t(r.verdict)}
                    </b>
                    {t(r.why)}
                  </span>
                </td>
                <td className="review-final" data-label={t(E.heads[2])}>
                  {r.final ? <span>{t(r.final)}</span> : <i>{t(E.removed)}</i>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </details>
        <p>
          <Link to={href(caseStudyPath('payment-disabled-service'))} className="go">
            {t(E.read)}
          </Link>
        </p>
      </section>

      <section className="aiw-who" aria-labelledby="aiw-who">
        <h2 id="aiw-who">{t(W.whoTitle)}</h2>
        <dl>
          {W.who.map((w) => (
            <div key={w.id} className={`is-${w.id}`}>
              <dt>{t(w.name)}</dt>
              <dd>{t(w.text)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="aiw-guardrails case-split" aria-labelledby="aiw-guardrails">
        <div>
          <h2 id="aiw-guardrails">{t(W.guardrailsTitle)}</h2>
          <p>{t(W.ownership)}</p>
        </div>
        <ul>
          {W.guardrails.map((g, i) => (
            <li key={i}>{t(g)}</li>
          ))}
        </ul>
      </section>

      <details className="deeper" data-testid="ai-steps">
        <summary>
          <Icon name="plus" />
          {t(W.stepsTitle)}
        </summary>
        <table className="fields aiw-steps">
          <thead>
            <tr>
              <th scope="col">{t(W.stepLabel)}</th>
              <th scope="col" className="is-should">
                {t(W.labels.ai)}
              </th>
              <th scope="col" className="is-me">
                {t(W.labels.me)}
              </th>
            </tr>
          </thead>
          <tbody>
            {W.steps.map((s, i) => (
              <tr key={i}>
                <th scope="row">{t(s.title)}</th>
                <td data-label={t(W.labels.ai)}>{t(s.ai)}</td>
                <td data-label={t(W.labels.me)}>{t(s.me)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </article>
  );
}
