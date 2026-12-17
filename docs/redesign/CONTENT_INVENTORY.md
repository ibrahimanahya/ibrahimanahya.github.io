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
| E-01 | QA Engineer, Fekra for Artificial Intelligence (named from Phase 04A, D-025; was "B2B SaaS, name withheld"), Amman, Jul 2026–Present, 6 bullets (sole QA, testing types, Scrum with devs and CEO, DevTools, bilingual Jira defects, AI drafting under review, mentored a QA intern) | `experience[0]`; home | About | Baseline |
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

---

## Migration matrix (Phase 01, pending approval)

Destination URLs assume D-011 option A (DocuTrail under `/lab/`). Under option B, replace `/lab/docutrail/` with `/work/docutrail/`. "Home" = also summarized on the home page. Every ID above has a row; nothing is deleted.

| ID | Destination | Home | Built in phase |
|---|---|---|---|
| C-01 Name | Global (header wordmark, hero, footer, meta) | Yes | 04A |
| C-02 Role | Global | Yes | 04A |
| C-03 Headline | Home hero (rewritten) | Yes | 02 → 04A |
| C-04 Location | `/about/`, `/contact/`, footer | Footer | 04A/07 |
| C-05 ISTQB | Hero credibility line, `/about/` | Yes | 04A |
| C-06 Summary | `/about/` intro (reworded per D-009) | Short form | 02 → 07A |
| C-07 Hero line (unused) | Candidate hero copy | Maybe | 02 |
| C-08 Audience line | Recruiter half: hero; freelance half: `/contact/#services` | Recruiter half | 02 → 04A/07C |
| C-09 At-a-glance | Hero credibility line + `/about/` facts | Partly | 04A/07A |
| C-10 Portrait / monogram | Hero, `/about/`; monogram retired as main identity (kept as favicon) | Yes | 04A |
| C-11 Metadata | Per page, reviewed | — | 09 |
| S-01…S-03 | `/work/<slug>/` | Yes (selected work) | 04B, 05C |
| S-04, S-05 | `/work/<slug>/` | No (linked from "All 5") | 05C |
| S-06 Work section texts | `/work/` intro | Short | 02 → 05A |
| S-07 Story labels | Case study template | — | 05B |
| D-01 DocuTrail intro + disclaimer | `/lab/docutrail/`, `/lab/` | 2 lines + label | 06A/06B |
| D-02 Stats | `/lab/docutrail/`, `/lab/` | "52 designed · 0 executed" | 06B |
| D-03 TC-021 panel | `/lab/docutrail/` (sample case) | No (moved off home) | 06B |
| D-04 Why + techniques | `/lab/docutrail/#why` | No | 06B |
| D-05 Risk matrix | `/lab/docutrail/#why` | No | 06B/06D |
| D-06 Decision table | `/lab/docutrail/#why`; linked from payment case study | No | 06B/06D |
| D-07 Explorer | `/lab/docutrail/cases/` | No | 06C |
| D-08 Case pages | `/lab/docutrail/cases/TC-0xx/` | No | 06C |
| D-09 Requirement pages + RTM | `/lab/docutrail/requirements/` (+ `/REQ-xx/`) | No | 06D |
| D-10 Illustrative reports | `/lab/docutrail/reports/` (+ `/BUG-00x/`) | No | 06D |
| D-11 Bug template | `/lab/docutrail/reports/#bug-template` | No | 06D |
| D-12 Summary template | `/lab/docutrail/reports/` | No | 06D |
| D-13 Workbook | Same file path; linked from `/lab/docutrail/` and `/reports/#files` | No | 06D |
| D-14 CSVs | Unchanged | — | — |
| G-01…G-04 | `/lab/` practice projects | Compact list | 06A |
| AI-01 | `/lab/ai-workflow/`; teaser on `/lab/` | No | 06A |
| E-01, E-02 Experience | `/about/#experience` | Current + previous role, one line each | 07A |
| E-03 Education | `/about/` | No | 07A |
| E-04 Certificates | `/about/` | ISTQB only | 07A |
| E-05 Languages | `/about/`, hero credibility line | "Arabic & English" | 07A |
| E-06 Skills | `/about/#skills`, linked to evidence | No | 07B |
| K-01 Services | `/contact/#services` | One-line link | 07C |
| K-02 Contact intro | `/contact/` | Short | 07C |
| K-03 Contact links | `/contact/`, footer, home contact block | Email, LinkedIn | 04C/07C |
| K-04 CV | Header (every page), hero, `/about/`, `/contact/`, footer | Yes | 04A |
| U-01 UI strings | Global; new strings for new pages | — | 04–07 |
| U-02 Footer | New footer | — | 04C |
| U-03 Value labels | Unchanged | — | — |
| U-04 Content guide | Updated after routes change | — | 10 |

## Phase 04A status (2026-12-17)

Nothing was deleted from `src/data/portfolio.ts` except interface strings that no element uses any more (`ui.nav.experience`, `ui.nav.skills`, `ui.nav.home`, `ui.nav.close`, `ui.lang.switchLabel`, `ui.hero.line`, `ui.hero.contact`). Their replacements are noted below.

| ID | Where it is now | Status |
|---|---|---|
| C-01 Name | Header wordmark, line above the hero headline, page title, footer | Live (04A) |
| C-02 Role | Hero line "Software QA Engineer, Amman"; page title and meta unchanged | Live (04A) |
| C-03 Old headline "Software QA Engineer · API & Integration Testing" | Not shown. Kept in `site.headline`. Replaced by the headline Ibrahim chose in the 04A review (D-033). | Kept in data; About decides in 07A |
| C-04 Location | Hero line (Amman), experience, footer | Live |
| C-05 "ISTQB Certified" pill | Replaced by "ISTQB CTFL 4.0.1" in the hero credibility list. `site.certification` kept. | Live (04A) |
| C-06 Summary (incl. external government platform line) | Not shown on home. Kept in `site.summary`. Reworded version goes to About intro (COPY_DECK §7, D-009). | Kept in data → 07A |
| C-07 Unused hero line | Rewritten as headline H-B in Phase 02, shown in 04A, then replaced by Ibrahim's choice "Software QA for SaaS products in Arabic and English." (D-033). H-B text stays in COPY_DECK; its three problems remain the featured case studies. | Replaced (04A review) |
| C-08 Audience line | Recruiter half: hero availability line (new approved copy). Freelance half: kept in `ui.hero.audience`; the home page still shows the "Freelance QA services" block; moves to Contact. | Recruiter half live; freelance half → 07C |
| C-09 At-a-glance card | Not shown. Kept in `ui.glance` (role, focus, certification, tools, languages). Role and focus are now covered by the hero intro; certification by the credibility list. | Kept in data → 07A (About facts; B-03 qualifier) |
| C-10 Portrait / monogram | Portrait in the hero (`public/images/portrait.webp`, `.jpg`). Monogram component removed; "IN" remains in the favicon (B-16). | Live (04A) |
| New: employer name | Hero intro and experience entry only (D-025), guarded by a unit test | Live (04A) |
| New: figures 500+ / 750+ | Hero credibility list (Q-1, D-030), guarded by a unit test | Live (04A) |
| U-01 Nav labels | Work · QA Lab · About · Contact; CV (PDF); language link "عربي" / "English" | Live (04A) |
| Hero "Contact" button | Removed from the hero (IA §5: at most two calls to action). Contact stays in the nav and the home Contact section. | Changed (04A) |

## Phase 04B status (2026-12-17)

Nothing was deleted from `src/data/portfolio.ts`. Added: `teaser` and `diagram` on S-01…S-03, `sections.selectedWork`, `sections.lab`. The old `sections.work` strings (title, intro, professional stories heading, "Read story" link) are no longer shown on the home page but stay in the data until the Work page is built in 05A.

| ID | Where it is now | Status |
|---|---|---|
| S-01 | Home "Selected work", lead case: teaser, decision-table diagram, link to `/stories/payment-disabled-service/`. Case study page unchanged. | Live (04B) |
| S-02 | Home "Selected work": teaser, boundary diagram, link to its case study. Case study page unchanged. | Live (04B) |
| S-03 | Home "Selected work": teaser, state-chain diagram, link to its case study. Case study page unchanged. | Live (04B) |
| S-04, S-05 | Home "More case studies" list (title + area · technique), links to their case studies | Live (04B); full list on `/work/` in 05A |
| Old short story summaries (`summary` on S-01…S-05) | Not shown on the home page any more; still used by the case study pages and kept in data | Kept |
| G-01… DocuTrail block, D-01… personal projects, AI-01 workflow teaser | Moved unchanged from the old Work section into the new "QA Lab" section (`#lab`) on the home page (D-036) | Moved (04B); rebuilt in 04C |
| Honesty label "Anonymized professional work" | Under the Selected work intro, with the diagram note | Live (04B) |

**Correction (D-039, from Ibrahim):** S-01's rule was wrong in the baseline text and in the first 04B diagram. Correct behaviour: buying credits for a switched-off service succeeds and adds the credits; the service stays off until turned on. Corrected in the diagram, the third finding and the proposed retest. Title and teaser unchanged.

## Phase 04C status (2026-12-17)

Nothing was deleted from `src/data/portfolio.ts`. Added: `sections.labPreview`, `sections.aboutPreview`, `sections.contactBlock`, `sections.contact.hiringTitle`, `pages.about`, `pages.contact`; `ui.footer` became `{ line, honesty, contactLabel, navLabel }`. Removed from display only: the footer developer line (approved replacement, D-042).

| Item | Where it is now | Status |
|---|---|---|
| E-01, E-02 Experience (all bullets) | `/about/#experience` (unchanged); home shows title and employer of E-01 and title of E-02 in the About preview | Moved (04C, D-040); About rebuilt in 07A |
| E-03 Education, E-05 Languages | `/about/` (unchanged) | Moved (04C) |
| E-04 Certificates | `/about/` (unchanged); ISTQB CTFL 4.0.1 also in the hero and About preview | Moved (04C) |
| E-06 Skills | `/about/#skills` (unchanged) | Moved (04C) |
| K-01 Services | `/contact/#services` (unchanged, now its own section) | Moved (04C); Contact rebuilt in 07C |
| K-02 Contact links (email, LinkedIn, GitHub, WhatsApp, phone) | All five on `/contact/` (unchanged); home block: email, LinkedIn; footer: email, LinkedIn, GitHub | Moved (04C) |
| K-04 CV | Header, hero, home contact block, `/contact/`, footer | Live |
| D-01, D-02 DocuTrail summary and counts | Home QA Lab preview (designed and executed counts, tagline, disclaimer); requirement count on the DocuTrail page | Changed (04C) |
| D-03 Sample test case panel (TC-021) | Not on home any more. Case content stays on `/work/docutrail/cases/TC-021/`; the panel component waits for the DocuTrail overview (06B) | Moved (04C) |
| G-01…G-04 Practice projects | Home QA Lab preview as a list (title link, summary, tools); "View on GitHub" link text replaced by the title link | Changed (04C); full entries on `/lab/` in 06A |
| AI-01 AI workflow | Home: one link "How I use AI in QA"; the steps list is on `/ai-workflow/` | Changed (04C) |
| U-02 Footer | New footer on every page (D-042) | Live (04C) |
| `ui.viewQaWork`, `sections.work.*`, `sections.ai.more` | Not shown any more; kept in data for later pages | Kept |

## Phase 05A status (2026-12-17)

| Item | Where | Status |
|---|---|---|
| S-04, S-05 links | Off the home page; listed on `/work/` with all five | Moved (05A) |
| `sections.selectedWork.more` ("More case studies") | Not shown; kept in data | Kept |
| Work page copy (COPY_DECK §4) | `/work/` | Live (05A) |

## Phase 05B status (2026-12-17)

| Item | Where | Status |
|---|---|---|
| S-01…S-05 case study pages | `/work/<slug>/` with the new template; all text unchanged | Moved (05B) |
| Old `/stories/<slug>/` | Redirect pages | Redirect (05B) |
| "Back to work" link on case studies | Replaced by the breadcrumb and the "All case studies" link | Changed (05B) |

## Phase 05C status (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| S-01…S-05 | `/work/<slug>/` | Migrated: summary added (COPY_DECK §5), titles and sections unchanged |
| New case studies (print hang, concurrent payments) | — | Waiting for Ibrahim's anonymized details (B-10) |

## Phase 06A status (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| G-01…G-04 practice projects | `/lab/` (full: label, title link, summary, tools); home keeps the list, summaries hidden on phones | Moved / shown in full (06A) |
| D-01 DocuTrail intro and limits | `/lab/` DocuTrail block (COPY_DECK §6) | New wording approved in Phase 02 |
| AI-01 AI workflow | `/lab/ai-workflow/` (was `/ai-workflow/`, redirect kept) | Moved, text unchanged |
| AI teaser | `/lab/` | COPY_DECK §6, lead-in dropped (D-050) |

## Phase 06B status (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| D-01…D-0x DocuTrail overview text, stats, techniques, risk matrix, decision tables | `/lab/docutrail/` | Moved, text unchanged; stats as rows |
| D-03 sample test case (TC-021) | `/lab/docutrail/` "A sample test case" | Back on a page (B-23) |
| Test explorer | `/lab/docutrail/cases/` | Moved (restyle in 06C) |
| Requirements (RTM) | `/lab/docutrail/requirements/` | Moved (restyle in 06D) |
| Illustrative reports, bug template, summary template, files | `/lab/docutrail/reports/` (+ `#bug-template`, `#files`); workbook also on the overview | Moved (restyle in 06D) |
| 52 cases, 15 requirements, 6 reports | `/lab/docutrail/{cases,requirements,reports}/<id>/` | Moved; old URLs redirect |

## Phase 06C status (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| Test explorer (search, 3 filters, URL state) | `/lab/docutrail/cases/` | Restyled, behaviour unchanged |
| 52 case pages | `/lab/docutrail/cases/TC-0xx/` | Restyled, text unchanged |

## Phase 06D status (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| Requirements list (RTM) | `/lab/docutrail/requirements/` | Restyled, text unchanged |
| 15 requirement pages | `/lab/docutrail/requirements/REQ-xx/` | Restyled |
| 6 illustrative reports, bug template, severity guide, summary template | `/lab/docutrail/reports/` (`#bug-template`) | Restyled, text unchanged |
| 6 report pages | `/lab/docutrail/reports/BUG-00x/` | Restyled, full English text unchanged |
| Workbook download | `/lab/docutrail/` and `/lab/docutrail/reports/#files` | Unchanged file |

## Phase 07A status (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| E-01, E-02 experience | `/about/#experience` | Text unchanged, new layout |
| E-03 education, E-04 certificates, E-05 languages | `/about/` own blocks | Text unchanged |
| E-06 skills | `/about/#skills` | Plain grouped text (07B adds evidence links) |
| At a glance | `/about/` | Tools fixed (I-1), practice row added (B-03) |
| C-10 portrait | `/about/` and home hero | Reused |

## Phase 07B status (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| E-06 skill groups | `/about/#skills` | Items unchanged; evidence links and Playwright line added |

## Phase 07C status (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| Contact links (email, LinkedIn, GitHub, WhatsApp, phone) | `/contact/#contact` | Unchanged values, new layout |
| K-01 services (4) | `/contact/#services` | Text unchanged |
| C-08 availability | Home hero and `/contact/` | Approved line |
| How to start | `/contact/#services` | COPY_DECK §8 |

## Phase 08 status (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| — | — | No content change in Phase 08 |

## Phase 09 status (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| Favicon, Apple touch icon, social preview image | `public/` | Redrawn in the new palette, same text (D-063) |
| Detail-page descriptions (new text) | `docutrailText.meta.caseDetail`, `requirementDetail`, `reportDetail` | New wording, EN/AR (D-065) |

## Phase 10 status (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| All content from `main` | See Phases 04A–09 tables above | Kept; no bilingual string removed since 04C (script check) |

## After Phase 10 (2026-12-17)

| Item | Where now | Status |
|---|---|---|
| "Studied sports management" in the introductions | Removed from the home About preview and About intro (D-068, Ibrahim's request) | Degree still listed under Education and in the CV |
