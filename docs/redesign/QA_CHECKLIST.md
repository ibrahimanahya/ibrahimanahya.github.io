# QA checklist

Status values: Not run · Pass · Fail · Partial · Not applicable. "Baseline" column = result on commit 4f327b4 (2026-12-17).

## Automated suites

| Check | Command | Baseline |
|---|---|---|
| Type check | `npm run typecheck` | Pass |
| Build + route pages + sitemap | `npm run build` | Pass (162 route pages, 16 sitemap URLs) |
| Unit (CSV counts, bilingual content, denylist on src and dist) | `npm test` | Pass 18/18 |
| E2E (languages, RTL, theme persistence, mobile nav, explorer, links, downloads, axe) | `PW_CHROME_PATH=/usr/bin/google-chrome npm run test:e2e` | Pass 25/25 |
| CV PDF text check | `python3 -I scripts/verify_cv_pdf.py public/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf` | Not run locally (runs in CI) |

## Functional

| ID | Case | Baseline |
|---|---|---|
| F-01 | `/`, `/ar/` load; language switch keeps path, query and hash; preference persists | Pass (e2e) |
| F-02 | Theme System/Light/Dark; persists across reload; system dark respected | Pass (e2e) |
| F-03 | Anchors `/#work`, `/#experience`, `/#skills`, `/#contact` scroll and focus | Pass (e2e nav) |
| F-04 | Deep links load directly in both languages (stories, cases, requirements, reports, ai-workflow) | Pass (e2e) |
| F-05 | Explorer: search, module/category/priority filters, reset, no-results state, keyboard open | Pass (e2e) |
| F-06 | Requirement ↔ case linking; reports link to matching cases | Pass (e2e) |
| F-07 | CV PDF and workbook download (workbook byte-identical) | Pass (e2e) |
| F-08 | No broken internal links; external links only from approved list | Pass (e2e) |
| F-09 | Unknown path shows 404 page in both languages | Pass (screenshot) |
| F-10 | Mobile menu opens, traps Escape, closes on navigation | Pass (e2e) |

## Responsive (no horizontal overflow, readable, usable)

| Width | Home EN/AR light/dark | Inner pages |
|---|---|---|
| 320 | Not run | Not run |
| 360 | Pass (no overflow) | Not run |
| 390 | Pass (no overflow) | Pass (7 pages, EN/AR) |
| 430 | Not run | Not run |
| 768 | Pass (no overflow) | Not run |
| 1024 | Pass (no overflow) | Not run |
| 1280 | Not run | Not run |
| 1440 | Pass (no overflow) | Pass (7 pages, EN/AR) |
| 1920 | Pass (no overflow) | Not run |

## Accessibility

| ID | Check | Baseline |
|---|---|---|
| A-01 | axe WCAG 2.0/2.1/2.2 A+AA, 9 pages × 2 themes | Fail: `label-content-name-mismatch` on brand link (all pages) and Arabic language switch |
| A-02 | Colour contrast (axe) | Pass |
| A-03 | Keyboard: skip link, menu, explorer toggles | Partial (covered by e2e for menu and case details; full manual pass not run) |
| A-04 | Screen reader manual check | Not run |
| A-05 | 200% / 400% zoom reflow | Not run |
| A-06 | Reduced motion | Not run (CSS rule exists) |

## Performance and SEO (lab)

| Check | Baseline |
|---|---|
| Lighthouse mobile, home | Perf 100, A11y 100, BP 100, SEO 100; LCP 1.5 s, CLS 0, TBT 10 ms |
| Lighthouse desktop, home | 100/100/100/100; LCP 0.4 s |
| Lighthouse mobile, DocuTrail | 100/100/100/100; LCP 1.5 s, TBT 40 ms |
| Lighthouse desktop, DocuTrail | 100/100/100/100; LCP 0.3 s |
| Bundle | JS 92.6 kB gzip, CSS 5.3 kB gzip |

## Browsers

| Browser | Baseline |
|---|---|
| Chrome (headless, Linux) | Tested |
| Chrome-based desktop browser (Claude app, Windows) | Live site loaded; asset hashes checked only |
| Firefox | Not tested |
| Safari / WebKit | Not tested |
| Real mobile devices | Not tested (Pixel 7 emulation only) |

## Deployment

| Check | Baseline |
|---|---|
| Live site serves the same build as `main` | Pass (asset hashes match) |
| Deploy is manual-only in CI | Verified in `ci.yml` |

## Phase 03 checks (2026-12-17)

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run build` | Pass; CSS bundle hash unchanged (`index-OJEXOA5P.css`), so live styles are untouched. JS changed only by the two removed `aria-label`s. |
| `npm test` | Pass 26/26 (new: 8 design-token tests) |
| e2e with wider axe tags (wcag2a/2aa/21a/21aa/22aa) | Pass 25/25 |
| Preview page: axe (same tags), EN/AR, light/dark, 390 and 1440, three font options | 0 violations; no horizontal overflow |
| Preview: English page does not download the Arabic font | Pass (after fix) |
| Arabic rendering in metadata | Found broken letter joining in mono text; fixed (rule D in DESIGN_SYSTEM) |

## Phase 04A checks (2026-12-17)

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run build` | Pass; 162 route pages, 404, sitemap (16 URLs). CSS 24.8 kB (6.0 kB gzip), JS 289.8 kB (92.8 kB gzip). Fonts: Plex Sans latin 400/600 (22.6 + 24.3 kB woff2), Plex Mono latin 400 (14.7 kB), Plex Sans Arabic arabic 400/600 (42.9 + 45.7 kB). |
| `npm test` (unit) | Pass 30/30. New or changed: token import order, base.css still not imported, old stylesheet has no palette, only five font files, soft-tint contrast pairs, approved figures only (500+, 750+), employer named only in hero intro and experience. Guards were checked by breaking them on purpose (a story naming the employer, a third figure): both tests failed as expected, then the data was restored. |
| e2e (Chrome) | Pass 30/30. New: hero fits 390 × 844 with the header (EN, AR); desktop header contents; `aria-current` on QA Lab and Work; English pages do not request the Arabic font. Changed: hero text, language link name "عربي", menu selectors and targets, dark background `rgb(17, 21, 19)`. |
| Hero height at 390 × 844 (header + hero) | EN 815 px, AR 809 px with H-B; after the new headline (D-033): EN 771 px, AR 751 px (≤ 844) |
| Horizontal overflow | None: 162 route pages at 360 and 1280 px; key pages at 360/390/768/1024/1440, EN/AR, light/dark. One regression found and fixed: Arabic DocuTrail filters at 360 px (long option labels in the new font). |
| Console errors | None in any of the runs above |
| axe, all impacts, WCAG 2.0/2.1/2.2 A+AA | 0 violations, 36 scans (home, DocuTrail, case, requirement, two stories, AI workflow; EN/AR; light/dark; 390/1280; menu open on phones). The Phase 00 failure A-1 is gone. |
| Keyboard order, desktop | Skip link → wordmark → Work → QA Lab → About → Contact → عربي → System → Light → Dark → CV (PDF) → hero buttons; 2 px focus ring on each |
| Mobile menu | Opens, Escape closes and returns focus, closes on navigation (e2e) |
| Lighthouse mobile, home EN (before → after, same machine, one run) | 99 → 98 performance; 100/100/100 others; LCP 1.6 → 2.0 s; CLS 0; page weight 98 → 167 KB |
| Lighthouse desktop, home EN | 100 → 100; LCP 0.3 → 0.5 s; CLS 0.001 |
| Lighthouse mobile, home AR | 100 → 97; LCP 1.5 → 2.3 s; CLS 0.003; 98 → 254 KB |
| Lighthouse mobile, DocuTrail EN | 99 → 98; LCP 1.6 → 2.0 s; CLS 0.019 |
| Browsers | Chrome only (headless). Firefox, WebKit and real devices not tested. |

### Phase 04A revision: new headline (D-033), 2026-12-17

| Check | Result |
|---|---|
| typecheck, unit | Pass; 30/30 |
| e2e (Chrome) | Pass 30/30 (headline constants updated) |
| axe, all impacts, 36 scans | 0 violations |
| Overflow, 7 key pages × EN/AR × 5 widths × 2 themes | None; no console errors |
| Lighthouse (one run each) | Home mobile 98 (LCP 2.0 s, CLS 0); Arabic home mobile 97 (LCP 2.2 s); home desktop 100 |

## Phase 04B checks (2026-12-17)

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run build` | Pass; 162 route pages, 404, sitemap (16 URLs). CSS 31.2 kB (7.0 kB gzip), JS 294.0 kB (93.9 kB gzip). No new dependency. |
| `npm test` (unit) | Pass 31/31. New: each featured story has a teaser and a diagram of the expected kind, diagram text has no digits, non-featured stories have no diagram. Changed: CSS import order includes `components.css` and `home.css`. The no-digit guard was checked by adding a digit to a diagram row on purpose: the test failed, then the data was restored. |
| e2e (Chrome) | Pass 35/35. New (EN and AR): three cases in order with their titles; one diagram each; one link each to `/stories/<slug>/` (with `/ar/`); the defect marker and failure note are visible; two "More case studies" links; no card, badge or eyebrow classes in the section; decision table has column and row headers; Arabic arrow points left; QA Lab block still holds DocuTrail, its button, four personal projects and the AI workflow link. |
| Selected work height | Phone 390 px: EN 1,902 px, AR 1,795 px. Target ≤ 1,688 px: **partly met** before the revision below (D-037). Old Work section: 4,531 / 4,455 px (it also held the QA Lab block). Desktop 1440 px: EN 1,321 px, AR 1,273 px. |
| Horizontal overflow | None: 162 route pages at 360 and 1280 px; 7 key pages × EN/AR × 360/390/768/1024/1440 × light/dark; Selected work × EN/AR × 390/1440 × light/dark |
| Console errors | None in any of the runs above |
| axe, all impacts, WCAG 2.0/2.1/2.2 A+AA | 0 violations, 36 scans (same pages as 04A; home includes the new section) |
| Keyboard order (390 px, EN and AR) | Hero CV button → three "Read the case study" links → two "More case studies" links → QA Lab; 2 px focus ring, each in view when focused. Diagrams have no focusable parts. |
| Lighthouse mobile, home EN (one run) | 98 / 100 / 100 / 100; LCP 2.1 s; CLS 0; TBT 10 ms |
| Lighthouse mobile, home AR | 97 / 100 / 100 / 100; LCP 2.2 s; CLS 0.003 |
| Lighthouse desktop, home EN | 100 / 100 / 100 / 100; LCP 0.5 s; CLS 0.001 |
| Arrows hidden from screen readers | CSS `content: '→' / ''`, with a plain `content` first for browsers that do not support the alt-text form (checked that both survive the build). Added after the full runs; unit 31/31 and the 5 Selected work e2e tests re-run and pass. |
| Browsers | Chrome only (headless). Firefox, WebKit and real devices not tested. |
| Screen reader | Not tested with a real screen reader; structure checked by axe and by the e2e role queries (table headers, list, links). |

### Phase 04B revision: only the lead diagram on phones (D-037), 2026-12-17

| Check | Result |
|---|---|
| Change | `home.css`: below 600 px, the diagrams of the second and third case are hidden (`display: none`). Teasers, links and the lead diagram stay. Nothing removed from the data. |
| Selected work height at 390 px | EN 1,562 px, AR 1,477 px (target ≤ 1,688 px): **met**. Desktop unchanged (EN 1,321 px, AR 1,273 px). |
| typecheck, build, unit | Pass; unit 31/31 (no data change) |
| e2e (Chrome) | Pass 37/37. New (EN, AR): at 390 px the lead diagram is visible, the other two hidden, all teasers and links visible; at 768 px all three diagrams visible. Checked by removing the rule on purpose: both new tests failed, then the rule was restored. |
| axe, 36 scans | 0 violations |
| Overflow and console errors | None: 7 key pages × EN/AR × 5 widths × 2 themes; Selected work × EN/AR × 390/1440 × 2 themes |
| Lighthouse mobile, home EN (one run) | 98 / 100 / 100 / 100; LCP 2.0 s; CLS 0 |
| Not re-run | All-routes overflow scan (CSS change only affects the home page) and Lighthouse for the Arabic home and desktop |

### Phase 04B revision: S-01 expected result corrected by Ibrahim (D-039), 2026-12-17

| Check | Result |
|---|---|
| Change | `portfolio.ts` only: S-01 diagram rows, third finding, proposed retest (one step added). No layout change. |
| typecheck, build, unit | Pass; unit 31/31 (no digits in diagram text) |
| e2e (Chrome) | Pass 37/37 (row headers "Off"/"On" and the defect note are unchanged) |
| axe, 36 scans (includes the S-01 case study page) | 0 violations |
| Selected work height at 390 px | EN 1,584 px, AR 1,519 px (≤ 1,688 px); desktop unchanged (EN 1,321 px, AR 1,273 px); no overflow, no console errors |
| Not re-run | Lighthouse and the all-routes overflow scan (text change only) |

## Phase 04C checks (2026-12-17)

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run build` | Pass; 166 route pages (+ `/about/`, `/contact/` in EN and AR), 404, sitemap 20 URLs. No new dependency. |
| `npm test` (unit) | Pass 31/31 (no unit change needed: no new figures; employer still named only in hero intro and `experience[0]`, which the About preview reads) |
| e2e (Chrome) | Pass 51/51. New: QA Lab preview (label, CSV counts, "no test was executed", Open DocuTrail, practice label, 4 projects, AI link); About preview (text, three facts, link to `/about/`); contact block (Email me, LinkedIn, CV, freelance link to `/contact/#services`); no `#experience`, `#skills`, `#services` on home; no card, badge, chip or eyebrow classes in the new sections; About and Contact pages in EN/AR (h1, title, experience, skills, five contact links, CV, four services, `aria-current`); the freelance link lands on `#services`; footer on 5 pages (honesty line, 4 nav links, language link, contact links, no developer line); TC-021 case page still shows the sample case. Changed: language switch clicks are scoped to the header (the footer has a second language link); mobile nav About/Contact go to pages; link and axe page lists include the new pages. |
| Moved code unchanged | Experience, Skills and Contact components compared line by line with the 04B home page: identical, except the contact h2 text (approved "Hiring for a QA role") and the services block, now its own `#services` section |
| Home height | 390 px: EN 4,936 px, AR 4,922 px (was 10,506 / 10,520). Target ≤ 4,600 px: **partly met** (D-044). 1440 px: EN 4,055 px, AR 4,196 px (was 6,790 / 7,085). |
| Horizontal overflow and console errors | None: 166 route pages at 360 and 1280 px; 9 key pages × EN/AR × 360/390/768/1024/1440 × light/dark |
| axe, all impacts, WCAG 2.0/2.1/2.2 A+AA | 0 violations, 52 scans (13 pages incl. `/about/`, `/ar/about/`, `/contact/`, `/ar/contact/`; light/dark; 390/1280; menu open on phones for home) |
| Keyboard order (1280 EN, 390 AR) | … More case studies → Open DocuTrail → AI workflow → 4 project links → More about me → Email me → LinkedIn → CV → freelance link → footer (4 nav, language, email, LinkedIn, GitHub, CV) → back to skip link. 2 px focus ring on each; each in view when focused. |
| Lighthouse mobile (one run each) | Home EN 98/100/100/100, LCP 2.0 s, CLS 0, 156 KB; home AR 98, LCP 2.2 s; `/about/` 98, LCP 1.8 s; `/ar/contact/` 98, LCP 2.1 s |
| Lighthouse desktop, home EN | 100/100/100/100; LCP 0.4 s; CLS 0.001 |
| Browsers | Chrome only (headless). Firefox, WebKit and real devices not tested. |
| Screen reader | Not tested with a real screen reader. |

## Phase 05A checks (2026-12-17)

| Check | Result |
|---|---|
| typecheck, build | Pass; 168 route pages, sitemap 22 URLs |
| unit | 31/31 (import-order test now includes `pages.css`) |
| e2e (Chrome) | 55/55. New: Work page EN/AR (h1, title, label, 5 items in order, risk lines, no cards, `aria-current`), case study → back to Work, home "All 5 case studies" link. Changed: mobile nav Work goes to `/work/`; link check and axe include `/work/`, `/ar/work/`. |
| Visual check | `/work/` at 390 (EN, light) and 1440 (AR, dark): no overflow, no console errors |
| Home height at 390 px | EN 4,832 px (was 4,936) |
| Full axe, all-routes overflow, Lighthouse | Run at the end of 05C for 05A–05C together |

## Phase 05B checks (2026-12-17)

| Check | Result |
|---|---|
| typecheck, build | Pass; 168 route pages + 10 redirect pages, sitemap 22 URLs (no `/stories/`) |
| unit | 32/32 (new: slug guard) |
| e2e (Chrome) | 59/59. New: template in EN/AR (breadcrumb, label, diagram, labelled proposed retest, next case link, email, no cards); old `/stories/` URLs land on `/work/` with `?query#hash` kept, and the static page has meta refresh, canonical and noindex; sitemap has new URLs only. Changed: tests that used `/stories/` now use `/work/<slug>/`. |
| Visual check | `/work/partial-external-sync/` at 390 light, `/ar/work/payment-disabled-service/` at 1440 dark: no overflow, no console errors |

## Phase 05C checks (2026-12-17)

| Check | Result |
|---|---|
| Typecheck, build | Pass (168 route pages, 10 redirect pages, sitemap 22 URLs) |
| Unit | 32/32 |
| e2e | 60/60 (new: every case study shows Problem, My role, Outcome so far in EN and AR) |
| axe (WCAG 2.2 AA) | 56 scans (14 pages incl. `/work/`, `/ar/work/`, three case studies, `/about/`, `/ar/contact/` × 390/1280 × light/dark): 0 violations |
| Overflow | 178 routes at 360/1280: clean. 13 key pages × EN/AR × 5 widths × 2 themes: no overflow, no console errors. Nav current state correct (Work = page on `/work/`, true on case studies; QA Lab true on DocuTrail and AI workflow) |
| Lighthouse mobile | `/work/` 99/100/100/100; `/work/payment-disabled-service/` 98/100/100/100; `/work/partial-external-sync/` 98; `/ar/work/payment-disabled-service/` 97; `/ar/work/partial-external-sync/` 91–93 with CLS 0.127 (Arabic font swap re-wraps the summary; see B-14, Phase 09) |
| Visual | `/ar/work/partial-external-sync/` at 390 light and `/work/payment-disabled-service/` at 1440 dark checked by screenshot |

## Phase 06A checks (2026-12-17)

| Check | Result |
|---|---|
| Typecheck, build | Pass (170 route pages, 12 redirect pages, sitemap 24 URLs; `/ai-workflow/` left the sitemap, `/lab/` and `/lab/ai-workflow/` joined) |
| Unit | 32/32 |
| e2e | 66/66 (new: QA Lab page EN/AR, AI workflow under QA Lab with 9 steps and 4 guardrails, `/ai-workflow/` redirect keeps query and hash; nav current state; mobile menu QA Lab goes to `/lab/`; link check and axe lists include `/lab/`) |
| axe | 20 scans (`/`, `/lab/`, `/ar/lab/`, `/lab/ai-workflow/`, `/ar/lab/ai-workflow/` × 390/1280 × light/dark): 0 violations |
| Overflow | `/`, `/lab/`, `/lab/ai-workflow/`, `/work/docutrail/` × EN/AR × 5 widths × 2 themes: clean, no console errors |
| Lighthouse mobile | `/lab/` 98/100/100/100; `/ar/lab/ai-workflow/` 98/100/100/100 |
| Home height at 390 px | 4,681 px (was 4,832) |
| Unused CSS | `.workflow`, `.step-num`, `.who`, `.h3-size`, `.story` removed from `styles.css` |

## Phase 06B checks (2026-12-17)

| Check | Result |
|---|---|
| Typecheck, build | Pass (176 route pages, 160 redirect pages, sitemap 30 URLs; no `/work/docutrail/` URL in the sitemap) |
| Unit | 32/32 |
| e2e | 73/73 (new: overview EN/AR with trail, label, limits, three links, sample case, workbook; detail trail back to Requirements; nine old URLs and anchors land on the right new page with the query kept; static redirect page for a case; existing explorer, linking, report and download tests moved to the new URLs) |
| axe | 28 scans (overview EN/AR, cases, AR requirements, reports, TC-021, AR BUG-001 × 390/1280 × light/dark): 0 violations |
| Visual | Overview at 1440 light and 390 dark (AR); explorer at 390; reports at 1440; TC-021 at 390 |
| Unused CSS | `.eyebrow`, `.back-link`, `.test-panel`, `.panel-*`, `.stat-grid`, `.subnav`, `.section-block` removed from `styles.css` (helper `prune_css.py`) |

## Phase 06C checks (2026-12-17)

| Check | Result |
|---|---|
| Typecheck, build | Pass |
| e2e | 74/74 (new: explorer page has the trail, no badge/tag/card/chevron, row meta reads "Negative · Highest", row permalink opens the case page with Fictional and Not Run labels; existing filter, search, URL, empty-state, keyboard and Arabic tests pass on the new page) |
| axe | 24 scans (explorer EN, AR filtered, TC-021, AR TC-046, overview, reports × 390/1280 × light/dark): 0 violations |
| Visual | Explorer at 1440 light and 390 dark (AR); TC-021 at 1440 |
| Unused CSS | Old `.badge*`, `.tag*`, `.chevron`, `.case-row` card styles, boxed `.filters`, `.empty-state`, `.execution-fields`, `.case-h1` removed from `styles.css`; new rules in `pages.css` |

## Phase 06D checks (2026-12-17)

| Check | Result |
|---|---|
| Typecheck, build | Pass (176 route pages, 160 redirect pages, sitemap 30 URLs) |
| e2e | 75/75 (new: requirements page 15 items with Not Run labels and no cards/badges/notices; reports page 6 items each labelled, Template label, files section; BUG-001 trail and label). Workbook test still byte-for-byte (SHA-256 358af1cb…) |
| axe | 32 scans (requirements EN/AR, reports EN/AR, REQ-12, AR BUG-001, BUG-006, overview × 390/1280 × light/dark): 0 violations |
| Overflow | All 176 route pages at 360 and 1280: no overflow, no console errors (redirect pages skipped) |
| Lighthouse mobile | `/lab/docutrail/` 98/100/100/100 after the heading fix; `/lab/docutrail/cases/` 97/100/100/100; `/ar/lab/docutrail/reports/` 97/100/100/100; accessibility 100 on TC-021 and BUG-001 |
| Visual | Reports at 1440 light (full), requirements at 390 dark (AR), REQ-12 at 1440 dark, BUG-001 at 390 (AR) |

## Phase 07A checks (2026-12-17)

| Check | Result |
|---|---|
| Typecheck, build, unit | Pass; unit 32/32 (employer still named only in the hero and the experience entry) |
| e2e | 75/75 (About test rewritten: portrait alt, intro, glance tools and practice row, two experience entries, certificates, education, languages, skills, AI workflow link, CV link, no card/chip/badge/timeline classes, nav current) |
| axe | 12 scans (`/about/`, `/ar/about/`, `/lab/` × 390/1280 × light/dark): 0 violations |
| Lighthouse mobile `/ar/about/` | 94/100/100/100 (CLS 0.05; LCP is the portrait plus the Arabic font, see B-14 in Phase 09) |
| Visual | `/about/` at 1440 light (full), `/ar/about/` at 390 dark |
| Unused CSS | `.timeline*`, `.two-col`, `.plain-list`, `.skill-grid`, `.chips`, `.bullets`, `.dates`, `.small` removed |

## Phase 07B checks (2026-12-17)

| Check | Result |
|---|---|
| Build | Pass |
| e2e | 76/76 (new: no progress/meter/chips in `#skills`; evidence links `/work/`, `/lab/docutrail/`, `/lab/`, `/lab/ai-workflow/`; Playwright line text; "Not used in production work." kept) |
| axe | 8 scans (`/about/`, `/ar/about/` × 390/1280 × light/dark): 0 violations |
| Visual | `#skills` at 1280 light and 390 AR |

## Phase 07C checks (2026-12-17)

| Check | Result |
|---|---|
| Typecheck, build | Pass |
| e2e | 76/76 (contact test now checks `.service-list` and no card/section-alt classes; freelance link still opens `#services`) |
| axe | 60 scans (15 pages incl. home, Work, a case study, QA Lab, DocuTrail pages, AI workflow, About, Contact EN/AR, 404 × 390/1280 × light/dark): 0 violations |
| Overflow | All 176 route pages at 360 and 1280: clean, no console errors |
| Visual | `/contact/` at 1440 light, `/ar/contact/` at 390 dark, 404 at 390, home at 1440 dark (after the CSS pruning) |
| Unused CSS | `.card`, `.section*`, `.button*`, `.text-link`, `.lead`, `.muted`, `.page`, `.narrow`, `.contact-list`, `.service-grid`, `.contact-value`, `.actions`, `.small-head`, old `.contact-label` removed |

## Phase 08 checks (2026-12-17)

| Check | Result |
|---|---|
| Width sweep | 15 pages × 2 languages × 2 themes × 9 widths (320–1920): 0 overflow, 0 off-screen elements, 0 targets under 24 px, 0 console errors after the fixes |
| e2e | 77/77 (new: 320 px no-overflow test on 7 pages EN/AR; fails without the header fix: 334 > 320) |
| axe | 20 scans (home, contact EN/AR, AR explorer × 390/1280 × light/dark): 0 violations |
| Visual | 320 px: AR home, AR case study (dark), AR contact, EN explorer; 430 px AR QA Lab (dark); 1920 px home |
| Other browsers | Firefox and WebKit not available here (only Chromium is installed; installing browsers is not allowed in this environment). Open in B-09 |

## Phase 09 checks (2026-12-17)

| Check | Result |
|---|---|
| Unit | 32/32 |
| e2e | 81/81, twice in a row (new: old home anchors go to About/QA Lab, each language preloads its own two font files, detail-page descriptions in the static page and the app, favicon colour). The anchor test fails without the redirect (stays on `/#experience`). The redirect tests ran 8 times each with 6 workers: 32/32 |
| axe | 24 scans (home EN/AR, QA Lab, About, TC-001, AR REQ-02 × 390/1280 × light/dark): 0 violations |
| Lighthouse (mobile) | `/` 99/100/100/100, `/ar/` 96/100/100/100 (LCP 2.6 s), TC-001 99/100/100/100, AR case study 97/100/100/100. CLS 0 on all |
| Keyboard | 18 pages (EN/AR home, work, case study, QA Lab, AI workflow, DocuTrail overview, explorer, case, requirements, reports, report, About, Contact, 404) at 1280 and 390 px: every tab stop visible with a focus ring, no positive tabindex, the closed phone menu takes no focus |
| Meta | 176 route pages: 0 duplicate titles, 0 duplicate descriptions, longest description 197 characters |

## Phase 10 checks (2026-12-17)

| Check | Result |
|---|---|
| Typecheck and build | pass; 176 route pages, 160 redirect pages, 404, sitemap 30 URLs |
| Unit | 32/32 |
| e2e | 81/81 locally (twice) and 81/81 in a clean clone with `npm ci`, `CI=1` and a fresh preview server |
| CV text | `scripts/verify_cv_pdf.py`: OK (1 page, 3,874 characters) |
| axe | 26 pages (EN/AR home, work, 2 case studies, QA Lab, AI workflow, DocuTrail overview, explorer, case, requirements, requirement, reports, report, About, Contact, 404) × 390/1280 × light/dark = 104 scans: 0 violations |
| All routes | 176 route pages at 360 and 1280 px: no horizontal overflow, no console errors |
| Width sweep | 15 pages × EN/AR × light/dark × 320/390/768/1280 = 240 checks: clean |
| Lighthouse (mobile) | English: home, work, 2 case studies, QA Lab, AI workflow, DocuTrail overview, explorer, reports, TC-001, About, Contact: 99. Arabic: home 96, case study 97, QA Lab 97, About 97, Contact 97 (CLS 0.026), explorer 96. Accessibility, best practices, SEO: 100 on all 17 |
| Unchanged files | `public/downloads/*`, `src/content/docutrail/*`, `.github/workflows/ci.yml`: identical to `main` |
| Content | 0 bilingual strings removed since 04C; 70 added or changed (COPY_DECK) |
| npm audit | shipped dependencies 0; dev 3 (vitest 3), D-067 |
| Not checked | Firefox and WebKit (not installable here, B-09); a real phone |
