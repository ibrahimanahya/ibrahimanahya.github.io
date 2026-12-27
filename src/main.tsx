import { createRoot, hydrateRoot } from 'react-dom/client';
import { Root } from './Root';
import { currentLocation, parseLocation } from './lib/router';
// IBM Plex (OFL-1.1), self-hosted: only the subsets and weights the design uses (DECISIONS D-021).
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-700.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
// Order matters: tokens first, then the old stylesheet (bridged to the tokens), then the new layers.
import './design/tokens.css';
import './styles.css';
import './design/chrome.css';
import './design/components.css';
import './design/home.css';
import './design/pages.css';
import './design/v3.css';
import './design/v3r.css';
import './design/v3d.css';
import './design/v3e.css';
import './design/v4.css';

const root = document.getElementById('root')!;
if (root.firstElementChild) {
  // The page was written at build time (scripts/postbuild.mjs), without a ?query or #hash. Start from
  // the same state, and let the router add them right after.
  hydrateRoot(root, <Root initial={parseLocation(window.location.pathname, '', '')} />);
} else {
  createRoot(root).render(<Root initial={currentLocation()} />);
}
