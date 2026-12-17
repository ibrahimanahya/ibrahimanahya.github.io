# Session handoff

_Last updated: 2026-12-17 (end of Phase 10)._

## Current state

- **Phases 00–04C approved; 05A–10 done under Ibrahim's advance approval (D-045).** Phase 11 (deployment) waits for his explicit go-ahead.
- **Branch:** `redesign/phase-10` holds all work (each phase has its own branch, chained from `redesign/phase-00`). `main` is untouched and is the live site (`4f327b4`). Nothing merged or deployed.
- **Deploy steps once he says yes:** merge `redesign/phase-10` into `main` (fast-forward is not possible only if `main` moved; check first), push, wait for CI on `main`, then run the CI workflow by hand (`workflow_dispatch`) with `deploy=true`. Check the live site afterwards (home EN/AR, a case study, DocuTrail explorer, CV download, an old URL such as `/work/docutrail/#explorer`).

## Site map (after Phase 10)

| Page | Path | Source |
|---|---|---|
| Home | `/`, `/ar/` | `src/pages/Home.tsx` |
| Work | `/work/` | `src/pages/Work.tsx` |
| Case studies (5) | `/work/<slug>/` | `src/pages/CaseStudy.tsx` |
| QA Lab | `/lab/` | `src/pages/Lab.tsx` |
| AI workflow | `/lab/ai-workflow/` | `src/pages/Other.tsx` |
| DocuTrail overview, explorer, requirements, reports, detail pages | `/lab/docutrail/…` | `src/pages/DocuTrail.tsx`, `src/components/Cases.tsx` |
| About | `/about/` | `src/pages/About.tsx` |
| Contact and services | `/contact/` | `src/pages/Contact.tsx` |
| Not found | any other path | `src/pages/NotFound.tsx` |
| Old URLs | `/stories/<slug>/`, `/ai-workflow/`, `/work/docutrail/…`, old home anchors | in-app `Redirect` (`CaseStudy.tsx`), `homeHashMap`, static redirect pages from `postbuild.mjs` |

## Important locations

| What | Where |
|---|---|
| All bilingual content | `src/data/portfolio.ts` |
| DocuTrail data (CSV → counts) | `src/data/docutrail.ts`, `src/content/docutrail/` |
| Router / language / theme | `src/lib/router.tsx`, `src/lib/i18n.ts`, `src/lib/theme.ts` |
| Titles and descriptions | `src/lib/meta.ts` (used by the app and by `postbuild.mjs`) |
| Header and footer | `src/components/Layout.tsx` |
| Diagrams | `src/components/WorkDiagram.tsx` |
| Design tokens | `src/design/tokens.css` |
| Header, footer, buttons, hero | `src/design/chrome.css` |
| Labels, arrow link | `src/design/components.css` |
| Home sections | `src/design/home.css` |
| Work, case study, QA Lab, DocuTrail, About, Contact | `src/design/pages.css` |
| Old styles still in use (about 260 lines) | `src/styles.css` |
| Design-system reference, not imported (D-026) | `src/design/base.css` |
| Static route pages, redirects, font preload, 404, sitemap | `scripts/postbuild.mjs` |
| CI and manual deploy | `.github/workflows/ci.yml` |
| Icons and preview image | `public/favicon.svg`, `apple-touch-icon.png`, `og-image.png` (sources: `/home/user/shots05/og.html`, `icon.html`, not in the repo) |
| Audit, IA, copy | `docs/redesign/baseline/AUDIT.md`, `IA.md`, `COPY_DECK.md` |
| Screenshots | `docs/redesign/phase-04a…04c/screenshots/`; Phases 05–10 in project files `portfolio/redesign/docs-phase-05-10/` |

## Tests executed (Phase 10)

typecheck pass · build pass (176 route pages, 160 redirect pages, sitemap 30 URLs) · unit 32/32 · e2e 81/81 (also in a clean clone with `npm ci` and `CI=1`) · axe 104 scans, 0 violations · 176 routes at 360/1280 clean · width sweep 240 checks clean · keyboard 18 pages × 2 widths · Lighthouse mobile: English 99, Arabic 96–97, other categories 100. Details: QA_CHECKLIST "Phase 10 checks".

Local e2e needs: `PW_CHROME_PATH=/usr/bin/google-chrome npm run test:e2e`.

## Open questions for Ibrahim

- Deploy (Phase 11): yes or not yet.
- B-10: two new case studies (print hang, concurrent payments) need his anonymized details.
- B-21: real test cases and bug reports to anonymize; he said to leave this for later.
- B-22: DocuTrail REQ-12 and BUG-001 use a fictional rule (payment refused while a service is disabled), which differs from the real S-01 rule he corrected (the purchase goes through and credits are added; the service stays off until enabled). DocuTrail is labelled fictional, but he may want them aligned.
- D-039: S-01 title ("Payment taken for a disabled service") kept for now.
- New wording written by Claude: 04C strings and 27 strings from 05A–09 (COPY_DECK, both sections).
- "At a glance" lists Postman under tools, while the skills list puts Postman under personal projects and training, not daily tools. Left as is; he should say which is right.
- B-09: not checked in Firefox, Safari (WebKit) or on a real phone.
- Arabic pages score 96–97 on mobile Lighthouse (English 99) because the Arabic font files are larger; layout shift is 0.

## Immediate next steps

1. Wait for Ibrahim's answer on deployment. Do not merge or deploy before it.
2. After launch: B-07 prerender, B-15 vitest upgrade, B-09 other browsers, then his content items (B-10, B-21, B-22).

## How to resume in a new session

1. Clone the repo and check out the latest `redesign/phase-*` branch (now `redesign/phase-10`).
2. Read `docs/redesign/MASTER_PLAN.md`, `PROGRESS.md`, this file, and `DECISIONS.md`.
3. Run `git status`; `npm ci`; `npm run build`; `npm test`; e2e as above.
4. Identify the next unapproved phase in PROGRESS.md (now 11, deployment), summarize the state, and wait for Ibrahim's go-ahead.
