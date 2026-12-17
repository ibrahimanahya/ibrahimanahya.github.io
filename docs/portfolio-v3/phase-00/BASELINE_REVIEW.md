# Portfolio 3.0 · Phase 00 · Baseline review

_Date: 2026-12-17 · Reviewed commit: `main` @ `1efa2da` (site code = deployed `431dc1d`; `1efa2da` only adds docs) · Author: Claude · Status: ready for owner review_

Nothing in the site was changed in this phase. This file, the screenshots beside it and the Portfolio 3.0 plan are the only additions.

## 1. How the review was done

| Check | How | Result |
|---|---|---|
| Repository and git status | Fresh clone, `git status`, `git log` | Clean tree, no uncommitted work. `main` = `1efa2da`. |
| Earlier docs | Read `docs/redesign/` (MASTER_PLAN, PROGRESS, DECISIONS D-001…D-068, BACKLOG B-01…B-27, SESSION_HANDOFF, AUDIT) | Summarised in §8 and §9. |
| Local build | `npm ci`, `npm run build`, `npx tsc -b`, `npx vitest run` | Build passes (176 route pages, 160 redirect pages, sitemap 30 URLs). Typecheck passes. Unit tests 32/32. E2e not re-run (no code changed; last run 81/81 in Phase 10). |
| Rendered site | Playwright (Chromium) on the local production build, light theme, 1440×900 and 390×844, 11 pages each, full-page and first-viewport shots, plus DOM metrics | See §2 and `screenshots/`. |
| Live site | Opened https://ibrahimanahya.github.io/ar/lab/ in a cloud browser | Same structure and text as the local build. The live host is blocked from this container's network, so live screenshots were not taken; the local build is the same code (D-004). |
| CV | Text extracted from `public/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf` | Compared item by item with the site in §4. |

Not done in this phase: Firefox/Safari, a real phone, dark-theme screenshots (dark mode is going away), Lighthouse (no code change since Phase 10: English 99, Arabic 96–97).

## 2. Page measurements (rendered)

| Page | Height 1440 / 390 px | Interactive controls in `<main>` | Images or diagrams in `<main>` | Words |
|---|---|---|---|---|
| Home `/` | 4,085 / 4,655 | **0** (18 links) | 1 portrait + 3 HTML diagrams | 630 |
| Home `/ar/` | 4,210 / 4,631 | 0 | same | 569 |
| Work `/work/` | 1,505 / 1,742 | 0 | 0 | 189 |
| Case study (S-01) | 2,283 / 2,633 | 0 | 1 HTML table diagram | 326 |
| QA Lab `/lab/` | 2,049 / 2,454 | 0 | 0 | 265 |
| DocuTrail overview | 3,465 / 4,132 | 0 (32 links) | 0 (2 data tables) | 488 |
| DocuTrail explorer | 4,482 / 6,149 | **57** (search, filters, disclosures) | 0 | 612 |
| About `/about/` | 3,729 / 4,816 | 0 | 1 portrait | 499 |
| Contact `/contact/` | 1,672 / 2,129 | 0 | 0 | 190 |

The whole site's interactivity outside the header is in one page: the DocuTrail explorer. The home page, the page that should introduce Ibrahim, has no interactive element at all.

Motion in the shipped CSS: 3 `transition` rules (header colour change, arrow nudge, disclosure marker rotate), **0 `@keyframes`, 0 entrance animations**, and a reduced-motion rule. There is no motion identity to keep or remove.

## 3. Annotated screenshots

All in `docs/portfolio-v3/phase-00/screenshots/` (pink boxes are annotations, not part of the site).

| File | What it shows |
|---|---|
| `01-home-hero-1440.png` | Notes 1–5: theme switch in the header, nav order and naming, a category headline, small boxed portrait, CV facts in the first viewport. |
| `02-home-full-1440.png` | Notes 6–9: Selected work (strongest content, static), QA Lab preview with no visual, About in 4th place as a fact table, Contact (fine). |
| `03-about-full-1440.png` | Notes 10–15: six of the eight About blocks repeat the CV. |
| `04-lab-full-1440.png` | Notes 16–18: DocuTrail with no preview, four identical text rows for practice projects, AI note. |
| `05-case-full-1440.png` | Notes 19–20: static decision table, article layout. |
| `06-home-ar-390.png` | Notes 21–22: Arabic phone view; language switch only inside the menu; portrait shrinks to a thumbnail. |

The earlier full baseline set (56 images, pre-redesign site) stays in project files `portfolio/redesign/baseline-screenshots/`.

## 4. Content duplication with the CV

| Site content | Where | Also in CV? | Portfolio 3.0 proposal (decided in Phase 01) |
|---|---|---|---|
| ISTQB, 500+ defect reports, 750+ tickets list | Home hero (right column) | Yes | Move out of the hero; one verified credential may stay as a quiet line. |
| "Now / Before / Certificate" table | Home About block | Yes | Remove; replace with a personal introduction. |
| At a glance (role, focus, certificate, tools, practice tools, languages) | `/about/#glance` | Yes | Move to CV. |
| Experience: two jobs with 6 + 3 bullets | `/about/#experience` | Yes, near word-for-word | Move to CV; keep a one-line professional context in the introduction. |
| Education (B.A. Sports Management) | `/about/#education` | Yes | Move to CV. |
| Certificates and training (4 items) | `/about/#certificates` | Yes | Move to CV. |
| Languages | `/about/#languages` | Yes | Move to CV; the bilingual site shows it. |
| Skills (5 groups, plain lists, with "Where to see it" links) | `/about/#skills` | Yes | Remove the list; keep the idea of "where to see it" by naming tools inside each project. |
| How I work (two sentences) | `/about/#how` | No | Keep and grow into the "My approach" experience. |
| Services (four items) | `/contact/#services` | No | Shorten to one line of freelance availability, if Ibrahim confirms it is still accurate. |
| Case study summary + Risk + My role | Each case page | No | Inside each page the three-line summary repeats the Risk and My role sections almost word for word; merge. |

Result: on `/about/`, **6 of 8 blocks** reproduce the CV; on Home, 2 of 5 blocks are mostly CV facts.

The CV also contains the site's strongest missing stories: the production print-hang investigation (30 → 5 minutes), the 20-concurrent-payments stress test that exposed a race condition, the external government-platform integration with 95+ defects, and payment-gateway testing (3-D Secure, declined cards). None of these is on the site (B-10 has waited for Ibrahim's anonymized details).

## 5. Why the site feels editorial and static

These causes come from rendered evidence and from the earlier decisions that produced them.

1. **The earlier design system banned the tools of engagement on purpose.** D-022 removed cards, surfaces, shadows, numbering and colour beyond one green accent to escape "template" signals. It worked against the AI-template look, but every page now uses the same pattern: hairline rule, heading on the left, text on the right. Six screenshots show the same composition.
2. **No personal identity.** The headline ("Software QA for SaaS products in Arabic and English.") describes a service category (D-033). The wordmark is plain text. Nothing on the home page is specific to Ibrahim as a person except the photo and the employer's name.
3. **The portrait is treated as a thumbnail.** It is limited to 200 CSS px (D-010, D-018) because the only source is 400×400 px. It sits boxed in a side column on desktop and as a 56 px avatar on phones. A personal hero needs a larger, better-lit original.
4. **No project visuals.** Work, QA Lab and Contact have zero images. The QA Lab, meant to be the signature technical space, is four text rows and a link to DocuTrail.
5. **No interaction where it would teach something.** The three case-study diagrams (decision table, boundary values, state machine) are good ideas drawn as static HTML. They are the natural place for "expected vs observed" toggles and step-through states.
6. **No motion.** No entrance, no active-indicator movement, no transitions between pages.
7. **About is the CV.** The visitor meets job titles and dates before learning how Ibrahim thinks.
8. **Case studies read as reports.** One 46 rem column, heading plus bullets, no progressive disclosure; the summary repeats the body.

## 6. Navigation review

| Aspect | Now | Gap against the Portfolio 3.0 brief |
|---|---|---|
| Items | Work · QA Lab · About · Contact | About must be first; Work becomes Case Studies. |
| Wordmark | "Ibrahim Nahya" in semibold text | No mark or personal identity. |
| Active state | 2 px underline in accent colour + `aria-current` | Correct and not colour-only (good), but no motion. |
| Theme switch | System/Light/Dark segmented control, ~180 px of header | To remove (brief §9.5). |
| Language | "عربي" / "English" text link on desktop; inside the menu on phones (D-061) | Brief wants "العربية" (not "عربي") and a simple switch; phone placement needs a Phase 04A decision because the Arabic bar is at its width limit at 320 px. |
| CV | "CV (PDF)" link in the bar on all sizes | Keep, less prominent than Contact. |
| Contact action | Plain nav link | Brief wants a clear contact action. |
| Mobile menu | Button with "Menu" label, opens a list; no motion | Needs open/close motion. |
| Sticky | Header sticks, no scroll behaviour | Review in 04A. |

## 7. QA Lab and DocuTrail: what is strong and must be kept

| Item | Detail (verified against source data) |
|---|---|
| Test cases | 52 in `src/content/docutrail/test-cases.csv`, all Not Run. |
| Requirements | 15 in `rtm.csv`, all linked to at least one case (15/15). |
| Illustrative bug reports | 6 in `illustrative-bug-reports.md`, plus a bug report template and a test summary template. |
| Explorer | Search, filters (module, category, priority), URL state, keyboard disclosures, empty state; 52 case pages. |
| Risk matrix | 6 risks with impact, likelihood, score and linked requirements. |
| Decision tables | 8 rules (D1–D8) linked to test IDs. |
| Traceability | Requirement pages list covering cases; case pages link back. |
| Workbook | `DocuTrail-QA-Classic.xlsx`, guarded by a SHA-256 file. |
| Bilingual | All DocuTrail pages in EN and AR. |
| Honesty | Fictional and Not Run labels on every page; no pass rate. |

Practice projects on GitHub: AutomationExercise POM framework, Selenium + TestNG project, Postman API project, manual bug reports. Real evidence that could become visuals exists in project files (`portfolio/Postman-API-Testing-Automation-clean.zip`) and on GitHub (source code, reports). These are not used yet.

Known open item: DocuTrail REQ-12 / TC-021 / D1 say a disabled service refuses the purchase, while the real S-01 rule (D-039) says the purchase goes through. DocuTrail is fictional, so this is not an error, but a visitor who reads both may see a contradiction (B-22).

## 8. Technical foundation

- React 18 + TypeScript + Vite 6; custom router with static route pages written by `scripts/postbuild.mjs` for GitHub Pages deep links; 3 runtime packages besides React (Plex fonts, papaparse).
- Bilingual: `src/lib/i18n.ts`, all copy in `src/data/portfolio.ts` (1,300 lines), RTL via `dir`.
- Styles: tokens (`src/design/tokens.css`), chrome, components, home and pages layers, plus about 260 lines of older `src/styles.css`.
- Redirects: 160 static redirect pages (old `/stories/`, `/work/docutrail/…`, `/ai-workflow/`, old home anchors) and in-app aliases. These must survive any route change in Portfolio 3.0 (for example `/work/` → `/case-studies/`).
- Tests: 32 unit (tokens, privacy denylist, slugs, figures), 81 e2e (Chromium desktop + Pixel 7) with axe.
- Deploy: CI runs tests on push; deploy only by manual `workflow_dispatch` with deploy=true. Rollback commit for the pre-redesign site: `4f327b4`.
- Theme code to remove later: `src/lib/theme.ts`, `ThemeControl` in `Layout.tsx`, the inline script in `index.html` that reads `in-portfolio-theme`, the dark `theme-color` meta, dark blocks in `tokens.css`, theme strings in `portfolio.ts`, and the dark-mode assertions in `tests/unit/design-tokens.test.ts` and `tests/e2e/site.spec.ts`. Visitors who saved "dark" must fall back to light.

## 9. Limitations that shape Portfolio 3.0

1. **Portrait source is 400×400 px.** A large personal hero needs a higher-resolution photo from Ibrahim (ideally 1600 px or more, plain background).
2. **Personal content does not exist yet.** Motivations, interests and how Ibrahim found testing are not in any source. They must come from Ibrahim; Claude will not invent them.
3. **Strong case studies need his details** (print hang, concurrent payments, government integration), anonymized.
4. **No animation library.** Motion should start with CSS and the Web Animations API; a dependency is a Phase 04B decision.
5. **No SSR.** Pages are rendered in the browser (B-07); motion must never hide content when JavaScript is off or slow.
6. **Arabic header width** at 320 px is at its limit; adding items to the phone bar needs care.
7. **Cross-browser** (Firefox, Safari, real phone) has not been verified (B-09).
8. **Live-site network** is blocked from this container; checks run on the identical local build.

## 10. Consistency issues found along the way

- The CV says "B2B SaaS Company" while the site names Fekra for Artificial Intelligence (D-025 allowed the name on the site only).
- The CV still says "Led QA for an integration with an external government platform", the line D-009 asked to reword on the site.
- Postman: the About "Tools" row says daily tool; the Skills block says personal projects and training. Still unanswered.

## 11. Acceptance criteria

| Criterion | Status |
|---|---|
| The actual existing experience is understood | Passed |
| Visual findings are supported by rendered evidence | Passed (local production build; live structure confirmed in a browser) |
| Existing valuable functionality is identified | Passed (§7, §8) |
| Previous approved factual corrections are preserved | Passed (D-039, D-033, D-068 recorded; nothing changed) |
| No production interface has been changed | Passed (docs only, on branch `claude/project-thread-slwcut`) |
