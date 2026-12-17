# Portfolio 3.0 · Content strategy (Phase 01)

_2026-12-17. Builds on `CONTENT_INVENTORY.md`. Earlier strategy and copy rules: `docs/redesign/CONTENT_STRATEGY.md`, `COPY_DECK.md` (D-017 rules still apply: first person, short sentences, no invented numbers, honesty labels visible)._

## 1. The split between site and CV

| The CV says | The portfolio shows |
|---|---|
| Titles, dates, employer, education, certificates, languages, tool lists | How Ibrahim thinks about risk, what he investigates, how he reasons, what he builds to learn |
| "Designed 500+ test cases" | One decision table you can click through |
| "Led integration testing" | The state machine of one record across two systems, and where it broke |
| "Selenium, TestNG, Postman" | A code excerpt and a report from the project that used them |

Rule for every section: if a recruiter could get the same thing from the CV in the same time, it does not belong on the site.

## 2. Personal positioning: alternatives

All built from things Ibrahim already said or did (sources in brackets). None is final; the choice is his (Phase 05, decision card).

| # | English | Arabic draft | Built from | Strength | Risk |
|---|---|---|---|---|---|
| P1 | **I start from what could hurt a customer.** | أبدأ مما قد يضرّ العميل. | His own "How I work" line | Specific, honest, says how he thinks | Slightly serious |
| P2 | **Found, fixed, verified. I keep them apart.** | اكتُشف، أُصلح، تحقّقت منه. ولا أخلط بينها. | "How I work" | Memorable rhythm; very QA | Needs the intro to explain |
| P3 | **I test what happens when things go slightly wrong.** | أختبر ما يحدث عندما يسير شيء ما بشكل خاطئ قليلًا. | His case studies (disabled service, half sync, limit + 1) | Curious, human, matches the evidence below it | Long in Arabic |
| P4 | **Money should never move without delivery.** | لا يجب أن يتحرك المال دون أن تُسلَّم الخدمة. | S-01 approach line | Sharp, concrete | Too narrow for a whole identity |
| P5 | **Curious about how software breaks. Careful about how it's fixed.** | فضولي لكيف تنكسر البرمجيات، وحريص على كيف تُصلَح. | Brief's direction + his found/fixed/verified habit | Personal and balanced | "Curious" is common in portfolios |

**Recommendation: P3** as the headline, with P1 as the first line of "My approach". P3 introduces a person with a habit; the three case studies right below prove it. P1 then explains the method.

The current headline (D-033) stays live until the new home ships.

## 3. About narrative (home §01 + §02)

Structure, about 90 words in total:

1. **Who** (1 sentence, facts known): "I'm Ibrahim, the only QA engineer at Fekra for Artificial Intelligence in Amman."
2. **What pulls him to testing** (1–2 sentences): **NEEDS IBRAHIM (V3-B-01).** Not invented. Placeholder in designs: `[Why I like testing, in Ibrahim's words]`.
3. **How he approaches problems** (1 sentence, known): from "How I work": start from customer harm, design from the requirement, keep found / fixed / verified apart.
4. **What he's exploring now** (1 sentence, known): learning Playwright and n8n (CV "in progress"; Playwright already used at work with Claude's help, Q-2).
5. **Outside work** (optional): **NEEDS IBRAHIM**; leave out if he prefers.

Not in the narrative: education (D-068 and brief §7.4), certificates list, languages, tool lists, dates.

## 4. "My approach" (home §02)

Ibrahim's real method, taken from "How I work", the AI workflow steps and the case studies, not a generic three-step slogan:

| Step | Meaning (his words where possible) | Shown with |
|---|---|---|
| **Ask what could hurt** | Start from what could hurt a customer: money, data, access. | S-01 money path |
| **Read the rule** | Design tests from the requirement and acceptance criteria; ask clarifying questions first. | AI workflow step 2 |
| **Push the edges** | Boundaries (N-1 / N / N+1), states, roles, languages. | S-02 boundary values, S-03 states |
| **Keep the truth separate** | Found ≠ fixed ≠ verified; nothing is Pass without evidence. | Proposed-retest labels, DocuTrail "0 executed" |

Four stages, because that is what his material supports. Interaction (Phase 04B/05): a single interactive strip where each stage lights up a real example, not four cards.

## 5. Case studies

Titles become problems, kept true to the case text (slugs unchanged):

| Slug | Now | Proposed | Check |
|---|---|---|---|
| payment-disabled-service | Payment taken for a disabled service | **The payment went through. The credits didn't.** | Matches the finding after D-039 |
| bulk-splitting-ownership | Bulk splitting and document ownership | **A page in the wrong person's group** | Teaser: "a page could stay attached to the wrong person's group" |
| partial-external-sync | Partial external synchronization | **Two systems, two versions of one record** | Teaser: "disagreed about the same record" |
| tenant-validation | Tenant validation across tenants | **One identifier, two tenants** | Risk: duplicate identifiers across tenants |
| localization-name-parsing | Localization and name parsing | **Splitting a name across two languages** | Risk: wrong name fields; wording to check with Ibrahim |

Page structure (adapted per case): Problem in one line → Why it mattered → My part → **Explore it** (interactive diagram, labelled "simplified, anonymized") → How I investigated → What I found (confirmed vs risk, clearly marked) → Next steps / confirmed outcome → What it shows. Technical detail (scenarios, retest steps) sits behind "Show the test detail" disclosures; the finding itself is never hidden.

Flagship for an interactive build (06B): **S-01**, because a two-state decision table maps cleanly to a toggle ("Service on / off" → expected vs observed) and the D-039 rule is now settled.

New cases (need Ibrahim, V3-B-03): print hang (30 → 5 min), 20 concurrent payments race condition, government-platform integration. These are stronger than three of the current five; once written, Case Studies leads with them.

## 6. QA Lab

Hierarchy:

1. **DocuTrail (flagship).** "A full test design for a product that doesn't exist, so every decision is visible." Live mini-explorer on the landing page using the real CSV: pick a requirement → see its cases and risk score. Counts from data: 52 cases, 15 requirements, 15/15 traced, 0 executed. State "designed, not run" once, plainly, near the counts.
2. **Supporting projects.** AutomationExercise POM (Selenium/TestNG/Extent), Postman + Newman + Jenkins, Selenium/TestNG practice, bug-report practice. Each shows a real artefact pulled from the public repo (code excerpt, collection structure, report screenshot only if it exists in the repo).
3. **Demonstrations.** Optional small interactive exercises built from DocuTrail data (e.g. boundary picker). Labelled illustrative.
4. **Methodology.** AI-assisted workflow, unchanged text, framed as "how I work with assistants", one entry, not repeated elsewhere.

## 7. Contact

One short section and page: a personal closing line, Email (primary), LinkedIn, GitHub, CV; availability line; phone/WhatsApp as secondary rows (D-007); one line about freelance work only if Ibrahim confirms (V3-B-04).

## 8. Arabic

Arabic is written, not translated: same facts, natural Arabic rhythm, Ibrahim's spelling «ابراهيم نهيا», employer «فكرة للذكاء الاصطناعي». Final Arabic copy in Phase 08; drafts above are placeholders for layout testing.

## 9. Asset request checklist

| Asset | From | Status |
|---|---|---|
| Portrait ≥ 1600 px, plain background, natural light (+ optionally a candid working photo) | Ibrahim | Requested (V3-B-02) |
| Personal narrative answers (why testing, a proud find, interests) | Ibrahim | Requested (V3-B-01) |
| Anonymized details for 3 new case studies | Ibrahim | Requested (V3-B-03) |
| Freelance availability yes/no; Postman daily or training | Ibrahim | Requested (V3-B-04, B-05) |
| Code excerpts, report files, collection structure | Public GitHub repos | Claude, Phase 07C |
| DocuTrail data | `src/content/docutrail/` | Available |

## 10. Acceptance criteria

| Criterion | Status |
|---|---|
| The website no longer conceptually duplicates the CV | Passed (plan; applied in 09E) |
| Education is removed from the public content architecture | Passed (plan) |
| Standalone language and skill lists are removed | Passed (plan) |
| Tools are integrated into relevant projects | Passed (plan, §6) |
| Professional claims remain accurate | Passed (titles checked against case text; D-039 kept) |
| Personal content is authentic or marked as requiring input | Passed (§3 marks two NEEDS IBRAHIM slots) |
