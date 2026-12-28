# Final acceptance (2026-12-28)

Reviewed version `d27f4cd`; corrections in pull request 13 (V3-R-25, V3-R-26).

**Released 2026-12-28 on Ibrahim's word:** candidate `5be4044`, deployed commit `22b7c2c`, with the same content. Live smoke test: 78 of 78 checks passed (26 pages in both themes, phone menu, hero, direct links, CV, not-found pages, a redirect, no JavaScript, and the served home file equal to the build).

## Findings

| Finding | Status |
|---|---|
| IR-04 hero layers, IR-05 phone hero, IR-06 phone menu, green ring | Closed |
| ID-EXT-10 covers | Closed: the existing covers stay |
| ID-EXT-11 design skills | Process note, nothing installed |
| FR-01 anonymity note, FR-11 AI introduction, FR-12 metadata | Closed. The owner confirmed the facts, below |
| FR-02 Arabic letters in Safari | Outstanding limitation: not checked on an iPhone. The font did not change |
| FR-03, FR-04, FR-05, FR-06, FR-07, FR-08, FR-09, FR-10, FR-13, FR-14, breadcrumb target | Closed |

## Professional facts, confirmed by Ibrahim on 2026-12-28 (V3-R-26)

1. Case studies are "selected professional investigations, anonymized to protect employer, product and customer identities".
2. AI assistants helped draft documentation and helped write a payment stress test. They did not run tests or decide results.
3. The certificate is ISTQB Certified Tester Foundation Level 4.0.1 (CTFL). Its number and scan are not published. The hero line says "ISTQB certified".
4. API testing with Postman was done at work too. The QA Lab says so in one sentence; its projects are personal practice.

## Checks by hand and by measurement

- Contrast: the 228 elements that axe could not judge were measured from the rendered page, with the text hidden, in both themes and languages at 1440 and 390 px. The lowest is 6.13:1; 4.5:1 is required. The title on the hero card was judged by eye.
- Keyboard: 316 focus stops on 26 pages at 390 px. Each one is visible and none sits under the header or the back-to-top button.
- Structure: each page has one main heading, no skipped level, one main area, the right language, and no control without a name. The names that a screen reader receives for the header and the hero were read in both languages.
- Forced colours: all text and controls remain. The small icon in the Menu button disappears, its word stays.
- Reflow: no sideways scrolling at 320 px, which equals 400% zoom of a 1280 px window.

These checks do not prove conformance with WCAG.

## Outstanding limitations

- Safari on an iPhone, including FR-02. A real Android phone. A person using VoiceOver, TalkBack or NVDA. Paper from a printer.
- When the base text size alone is raised above about 115% on a 390 px phone, the English header becomes wider than the screen (Arabic above about 130%). The live version behaves the same. Page zoom is not affected.
