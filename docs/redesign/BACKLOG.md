# Backlog

Items found outside the current phase's scope. Nothing here is approved work.

| ID | Item | Source | Suggested phase | Priority |
|---|---|---|---|---|
| B-01 | ~~Fix WCAG 2.5.3 Label in Name~~ **Done in Phase 03 (D-024).** Fix WCAG 2.5.3 Label in Name: brand link `aria-label` and Arabic language switch `aria-label` must include the visible text. | AUDIT A-1 | 04A (nav rebuild) or 09 | Medium |
| B-02 | ~~Add axe tags~~ **Done in Phase 03 (D-024).** Add `wcag21a` and `wcag22aa` to the e2e axe tags so A-1-type failures are caught. | AUDIT M-8 | 03 or 09 | Medium |
| B-03 | Qualify "Selenium, TestNG" in the at-a-glance tools (personal projects, not production). | AUDIT M-7 | 02 | Medium |
| B-04 | Old `styles.css` dark-token duplication: not fixed in place; the old stylesheet is replaced page by page from 04A. New tokens keep both dark blocks identical by test. | AUDIT L-1 | 04A–07 | Low |
| B-05 | Replace developer-facing footer line. | AUDIT L-4 | 04C | Low |
| B-06 | Decide whether case/requirement/report pages belong in `sitemap.xml`. | AUDIT L-6 | 09 | Low |
| B-07 | Consider prerendering body content for key pages (no-JS and crawlers). | AUDIT L-2 | 09 | Low |
| B-08 | Hover effects only on interactive cards. | AUDIT M-1 | 03 | Medium |
| B-09 | Responsive checks still missing at 320, 430 and 1280 px, and Firefox/WebKit. | QA_CHECKLIST | 08 / 10 | Medium |
| B-10 | Possible new case studies from the CV: print-hang production issue (30 → 5 min) and concurrent-payments race condition. Approved (D-020); needs Ibrahim's anonymized details. | CONTENT_STRATEGY §2.3, Q-4 | 05C | High |
| B-11 | Apply Playwright wording (learning; used at work with Claude for a concurrency test). | Q-2 answered | 07B | Medium |
| B-12 | Remove the now-unused `ui.lang.switchLabel` and `ui.nav.home` strings when the header is rebuilt. | D-024 | 04A | Low |
| B-13 | Hero composition at ≥ 1280px leaves a large empty area right of the text (portrait is small by design, D-018). Resolve in 04A with the grid, not by enlarging the 400px photo. | Phase 03 preview review | 04A | Medium |
