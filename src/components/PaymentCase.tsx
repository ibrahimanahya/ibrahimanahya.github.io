import { useLang } from '../lib/i18n';
import { paymentCase as P, storyLabels as S, type Story } from '../data/portfolio';
import { CaseDiagram } from './CaseDiagram';
import { CaseStatus } from './CaseStatus';
import { Coin } from './CoverArt';
import { Icon } from './Icon';

/** Three coins were there before the payment. The other three are what it should add. */
function CoinStack({ kind }: { kind: string }) {
  return (
    <svg className="stack" viewBox="10 44 220 216" aria-hidden="true" focusable="false">
      {[200, 176, 152, 128, 104, 80].map((y, i) => (
        <Coin key={y} x={120} y={y} rx={100} ry={32} depth={24} className={i < 3 || kind === 'fixed' ? 'stack-have' : `stack-${kind}`} />
      ))}
    </svg>
  );
}

/** Body of the payment case study (V3-R-21): what should happen, what I found, after the fix; then the retest and my part. */
export function PaymentCase({ story, id }: { story: Story; id: string }) {
  const { t } = useLang();
  return (
    <>
      <div className="three" data-testid="payment-panels">
        {P.panels.map((p) => (
          <section key={p.kind} className={`three-panel is-${p.kind}`} aria-labelledby={`${id}-${p.kind}`}>
            <h2 id={`${id}-${p.kind}`}>{t(p.title)}</h2>
            <p>{t(p.body)}</p>
            <CoinStack kind={p.kind} />
            {p.result && (
              <p className="three-result">
                <Icon name={p.kind === 'fixed' ? 'check' : 'cross'} />
                {t(p.result)}
              </p>
            )}
          </section>
        ))}
      </div>

      <div className="case-band">
        <section className="case-split" aria-labelledby={`${id}-retest`}>
          <div>
            <h2 id={`${id}-retest`}>{t(P.retest)}</h2>
            <p>{t(P.retestIntro)}</p>
            <CaseStatus status={story.status} />
          </div>
          <ol data-testid="retest-steps">
            {story.proposedRetest.map((x, i) => (
              <li key={i}>{t(x)}</li>
            ))}
          </ol>
        </section>
      </div>

      <section className="case-split case-part" aria-labelledby={`${id}-role`}>
        <div>
          <h2 id={`${id}-role`}>{t(S.role)}</h2>
          <p>{t(story.role)}</p>
        </div>
        <CaseDiagram diagram={story.diagram!} />
      </section>
    </>
  );
}
