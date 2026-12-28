import { createContext, useCallback, useContext, useEffect, useMemo, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import type { Lang } from '../data/portfolio';

/**
 * Minimal History API router.
 * URLs: /<route> for English, /ar/<route> for Arabic. A trailing slash is optional.
 */

export interface RouteState {
  lang: Lang;
  /** Path without the language prefix and without leading/trailing slashes, e.g. "work/docutrail". */
  path: string;
  segments: string[];
  search: URLSearchParams;
  hash: string;
}

export function parseLocation(pathname: string, search: string, hash: string): RouteState {
  const parts = pathname.split('/').filter(Boolean).map((p) => decodeURIComponent(p));
  let lang: Lang = 'en';
  if (parts[0] === 'ar') {
    lang = 'ar';
    parts.shift();
  } else if (parts[0] === 'en') {
    parts.shift();
  }
  return { lang, path: parts.join('/'), segments: parts, search: new URLSearchParams(search), hash: hash.replace(/^#/, '') };
}

/** Build an href for a route path in a language. `path` may include ?query and #hash. */
export function href(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+/, '');
  const prefix = lang === 'ar' ? '/ar/' : '/';
  // Directory-style URLs match the static index.html copies on GitHub Pages.
  const m = clean.match(/^([^?#]*)(.*)$/)!;
  const base = m[1] && !m[1].endsWith('/') ? `${m[1]}/` : m[1];
  return prefix + base + m[2];
}

interface RouterCtx {
  route: RouteState;
  navigate: (to: string, opts?: { replace?: boolean; keepScroll?: boolean }) => void;
}

const Ctx = createContext<RouterCtx | null>(null);

export function currentLocation(): RouteState {
  return parseLocation(window.location.pathname, window.location.search, window.location.hash);
}

/** A link to a closed disclosure, or to something inside one, opens it. */
function openFor(hash: string) {
  for (let el = document.getElementById(hash)?.closest('details'); el; el = el.parentElement?.closest('details')) el.open = true;
}

function scrollToHash(hash: string) {
  if (!hash) return false;
  const el = document.getElementById(hash);
  if (!el) return false;
  openFor(hash);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  return true;
}

export function RouterProvider({ initial, children }: { initial: RouteState; children: ReactNode }) {
  const [route, setRoute] = useState<RouteState>(initial);

  useEffect(() => {
    const onPop = () => {
      const now = currentLocation();
      setRoute(now);
      if (now.hash) openFor(now.hash);
    };
    // A page written at build time does not know its ?query and #hash.
    if (window.location.search || window.location.hash) onPop();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback<RouterCtx['navigate']>((to, opts) => {
    const url = new URL(to, window.location.origin);
    const samePage = url.pathname === window.location.pathname && url.search === window.location.search;
    if (opts?.replace) window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    else window.history.pushState(null, '', url.pathname + url.search + url.hash);
    setRoute(currentLocation());
    const hash = url.hash.replace(/^#/, '');
    // The new page may render a frame or two later (a redirect, a busy device): look for the
    // target for a few frames before falling back to the top of the page.
    let tries = 0;
    const settle = () => {
      if (hash && scrollToHash(hash)) return;
      if (hash && !samePage && tries++ < 10) {
        requestAnimationFrame(settle);
        return;
      }
      if (!samePage && !opts?.keepScroll) {
        window.scrollTo(0, 0);
        document.getElementById('main')?.focus({ preventScroll: true });
      }
    };
    requestAnimationFrame(settle);
  }, []);

  // Scroll to a hash on first load (deep links such as /#contact).
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash) requestAnimationFrame(() => scrollToHash(hash));
  }, []);

  const value = useMemo(() => ({ route, navigate }), [route, navigate]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useRouter() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useRouter outside RouterProvider');
  return ctx;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; keepScroll?: boolean };

/** Internal link. `to` is an absolute URL path (already language-prefixed). */
export function Link({ to, keepScroll, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to, { keepScroll });
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
