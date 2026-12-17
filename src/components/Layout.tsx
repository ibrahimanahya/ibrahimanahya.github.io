import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useRouter, href as buildHref } from '../lib/router';
import { useLang, otherLang, LANG_KEY } from '../lib/i18n';
import { useTheme, type ThemePref } from '../lib/theme';
import { assets, site, ui, visibility, type L } from '../data/portfolio';

type Current = 'page' | 'true' | undefined;

/**
 * Primary navigation (IA §4). Until the Work, QA Lab and About pages exist
 * (Phases 05–07), Work, About and Contact point at home sections and QA Lab at DocuTrail.
 * aria-current: "page" for the exact page, "true" for a page inside that area.
 */
const NAV: { id: string; label: L; to: string; current: (path: string) => Current }[] = [
  { id: 'work', label: ui.nav.work, to: '#work', current: (p) => (p.startsWith('stories/') ? 'true' : undefined) },
  {
    id: 'lab',
    label: ui.nav.lab,
    to: 'work/docutrail',
    current: (p) => (p === 'work/docutrail' ? 'page' : p.startsWith('work/docutrail/') || p === 'ai-workflow' ? 'true' : undefined),
  },
  { id: 'about', label: ui.nav.about, to: '#experience', current: () => undefined },
  { id: 'contact', label: ui.nav.contact, to: '#contact', current: () => undefined },
];

function ThemeControl() {
  const { t } = useLang();
  const [pref, setPref] = useTheme();
  const options: ThemePref[] = ['system', 'light', 'dark'];
  return (
    <div className="segmented theme-control" role="group" aria-label={t(ui.theme.label)}>
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={pref === o} onClick={() => setPref(o)} data-theme-option={o}>
          {t(ui.theme[o])}
        </button>
      ))}
    </div>
  );
}

function LangSwitch() {
  const { lang, t } = useLang();
  const { route, navigate } = useRouter();
  const target = otherLang(lang);
  const query = route.search.toString();
  const to = buildHref(target, route.path) + (query ? `?${query}` : '') + (route.hash ? `#${route.hash}` : '');
  return (
    <a
      href={to}
      className="lang-link"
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

  return (
    <header className="site-header">
      <div className="container bar">
        <Link to={href('')} className="wordmark">
          {t(site.name)}
        </Link>
        {/* Small screens: CV stays in the bar next to Menu. Large screens use the copy at the end of the tools. */}
        <CvLink className="cv-link-bar" />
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
              {NAV.map((n) => (
                <li key={n.id}>
                  <Link to={href(n.to)} aria-current={n.current(route.path)} data-nav={n.id}>
                    {t(n.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-tools">
            <LangSwitch />
            <ThemeControl />
            <CvLink className="cv-link-tools" />
          </div>
        </div>
      </div>
    </header>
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
      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © {new Date().getFullYear()} {t(site.name)} · {t(site.location)}
          </p>
          <p className="muted">{t(ui.footer)}</p>
        </div>
      </footer>
    </>
  );
}
