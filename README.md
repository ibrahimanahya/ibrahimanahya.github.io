# ibrahimanahya.github.io

Bilingual (English / Arabic) portfolio for Ibrahim Nahya, Software QA Engineer, Amman.
React + TypeScript + Vite, static hosting on GitHub Pages. No backend, no tracking, no secrets.

Arabic setup and content guide: [docs/CONTENT-GUIDE.ar.md](docs/CONTENT-GUIDE.ar.md)
Colour system (light and dark): [docs/COLOR_SYSTEM.md](docs/COLOR_SYSTEM.md)

## Commands

| Command | What it does |
|---|---|
| `npm ci` | Install dependencies |
| `npm run dev` | Dev server |
| `npm run build` | Type-check, build to `dist/`, write route pages, `404.html`, `sitemap.xml` |
| `npm test` | Unit tests: CSV parsing and counts, bilingual content, public-boundary scan |
| `npm run test:e2e` | Playwright: both languages, RTL, mobile nav, theme, filters, links, downloads, axe |
| `npm run cv:pdf` | Rebuild the public CV PDF (then run `scripts/verify_cv_pdf.py`) |

Use an installed Chrome for Playwright with `PW_CHROME_PATH=/path/to/chrome`.

## Structure

```
src/data/portfolio.ts        All bilingual editorial content, asset paths, visibility, future projects
src/data/docutrail.ts        CSV parsing (Papa Parse), RTM join, derived counts
src/content/docutrail/       Unchanged CSV snapshots + workbook SHA-256
public/downloads/            DocuTrail-QA-Classic.xlsx (unchanged) and the public CV PDF
scripts/postbuild.mjs        Static route pages for deep links, 404 fallback, sitemap
scripts/build_cv_pdf.py      Public CV from approved text
scripts/verify_cv_pdf.py     Extracts CV text and checks it
scripts/denylist.sha256      Hashes of private words (no plain text)
tests/unit, tests/e2e        Vitest and Playwright suites
.github/workflows/ci.yml     Tests on push/PR; Pages deploy only on manual run
```

## Routes

`/` and `/ar/`, `/work/docutrail/`, `/work/docutrail/cases/TC-001/`, `/work/docutrail/requirements/REQ-01/`,
`/work/docutrail/reports/BUG-001/`, `/stories/<slug>/`, `/ai-workflow/`. Explorer filters are stored in the query string.

## Content rules

DocuTrail is a fictional design project: no running app, all 52 cases Not Run, no pass rate, reports are illustrative,
the summary report is a template. Professional stories are anonymized and generalized, with completed verification kept
separate from proposed retests.
