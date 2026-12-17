import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { ui } from '../data/portfolio';

export function NotFound() {
  const { t, href } = useLang();
  return (
    <header className="container page-head not-found" data-testid="not-found">
      <h1>{t(ui.notFound.title)}</h1>
      <p className="page-intro">{t(ui.notFound.body)}</p>
      <p>
        <Link to={href('')} className="btn btn-secondary">
          {t(ui.notFound.home)}
        </Link>
      </p>
    </header>
  );
}
