# Session handoff

_Last updated: 2026-12-17 (end of Phase 06B work)._

## Current state

- **Phases 00–04C approved; 05A–10 approved in advance (D-045).** Done: 05A–06B. **Current:** 06C.
- **Branch:** `redesign/phase-06b` (chain from `redesign/phase-00`). `main` untouched = live site (`4f327b4`). Nothing merged or deployed.
- **06B changes:** `DOCUTRAIL` and `docutrailHashMap` in `portfolio.ts`; `DocuTrail.tsx` (overview, `CasesPage`, `RequirementsPage`, `ReportsPage`, `Trail`, `DtHead`); `Cases.tsx` (links, `TestPanel` as sample case); `App.tsx` (lab/docutrail routes, old-path redirects); `CaseStudy.tsx` (`Redirect` with `hashMap`); `postbuild.mjs` (routes, 148 DocuTrail redirect pages, hash map script); `meta.ts`; `Layout.tsx`; `pages.css`; `styles.css` pruned.

## Important locations

| What | Where |
|---|---|
| All bilingual content | `src/data/portfolio.ts` |
| DocuTrail data (CSV → counts) | `src/data/docutrail.ts`, `src/content/docutrail/` |
| Router / language / theme | `src/lib/router.tsx`, `src/lib/i18n.ts`, `src/lib/theme.ts` |
| Pages | `src/pages/Home.tsx`, `DocuTrail.tsx`, `Other.tsx` (stories, AI workflow), `NotFound.tsx` |
| Header and footer | `src/components/Layout.tsx` |
| Home diagrams | `src/components/WorkDiagram.tsx` |
| Design tokens | `src/design/tokens.css` (live) |
| Header, buttons, hero styles | `src/design/chrome.css` (live) |
| Labels, arrow link | `src/design/components.css` (live) |
| Home section styles | `src/design/home.css` (live) |
| Remaining components | `src/design/base.css` (not imported yet) |
| Old styles (bridged) | `src/styles.css` |
| Static route pages, 404, sitemap | `scripts/postbuild.mjs` |
| CI and manual deploy | `.github/workflows/ci.yml` |
| Audit, IA, copy | `docs/redesign/baseline/AUDIT.md`, `IA.md`, `COPY_DECK.md` |
| Phase 04B screenshots | `docs/redesign/phase-04b/screenshots/`; 2× versions and before/after in project files `portfolio/redesign/docs-phase-04b/` |
| Phase 04C screenshots | `docs/redesign/phase-04c/screenshots/`; 2× versions and before/after in project files `portfolio/redesign/docs-phase-04c/` |
| Holding pages | `src/pages/About.tsx`, `src/pages/Contact.tsx` |

## Tests executed (Phase 04C)

typecheck pass · build pass (166 route pages, sitemap 20 URLs) · unit 31/31 · e2e 51/51 · overflow: 166 routes at 360/1280 + 9 key pages at 5 widths × 2 themes, clean · axe 52 scans, 0 violations · keyboard order checked · Lighthouse mobile home 98 (AR 98), desktop 100, `/about/` 98, `/ar/contact/` 98. Details: QA_CHECKLIST "Phase 04C checks".

Local e2e needs: `PW_CHROME_PATH=/usr/bin/google-chrome npm run test:e2e`.

## Open questions for Ibrahim

- D-044: home is 4,936 px on phones vs the 4,600 px target; keep, or hide practice project summaries on phones after 06A (B-25).
- New short strings in 04C (COPY_DECK "Strings added in Phase 04C") were Claude's wording.
- D-039: S-01 title ("Payment taken for a disabled service") kept for now; he may change it later.
- B-21: he may send real test cases and bug reports to anonymize (05C or 06D).
- Two new case studies (print hang, concurrent payments) still need his anonymized details before 05C (B-10).

## Immediate next steps

1. Phase 06C (Test case explorer) on a new branch from `redesign/phase-06b`; all remaining phases up to 10 were approved in advance (D-045).
2. Before Phase 11 (deployment), ask Ibrahim once.

## How to resume in a new session

1. Clone the repo and check out the latest `redesign/phase-*` branch (now `redesign/phase-06b`).
2. Read `docs/redesign/MASTER_PLAN.md`, `PROGRESS.md`, this file, and `DECISIONS.md`.
3. Run `git status`; `npm ci`; `npm run build`; `npm test`; e2e as above.
4. Identify the next unapproved phase in PROGRESS.md, summarize the state, present that phase's plan, and wait for approval.
