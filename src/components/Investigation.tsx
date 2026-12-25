import { useId, useState, type KeyboardEvent } from 'react';
import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { Icon } from './Icon';
import { caseStudyPath, home } from '../data/portfolio';

/**
 * QA Investigation (V3-R-17): the payment and credits case as three checks, per service state.
 * One component for the hero and the case page; every line comes from the case study.
 */
export function Investigation({ inHero = false }: { inHero?: boolean }) {
  const { t, href } = useLang();
  const m = home.investigation;
  const [state, setState] = useState<'off' | 'on'>('off');
  const id = useId();
  const checks = m.states[state];
  const recorded = checks.some((c) => c.actual);
  const Title = inHero ? 'h2' : 'h3';
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    setState((s) => (s === 'off' ? 'on' : 'off'));
    (e.currentTarget.parentElement?.querySelector('[aria-checked="false"]') as HTMLElement | null)?.focus();
  };
  return (
    <section className="inv" aria-labelledby={`${id}-title`} data-testid="payment-sim" data-state={state}>
      <header className="inv-head">
        <p className="inv-label">
          <Icon name="search" />
          {t(m.label)}
        </p>
        <Title id={`${id}-title`} className="inv-title">
          {t(m.title)}
        </Title>
        <p className="inv-hint">{t(m.hint)}</p>
      </header>

      <div className="inv-setup">
        <p className="inv-field">
          <span className="inv-k">{t(m.environment)}</span>
          <span className="inv-v">{t(m.simulated)}</span>
        </p>
        <div className="inv-field">
          <span id={`${id}-state`} className="inv-k">
            {t(m.serviceStatus)}
          </span>
          <div className="switch" role="radiogroup" aria-labelledby={`${id}-state`}>
            {(['off', 'on'] as const).map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={state === s}
                tabIndex={state === s ? 0 : -1}
                className="switch-opt"
                onClick={() => setState(s)}
                onKeyDown={onKey}
              >
                {t(m[s])}
              </button>
            ))}
          </div>
        </div>
      </div>

      <table className="inv-table" aria-labelledby={`${id}-title`}>
        <thead>
          <tr>
            <th scope="col">{t(m.expected)}</th>
            <th scope="col">{t(m.actual)}</th>
          </tr>
        </thead>
        <tbody>
          {checks.map((c, i) => {
            const result = c.actual ? (c.actual.pass ? 'pass' : 'fail') : 'none';
            return (
              <tr key={i} data-result={result}>
                <td className="inv-want">
                  <span className="inv-cell">
                    <Icon name="check" />
                    <span>{t(c.expected)}</span>
                  </span>
                </td>
                <td className="inv-got" key={state}>
                  <span className="inv-cell">
                    <Icon name={result === 'pass' ? 'check' : result === 'fail' ? 'cross' : 'dash'} />
                    <span>
                      {c.actual && <span className="sr-only">{t(c.actual.pass ? m.passed : m.failed)}: </span>}
                      {t(c.actual ? c.actual.text : m.notRecorded)}
                    </span>
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="inv-result" aria-live="polite">
        <p className="inv-summary" data-testid="inv-summary">
          <span className="sr-only">{t(m.summary)}: </span>
          <span>{t(m.checks)}</span>
          {recorded ? (
            <>
              <span className="is-pass">{t(m.passedCount)}</span>
              <span className="is-fail">{t(m.failedCount)}</span>
            </>
          ) : (
            <span>{t(m.noResults)}</span>
          )}
        </p>
        <p className={recorded ? 'finding' : 'inv-none'} key={state}>
          {t(recorded ? m.finding : m.noFinding)}
        </p>
      </div>

      <footer className="inv-foot">
        {inHero && (
          <Link to={href(caseStudyPath('payment-disabled-service'))} className="arrow" data-testid="inv-case">
            {t(m.explore)}
          </Link>
        )}
        <p className="inv-note">{t(m.simplified)}</p>
      </footer>
    </section>
  );
}
