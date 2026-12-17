# Phase 00 — Baseline audit

Date: 2026-12-17. Audited commit: `4f327b4` on `main` ("Hero: title and professional summary with an at-a-glance card").

All findings below were checked against the source and the rendered build. Qualitative design judgments are marked as such; no usability testing with real visitors was performed.

## 1. Environment and evidence

| Item | Result |
|---|---|
| Source | `github.com/ibrahimanahya/ibrahimanahya.github.io`, branch `main`. Identical to `ibrahimanahya-portfolio-source.zip` in project files (`diff -rq` empty). |
| Live site vs `main` | Same: the live site loads `assets/index-DJvnr6Iy.js` and `assets/index-OJEXOA5P.css`, the exact hashes of a local build of `main`. Checked in the Claude desktop browser on 2026-12-17. |
| Git status before work | Clean. No uncommitted work. |
| Tooling used | Node 22.23.5, npm 10.9.9, Google Chrome (headless) via Playwright 1.66, @axe-core/playwright, Lighthouse 12 (lab). |
| Full screenshot set | 56 PNGs in project files: `portfolio/redesign/baseline-screenshots/`. A small first-viewport set is in `docs/redesign/baseline/screenshots/`. |

## 2. Technical architecture

- **Stack:** React 18.3 + TypeScript 5.6 + Vite 6. Runtime dependencies: `react`, `react-dom`, `papaparse`. No UI library, no CSS framework, no web fonts.
- **Routing:** custom History API router (`src/lib/router.tsx`). English at `/…`, Arabic at `/ar/…`. Directory-style URLs with trailing slash.
- **GitHub Pages compatibility:** `scripts/postbuild.mjs` writes a static `index.html` copy for every known route (81 routes × 2 languages = 162 files) with the right `<title>`, description, canonical, hreflang, `lang` and `dir`, plus `404.html` (SPA fallback) and `sitemap.xml` (16 URLs). Deep links return 200 without server rewrites.
- **Routes:** `/`, `/work/docutrail/`, `/work/docutrail/cases/TC-001…TC-052/`, `/work/docutrail/requirements/REQ-01…REQ-15/`, `/work/docutrail/reports/BUG-001…BUG-006/`, `/stories/<5 slugs>/`, `/ai-workflow/`, each also under `/ar/`. Home anchors: `#work`, `#experience`, `#skills`, `#contact`. Explorer filters live in the query string.
- **Content:** all editorial text in one bilingual file, `src/data/portfolio.ts` (each string is `{ en, ar }`). DocuTrail data parsed at build time from unchanged CSV snapshots (`src/content/docutrail/*.csv`); every count is derived, none typed by hand.
- **Language:** `useLang()` picks the string by route language. `lang`/`dir` set before paint by an inline script; saved Arabic preference redirects `/` to `/ar/`.
- **Theme:** System / Light / Dark, stored in `localStorage` (`in-portfolio-theme`), applied as `data-theme` before paint.
- **Styles:** one stylesheet, `src/styles.css` (1,413 lines) with CSS custom properties. System font stacks only.
- **Privacy guard:** `scripts/denylist.sha256` holds hashes of private words (employer, product, partner names); a unit test scans content and `dist` against it. CV PDF text is verified in CI (`scripts/verify_cv_pdf.py`).
- **CI / deploy:** `.github/workflows/ci.yml` runs on push to `main` and on PRs: CV check, build, unit tests, Playwright e2e. Deploy to Pages runs only on a manual workflow run with "Deploy" ticked.

## 3. Verification run (actually executed)

| Check | Command | Result |
|---|---|---|
| Install | `npm ci` | OK |
| Type check | `npm run typecheck` | Pass, 0 errors |
| Build | `npm run build` | Pass. JS 289.8 kB (92.6 kB gzip), CSS 20.5 kB (5.3 kB gzip). 162 route pages, 404, sitemap. |
| Unit tests | `npm test` | 18 / 18 passed (3 files) |
| E2E tests | `PW_CHROME_PATH=/usr/bin/google-chrome npm run test:e2e` | 25 / 25 passed (desktop + Pixel 7 projects) |
| Horizontal overflow | Playwright script, home at 360/390/768/1024/1440/1920, EN/AR, light/dark (24 renders) + 7 inner pages at 390/1440 | No horizontal overflow anywhere. No console errors. |
| Accessibility (automated) | axe, tags wcag2a/2aa/21a/21aa/22aa, 9 pages × 2 themes | 1 rule fails on every page: `label-content-name-mismatch` (see A-1). No contrast failures. |
| Lighthouse (lab, local preview, no network throttling beyond Lighthouse defaults) | Home and DocuTrail, mobile and desktop | 100 / 100 / 100 / 100 on all four runs. Mobile LCP 1.5 s, CLS 0, TBT 10–40 ms. |

Lighthouse numbers are laboratory measurements on a local server, not real-user field data.

## 4. Measured layout facts

| Page | Width | Page height | Hero height |
|---|---|---|---|
| Home EN | 360 | 12,033 px | 1,349 px |
| Home EN | 390 | 11,345 px | 1,320 px |
| Home AR | 390 | 11,536 px | 1,352 px |
| Home EN | 768 | 7,713 px | 1,052 px |
| Home EN | 1440 | 6,196 px | 630 px |
| DocuTrail EN | 390 | 18,235 px | — |
| DocuTrail EN | 1440 | 10,035 px | — |

The home page renders 20 `.card` containers and 24 h2/h3 headings.

## 5. What already works well (keep)

These are strengths to preserve, not to redesign away:

1. **Honesty model.** DocuTrail is labelled fictional; all 52 cases show "Not Run"; no pass rate; illustrative reports labelled; stories separate "Completed verification" from "Proposed retest". This is rare and credible.
2. **Data integrity.** Counts come from the CSV. Workbook download is checked byte-for-byte in e2e.
3. **Bilingual + RTL** at the routing level, with per-route metadata and IDs kept LTR inside Arabic text.
4. **Deep-linkable explorer** (cases, requirements, reports, filters in the URL).
5. **Performance and baseline accessibility** are excellent (lab), helped by having no web fonts and few dependencies. Any redesign must not regress these.
6. **Test suite** covers languages, theme persistence, mobile nav, filters, links, downloads and axe.

## 6. Prioritized issues

Severity reflects the effect on the redesign goals and on visitors. **No Critical issues were found**: the site works, builds, and passes its tests.

### High

| ID | Issue | Effect on the visitor | Evidence |
|---|---|---|---|
| H-1 | **Hero looks like a generic template.** Always-dark hero with two blue radial gradients, glowing monogram, pill "facts", and a bordered "At a glance" card, in both light and dark themes. | First impression reads as an AI/SaaS template rather than a personal brand; light-mode users still get a dark block. | `styles.css` ~L1135–1190; `home-en-light-1440-top.png` |
| H-2 | **Mobile hero is ~1.5 screens tall** (1,320–1,352 px at 360–390 px). Name, role, two pills, a 5-line summary, three buttons, an audience line, then the glance card. The CV button wraps to its own row. | A recruiter on a phone scrolls past ~1.5 screens before seeing any work. | §4 table; `home-ar-dark-390-top.png` |
| H-3 | **Homepage carries the whole site.** Hero, 3 story cards, more stories, the DocuTrail feature with an embedded test case, 4 GitHub projects, AI workflow, experience, education, certificates, 5 skill groups, 4 services, contact. 11–12k px on mobile. | High cognitive load; recruiters must pass through technical detail (a full test case) before Experience. No clear single objective. | §4; `small` full-page renders in project files |
| H-4 | **Strongest evidence is under-presented.** The anonymized professional stories (payments, bulk ownership, external sync, tenant validation, localization) are the most valuable content, but appear as three equal small cards plus a two-line text list. Story pages are bullet lists under fixed headings, with no visual explanation. | Visitors may not notice that real, professional QA judgment is the core of the site. | `Home.tsx` Work section; `Other.tsx` StoryPage |
| H-5 | **Recruitment and freelance journeys are mixed.** "Open to QA roles … and to freelance test work" in the hero; freelance services sit inside the Skills section. | Each audience has to filter out the other's content. | `Home.tsx` Hero, Skills |

### Medium

| ID | Issue | Effect | Evidence |
|---|---|---|---|
| M-1 | **Every `.card` lifts and shows an accent bar on hover**, including non-interactive cards (timeline, skills, services). | Suggests clickability where there is none; adds motion noise; reinforces the template feel. | `styles.css` ~L1215–1250 |
| M-2 | **Repetition in the first viewport.** Role appears in header, h1 subline, summary and glance card; ISTQB appears three times. | Dilutes the message; wastes the most valuable space. | `home-en-light-1440-top.png` |
| M-3 | **Weak personal identity.** "IN" monogram, no portrait (`assets.portrait` is `null`), system fonts, generic blue accent. | Site could belong to anyone. | `portfolio.ts` `assets` |
| M-4 | **Pill/badge overuse.** Skills shown as 25+ chips across 5 bordered cards; tools chips on every project; badges on headings. | Visual noise; reads as a keyword list rather than evidence. | Skills section |
| M-5 | **Navigation is anchors only** (Work, Experience, Skills, Contact). DocuTrail, stories and AI workflow are reachable only from in-page links. On inner pages the nav jumps back to home anchors. | Technical visitors cannot reach DocuTrail directly; no sense of site structure. | `Layout.tsx` NAV |
| M-6 | **DocuTrail page is very long** (18k px mobile): why/risk/decision tables, 52-row explorer, 15 requirement blocks, 6 reports, template, summary, files all on one page. Functionality is good; presentation is dense. | Technical visitors can explore, but scanning is slow, especially on mobile. | `docutrail-en-light-1440` full render |
| M-7 | **Credibility inconsistency (content).** The glance card lists "Selenium, TestNG" as tools without qualification, while Skills says Selenium/TestNG were "not used in production work". | A careful reader may question accuracy. | `portfolio.ts` `ui.glance.toolsValue` vs `skillGroups.training` |
| M-8 | **Test gap.** e2e axe uses tags `wcag2a, wcag2aa, wcag21aa` and omits `wcag21a` and `wcag22aa`, so the A-1 failure (WCAG 2.5.3, Level A) is not caught. | Accessibility regressions of this class pass CI. | `tests/e2e/site.spec.ts` L278 |

### Low

| ID | Issue | Effect | Evidence |
|---|---|---|---|
| A-1 | **WCAG 2.5.3 Label in Name** (axe `label-content-name-mismatch`, serious). Brand link has `aria-label="Ibrahim Nahya, home"` while its visible text also includes "Software QA Engineer"; Arabic language switch has `aria-label="التبديل إلى الإنجليزية"` while its visible text is "English". | Speech-input users saying the visible text may not activate the control. | axe on all 9 pages; `Layout.tsx` |
| L-1 | Duplicate dark-theme token blocks (media query and `[data-theme='dark']`) plus a second "polish" layer that overrides earlier rules. | Maintainability; risk of inconsistent tokens during redesign. | `styles.css` L27–60, L1130+ |
| L-2 | Route HTML files contain metadata only; body content renders with JavaScript. `<noscript>` shows only name, email and LinkedIn. | Minor SEO / no-JS limitation; Lighthouse SEO still 100. | `postbuild.mjs` |
| L-3 | System fonts only: appearance differs by OS (Segoe UI/Tahoma on Windows, SF on Apple). | Less control over typographic identity; positive for performance. | `styles.css` `--font`, `--font-ar` |
| L-4 | Footer line "Built with React, TypeScript and Vite. No tracking, no backend." | Developer-facing note on a recruiter-facing page. | `ui.footer` |
| L-5 | Inline text links are shorter than 24 px. | Exempt under WCAG 2.5.8 (inline); noted only. | Playwright scan |
| L-6 | Sitemap lists 16 URLs and omits the 146 case/requirement/report pages even though they are prerendered with canonicals. | Possibly intentional; worth a decision in Phase 09. | `postbuild.mjs` |

## 7. Items that need Ibrahim's input

1. ~~Arabic spelling of your name.~~ **Answered:** Ibrahim writes it "ابراهيم نهيا" (as on the site). Keep as is.
2. **Answered: keep public.** Phone and WhatsApp are public (`+962 78 033 7075`) on the site and in the CV. Keep public, or limit to email + LinkedIn?
3. **Answered: reword in Phase 02, reflecting that he was the sole QA.** "Led QA for an integration with an external government platform" (hero summary). The matching story describes an "external registration system". Confirm the wording you are comfortable with publicly.
4. **Answered: a real portrait will be supplied.** Portrait. No photo exists in the repo. Will you supply a real photograph later? (A labelled placeholder will be used until then.)
5. **Answered: recruitment first.** Primary audience. The brief says recruitment first, freelance second. Confirm.

## 8. Risk assessment for the redesign

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Losing the honesty model (Not Run, illustrative, anonymized labels) during visual simplification | Medium | High | Keep labels as a design-system requirement; keep existing e2e assertions. |
| Breaking deep links (`/#work`, `/stories/…`, case/requirement/report URLs) when adding pages | Medium | High | Extend `postbuild.mjs` route list; keep old anchors as redirects/aliases; add link tests. |
| Performance regression from web fonts / images | Medium | Medium | Self-host subsetted fonts only if approved; measure before/after with the same Lighthouse setup. |
| RTL regressions in new layouts | Medium | Medium | Use logical CSS properties; screenshot both languages each phase. |
| Leaking confidential details while making stories more visual | Low | High | Keep denylist test; label reconstructions; review each story diagram. |
| Scope creep across phases | Medium | Medium | Backlog for out-of-phase findings. |
