# Session handoff

_Last updated: 2026-12-17 (end of Phase 04B work)._

## Current state

- **Phases 00–04A approved.** **Current:** 04B — Selected work, implemented, **ready for review** (not approved yet).
- **Branch:** `redesign/phase-04b` (built on `redesign/phase-04a` → … → `redesign/phase-00`). `main` is untouched and equals the live site (commit `4f327b4`). Nothing merged, nothing deployed.
- **Code changes in 04B:** `src/data/portfolio.ts` (teaser and diagram on S-01…S-03, `WorkDiagram` type, `sections.selectedWork`, `sections.lab`), `src/components/WorkDiagram.tsx` (new), `src/pages/Home.tsx` (new `SelectedWork` and `QaLab` sections; old stories subsection replaced), `src/design/components.css` (new: labels and `.arrow`, moved from `base.css`), `src/design/home.css` (new), `src/design/base.css` (moved rules replaced by comments), `src/main.tsx` (two imports), `docs/redesign/design-system/index.html` (links `components.css`), tests.
- **Phase 04A changes** (approved): fonts, tokens wired in, old stylesheet bridged, new header, new hero, employer named in hero and experience. See DECISIONS D-025…D-034.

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

## Tests executed (Phase 04B)

typecheck pass · build pass · unit 31/31 · e2e 35/35 · overflow: 162 routes at 360/1280 + key pages at 5 widths × 2 themes, clean · axe 36 scans, 0 violations · keyboard order checked at 390 px (EN, AR) · Lighthouse mobile home 98 (AR 97), desktop 100. Details: QA_CHECKLIST "Phase 04B checks".

Local e2e needs: `PW_CHROME_PATH=/usr/bin/google-chrome npm run test:e2e`.

## Open questions for Ibrahim

- **D-037:** Selected work is taller than planned on phones (EN 1,902 px, AR 1,795 px vs ~1,688 px). Keep as is, or show only the lead diagram on phones?
- D-035 diagram contents and D-036 (QA Lab block moved unchanged) were Claude's calls inside the plan; he may revise.
- D-029 (Menu label) and D-031 (Plex Sans for Latin words on Arabic pages) were Claude's calls; he may revise.
- Two new case studies (print hang, concurrent payments) still need his anonymized details before 05C (B-10).

## Immediate next steps

1. Wait for Ibrahim's review of Phase 04B (approve, revise, or split).
2. If approved: present the Phase 04C plan (homepage completion: QA Lab preview, About preview, contact block, footer) on a new branch `redesign/phase-04c` from `redesign/phase-04b`.

## How to resume in a new session

1. Clone the repo and check out the latest `redesign/phase-*` branch (now `redesign/phase-04b`).
2. Read `docs/redesign/MASTER_PLAN.md`, `PROGRESS.md`, this file, and `DECISIONS.md`.
3. Run `git status`; `npm ci`; `npm run build`; `npm test`; e2e as above.
4. Identify the next unapproved phase in PROGRESS.md, summarize the state, present that phase's plan, and wait for approval.
