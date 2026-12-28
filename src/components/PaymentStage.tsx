import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react';
import { Link } from '../lib/router';
import { useLang } from '../lib/i18n';
import { useTheme } from '../lib/theme';
import { caseStudyPath, home } from '../data/portfolio';
import { Icon } from './Icon';

/** The rendered parts. Each theme has its own lighting, and only the lighting on screen is downloaded. */
const ART = import.meta.glob<string>('../assets/hero/*.webp', { eager: true, query: '?url', import: 'default' });

/** One timeline, in milliseconds. `AT`: when each result is known. `HOLD`: the frame each layer button shows. */
const DURATION = 8200;
const AT = [1500, 2900, 4500, 7500];
const HOLD = [1700, 3400, 5600];
/** Where the picture and its results are stacked, the results are below the first screen: the plates open by themselves, and the visitor starts the rest. */
const OPENED = 900;
const STACKED = '(max-width: 1000px)';

const never = () => () => {};
/** False while the app takes over a page written at build time. */
const useLive = () => useSyncExternalStore(never, () => true, () => false);

type Art = (part: string) => { href?: string; 'data-light'?: string; 'data-dark'?: string };
/** Without JavaScript the theme is always light. */
const still: Art = (part) => ({ href: ART[`../assets/hero/light-${part}.webp`] });

type Control = 'play' | 'pause' | 'resume' | 'replay';
/** [from ms, to ms, value] */
type Change = [number, number, string | number];

/** Isometric plane, `top` px below the first plate. */
const plane = (top: number) => `matrix(.86603 .5 -.86603 .5 308 ${top})`;
const down = (px: number) => `translateY(${px}px)`;

/**
 * Builds every moving part as a Web Animation of the same length, so pausing stops them all on the same
 * frame. The last one is the progress ring, which the round control reads its state from.
 */
function buildTimeline(root: HTMLElement, calm: boolean) {
  const all: Animation[] = [];
  const easing = calm ? 'step-start' : 'cubic-bezier(.2,0,0,1)';
  const color = (name: string) => getComputedStyle(root).getPropertyValue(name).trim();
  const [idle, wrong] = ['--art-line', '--art-failed-bright'].map(color);

  /** Holds each value until the next change begins. */
  const move = (part: string, property: string, start: string | number, ...changes: Change[]) => {
    root.querySelectorAll<SVGElement>(`[data-m~="${part}"]`).forEach((el) => {
      let value = start;
      const frames: Keyframe[] = [{ offset: 0, [property]: value }];
      for (const [from, to, next] of changes) {
        frames.push({ offset: from / DURATION, [property]: value, easing }, { offset: to / DURATION, [property]: next });
        value = next;
      }
      frames.push({ offset: 1, [property]: value });
      const animation = el.animate(frames, { duration: DURATION, fill: 'both' });
      animation.pause();
      all.push(animation);
    });
  };

  // The plates open.
  move('ui', 'transform', down(56), [100, 900, down(0)]);
  move('data', 'transform', down(-56), [100, 900, down(0)]);
  move('wires', 'opacity', 0, [600, 900, 1]);
  // Interface: the payment is accepted.
  move('mark-ui', 'opacity', 0, [900, 1150, 1], [2150, 2450, 0]);
  move('mark-ui', 'transform', down(0), [2150, 2600, down(84)]);
  move('paid', 'opacity', 0, [1200, 1340, 1]);
  move('pay-text', 'opacity', 1, [1200, 1280, 0]);
  move('tick', 'opacity', 0, [1290, 1300, 1]);
  move('tick', 'strokeDashoffset', 1, [1300, 1600, 0]);
  // Logic: it arrives where the service is switched off.
  move('wire-1', 'opacity', 0, [1740, 1750, 1]);
  move('wire-1', 'strokeDashoffset', 1, [1750, 2350, 0]);
  move('land-1', 'opacity', 0, [2300, 2400, 1]);
  move('mark-logic', 'opacity', 0, [2300, 2600, 1], [3750, 4050, 0]);
  move('mark-logic', 'transform', down(-84), [2300, 2850, down(0)], [3750, 4200, down(84)]);
  // Data: the credits are missing.
  move('due', 'stroke', idle, [4450, 4650, wrong]);
  // The red ring marks the place where they should be, for as long as they are missing.
  move('well', 'opacity', 0, [4300, 4550, 1], [6600, 7000, 0]);
  // After the fix they arrive.
  move('wire-2', 'opacity', 0, [6340, 6350, 1]);
  move('wire-2', 'strokeDashoffset', 1, [6350, 6750, 0]);
  move('land-2', 'opacity', 0, [6700, 6800, 1], [6900, 7050, 0]);
  move('due-wire', 'opacity', 1, [6500, 6750, 0]);
  move('ghost', 'opacity', 1, [6600, 7000, 0]);
  move('full', 'opacity', 0, [6700, 7150, 1]);
  move('stack', 'opacity', 0, [7480, 7600, 1]);
  for (let i = 0; i < 4; i++) {
    const t = 6550 + i * 130;
    move(`coin-${i}`, 'opacity', 0, [t, t + 120, 1]);
    move(`coin-${i}`, 'transform', down(-70), [t, t + 520, down(0)]);
  }

  const ring = root.querySelector<SVGElement>('[data-m="ring"]')!.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
    duration: DURATION,
    fill: 'both',
    easing: calm ? 'steps(4)' : 'linear',
  });
  ring.pause();
  all.push(ring);
  return { all, ring };
}

/**
 * Hero drawing (V3-R-21): the payment case as three rendered layers of one app. On a wide screen it plays
 * once when it can be seen; where it is stacked it opens and waits for the visitor (V3-R-25). It waits while
 * it cannot be seen, and never undoes a pause made by the visitor. With reduced motion it
 * shows the result, and replay steps through the stages.
 */
export function PaymentStage() {
  const { t, href } = useLang();
  const [theme] = useTheme();
  const H = home.hero;
  const root = useRef<HTMLElement>(null);
  const picture = useRef<SVGSVGElement>(null);
  /** -1: nothing checked yet; 0 to 2: that layer is checked; 3: fixed and retested. */
  const [stage, setStage] = useState(-1);
  const [control, setControl] = useState<Control>('play');
  const [touched, setTouched] = useState(false);
  const player = useRef<{ toggle: () => void; show: (layer: number) => void } | null>(null);

  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { all, ring } = buildTimeline(root.current!, calm);
    const stacked = window.matchMedia(STACKED);
    let begun = false;
    let byVisitor = false;
    /** Paused by leaving the screen, not by the visitor. */
    let away = false;
    /** The plates are opening by themselves; the check has not begun. */
    let opening = false;
    let inView = false;
    let frame = 0;
    let timer = 0;

    const time = () => Number(ring.currentTime) || 0;
    const running = () => ring.playState === 'running';
    const draw = () => {
      if (opening && time() >= OPENED) {
        opening = false;
        all.forEach((a) => a.pause());
        seek(OPENED);
      }
      setStage(AT.filter((at) => time() >= at).length - 1);
      setControl(running() && !opening ? 'pause' : ring.playState === 'finished' || time() >= DURATION ? 'replay' : begun ? 'resume' : 'play');
    };
    const tick = () => {
      draw();
      if (running()) frame = requestAnimationFrame(tick);
    };
    const seek = (ms: number) => all.forEach((a) => (a.currentTime = ms));
    const play = () => {
      begun = true;
      if (time() >= DURATION) seek(0);
      all.forEach((a) => a.play());
      tick();
    };
    const pause = () => {
      const now = time();
      all.forEach((a) => a.pause());
      seek(now);
      draw();
    };
    const visitor = () => {
      byVisitor = true;
      away = false;
      window.clearTimeout(timer);
      setTouched(true);
    };
    player.current = {
      toggle() {
        visitor();
        const pausing = running() && !opening;
        opening = false;
        if (pausing) pause();
        else play();
      },
      show(layer) {
        visitor();
        opening = false;
        begun = true;
        all.forEach((a) => a.pause());
        seek(HOLD[layer]);
        draw();
      },
    };
    ring.onfinish = draw;

    const wake = () => {
      const seen = inView && !document.hidden;
      if (opening) return; // under a second, and there is nothing to miss
      if (!seen && running()) {
        pause();
        away = true;
      } else if (seen && away) {
        away = false;
        play();
      } else if (seen && !begun && !timer && !calm) {
        timer = window.setTimeout(() => {
          timer = 0;
          if (byVisitor || !inView || document.hidden) return;
          if (stacked.matches) {
            if (time()) return;
            opening = true;
            all.forEach((a) => a.play());
            tick();
          } else play();
        }, 500);
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        inView = e.intersectionRatio >= (running() || stacked.matches ? 0.4 : 0.75) || e.intersectionRect.height >= window.innerHeight * 0.8;
        wake();
      },
      { threshold: [0, 0.2, 0.4, 0.5, 0.6, 0.75, 0.9] },
    );
    observer.observe(picture.current!);
    document.addEventListener('visibilitychange', wake);
    if (calm) {
      begun = true;
      all.forEach((a) => a.finish());
      draw();
    }
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', wake);
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      ring.onfinish = null;
      all.forEach((a) => a.cancel());
      player.current = null;
      setStage(-1);
      setControl('play');
    };
  }, []);

  const toggle = useCallback(() => player.current?.toggle(), []);
  const live = useLive();
  // The written page has no theme yet: it carries both addresses, and the script in index.html picks one.
  const art = (part: string) => {
    const [light, dark] = ['light', 'dark'].map((th) => ART[`../assets/hero/${th}-${part}.webp`]);
    return live ? { href: theme === 'dark' ? dark : light } : { 'data-light': light, 'data-dark': dark };
  };

  const drawing = (art: Art, ref?: RefObject<SVGSVGElement>) => (
    <svg className="pay-iso" ref={ref} viewBox="36 0 650 850" role="img" aria-labelledby="pay-iso-title">
      <title id="pay-iso-title">{t(H.description)}</title>
      <defs>
        <filter id="pay-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="15" />
        </filter>
      </defs>

      <g data-m="data">
        <g transform={plane(494)}>
          <rect className="pay-ground" x="-8" y="22" width="394" height="274" rx="18" filter="url(#pay-blur)" />
        </g>
        <image {...art('data')} x="62" y="447" width="596" height="380" />
        <image data-m="full" className="pay-later" {...art('data6')} x="258" y="612" width="319" height="186" />
        <g transform={plane(450)}>
          <circle className="pay-well" cx="318" cy="196" r="61.5" />
          <circle className="pay-well pay-well-state pay-later" data-m="well" cx="318" cy="196" r="61.5" />
        </g>
        <image {...art('have')} x="336" y="645" width="156" height="115" />
        <g className="pay-ghost" data-m="ghost">
          <path data-m="due" d="M360.99 691V645M466.32 691V645" />
          {[679.5, 668, 656.5].map((y) => (
            <path key={y} data-m="due" className="pay-ghost-in" d={`M360.99 ${y}a52.66 30.41 0 0 0 11.16 18.72M466.32 ${y}a52.66 30.41 0 0 1 -11.16 18.72`} />
          ))}
          <ellipse data-m="due" cx="413.66" cy="645" rx="52.66" ry="30.41" />
        </g>
        {[633, 621.5, 610, 598.5].map((y, i) => (
          <image key={y} data-m={`coin-${i}`} className="pay-later" {...art('coin')} x="336" y={y} width="156" height="104" />
        ))}
        <image data-m="stack" className="pay-later" {...art('stack')} x="336" y="599" width="156" height="161" />
      </g>

      <g data-m="wires">
        <line className="pay-wire pay-wire-should" data-m="due due-wire" x1="413.66" x2="413.66" y1="485" y2="645" />
        <line className="pay-wire pay-wire-does is-bright pay-later" data-m="wire-2" pathLength={1} x1="413.66" x2="413.66" y1="485" y2="645" />
        <ellipse className="pay-land pay-later" data-m="land-2" cx="413.66" cy="645" rx="7.3" ry="4.2" />
      </g>

      <g>
        <image {...art('logic')} x="62" y="200" width="596" height="371" />
        <g className="pay-engrave" transform={plane(214)}>
          {[114, 178].map((y, row) => (
            <g key={y}>
              <rect className={row ? 'is-filled' : 'is-outline'} x="34" y={y} width="54" height="28" rx="14" />
              <circle className={row ? 'is-inner' : 'is-filled'} cx={row ? 48 : 74} cy={y + 14} r="9" />
              <rect className="is-filled" x="97" y={y + 12.8} width="24" height="2.4" rx="1.2" />
              {[140, 164, 188, 212].map((x) => (
                <circle key={x} className="is-due" cx={x} cy={y + 14} r="7.5" />
              ))}
            </g>
          ))}
        </g>
      </g>
      <g className="pay-mark pay-later" data-m="mark-logic">
        <rect transform={plane(214)} x="239" y="149" width="158" height="94" rx="47" />
      </g>

      <g data-m="wires">
        <line className="pay-wire pay-wire-should" x1="413.66" x2="413.66" y1="287" y2="468" />
        <line className="pay-wire pay-wire-does pay-later" data-m="wire-1" pathLength={1} x1="413.66" x2="413.66" y1="287" y2="468" />
        <ellipse className="pay-land pay-later" data-m="land-1" cx="413.66" cy="468" rx="7.3" ry="4.2" />
      </g>

      <g data-m="ui">
        <image {...art('ui')} x="62" y="11" width="596" height="362" />
        <image data-m="paid" className="pay-later" {...art('paid')} x="306" y="208" width="215" height="134" />
        <g transform={plane(22)}>
          <text className="pay-title" x="28" y="60">
            {t(H.screen.title)}
          </text>
          <text className="pay-side" x="250" y="66">
            {t(H.screen.side)}
          </text>
        </g>
        <g transform={plane(15)}>
          <text className="pay-button" data-m="pay-text" x="318" y="206" textAnchor="middle">
            {t(H.screen.pay)}
          </text>
        </g>
        <g transform={plane(19)}>
          <path className="pay-tick pay-later" data-m="tick" pathLength={1} d="M298 199l15 10 18-44" />
        </g>
      </g>
      <g className="pay-mark pay-later" data-m="mark-ui">
        <rect transform={plane(22)} x="239" y="145" width="158" height="102" rx="27" />
      </g>
    </svg>
  );

  const say =
    stage >= 3 ? H.say.fixed : control === 'play' ? H.say.ready : stage >= 0 ? H.say.layers[stage] : control === 'resume' ? H.say.paused : H.say.running;
  const results = [
    stage >= 0 ? { text: H.accepted, kind: 'pass' } : null,
    stage >= 1 ? { text: H.switchedOff, kind: 'fact' } : null,
    stage >= 3 ? { text: H.added, kind: 'pass' } : stage >= 2 ? { text: H.missing, kind: 'fail' } : null,
  ];

  return (
    <section className="pay" ref={root} aria-label={t(H.label)} data-testid="payment-stage" data-stage={stage}>
      {drawing(art, picture)}
      {!live && <noscript className="pay-still">{drawing(still)}</noscript>}

      <div className="pay-layers">
        {H.layers.map((name, i) => {
          const r = results[i];
          return (
            <button key={i} type="button" className="pay-layer" aria-pressed={i === Math.min(stage, 2)} onClick={() => player.current?.show(i)}>
              <span className="pay-layer-name">{t(name)}</span>
              <span className={`pay-result${r ? ` is-${r.kind}` : ''}`}>
                {r?.kind === 'pass' && <Icon name="check" />}
                {r?.kind === 'fail' && <Icon name="cross" />}
                <span>{t(r ? r.text : H.unchecked)}</span>
              </span>
              {i === 2 && <span className={`pay-was${stage >= 3 ? ' is-shown' : ''}`}>{t(H.was)}</span>}
            </button>
          );
        })}
      </div>

      {/* One control: the ring is the timeline, the icon is what pressing it will do. */}
      <div className="pay-run">
        <button type="button" className="pay-control" data-state={control} data-testid="payment-control" aria-label={t(H.control[control])} onClick={toggle}>
          <svg className="pay-ring" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <circle className="pay-ring-track" cx="32" cy="32" r="29" />
            <circle className="pay-ring-done" data-m="ring" pathLength={1} cx="32" cy="32" r="29" />
          </svg>
          <span className="pay-disc" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              {control === 'pause' ? (
                <path d="M6.7 4h2.1A1.2 1.2 0 0 1 10 5.2v13.6A1.2 1.2 0 0 1 8.8 20H6.7a1.2 1.2 0 0 1-1.2-1.2V5.2A1.2 1.2 0 0 1 6.7 4zM15.2 4h2.1a1.2 1.2 0 0 1 1.2 1.2v13.6a1.2 1.2 0 0 1-1.2 1.2h-2.1a1.2 1.2 0 0 1-1.2-1.2V5.2A1.2 1.2 0 0 1 15.2 4z" />
              ) : control === 'replay' ? (
                <path className="is-line" d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3L20 9.4M20 4.5v4.9h-4.9" />
              ) : (
                <path d="M8 4.8v14.4a1 1 0 0 0 1.5.86l11.6-7.2a1 1 0 0 0 0-1.72L9.5 3.94A1 1 0 0 0 8 4.8z" />
              )}
            </svg>
          </span>
        </button>
        <p className="pay-say" aria-live={touched ? 'polite' : 'off'}>
          {t(say)}
        </p>
        <p className="pay-foot">
          <span>{t(H.note)}</span>
          <Link to={href(caseStudyPath('payment-disabled-service'))} data-testid="hero-case">
            {t(H.read)}
          </Link>
        </p>
      </div>
    </section>
  );
}
