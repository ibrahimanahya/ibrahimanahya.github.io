import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { Link, useRouter, href as buildHref } from '../lib/router';
import { useLang, otherLang, LANG_KEY } from '../lib/i18n';
import { useTheme } from '../lib/theme';
import { contact, site, ui, type L } from '../data/portfolio';

type Current = 'page' | 'true' | undefined;

/**
 * Primary navigation (Refinement R2): About · Case Studies · QA Lab · Contact, all four in one
 * style. The language button sits apart; the CV lives on Contact (owner decisions 3–7).
 * aria-current is route-based: "page" for the exact page, "true" inside its area. Scrolling the
 * home page never moves it. Case Studies keep their /work/ URLs (V3-D-006).
 */
const NAV: { id: string; label: L; to: string; current: (path: string) => Current }[] = [
  { id: 'about', label: ui.nav.about, to: '', current: (p) => (p === '' ? 'page' : undefined) },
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
  { id: 'contact', label: ui.nav.contact, to: 'contact', current: (p) => (p === 'contact' ? 'page' : undefined) },
];

/** Wordmark: the name alone, set in two weights (owner decisions 1–2). */
function Wordmark() {
  const { t, href } = useLang();
  const [first, ...rest] = t(site.name).split(' ');
  return (
    <Link to={href('')} className="wordmark">
      <span className="wm-first">{first}</span> <span className="wm-last">{rest.join(' ')}</span>
    </Link>
  );
}

/** Round EN/AR button: shows the current language; the name and tooltip say what a press does. */
function LangSwitch() {
  const { lang, t } = useLang();
  const { route, navigate } = useRouter();
  const target = otherLang(lang);
  const query = route.search.toString();
  const to = buildHref(target, route.path) + (query ? `?${query}` : '') + (route.hash ? `#${route.hash}` : '');
  const label = `${t(ui.lang.current)}, ${t(ui.lang.action)}`;
  return (
    <a
      href={to}
      className="lang-btn"
      hrefLang={target}
      aria-label={label}
      title={t(ui.lang.action)}
      data-lang-switch
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        try {
          localStorage.setItem(LANG_KEY, target);
        } catch {
          /* storage blocked */
        }
        document.documentElement.classList.add('is-switching');
        window.setTimeout(() => document.documentElement.classList.remove('is-switching'), 260);
        navigate(to, { replace: false, keepScroll: true });
      }}
    >
      <span aria-hidden="true">{t(ui.lang.current)}</span>
    </a>
  );
}

/** Round light/dark button next to the language button: shows the theme a press switches to. */
function ThemeSwitch() {
  const { t } = useLang();
  const [theme, setTheme] = useTheme();
  const target = theme === 'dark' ? 'light' : 'dark';
  const label = t(target === 'dark' ? ui.theme.toDark : ui.theme.toLight);
  // Both icons are in the page and the stylesheet shows one, so the right one is there before the script runs.
  return (
    <button type="button" className="theme-btn" aria-label={label} title={label} data-testid="theme-switch" onClick={() => setTheme(target)}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path className="to-dark" d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7Z" />
        <g className="to-light">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
        </g>
      </svg>
    </button>
  );
}

/** One indicator that slides to the current link (MOTION_SYSTEM: Navigation). */
function useNavIndicator(listRef: RefObject<HTMLUListElement | null>, key: string) {
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const place = () => {
      const cur = list.querySelector<HTMLElement>('a[aria-current]');
      if (!cur) {
        list.style.setProperty('--ind-o', '0');
        return;
      }
      const lr = list.getBoundingClientRect();
      const r = cur.getBoundingClientRect();
      list.style.setProperty('--ind-x', `${r.left - lr.left}px`);
      list.style.setProperty('--ind-w', `${r.width}px`);
      list.style.setProperty('--ind-o', '1');
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [listRef, key]);
}

function Header() {
  const { t, href } = useLang();
  const { route } = useRouter();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /** Closing hides whatever had the focus inside the panel: give it back to the Menu button, unless it went somewhere useful. */
  const close = useCallback((from: 'key' | 'link' | 'outside' | 'left') => {
    setOpen(false);
    if (from === 'left') return;
    if (from === 'key') return btnRef.current?.focus();
    const giveBack = () => {
      const at = document.activeElement;
      const lost = !at || at === document.body || panelRef.current?.contains(at) || (from === 'outside' && at.id === 'main');
      if (lost && btnRef.current?.offsetParent) btnRef.current.focus({ preventScroll: true });
    };
    // After the press has moved the focus, or the router has given it to the new page.
    window.setTimeout(giveBack, 120);
  }, []);

  // Close the menu on navigation.
  useEffect(() => setOpen(false), [route.path, route.hash, route.lang]);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close('key');
    };
    const inMenu = (target: EventTarget | null) => target instanceof Node && (panelRef.current?.contains(target) || btnRef.current?.contains(target));
    const onPress = (e: PointerEvent) => {
      if (!inMenu(e.target)) close('outside');
    };
    // Not a dialog: Tab may leave the menu, and then it closes, so it never covers what has the focus.
    const onFocus = (e: FocusEvent) => {
      if (!inMenu(e.target)) close('left');
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPress);
    document.addEventListener('focusin', onFocus);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPress);
      document.removeEventListener('focusin', onFocus);
    };
  }, [open, close]);

  // The bar gets its background and hairline once the page scrolls (MOTION_SYSTEM: Navigation).
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const listRef = useRef<HTMLUListElement>(null);
  useNavIndicator(listRef, route.path + route.lang);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container bar">
        <Wordmark />
        <div id="site-menu" ref={panelRef} className={`menu-panel${open ? ' is-open' : ''}`}>
          <nav aria-label={t(ui.nav.primary)}>
            <ul className="nav" ref={listRef}>
              {NAV.map((n, i) => (
                <li key={n.id} style={{ '--i': i } as CSSProperties}>
                  <Link to={href(n.to)} aria-current={n.current(route.path)} data-nav={n.id} onClick={() => open && close('link')}>
                    {t(n.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="bar-tools">
          <ThemeSwitch />
          <LangSwitch />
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
            <span className="menu-label">{t(ui.nav.menu)}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

/** Back to top: appears after one screen of scrolling. */
function ToTop() {
  const { t } = useLang();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <button
      type="button"
      className={`to-top${show ? ' is-shown' : ''}`}
      aria-label={t(ui.toTop)}
      title={t(ui.toTop)}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      data-testid="to-top"
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        document.getElementById('main')?.focus({ preventScroll: true });
      }}
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}

/** Only on paper: the buttons that carry these on screen are not printed. */
function PrintContact() {
  const { t } = useLang();
  const linkedin = contact.links.find((x) => x.id === 'linkedin')!;
  return (
    <p className="print-contact">
      <b>{t(site.name)}</b>
      {[contact.email, contact.phoneDisplay, linkedin.href.replace('https://www.', ''), site.url.replace('https://', '')].map((x) => (
        <bdi key={x} dir="ltr">
          {x}
        </bdi>
      ))}
    </p>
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
      <PrintContact />
      <ToTop />
    </>
  );
}
