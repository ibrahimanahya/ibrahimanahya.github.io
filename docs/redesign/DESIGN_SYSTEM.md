# Design system

**Status:** Phase 03 system proposed (section D), ready for review. Sections A–C describe the old site and the brief's starting point.

Source files: `src/design/tokens.css`, `src/design/base.css` (not imported by the app until 04A). Preview: `docs/redesign/design-system/index.html` (open from the repo root with any static server) and the private Claude artifact "Design system preview".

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

## D. Phase 03 design system (proposed)

### Direction

"Precision. Reliability. Personality." expressed as: warm paper background, near-black ink, hairline rules instead of boxes, one restrained green accent, large calm headings, real evidence in tables and lists. No cards by default, no shadows, no gradients, no glows, radius at most 8px, no uppercase monospace eyebrows, no 01/02/03 numbering, no pills.

### Colour tokens and measured contrast (WCAG 2.x)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-bg` | #F7F6F2 | #111513 | Page |
| `--color-surface` | #FFFFFF | #181D1B | Tables, menus |
| `--color-sunken` | #EFEDE6 | #0C0F0E | Quiet bands, hover rows |
| `--color-text` | #17211F | #E8ECE9 | Body and headings |
| `--color-text-muted` | #646C68 | #A2ABA6 | Secondary text |
| `--color-accent` | #176B5B | #6CC4AC | Links, focus, small markers only |
| `--color-accent-hover` | #0F5244 | #8AD6C0 | Link and button hover |
| `--color-ink-button` / `--color-on-ink` | #17211F / #FFFFFF | #E8ECE9 / #111513 | Primary button |
| `--color-border` | #DADFDA | #2A312E | Decorative hairlines (no contrast requirement) |
| `--color-border-strong` | #7A837F | #67716C | Input/control outlines (≥ 3:1) |
| success / warning / danger / info | #1E6B3A / #8A5A00 / #B42318 / #1F5A8A | #6FCF8E / #E6B450 / #F2877C / #7DB5E8 | Semantic states |
| Fictional label fg / bg | #7A4E00 / #F6ECD6 | #E6C27A / #2E2615 | "Fictional project" |
| Not-run label bg | #ECEBE6 | #222826 | "Not run" |

Lowest measured ratios (enforced by `tests/unit/design-tokens.test.ts`):

| Check | Light | Dark | Minimum |
|---|---|---|---|
| Text colours on bg / surface / sunken | 4.61 (muted on sunken) | 6.93 (danger on surface) | 4.5 |
| Primary button text | 15.25+ | 13+ | 4.5 |
| Fictional label text on its fill | 6.13 | 8.80 | 4.5 |
| Control border on backgrounds | 3.33 | 3.0+ | 3.0 |
| Focus ring on backgrounds | 5.45 | 10.1 | 3.0 |

The accent green is used for links, focus rings, the current-page marker, the "anonymized" label and the current item in timelines. Primary buttons are ink, not green, so the page does not turn green.

### Typography

| Token | Size | Use |
|---|---|---|
| `--step-4` | 32–56px | Hero headline, page titles (line-height 1.15; Arabic 1.3) |
| `--step-3` | 28–44px | Section headings |
| `--step-2` | 22–30px | Case titles, h3 |
| `--step-1` | 18–20px | Lead paragraphs |
| `--step-0` | 16–18px | Body (line-height 1.6; Arabic 1.85) |
| `--step--1` | 13px | Metadata, labels, tables |

Paragraph width 66ch (Arabic 60ch). Weights: 400 and 600 only. Mono only for IDs (TC-021, REQ-12, BUG-001).

Font families: **IBM Plex** (option A, approved by Ibrahim, D-021). Self-hosted via @fontsource in 04A; weights 400/600. Measured download sizes (woff2):

| Option | Families | English page | Arabic page |
|---|---|---|---|
| A (recommended) | IBM Plex Sans 400/600 + IBM Plex Sans Arabic 400/600 + IBM Plex Mono 400 | 61.5 KB (Plex Sans 46.8 + Mono 14.6) | 103–150 KB (Arabic 88.5 + Mono 14.6 + Plex Sans only if Latin words appear) |
| B (brief) | Manrope + Inter (variable) + IBM Plex Sans Arabic + Plex Mono | 87.5 KB | ~103 KB + Latin fallback |
| C | System fonts (today) | 0 KB | 0 KB |

English pages never download the Arabic font: the language link uses a system Arabic font.

### Space, grid, shape, motion

- Space scale (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 96; sections `clamp(48px … 120px)`.
- Content max 1240px; gutters 16–48px; 12 columns ≥ 900px, 4 below.
- Radius 2 / 4 / 8px. Shadows: none. Rules: 1px hairline; 1px ink rule to open lists and tables.
- Motion 150ms / 200ms, `cubic-bezier(0.2,0,0,1)`; zero under `prefers-reduced-motion`. Only colour/underline transitions and a 3px arrow nudge.
- Touch targets ≥ 44px for buttons and inputs.

### Components (in `base.css`, shown in the preview)

| Component | States |
|---|---|
| Primary button (ink) | default, hover (accent), focus (2px ring, 3px offset), active, disabled |
| Secondary button (outline) | default, hover (sunken fill, ink border), focus, active, disabled |
| Text link / quiet link / arrow link | default, hover (thicker underline), focus, active; arrow flips in RTL |
| Site header | wordmark, 4 nav links with `aria-current` underline, CV link, language link, compact theme control; Menu button under 1024px |
| Honesty labels | anonymized, fictional, practice, illustrative, not run (hollow marker), proposed retest (dashed marker) |
| Editorial index list | replaces card grids; whole row clickable; focus ring on the row |
| Figures | sourced numbers only (500+, 750+, 52 / 15 / 0) |
| Note | context and honesty notes with a start-side rule |
| Table | ink top rule, sticky head, row hover, numeric columns end-aligned, IDs LTR, scroll region with focus |
| Inputs, selects, filters | default, hover, focus, disabled, error (`aria-invalid` + message) |
| Results count + empty state | live region; dashed empty box with recovery hint |
| Timeline | current item marked with accent |
| Portrait | max 200px, radius 4px, no ring or shadow |
| Footer | ink top rule, honesty line |

Loading states: none needed today (all data is bundled at build time). If one is added later it must not delay content.

### Arabic and RTL rules

1. `lang="ar"` switches families to IBM Plex Sans Arabic, raises line-heights and removes all letter-spacing.
2. Never set Arabic words in the mono font or with letter-spacing: both break letter joining (found and fixed during this phase).
3. Logical properties only (`margin-inline`, `inset-inline-start`, `border-inline-start`, `text-align: start`).
4. Direction-bearing glyphs flip (`→` becomes `←`); process diagrams (state transitions, timelines) keep their logical order and are decided per diagram, not mirrored automatically.
5. IDs, emails, phone numbers stay LTR via `.id` / `<bdi dir="ltr">`.
6. Numbers stay Western digits; tables keep numeric columns end-aligned in both directions.

## E. Phase 04A: what is live in the app

**Files and order** (`src/main.tsx`): IBM Plex font CSS (5 files) → `src/design/tokens.css` → `src/styles.css` (old layout, bridged) → `src/design/chrome.css` (buttons, header, hero). `base.css` is not imported yet (D-026).

**Bridge** (top of `src/styles.css`): `--bg → --color-bg`, `--surface → --color-surface`, `--surface-2 → --color-sunken`, `--border → --color-border`, `--ink → --color-text`, `--muted → --color-text-muted`, `--blue → --color-accent`, `--blue-ink → --color-on-accent`, `--blue-soft → --color-accent-soft`, `--red → --color-danger`, `--red-soft → --color-danger-soft`, `--amber-soft → --label-fictional-bg`, `--focus → --color-focus`, `--radius → --radius-3`, `--shadow → none`, fonts → token fonts. Body size and line height use `--step-0` and `--leading-body`.

**New tokens**

| Token | Light | Dark | Checked pairs (unit test) |
|---|---|---|---|
| `--color-accent-soft` | #E2EEE9 | #16302A | accent on it 5.36 / 6.80; text on it 13.85 / 11.81 |
| `--color-danger-soft` | #FBE9E6 | #3B201C | danger on it 5.60 / 6.05; text on it 14.05 / 12.49 |

**Header**: sticky, solid background, hairline bottom rule. ≥ 1024 px: wordmark · Work, QA Lab, About, Contact · عربي/English · theme (System/Light/Dark) · CV (PDF). < 1024 px: wordmark · CV (PDF) · Menu; the menu holds the four links, language and theme. Current link: 2 px accent underline (`aria-current`). All targets ≥ 44 px high except theme buttons (32 px, above the 24 px WCAG 2.5.8 minimum).

**Hero**: ≥ 900 px two columns (text | 200 px portrait with the credibility list under it). < 900 px one grid: 56 px portrait beside name and role, then headline, intro, credibility line, buttons (full width under 600 px), availability. Headline size `--step-4` (32–56px), max width 18em (D-033; was a smaller clamp for the long H-B headline). Portrait: 400 × 400 source, WebP 6.9 KB with JPEG 17.8 KB fallback, no metadata, `alt=""`.

**Removed from the old stylesheet**: old palettes (light, dark ×2), header and hero rules, monogram, glance card, hero glow, card lift and shadow, accent bars, gradient feature card, button glow (D-027).

## F. Phase 04B: Selected work on the home page

**Files and order** (`src/main.tsx`): … → `chrome.css` → `src/design/components.css` (honesty labels, `.arrow` link; moved from `base.css`) → `src/design/home.css` (home sections). `base.css` is still not imported as a whole (D-026, D-038).

**Section** (`#work`, class `sw`): h2 "Selected work", one intro line, the "Anonymized professional work" label with the note "Each diagram is simplified from its case study." Then an ordered list of the three featured case studies. Each item: hairline-topped block (strong rule), area · technique line (`--step--1`, muted), h3, teaser, diagram, one "Read the case study" link (≥ 44 px target, arrow flips in Arabic). Then "More case studies": two links with their area line. No cards, badges, pills or eyebrows (an e2e test checks for `.card`, `.badge`, `.eyebrow` inside the section).

**Layout**: < 900 px one column, `--space-5` between cases; < 600 px only the lead case shows its diagram (D-037). ≥ 900 px the lead case spans both columns with text left and diagram right (right and left in Arabic); the other two sit side by side; "More case studies" in two columns; `--space-7` between rows.

**Diagrams** (`src/components/WorkDiagram.tsx`, class `wd`): sunken background, `--radius-2`, 15 px text, title in semibold. Three kinds, all real HTML (readable by screen readers, no images):

| Kind | Markup | Failure marker |
|---|---|---|
| Decision table (S-01) | `<table>` with column and row headers | Dashed danger square + "Found: …" text in the failing row |
| Boundary scale (S-02) | `<ol>` of four points on a line | The limit point is filled and bold (no failure marker; the case study names the limit as where it showed) |
| State chain (S-03) | `<ol>` of states with arrows (← in Arabic) | Failing state has a dashed danger border; a note below says what failed |

Colour is never the only signal: every marker has words next to it. Diagram text is in `portfolio.ts` beside each story (`teaser`, `diagram`), in both languages.

**QA Lab** (`#lab`): the old DocuTrail, personal projects and AI workflow blocks, moved unchanged under an h2 "QA Lab" and one intro line (D-036). Rebuilt in 04C.

## G. Phase 04C: home previews, footer, holding pages

**Home sections** (`home.css`, class `hp`): same rhythm as Selected work. Section padding `--space-section`, hairline bottom rule, h2 at `--step-3`, intro muted (≤ 58ch).
- *QA Lab preview*: two columns from 900 px (DocuTrail and the AI link | practice projects), one column below. Each column starts with a strong rule. Labels: "Fictional project" (tinted), "Practice project" (text + square marker). Counts use tabular numbers. Project titles are the links; tools are plain text in one line (`dir="ltr"`), no chips.
- *About preview*: text and "More about me" | a three-row fact list (`dl`: Now, Before, Certificate) with hairline rows. In Arabic the comma is «،».
- *Contact block*: h2 "Let's talk", intro, two buttons (Email me = primary, LinkedIn = secondary), then the email address as text and the CV link, then the freelance link (inline, so its arrow follows the last word).

**Footer** (`chrome.css`): strong top rule, `--step--1` text. Phones: stacked (identity, nav + language, contact links, year), links ≥ 44 px tall. From 900 px: three columns (identity | nav | contact), year below.

**Holding pages** (`components.css` `.page-title`): h1 at `--step-4` above the old sections, which keep the old card styling until 07A/07C.

**Removed old CSS** (`styles.css`): story grid/card/list, DocuTrail card, stat row, AI card, mini steps, subsection, feature card, DocuTrail test-panel spacing, old footer. Footer rules left `base.css` for `chrome.css`.

## QA Lab and AI workflow (Phase 06A)

- `.lab-block`: strong top rule, label + h2 in `.lab-block-head`, content in `.lab-block-body`; from 900 px a 15rem / 1fr grid like `.work-item`.
- `.lab-counts` (tabular numbers, semibold figures), `.lab-limits` (small muted, always visible), `.lab-projects` (hairline per item, own label, `.lab-where` muted note, `.lab-tools` LTR).
- `.aiw-steps`: native numbered list with muted markers, strong rule on the first item and hairlines after each, two rows per step (dt muted, 9rem column from 700 px). `.aiw-guardrails` plain bullets. The page reuses `.cs`, `.crumbs`, `.cs-head`, `.cs-note`.

## DocuTrail pages (Phase 06B)

- `.dt` page wrapper; `.dt-head` (trail, label in `.cs-meta`, h1, `.page-intro`, `.dt-limits` with a strong side rule, always visible).
- `.dt-section`: strong top rule, h2 at step 2. `.dt-inside`: three links, one muted line each, in three columns from 900 px. `.dt-stats`: rows with the figure at the end (tabular numbers), muted note under the label. `.dt-sample` reuses `CaseFields`.
- Wide tables keep `min-width: 46rem` and scroll in their focusable region; `.id-link` never wraps.
- `.dt [id]` has a scroll margin for the sticky header.

## Explorer and case page (Phase 06C)

- `.filters`: grid on the page, bottom hairline; inputs with a strong border and 4px radius, 44px tall.
- `.case-list`: strong top rule, hairline per `.case-row`; `.case-toggle` grid (ID 4.5rem / title + meta / marker); hover tints the row with `--color-sunken`; `.case-marker` plus/minus.
- `.label-neutral`, `.label-template` (hollow marker), `.label-fail` (danger colour).
- `.case-fields .meta-grid` between hairlines; `.execution-fields` with a dashed side rule (fields empty because nothing ran).

## Requirements and reports (Phase 06D)

- `.id-link`: monospace accent link with a quiet underline; `.id-group` spaced inline list. No chips.
- `.req-item`, `.report-item`: hairline rows; `.req-meta` dt/dd rows (11rem label column from 700 px); `.report-list` two columns from 900 px.
- `.dt-template` sections; `.template-fields` two text columns with muted hints; `.severity-guide` rows.
- Detail pages: `.dt-detail` (46rem), `.dt-fields` between hairlines, `.linked-cases` rows (ID column + title + muted meta), `.report-alt` (title in the other language).

## About (Phase 07A)

- `.page-block` (was `.lab-block`): strong top rule, heading column 15rem from 900 px.
- `.about-head`: intro column + 13rem portrait from 900 px; portrait 6rem above the text on phones.
- `.about-facts` rows (10rem label column from 700 px); `.about-timeline` entries separated by a hairline; `.about-list` rows with muted second line; `.skill-groups` two columns from 700 px.

## Skills (Phase 07B)

- `.skill-group`: h3, optional muted note, comma list, optional `.skill-detail` sentence, `.skill-evidence` (muted lead-in, semibold links separated by middle dots).

## Contact (Phase 07C)

- `.contact-rows`: 8rem label column, value is the link (44px target), hairlines.
- `.service-list`: hairline items, two columns from 700 px. `.contact-examples` muted lead-in with semibold links. `.contact-actions` button row.
- 404 uses `.page-head` with a secondary button.

## Phase 08 adjustments

- Under 360 px: header gap `--space-2`, CV and Menu labels 0.875rem.
- `.nav a` and footer links: `min-width: 1.5rem` (24 px targets for short words).
- `.id-link`: inline-flex, `min-height`/`min-width` 1.5rem.
- `.contact-rows` under 480 px: label above the value.

## Phase 09 adjustments

- `.page-block h2[id]` gets the same `scroll-margin-top: 5.5rem` as `.page-block[id]`, so `#lab-practice` lands below the sticky header.
- Icons: favicon circle and touch icon in `--color-ink-button` light value `#17211f`; preview image on `#f7f6f2` with accent `#176b5b` and muted `#646c68`, IBM Plex Sans 600/400.
