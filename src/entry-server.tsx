import { renderToString } from 'react-dom/server';
import { Root } from './Root';
import { parseLocation } from './lib/router';

/** The HTML of one page. scripts/postbuild.mjs puts it in the static file, so that search engines, AI crawlers and link previews can read the page without running JavaScript. */
export function render(pathname: string) {
  return renderToString(<Root initial={parseLocation(pathname, '', '')} />);
}
