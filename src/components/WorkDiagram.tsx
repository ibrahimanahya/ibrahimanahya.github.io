import { useLang } from '../lib/i18n';
import type { WorkDiagram as Diagram } from '../data/portfolio';

/**
 * Small "how I tested it" diagram for the home Selected work section (Phase 04B).
 * Plain HTML so screen readers read it as text; flows with the page direction in Arabic.
 * Content comes only from the story itself (see portfolio.ts `stories[].diagram`).
 */
export function WorkDiagram({ diagram, id }: { diagram: Diagram; id: string }) {
  const { t } = useLang();
  const titleId = `${id}-diagram`;
  return (
    <figure className={`wd wd--${diagram.kind}`} aria-labelledby={titleId} data-testid="work-diagram">
      <figcaption id={titleId} className="wd-title">
        {t(diagram.title)}
      </figcaption>

      {diagram.kind === 'decision' && (
        <table className="wd-table">
          <thead>
            <tr>
              <th scope="col">{t(diagram.head[0])}</th>
              <th scope="col">{t(diagram.head[1])}</th>
            </tr>
          </thead>
          <tbody>
            {diagram.rows.map(([state, expected], i) => (
              <tr key={i} className={i === diagram.failedRow ? 'is-failed' : undefined}>
                <th scope="row">{t(state)}</th>
                <td>
                  {t(expected)}
                  {i === diagram.failedRow && <span className="wd-defect">{t(diagram.failNote)}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {diagram.kind === 'boundary' && (
        <ol className="wd-scale">
          {diagram.points.map((p, i) => (
            <li key={i} className={i === diagram.limitIndex ? 'is-limit' : undefined}>
              {t(p)}
            </li>
          ))}
        </ol>
      )}

      {diagram.kind === 'states' && (
        <>
          <ol className="wd-states">
            {diagram.states.map((st, i) => (
              <li key={i} className={i === diagram.failedInto ? 'is-failed' : undefined}>
                <span className="wd-state">{t(st)}</span>
              </li>
            ))}
          </ol>
          <p className="wd-fail">{t(diagram.failNote)}</p>
        </>
      )}

    </figure>
  );
}
