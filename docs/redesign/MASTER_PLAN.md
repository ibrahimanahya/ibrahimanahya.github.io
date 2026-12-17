# Portfolio redesign — Master plan

Owner: Ibrahim Nahya. Source of truth for scope. Detailed brief: the "MASTER PROJECT PROMPT" in the project thread "Redesign portfolio in phases" (2026-12-17).

## Objective

Turn the existing portfolio (https://ibrahimanahya.github.io/) into a premium, memorable, credible, human-centered professional site that shows QA judgment through evidence: business risk, integrations, data integrity, payments, permissions, bilingual testing and structured problem-solving.

Creative direction: **"Precision. Reliability. Personality."** Editorial, calm, typographic, generous whitespace, meaningful visual evidence. Not a template, not a digital CV, not a documentation portal.

## Non-negotiables

1. **Preserve content.** Reorganize, rewrite or move; never delete without Ibrahim's approval. Track everything in CONTENT_INVENTORY.md.
2. **Preserve functionality:** EN/AR, RTL, light/dark/system theme, CV download, GitHub/LinkedIn/contact links, stories, DocuTrail (explorer, search, filters, traceability, risk matrix, decision tables, illustrative reports, workbook download), deep links, responsive behaviour, accessibility, tests, GitHub Pages deployment.
3. **No fabrication.** No invented achievements, numbers, testimonials, clients, results or skills. Keep the distinction between professional work, personal projects, practice projects, fictional test design and illustrative reconstructions. DocuTrail: 52 designed cases, 0 executed.
4. **Confidentiality.** No employer, product, partner or customer names, internal URLs, credentials or sensitive screenshots. Keep the denylist test.
5. **Technical stability.** Keep React + TS + Vite and the custom router unless a change is approved. No unnecessary dependencies, no unrelated refactors, no destructive git, no deploy without explicit approval.
6. **No shortcuts.** Improvement must be in hierarchy, storytelling, structure and identity, not just colours/fonts/radius/animation.

## Working method

One phase (or subphase) at a time. Each phase: plan → approval → implement → Phase Completion Report → stop. Out-of-scope findings go to BACKLOG.md. Implementation and approval are separate events (see PROGRESS.md).

## Audiences

- **A. Recruiters** (primary, pending confirmation): role, expertise, experience, certification, selected work, CV, contact, with minimal effort.
- **B. QA leads / technical hiring managers:** case studies, test design, risk analysis, DocuTrail, GitHub projects.
- **C. Freelance clients:** problems solved, services, evidence, how to start a conversation. Kept separate from A.

## Proposed information architecture (to validate in Phase 01)

Home · Work · QA Lab · About · Contact, plus language and theme switchers and easy CV access. Existing URLs (`/#work`, `/stories/*`, `/work/docutrail/*`, `/ai-workflow/`, `/ar/*`) must keep working.

## Phases

| Phase | Name | Purpose |
|---|---|---|
| 00 | Baseline audit | Understand the current site; document; no redesign |
| 01 | UX strategy and IA | Sitemap, journeys, navigation, content migration map, route strategy, wireframes |
| 02 | Personal branding and content | Positioning, hero copy, tone of voice, EN/AR content strategy, photography brief |
| 03 | Design system | Tokens, type, grid, themes, components, RTL rules, preview |
| 04A | Navigation and hero | |
| 04B | Selected work (home) | |
| 04C | QA Lab preview, About preview, contact, footer | |
| 05A | Work overview page | |
| 05B | Case study template | |
| 05C | Case study migration | One story at a time |
| 06A | QA Lab landing | |
| 06B | DocuTrail overview | |
| 06C | Test case explorer | |
| 06D | Reports and documentation | |
| 07A | About and experience | |
| 07B | Skills and expertise | |
| 07C | Contact and services | |
| 08 | Responsive, Arabic/RTL, dark mode verification | |
| 09 | Accessibility, performance, SEO | |
| 10 | Final QA and regression | |
| 11 | Deployment and release | Only with explicit approval |

Phase details and acceptance criteria: see the master prompt. Each phase's agreed plan is recorded in PROGRESS.md before work starts.
