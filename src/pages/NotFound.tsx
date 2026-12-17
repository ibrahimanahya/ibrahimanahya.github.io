import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { ui } from '../data/portfolio';

export function NotFound() {
  const { t, href } = useLang();
  return (
    <div className="container page narrow" data-testid="not-found">
      <h1>{t(ui.notFound.title)}</h1>
      <p>{t(ui.notFound.body)}</p>
      <Link to={href('')} className="button">
        {t(ui.notFound.home)}
      </Link>
    </div>
  );
}
