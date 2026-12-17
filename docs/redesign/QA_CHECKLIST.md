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
