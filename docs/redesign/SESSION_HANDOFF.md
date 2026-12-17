# Session handoff

_Last updated: 2026-12-17 (end of Phase 03 work)._

## Current state

- **Phases 00–03 approved.** **Current:** 04A — Navigation and hero, plan presented, awaiting approval. Employer name allowed: "Fekra for Artificial Intelligence" (D-025); placement: hero and experience only, not in case studies; Arabic form to confirm. Latest branch: `redesign/phase-03`.
- **Branch:** `redesign/phase-00` (docs only). `main` is untouched and equals the live site (commit `4f327b4`).
- **Code changes:** none. Only `docs/redesign/**` was added.

## Recent changes

- Created `docs/redesign/`: MASTER_PLAN, PROGRESS, DESIGN_SYSTEM (baseline), CONTENT_INVENTORY, DECISIONS, QA_CHECKLIST, BACKLOG, SESSION_HANDOFF, `baseline/AUDIT.md`, `baseline/screenshots/` (8 first-viewport images).
- Full 56-screenshot baseline set: project files `portfolio/redesign/baseline-screenshots/` (not in the repo).

## Important locations

| What | Where |
|---|---|
| All bilingual content | `src/data/portfolio.ts` |
| DocuTrail data (CSV → counts) | `src/data/docutrail.ts`, `src/content/docutrail/` |
| Router / language / theme | `src/lib/router.tsx`, `src/lib/i18n.ts`, `src/lib/theme.ts` |
| Pages | `src/pages/Home.tsx`, `DocuTrail.tsx`, `Other.tsx` (stories, AI workflow), `NotFound.tsx` |
| Layout, header, footer | `src/components/Layout.tsx` |
| Explorer, badges, case fields | `src/components/Cases.tsx` |
| Styles and tokens | `src/styles.css` |
| Static route pages, 404, sitemap | `scripts/postbuild.mjs` |
| CI and manual deploy | `.github/workflows/ci.yml` |
| Audit | `docs/redesign/baseline/AUDIT.md` |
| IA, journeys, routes | `docs/redesign/IA.md` |
| Wireframes | `docs/redesign/wireframes/` |
| Content strategy, copy | `docs/redesign/CONTENT_STRATEGY.md`, `docs/redesign/COPY_DECK.md` |
| Design tokens and components | `src/design/tokens.css`, `src/design/base.css` (not imported yet) |
| Design-system preview | `docs/redesign/design-system/index.html` (serve repo root: `python3 -m http.server`, open `/docs/redesign/design-system/`) |

## Tests executed this session (commit 4f327b4)

Phase 03: typecheck pass · build pass · unit 26/26 · e2e 25/25 (wider axe tags). Phase 00 baseline: unit 18/18 · e2e 25/25 · overflow scan (31 renders) clean · axe 9 pages × 2 themes (1 rule fails, A-1) · Lighthouse lab 100s on home and DocuTrail.

Local e2e needs: `PW_CHROME_PATH=/usr/bin/google-chrome npm run test:e2e`.

## Open questions for Ibrahim

All Phase 00 questions answered (see DECISIONS D-006…D-010). D-011 decided: DocuTrail moves to `/lab/docutrail/`. Open: work-preference wording for recruiters (Phase 02). Portrait received (400×400 JPEG) in project files `portfolio/redesign/assets/portrait-original.jpg`; Ibrahim confirmed using this version (D-010). Not added to the repo until Phase 04A.

## Immediate next steps

1. Wait for Phase 04A plan approval.
2. Then implement 04A on `redesign/phase-04a`.

## How to resume in a new session

1. Clone the repo and check out the latest `redesign/phase-*` branch (now `redesign/phase-03`).
2. Read `docs/redesign/MASTER_PLAN.md`, `PROGRESS.md`, this file, and `DECISIONS.md`.
3. Run `git status`; `npm ci`; `npm run build`; `npm test`.
4. Identify the next unapproved phase in PROGRESS.md, summarize the state, present that phase's plan, and wait for approval.
