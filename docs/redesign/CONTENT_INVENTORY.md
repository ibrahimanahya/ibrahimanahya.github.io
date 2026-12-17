# Content inventory and migration map

Baseline: commit `4f327b4`. All strings are bilingual (EN/AR) in `src/data/portfolio.ts` unless noted.
"Proposed location" is **tentative** (based on the brief's IA) and becomes final only when Phase 01 is approved.

Type key: **P** professional (anonymized) · **PP** personal/practice project · **F** fictional test design · **I** illustrative · **B** biographical · **UI** interface text.

Status key: Baseline (not migrated) · Planned · Migrated · Needs revision · Needs Ibrahim's input.

## Identity and hero

| # | Content | Type | Current location | Proposed location | Status |
|---|---|---|---|---|---|
| C-01 | Name EN "Ibrahim Nahya" / AR "ابراهيم نهيا" | B | `site.name`; header, hero h1, footer | Global | Confirmed by Ibrahim 2026-12-17: "ابراهيم نهيا" |
| C-02 | Role "Software QA Engineer" | B | `site.role`; header, meta | Global | Baseline |
| C-03 | Headline "Software QA Engineer · API & Integration Testing" | B | `site.headline`; hero | Home hero (rewrite in Phase 02) | Baseline |
| C-04 | Location "Amman, Jordan" | B | `site.location`; hero pill, footer, experience | About, Contact, hero meta | Baseline |
| C-05 | "ISTQB Certified" | B | `site.certification`; hero pill | Hero credibility line | Baseline |
| C-06 | Summary (ISTQB, REST API, integration, release validation, multi-tenant B2B SaaS, "Led QA for an integration with an external government platform") | B | `site.summary`; hero | Home hero / About | Needs revision in Phase 02 (D-009) |
| C-07 | Unused hero line "I test what happens when a payment goes through, a sync stops halfway, or a tenant's permissions change." | B | `ui.hero.line` (defined, not rendered) | Candidate for Phase 02 hero copy | Baseline |
| C-08 | Audience line "Open to QA roles with GCC and remote teams, and to freelance test work." | B | `ui.hero.audience` | Split: recruiter line on Home/About; freelance line on Contact/Services | Planned |
| C-09 | At-a-glance: current role (Sole QA Engineer, B2B SaaS, Jul 2026–Present), focus, ISTQB CTFL 4.0.1, tools, languages | B | `ui.glance`; hero aside | Hero credibility indicators + About | Needs revision (M-7: Selenium/TestNG qualifier) |
| C-10 | Monogram "IN"; portrait slot (`assets.portrait` = null) | B | `assets` | Wordmark + real portrait (Phase 02/04A) | Portrait received 2026-12-17: 400×400 JPEG, dark grey studio background, stored in project files `portfolio/redesign/assets/portrait-original.jpg` (not yet in repo). Ibrahim confirmed: use this version (D-010). |
| C-11 | Meta description, OG title/description, JSON-LD Person, OG image | UI | `index.html`, `site.description`, `lib/meta.ts`, `public/og-image.png` | Keep; review in Phase 09 | Baseline |

## Professional stories (anonymized) — `stories[]`, pages `/stories/<slug>/`

Each has: title, area/technique, risk, my role, observed, approach, completed verification, proposed retest, optional attribution.

| # | Slug | Title | Featured on home | Proposed location | Status |
|---|---|---|---|---|---|
| S-01 | `payment-disabled-service` | Payment taken for a disabled service | Yes | Work → case study; Home selected work | Baseline |
| S-02 | `bulk-splitting-ownership` | Bulk splitting and document ownership | Yes | Work → case study; Home selected work | Baseline |
| S-03 | `partial-external-sync` | Partial external synchronization (has attribution note and a completed verification) | Yes | Work → case study; Home selected work | Baseline |
| S-04 | `tenant-validation` | Tenant validation across tenants | No (text list) | Work → case study | Baseline |
| S-05 | `localization-name-parsing` | Localization and name parsing | No (text list) | Work → case study | Baseline |
| S-06 | Section texts: Work intro, "Professional stories", anonymization note, "More stories" | UI | `sections.work` | Work page intro | Needs revision (Phase 02) |
| S-07 | Story labels (Risk, My role, What I observed, How I tested it, Completed verification, Proposed retest + "not claimed as completed") | UI | `storyLabels` | Case study template (05B) — keep the completed vs proposed distinction | Baseline |

## DocuTrail (fictional test design) — `/work/docutrail/…`

| # | Content | Type | Current location | Proposed location | Status |
|---|---|---|---|---|---|
| D-01 | Title, tagline, disclaimer ("no running application… no pass rate… synthetic") | F | `docutrailText`; home feature card + DocuTrail page | QA Lab → DocuTrail overview | Baseline |
| D-02 | Stats derived from CSV: 52 cases, 15 requirements, 15/15 requirements linked, 0 executed (52 Not Run; priorities 2 Highest / 36 High / 14 Medium; categories Edge 15, Negative 12, Happy 10, Regression 7, Localization 4, Permissions 4) | F | `data/docutrail.ts` | DocuTrail overview | Verified 2026-12-17 |
| D-03 | Featured test case TC-021 panel on home | F | `TestPanel`, `featuredCaseId` | QA Lab preview (maybe) | Baseline |
| D-04 | "Why these cases": intro, techniques (EP, BVA, decision tables, state transitions) | F | `docutrailText.why/techniques` | DocuTrail overview | Baseline |
| D-05 | Risk matrix (6 rows, from workbook) | F | `riskMatrix` | DocuTrail reports & docs (06D) | Baseline |
| D-06 | Decision table (from workbook) | F | `decisionTable` | 06D | Baseline |
| D-07 | Test explorer: search, module/category/priority filters, reset, result count, expandable cases, permalinks, query-string state | F | `components/Cases.tsx` | 06C (preserve all functionality) | Baseline |
| D-08 | 52 case pages `/cases/TC-001…052/` | F | `CasePage` | Keep URLs | Baseline |
| D-09 | 15 requirement pages `/requirements/REQ-01…15/` with linked cases | F | `RequirementPage` | Keep URLs | Baseline |
| D-10 | 6 illustrative bug reports `BUG-001…006` + pages | I | `illustrativeReports`, `content/docutrail/illustrative-bug-reports.md` | 06D; keep "Illustrative" label | Baseline |
| D-11 | Bug report template (13 fields) and severity guide | F | `docutrailText.bugTemplate` | 06D | Baseline |
| D-12 | Test summary report template note | F | `docutrailText.summaryTemplate` | 06D | Baseline |
| D-13 | Workbook download `DocuTrail-QA-Classic.xlsx` (unchanged, SHA-256 pinned) | F | `public/downloads/` | 06D; keep path | Baseline |
| D-14 | Source CSVs (test cases, RTM) | F | `src/content/docutrail/` | Unchanged | Baseline |

## Personal / practice projects — `futureProjects[]`

| # | Project | Link | Proposed location | Status |
|---|---|---|---|---|
| G-01 | AutomationExercise POM framework (Java, Selenium, TestNG, Maven, POM) | github.com/ibrahimanahya/AutomationExercise-POM-Framework | QA Lab | Baseline |
| G-02 | Selenium and TestNG practice project | github.com/ibrahimanahya/QA-Automation-Selenium-Testng | QA Lab | Baseline |
| G-03 | Postman API testing project (Newman, Jenkins, Slack) | github.com/ibrahimanahya/Postman-API-Testing-Automation | QA Lab | Baseline |
| G-04 | Manual bug report practice (Excel) | github.com/ibrahimanahya/QA-Bug-Reports | QA Lab | Baseline |

## AI-assisted workflow — `/ai-workflow/`

| # | Content | Current location | Proposed location | Status |
|---|---|---|---|---|
| AI-01 | Intro, 9 steps (assistant drafts / I decide), 4 guardrails, ownership statement | `aiWorkflow`; home summary + own page | QA Lab → methodology | Baseline |

## Experience, education, certificates, languages, skills

| # | Content | Current location | Proposed location | Status |
|---|---|---|---|---|
| E-01 | QA Engineer, B2B SaaS (name withheld), Amman, Jul 2026–Present, 6 bullets (sole QA, testing types, Scrum with devs and CEO, DevTools, bilingual Jira defects, AI drafting under review, mentored a QA intern) | `experience[0]`; home | About | Baseline |
| E-02 | QA Trainee, university training center, Oct 2025–Jan 2026, 3 bullets | `experience[1]`; home | About | Baseline |
| E-03 | B.A. Sports Management and Training, The Hashemite University, 2018–2022 | `education` | About | Baseline |
| E-04 | Certificates: ISTQB CTFL 4.0.1 (Feb 2026); QA field training (Apr 2026); Manual + Selenium course (Dec 2025); QA Automation with AI: Playwright, n8n (in progress) | `certificates` | About | Baseline |
| E-05 | Languages: Arabic native, English professional working proficiency | `languages` | About | Baseline |
| E-06 | Skill groups: Core testing (7), Daily tools (4), Personal projects and training (5, "not used in production"), Currently learning (3), AI-assisted documentation (2) | `skillGroups` | About → skills (07B), linked to evidence | Baseline |

## Freelance and contact

| # | Content | Current location | Proposed location | Status |
|---|---|---|---|---|
| K-01 | Services intro + 4 services (manual test design/execution, regression before release, Arabic/RTL testing, QA documentation) | `services`; inside Skills section | Contact / Services | Planned |
| K-02 | Contact intro "fastest way… email or WhatsApp…" | `sections.contact` | Contact | Baseline |
| K-03 | Email, LinkedIn, GitHub, WhatsApp, Phone | `contact.links` | Contact; footer | Keep public (D-007) |
| K-04 | CV PDF `Ibrahim-Nahya-QA-Engineer-CV.pdf` (generated from approved text, verified in CI) | `public/downloads/`; hero + contact buttons | Global CV access; keep path | Baseline |

## Interface and system text

| # | Content | Location | Status |
|---|---|---|---|
| U-01 | Nav labels, menu, skip link, language/theme labels, status badges (Not Run, Illustrative, Template, Fictional, Anonymized), field labels, 404 text, back links | `ui` | Baseline |
| U-02 | Footer: "© year Ibrahim Nahya · Amman, Jordan" + "Built with React… No tracking, no backend." | `ui.footer` | Needs revision (L-4) |
| U-03 | Value labels (Arabic translations of CSV values) | `valueLabels` | Baseline |
| U-04 | Arabic content and setup guide | `docs/CONTENT-GUIDE.ar.md` | Keep; update when structure changes |

## Content outside the site (project files)

| # | Item | Note |
|---|---|---|
| X-01 | `portfolio/Postman-API-Testing-Automation-clean.zip` | Source of G-03; not part of the site build. |
| X-02 | `portfolio/Ibrahim-Nahya-QA-Engineer-CV.pdf` | Same size as the public CV (43,802 bytes). |
| X-03 | `portfolio/preview/*.png` | Earlier preview screenshots from the build thread. |

No content has been removed or changed in Phase 00.
