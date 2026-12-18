# Portfolio 3.0 · Content inventory and action matrix (Phase 01)

_2026-12-17. Earlier inventory (pre-redesign site, IDs C-xx): `docs/redesign/CONTENT_INVENTORY.md`. This file covers the site as deployed now._

Actions: **Keep · Rewrite · Simplify · Merge · Move to CV · Move into a case study · Move into QA Lab · Archive · Remove from public · Needs Ibrahim**.
"Archive" means the text stays in `src/data/portfolio.ts` history (git) and in this file; nothing factual is lost.

Audience key: R = recruiter / HR, T = technical hiring manager / QA lead, E = engineer, F = freelance client.

## Home `/`

| # | Content | Purpose | Audience | Unique value? | In CV? | Action | New location |
|---|---|---|---|---|---|---|---|
| H1 | Name + role line | Identity | All | Yes | Yes | Keep | Hero |
| H2 | Headline "Software QA for SaaS products in Arabic and English." (D-033) | Positioning | R | Weak: a category, not a person | No | Rewrite (alternatives in CONTENT_STRATEGY §2) | Hero |
| H3 | Intro: only QA at Fekra, requirement to release, APIs/payments/permissions | Context | R, T | Partly | Yes | Simplify; keep "only QA engineer" (true and distinctive) | Hero, one sentence |
| H4 | Proof list: ISTQB, 500+, 750+ | Credibility | R | No | Yes | Move to CV; ISTQB may stay as a quiet line under the intro | Hero footnote / CV |
| H5 | Availability (Amman, remote, relocation incl. GCC) | Hiring | R | Yes, short | Partly | Keep | Contact section + hero micro-line |
| H6 | Buttons: View selected work / Download CV | Actions | All | Yes | — | Rewrite labels for new IA ("See how I investigate" / "CV") | Hero |
| H7 | Selected work: 3 featured cases with diagrams | Evidence | R, T | **Yes, strongest** | No | Keep, make interactive | Home §03 Case Studies |
| H8 | "All 5 case studies" link | Navigation | All | — | — | Keep | Home §03 |
| H9 | QA Lab preview: DocuTrail counts + note + link | Evidence | T, E | Yes | No | Rewrite as a visual DocuTrail preview | Home §04 |
| H10 | QA Lab preview: 4 practice projects list | Evidence | T, E | Yes | 2 of 4 in CV | Simplify to 2 picks with visuals | Home §04 |
| H11 | AI workflow link | Method | T | Partly | Yes | Move into QA Lab methodology; no home link | QA Lab |
| H12 | About block: one-line path + Now/Before/Certificate table | Bio | R | No | Yes | Remove from public; replaced by §02 "My approach" and the hero intro | — |
| H13 | Let's talk: email, LinkedIn, address, CV, freelance link | Contact | All | Yes | Partly | Keep, add GitHub | Home §05 |

## About `/about/`

| # | Content | Purpose | Audience | Unique? | In CV? | Action | New location |
|---|---|---|---|---|---|---|---|
| A1 | Intro paragraph 1: path (trainee → ISTQB → first QA job) | Bio | R | Little | Yes | Simplify into one clause of the hero intro or drop | Hero |
| A2 | Intro paragraph 2: only QA across 3 products; government integration | Context | R, T | Partly | Yes | Move into a case study (government integration, V3-B-03) | Case Studies |
| A3 | At a glance (role, focus, cert, tools, practice tools, languages) | Summary | R | No | Yes | Move to CV | CV |
| A4 | Experience (2 roles, 9 bullets) | History | R | No | Yes | Move to CV; one-line context stays on home | CV |
| A5 | Education | History | R | No | Yes | Move to CV (brief §7.4) | CV |
| A6 | Certificates and training (4) | Credentials | R | No | Yes | Move to CV; ISTQB kept as one line (brief §7.3) | CV |
| A7 | Languages | Credentials | R | No | Yes | Move to CV (brief §7.5) | CV |
| A8 | Skills: 5 groups + "Where to see it" links | Skills | R, T | Links only | Yes | Remove list; tools appear inside each project and case (brief §7.2) | Projects |
| A9 | "Currently learning: Playwright … used at work with Claude's help" | Growth | T | Yes | Partly | Move into the concurrent-payments case study when written | Case Studies |
| A10 | How I work (customer harm first, requirement-driven, found/fixed/verified separate, AI drafts) | Mindset | All | **Yes** | No | Keep and expand into the "My approach" experience | Home §02 |
| A11 | CV download block | Action | R | — | — | Merge into global CV access | Header + Contact |
| A12 | Portrait with name alt | Identity | All | Yes | No | Keep, larger, in hero | Hero |

## Work `/work/` and case studies `/work/<slug>/`

| # | Content | Action | Notes |
|---|---|---|---|
| W1 | Page title "Work", intro, anonymization note | Rewrite | Rename "Case Studies"; keep the anonymization note. |
| W2 | 5 cases: area · technique, title, risk line | Rewrite titles | Problem-first titles (CONTENT_STRATEGY §5); keep slugs. |
| W3 | Three-line summary (Problem / My role / Outcome so far) | Merge | Repeats Risk and My role almost word for word; one "In short" block replaces both. |
| W4 | Diagram (3 of 5 cases) | Keep, make interactive | Decision table, boundary values, state machine. |
| W5 | Risk, My role, How I tested, What I observed | Keep, restructure | Problem → why it mattered → my part → explore → investigation → findings. |
| W6 | Proposed retest with "Planned steps" label | Keep | Honesty label stays (D-048). |
| W7 | Next case + email line | Keep | |
| W8 | New cases: print hang, concurrent payments, government integration | Needs Ibrahim | V3-B-03 / B-10. |

## QA Lab `/lab/`, DocuTrail, AI workflow

| # | Content | Action | Notes |
|---|---|---|---|
| L1 | QA Lab intro ("Everything here was done outside paid work…") | Rewrite | Say what the Lab is and why it exists, then labels. |
| L2 | DocuTrail block (text, 52/15/0, limits, link) | Rewrite | Flagship with a live preview from real CSV data; keep counts and the Not Run truth, said once, calmly. |
| L3 | Practice projects (4 rows) | Rewrite | Each: what it is, what it shows, tools, evidence (code excerpt / report), GitHub link. |
| L4 | AI workflow teaser + `/lab/ai-workflow/` page | Keep, move to "Methodology" | Brief §7.7. Text unchanged. |
| L5 | DocuTrail overview, explorer, requirements, reports, 52 + 15 + 6 detail pages, templates, workbook | Keep | Functionality preserved in full; visual refresh in 07B. |
| L6 | REQ-12 / TC-021 / D1 fictional rule vs D-039 real rule | Needs Ibrahim (B-22) | Optional alignment. |

## Contact `/contact/`

| # | Content | Action | Notes |
|---|---|---|---|
| C1 | Hiring block: availability line, email, LinkedIn, GitHub, WhatsApp, phone, CV | Simplify | Email, LinkedIn, GitHub, CV first. Phone and WhatsApp stay (D-007) as secondary rows. |
| C2 | Services: 4 items + examples + how to start | Simplify; Needs Ibrahim (V3-B-04) | One short line of freelance availability if still accurate. |

## Global

| # | Content | Action | Notes |
|---|---|---|---|
| G1 | Header nav Work · QA Lab · About · Contact | Rewrite | About · Case Studies · QA Lab · (language) · Contact. |
| G2 | Theme switch | Remove from public | Brief §9.5. |
| G3 | Language link "عربي" | Rewrite | "العربية" / "English". |
| G4 | Footer: name, role, city, honesty line, nav, contact links, year | Simplify | Keep honesty line. |
| G5 | 404 page | Keep | Restyle only. |

## Totals

- 46 rows reviewed. Six move to the CV (H4, A3–A7), three leave the public site (H12, A8, G2), five need Ibrahim (H2 choice, W8, L6, C2, and the personal narrative in CONTENT_STRATEGY §3).
- After Phase 09, no section on the site exists only because it is in the CV.

## Refinement changes (2026-12-18)

See section G of `refinement/PORTFOLIO_V3_REFINEMENT_PLAN.md` for what was removed, rewritten and moved. New strings: `ui.lang`, `ui.hero` (rewritten), `home.approach` (stages), `home.ai`, `home.cases`, `home.lab.descriptor`, `home.contact`. Every string has EN and AR.
