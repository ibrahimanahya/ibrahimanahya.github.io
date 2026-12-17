import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useRouter, href as buildHref } from '../lib/router';
import { useLang, otherLang, LANG_KEY } from '../lib/i18n';
import { useTheme, type ThemePref } from '../lib/theme';
import { assets, site, ui } from '../data/portfolio';

const NAV = [
  { id: 'work', label: ui.nav.work },
  { id: 'experience', label: ui.nav.experience },
  { id: 'skills', label: ui.nav.skills },
  { id: 'contact', label: ui.nav.contact },
] as const;

export function Monogram({ size = 40 }: { size?: number }) {
  if (assets.portrait) {
    return <img src={assets.portrait} alt="" width={size} height={size} className="portrait" />;
  }
  return (
    <span className="monogram" style={{ width: size, height: size, fontSize: size * 0.4 }} aria-hidden="true">
      {assets.monogram}
    </span>
  );
}

function ThemeControl() {
  const { t } = useLang();
  const [pref, setPref] = useTheme();
  const options: ThemePref[] = ['system', 'light', 'dark'];
  return (
    <div className="theme-control" role="group" aria-label={t(ui.theme.label)}>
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
      className="lang-switch"
      lang={target}
      hrefLang={target}
      aria-label={t(ui.lang.switchLabel)}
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
      <div className="container header-inner">
        <Link to={href('')} className="brand" aria-label={t(ui.nav.home)}>
          <Monogram size={36} />
          <span className="brand-text">
            <span className="brand-name">{t(site.name)}</span>
            <span className="brand-role">{t(site.role)}</span>
          </span>
        </Link>
        <button
          ref={btnRef}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-icon" aria-hidden="true" />
          {open ? t(ui.nav.close) : t(ui.nav.menu)}
        </button>
        <div id="site-menu" ref={panelRef} className={`menu-panel${open ? ' is-open' : ''}`}>
          <nav aria-label={t(ui.nav.primary)}>
            <ul className="nav-list">
              {NAV.map((n) => (
                <li key={n.id}>
                  <Link to={href(`#${n.id}`)} className="nav-link">
                    {t(n.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-tools">
            <LangSwitch />
            <ThemeControl />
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
