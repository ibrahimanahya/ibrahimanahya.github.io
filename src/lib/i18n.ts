import { useRouter, href as buildHref } from './router';
import { valueLabels, type L, type Lang } from '../data/portfolio';

export function useLang() {
  const { route } = useRouter();
  const lang = route.lang;
  const t = (s: L) => s[lang];
  const v = (raw: string) => (valueLabels[raw] ? valueLabels[raw][lang] : raw);
  const href = (path = '') => buildHref(lang, path);
  const fmt = (s: L, vars: Record<string, string | number>) =>
    Object.entries(vars).reduce((out, [k, val]) => out.replaceAll(`{${k}}`, String(val)), s[lang]);
  return { lang, t, v, href, fmt, dir: lang === 'ar' ? 'rtl' : 'ltr' } as const;
}

export const LANG_KEY = 'in-portfolio-lang';
export const THEME_KEY = 'in-portfolio-theme';

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'ar' : 'en';
}
