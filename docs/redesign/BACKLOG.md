# Backlog

Items found outside the current phase's scope. Nothing here is approved work.

| ID | Item | Source | Suggested phase | Priority |
|---|---|---|---|---|
| B-01 | ~~Fix WCAG 2.5.3 Label in Name~~ **Done in Phase 03 (D-024).** Fix WCAG 2.5.3 Label in Name: brand link `aria-label` and Arabic language switch `aria-label` must include the visible text. | AUDIT A-1 | 04A (nav rebuild) or 09 | Medium |
| B-02 | ~~Add axe tags~~ **Done in Phase 03 (D-024).** Add `wcag21a` and `wcag22aa` to the e2e axe tags so A-1-type failures are caught. | AUDIT M-8 | 03 or 09 | Medium |
| B-03 | Qualify "Selenium, TestNG" in the at-a-glance tools (personal projects, not production). | AUDIT M-7 | 02 | Medium |
| B-04 | **Resolved in Phase 04A:** the old stylesheet has no palette of its own any more (bridged to tokens, guarded by a unit test). Old `styles.css` dark-token duplication: not fixed in place; the old stylesheet is replaced page by page from 04A. New tokens keep both dark blocks identical by test. | AUDIT L-1 | 04A–07 | Low |
| B-05 | ~~Replace developer-facing footer line.~~ **Done in Phase 04C (D-042).** | AUDIT L-4 | 04C | Low |
| B-06 | Decide whether case/requirement/report pages belong in `sitemap.xml`. | AUDIT L-6 | 09 | Low |
| B-07 | Consider prerendering body content for key pages (no-JS and crawlers). | AUDIT L-2 | 09 | Low |
| B-08 | Hover effects only on interactive cards. | AUDIT M-1 | 03 | Medium |
| B-09 | Responsive checks still missing at 320, 430 and 1280 px, and Firefox/WebKit. | QA_CHECKLIST | 08 / 10 | Medium |
| B-10 | Possible new case studies from the CV: print-hang production issue (30 → 5 min) and concurrent-payments race condition. Approved (D-020); needs Ibrahim's anonymized details. | CONTENT_STRATEGY §2.3, Q-4 | 05C | High |
| B-11 | Apply Playwright wording (learning; used at work with Claude for a concurrency test). | Q-2 answered | 07B | Medium |
| B-12 | ~~Remove unused strings~~ **Done in Phase 04A.** Remove the now-unused `ui.lang.switchLabel` and `ui.nav.home` strings when the header is rebuilt. | D-024 | 04A | Low |
| B-13 | ~~Hero empty area~~ **Done in Phase 04A** (portrait and credibility list share the right column). Hero composition at ≥ 1280px leaves a large empty area right of the text (portrait is small by design, D-018). Resolve in 04A with the grid, not by enlarging the 400px photo. | Phase 03 preview review | 04A | Medium |
| B-14 | Font loading adds ~0.4 s (EN) and ~0.8 s (AR) to lab LCP on mobile (Lighthouse 98 / 97, was 99 / 100). Try `<link rel="preload">` for the 600-weight file per language in `postbuild.mjs`, and a metric-matched fallback to reduce swap. Phase 05C: `/ar/work/partial-external-sync/` shows CLS 0.127 on mobile from the Arabic font swap (performance 91–93). | Phase 04A Lighthouse | 09 | Medium |
| B-15 | `npm audit`: 2 critical + 1 moderate in dev dependencies (vitest 3 → tinypool, @vitest/mocker). Not in the shipped site. Fix needs vitest 5 (breaking); do it as its own change. Present before Phase 04A. | Phase 04A install | 10 | Medium |
| B-16 | Favicon still shows the "IN" monogram on the old blue-ink colour; align with the new palette or keep as is. | Phase 04A | 09 | Low |
| B-17 | Old sections still use uppercase letter-spaced eyebrows (`.eyebrow`) and pill badges; replace with the new labels when each section is rebuilt. **04B:** gone from Selected work (e2e guard); still in the QA Lab block and later sections. | Phase 04A review | 04C–07 | Low |
| B-18 | Header language link on phones is inside the menu (IA §4). If Arabic-speaking visitors land on English pages often, consider showing it in the bar. | Phase 04A | 08 | Low |
| B-19 | **Done in the Phase 04B revision: Ibrahim chose to show only the lead diagram on phones (D-037).** Selected work is 1,902 px (EN) / 1,795 px (AR) tall on a 390 px phone, above the ~1,688 px target. Option: show the diagram only for the lead case on phones (measured: EN 1,562 px, AR 1,477 px). Needs Ibrahim's decision (D-037). | Phase 04B | — | — |
| B-20 | **Done in Phase 04C.** Old CSS rule `.story-list` in `styles.css` has no element any more (the home stories list became Selected work). `.story-grid` and `.story-card` are still used by the personal projects block. Remove the unused rules when 04C rebuilds that block. | Phase 04B | 04C | Low |
| B-21 | Ibrahim may send real test cases and bug reports from his work. Plan: he confirms sharing is allowed and removes secrets first; Claude anonymizes (company, product, customers, people, internal URLs, ticket IDs, internal figures), shows original vs anonymized side by side, publishes nothing without his approval, and labels them "anonymized real sample". | Ibrahim, 2026-12-17 | 06D (reports) or 05C (case studies) | High |
| B-22 | The fictional DocuTrail requirement REQ-12 (and TC-021, TC-046, decision rule D1, sample bug report) says a disabled service refuses the purchase before payment. This is a fictional product, so it may differ from the real rule (D-039); align only if Ibrahim wants. | D-039 | 06B | Low |
| B-23 | `TestPanel` (`src/components/Cases.tsx`) is no longer rendered anywhere since the home panel left (04C). Reuse it on the DocuTrail overview (IA §6) or remove it. | Phase 04C | 06B | Low |
| B-24 | Old in-page links `/#experience` and `/#skills` now land on the top of the home page (those sections moved to `/about/`). No link inside the site uses them; external old links might. Consider a small redirect from these hashes to `/about/#…`. | Phase 04C | 09 | Low |
| B-25 | Home is 4,936 px (EN) / 4,922 px (AR) on a 390 px phone, above the 4,600 px target (D-044). Option: hide practice project summaries on phones once the QA Lab page (06A) shows them. | Phase 04C | 06A | Low |
| B-26 | Holding pages `/about/` and `/contact/` still use the old card style, chips and section bands until 07A and 07C. | Phase 04C | 07A, 07C | Medium |
| B-27 | The AI workflow page and the DocuTrail page still have a "Back to work" link to `/#work`; they belong to QA Lab (IA §10). Fix when those pages are rebuilt. | Phase 05B | 06A, 06B | Low |
