import { useState } from 'react';
import { useLang } from '../lib/i18n';
import { WorkDiagram } from './WorkDiagram';
import { ui, type WorkDiagram as Diagram } from '../data/portfolio';

/**
 * Test design diagrams, in the detail part of a case study. Built only from each story's own text.
 * - decision / boundary: the Phase 04B diagrams (WorkDiagram).
 * - states: a stepper the visitor walks through; the failing step shows the finding.
 */
export function CaseDiagram({ diagram }: { diagram: Diagram }) {
  if (diagram.kind === 'decision' || diagram.kind === 'boundary') return <WorkDiagram diagram={diagram} id={`cd-${diagram.kind}`} />;
  return <StateStepper diagram={diagram} />;
}

function StateStepper({ diagram }: { diagram: Extract<Diagram, { kind: 'states' }> }) {
  const { t } = useLang();
  const last = diagram.states.length - 1;
  const [step, setStep] = useState(0);
  const reachedFail = step >= diagram.failedInto;
  return (
    <figure className="cd cd-states" data-testid="case-diagram">
      <figcaption className="cd-title">{t(diagram.title)}</figcaption>
      <ol className="steps">
        {diagram.states.map((s, i) => (
          <li key={i} className={`${i <= step ? 'is-on' : ''}${i === diagram.failedInto ? ' is-failed' : ''}`} aria-current={i === step ? 'step' : undefined}>
            {t(s)}
          </li>
        ))}
      </ol>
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
      <p className={`cd-finding${reachedFail ? ' is-shown' : ''}`} aria-live="polite">
        {reachedFail ? t(diagram.failNote) : ''}
      </p>
    </figure>
  );
}
