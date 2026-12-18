import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link, useRouter, href as buildHref } from '../lib/router';
import { useLang, otherLang, LANG_KEY } from '../lib/i18n';
import { assets, contact, site, ui, visibility, type L } from '../data/portfolio';

type Current = 'page' | 'true' | undefined;

/**
 * Primary navigation, Portfolio 3.0 (IA v3 §3): About · Case Studies · QA Lab, then language, CV and Contact.
 * The wordmark goes home; About is the home page's first section. aria-current: "page" for the exact page,
 * "true" for a page inside that area. Case Studies keep their /work/ URLs (V3-D-006).
 */
const NAV: { id: string; label: L; to: string; current: (path: string) => Current }[] = [
  { id: 'about', label: ui.nav.about, to: '#about', current: (p) => (p === '' ? 'page' : undefined) },
  {
    id: 'work',
    label: ui.nav.work,
    to: 'work',
    current: (p) => (p === 'work' ? 'page' : /^work\/(?!docutrail(\/|$))[^/]+$/.test(p) || p.startsWith('stories/') ? 'true' : undefined),
  },
  {
    id: 'lab',
    label: ui.nav.lab,
    to: 'lab',
    current: (p) => (p === 'lab' ? 'page' : p.startsWith('lab/') ? 'true' : undefined),
  },
];
const CONTACT_NAV = { id: 'contact', label: ui.nav.contact, to: 'contact', current: (p: string): Current => (p === 'contact' ? 'page' : undefined) };

/** Wordmark: a check mark in a square, then the name (Portfolio 3.0 direction A). */
function Wordmark() {
  const { t, href } = useLang();
  return (
    <Link to={href('')} className="wordmark">
      <span className="wordmark-mark" aria-hidden="true" />
      {t(site.name)}
    </Link>
  );
}

function LangSwitch({ className = 'lang-link' }: { className?: string }) {
  const { lang, t } = useLang();
  const { route, navigate } = useRouter();
  const target = otherLang(lang);
  const query = route.search.toString();
  const to = buildHref(target, route.path) + (query ? `?${query}` : '') + (route.hash ? `#${route.hash}` : '');
  return (
    <a
      href={to}
      className={className}
      lang={target}
      hrefLang={target}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        try {
          localStorage.setItem(LANG_KEY, target);
        } catch {
          /* storage blocked */
        }
        navigate(to, { replace: false, keepScroll: true });
      }}
    >
      {t(ui.lang.switchTo)}
    </a>
  );
}

function CvLink({ className }: { className: string }) {
  const { t } = useLang();
  if (!visibility.cvDownload) return null;
  return (
    <a href={assets.cv.path} download={assets.cv.fileName} className={`cv-link ${className}`}>
      {t(ui.nav.cv)}
    </a>
  );
}

function Header() {
  const { t, href } = useLang();
  const { route } = useRouter();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [route.path, route.hash, route.lang]);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // The bar gets its background and hairline once the page scrolls (MOTION_SYSTEM: Navigation).
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navTo = (to: string) => (to.startsWith('#') ? href('') + to : href(to));

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container bar">
        <Wordmark />
        <LangSwitch className="lang-link lang-link-bar" />
        <button
          ref={btnRef}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-icon" aria-hidden="true" />
          {/* Same visible label open or closed; aria-expanded carries the state, the icon turns into a cross. */}
          {t(ui.nav.menu)}
        </button>
        <div id="site-menu" ref={panelRef} className={`menu-panel${open ? ' is-open' : ''}`}>
          <nav aria-label={t(ui.nav.primary)}>
            <ul className="nav">
              {NAV.map((n, i) => (
                <li key={n.id} style={{ '--i': i } as CSSProperties}>
                  <Link to={navTo(n.to)} aria-current={n.current(route.path)} data-nav={n.id}>
                    {t(n.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-tools">
            <LangSwitch className="lang-link lang-link-tools" />
            <CvLink className="cv-link-tools" />
            <Link to={href(CONTACT_NAV.to)} className="btn btn-primary nav-contact" aria-current={CONTACT_NAV.current(route.path)} data-nav="contact">
              {t(CONTACT_NAV.label)}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

/**
 * Footer on every page (Phase 04C, IA §4): name, role and city; the honesty line; the four
 * nav links and the language link (on phones this is the only language link outside the menu);
 * email, LinkedIn, GitHub and CV. Replaces the developer line (AUDIT L-4).
 */
function Footer() {
  const { t, href } = useLang();
  const links = ['email', 'linkedin', 'github']
    .map((id) => contact.links.find((c) => c.id === id))
    .filter((c): c is (typeof contact.links)[number] => Boolean(c));
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-id">
          <p className="footer-line">{t(ui.footer.line)}</p>
          <p className="footer-honesty" data-testid="footer-honesty">
            {t(ui.footer.honesty)}
          </p>
        </div>
        <nav className="footer-nav" aria-label={t(ui.footer.navLabel)}>
          <ul>
            {[...NAV, CONTACT_NAV].map((n) => (
              <li key={n.id}>
                <Link to={n.to.startsWith('#') ? href('') + n.to : href(n.to)} data-footer-nav={n.id}>
                  {t(n.label)}
                </Link>
              </li>
            ))}
            <li>
              <LangSwitch className="footer-lang" />
            </li>
          </ul>
        </nav>
        <ul className="footer-contact" aria-label={t(ui.footer.contactLabel)}>
          {links.map((c) => {
            const external = c.href.startsWith('http');
            return (
              <li key={c.id}>
                <a
                  href={c.href}
                  data-footer-contact={c.id}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {t(c.label)}
                </a>
              </li>
            );
          })}
          {visibility.cvDownload && (
            <li>
              <a href={assets.cv.path} download={assets.cv.fileName} data-footer-contact="cv">
                {t(ui.nav.cv)}
              </a>
            </li>
          )}
        </ul>
        <p className="footer-copy">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useLang();
  return (
    <>
      <a href="#main" className="skip-link">
        {t(ui.skip)}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
