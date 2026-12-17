# Progress

**Current phase:** — · **Status:** Phases 00–11 done; the redesign is live (2026-12-17)

| Phase | Description | Status | Approved |
|---|---|---|---|
| 00 | Baseline audit | Approved | Yes (2026-12-17) |
| 01 | UX strategy | Approved | Yes (2026-12-17) |
| 02 | Personal branding | Approved | Yes (2026-12-17) |
| 03 | Design system | Approved | Yes (2026-12-17) |
| 04A | Navigation and hero | Approved | Yes (2026-12-17) |
| 04B | Selected work | Approved | Yes (2026-12-17) |
| 04C | Homepage completion | Approved | Yes (2026-12-17) |
| 05A | Work overview | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 05B | Case study template | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 05C | Case study migration | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 06A | QA Lab overview | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 06B | DocuTrail overview | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 06C | Test case explorer | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 06D | Reports and documentation | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 07A | About and experience | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 07B | Skills and expertise | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 07C | Contact and services | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 08 | Responsive, RTL, themes | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 09 | Accessibility, performance, SEO | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 10 | Final QA | Done (approved in advance, D-045) | Yes (2026-12-17, D-045) |
| 11 | Deployment | Done | Yes (2026-12-17, «انشر هسا يلا») |

Statuses: Not started · Planning · In progress · Ready for review · Revision required · Blocked · Approved.

## Log

- 2026-12-17 — Phase 00 plan approved by Ibrahim (also approved saving docs on a separate branch). Audit performed; docs created on branch `redesign/phase-00`.

- 2026-12-17 — Phase 00 approved by Ibrahim. Answers: name "ابراهيم نهيا"; phone/WhatsApp stay public; reword the government-integration line (he worked as sole QA); portrait coming; recruitment is the homepage goal. Phase 01 plan presented.

- 2026-12-17 — Phase 01 plan approved by Ibrahim. Delivered IA.md, migration matrix (CONTENT_INVENTORY), 15 wireframes on branch `redesign/phase-01`. D-011 decided: option A (`/lab/docutrail/`).

- 2026-12-17 — Phase 01 approved by Ibrahim. Phase 02 plan presented.

- 2026-12-17 — Phase 02 plan approved by Ibrahim. Delivered CONTENT_STRATEGY.md and COPY_DECK.md on `redesign/phase-02`. Five questions (Q-1…Q-5) open.

- 2026-12-17 — Phase 02 approved. Answers: show 500+ / 750+ figures; Playwright used with Claude while learning; open to Amman, remote, relocation; add print and concurrent-payment case studies in 05C. Hero headline H-B chosen. Phase 03 plan presented.

- 2026-12-17 — Phase 03 plan approved. Delivered tokens, base components, preview, token tests, A-1 fix on `redesign/phase-03`. D-021 decided: IBM Plex (option A).

- 2026-12-17 — Phase 03 approved. Ibrahim allows naming his employer, FekraAI, on the site (D-025; hero and experience only). Phase 04A plan presented.

- 2026-12-17 — Phase 04A plan approved (Arabic employer name «فكرة للذكاء الاصطناعي» confirmed). Implemented on `redesign/phase-04a`: IBM Plex fonts, tokens wired into the app, old stylesheet bridged, new header and mobile menu, new hero with portrait and approved copy, employer named in hero and experience, privacy denylist updated, tests updated and added. Ready for review.

- 2026-12-17 — Revision requested by Ibrahim: the headline. He chose "Software QA for SaaS products in Arabic and English." (D-033). Applied, tests re-run. Ready for review again.

- 2026-12-17 — Phase 04A approved by Ibrahim («بلش»). Repeated "Arabic and English" removed from the hero intro (D-034). Phase 04B plan presented.

- 2026-12-17 — Phase 04B plan approved («موافق»). Implemented on `redesign/phase-04b`: "Selected work" section with the three featured case studies, approved teasers, one simplified diagram each (built only from the case study text, D-035), one "Read the case study" link each, and a short "More case studies" list. The DocuTrail, personal projects and AI workflow blocks moved unchanged into a new "QA Lab" section (D-036; rebuilt in 04C). Phone height target only partly met (D-037). Ready for review.

- 2026-12-17 — D-037 answered by Ibrahim: on phones only the lead case keeps its diagram (his first tap, "keep all three", was a mistake). Applied: Selected work at 390 px is now EN 1,562 px, AR 1,477 px. New e2e test; checks re-run. Ready for review.

- 2026-12-17 — Ibrahim corrected case study S-01 (D-039): a switched-off service still accepts the purchase and adds the credits; it stays off until turned on. Diagram, finding and proposed retest corrected. Selected work at 390 px now EN 1,584 px, AR 1,519 px. Ready for review.

- 2026-12-17 — Phase 04B approved by Ibrahim («تم كمل»). S-01 title kept for now. Real anonymized samples deferred (B-21). Phase 04C plan presented.

- 2026-12-17 — D-040 answered (holding pages). Phase 04C plan approved («موافق»). Implemented on `redesign/phase-04c`: QA Lab preview, About preview and contact block on home; new footer on every page; holding pages `/about/` and `/contact/` with the old sections unchanged; About and Contact nav links go to them; unused old CSS removed. Home at 390 px: EN 4,936 px, AR 4,922 px (was 10,506 / 10,520; target ≤ 4,600 px, partly met, D-044). Ready for review.

- 2026-12-17 — Phase 04C approved by Ibrahim («موافق عكل اشي»). He then asked Claude to finish all remaining phases without stopping for plans or reviews («ترسلش اشي، خلص كل اشي يلا», «موافق عكل الي حتعمله بالبورتفوليو»), D-045. Deployment (Phase 11) will still be confirmed once before it happens.

- 2026-12-17 — Phase 05A done on `redesign/phase-05a`: Work page `/work/` (EN/AR) with the approved intro and anonymization note and all five case studies, featured first (area · technique, title link, one-line risk). Nav Work → `/work/` (`aria-current` page; case studies true). Home "More case studies" list replaced by the approved "All 5 case studies" link (IA §6). Case study back links go to `/work/`.

- 2026-12-17 — Phase 05B done on `redesign/phase-05b`: case study template (`src/pages/CaseStudy.tsx`) with a you-are-here line, label and area, title, optional summary, diagram, risk, role, approach, observations, completed verification, labelled proposed retest, attribution, next case study and contact line. Case studies moved to `/work/<slug>/`; `/stories/<slug>/` (EN, AR) now are static redirect pages (meta refresh, canonical, noindex, query and hash kept) plus an in-app alias. Sitemap lists only the new URLs.

- 2026-12-17 — Phase 05C done (approved in advance, D-045): the three-line summary (Problem, My role, Outcome so far) from COPY_DECK §5 added to all five case studies in EN and AR; each line checked against the story text. Story titles and body text unchanged. New case studies (B-10) and real samples (B-21) still wait for Ibrahim's details. Full axe, overflow and Lighthouse run for 05A–05C.

- 2026-12-17 — Phase 06A done (approved in advance, D-045): new QA Lab page `/lab/` (intro, DocuTrail with label, counts and always-visible limits, four practice projects each labelled, AI teaser), AI workflow moved to `/lab/ai-workflow/` with a redirect from `/ai-workflow/`, rebuilt without cards and with a "You are here" trail to QA Lab (B-27 half done). Nav QA Lab now goes to `/lab/`. Home QA Lab block links to `/lab/` and hides project summaries on phones (B-25).

- 2026-12-17 — Phase 06B done (approved in advance, D-045): DocuTrail moved to `/lab/docutrail/` (D-011 option A). The old one-page overview became an overview plus three pages: `/lab/docutrail/cases/` (explorer), `/lab/docutrail/requirements/`, `/lab/docutrail/reports/` (reports, templates, files). 74 old paths per language get redirect pages (160 redirect pages in total, as planned in IA §8); old anchors (#explorer, #requirements, #reports, #bug-template, #files) go to their new pages and keep the query. Every DocuTrail page has a "You are here" trail through QA Lab (B-27 done). Sample case TC-021 shown on the overview (B-23 done).

- 2026-12-17 — Phase 06C done (approved in advance, D-045): `/lab/docutrail/cases/` and the 52 case pages restyled. Filters sit on the page (no boxed panel), rows are hairline-separated with ID, title and "Category · Priority" as plain text, a plus/minus disclosure marker, and the case page has the Fictional and Not Run labels in its meta line and the honesty line under the title. Status badges across DocuTrail now render as design-system labels. Search, filters, URL state, keyboard toggling and the empty state work as before.

- 2026-12-17 — Phase 06D done (approved in advance, D-045): `/lab/docutrail/requirements/`, `/lab/docutrail/reports/` and their 15 + 6 detail pages restyled as hairline lists with labels (no cards, chips or tinted notice boxes). Bug report template and test summary template are their own sections with a Template label; severity guide as rows; the workbook download (unchanged file, same SHA-256) is a primary button on the overview and on the reports page `#files`. Heading levels fixed across DocuTrail (no skipped levels). All 176 route pages checked for overflow and console errors.

- 2026-12-17 — Phase 07A done (approved in advance, D-045): `/about/` rebuilt from the holding page. Order (IA §11): portrait and the two intro paragraphs (COPY_DECK §7), At a glance (role, focus, certification, tools fixed to Jira, Postman, Chrome DevTools, a separate Practice projects line for Selenium/TestNG etc. per B-03, languages), Experience `#experience`, Education, Certificates and training, Languages, Skills `#skills` (plain grouped text, no chips; evidence links in 07B), How I work (with a link to the AI workflow), CV download. Experience bullets, education, certificates and languages keep their text.

- 2026-12-17 — Phase 07B done (approved in advance, D-045): `/about/#skills` shows the five existing groups as plain text (no bars, meters or chips). Four groups link to where the skill is shown on this site (case studies and DocuTrail; practice projects in the QA Lab; the AI workflow). The approved Playwright line (COPY_DECK §7, Q-2, B-11) sits under Currently learning. Skill items themselves are unchanged.

- 2026-12-17 — Phase 07C done (approved in advance, D-045): `/contact/` rebuilt with two split blocks. Hiring for a QA role (`#contact`): approved line, where I can work (the approved availability line), every contact link as a labelled row (email, LinkedIn, GitHub, WhatsApp, phone), CV download. Testing for your product (`#services`): intro, the four services unchanged, links to case studies and DocuTrail as examples, How to start (approved text) with Email and WhatsApp buttons. No form. The 404 view uses the new page head. Legacy card, section, button and contact-list CSS removed (`styles.css` 394 → 270 lines).

- 2026-12-17 — Phase 08 done (approved in advance, D-045): 15 key pages × EN/AR × light/dark at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px (720 page checks) for horizontal overflow, elements outside the viewport, interactive targets under 24 px and console errors. Fixed: the Arabic header at 320 px was 1–14 px too wide (smaller CV and menu labels and gap under 360 px); "عني" in the header and footer nav was under 24 px wide (min-width); DocuTrail ID links under 24 px tall (min-height); the contact email broke mid-word at 320 px (labels above values under 480 px). Firefox and WebKit are not installed in this environment and could not be checked (B-09 stays open for that part).

- 2026-12-17 — Phase 09 done (approved in advance, D-045). Fonts: each language now preloads its own two body font files (400 and 600) from `postbuild.mjs`; the Arabic case study's layout shift went from 0.127 to 0 and every measured page is at CLS 0 (D-062). Icons: favicon, Apple touch icon and the social preview image redrawn in the new palette with the same text (D-063). Old home anchors `/#experience`, `/#skills`, `/#hero-glance` and `/#personal-projects` now go to their new place on About and QA Lab (D-064, B-24). DocuTrail detail pages each have their own description, in the static page and in the app; before, 74 pages per language shared one (D-065). Sitemap keeps detail pages out (D-065, B-06). Prerendering is deferred (D-066, B-07). In-app links to a #section now wait up to 10 frames for the new page before scrolling, which removed a flaky redirect test. Keyboard: 18 pages × 2 widths tabbed through, every stop visible with a focus ring, no positive tabindex.

- 2026-12-17 — Phase 10 done (approved in advance, D-045): full regression on the final code. Unit 32/32; e2e 81/81 (twice locally, and once in a clean clone with `npm ci` and `CI=1`, the same steps as the CI workflow); CV text check OK; axe on 26 pages × 2 widths × 2 themes (104 scans), 0 violations; all 176 route pages at 360 and 1280 px with no overflow and no console errors; width sweep at 320/390/768/1280 (240 checks) clean; Lighthouse mobile on 17 pages: English 99, Arabic 96–97, accessibility, best practices and SEO 100 on all; meta: 0 duplicate titles or descriptions. Downloads (CV PDF, DocuTrail workbook), DocuTrail CSV data and the CI workflow are byte-identical to `main`. String check against the end of 04C: 70 strings added or changed, 0 removed; the 27 written by Claude are listed in COPY_DECK. `npm audit`: 0 in the shipped site (`--omit=dev`); 3 in the test runner (vitest 3) stay open (D-067, B-15).

- 2026-12-17 — Phase 11 done on Ibrahim's go-ahead («انشر هسا يلا»): `main` fast-forwarded from `4f327b4` to `431dc1d` (all phase branches), CI run 50138973808 (`workflow_dispatch`, deploy=true): test and deploy jobs passed. Live check in a browser: English home, Arabic About (new intro without the degree, D-068), and the old URL `/work/docutrail/#explorer` landing on `/lab/docutrail/cases/`.

## Last completed task

Phase 11 Deployment: the redesign is live at https://ibrahimanahya.github.io/.

## Next recommended action

After launch: Ibrahim's content items (B-10, B-21, B-22, Postman wording), then B-07 prerender, B-15 vitest upgrade, B-09 other browsers. Rollback if ever needed: redeploy `4f327b4` (the pre-redesign site).

## Outstanding issues

See AUDIT.md §6 (5 High, 8 Medium, 7 Low; no Critical) and BACKLOG.md.

## Latest verification results (2026-12-17, Phase 04C, branch `redesign/phase-04c`)

- typecheck: pass · build: pass (166 route pages, sitemap 20 URLs) · unit: 31/31 · e2e: 51/51 (Chrome, desktop + Pixel 7 projects)
- No horizontal overflow and no console errors: all 166 route pages at 360 and 1280 px; 9 key pages (incl. `/about/`, `/contact/`) × EN/AR × 5 widths × 2 themes
- axe (WCAG 2.0/2.1/2.2 A+AA tags, all impacts): 0 violations in 52 scans (13 pages × light/dark × 390/1280)
- Lighthouse lab (one run each): home mobile 98/100/100/100 (LCP 2.0 s), Arabic home mobile 98 (LCP 2.2 s), home desktop 100s, `/about/` mobile 98, `/ar/contact/` mobile 98
- Home page height at 390 px: EN 4,936 px, AR 4,922 px (was 10,506 / 10,520); at 1440 px: EN 4,055 px, AR 4,196 px (was 6,790 / 7,085)

## Phase 04B verification results (2026-12-17, branch `redesign/phase-04b`)

- typecheck: pass · build: pass · unit: 31/31 · e2e: 37/37 after the D-037 revision (35/35 before it) (Chrome, desktop + Pixel 7 projects)
- No horizontal overflow and no console errors: all 162 route pages at 360 and 1280 px; 7 key pages × EN/AR × 5 widths × 2 themes; Selected work × EN/AR × 390/1440 × 2 themes
- axe (WCAG 2.0/2.1/2.2 A+AA tags, all impacts): 0 violations in 36 scans (9 pages × light/dark × 390/1280, menu open on phones)
- Lighthouse lab (local, one run each): home mobile 98/100/100/100 (LCP 2.1 s; 2.0 s after the revision), Arabic home mobile 97/100/100/100 (LCP 2.2 s), home desktop 100s
- Selected work height: phone 390 px EN 1,584 px, AR 1,519 px after the D-037 and D-039 revisions (was 1,902 / 1,795; target ≤1,688 px, now met); desktop 1440 px EN 1,321 px, AR 1,273 px (unchanged)

## Phase 04A verification results (2026-12-17, branch `redesign/phase-04a`)

- typecheck: pass · build: pass · unit: 30/30 · e2e: 30/30 (Chrome, desktop + Pixel 7 projects)
- No horizontal overflow and no console errors: all 162 route pages at 360 and 1280 px; 7 key pages × EN/AR × 5 widths × 2 themes
- axe (WCAG 2.0/2.1/2.2 A+AA tags, all impacts): 0 violations in 36 scans (9 pages × light/dark × 390/1280, menu open on phones)
- Lighthouse lab (local, one run each): home mobile 98/100/100/100, desktop 100s; Arabic home mobile 97; DocuTrail mobile 98

## Baseline verification results (2026-12-17, commit 4f327b4)

- typecheck: pass · build: pass · unit: 18/18 · e2e: 25/25
- No horizontal overflow at 360–1920 px (EN/AR, light/dark); no console errors
- axe (WCAG 2.0/2.1/2.2 A+AA tags): one rule fails site-wide, `label-content-name-mismatch` (A-1)
- Lighthouse lab (local): 100/100/100/100 for home and DocuTrail, mobile and desktop
