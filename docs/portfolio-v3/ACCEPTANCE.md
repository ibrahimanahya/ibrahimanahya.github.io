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

- Contrast: the 228 elements that axe could not judge were measured from the rendered page, with the text hidden, in both themes and languages at 1440 and 390 px. The lowest is 6.13:1; 4.5:1 is required. The title on the hero card was judged by eye then, and is measured below.
- Keyboard: 316 focus stops on 26 pages at 390 px. Each one is visible and none sits under the header or the back-to-top button.
- Structure: each page has one main heading, no skipped level, one main area, the right language, and no control without a name. The names that a screen reader receives for the header and the hero were read in both languages.
- Forced colours: all text and controls remain. The small icon in the Menu button disappeared; fixed in V3-R-27.
- Reflow: no sideways scrolling at 320 px, which equals 400% zoom of a 1280 px window.

These checks do not prove conformance with WCAG.

## Outstanding limitations

- Safari on an iPhone, including FR-02. A real Android phone. A person using VoiceOver, TalkBack or NVDA. Paper from a printer.
- WebKitGTK, a Linux browser with a Safari-family engine, draws «يفعله فعلًا» higher than the rest of the line. It does so with every font tried, on a page with nothing else, for a run that ends in a joined lam-alef with tanween. The live version does the same. It is not evidence about Safari on an iPhone, so the Arabic type did not change.
- No screen reader, iPhone or Android phone was available to Claude. What a screen reader receives was read from the browser's accessibility tree only.

## Second round, 2026-12-28 (V3-R-27)

**Released 2026-12-28 on Ibrahim's word:** candidate `d6e7b6c`, deployed commit `7ec4f1f`, with the same content. Live smoke test: 86 of 86 checks passed, including the phone header and menu at 100 and 200% text.

These results are new and belong to the version with V3-R-27, not to the release above.

| Check | Result |
|---|---|
| Text at 115, 130, 150 and 200% of the browser setting, 26 pages, 320, 360, 390 and 768 px | 416 states, no sideways scroll, every header control inside the bar. The live version at 200% on 360 px pushes controls out of the bar on every page |
| Root font size overridden by a style sheet, 150 and 200%, 9 pages, both languages, 320 to 390 px | 108 states fit |
| Page zoom on a phone, which narrows the page to 180 to 280 px | 6 pages at 5 widths fit |
| Firefox with a 32 px default font | 32 states fit |
| WebKitGTK at 100 and 200%, 320, 360 and 390 px | 96 states fit |
| Title on the hero card ("Buy credits") | Lowest 13.74:1, 4.5:1 required, both themes and languages |
| Borders, icons and focus rings of controls at rest, hovered and focused, both themes | Lowest focus ring 3.26:1, 3:1 required. Every control has either a border or icon of 3:1 or a text label of 4.5:1 |
| Teal control on a phone | Reproduced on the live version with the theme button: the hover colour stays after a tap. It was not keyboard focus. Touch screens now ignore hover |
| Automated tests | 22 unit and 142 browser tests pass, 23 of them new. axe: 104 states, no violation |
| 12 pages at 1280, 768 and 360 px and normal text size | Compared by pixel with the live version, no difference outside the hero and the header |
