# Decisions

| ID | Date | Decision | Reason | Alternatives considered | Status |
|---|---|---|---|---|---|
| D-001 | 2026-12-17 | Work one phase at a time, starting with Phase 00 (audit only, no code changes). | Ibrahim's master brief. | — | Approved by Ibrahim |
| D-002 | 2026-12-17 | Keep redesign docs in `docs/redesign/` on a separate branch (`redesign/phase-00`), not merged to `main`, not deployed. | Persist docs beyond the working session without touching production. | Leave uncommitted (would be lost). | Approved by Ibrahim |
| D-003 | 2026-12-17 | Store the full 56-image baseline screenshot set in project files (`portfolio/redesign/baseline-screenshots/`, ~36 MB); commit only 8 first-viewport images to the repo. | Avoid bloating the site repository. | Commit all screenshots. | Proposed (Claude) — Ibrahim to confirm |
| D-004 | 2026-12-17 | Treat the live site and `main` (4f327b4) as the same baseline. | Live asset hashes match a local build of `main`. | — | Fact, verified |
| D-005 | 2026-12-17 | Keep the existing stack (React + TS + Vite, custom router, static route pages via postbuild) as the starting assumption for all phases. | It already solves GitHub Pages deep links, bilingual routing and metadata with 3 runtime deps; Lighthouse lab 100. | Framework migration (e.g. Astro/Next static export). Not justified by the audit. | Proposed (Claude) — confirm in Phase 01 |
| D-006 | 2026-12-17 | Arabic name stays "ابراهيم نهيا". | Ibrahim's own spelling. | "إبراهيم" | Approved by Ibrahim |
| D-007 | 2026-12-17 | Phone and WhatsApp stay public. | Ibrahim's choice. | Email + LinkedIn only | Approved by Ibrahim |
| D-008 | 2026-12-17 | Recruitment is the homepage's primary goal; freelance is secondary and separate. | Ibrahim confirmed. | Freelance-first | Approved by Ibrahim |
| D-009 | 2026-12-17 | Reword the "Led QA for an integration with an external government platform" line in Phase 02; context: he was the sole QA engineer. | Ibrahim asked Claude to improve it. | Keep as is | Approved direction; final copy in Phase 02 |
| D-010 | 2026-12-17 | Use the supplied 400×400 portrait; size it for small/medium display (max ~200 CSS px at 2x). | No higher-resolution original available. | Wait for a larger photo | Approved by Ibrahim |
