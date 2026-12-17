# Portfolio 3.0 · Information architecture and journeys (Phase 02)

_2026-12-17. Earlier IA: `docs/redesign/IA.md` (kept as history)._

## 1. Sitemap

```
/                     Home = About experience
 ├─ #about              01 Meet Ibrahim (hero + intro)
 ├─ #approach           02 My approach (interactive)
 ├─ #case-studies       03 Case Studies preview (S-01 interactive)
 ├─ #lab                04 QA Lab preview (DocuTrail mini-explorer)
 └─ #contact            05 Contact
/work/                Case Studies overview        (label changes, URL kept)
/work/<slug>/         Case study (5 now, 3 planned)
/lab/                 QA Lab landing
/lab/docutrail/…      DocuTrail overview, cases, requirements, reports, details (unchanged routes)
/lab/projects/<id>/   Supporting project pages     (new, optional, 07C)
/lab/ai-workflow/     Methodology                  (unchanged route)
/contact/             Contact (short)
/about/               → redirect to /#about        (retired page)
/ar/…                 Arabic mirror of every route
```

## 2. Routes: keep or change

| Route | Decision | Why |
|---|---|---|
| `/work/` and `/work/<slug>/` | **Keep the URLs**, rename the label to Case Studies / دراسات حالة | These URLs were set today and may already be shared; a second rename would chain redirects (`/stories/` → `/work/` → `/case-studies/`). The ambiguity the brief objects to is in the label, which changes. |
| `/about/` (EN, AR) | Retire; static redirect to `/#about` (`/ar/#about`) | Home is the About experience (brief §8.1). |
| `/about/#experience`, `#skills`, `#glance`, `#education`, `#certificates`, `#languages` | Redirect to `/#about`; the About intro carries a visible CV link | The content moves to the CV; old deep links land beside the CV link. |
| Old home anchors (`#experience`, `#skills`, `#hero-glance`, `#personal-projects`) | Re-point in `homeHashMap`: first three → `#about`, last → `/lab/#projects` | D-064 map updated, not removed. |
| `#work` on home | Alias to `#case-studies` | Old shared links. |
| `/lab/…`, `/lab/docutrail/…`, `/lab/ai-workflow/` | Keep | No reason to move. |
| `/contact/`, `/contact/#services` | Keep; `#services` becomes the freelance line anchor | |
| All 160 existing redirect pages | Keep | Tested in e2e. |

Redirects use the existing `postbuild.mjs` `redirects` list (static meta-refresh pages that keep query and hash) and the in-app `Redirect` alias. Every new redirect gets an e2e check.

## 3. Navigation

Desktop: `[Wordmark]  About · Case Studies · QA Lab        العربية   CV   [Contact]`

- Wordmark → `/`. No Home item.
- About → `/#about` (active on `/` while the visitor is in §01–§02; scroll-spy updates the indicator, `aria-current` only for the page).
- Case Studies → `/work/` (active on `/work/…`, `aria-current="true"` inside).
- QA Lab → `/lab/` (active on `/lab/…`).
- Language: "العربية" on English pages, "English" on Arabic pages, same page in the other language.
- CV: quiet text link "CV".
- Contact: the one filled action → `/contact/`.

Phone: `[Wordmark]   العربية  [Menu]`. The menu holds About, Case Studies, QA Lab, Contact (button) and CV. The language link moves out of the menu into the bar (reverses D-061) because the theme switch and the CV label leave the bar; to be measured at 320 px in 04A.

## 4. Homepage hierarchy

| # | Section | Job | Must contain | Target height (390 px) |
|---|---|---|---|---|
| 01 | Meet Ibrahim | Who he is in 5 seconds | Name, role, positioning line, portrait, 2–3 sentence intro, "See how I investigate" → §03, CV | ≤ 1 screen |
| 02 | My approach | How he thinks | Four-stage interactive strip with a real example per stage | ≤ 1.5 screens |
| 03 | Case Studies | Proof from real work | S-01 interactive toggle; 2 more as compact previews; "All case studies" | ≤ 2 screens |
| 04 | QA Lab | Proof of craft | DocuTrail mini-explorer; 2 supporting projects; "Enter the Lab" | ≤ 2 screens |
| 05 | Contact | Next step | Closing line, Email, LinkedIn, GitHub, CV, availability | ≤ 1 screen |

Target home length on a phone: about 7 screens (now 5.5 screens, but with no interaction; the new page trades a little length for interaction).

## 5. Case Studies vs QA Lab

| | Case Studies | QA Lab |
|---|---|---|
| Source | Paid work, anonymized | Personal, practice, fictional, illustrative |
| Label | "Anonymized professional work" | "Fictional project" / "Practice project" / "Illustrative" |
| Visual tone | Calm, story-led, one interactive explanation per case | More application-like: data, filters, code, reports |
| Accent use | Neutral surfaces | Lab gets its own secondary surface colour (Phase 03) |

## 6. Journeys

| Visitor | Goal | Path | Time |
|---|---|---|---|
| HR recruiter | Is he a fit? Can I contact him? | Home §01 (role, availability, CV) → maybe §03 headline → Contact or CV | 30–60 s |
| Technical hiring manager / QA lead | Does he think well about risk? | §01 → §02 approach → §03 S-01 toggle → case page, open test detail → QA Lab DocuTrail explorer | 3–8 min |
| Engineer | Can he work with my team? | Nav QA Lab → project code excerpts → GitHub; or a case study's investigation section | 2–5 min |
| Collaborator | What is he into? | §01 intro → §02 → Contact | 1–2 min |
| Freelance client | Can he test my product, in Arabic? | §01 → Contact page freelance line → Email | 1 min |

No journey forces dense technical content on the recruiter: everything technical is one level below a plain-language line.

## 7. Contact and CV

- Contact: home §05 and `/contact/`. Email is primary. No form (D-015).
- CV: header link on every page, hero link, contact section. File unchanged (`/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf`).

## 8. Content migration map

| From | To |
|---|---|
| Home hero proof list | CV (ISTQB as one line in §01) |
| Home About block | Removed; §01 intro + §02 |
| `/about/` intro | §01 intro (shortened) |
| `/about/` glance, experience, education, certificates, languages, skills | CV only (archived in git) |
| `/about/` How I work | §02 My approach |
| `/about/` portrait | §01 hero |
| Lab AI teaser | QA Lab Methodology block |
| Contact services (4) | One freelance line (if confirmed) |
| Case summary + Risk + My role | Merged "In short" |

## 9. Acceptance criteria

| Criterion | Status |
|---|---|
| About comes first | Passed |
| Visitors meet Ibrahim before dense technical content | Passed (§4, §6) |
| Case Studies and QA Lab are clearly differentiated | Passed (§5) |
| CV access is obvious | Passed (§7) |
| Navigation is concise | Passed (3 items + language + CV + Contact) |
| Existing important URLs are protected | Passed (§2; verified in Phase 11) |
