# Session handoff

_Last updated: 2026-12-17 (end of Phase 00 session)._

## Current state

- **Phase:** 00 — Baseline audit. **Status:** Ready for review. **Approved:** No.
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

## Tests executed this session (commit 4f327b4)

typecheck pass · build pass · unit 18/18 · e2e 25/25 · overflow scan (31 renders) clean · axe 9 pages × 2 themes (1 rule fails, A-1) · Lighthouse lab 100s on home and DocuTrail.

Local e2e needs: `PW_CHROME_PATH=/usr/bin/google-chrome npm run test:e2e`.

## Open questions for Ibrahim (AUDIT §7)

1. ~~Arabic spelling of the name~~ answered: "ابراهيم نهيا".
2. Keep phone/WhatsApp public?
3. Wording of "Led QA for an integration with an external government platform".
4. Real portrait: will one be supplied?
5. Confirm recruitment as the primary homepage goal.

## Immediate next steps

1. Ibrahim reviews Phase 00 and approves or requests revisions.
2. On approval: mark 00 Approved in PROGRESS.md; present the Phase 01 (UX strategy and IA) plan; wait for approval.

## How to resume in a new session

1. Clone the repo and check out `redesign/phase-00` (or the latest `redesign/*` branch).
2. Read `docs/redesign/MASTER_PLAN.md`, `PROGRESS.md`, this file, and `DECISIONS.md`.
3. Run `git status`; `npm ci`; `npm run build`; `npm test`.
4. Identify the next unapproved phase in PROGRESS.md, summarize the state, present that phase's plan, and wait for approval.
