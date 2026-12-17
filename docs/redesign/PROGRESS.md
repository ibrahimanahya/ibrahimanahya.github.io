# Progress

**Current phase:** 04C — Homepage completion · **Status:** Planning · **Approved:** No

| Phase | Description | Status | Approved |
|---|---|---|---|
| 00 | Baseline audit | Approved | Yes (2026-12-17) |
| 01 | UX strategy | Approved | Yes (2026-12-17) |
| 02 | Personal branding | Approved | Yes (2026-12-17) |
| 03 | Design system | Approved | Yes (2026-12-17) |
| 04A | Navigation and hero | Approved | Yes (2026-12-17) |
| 04B | Selected work | Approved | Yes (2026-12-17) |
| 04C | Homepage completion | Planning | No |
| 05A | Work overview | Not started | No |
| 05B | Case study template | Not started | No |
| 05C | Case study migration | Not started | No |
| 06A | QA Lab overview | Not started | No |
| 06B | DocuTrail overview | Not started | No |
| 06C | Test case explorer | Not started | No |
| 06D | Reports and documentation | Not started | No |
| 07A | About and experience | Not started | No |
| 07B | Skills and expertise | Not started | No |
| 07C | Contact and services | Not started | No |
| 08 | Responsive, RTL, themes | Not started | No |
| 09 | Accessibility, performance, SEO | Not started | No |
| 10 | Final QA | Not started | No |
| 11 | Deployment | Not started | No |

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

## Last completed task

Phase 04B selected work, approved (see QA_CHECKLIST "Phase 04B checks" and its two revisions).

## Next recommended action

Ibrahim approves the Phase 04C plan (QA Lab preview, About preview, contact block, footer) and decides D-040: where the full experience, skills and services go while their pages do not exist yet.

## Outstanding issues

See AUDIT.md §6 (5 High, 8 Medium, 7 Low; no Critical) and BACKLOG.md.

## Latest verification results (2026-12-17, Phase 04B, branch `redesign/phase-04b`)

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
