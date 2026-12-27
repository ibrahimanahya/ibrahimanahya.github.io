# Information design and visual storytelling (V3-R-22)

Checkpoints ID-1 to ID-5, done in one pass on 2026-12-27 at Ibrahim's request («اعمل كل اشي وخبرني»). Built on a branch. **Not deployed.**

The question asked of every section: what does the visitor need to understand at this moment?

## A. Audit, page by page

| Page | What cost the visitor effort | Kind of visual it needed | Change |
|---|---|---|---|
| Home, hero | Nothing new. The drawing says in words what each layer found | Expressive and explanatory | Kept, with its playback control |
| Home, case studies | Poetic titles ("Money moved, credits didn't"), the same Verified badge on every card, drawings that needed the text first | Expressive, about the actual defect | Literal titles, one result line per case, drawings redrawn |
| Home, How I test | Four tabs and a changing drawing: a visitor who does not press sees a quarter of the method | Explanatory, static | Four stages side by side as one checklist that fills in |
| Home, AI and automation | A five-step rail that repeated How I test and the AI page; the review was empty until pressed; the run was written as HTTP requests | Interactive demo and evidence | Rail removed. The review is shown finished and the button shows the draft before it. The run is in plain words |
| Home, QA Lab | An architecture map (page objects) as the first thing about the Lab | Preview of real experiences | Three links that look like what they open: find the defect, a browser test, a real report |
| Home, ending | Clear | None | Kept |
| `/work/` | Intro, two notes and eight equal badges before the visitor could compare | Expressive covers | One sentence says all were fixed and retested. Each cover has a title, one problem line and one result |
| Case pages | Two templates (payment and the rest); problem, role and outcome told up to three times; the email address on all eight | One picture per kind of problem | One order of parts, eight different pictures, technique behind one disclosure |
| `/lab/` | Began with page objects and selectors; an empty column beside the defect until it was found; run output before its purpose | Interactive demo, then evidence | Defect, browser test, API test and report, structure, code |
| `/lab/ai-workflow/` | Nine abstract steps before any example | Worked example | One requirement followed to its reviewed tests; the nine steps are behind a disclosure |
| `/contact/` | Clear | None | Untouched |

## B. New findings

1. The government case still said "only QA engineer", which V3-R-08 had removed elsewhere. Fixed.
2. The payment case told its story three times: three panels, a decision table and the retest steps.
3. The same recorded API run was shown in full on Home and again in the Lab. Home now gives the plain steps, the Lab gives the requests and the report.
4. The bulk-splitting example was used twice on Home and again on its case page. Its rules now live on the case page.
5. On the tenant cover the email text ran over the edge of its card.
6. In Arabic, cover drawings with an order still read from left to right. They are now mirrored, with their words and ticks kept readable.
7. In the concurrent-payments case only the duplicate orders have a recorded fix and retest. The payment-link status error has none, so the page says exactly that. See M.

## C. Content hierarchy

| Level | Before | Now |
|---|---|---|
| Immediate (seconds) | Title, badge, cover | Title that names the defect, a drawing of it, one result line |
| Professional (a minute) | Problem, role and outcome in a summary, then again below | The problem picture, what I tested, what I found, who did what |
| Technical depth (on request) | Always open, mixed with the story | Behind one disclosure: test design, retest steps, code, the nine-step workflow |

Home order is unchanged: about, case studies, how I test, AI and automation, QA Lab, contact.

## D. Illustration rules

- Dashed is what should happen. Solid is what does. Red always has a cross and a word. Green always has a tick and a word.
- A drawing that carries information says it in HTML text too, so it works with a screen reader, in Arabic and at 320 px.
- Covers are decorative (`aria-hidden`): the title and the line beside them say the same thing.
- No new colours. Everything uses the existing `--art-*`, `--cover-*` and `--status-*` tokens.
- Reconstructions say so under the picture (coins, the email address, the name, the payment lanes, the chat screen, the AI draft).

## E. Before and after

Rendered pairs for every page, both languages, both themes, desktop and phone, are in the review ZIP in the project files.

## F. Case study system

Order for all eight: where you are, title, the problem in one sentence, the risk, **the picture**, my investigation (tested, found), the outcome (status and who did what), test design on request, next case.

| Case | Form of the picture | What it answers |
|---|---|---|
| Credits not added after a successful payment | Three states: payment, credits, service | Paid, but nothing arrived |
| Payments at the same moment opened duplicate orders | Two lanes from one moment | One payment, two orders |
| Print requests stuck for up to 30 minutes | Bars to scale, 30 and 5 minutes, "the longest case, not the average" | How long people waited |
| Matching our records with a government platform | Two columns that must match | What had to agree |
| One person's pages split across two groups | Two groups with the boundary between them | Which page stayed behind |
| Sync updated the status but not the invoice | One record, field by field | What arrived and what did not |
| The same email accepted in two customer accounts | Two accounts, then input, expected, observed | Which boundary broke |
| Middle names saved in the wrong field | A name on a document and the form it filled | Where each part landed |

Who did what is a line of steps marked Me or Developers. A fix is always a Developers step, and the last step is always my retest. A unit test enforces both.

## G. QA Lab journey

1. **Find the defect.** No knowledge needed. Pressing the wrong part explains itself; there is a button for the answer.
2. **A script that uses a website like a person.** The steps in plain words, then the code, the selectors and the "break a selector" experiment behind one press.
3. **Is a deleted account really gone?** Six requests with their purpose first, then the genuine Newman report, which opens at full size.
4. **How the browser tests are built.** The map that was on Home.
5. **The code.** Four public repositories.

The first line says that everything on the page is personal practice, not employer work.

## H. AI workflow

One requirement, taken from the payment case. For each row: what the assistant drafted, my decision and why, and the reviewed test. The reviewed tests are the retest steps of the real case. The draft was prepared for the page and the page says so. Nothing is generated or executed live.

## I. Accessibility and responsive behaviour

- The four stages, the lane, table and form pictures are lists, tables and definition lists, not images.
- Disclosures are native `details`, so they work by keyboard and without JavaScript.
- On phones wide tables become one block per row, with each column name beside its value.
- Checked at 320, 390 and 1440 px, in both languages and both themes. axe finds no violations on all 13 pages (English at desktop width, Arabic at phone width, both themes, disclosures open).

## J. Kept

Hero and its control, wordmark, navigation, language and theme switches, CV download, Contact and its copy buttons, all URLs and redirects, the selector experiment, the defect challenge, the Newman report, next-case navigation, back to top, no footer, no DocuTrail.

## K. Removed, moved or simplified

- Removed: approach tabs, the AI rail, the Verified badge on each cover, the email line on case pages, the second payment template, the race and bar diagrams.
- Moved: the architecture map to the Lab; grouping rules to the bulk-splitting case; requests and status codes from Home to the Lab.
- Simplified: titles, cover text, run steps, test names.

## L. Order of work

1. How I test and the Lab preview. 2. Case system on the payment case, then the other seven. 3. Lab order and the AI example. 4. Tests, accessibility, both languages. All four are done. Deployment is separate and waits for Ibrahim.

## M. For Ibrahim to decide

1. Was the payment-link status error (concurrent payments) also fixed and retested? The page only claims the duplicate orders.
2. In the names case, did the middle name land in the last-name field? The page uses a made-up name that shows it there.
3. Are the eight new titles right?
