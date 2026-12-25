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
| V3-D-008 | 2026-12-17 | While Ibrahim chooses, work continues on the recommended direction (A Trace + B's QA Lab panel). Phases 04–08 are designed straight in code on the working branch, using the Phase 03 mockup as the high-fidelity reference, instead of separate static mockups per page. | All phases approved in advance (V3-D-002); a second set of mockups would duplicate the work. Everything stays on the branch until Ibrahim approves deployment. | Static mockups per phase. | Claude (V3-D-002) |
| V3-D-009 | 2026-12-17 | Motion with CSS and the Web Animations API only; no animation library. | Small bundle; the motion needed (draw, fade, slide) does not need a library. | Framer Motion / GSAP. | Claude |
| V3-D-010 | 2026-12-17 | Three new case studies written only from CV text (print hang, concurrent payments, government-platform integration), with the CV figures they need (100+ requests, 30 → 5 minutes, 20 concurrent payments, 95+ defects). The platform stays anonymized. | Ibrahim: «اكتب قصص ثانية عادي» and «عادي خليها مجهلة». | Wait for more details. | Ibrahim |
| V3-D-011 | 2026-12-17 | One light theme. The Light/Dark/System switch and both dark token blocks are removed; a stored `in-portfolio-theme` key is cleared on load. Forced colours and reduced motion stay supported. | The brief asks for one light theme; it also removes three buttons from the header. | Keep the switch. | Brief §8 |
| V3-D-012 | 2026-12-17 | Case studies S-01 to S-05 get plain-language titles (for example "The payment went through. The credits didn’t."). Slugs and URLs are unchanged. Supersedes "S-01 title kept for now". | Titles say what happened instead of naming the area. | Keep the old titles. | Claude, reversible in one word |
| V3-D-013 | 2026-12-17 | The QA Lab shows two short excerpts copied verbatim from Ibrahim's public repositories (LoginPage.java, the Login test script in the Postman collection). No code is written for the site. | Real artefacts instead of descriptions; nothing invented. | Screenshots only. | Claude |
| V3-D-014 | 2026-12-17 | The finding colour is #a8331b (4.5:1 on its soft background) and the figure allowlist is 500+, 750+, 95+, 100+, all from the CV. | Contrast test and the no-invented-figures test. | | Claude |
| V3-D-015 | 2026-12-18 | Creative direction confirmed: A Trace + B's Lab panel, as built. Confirms V3-D-007. | Ibrahim picked it on the decision card. | A only; B Workbench. | Ibrahim |
| V3-R-01 | 2026-12-18 | Refinement cycle R1–R6 approved in one message («موافق عكل اشي لما تخلص قلي»); deployment still needs his word. | Owner message. | Stop after R1. | Ibrahim |
| V3-R-02 | 2026-12-18 | Headline D: "I test what software should do, and what it actually does." Supersedes the "slightly wrong" hero. | Personal, describes the whole job. Options A–C in the refinement plan. | A, B, C. | Claude, reversible |
| V3-R-03 | 2026-12-18 | Header: name wordmark (no icon), About · Case Studies · QA Lab · Contact as equal links, round EN/AR button showing the current language; CV leaves the nav. Supersedes V3-D-008 header and D-061. | Brief §04 items 1–7. | | Ibrahim |
| V3-R-04 | 2026-12-18 | Standalone footer removed; email, LinkedIn, GitHub and CV live in Contact. | Brief §17. | Slim footer. | Ibrahim |
| V3-R-05 | 2026-12-18 | Home order: hero, How I test, AI and automation, Case Studies, QA Lab, Contact; each section has one primary action beside its heading. | Brief §15, §19. | | Ibrahim |
| V3-R-06 | 2026-12-18 | AI and automation section with two tabs: AI-assisted workflow (assistant drafts, I decide) and real automation (CV stress test, two public repos). No simulated "generating" animation. | Brief item 17. | | Ibrahim |
| V3-R-07 | 2026-12-18 | Availability: open to on-site, hybrid and remote roles, and freelance. GCC relocation line restored on Ibrahim's word («رجعها»). | Brief item 12; Ibrahim confirmed relocation. | | Ibrahim |
| V3-R-08 | 2026-12-18 | "Only QA engineer" framing removed from hero, Case Studies intro and the government case role. | Brief item 11. | | Ibrahim |
| V3-R-09 | 2026-12-18 | The trace scroll line is removed; the trace now lives in How I test as a line that fills to the chosen stage. | Brief §20.3. | Keep the scroll line. | Claude |
| V3-R-10 | 2026-12-18 | Chips removed: Work label, case header, Lab "fictional", "Outcome so far", "From the repository". Disclosures stay as short sentences. | Brief item 15. | | Ibrahim |
| V3-R-11 | 2026-12-22 | One dark theme: charcoal #131312, off-white text, sage grey #adb5a9, green accent. Supersedes V3-D-011 (one light theme). Contrast tested (unit test) and axe clean. | Ibrahim asked for the colours of a dark reference site («خشلي افكار منه والالوان»). | Keep light. | Ibrahim |
| V3-R-12 | 2026-12-22 | Ideas adapted from the same reference, built in our own way: floating pill header, alternating section bands, "Tools I use" tiles (from the CV, each says where it is used), available status with a green dot, copy-email button, back-to-top, the name large at the end of home. No text, images, logos or code copied. | Same request. | | Ibrahim |
| V3-R-13 | 2026-12-24 | The fictional DocuTrail project is removed: its pages, data, workbook download and home/Lab blocks. The QA Lab now shows the four public practice projects. Old DocuTrail URLs redirect to /lab/. | Ibrahim: «بدي نشيل المشروع الوهمي». | Keep it labelled as fictional. | Ibrahim |
| V3-R-14 | 2026-12-24 | Portrait removed from the hero; the headline takes the full width. | Ibrahim: «وبدي نشيل صورتي». | | Ibrahim |
| V3-R-15 | 2026-12-24 | The site offers Ibrahim's new CV with a clickable portfolio link. The employer is named; the government platform and product wording are generic. The old CV generator script is removed. | Ibrahim: «بس الشركة تاعتي خليها بالcv». | Hide the employer too. | Ibrahim |
| V3-R-16 | 2026-12-25 | Navy & Teal colour system with light (default) and dark (by choice, saved). Supersedes V3-R-11 and the "no theme switch" part of V3-D-011. QA statuses are separate from the brand accent. Rules and measured contrast: `docs/COLOR_SYSTEM.md`. | Ibrahim's colour brief. | Follow the system setting on a first visit. | Ibrahim |
| V3-R-17 | 2026-12-25 | Homepage refinement. The hero has two columns: name, title, headline and actions (View Case Studies, Download CV, Contact Me) beside the QA Investigation, a simulation of the payment case. Order: case studies, how I test, AI, tools, QA Lab, contact. Case cards show Problem, Investigation, Finding, Impact and Status, all from existing case text. Fixed and Verified are separate statuses. Supersedes owner decision 5 (no CV in the hero) and the "how I test" primary action. | Ibrahim's refinement brief. | Show the "service on" state as passed; the case study records no result for it. | Ibrahim |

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
