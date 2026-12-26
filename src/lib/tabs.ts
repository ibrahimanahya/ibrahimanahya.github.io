import { useRef, useState, type KeyboardEvent } from 'react';

/** Tabs helper (WAI-ARIA tabs pattern). Arrow keys follow the reading direction, unless the row is always left to right. */
export function useTabs(count: number, start = 0, ltr = false) {
  const [active, setActive] = useState(start);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const rtl = !ltr && document.documentElement.dir === 'rtl';
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
    let to: number | null = null;
    if (step) to = (i + step + count) % count;
    if (e.key === 'Home') to = 0;
    if (e.key === 'End') to = count - 1;
    if (to === null) return;
    e.preventDefault();
    setActive(to);
    refs.current[to]?.focus();
  };
  /** Everything a tab button needs. */
  const tab = (i: number, id: string) => ({
    ref: (el: HTMLButtonElement | null) => {
      refs.current[i] = el;
    },
    type: 'button' as const,
    role: 'tab',
    id: `${id}-tab-${i}`,
    'aria-selected': i === active,
    'aria-controls': `${id}-panel`,
    tabIndex: i === active ? 0 : -1,
    onClick: () => setActive(i),
    onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => onKeyDown(e, i),
  });
  return { active, tab };
}
