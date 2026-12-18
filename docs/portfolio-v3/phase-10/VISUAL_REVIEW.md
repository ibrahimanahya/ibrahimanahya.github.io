# Portfolio 3.0 · Phase 10 · Independent visual review

_2026-12-18. Reviewer stance: outside senior UI/UX designer and creative director, not the implementer. Build reviewed: `main` at `4105317` (PR #1 merged), rendered locally with `vite preview`. Checks on that commit: build OK, unit 29/29, e2e 78/78 (axe on 17 pages)._

_Evidence: `screenshots/` (10 annotated files, magenta boxes drawn from element positions on the real pages), `contact-sheet.png`. Raw captures (8 pages × EN/AR × 1440/390, top and full page, plus interaction states) were taken in the review session and are not committed to keep the repo small._

## Verdict

The **home page** is a real step up: a personal headline, a face, a working simulator, a dark Lab board and a warm close. Calm and credible on first impression.

**Below the home page the site falls back into a documentation system.** Case studies, the case overview and the DocuTrail page are built from one repeating report template. Most of their screen is cards, labelled fields and tables, and they have almost no interaction. A recruiter who clicks one level deep meets a different, older product. That gap matters more than any home-page polish.

| Question | Verdict | Evidence |
|---|---|---|
| Feels AI-generated? | **Partly.** The copy is specific and human, but the structure has machine tics: every section opens with an H2 plus a grey one-line lede (20 times across 6 pages), mono "key value" chips, a "Real example" pill, an "In short" sidebar, equal-height cards. | 01, 02, 04 |
| Template-driven? | **Yes, below home.** All 8 case pages use the same 6-block layout; the overview is a uniform card grid where 3 of 8 cards are about half empty. | 03, 04 |
| Excessively editorial? | **Only DocuTrail.** It still uses the earlier redesign's hairline-and-table style, so the Lab's flagship looks older than the Lab landing. | 06 |
| Static? | **Yes, outside home.** Interactive controls per page: home 10, Lab 4, a typical case page 1 (a disclosure; 2 of 8 cases add a toggle), case overview 0, DocuTrail landing 0, Contact 0. | measured |
| Documentation-oriented? | **Yes on case pages and DocuTrail.** "Problem / My part / Outcome so far", "In numbers", risk and decision tables. | 04, 06 |
| Visually repetitive? | **Yes.** The case template repeats 8 times; the DocuTrail dark panel appears identically on home and on the Lab landing. | 03, 05 |
| Similar to a CV? | **Mostly no.** It is much less CV-like than before. Remaining traces: the Contact services grid and the labelled "My part / Outcome" fields. | 04, Contact |

## What works (keep)

- **Hero.** The headline "I test what happens when things go slightly wrong." with the yellow highlighter is distinctive and personal. The ~700 ms entrance sequence is calm and text is readable from the first frame.
- **Payment simulator** (Off state). Expected vs observed side by side, coral finding, honest "Simplified from the case study". This is the strongest single idea on the site.
- **Dark Lab board** with the risk explorer. It is the only place that feels like a tool.
- **Trace line.** It draws with scroll and the nodes fill. Reduced motion is respected and draws it in full.
- **Arabic.** Real Plex Sans Arabic, layout mirrored on purpose, menu and labels translated, not machine-flipped. Quality is close to parity.
- **Honesty labels** (Anonymized, Fictional, Planned steps) are present and calm.

## Findings

Ranked: **Must** = fix before deploy (hurts credibility at the first click), **Should** = fix in this release if possible, **Nice** = later.

| ID | Rank | Area | Finding | Evidence | Bounded improvement (no new facts) |
|---|---|---|---|---|---|
| F01 | Must | Case pages · storytelling | All 8 cases are one report template: title → "Explore it" → Why it mattered → What I found → Test detail → Proposed retest, plus an "In short" sidebar. On the flagship case the sidebar "Problem" repeats "Why it mattered" almost word for word; on the others it restates it in shorter form. Six cases have an "Explore it" block, but only two are interactive (payment simulator, external-sync states); on the other four the label promises an interaction that isn't there. Three cases have no visual at all. Large empty right column beside the title. | 04 | Remove the duplicate sidebar "Problem". Rename "Explore it" to "At a glance" on the four static visuals. Open each case with its own visual beside the title (it already exists), so the first screen tells the story. Same text, same facts. |
| F02 | Must | Case overview · composition | Uniform 3-column grid; 3 cards ("Two systems that had to agree", "Another tenant's email, accepted", "Middle names in the wrong field") have no visual and are about half empty, because cards stretch to row height. Reads as a bento template with holes. The first card also has ~100 px of blank space. | 03 | Two tiers: cases with a visual stay as cards; text-only cases become compact rows (title, one-line problem, outcome) in a list under the cards. No stretched empty cards. |
| F03 | Must | DocuTrail · consistency | The Lab's flagship still looks like the earlier editorial design: hairline rules, "In numbers" table, link list, long tables. It is the least interactive page in the Lab and looks older than the Lab landing that links to it. | 06 | Give the DocuTrail landing the Lab's dark board as its header (title, label, counts, risk explorer) and keep the tables below it, unchanged. Reuse the existing component. |
| F04 | Must | Simulator · interaction | Switching to "On" replaces the "What I saw" column with a sentence ("No defect reported for this state…"). The payoff of the interaction disappears and the card shrinks 84 px (361 → 277), so the page jumps. | 10 | In "On", show the observed column with the same three rows, each marked as matching, in teal. Keep the card height fixed. The text already exists in the case study (expected = observed for On). |
| F05 | Should | Home · rhythm, signature | ~150 px dead band between the hero buttons and "My approach", holding only a grey dashed line. The trace line, meant as the signature, mostly reads as a grey dashed rule with hollow circles; it only appears on home. | 01 | Halve the gap. Start the trace at the hero (under the buttons) so it visibly connects. Give each node a short mono label taken from the section name. Keep it home-only. |
| F06 | Should | Home · "My approach" | Four circles on a line read as a checkout or onboarding stepper, a common template pattern, and the example panel below is one sentence in a large white box. | 02 | Present the four habits as a vertical list of tester's notes; the chosen habit expands inline with its real example. Same four habits, same examples, same tab behaviour. |
| F07 | Should | Lab · repetition | The DocuTrail dark panel on the Lab landing is the same component, same copy, same explorer, as on home. The second visit adds nothing. Also, every Lab section opens with H2 + grey lede. | 05 | Home keeps the teaser board. The Lab landing gets the fuller version: the board plus a live count of the selected risk's cases and a direct link into the explorer, filtered. Existing data only. |
| F08 | Should | Lab · practice projects | 2 of 4 project cards have an empty right half (no excerpt). "Manual bug report practice" says "View the code" but the project is an Excel file. | 05 | Projects without an excerpt become half-width cards side by side. Change that link to "View the reports". |
| F09 | Should | Hero · details | Name shown twice in the first screen (wordmark and kicker). The annotation tags overlap the portrait's edge and their connector lines point at nothing. On 390 px the kicker wraps to "Ibrahim Nahya ·" with a dangling dot, and at 390×844 the primary button sits on the fold edge while the CV button falls below it. | 01, 07, 08 | Kicker shows the role only ("Software QA Engineer · Amman"). Tags sit fully outside the photo with a connector that reaches the photo edge. On mobile, drop the separator dot and tighten the hero spacing so both buttons fit. |
| F10 | Should | Arabic | The highlighter under قليلاً sits below the word (reads as a yellow block under the line, not a highlighter across it). In the Arabic phone menu the active dot sits at the far left, detached from "عني". | 07, 09 | Raise the Arabic highlight to the word's x-height band. Place the active dot next to the active item on its reading side. |
| F11 | Nice | Repetition · headings | The pattern "H2 + grey one-line lede" is used 20 times across 6 pages, which gives every page the same documentation rhythm. | all | Keep the lede only where it adds information; elsewhere let the content start under the heading. |
| F12 | Nice | Contact, footer | Contact's four-column services grid reads like a CV skills block; the footer repeats the full nav and contact as two underlined link columns. | Contact | Services as one short paragraph plus the "Email me" button; compact one-line footer. |
| F13 | Nice | Motion beyond home | Case overview, case pages and Contact have no motion at all; case cards have no hover state. | measured | Subtle hover (border plus arrow nudge) on case cards and rows; the 240 ms page fade already exists. No new library. |

## Proposed bounded sessions (each reviewable on its own)

Nothing is implemented. Each session changes only what is listed and keeps every fact, label and URL as it is.

| Session | Findings | Scope | Visual evidence I would provide |
|---|---|---|---|
| **A · Case studies storytelling** (recommended first) | F01, F02, F04 | Case page first screen and sidebar, overview layout, simulator On state | Before/after for overview and 2 case pages, EN/AR, 1440/390; simulator Off/On frames with height measured |
| B · Lab coherence | F03, F07, F08 | DocuTrail landing header, Lab landing board, practice cards | Before/after Lab and DocuTrail, EN/AR, 1440/390 |
| C · Home and Arabic polish | F05, F06, F09, F10 | Hero spacing and tags, approach section, trace start, Arabic highlight and menu dot | Before/after home first two screens, EN/AR, 1440/390; phone menu AR |
| D · Rhythm and finish (optional) | F11, F12, F13 | Section openings, Contact, footer, hover states | Before/after Contact and footer |

Deployment (Phase 12) should wait at least for Session A. Shipping now would put the weakest pages one click from the strongest.
