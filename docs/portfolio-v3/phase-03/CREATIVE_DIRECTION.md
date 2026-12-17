# Portfolio 3.0 · Phase 03 · Creative direction proposals

_2026-12-17. Mockups: `phase-03/mockups/a-trace.html`, `b-workbench.html` (open locally; add `?lang=ar` for Arabic). Screenshots: `phase-03/screenshots/` (EN full page and AR first screen, at 1440 and 390 px). Both use the same real content so the difference is the design, not the copy._

Shared in both: headline P3 ("I test what happens when things go slightly wrong."), Ibrahim's own line ("what ships is the best it can be, with as few problems as possible"), S-01 as the interactive case (expected vs observed after D-039), DocuTrail mini-explorer with real CSV titles, one light theme.

## A · Trace (investigation notebook)

- **Concept.** The site reads like one investigation: a dashed trace line runs from the hero down through every section, with a node at each stop. Mono annotations point at things the way testers annotate screenshots.
- **First impression.** A careful, curious person; warm and human, clearly a tester.
- **Composition.** Asymmetric hero: large headline left, tall portrait right with three annotation tags (role, base, certificate). Sections sit on the trace line; content mixes open text with a few white surfaces where interaction lives.
- **Navigation.** Integrated top bar. Wordmark = check mark in a square + name. Active item: underline + dot (not colour alone). Contact is the one filled button.
- **Typography.** IBM Plex Sans (EN) / Plex Sans Arabic (AR) for continuity, Plex Mono for annotations and metadata. A highlighter mark on one word of the headline.
- **Colour.** Warm paper, ink, teal for interaction, coral only for findings, a soft yellow highlight. Not monotonously green: coral and yellow carry meaning.
- **Projects.** Case studies as "try both states" simulators; QA Lab as a beige specimen board with a real mini-explorer.
- **Motion.** The trace line draws as you scroll; nodes fill when their section is reached; annotations slide out from the portrait; stage dots move along the approach line.
- **Strengths.** Most personal and most "QA". Low template risk. Calm enough for recruiters, with depth one click below. Annotation idea reuses the existing type family, so Arabic stays strong.
- **Weaknesses.** Portrait is shown large; the only source is 400×400 px, so it looks soft on high-density screens. Needs restraint so the trace line doesn't become decoration.
- **Recruiters.** Good: name, role, availability, CV in the first screen.
- **Technical visitors.** Good: the simulator and explorer are real interactions.
- **Mobile.** Portrait first, annotations become tags; trace line moves to the edge; one column.
- **Arabic / RTL.** Trace line and annotations mirror cleanly; mono labels switch to Plex Sans Arabic.

## B · Workbench (profile + workbench)

- **Concept.** A persistent identity rail on the left (portrait, role, availability, navigation, CV, language) and a scrolling workbench of rounded panels on the right.
- **First impression.** Modern product-like, confident, energetic.
- **Composition.** Two-pane app layout; panels of different sizes (a bento grid for case studies); a dark-forest QA Lab panel with a terminal-style explorer and code excerpts.
- **Navigation.** Vertical in the rail with a lime dot; on phones the rail becomes a compact profile header with horizontally scrolling nav chips.
- **Typography.** Readex Pro for Latin and Arabic (rounder, friendlier, one family for both). Mono for code.
- **Colour.** Deep forest, lime highlight, sky and rose surfaces for expected/observed. Much more colour than today.
- **Projects.** Bento cards; the QA Lab looks like a tool.
- **Motion.** Panels rise in; nav indicator slides in the rail; tabs swap with a cross-fade; lime highlight sweeps across the headline.
- **Strengths.** Very interactive feel; identity is always visible; QA Lab feels like a real technical space. The portrait is smaller, so the 400 px source holds up.
- **Weaknesses.** Bento grids and lime-on-forest are common in 2025–26 portfolios (closer to "template" signals the brief warns about). The rail takes a quarter of desktop width. On phones the profile header pushes content down. A new font adds about 90 KB.
- **Recruiters.** Good: availability and CV are always on screen.
- **Technical visitors.** Very good: code excerpts and the terminal explorer.
- **Mobile.** Works, but the nav chips scroll sideways and the header is tall.
- **Arabic / RTL.** Readex Pro Arabic reads well; the rail moves to the right.

## Recommendation

**A · Trace, with B's QA Lab treatment.** A feels most like Ibrahim and like testing, it is calmer for recruiters, and it reads better on phones. The QA Lab gets B's darker application-like panel (terminal-style explorer and real code excerpts), which matches brief §13 ("the Lab may have a more application-oriented interface"). Portrait in A is reduced to about 340 px so the 400 px source stays sharp enough.

## Acceptance criteria

| Criterion | Status |
|---|---|
| Proposals are visibly different | Passed (layout, nav, type, colour, motion, project presentation all differ) |
| Neither resembles a generic AI template | Partly: B leans towards current portfolio trends (bento, lime) |
| Neither feels like a static editorial publication | Passed |
| Personal and technically credible | Passed |
| Visual language supports interaction and storytelling | Passed |
| Owner selection | **Requires Ibrahim** |
