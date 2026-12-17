# Session handoff

_Last updated: 2026-12-17 (end of Phase 04C work)._

## Current state

- **Phases 00–04B approved.** **Current:** 04C — Homepage completion, implemented, **ready for review** (not approved yet).
- **Branch:** `redesign/phase-04c` (built on `redesign/phase-04b` → … → `redesign/phase-00`). `main` is untouched and equals the live site (commit `4f327b4`). Nothing merged, nothing deployed.
- **Code changes in 04C:** `src/pages/Home.tsx` (QA Lab preview, About preview, contact block; old sections removed from home), `src/pages/About.tsx` and `src/pages/Contact.tsx` (new holding pages with the old sections, D-040/D-043), `src/App.tsx` (two routes), `src/lib/meta.ts`, `scripts/postbuild.mjs` (two routes), `src/components/Layout.tsx` (nav targets, new footer, `LangSwitch` class prop), `src/data/portfolio.ts` (new strings, `pages`, `ui.footer` object), `src/design/home.css`, `chrome.css` (footer), `components.css` (`.page-title`), `base.css` (footer moved out), `src/styles.css` (unused rules removed), e2e tests.
- **Earlier phases:** 04A header, hero, fonts, tokens; 04B Selected work with diagrams (D-035…D-039).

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

1. Wait for Ibrahim's review of Phase 04C (approve, revise, or split).
2. If approved: present the Phase 05A plan (Work overview page `/work/`) on a new branch `redesign/phase-05a` from `redesign/phase-04c`.

## How to resume in a new session

1. Clone the repo and check out the latest `redesign/phase-*` branch (now `redesign/phase-04c`).
2. Read `docs/redesign/MASTER_PLAN.md`, `PROGRESS.md`, this file, and `DECISIONS.md`.
3. Run `git status`; `npm ci`; `npm run build`; `npm test`; e2e as above.
4. Identify the next unapproved phase in PROGRESS.md, summarize the state, present that phase's plan, and wait for approval.
