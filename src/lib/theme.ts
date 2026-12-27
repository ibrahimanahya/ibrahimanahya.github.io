import { useSyncExternalStore } from 'react';

/**
 * Light/dark theme (V3-R-16). Light is the default; a choice is kept in localStorage and applies to
 * every page. index.html sets data-theme before paint; this module changes it afterwards.
 */
export type Theme = 'light' | 'dark';
export const THEME_KEY = 'in-portfolio-theme';
/** Same values as --color-background in src/design/tokens.css (browser bar colour on phones). */
const BAR: Record<Theme, string> = { light: '#f8fafc', dark: '#0b1120' };
const TRANSITION_MS = 200;

const listeners = new Set<() => void>();
let timer = 0;

function current(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function apply(theme: Theme) {
  if (theme === current()) return;
  const root = document.documentElement;
  root.classList.add('theme-transition');
  root.setAttribute('data-theme', theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[theme]);
  window.clearTimeout(timer);
  timer = window.setTimeout(() => root.classList.remove('theme-transition'), TRANSITION_MS + 50);
  listeners.forEach((notify) => notify());
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage blocked: the choice lasts until the page is reloaded */
  }
  apply(theme);
}

/** Another open tab changed the theme. */
function onStorage(e: StorageEvent) {
  if (e.key === THEME_KEY) apply(e.newValue === 'dark' ? 'dark' : 'light');
}

function subscribe(notify: () => void) {
  if (listeners.size === 0) window.addEventListener('storage', onStorage);
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
    if (listeners.size === 0) window.removeEventListener('storage', onStorage);
  };
}

export function useTheme() {
  return [useSyncExternalStore(subscribe, current, () => 'light' as Theme), setTheme] as const;
}
