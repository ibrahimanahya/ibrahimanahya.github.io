# Phase 01 — UX strategy and information architecture

Status: **Ready for review** (2026-12-17). Nothing here is implemented. Final copy comes in Phase 02, visual design in Phase 03.
Wireframes: `docs/redesign/wireframes/` (grey boxes, desktop 1440 and mobile 390).

---

## 1. Professional positioning (working statement)

> A Software QA Engineer who goes after the paths that cost a business most when they break, such as payments, external integrations, permissions between tenants, and Arabic/English behaviour, and who reports what he finds with evidence and honest limits.

What the site must prove, in this order:

1. **Who:** Ibrahim Nahya, Software QA Engineer, Amman. ISTQB CTFL 4.0.1. Sole QA engineer at a B2B SaaS company since Jul 2026.
2. **What kind of QA:** risk-led testing of money, data ownership, integrations, permissions, localization.
3. **Evidence:** five anonymized professional case studies, then a fictional test-design project (DocuTrail) and four practice projects, each clearly labelled.
4. **Honesty:** completed vs proposed work is always separated; nothing fictional is shown as real.

This statement guides structure only. Wording is decided in Phase 02.

## 2. Audiences and goals

| Audience | Priority | Arrives from | Needs within | Success = |
|---|---|---|---|---|
| A. Recruiter | **Primary** (D-008) | LinkedIn, CV link, job application | 10–30 s | Knows role, level, certification, current job, availability; downloads CV or contacts |
| B. QA lead / technical hiring manager | Secondary | Link from recruiter or CV | 3–10 min | Reads ≥1 case study, inspects DocuTrail or GitHub, sees how Ibrahim thinks |
| C. Freelance client | Tertiary, separate | Referral, LinkedIn | 1–3 min | Understands services and evidence, starts a conversation |

## 3. Sitemap

```
/                         Home (recruitment-first overview)
├── /work/                Work: all professional case studies          [new page]
│   └── /work/<slug>/     Case study ×5                                 [new URL, was /stories/<slug>/]
├── /lab/                 QA Lab: projects outside paid work            [new page]
│   ├── /lab/docutrail/                 DocuTrail overview              [moved, was /work/docutrail/]
│   │   ├── /lab/docutrail/cases/       Test case explorer              [new page, was #explorer]
│   │   │   └── /lab/docutrail/cases/TC-0xx/        ×52                 [moved]
│   │   ├── /lab/docutrail/requirements/            Traceability (RTM)  [new page, was #requirements]
│   │   │   └── /lab/docutrail/requirements/REQ-xx/ ×15                 [moved]
│   │   └── /lab/docutrail/reports/     Reports, templates, downloads   [new page, was #reports + #files]
│   │       └── /lab/docutrail/reports/BUG-00x/     ×6                  [moved]
│   └── /lab/ai-workflow/   AI-assisted QA workflow                     [moved, was /ai-workflow/]
├── /about/               About: story, experience, education, certificates, skills, languages   [new page]
└── /contact/             Contact: hiring contact + freelance services   [new page]

Every page also exists under /ar/… (Arabic, RTL).
```

**Why DocuTrail moves out of `/work/`:** "Work" will mean paid professional work only. DocuTrail is fictional; keeping it at `/work/docutrail/` blurs the line this site is built on (non-negotiable 4.3). The move needs redirect pages for the old URLs (DocuTrail alone: 74 per language); see §8 and decision D-011, which Ibrahim chooses.

**Why the explorer, requirements and reports become their own pages:** the DocuTrail page is ~18,000 px on mobile. Splitting it into an overview plus three focused pages keeps every feature and cuts the scanning cost. Filters keep working through the query string.

**Why no separate Services page:** freelance is the third audience. A dedicated section on `/contact/` (`/contact/#services`) keeps it reachable without adding a sixth nav item.

## 4. Navigation

### Global (all pages)

| Element | Desktop (≥ 1024) | Mobile (< 1024) |
|---|---|---|
| Wordmark | "Ibrahim Nahya" text wordmark, links home | Same |
| Primary nav | Work · QA Lab · About · Contact (4 items) | Inside menu panel |
| CV | Visible text link "CV (PDF)" at the end of the bar | Visible in the bar next to Menu |
| Language | Short link: "عربي" / "EN", keeps path, query and hash | Inside menu panel and footer |
| Theme | One compact control (System / Light / Dark) | Inside menu panel |
| Current page | `aria-current="page"` and a visible marker | Same |

Rules:

- Nav links go to **pages**, not home anchors. This fixes M-5.
- Inner pages get a simple "You are here" line (e.g. Work / Payment taken for a disabled service). No full breadcrumb trail.
- Mobile menu keeps today's behaviour: Escape closes, focus returns to the button, closes on navigation.
- Accessible names must contain the visible text (fixes A-1).

### Footer (all pages)

Name, role, location · Email · LinkedIn · GitHub · CV · language link · the four nav links · ©. Replaces the developer-facing line (L-4).

## 5. Calls to action

| Where | Primary | Secondary |
|---|---|---|
| Home hero | **View selected work** (scrolls to `#work`) | **Download CV** |
| Home end | **Email me** | LinkedIn |
| Case study end | Next case study | Contact |
| QA Lab | Open DocuTrail | View on GitHub |
| About | Download CV | Contact |
| Contact (hiring) | Email | LinkedIn, CV |
| Contact (freelance) | Email or WhatsApp with a short brief | — |

At most two CTAs per block. "Contact" is never repeated three times in one viewport.

## 6. Homepage hierarchy (recruitment-first)

Target: about 4 screens on mobile instead of ~11–12 today; hero no taller than one mobile screen (today ~1.5).

| # | Block | Content (existing items, by inventory ID) | Purpose | Detail lives on |
|---|---|---|---|---|
| 1 | **Hero** | Portrait (C-10), name, role (C-02), positioning line (C-03/C-07, rewritten in Phase 02), one credibility line: ISTQB CTFL 4.0.1 · Sole QA, B2B SaaS since Jul 2026 · Arabic & English (C-05, C-09), availability line for roles (C-08 recruiter half), CTAs | Who, what, next step in one screen | About |
| 2 | **Selected work** `id="work"` | 3 featured case studies (S-01, S-02, S-03), each: problem title, context, risk, technique, a small diagram, link. Varied composition, not three equal cards. "All 5 case studies →" | Strongest evidence first | Work, case studies |
| 3 | **QA Lab preview** | DocuTrail in two lines with its label (Fictional · 52 designed · 0 executed) (D-01, D-02) + compact list of 4 GitHub projects (G-01…04) | Show depth without showing it all | QA Lab |
| 4 | **About preview** | 2–3 sentences of personal story + current role + previous role + ISTQB, as a short list. "More about me →" | Human connection, career snapshot | About |
| 5 | **Contact** `id="contact"` | Email, LinkedIn, CV. One line for project work linking to `/contact/#services` | Close the recruiter journey | Contact |

Moved off the home page (nothing deleted): full experience bullets (E-01, E-02), education (E-03), certificates (E-04), languages (E-05), skills (E-06) → About; services (K-01) → Contact; AI workflow summary (AI-01) → QA Lab; embedded test case panel (D-03) → DocuTrail overview; "More stories" list (S-04, S-05) → Work.

## 7. Progressive disclosure

| Level | What the visitor sees | Where |
|---|---|---|
| 1. Scan | Role, credibility, 3 problem titles | Home |
| 2. Summary | Each case study opens with a 3-line summary: problem, my role, status of the outcome | Top of case study |
| 3. Reasoning | Risk, approach, technique, what I observed | Body of case study |
| 4. Detail | Completed verification vs proposed retest, attribution notes | End of case study (always visible, never hidden behind a click, because it carries the honesty labels) |
| DocuTrail | Overview → explorer / RTM / reports → single case / requirement / report | Separate pages, deep-linkable |

Rules: honesty labels (Fictional, Illustrative, Not Run, Anonymized, Proposed retest) are never inside collapsed content. No carousels. No content only reachable on hover.

## 8. Route and link preservation strategy

GitHub Pages has no server rewrites. Today `scripts/postbuild.mjs` writes a real `index.html` for every route. The same mechanism will write **redirect pages** for old URLs.

### Redirect page (generated at build time for each old path)

- `<meta http-equiv="refresh" content="0; url=NEW">` for no-JS visitors.
- `<link rel="canonical" href="NEW">` so search engines consolidate.
- Inline script `location.replace(NEW + location.search + location.hash)` so explorer filters (`?q=…&module=…`) and anchors survive.
- A visible fallback link "This page moved to …" in both languages.
- In-app: the router gets an alias table, so old links clicked inside the SPA go straight to the new path.

### Mapping

| Old URL (EN; same under `/ar/`) | New URL | Method |
|---|---|---|
| `/` | `/` | Unchanged |
| `/#work` | `/#work` | Unchanged (home keeps `id="work"` on Selected work) |
| `/#contact` | `/#contact` | Unchanged (home keeps `id="contact"`) |
| `/#experience` | `/about/#experience` | Router hash alias on home |
| `/#skills` | `/about/#skills` | Router hash alias on home |
| `/stories/<slug>/` ×5 | `/work/<slug>/` | Redirect page + router alias |
| `/work/docutrail/` | `/lab/docutrail/` | Redirect page |
| `/work/docutrail/#why` | `/lab/docutrail/#why` | Redirect keeps hash |
| `/work/docutrail/#explorer` and `?q=…#explorer` | `/lab/docutrail/cases/?q=…` | Redirect script maps hash → page, keeps query |
| `/work/docutrail/#requirements` | `/lab/docutrail/requirements/` | Redirect script maps hash → page |
| `/work/docutrail/#reports`, `#bug-template`, `#files` | `/lab/docutrail/reports/` (+ `#bug-template`, `#files`) | Redirect script maps hash → page |
| `/work/docutrail/cases/TC-0xx/` ×52 | `/lab/docutrail/cases/TC-0xx/` | Redirect page |
| `/work/docutrail/requirements/REQ-xx/` ×15 | `/lab/docutrail/requirements/REQ-xx/` | Redirect page |
| `/work/docutrail/reports/BUG-00x/` ×6 | `/lab/docutrail/reports/BUG-00x/` | Redirect page |
| `/ai-workflow/` | `/lab/ai-workflow/` | Redirect page |
| `/downloads/*.pdf`, `/downloads/*.xlsx` | Same paths | Unchanged (files never move) |
| Unknown paths | `404.html` SPA fallback | Unchanged |

Totals per language: 80 old routes move (all except `/`) and get a redirect page each, so 160 redirect pages in total for both languages. 7 new route pages per language: `/work/`, `/lab/`, `/about/`, `/contact/`, `/lab/docutrail/cases/`, `/lab/docutrail/requirements/`, `/lab/docutrail/reports/`.

**Slug collision guard:** `/work/<slug>/` must never equal `docutrail`. A unit test will check it.

**Tests to add when implemented (Phase 04–06):** every old URL above returns a page that lands on the new URL with query and hash intact; sitemap lists only new URLs; e2e tests that use old URLs are kept as redirect tests, and copies are added for the new URLs (no test is removed).

**If Ibrahim chooses to keep `/work/docutrail/` (D-011 option B):** DocuTrail stays where it is, `/lab/` links to it, and only `/stories/*` and `/ai-workflow/` move. The redirect machinery is the same, with 12 instead of 160 redirect pages.

## 9. Audience journeys

### A. Recruiter (primary)

```
LinkedIn / CV link
      │
      ▼
Home: hero ──(5 s: name, role, ISTQB, current job, open to roles)
      │                     │
      │ Download CV ◄───────┤ (1 click, from hero or nav on any page)
      ▼                     │
Selected work: reads 3 problem titles (optional: opens 1 case study)
      │
      ▼
Contact block on home ──► Email / LinkedIn
```

Clicks to CV: 1 from any page. Clicks to email: 1 from home (scroll), 1 from nav → Contact.

### B. QA lead / technical hiring manager

```
Home ─► Selected work ─► Case study (summary → risk → approach → observed → verification vs retest)
                              │
                              ├─► Next case study (Work)
                              ▼
                          QA Lab ─► DocuTrail overview ─► Explorer (search, filters) ─► Case TC-0xx ─► Requirement REQ-xx
                              │                        └► Reports & templates ─► BUG-00x · workbook download
                              ├─► AI workflow
                              └─► GitHub projects (external)
```

### C. Freelance client

```
Home ─► hero/nav "Contact" ─► /contact/
                                 ├─ "Hiring me for a role" (email, LinkedIn, CV)
                                 └─ #services "Testing for your product"
                                       ├─ 4 services (K-01)
                                       ├─ Evidence links: localization case study, payment case study, DocuTrail
                                       └─ How to start: email or WhatsApp, with what to include
```

The freelance path never interrupts the recruiter path on the home page: one line in the home contact block, nothing in the hero.

## 10. Relationship between Work and QA Lab

| | Work | QA Lab |
|---|---|---|
| What | Paid professional work, anonymized | Work done outside paid employment |
| Content | 5 case studies | DocuTrail (fictional test design), 4 GitHub practice projects, AI workflow |
| Label on every item | "Professional · anonymized" | "Fictional project", "Practice project", "Illustrative" as applicable |
| Evidence type | Real observations, real verification, proposed retests marked | Designed artefacts; nothing executed unless stated |
| Cross-links | Case study → related DocuTrail technique (e.g. payment case → decision table D1) | DocuTrail → "This pattern comes from real work: see case study" where a link is honest |

## 11. Page outlines (structure only)

### Work `/work/`
Intro (2 lines: what these are, anonymization note) → list of 5 case studies, each with problem title, area, technique, one-line risk, link. Featured three first. Optional filter by area only if it helps (5 items: probably not needed).

### Case study `/work/<slug>/` (template details in 05B)
"You are here" → title → summary (problem, my role, outcome status) → context → risk → approach and technique → what I observed → completed verification → proposed retest (labelled) → attribution → skills shown → next / related case studies → contact line.

### QA Lab `/lab/`
Intro (what "outside paid work" means) → DocuTrail feature (label, stats, what it shows, link) → practice projects (4, label "Practice project", tools, GitHub link) → AI workflow teaser → link to bug-report practice.

### DocuTrail overview `/lab/docutrail/`
What and why → fictional product context → stats (designed / executed / not run, from CSV) → techniques and "why these cases" (risk matrix, decision tables) → sample case TC-021 → links to explorer, requirements, reports → limitations → workbook download.

### About `/about/`
Portrait → professional story (short) → experience timeline `#experience` → education → certificates → languages → skills `#skills` (grouped, linked to evidence) → how I work (incl. AI with human review) → CV.

### Contact `/contact/`
Two clear blocks: "Hiring for a QA role" (email, LinkedIn, phone/WhatsApp, CV, location and work preferences) and `#services` "Testing for your product" (services, evidence links, how to start). No form (no backend on GitHub Pages; avoids collecting data).

## 12. RTL notes found while wireframing

- Arrows in link text ("→") must flip in Arabic or be drawn with CSS that follows direction.
- The 12-column grid mirrors automatically (grid + logical properties). Portrait sits on the inline-end side on desktop in both languages.
- Process diagrams (e.g. state transitions Draft → Submitted → Accepted) are **not** mirrored blindly; their reading order is decided in Phase 03.

## 13. Open questions for Ibrahim

1. **D-011:** move DocuTrail to `/lab/docutrail/` (recommended) or keep `/work/docutrail/`?
2. Work preferences for the recruiter line: today's text says "Open to QA roles with GCC and remote teams". Still accurate? On-site in Amman too? (Can be answered in Phase 02.)
