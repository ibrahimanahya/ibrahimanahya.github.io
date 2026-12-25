import { useState } from 'react';
import { useLang } from '../lib/i18n';
import { WorkDiagram } from './WorkDiagram';
import { ui, type WorkDiagram as Diagram } from '../data/portfolio';

/**
 * Portfolio 3.0 case diagrams. Built only from each story's own text (no new facts).
 * - decision / boundary: the Phase 04B diagrams (WorkDiagram).
 * - states: a stepper the visitor walks through; the failing step shows the finding.
 * - race: payments at the same moment (the bars are a drawing, not a count), expected vs what was found.
 * - bars: before and after a fix, from the CV figures (V3-D-010).
 */
export function CaseDiagram({ diagram, compact = false }: { diagram: Diagram; compact?: boolean }) {
  const { t } = useLang();
  if (diagram.kind === 'decision' || diagram.kind === 'boundary') return <WorkDiagram diagram={diagram} id={`cd-${diagram.kind}`} />;
  if (diagram.kind === 'states') return <StateStepper diagram={diagram} compact={compact} />;
  if (diagram.kind === 'race') {
    return (
      <figure className={`cd cd-race${compact ? ' is-compact' : ''}`} data-testid="case-diagram">
        <figcaption className="cd-title">{t(diagram.title)}</figcaption>
        <div className="race-lanes" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} style={{ ['--i' as string]: i }} />
          ))}
        </div>
        <dl className="cd-vs">
          <div>
            <dt>{t(ui.diagram.expected)}</dt>
            <dd>{t(diagram.expected)}</dd>
          </div>
          <div className="is-bad">
            <dt>{t(ui.diagram.found)}</dt>
            <dd>{t(diagram.observed)}</dd>
          </div>
        </dl>
      </figure>
    );
  }
  // bars
  const max = Math.max(diagram.before, diagram.after);
  return (
    <figure className={`cd cd-bars${compact ? ' is-compact' : ''}`} data-testid="case-diagram">
      <figcaption className="cd-title">{t(diagram.title)}</figcaption>
      <dl className="bars">
        {[
          [diagram.beforeLabel, diagram.before, 'before'],
          [diagram.afterLabel, diagram.after, 'after'],
        ].map(([label, n, cls]) => (
          <div key={cls as string} className={`bar bar-${cls}`}>
            <dt>{t(label as typeof diagram.beforeLabel)}</dt>
            <dd>
              <span className="bar-fill" style={{ ['--w' as string]: `${((n as number) / max) * 100}%` }} />
              <bdi className="bar-n">{n as number}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

function StateStepper({ diagram, compact }: { diagram: Extract<Diagram, { kind: 'states' }>; compact: boolean }) {
  const { t } = useLang();
  const last = diagram.states.length - 1;
  const [step, setStep] = useState(compact ? last : 0);
  const reachedFail = step >= diagram.failedInto;
  return (
    <figure className={`cd cd-states${compact ? ' is-compact' : ''}`} data-testid="case-diagram">
      <figcaption className="cd-title">{t(diagram.title)}</figcaption>
      <ol className="steps">
        {diagram.states.map((s, i) => (
          <li key={i} className={`${i <= step ? 'is-on' : ''}${i === diagram.failedInto ? ' is-failed' : ''}`} aria-current={i === step ? 'step' : undefined}>
            {t(s)}
          </li>
        ))}
      </ol>
      {!compact && (
        <div className="steps-ctl">
          <button type="button" className="btn btn-secondary btn-small" onClick={() => setStep((x) => (x >= last ? 0 : x + 1))}>
            {t(step >= last ? ui.diagram.restart : ui.diagram.next)}
          </button>
          <span className="steps-count">
            <bdi>
              {step + 1} / {last + 1}
            </bdi>
          </span>
        </div>
      )}
      <p className={`cd-finding${reachedFail ? ' is-shown' : ''}`} aria-live="polite">
        {reachedFail ? t(diagram.failNote) : ''}
      </p>
    </figure>
  );
}
