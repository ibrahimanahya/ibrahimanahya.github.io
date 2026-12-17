# Session handoff

_Last updated: 2026-12-17 (end of Phase 04A work)._

## Current state

- **Phases 00–03 approved. Phase 04A (navigation and hero) is ready for review**, not approved yet. One revision done: new headline chosen by Ibrahim (D-033).
- **Branch:** `redesign/phase-04a` (built on `redesign/phase-03` → … → `redesign/phase-00`). `main` is untouched and equals the live site (commit `4f327b4`). Nothing merged, nothing deployed.
- **Code changes in 04A:** fonts (`@fontsource/ibm-plex-sans`, `-sans-arabic`, `-mono`), `src/main.tsx`, `src/design/tokens.css` (2 new tints, Arabic stack), `src/design/chrome.css` (new), `src/design/base.css` (header/buttons moved out), `src/styles.css` (bridged, template styles removed, filter overflow fix), `src/components/Layout.tsx` (new header), `src/pages/Home.tsx` (new hero), `src/data/portfolio.ts` (copy, employer, figures, portrait), `public/images/portrait.{webp,jpg}`, `index.html` (theme-color), `scripts/denylist.sha256` (employer hash removed, D-025), tests.

## Important locations

| What | Where |
|---|---|
| All bilingual content | `src/data/portfolio.ts` |
| DocuTrail data (CSV → counts) | `src/data/docutrail.ts`, `src/content/docutrail/` |
| Router / language / theme | `src/lib/router.tsx`, `src/lib/i18n.ts`, `src/lib/theme.ts` |
| Pages | `src/pages/Home.tsx`, `DocuTrail.tsx`, `Other.tsx` (stories, AI workflow), `NotFound.tsx` |
| Header and footer | `src/components/Layout.tsx` |
| Design tokens | `src/design/tokens.css` (live) |
| Header, buttons, hero styles | `src/design/chrome.css` (live) |
| Remaining components | `src/design/base.css` (not imported yet) |
| Old styles (bridged) | `src/styles.css` |
| Static route pages, 404, sitemap | `scripts/postbuild.mjs` |
| CI and manual deploy | `.github/workflows/ci.yml` |
| Audit, IA, copy | `docs/redesign/baseline/AUDIT.md`, `IA.md`, `COPY_DECK.md` |
| Phase 04A screenshots | `docs/redesign/phase-04a/screenshots/`; 2× versions and before/after in project files `portfolio/redesign/docs-phase-04a/` |

## Tests executed (Phase 04A)

typecheck pass · build pass · unit 30/30 · e2e 30/30 · overflow: 162 routes at 360/1280 + key pages at 5 widths, clean · axe 36 scans, 0 violations · Lighthouse mobile home 98 (AR 97), desktop 100. Details: QA_CHECKLIST "Phase 04A checks".

Local e2e needs: `PW_CHROME_PATH=/usr/bin/google-chrome npm run test:e2e`.

## Open questions for Ibrahim

- Review Phase 04A (approve / revise / split).
- D-029 (Menu label stays "Menu" when open) and D-031 (Plex Sans for Latin words on Arabic pages) were Claude's calls; he may revise.
- Two new case studies (print hang, concurrent payments) still need his anonymized details before 05C (B-10).

## Immediate next steps

1. Wait for Ibrahim's Phase 04A review.
2. If approved: present the Phase 04B plan (selected work on the home page), then wait for approval.

## How to resume in a new session

1. Clone the repo and check out the latest `redesign/phase-*` branch (now `redesign/phase-04a`).
2. Read `docs/redesign/MASTER_PLAN.md`, `PROGRESS.md`, this file, and `DECISIONS.md`.
3. Run `git status`; `npm ci`; `npm run build`; `npm test`; e2e as above.
4. Identify the next unapproved phase in PROGRESS.md, summarize the state, present that phase's plan, and wait for approval.
