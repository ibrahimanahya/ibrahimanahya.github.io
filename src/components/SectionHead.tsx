import { Link } from '../lib/router';
import { Icon } from './Icon';

/** Section heading with its one action beside it (owner decision 19). */
export function SectionHead({ id, title, intro, action }: { id: string; title: string; intro?: string; action?: { to: string; label: string; testId?: string } }) {
  return (
    <div className="band-head">
      <div>
        <h2 id={id}>{title}</h2>
        {intro && <p className="band-intro">{intro}</p>}
      </div>
      {action && (
        <Link to={action.to} className="btn btn-primary" data-testid={action.testId}>
          {action.label}
          <Icon name="arrow" />
        </Link>
      )}
    </div>
  );
}
