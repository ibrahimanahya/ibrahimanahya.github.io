# Portfolio 3.0 · Master plan

_Created 2026-12-17. Source brief: "Ibrahim Nahya — Portfolio 3.0, Master Creative Direction, UX Strategy & Implementation Prompt" (uploaded by Ibrahim, 2026-12-17). The earlier redesign's docs stay unchanged in `docs/redesign/` as history._

## Objective

Turn the live portfolio from an editorial, CV-like site into an interactive, personal technology portfolio that:

1. introduces Ibrahim as a real, thoughtful and credible person first;
2. shows he understands software quality beyond running test cases;
3. proves it through real work (case studies) and technical projects (QA Lab).

The portfolio complements the CV; it does not reproduce it.

## Information architecture (target)

1. **About**: the home page is the About experience (meet Ibrahim → his approach).
2. **Case Studies**: renamed from Work; real, anonymized professional investigations.
3. **QA Lab**: signature technical space; DocuTrail flagship, supporting projects, demonstrations, methodology (incl. AI-assisted workflow).
4. **Contact**: short; email, LinkedIn, GitHub, CV, availability.

CV stays one click away everywhere. Every existing URL keeps working (redirects on GitHub Pages).

## Non-negotiables

- No invented facts, outcomes, personality, hobbies or results. Personal content comes from Ibrahim.
- Honesty labels (anonymized, fictional, not run, illustrative) stay visible.
- D-039 (S-01 corrected rule) and later factual corrections are kept.
- Accessibility: WCAG 2.2 AA, keyboard, forced colours, reduced motion. Content visible with motion off.
- English and Arabic at parity, RTL designed, not mirrored by accident.
- Keep the stack (React, TS, Vite, custom router, postbuild static pages). No new dependency without a recorded decision.
- One light theme; dark/system switching removed.
- Never deploy without Ibrahim's explicit go-ahead for that deploy.

## Phases

| Phase | Scope | Main deliverables |
|---|---|---|
| 00 | Baseline review | `phase-00/BASELINE_REVIEW.md`, annotated screenshots, this plan |
| 01 | Content audit and strategy | `CONTENT_INVENTORY.md` (with v3 actions), `CONTENT_STRATEGY.md`, positioning alternatives, questions for Ibrahim |
| 02 | IA and user journeys | Route map (incl. Work → Case Studies redirects), journeys for recruiter / tech lead / freelance client |
| 03 | Creative direction | Two or more genuinely different proposals with rendered mockups; recommendation |
| 04A | Navigation design | Wordmark, nav, active state, language switch, mobile menu |
| 04B | Motion prototype | `MOTION_SYSTEM.md`, hero sequence and nav motion prototype |
| 04C | Global design system | Updated `DESIGN_SYSTEM.md` and tokens (light only) |
| 05 | High-fidelity homepage | Rendered homepage design EN/AR, desktop/phone |
| 06A–C | Case studies | Overview, one interactive flagship case, patterns for the rest |
| 07A–C | QA Lab | Landing with DocuTrail preview, DocuTrail refresh, supporting projects |
| 08 | Content and Arabic refinement | Final copy deck EN/AR |
| 09A–F | Implementation | Global, home, case studies, QA Lab, content migration, motion |
| 10 | Independent visual review | Creative checklist (§25 of the brief) |
| 11 | Final QA | Regression, a11y, performance, routes, RTL |
| 12 | Deployment | Only on Ibrahim's explicit go-ahead |

## Approval model

**Since 2026-12-18 (V3-D-017): one approved scope per session.** Claude proposes one independently reviewable scope, waits for Ibrahim's approval, does not move to another phase on its own, updates the records, and stops for review. The paragraph below describes the earlier model and is kept as history.

Ibrahim approved all phases in advance on 2026-12-17 («موافق عكل المراحل», V3-D-002; superseded by V3-D-017). Claude works through the phases in order, records each in PROGRESS and DECISIONS, and still stops for:

- facts and personal content only Ibrahim can give;
- choices that change his identity or goal (creative direction, positioning line), asked once on a decision card while work continues on the recommended option;
- deployment (Phase 12).

## Where things live

- Portfolio 3.0 docs: `docs/portfolio-v3/` (this folder).
- Previous redesign (history): `docs/redesign/`.
- `main` holds Portfolio 3.0 (`4105317`) but production (GitHub Pages) changes only on a manual deploy. Review branch: `claude/phase-10-visual-review` (docs only).
