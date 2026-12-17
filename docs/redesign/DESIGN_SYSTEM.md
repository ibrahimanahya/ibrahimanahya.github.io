# Design system

**Status:** Baseline only. Nothing here is approved for the redesign yet. The new system is defined in Phase 03.

## A. Current system (as built, commit 4f327b4)

### Colour tokens (`src/styles.css`)

| Token | Light | Dark |
|---|---|---|
| `--bg` | #ffffff | #0e0f11 |
| `--surface` | #f1f5fc | #17191d |
| `--surface-2` | #e5ecf8 | #1f2228 |
| `--border` | #d5deec | #2d3139 |
| `--ink` | #141a24 | #eceef2 |
| `--muted` | #4b5363 | #a8afbb |
| `--blue` (accent, links) | #1e4fd6 | #82a8ff |
| `--red` (failures only) | #b42318 | #f28b80 |
| `--hero-bg` (both themes) | #0c1220 + two blue radial gradients | same |

Dark tokens are declared twice (media query and `[data-theme='dark']`). A later "polish" block (~L1130+) adds `--lift` shadows, hover lift on all cards, accent bars under section titles, and a gradient on the DocuTrail feature card.

### Typography

- System stacks only: `system-ui, -apple-system, 'Segoe UI', Roboto…`; Arabic `'Segoe UI', Tahoma, 'Noto Sans Arabic', 'Geeza Pro'…`; mono `ui-monospace…`.
- Body 17px (1.0625rem), line-height 1.6 (Arabic 1.8). h1 `clamp(2rem, 5vw, 3rem)`, h2 `clamp(1.5rem, 3vw, 2rem)`, h3 1.2rem.

### Shape, spacing, breakpoints

- Radius `--radius: 10px`; also 4/6/8/14/999px used directly.
- Breakpoints used: 480, 600, 640, 760, 860, 900px (no shared scale).
- Mobile nav collapses at 860px.

### Components present

Header (brand, nav, language link, 3-way theme toggle, mobile menu with Escape/focus handling), skip link, hero, glance card, buttons (primary/secondary/ghost), badges, chips, cards (story, docutrail, skill, service, timeline), test panel, explorer (search, selects, reset, results status, disclosure rows), tables in scrollable focusable regions, contact list, footer.

### Accessibility features present

Skip link; `main` focus on navigation; visible `:focus-visible` outline (3px); `aria-pressed` theme buttons; `aria-expanded` menu and case toggles; `role="status"` live result count; focusable table regions; `prefers-reduced-motion` rule; IDs forced LTR in Arabic; `lang`/`dir` set before paint.

## B. Proposed starting direction (from the brief, not approved)

To be validated in Phase 03, including contrast checks and the cost of adding web fonts (current site uses none; Lighthouse is 100).

- Light: background #F7F6F2, surface #FFFFFF, text #17211F, accent #176B5B, secondary text #646C68, borders #DADFDA.
- Independent dark theme; semantic tokens only.
- Type candidates: Manrope (headings), Inter (body), IBM Plex Mono (metadata), IBM Plex Sans Arabic.
- 12-column desktop grid, 1200–1280px content width; 4-column mobile.
- Motion 150–250ms, reduced-motion respected.

## C. Arabic and RTL rules (current practice to keep)

- Route-level language (`/ar/`), `dir="rtl"` on `<html>`.
- Logical properties partially used (`inset-inline-start`); some direction-specific overrides exist (`html[dir='rtl'] .hero`, `.card::before`).
- Technical identifiers (TC-xxx, REQ-xx, BUG-xxx, emails, phone) wrapped LTR (`dir="ltr"` / `<bdi>`).
- CSV test data stays English in both languages, with a visible note.
