# Portfolio 3.0 · Refinement cycle (R1–R6)

Date: 2026-12-18. Branch `claude/project-thread-slwcut`. Base: `main` 4105317 (the live version).
Owner approval: Ibrahim approved all six checkpoints in one message («موافق عكل اشي لما تخلص قلي»), so R1–R6 ran without stopping between them. **Deployment still needs his explicit word.**

## A. Executive summary

The site now opens with Ibrahim's name, four plain links and a round EN/AR button. The hero says what he does across the whole QA job, not one slogan. Every home section is shorter, opens with one clear action beside its heading, and shows work instead of describing it. AI and automation have their own section. The footer is gone; its links live in Contact.

## B. Owner decisions (brief §04) and where they landed

| # | Decision | Done in |
|---|---|---|
| 1, 2 | Name as wordmark, no checkbox icon | `Layout.tsx` `Wordmark` (first name bold, last name light) |
| 3, 4 | Nav = About, Case Studies, QA Lab, Contact; no CV | `Layout.tsx` `NAV` |
| 5 | CV download in Contact | home `#contact` and `/contact/` |
| 6, 7 | Separate circular EN/AR button, shows current language, accessible name says the action, keeps the route | `LangSwitch`, `.lang-btn` (44 px circle) |
| 8 | One light theme | unchanged (V3-D-011) |
| 9, 10 | "Slightly wrong" hero and portrait notes removed | `Home.tsx` `Hero` |
| 11 | No "only QA engineer" framing | hero, Case Studies intro, government case role |
| 12 | Open to on-site, hybrid and remote | `ui.hero.availability` (now also: relocation to the GCC, confirmed by Ibrahim) |
| 13 | Full QA responsibilities | hero summary + How I test (understand, design, investigate, verify) |
| 14, 15 | Less text, fewer chips | see G |
| 16 | Stronger project visuals | case tiles keep their diagrams; payment simulator; DocuTrail board; race bars in AI section |
| 17 | AI and Automation section | `#ai`: tab 1 AI-assisted workflow (assistant drafts, I decide), tab 2 real automation (payments stress test at work, Postman and Selenium repos with verbatim excerpts). No fake "generating" animation. |
| 18 | Case Studies vs QA Lab kept apart | Case Studies = real work (anonymized); QA Lab = projects outside work |
| 19 | Primary actions beside headings | "View all case studies", "Enter the QA Lab", "See my AI workflow" |
| 20 | Footer removed | links audited, see G |
| 21 | Purposeful motion | see Motion |
| 22, 23 | EN/AR, functionality and verified facts kept | e2e 82/82 |
| 24 | Bounded checkpoints | this file |

## C/D. Visual and interaction evidence

- Before: `baseline/` (live version, EN/AR, 1440 and 390 px).
- After: `after/` (home, Case Studies, one case, QA Lab, Contact; EN/AR; 1440, 390, and home at 320). No horizontal overflow at any width, no console errors.
- Interactions covered by e2e: language button keeps the route both ways; nav indicator and About current state; How I test tabs (arrow keys); AI tabs and automation picker; payment simulator; DocuTrail explorer; CV download from Contact in both languages; mobile menu.

## E. Before and after

| Area | Before | After |
|---|---|---|
| Header | Checkbox icon + name, 3 links, EN/AR text, CV link, Contact button | Name, 4 equal links with a sliding underline, round EN/AR button |
| Hero | "Software is usually slightly wrong…", portrait notes, remote-only line, CV button | "I test what software should do, and what it actually does.", role and city, two actions, portrait alone |
| Approach | Tabs with long text | Four stages of one real case (S-01), one line each |
| AI | Only inside QA Lab | Own home section with two tabs |
| Cases | Three cards with long text | Lead case + simulator, two tiles with diagrams, action button |
| QA Lab | Board with chip labels | Board with a one-line descriptor for DocuTrail |
| Footer | Links, CV, copyright | Removed; Contact ends the page |

## F. Design decisions (recorded in DECISIONS.md as V3-R-01…V3-R-10)

Headline options considered: A "Software QA Engineer in Amman" (plain, forgettable); B "Finding what breaks before your users do" (generic, used by many); C "Evidence for every release decision" (abstract); **D "I test what software should do, and what it actually does."** (chosen: personal, describes the job, the highlight lands on the gap that testing closes).

## G. Content removed, rewritten or relocated

- Removed: hero notes ×3, "slightly wrong" lines, remote-only and GCC/relocation line (not confirmed by Ibrahim, so not kept; see J), "Outcome so far:" label, Work label chip, case header chip, Lab "fictional" chip and "From the repository" caption, the trace scroll line, the footer.
- Rewritten: hero, approach, case intro, QA Lab intro, contact intro (EN and AR).
- Relocated: CV download → Contact; LinkedIn, GitHub → Contact; "anonymized" and "fictional" disclosures → short sentences on /work/ and /lab/.
- Footer audit: email, LinkedIn, GitHub and CV are on home Contact and /contact/; copyright line dropped; DocuTrail and Lab links are reachable from nav.

## H. Files changed

`src/components/Layout.tsx`, `src/pages/Home.tsx`, `src/pages/Work.tsx`, `src/pages/CaseStudy.tsx`, `src/pages/Lab.tsx`, `src/data/portfolio.ts`, `src/main.tsx`, new `src/design/v3r.css`, `tests/e2e/site.spec.ts`, `tests/unit/content.test.ts`, docs.

## I. Verification

- `npx tsc --noEmit`: clean.
- `npx vitest run`: 29/29.
- Playwright (desktop + mobile): 82/82, including axe on 17 pages (EN and AR), broken-link check, CV and workbook downloads, redirects.
- Build: 180 route pages, 168 redirects, sitemap 34 URLs.

## J. Remaining issues and questions for Ibrahim

1. GCC / relocation: Ibrahim confirmed («رجعها»); restored in the availability line.
2. Portrait is 400×400; shown at up to 22 rem. A larger photo would look sharper (V3-B-02).
3. Contact page still lists phone/WhatsApp and the "Testing for your product" services block. Kept, both are true; could be trimmed.
4. Old About strings and old home CSS are unused; cleanup pass later (V3-B-08).

## K. Owner review checklist

- [ ] Headline and hero summary read like you.
- [ ] Availability line is right (on-site, hybrid, remote, freelance).
- [ ] AI section describes how you really use AI.
- [ ] Arabic reads naturally.
- [ ] OK to deploy.

## Motion (brief §20)

- Nav: underline slides to the current link (transform only, 260 ms).
- Language: 260 ms fade of the main content, route kept.
- Hero: name and headline rise once; the highlight sweeps once under "actually does".
- How I test: a line fills up to the chosen stage and its dot lights up; this is the "trace", now tied to an investigation instead of page scroll.
- Automation: the race bars run once per selection. Nothing loops, no scroll hijack. `prefers-reduced-motion` turns all of it off.

## SEO: static prerendering (bounded proposal, not built)

Today postbuild writes one HTML file per route with its own title, description and canonical, but the body is rendered by React. Proposal: render each route with `react-dom/server` `renderToString` at build time into those files and hydrate on load. Cost: about one day; a server entry, a check that no component reads `window` during render, and an e2e that the HTML holds the headline. Benefit: content visible to crawlers and link previews without JavaScript. Recommendation: do it as its own small PR after this cycle ships.

## L. Progress

R1 to R6 done. Deployment waits for Ibrahim.

## M. Next

Ibrahim reviews the preview, answers J1, and says «انشر» to deploy.

## Anti-AI review (brief §25)

1. **Another QA engineer by changing the name?** Less than before: the case studies, simulator, DocuTrail and the AI tab are his real work. The headline itself could be anyone's; the proof under it can't.
2. **Identity?** Name first, Amman, bilingual, his own cases. Still weak on personality beyond work; a personal line would help if he wants one.
3. **Dominated by text?** Home text cut by roughly half; each section has one visual (stages, pipeline, simulator, diagrams, board).
4. **Unnecessary chips?** Removed the chips listed in G. Remaining: tab labels and DocuTrail counts, which carry data.
5. **Icons?** Only arrows on actions and the stage dots in How I test.
6. **Sections differentiated?** Yes: horizontal stages, tabbed AI board, cases with simulator, dark Lab board, large-email contact.
7. **Technical visuals real?** Yes: the race bars mirror the CV's 20 concurrent payments; code excerpts are verbatim from public repos; DocuTrail data is the project's own.
8. **Interactions meaningful?** Each one reveals a step of real work. The highlighter sweep is the only purely decorative motion and runs once.
9. **Primary actions prominent?** Dark buttons beside each heading.
10. **AI practical?** It says what the assistant drafts and what he decides, with a real automation result.
11. **Online CV?** No timeline or skills list on home; the CV is a download.
12. **Documentation site?** The Lab still has docs-like pages by nature; home no longer reads like one.
13. **Navigation identity?** Plain on purpose; the name and round language button carry the identity.
14. **Mobile?** Portrait above text, vertical stages, full-width menu, checked at 320 px.
15. **Arabic natural?** Rewritten, not translated word for word; needs Ibrahim's read.
16. **HR in 10 seconds?** Role, city, availability and a contact action are in the first screen.
17. **Engineering manager?** Lead case with simulator and outcome on home.
18. **QA professional and the Lab?** Live traceability board with real counts.
19. **Memorable?** The payment simulator and the stage walk-through are the memorable parts.
20. **What can still go?** The Contact services block and the DocuTrail limits line could go without loss.
