# Phase 02 — Personal branding and content strategy

Status: **Ready for review** (2026-12-17). The actual strings are in `COPY_DECK.md`. Nothing is wired into `src/` yet; approved copy is applied in Phases 04–07.

## 1. Sources of truth

Every claim in the new copy must come from one of these. If it does not, it is marked **[needs Ibrahim]**.

| Code | Source | Notes |
|---|---|---|
| **CV** | `public/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf` (generated from approved text by `scripts/build_cv_pdf.py`) | Already public on the site. Contains figures the web pages do not show yet. |
| **SITE** | `src/data/portfolio.ts` at commit 4f327b4 | Stories, experience, skills, services, AI workflow. |
| **CSV** | `src/content/docutrail/*.csv` | DocuTrail counts. |
| **IB** | Ibrahim's answers in the project thread | D-006 … D-011. |

## 2. Findings that shape the copy

### 2.1 The CV is stronger than the website

The CV (public, approved) contains specific evidence the site keeps hidden behind `visibility.personalMetrics = false`:

- Sole QA across three products: a B2B SaaS platform, a messaging and marketing platform, and the company website.
- Led integration testing with an external government platform; **95+ integration defects** logged.
- Production issue affecting **100+ document-print requests**; the fix cut maximum hang time **from 30 to 5 minutes** and stopped crashes under concurrent requests.
- End-to-end payment gateway testing (checkout, payment links, 3-D Secure, declined cards) and an **AI-assisted Playwright stress test of 20 concurrent payments** that exposed a race condition creating duplicate open orders (fixed) and a payment-link status error.
- **500+ bilingual Jira defects**, **750+ tickets verified** before closure, **500+ test cases** designed and executed.
- Built reusable Claude workflows for test cases, result review and bilingual defect drafts.

Recommendation: show a **small, selected** set of these figures (not all of them) because they are the most persuasive evidence a recruiter can scan. They are already public in the CV, but the site deliberately held them back until the wording is approved, so this needs Ibrahim's explicit OK (**Q-1**).

### 2.2 Inconsistencies to resolve

| # | Where | Conflict | Proposed fix |
|---|---|---|---|
| I-1 | Site "At a glance" tools vs Skills | Glance lists "Selenium, TestNG" plainly; Skills says they were not used in production. | Glance shows production tools only (Jira, Postman, DevTools); Selenium/TestNG move to "Practice projects". |
| I-2 | Site Skills vs CV | Site lists Playwright under "Currently learning"; the CV says Ibrahim ran an AI-assisted Playwright stress test at work. | **[needs Ibrahim] Q-2:** was Playwright used at work (with AI help) while still learning it? Proposed wording: "Playwright (learning; used once at work for an AI-assisted concurrency test)". |
| I-3 | Hero summary "Led QA for an integration…" | "Led" can read as leading a team; Ibrahim worked alone (IB). | Reworded: "As the only QA engineer, I owned integration testing with an external government platform…" |
| I-4 | Site mentions one product area; CV mentions three products | The messaging/marketing platform (WhatsApp, campaigns, RTL) is absent from the site. | Mention it in About (one line). A case study only if Ibrahim wants one (**Q-4**). |

### 2.3 Strong material that is not on the site at all

Two CV items are better stories than some current ones: the **print hang production issue** and the **concurrent payments race condition**. They are candidates for new case studies in Phase 05C, **only** if Ibrahim supplies the anonymized details (**Q-4**). Nothing is written about them until then.

## 3. Professional positioning

**Statement (internal, guides every page):**

> I'm a Software QA Engineer who looks for the failures that cost a business most: money moving without delivery, data ending up with the wrong owner, two systems disagreeing, and Arabic users getting a half-translated product. I test from the requirement to the release, and I report what I find with evidence and honest limits.

**Short public version (hero support, About intro):** see COPY_DECK §1.

What makes Ibrahim distinct (each point is supported):

| Distinct point | Evidence |
|---|---|
| Works where money, data ownership and integrations meet | Stories S-01, S-02, S-03; CV payments and government integration |
| Owns QA alone, end to end | CV "sole QA engineer… requirements review to release readiness" |
| Native Arabic + professional English tester of bilingual products | Story S-05; CV bilingual Jira defects; services K-01 |
| Honest about what was and was not done | Completed vs proposed retest; DocuTrail "Not Run" model |
| Structured test design | ISTQB CTFL; DocuTrail techniques; story approaches |

## 4. Hero options

All options use only verified facts. Evaluated against: specific to Ibrahim, understandable in 5 seconds, supported by evidence on the site, natural in both languages, not a cliché.

| # | Headline (EN) | Assessment |
|---|---|---|
| H-A | I test software beyond the happy path. | Clear, but a common QA phrase; could belong to anyone. Weak on personal identity. |
| H-B | I test what happens when a payment goes through, a sync stops halfway, or a document ends up with the wrong owner. | Specific and memorable; each clause is one of the three featured case studies (S-01 payment, S-03 sync, S-02 document ownership). Long for a headline (20 words). Adapted from the existing, never-shown `ui.hero.line`, whose last clause ("a tenant's permissions change") matched no featured story. |
| H-C | I look for the bugs that cost money, break integrations, or confuse Arabic users. | Concrete and bilingual-aware; slightly more "salesy". |
| H-D | Quality for the parts of a product that are expensive to get wrong. | Calm and mature, but abstract. |
| H-E | Payments, integrations, permissions, Arabic and English: I test where things break. | Scannable keywords for recruiters; reads like a list. |

**Recommendation: H-B**, set as the headline with the name and role above it as a small line. Reasons: it is the only option that is both specific to Ibrahim's real work and verifiable on the same page (the three clauses map to the three Selected Work items directly below it). It also avoids the "beyond the happy path" phrase used by many QA portfolios. Its length is managed typographically in Phase 03 (headline size 40–56px, not 72px) and on mobile it stays within 4–5 lines.

Fallback if H-B is too long once designed: H-C.

## 5. Brand personality

| Is | Is not |
|---|---|
| Precise: names the exact condition, value, state | Vague ("ensuring quality") |
| Calm: no exclamation marks, no hype | Salesy, urgent |
| Candid: says what was done and what was only proposed | Inflated ("led", "drove", "transformed" when not true) |
| Curious: interested in why things break | Cynical about developers |
| Bilingual by nature: Arabic is a first-class language, not a translation | English-first with Arabic as an afterthought |

## 6. Tone of voice

1. **First person singular** ("I tested", "I found"). "We" only when describing the team, and the attribution must be clear.
2. **Verb + object + condition.** "I tested purchases with the service switched off" beats "Performed negative testing".
3. **Short sentences.** Average under 20 words. One idea per sentence.
4. **Name the risk in user terms first, the technique second.** "A tenant could pay and receive nothing. Decision table: service state × purchase path."
5. **Numbers only from a source** (CV, CSV) and only when approved (Q-1). Use "+" exactly as in the CV ("500+"), never round up.
6. **Labels are part of the voice:** "Anonymized", "Fictional project", "Illustrative", "Not run", "Proposed retest". Never hidden, never softened.
7. **No self-praise adjectives** (passionate, meticulous, detail-oriented, results-driven). Show it through the evidence.

### Banned or avoided phrases

Passionate about · excellence · cutting-edge · seamless · leverage / leveraging the power of AI · drive innovation · transform digital experiences · world-class · robust solutions · detail-oriented · results-driven · ninja / rockstar · "happy path" as a slogan · "beyond" as a slogan.

Arabic equivalents also avoided: شغوف · التميز · حلول مبتكرة · تجربة سلسة · الارتقاء · ريادي · أحدث التقنيات.

## 7. English and Arabic content strategy

1. **Arabic is written, not translated.** Each Arabic string is written to read naturally in Modern Standard Arabic; sentence order may differ from English.
2. **Register:** clear MSA, no dialect on the site. First person masculine.
3. **Technical terms:** keep in English where Arabic-speaking QA teams use them as-is (API, REST, Jira, Postman, DevTools, SaaS, ISTQB, Playwright). Use Arabic for concepts with established terms: اختبار انحداري، اختبار التكامل، القيم الحدية، جداول القرار، تقسيم فئات التكافؤ، الصلاحيات، التوطين.
4. **Identifiers and data** (TC-021, REQ-12, BUG-001, emails, phone, URLs) stay in Latin script and LTR inside Arabic text (`<bdi dir="ltr">`), as today.
5. **Digits:** Western digits (0–9) in both languages, as today, so figures match the CV and CSV.
6. **Punctuation:** Arabic comma (،), semicolon (؛) and question mark (؟) in Arabic text. No tatweel. No decorative quotation marks.
7. **Name:** "ابراهيم نهيا" (D-006).
8. **Length parity:** Arabic strings may be 10–25% longer; layouts in Phase 03 must allow for it.
9. **CSV test data stays in English** with the existing note.

## 8. Role of AI-related content

- AI is a **tool in Ibrahim's method**, not a selling point. It never appears in the hero.
- The full workflow (9 steps, guardrails) stays as `/lab/ai-workflow/` in the QA Lab.
- About → "How I work" gets one sentence: AI drafts, I decide, nothing is marked passed without evidence.
- If Q-2 confirms it, the concurrency test is described as "AI-assisted Playwright stress test", exactly as in the CV.
- No phrases like "AI-powered QA".

## 9. Photography

Ibrahim supplied a real portrait (D-010): 400×400 JPEG, dark grey studio background, black jacket, white shirt, glasses, natural expression. It fits the brief (simple background, authentic, confident and approachable). No retouching or generated imagery will be added.

| Rule | Value |
|---|---|
| Max display size | 200 CSS px square (sharp on 2× screens); up to 400 px only on 1× |
| Hero (desktop) | 160–200 px square, beside or above the headline |
| Hero (mobile) | 72–96 px, above the name line, so the hero stays within one screen |
| About | up to 200 px |
| Shape | Square with a small radius (≤ 8 px). No circle with glow, no ring, no shadow. |
| Treatment | Unedited colour. No filters, no duotone. The dark grey background works on both themes; in light theme it reads as a dark tile, which is acceptable. |
| Files | Keep the original JPEG; add a WebP copy. Width/height attributes set to avoid layout shift. |
| Alt text | Hero next to the visible name: empty `alt=""` (decorative, name is adjacent). About: "Portrait of Ibrahim Nahya" / "صورة ابراهيم نهيا". |
| Favicon / small marks | Keep the "IN" monogram for the favicon only. |

If a larger original becomes available later, the 200 px limit can be lifted.

## 10. Questions for Ibrahim

Answered 2026-12-17: Q-1 yes (show 500+ defect reports and 750+ tickets verified); Q-2 yes, done with Claude while learning Playwright; Q-3 open to all (Amman on-site, remote, relocation incl. GCC); Q-4 yes, add both as case studies in 05C; Q-5 pending (decision card).


| # | Question | Why it matters |
|---|---|---|
| Q-1 | May the site show these CV figures: 500+ bilingual defect reports, 750+ tickets verified, 95+ integration defects, 500+ test cases, and the print fix (30 → 5 minutes)? Which ones? | They are the strongest recruiter evidence; the site currently hides them on purpose. |
| Q-2 | Playwright: was the 20-concurrent-payments stress test done at work while you were still learning Playwright? | Resolves I-2. |
| Q-3 | Work preferences: is "Open to QA roles with GCC and remote teams" still accurate? Also on-site in Amman? Relocation? | Recruiter line in hero and Contact. |
| Q-4 | Do you want the print-hang issue and the concurrent-payments race condition as new anonymized case studies (Phase 05C)? | Two strong stories missing from the site. |
| Q-5 | Hero: approve H-B (recommended) or choose another option. | Final hero copy. |
