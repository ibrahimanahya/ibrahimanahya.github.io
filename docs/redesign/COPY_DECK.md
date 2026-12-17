# Copy deck (Phase 02 proposal)

Status: **Proposed, not approved.** Not wired into `src/` yet. Source codes: CV, SITE, CSV, IB (see CONTENT_STRATEGY §1).
**[Q-n]** = depends on a question in CONTENT_STRATEGY §10. Strings marked "unchanged" keep their current text.

## 1. Hero (home)

| Element | English | Arabic | Source |
|---|---|---|---|
| Name + role line (small, above headline) | Ibrahim Nahya · Software QA Engineer, Amman | ابراهيم نهيا · مهندس ضمان جودة البرمجيات، عمّان | SITE, IB |
| Headline — **chosen by Ibrahim in the 04A review (D-033), live** | Software QA for SaaS products in Arabic and English. | ضمان جودة لمنتجات SaaS بالعربية والإنجليزية. | IB |
| Headline (H-B) — approved in Phase 02, **replaced in 04A review** (too long on screen) | I test what happens when a payment goes through, a sync stops halfway, or a document ends up with the wrong owner. | أختبر ما يحدث عندما تمر عملية دفع، أو تتوقف مزامنة في منتصفها، أو ينتهي مستند عند المالك الخطأ. | SITE S-01, S-02, S-03 |
| Intro (live text since 04A names the employer, D-025, and drops the last clause, D-034) | I'm the only QA engineer at a B2B SaaS company. I test from the requirement to the release: APIs and integrations, payments, permissions between tenants, and how the product behaves in Arabic and English. | أعمل مهندس ضمان الجودة الوحيد في شركة برمجيات B2B. أختبر من المتطلب حتى الإطلاق: واجهات API والتكامل، والمدفوعات، والصلاحيات بين المستأجرين، وسلوك المنتج بالعربية والإنجليزية. | CV, SITE E-01 |
| Credibility line (without figures) | ISTQB CTFL 4.0.1 · Sole QA since Jul 2026 · Arabic (native) and English | ISTQB CTFL 4.0.1 · مهندس الجودة الوحيد منذ تموز 2026 · العربية (اللغة الأم) والإنجليزية | SITE, CV |
| Credibility line (with figures) — **approved by Ibrahim (Q-1)** | ISTQB CTFL 4.0.1 · 500+ bilingual defect reports · 750+ tickets verified | ISTQB CTFL 4.0.1 · أكثر من 500 تقرير خلل ثنائي اللغة · أكثر من 750 تذكرة تحققت منها | CV |
| Availability (Q-3 answered) | Open to QA roles in Amman, remote, or with relocation, including the GCC. | متاح لوظائف ضمان الجودة في عمّان، أو عن بُعد، أو مع الانتقال إلى بلد آخر، بما في ذلك دول الخليج. | IB |
| Primary CTA | View selected work | شاهد أعمالًا مختارة | — |
| Secondary CTA | Download CV (PDF) | تحميل السيرة الذاتية (PDF) | — |

Alternative headlines (if H-B is not chosen):

| ID | English | Arabic |
|---|---|---|
| H-A | I test software beyond the happy path. | أختبر البرمجيات أبعد من المسار المثالي. |
| H-C | I look for the bugs that cost money, break integrations, or confuse Arabic users. | أبحث عن الأخطاء التي تكلّف مالًا، أو تكسر التكامل بين الأنظمة، أو تُربك المستخدم العربي. |
| H-D | Quality for the parts of a product that are expensive to get wrong. | جودة للأجزاء التي يكلّف الخطأ فيها كثيرًا. |
| H-E | Payments, integrations, permissions, Arabic and English: I test where things break. | المدفوعات، التكامل، الصلاحيات، العربية والإنجليزية: أختبر حيث تتعطل الأشياء. |

## 2. Global

| Element | English | Arabic | Note |
|---|---|---|---|
| Nav | Work · QA Lab · About · Contact | الأعمال · مختبر الجودة · عني · التواصل | IA §4 |
| CV link | CV (PDF) | السيرة الذاتية (PDF) | |
| Language link (visible text = accessible name) | عربي | English | Fixes A-1 |
| Theme control label | Theme | المظهر | unchanged options |
| Footer line 1 — **live (04C)** | Ibrahim Nahya · Software QA Engineer · Amman, Jordan | ابراهيم نهيا · مهندس ضمان جودة البرمجيات · عمّان، الأردن | |
| Footer line 2 (replaces developer note) — **live (04C)** | Professional stories are anonymized. DocuTrail is a fictional project. | القصص المهنية مُجهَّلة، وDocuTrail مشروع وهمي. | Keeps honesty visible site-wide |

## 3. Home sections

| Element | English | Arabic | Source |
|---|---|---|---|
| Selected work: heading — **live (04B)** | Selected work | أعمال مختارة | |
| Selected work: intro — **live (04B)** | Three problems from my current job. Names, products and internal figures are removed. | ثلاث مشكلات من عملي الحالي، بعد حذف الأسماء والمنتجات والأرقام الداخلية. | SITE S-06 |
| Teaser S-01 — **live (04B)**, title and text shown separately | **Payment taken for a disabled service.** A tenant could pay for credits of a switched-off service and receive nothing. I found it, reported it, and planned the retest. | **دفع مقابل خدمة موقوفة.** كان يمكن للمستأجر أن يدفع ثمن رصيد لخدمة موقوفة دون أن يحصل على شيء. اكتشفت المشكلة وأبلغت عنها وخططت لإعادة الاختبار. | SITE S-01 |
| Teaser S-02 — **live (04B)** | **Bulk splitting and document ownership.** In large uploads, a page could stay attached to the wrong person's group. Boundary tests at the group limit exposed it. | **التقسيم التلقائي وملكية المستندات.** في الرفع المجمّع الكبير، قد تبقى صفحة مرتبطة بمجموعة الشخص الخطأ. كشفتها اختبارات القيم الحدية عند حد المجموعة. | SITE S-02 |
| Teaser S-03 — **live (04B)** | **Partial external synchronization.** The platform and an external system disagreed about the same record. I modelled each record as a state machine and retested the fixes. | **مزامنة خارجية ناقصة.** اختلفت المنصة ونظام خارجي حول السجل نفسه. نمذجت كل سجل كآلة حالات، وأعدت اختبار الإصلاحات. | SITE S-03 |
| Link | All 5 case studies | كل دراسات الحالة الخمس | Waits for the `/work/` page (05A). Until then the two rows below are used. |
| Per-case link — **new, live (04B)** | Read the case study | اقرأ دراسة الحالة | Screen readers also hear the case title |
| Other case studies — **new, live (04B)** | More case studies (links to S-04 and S-05 with their area line) | دراسات حالة أخرى | |
| Diagram note — **new, live (04B)** | Each diagram is simplified from its case study. | كل رسم مبسّط من دراسة الحالة الخاصة به. | D-035 |
| Diagram text — **new, live (04B)** | See `diagram` beside each featured story in `src/data/portfolio.ts` (titles, table rows, boundary points, states, failure notes) | Same place, Arabic | Only facts from each case study; no figures (D-035) |
| QA Lab preview: heading — **live (04B, 04C)** | QA Lab | مختبر الجودة | |
| QA Lab preview: intro — **live (04B, 04C)** | Work I did outside my job: a full test design for a fictional product, and practice automation and API projects on GitHub. | أعمال أنجزتها خارج وظيفتي: تصميم اختبارات كامل لمنتج وهمي، ومشاريع تدريبية في الأتمتة واختبار API على GitHub. | SITE G, D |
| DocuTrail line — **live (04C)**, label shown as a marker and counts read from the CSV | DocuTrail · Fictional project · 52 test cases designed, 0 executed | DocuTrail · مشروع وهمي · 52 حالة اختبار مصممة، 0 منفذة | CSV |
| About preview — **live (04C)** | I moved into software testing from a sports management degree, trained as a QA trainee, earned the ISTQB Foundation certificate, and now own QA alone at a SaaS company. | انتقلت إلى اختبار البرمجيات بعد دراسة الإدارة الرياضية، وتدربت كمتدرب ضمان جودة، وحصلت على شهادة ISTQB التأسيسية، وأتولى الآن ضمان الجودة وحدي في شركة SaaS. | SITE E-01…E-04 |
| About preview link — **live (04C)** | More about me | المزيد عني | |
| Contact block heading — **live (04C)** | Let's talk | لنتحدث | |
| Contact block intro — **live (04C)** | Email is the fastest way to reach me. I reply in Arabic or English. | البريد الإلكتروني أسرع طريقة للتواصل معي. أرد بالعربية أو الإنجليزية. | SITE K-02 |
| Freelance line — **live (04C)** | Need testing for your product? See what I can do for your team. | تحتاج اختبارًا لمنتجك؟ اطّلع على ما أستطيع تقديمه لفريقك. | links to `/contact/#services` |

## 4. Work page `/work/`

| Element | English | Arabic |
|---|---|---|
| Heading | Work | الأعمال |
| Intro | Real problems from my current job as the only QA engineer at a B2B SaaS company. Each one shows the risk, how I tested it, what I found, and what is still open. | مشكلات حقيقية من عملي الحالي كمهندس ضمان الجودة الوحيد في شركة برمجيات B2B. تعرض كل منها الخطر، وكيف اختبرته، وما وجدته، وما بقي مفتوحًا. |
| Anonymization note | Anonymized: no employer, product or customer names, and no internal figures. | مُجهَّلة: بلا أسماء جهة العمل أو المنتجات أو العملاء، وبلا أرقام داخلية. |

## 5. Case study summaries (top of each case study, 3 lines)

Outcome lines state only what the stories already say.

| Story | Problem | My role | Outcome status |
|---|---|---|---|
| S-01 EN | A tenant could pay for credits of a disabled service and receive nothing. | I found it, built the negative scenario from the acceptance criteria, ran it on staging, and reported it. | Reported as one defect; retest planned, not yet claimed as done. |
| S-01 AR | قد يدفع المستأجر ثمن رصيد لخدمة موقوفة دون أن يحصل على شيء. | اكتشفت المشكلة، وبنيت السيناريو السلبي من معايير القبول، ونفذته على بيئة الاختبار، وأبلغت عنه. | أُبلغ عنه كخلل واحد؛ إعادة الاختبار مخطط لها ولا يُدَّعى أنها نُفذت. |
| S-02 EN | Pages could end up in the wrong owner's group, and some failures had no clear status. | I found the splitting and ownership issues with boundary and bulk tests, and reported each as its own defect. | Developer confirmed a backend cause from my evidence; retest proposed. |
| S-02 AR | قد تنتهي صفحات في مجموعة المالك الخطأ، وبعض الإخفاقات بلا حالة واضحة. | اكتشفت مشكلتَي التقسيم والملكية باختبارات الحدود والرفع المجمّع، وأبلغت عن كل منهما كخلل مستقل. | أكد المطوّر أن السبب في الخادم بناءً على أدلتي؛ إعادة الاختبار مقترحة. |
| S-03 EN | The platform and an external system could disagree about a record. | I tested and retested integration flows on staging, checked production through the UI, and wrote the defect reports. | One fix retested: partly fixed, the remaining failure reported. Other retests proposed. |
| S-03 AR | قد تختلف المنصة ونظام خارجي حول السجل نفسه. | اختبرت مسارات التكامل وأعدت اختبارها على بيئة الاختبار، وتحققت من الإنتاج عبر الواجهة، وكتبت تقارير الأخطاء. | أُعيد اختبار إصلاح واحد: نجح جزئيًا وأُبلغ عن الجزء المتبقي. وإعادات الاختبار الأخرى مقترحة. |
| S-04 EN | Duplicate identifiers across tenants and silently changed values. | I set up two test tenants and reported frontend and backend parts as separate defects. | Reported; retest proposed. |
| S-04 AR | معرّفات مكررة بين المستأجرين وقيم تتغير بصمت. | أعددت مستأجرَين للاختبار، وأبلغت عن أجزاء الواجهة والخادم كأخطاء منفصلة. | أُبلغ عنها؛ إعادة الاختبار مقترحة. |
| S-05 EN | Wrong name fields and half-translated screens lead to rejections and manual fixes. | I found the name parsing issues and checked every screen and report in both languages. | Reported; retest proposed. |
| S-05 AR | حقول أسماء خاطئة وشاشات مترجمة جزئيًا تؤدي إلى الرفض وتصحيحات يدوية. | اكتشفت مشكلات تقسيم الأسماء، وفحصت كل شاشة وتقرير باللغتين. | أُبلغ عنها؛ إعادة الاختبار مقترحة. |

Story titles: unchanged (they already name problems, as the brief asks).

## 6. QA Lab `/lab/` and DocuTrail

| Element | English | Arabic | Source |
|---|---|---|---|
| Heading | QA Lab | مختبر الجودة | |
| Intro | Everything here was done outside paid work. Each item says what it is: a fictional project, a practice project, or an illustrative example. | كل ما هنا أُنجز خارج العمل المدفوع. ويوضح كل عنصر طبيعته: مشروع وهمي، أو مشروع تدريبي، أو مثال توضيحي. | |
| DocuTrail intro | A fictional document-processing SaaS that I specified so I could show my full test design process: risks, requirements, 52 test cases, traceability and example bug reports. | منصة SaaS وهمية لمعالجة المستندات، وضعت مواصفاتها لأعرض طريقتي الكاملة في تصميم الاختبارات: المخاطر، والمتطلبات، و52 حالة اختبار، والتتبع، وتقارير أخطاء نموذجية. | SITE D-01, CSV |
| DocuTrail limits (always visible) | There is no running application. No test was executed, so there is no pass rate. Data is synthetic. | لا يوجد تطبيق فعلي. لم يُنفَّذ أي اختبار، لذلك لا توجد نسبة نجاح. البيانات مصطنعة. | unchanged meaning |
| Practice projects heading | Practice projects | مشاريع تدريبية | |
| Practice projects intro | Automation and API projects I built to learn, against public practice sites. | مشاريع أتمتة واختبار API بنيتها للتعلم، على مواقع تدريبية عامة. | SITE G |
| AI teaser | How I use AI in QA: the assistant drafts, I decide, and nothing is marked passed without evidence. | كيف أستخدم الذكاء الاصطناعي في الاختبار: المساعد يصوغ، وأنا أقرر، ولا تُعلَّم أي حالة ناجحة دون دليل. | SITE AI-01 |

## 7. About `/about/`

| Element | English | Arabic | Source |
|---|---|---|---|
| Intro paragraph 1 | I'm a Software QA Engineer in Amman. I studied sports management, then moved into software testing: a QA trainee role, the ISTQB Foundation certificate, and since July 2026 my first full-time QA job. | أنا مهندس ضمان جودة برمجيات في عمّان. درست الإدارة الرياضية ثم انتقلت إلى اختبار البرمجيات: تدريب في ضمان الجودة، ثم شهادة ISTQB التأسيسية، ومنذ تموز 2026 أول وظيفة بدوام كامل في ضمان الجودة. | SITE E-01…E-04 |
| Intro paragraph 2 (reworded gov line, D-009) | I'm the only QA engineer there, across a B2B SaaS platform, a messaging and marketing platform, and the company website. I owned the integration testing with an external government platform: individual and group registration, invoice and status sync, and data consistency between the two systems. | أنا مهندس ضمان الجودة الوحيد هناك، عبر منصة SaaS للشركات، ومنصة للرسائل والتسويق، وموقع الشركة. وتوليت اختبار التكامل مع منصة حكومية خارجية: التسجيل الفردي والجماعي، ومزامنة الفواتير والحالات، واتساق البيانات بين النظامين. | CV |
| How I work | I start from what could hurt a customer, design tests from the requirement, and keep "found", "fixed" and "verified" separate. AI helps me draft; I decide and I verify. | أبدأ مما قد يضر العميل، وأصمم الاختبارات من المتطلب، وأفصل دائمًا بين "اكتُشف" و"أُصلح" و"تم التحقق منه". يساعدني الذكاء الاصطناعي في الصياغة، والقرار والتحقق لي. | SITE AI-01, stories |
| Glance tools (fix I-1) | Jira, Postman, Chrome DevTools | Jira، Postman، Chrome DevTools | SITE E-06 |
| Practice tools line | Practice projects: Selenium WebDriver, Java, TestNG, Maven, Newman, Jenkins | مشاريع تدريبية: Selenium WebDriver، Java، TestNG، Maven، Newman، Jenkins | SITE G, CV |
| Playwright line (Q-2 answered) | Playwright: learning; used at work, with Claude's help, for a concurrent-payments stress test | Playwright: أتعلمه حاليًا، واستخدمته في العمل بمساعدة Claude لاختبار ضغط على مدفوعات متزامنة | IB, CV |

Experience bullets, education, certificates, languages: unchanged text for now; layout changes in 07A. Additional CV bullets (figures, payments, print issue) wait for Q-1 and Q-4.

## 8. Contact `/contact/`

| Element | English | Arabic |
|---|---|---|
| Heading | Contact | التواصل |
| Hiring block heading — **live on the holding page (04C)** | Hiring for a QA role | توظيف لوظيفة ضمان جودة |
| Hiring block text | Email or LinkedIn works best. My CV is a one-page PDF (verified: 1 page). | البريد الإلكتروني أو لينكدإن هما الأفضل. سيرتي الذاتية ملف PDF من صفحة واحدة. |
| Services heading | Testing for your product | اختبار منتجك |
| Services intro | For startups and product teams that need a careful second look before a release. | للشركات الناشئة وفرق المنتجات التي تحتاج مراجعة دقيقة قبل الإطلاق. (unchanged) |
| Services list | Unchanged (4 services, K-01). | Unchanged. |
| How to start | Send me a short message: what the product does, what is about to change, and your deadline. Email or WhatsApp. | أرسل لي رسالة قصيرة: ماذا يفعل المنتج، وما الذي سيتغير قريبًا، وما موعدك النهائي. عبر البريد الإلكتروني أو واتساب. |


## 9. Labels (unchanged, used everywhere)

Anonymized professional work · Fictional project · Practice project (new) · Illustrative · Template · Not Run · Proposed retest ("Planned steps, not claimed as completed").
Arabic: عمل مهني مُجهَّل · مشروع وهمي · مشروع تدريبي · توضيحي · قالب · لم يُنفَّذ · إعادة اختبار مقترحة.

## Strings added in Phase 04C (not in the Phase 02 deck; written by Claude, Ibrahim may revise)

| Element | English | Arabic |
|---|---|---|
| DocuTrail link (IA §5 CTA) | Open DocuTrail | افتح DocuTrail |
| Contact button (IA §5 CTA) | Email me | راسلني بالبريد |
| About facts | Now · Before · Certificate | الآن · قبل ذلك · الشهادة |
| DocuTrail counts | test cases designed · executed | حالة اختبار مصممة · منفذة |
| Practice heading and label (from §6 and §9) | Practice projects · Practice project | مشاريع تدريبية · مشروع تدريبي |
| `/about/` description | Experience, education, certificates, languages and skills of Ibrahim Nahya, Software QA Engineer in Amman. | خبرة ابراهيم نهيا، مهندس ضمان جودة البرمجيات في عمّان، وتعليمه وشهاداته ولغاته ومهاراته. |
| `/contact/` description | How to reach Ibrahim Nahya for QA roles or freelance testing: email, LinkedIn, WhatsApp and phone. | طرق التواصل مع ابراهيم نهيا لوظائف ضمان الجودة أو الاختبار المستقل: البريد الإلكتروني ولينكدإن وواتساب والهاتف. |
| Footer landmark names | Site · Contact links | الموقع · روابط التواصل |

## Strings added in Phases 05A–09 (2026-12-17)

Compared with the end of Phase 04C: 70 strings added or changed in `src/data/portfolio.ts`, none removed.

### Written by Claude (27; not in the Phase 02 deck, Ibrahim may revise)

| Key | English | Arabic |
|---|---|---|
| `caseStudy.youAreHere` | You are here | أنت هنا |
| `caseStudy.summary` | Summary | الملخص |
| `caseStudy.outcome` | Outcome so far | النتيجة حتى الآن |
| `caseStudy.next` | Next case study | دراسة الحالة التالية |
| `caseStudy.all` | All case studies | كل دراسات الحالة |
| `caseStudy.contact` | Hiring for a QA role? Email me: | تبحث عن مهندس ضمان جودة؟ راسلني: |
| `caseStudy.moved` | This page moved to | نُقلت هذه الصفحة إلى |
| `docutrailText.inside.title` | Inside the project | داخل المشروع |
| `docutrailText.inside.cases` | All {n} test cases, with search and filters by module, category and priority. | كل حالات الاختبار ({n})، مع البحث والتصفية حسب الوحدة والفئة والأولوية. |
| `docutrailText.inside.requirements` | {n} requirements, each with the cases that cover it. | {n} متطلبًا، ولكل منها الحالات التي تغطيه. |
| `docutrailText.inside.reports` | {n} example bug reports, the bug report template and the test summary template. | {n} تقارير أخطاء نموذجية، وقالب تقرير الخطأ، وقالب ملخص الاختبار. |
| `docutrailText.statsTitle` | In numbers | بالأرقام |
| `docutrailText.sample.title` | A sample test case | نموذج حالة اختبار |
| `docutrailText.sample.open` | Open the full case | افتح الحالة كاملة |
| `docutrailText.meta.cases` | Search and filter the 52 designed test cases of DocuTrail, a fictional project. None was executed. | ابحث وصفِّ حالات الاختبار الـ52 المصممة لمشروع DocuTrail الوهمي. لم يُنفَّذ أي منها. |
| `docutrailText.meta.caseDetail` | A designed test case from DocuTrail, a fictional project. Not executed. | حالة اختبار مصممة من مشروع DocuTrail الوهمي. لم تُنفَّذ. |
| `docutrailText.meta.requirementDetail` | A requirement from DocuTrail, a fictional project, with the test cases designed for it. | متطلب من مشروع DocuTrail الوهمي مع حالات الاختبار المصممة له. |
| `docutrailText.meta.reportDetail` | An illustrative bug report written for DocuTrail, a fictional project. Not from a real test run. | تقرير خطأ توضيحي كُتب لمشروع DocuTrail الوهمي، وليس من تنفيذ حقيقي. |
| `pages.work.description` | Five anonymized case studies from my work as a QA engineer: billing, bulk processing, integrations, tenant data and localization. | خمس دراسات حالة مُجهَّلة من عملي كمهندس ضمان جودة: الفوترة، والمعالجة المجمّعة، والتكامل، وبيانات المستأجرين، والتوطين. |
| `pages.lab.description` | Work Ibrahim Nahya did outside paid work: DocuTrail, a fictional test design project, practice automation and API projects, and how he uses AI in QA. | أعمال أنجزها ابراهيم نهيا خارج العمل المدفوع: DocuTrail، مشروع وهمي لتصميم الاختبارات، ومشاريع تدريبية في الأتمتة واختبار API، وطريقته في استخدام الذكاء الاصطناعي في الاختبار. |
| `pages.lab.homeLink` | See the whole QA Lab | اطّلع على مختبر الجودة كاملًا |
| `pages.about.cvNote` | One page, PDF. | صفحة واحدة، بصيغة PDF. |
| `pages.contact.hiringText` | Email or LinkedIn works best. My CV is a one-page PDF. | البريد الإلكتروني أو لينكدإن هما الأفضل. سيرتي الذاتية ملف PDF من صفحة واحدة. |
| `pages.contact.examples` | Examples of how I test: | أمثلة على طريقتي في الاختبار: |
| `skillGroups[core].evidence[1].label` | DocuTrail test design | تصميم اختبارات DocuTrail |
| `skillGroups[training].evidence[0].label` | Practice projects in the QA Lab | المشاريع التدريبية في مختبر الجودة |
| `skillsText.seeIt` | Where to see it: | أين تراها: |

### Taken from this deck (43)

`caseStudy.problem`, `caseStudy.role`, `pages.work.title`, `pages.work.intro`, `pages.work.anonNote`, `pages.work.listLabel`, `pages.lab.title`, `pages.lab.intro`, `pages.lab.docutrailIntro`, `pages.lab.docutrailLimits`, `pages.lab.practiceIntro`, `pages.lab.aiTeaser`, `pages.lab.onGithub`, `pages.about.intro[0]`, `pages.about.intro[1]`, `pages.about.howTitle`, `pages.about.how`, `pages.about.cvTitle`, `pages.contact.servicesTitle`, `pages.contact.startTitle`, `pages.contact.start`, `sections.selectedWork.all`, `skillGroups[core].evidence[0].label`, `skillGroups[learning].detail`, `skillGroups[ai].evidence[0].label`, `stories[payment-disabled-service].summary.problem`, `stories[payment-disabled-service].summary.role`, `stories[payment-disabled-service].summary.outcome`, `stories[bulk-splitting-ownership].summary.problem`, `stories[bulk-splitting-ownership].summary.role`, `stories[bulk-splitting-ownership].summary.outcome`, `stories[partial-external-sync].summary.problem`, `stories[partial-external-sync].summary.role`, `stories[partial-external-sync].summary.outcome`, `stories[tenant-validation].summary.problem`, `stories[tenant-validation].summary.role`, `stories[tenant-validation].summary.outcome`, `stories[localization-name-parsing].summary.problem`, `stories[localization-name-parsing].summary.role`, `stories[localization-name-parsing].summary.outcome`, `ui.glance.toolsValue`, `ui.glance.practice`, `ui.glance.practiceValue`.

`ui.glance.toolsValue` changed to "Jira, Postman, Chrome DevTools" in 07A (D-058).
