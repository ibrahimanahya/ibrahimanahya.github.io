# Portfolio 3.0 · Decisions

Earlier decisions D-001…D-068 are in `docs/redesign/DECISIONS.md` and are not rewritten. Where Portfolio 3.0 replaces one, it is listed under "Superseded" below.

| ID | Date | Decision | Reason | Alternatives | Status |
|---|---|---|---|---|---|
| V3-D-001 | 2026-12-17 | Portfolio 3.0 docs live in `docs/portfolio-v3/`, separate from `docs/redesign/`. | Brief §22: a distinct plan so the new direction is not confused with the earlier phases. | Update `docs/redesign/` in place. | Claude |
| V3-D-002 | 2026-12-17 | Ibrahim approved all Portfolio 3.0 phases in advance. Claude still stops for personal facts, identity choices (creative direction, positioning) and deployment. | Ibrahim: «موافق عكل المراحل». | Per-phase approval as written in the brief §21. | Approved by Ibrahim |
| V3-D-003 | 2026-12-17 | Phase 00 judged the rendered local production build of `main`; the live site was opened in a browser to confirm it matches. | The live host is blocked from the build container; the code is identical (D-004). | Live screenshots only. | Claude |
| V3-D-004 | 2026-12-17 | Annotated screenshots are drawn on the real rendered pages (overlay boxes from element positions), not by hand. | Annotations point at the exact elements. | Hand-drawn markup. | Claude |
| V3-D-005 | 2026-12-17 | Ibrahim's answers: (1) why testing: he wants what ships to be the best quality with the fewest problems; (2) proud finds: many integration bugs with an external government platform, kept anonymized («عادي خليها مجهلة»); (3) no outside interests on the site; (4) no higher-resolution photo; (5) write the print-hang, concurrent-payments and integration stories from the CV text; (6) available for freelance; Postman used at work, not much. | Owner answers to V3-B-01…05. | — | Ibrahim |
| V3-D-006 | 2026-12-17 | Phase 01 and 02 docs written (CONTENT_INVENTORY, CONTENT_STRATEGY, IA). `/work/` URLs kept, label becomes Case Studies; `/about/` retires to `/#about`. | Avoid chained redirects; home is the About experience. | Move to `/case-studies/` with redirects. | Claude (V3-D-002) |
| V3-D-007 | 2026-12-17 | Two creative directions rendered: A Trace, B Workbench. Recommended: A with B's QA Lab panel. | See phase-03/CREATIVE_DIRECTION.md. | — | Waiting for Ibrahim |

## Superseded by Portfolio 3.0 (pending the phase that replaces them)

| Earlier decision | What changes | Phase |
|---|---|---|
| D-022 (hairlines only, no cards, surfaces, numbering) | Cards, surfaces and layered compositions allowed when they serve a purpose (brief §6). | 03 / 04C |
| D-033 (headline "Software QA for SaaS products in Arabic and English.") | New personal positioning line. | 01 / 05 |
| D-018 (portrait max 200 px, small) | Personal hero with a larger portrait, if a better source exists. | 03 / 05 |
| D-030, D-019 (two CV figures shown on home) | CV figures leave the hero; may appear inside case studies. | 01 |
| D-040, D-043, D-058, D-059 (About page holding the CV sections) | About becomes the home experience; CV sections move to the CV. | 01 / 02 |
| D-012, D-046 (Work nav label and page) | Renamed Case Studies. | 02 |
| Theme switch (Phase 04A header, three themes) | Removed; one light theme (brief §9.5). | 04A / 09A |
| D-061 (language only in the phone menu) | Reviewed with the new nav. | 04A |
