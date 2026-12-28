# Portfolio 3.0 · Motion system (Phase 04B)

_Direction A "Trace". CSS and the Web Animations API only; no animation dependency (V3-D-009)._

## Principles

1. **Motion explains state.** Something moves only when it tells the visitor what changed: a section reached, a state toggled, a filter applied.
2. **Fast and calm.** Nothing over 600 ms except the trace line, which follows the scroll.
3. **Content first.** Every element is fully visible without JavaScript and with motion off. Entrance effects only start from a visible state's near neighbour (opacity ≥ 0, transform ≤ 16 px) and never delay reading.
4. **One signature.** The trace line drawing down the page, with nodes filling as each section is reached. Everything else is quiet.

## Tokens

| Token | Value | Use |
|---|---|---|
| `--dur-fast` | 150 ms | Hover, press, colour |
| `--dur-base` | 240 ms | Toggles, tab swaps, menu items |
| `--dur-slow` | 420 ms | Entrances, panel open |
| `--ease` | `cubic-bezier(0.2, 0, 0, 1)` | Default (decelerate) |
| `--ease-out-back` | `cubic-bezier(0.34, 1.4, 0.64, 1)` | Node fill and active dot only |
| `--stagger` | 70 ms | Hero sequence steps |

## Hero sequence (home, first load only)

| t (ms) | Element | Motion |
|---|---|---|
| 0 | Header | Already visible (no motion) |
| 0 | Kicker line | Fade + 8 px rise, 420 ms |
| 70 | Headline | Fade + 12 px rise; highlighter mark sweeps across "slightly" at 500 ms |
| 140 | Intro + own line | Fade + 8 px rise |
| 210 | Actions | Fade |
| 140 | Portrait | Clip reveal from bottom, 600 ms |
| 500 → 800 | Annotations | Slide 12 px from the portrait side, staggered 70 ms; connector lines grow |

Total under 900 ms; text readable from the first frame (start opacity 0.001 → 1 within 420 ms).

## Navigation

- Hover: text darkens; underline grows from the start edge (150 ms).
- Active indicator: one underline element that slides between items on route change (240 ms) and a dot that pops (`--ease-out-back`).
- Header: transparent at top; after 8 px of scroll it gets the paper background and a hairline (150 ms).
- Mobile menu: panel slides down 8 px + fades (240 ms), items stagger 40 ms; closing reverses at 150 ms; focus moves to the first link; Escape closes.

## Interactions

- Toggles (S-01 simulator): the observed column updates with a 240 ms cross-fade; a changed value flashes its background once (coral for a defect, teal for expected).
- Approach stages: dot moves along the line to the chosen stage (240 ms); the example panel cross-fades.
- Explorer chips: list items re-enter with a 30 ms stagger, max 6 animated.
- Disclosures: height animates with `interpolate-size: allow-keywords` where supported; otherwise instant.

## Scroll

- Trace line: `scaleY` bound to scroll progress of `.trace` (IntersectionObserver + rAF, or `animation-timeline: view()` where supported).
- Nodes: fill when their section's heading crosses 60% of the viewport.
- Sections: no fade-in on scroll for text (avoids "blank until scrolled" pages).

## Page transitions

Same-document navigation: the new main content fades in over 240 ms. No exit animation, so navigation never feels slow. View Transitions API used when available, skipped otherwise.

## Reduced motion

`prefers-reduced-motion: reduce`: all durations 0; the trace line is drawn fully; no highlighter sweep; no staggering; smooth scroll off. Tested in e2e by emulating the media feature.

## Refinement (2026-12-18, V3-R-09)

- The scroll-bound trace line on home is removed. The trace now lives in How I test: a line fills to the chosen stage and its dot lights up.
- Nav underline slides between links; language switch fades the main content for 260 ms and keeps the route.
- Hero: one rise on load, one highlighter sweep under "actually does". Automation race bars run once per selection. Nothing loops.

## Information design (2026-12-27, V3-R-22)

- How I test no longer moves: its four stages are read, not played. The line that fills between tabs is gone, and so are the race bars.
- Disclosures open instantly. The hero drawing, the draft review and the recorded run keep their motion.

## Hero playback (2026-12-28, V3-R-25)

- Above 1000 px the payment plays once on its own, as before. At 1000 px and below, where the drawing is under the text, the three plates open (900 ms) and the drawing waits for the visitor.
- One circular control. The sentence beside it always says what the drawing shows: the finding of the layer, or the result. "Paused" is used only before the first layer.
- The red ring marks the missing credits and leaves when they arrive. The green ring was removed: it was a colour with no tick or word.
- Phone menu: it is not a dialog. It closes on a press outside, on Escape, on a destination and when focus leaves it.
