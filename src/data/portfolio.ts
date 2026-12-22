/**
 * Single source of truth for the portfolio's editorial content.
 *
 * - Every visible string has an English and an Arabic version.
 * - Asset paths, visibility switches and future projects live here.
 * - DocuTrail numbers are NOT typed here: they are derived from the CSV files
 *   in src/data/docutrail.ts.
 *
 * Public boundary: no partner, product or customer names, no production
 * figures, no internal rules, endpoints or ticket keys. Professional stories
 * are anonymized and generalized. See docs/CONTENT-GUIDE.ar.md.
 * Exceptions approved by Ibrahim (docs/redesign/DECISIONS.md):
 * - D-025: the current employer is named in the hero and in experience only,
 *   never inside a professional story.
 * - Q-1 (Phase 02): two personal work-volume figures from the CV (500+ defect
 *   reports, 750+ tickets verified), shown in the hero.
 */

export type Lang = 'en' | 'ar';
export interface L {
  en: string;
  ar: string;
}
const l = (en: string, ar: string): L => ({ en, ar });

/* ------------------------------------------------------------------ */
/* Site, assets and visibility                                         */
/* ------------------------------------------------------------------ */

export const site = {
  url: 'https://ibrahimanahya.github.io',
  name: l('Ibrahim Nahya', 'ابراهيم نهيا'),
  role: l('Software QA Engineer', 'مهندس ضمان جودة البرمجيات'),
  location: l('Amman, Jordan', 'عمّان، الأردن'),
  certification: l('ISTQB Certified', 'حاصل على شهادة ISTQB'),
  headline: l('Software QA Engineer · API & Integration Testing', 'مهندس ضمان جودة البرمجيات · اختبار API والتكامل'),
  summary: l(
    'ISTQB-certified Software QA Engineer experienced in REST API testing, system integration and release validation for multi-tenant B2B SaaS. Led QA for an integration with an external government platform.',
    'مهندس ضمان جودة برمجيات حاصل على شهادة ISTQB، بخبرة في اختبار REST API وتكامل الأنظمة والتحقق من جاهزية الإصدارات لمنصات SaaS متعددة المستأجرين. قدت ضمان الجودة لمشروع تكامل مع منصة حكومية خارجية.',
  ),
  description: l(
    'Software QA Engineer in Amman, Jordan. Manual functional, regression, integration, permissions and Arabic/English localization testing for multi-tenant B2B SaaS.',
    'مهندس ضمان جودة برمجيات في عمّان، الأردن. اختبار يدوي وظيفي وانحداري وتكاملي واختبار صلاحيات وتوطين عربي/إنجليزي لمنصات SaaS متعددة المستأجرين.',
  ),
};

export const assets = {
  /** Supplied by Ibrahim (400 × 400). Shown next to his name, so the alt text is empty. */
  portrait: {
    webp: '/images/portrait.webp',
    jpg: '/images/portrait.jpg',
    size: 400,
  } as { webp: string; jpg: string; size: number } | null,
  favicon: '/favicon.svg',
  ogImage: '/og-image.png',
  cv: {
    path: '/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf',
    fileName: 'Ibrahim-Nahya-QA-Engineer-CV.pdf',
  },
  workbook: {
    path: '/downloads/DocuTrail-QA-Classic.xlsx',
    fileName: 'DocuTrail-QA-Classic.xlsx',
  },
};

export const visibility = {
  /** Public CV PDF: generated from approved content, text verified (scripts/build_cv_pdf.py). */
  cvDownload: true,
  /** Ibrahim approved the two CV figures in Phase 02 (Q-1). Off hides them from the hero. */
  personalMetrics: true,
  education: true,
  certificates: true,
  services: true,
  /** Personal GitHub projects (links supplied by Ibrahim). */
  futureProjects: true,
};

export const contact = {
  email: 'ibrahim.anahya@gmail.com',
  phoneDisplay: '+962 78 033 7075',
  links: [
    { id: 'email', label: l('Email', 'البريد الإلكتروني'), href: 'mailto:ibrahim.anahya@gmail.com', value: 'ibrahim.anahya@gmail.com' },
    { id: 'linkedin', label: l('LinkedIn', 'لينكدإن'), href: 'https://www.linkedin.com/in/ibrahim-nahya/', value: 'in/ibrahim-nahya' },
    { id: 'github', label: l('GitHub', 'غيت هب'), href: 'https://github.com/ibrahimanahya', value: 'ibrahimanahya' },
    { id: 'whatsapp', label: l('WhatsApp', 'واتساب'), href: 'https://wa.me/962780337075', value: '+962 78 033 7075' },
    { id: 'phone', label: l('Phone', 'الهاتف'), href: 'tel:+962780337075', value: '+962 78 033 7075' },
  ],
};

export interface Project {
  id: string;
  title: L;
  summary: L;
  tools: string[];
  href: string | null;
  /** Shown only when visible is true and href is a real, supplied link. */
  visible: boolean;
  /** A short excerpt copied verbatim from the public repository (never written for the site). */
  excerpt?: { file: string; lang: string; code: string; note: L };
}

/** Personal practice projects on GitHub. Not production work. */
export const futureProjects: Project[] = [
  {
    id: 'automationexercise-pom',
    title: l('AutomationExercise POM framework', 'إطار أتمتة AutomationExercise بنمط POM'),
    summary: l(
      'Selenium WebDriver framework for a public practice site: signup, login, logout and account deletion, with explicit waits, soft assertions, screenshots and Extent Reports.',
      'إطار أتمتة بـ Selenium WebDriver لموقع تدريبي عام: التسجيل وتسجيل الدخول والخروج وحذف الحساب، مع انتظار صريح وتأكيدات مرنة ولقطات شاشة وتقارير Extent.',
    ),
    tools: ['Java', 'Selenium WebDriver', 'TestNG', 'Maven', 'Page Object Model'],
    href: 'https://github.com/ibrahimanahya/AutomationExercise-POM-Framework',
    visible: true,
    excerpt: {
      file: 'src/pages/LoginPage.java',
      lang: 'Java',
      code: `By EmailAddress = By.cssSelector("input[data-qa='login-email']");
By LoginButton = By.cssSelector("button[data-qa='login-button']");

public void clickLoginButton() {
    click(LoginButton);
}`,
      note: l(
        'Locators live in the page object, so a changed selector is fixed in one place, not in every test.',
        'المحددات داخل كائن الصفحة، فإذا تغيّر محدد يُصلَح في مكان واحد وليس في كل اختبار.',
      ),
    },
  },
  {
    id: 'selenium-testng',
    title: l('Selenium and TestNG practice project', 'مشروع تدريبي بـ Selenium وTestNG'),
    summary: l(
      'Registration and login tests with reusable base classes, TestNG assertions and screenshots during runs.',
      'اختبارات التسجيل وتسجيل الدخول مع أصناف أساسية قابلة لإعادة الاستخدام وتأكيدات TestNG ولقطات شاشة أثناء التشغيل.',
    ),
    tools: ['Java', 'Selenium WebDriver', 'TestNG', 'Maven', 'Page Object Model'],
    href: 'https://github.com/ibrahimanahya/QA-Automation-Selenium-Testng',
    visible: true,
  },
  {
    id: 'postman-api',
    title: l('Postman API testing project', 'مشروع اختبار API باستخدام Postman'),
    summary: l(
      'A login API collection with request chaining and environment variables, run with Newman, built in Jenkins with an HTML report and a Slack notification.',
      'مجموعة طلبات لواجهة تسجيل الدخول مع ربط الطلبات ومتغيرات البيئة، تُشغَّل بـ Newman وتُبنى في Jenkins مع تقرير HTML وإشعار Slack.',
    ),
    tools: ['Postman', 'Newman', 'Jenkins', 'Slack'],
    href: 'https://github.com/ibrahimanahya/Postman-API-Testing-Automation',
    visible: true,
    excerpt: {
      file: 'Login-collection.json · Login › Tests',
      lang: 'JavaScript',
      code: `var jsondata = pm.response.json();
var token = jsondata.accessToken;
pm.environment.set("token", token);

pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});`,
      note: l(
        'The login response hands its token to the next requests, so the collection runs as one chain in Newman and Jenkins.',
        'استجابة تسجيل الدخول تمرّر الرمز للطلبات التالية، فتعمل المجموعة كسلسلة واحدة في Newman وJenkins.',
      ),
    },
  },
  {
    id: 'bug-reports',
    title: l('Manual bug report practice', 'تدريب على كتابة تقارير الأخطاء'),
    summary: l(
      'Sample bug reports from manual testing practice on a public chat feature: steps, expected and actual results, severity and priority.',
      'تقارير أخطاء نموذجية من تدريب على الاختبار اليدوي لميزة دردشة عامة: الخطوات، النتائج المتوقعة والفعلية، الخطورة والأولوية.',
    ),
    tools: ['Excel'],
    href: 'https://github.com/ibrahimanahya/QA-Bug-Reports',
    visible: true,
  },
];

/* ------------------------------------------------------------------ */
/* Interface strings                                                   */
/* ------------------------------------------------------------------ */

export const ui = {
  skip: l('Skip to content', 'تخطَّ إلى المحتوى'),
  toTop: l('Back to top', 'العودة إلى الأعلى'),
  nav: {
    work: l('Case Studies', 'دراسات حالة'),
    lab: l('QA Lab', 'مختبر الجودة'),
    about: l('About', 'عني'),
    contact: l('Contact', 'تواصل معي'),
    cv: l('CV', 'السيرة الذاتية'),
    menu: l('Menu', 'القائمة'),
    primary: l('Main navigation', 'التنقل الرئيسي'),
  },
  lang: {
    /** Refinement R2: a round button shows the current language; its name says the action. */
    current: l('EN', 'AR'),
    action: l('Switch to Arabic', 'التبديل إلى الإنجليزية'),
    /** Old text link label, kept for the footer-less fallback in tests and redirects. */
    switchTo: l('العربية', 'English'),
  },
  /** Button on the home DocuTrail block (unchanged until Phase 04B). */
  viewQaWork: l('View QA Work', 'شاهد أعمال الاختبار'),
  /** Home hero: copy approved in Phase 02 (COPY_DECK §1); headline chosen by Ibrahim in the 04A review (D-033); employer per D-025. */
  hero: {
    role: l('Software QA Engineer · Amman, Jordan', 'مهندس ضمان جودة البرمجيات · عمّان، الأردن'),
    /**
     * Refinement R2 headline (option D in PORTFOLIO_V3_REFINEMENT_PLAN §3): the whole job, intended
     * and actual behaviour. Replaces "slightly wrong" (owner decision 9). `mark` is the accent.
     */
    headline: {
      before: l('I test what software should do, and what it ', 'أختبر ما يجب أن يفعله البرنامج، وما '),
      mark: l('actually does', 'يفعله فعلًا'),
      after: l('.', '.'),
    },
    ownLine: l(
      'I aim to find defects and risks early, and to give every release decision clear evidence.',
      'هدفي أن أكتشف الأخطاء والمخاطر مبكرًا، وأن أقدّم لكل قرار إطلاق دليلًا واضحًا.',
    ),
    investigate: l('See how I test', 'شاهد كيف أختبر'),
    contactMe: l('Contact me', 'تواصل معي'),
    status: l('Available · on-site, hybrid or remote', 'متاح · حضوري أو هجين أو عن بُعد'),
    cvPdf: l('CV (PDF)', 'السيرة الذاتية (PDF)'),
    intro: l(
      'I turn requirements into test scenarios, check intended and unexpected behaviour, and investigate defects until the evidence is clear. AI and automation make me faster; the judgement stays mine.',
      'أحوّل المتطلبات إلى سيناريوهات اختبار، وأفحص السلوك المقصود وغير المتوقع، وأحقّق في الأخطاء حتى يكتمل الدليل. الذكاء الاصطناعي والأتمتة يجعلانني أسرع، ويبقى الحكم لي.',
    ),
    /** Credibility line. Figures come from the CV and show only when visibility.personalMetrics is on. */
    proofLabel: l('Credentials and work volume', 'الشهادة وحجم العمل'),
    proof: [
      { id: 'istqb', strong: l('ISTQB CTFL 4.0.1', 'ISTQB CTFL 4.0.1'), rest: null, figure: false },
      { id: 'defects', strong: l('500+', 'أكثر من 500'), rest: l('bilingual defect reports', 'تقرير خلل ثنائي اللغة'), figure: true },
      { id: 'tickets', strong: l('750+', 'أكثر من 750'), rest: l('tickets verified', 'تذكرة تحققت منها'), figure: true },
    ],
    availability: l(
      'Open to on-site, hybrid and remote QA roles, including relocation to the GCC, and to freelance testing.',
      'متاح لوظائف ضمان الجودة حضوريًا أو بنظام هجين أو عن بُعد، ومستعد للانتقال إلى دول الخليج، ولمشاريع اختبار مستقلة.',
    ),
    viewWork: l('View selected work', 'شاهد أعمالًا مختارة'),
    downloadCv: l('Download CV (PDF)', 'تحميل السيرة الذاتية (PDF)'),
    /**
     * Earlier hero lines, kept until their new homes are built (CONTENT_INVENTORY C-08):
     * the freelance half moves to Contact (services) in Phase 07.
     */
    audience: l(
      'Open to QA roles with GCC and remote teams, and to freelance test work.',
      'متاح لوظائف ضمان الجودة مع فرق خليجية وفرق عن بُعد، ولمشاريع اختبار مستقلة.',
    ),
  },
  glance: {
    title: l('At a glance', 'نظرة سريعة'),
    role: l('Current role', 'الدور الحالي'),
    roleValue: l('Sole QA Engineer, B2B SaaS · Jul 2026 – Present', 'مهندس ضمان الجودة الوحيد، شركة SaaS · منذ تموز 2026'),
    focus: l('Focus', 'التركيز'),
    focusValue: l('REST API, integrations, payments, permissions, Arabic/English localization', 'REST API، التكامل، المدفوعات، الصلاحيات، التوطين عربي/إنجليزي'),
    cert: l('Certification', 'الشهادة'),
    certValue: l('ISTQB CTFL 4.0.1', 'ISTQB CTFL 4.0.1'),
    tools: l('Tools', 'الأدوات'),
    /** COPY_DECK §7 (fix I-1, B-03): daily tools only; practice tools on their own line. */
    toolsValue: l('Jira, Postman, Chrome DevTools', 'Jira، Postman، Chrome DevTools'),
    practice: l('Practice projects', 'مشاريع تدريبية'),
    practiceValue: l('Selenium WebDriver, Java, TestNG, Maven, Newman, Jenkins', 'Selenium WebDriver، Java، TestNG، Maven، Newman، Jenkins'),
    languages: l('Languages', 'اللغات'),
    languagesValue: l('Arabic (native), English (professional)', 'العربية (اللغة الأم)، الإنجليزية (مهنية)'),
  },
  panel: {
    title: l('Test case from DocuTrail', 'حالة اختبار من DocuTrail'),
    note: l(
      'Design sample from a fictional project. Not executed.',
      'نموذج تصميم من مشروع وهمي. لم يُنفَّذ.',
    ),
    open: l('Open in the test explorer', 'افتحها في مستكشف الحالات'),
  },
  fields: {
    id: l('ID', 'المعرّف'),
    category: l('Category', 'الفئة'),
    requirement: l('Requirement', 'المتطلب'),
    module: l('Module', 'الوحدة'),
    priority: l('Priority', 'الأولوية'),
    execution: l('Execution', 'التنفيذ'),
    preconditions: l('Preconditions / test data', 'الشروط المسبقة / بيانات الاختبار'),
    steps: l('Steps', 'الخطوات'),
    expected: l('Expected result', 'النتيجة المتوقعة'),
    actual: l('Actual result', 'النتيجة الفعلية'),
    notes: l('Bug ID / notes', 'رقم الخلل / ملاحظات'),
    empty: l('Empty: not executed', 'فارغ: لم يُنفَّذ'),
    severity: l('Severity', 'الخطورة'),
    linkedCases: l('Linked cases', 'الحالات المرتبطة'),
    coverage: l('Design linkage', 'الربط في التصميم'),
  },
  status: {
    notRun: l('Not Run', 'لم يُنفَّذ'),
    illustrative: l('Illustrative', 'توضيحي'),
    template: l('Template', 'قالب'),
    fictional: l('Fictional project', 'مشروع وهمي'),
    anonymized: l('Anonymized professional work', 'عمل مهني مُجهَّل'),
  },
  caseOutcome: l('Outcome so far:', 'النتيجة حتى الآن:'),
  /** Portfolio 3.0 diagram controls. */
  diagram: {
    expected: l('Expected', 'المتوقع'),
    found: l('Found', 'ما وُجد'),
    next: l('Next state', 'الحالة التالية'),
    restart: l('Start again', 'من البداية'),
  },
  sourceLanguageNote: l(
    'Test data is written in English, as in the source workbook.',
    'بيانات الاختبار مكتوبة بالإنجليزية كما في ملف المصدر.',
  ),
  notFound: {
    title: l('Page not found', 'الصفحة غير موجودة'),
    body: l('This link does not match any page.', 'هذا الرابط لا يطابق أي صفحة.'),
    home: l('Back to home', 'العودة إلى الرئيسية'),
  },
  back: l('Back', 'رجوع'),
  backToDocutrail: l('Back to DocuTrail', 'العودة إلى DocuTrail'),
  backToWork: l('Back to work', 'العودة إلى الأعمال'),
  readStory: l('Read the story', 'اقرأ القصة'),
  /** Footer (Phase 04C, COPY_DECK §2). Replaces the developer line (AUDIT L-4). */
  footer: {
    line: l('Ibrahim Nahya · Software QA Engineer · Amman, Jordan', 'ابراهيم نهيا · مهندس ضمان جودة البرمجيات · عمّان، الأردن'),
    honesty: l(
      'Professional stories are anonymized. DocuTrail is a fictional project.',
      'القصص المهنية مُجهَّلة، وDocuTrail مشروع وهمي.',
    ),
    contactLabel: l('Contact links', 'روابط التواصل'),
    navLabel: l('Site', 'الموقع'),
  },
};

/* ------------------------------------------------------------------ */
/* Home sections                                                       */
/* ------------------------------------------------------------------ */

export const featuredCaseId = 'TC-021';

export const sections = {
  /** Home "Selected work" (Phase 04B). Copy approved in Phase 02 (COPY_DECK §3). */
  selectedWork: {
    title: l('Selected work', 'أعمال مختارة'),
    intro: l(
      'Three problems from my current job. Names, products and internal figures are removed.',
      'ثلاث مشكلات من عملي الحالي، بعد حذف الأسماء والمنتجات والأرقام الداخلية.',
    ),
    readCase: l('Read the case study', 'اقرأ دراسة الحالة'),
    more: l('More case studies', 'دراسات حالة أخرى'),
    diagramNote: l('Each diagram is simplified from its case study.', 'كل رسم مبسّط من دراسة الحالة الخاصة به.'),
    /** COPY_DECK §3 link to the Work page (Phase 05A). */
    all: l('All 5 case studies', 'كل دراسات الحالة الخمس'),
  },
  /** Home "QA Lab" block (Phase 04B moved it out of Work; rebuilt in 04C). Copy approved in Phase 02. */
  lab: {
    title: l('QA Lab', 'مختبر الجودة'),
    intro: l(
      'Work I did outside my job: a full test design for a fictional product, and practice automation and API projects on GitHub.',
      'أعمال أنجزتها خارج وظيفتي: تصميم اختبارات كامل لمنتج وهمي، ومشاريع تدريبية في الأتمتة واختبار API على GitHub.',
    ),
  },
  /**
   * Earlier home "Work" copy. Since Phase 04B the home page uses `selectedWork`; kept for the
   * Work page (05A), which has its own approved copy (COPY_DECK §4). `designProject`,
   * `personalProjects`, `personalNote` and `viewCode` are still used by the QA Lab block.
   */
  work: {
    title: l('Work', 'الأعمال'),
    intro: l(
      'Real problems from my current role, anonymized, followed by a fictional test design project you can explore in full.',
      'مشكلات حقيقية من عملي الحالي بعد إخفاء التفاصيل، يليها مشروع تصميم اختبارات وهمي يمكنك استكشافه كاملًا.',
    ),
    professional: l('Professional stories', 'قصص من العمل'),
    professionalNote: l(
      'Anonymized and generalized. No employer, product or customer details, and no internal figures.',
      'مُجهَّلة ومعمَّمة. بلا أسماء جهات عمل أو منتجات أو عملاء، وبلا أرقام داخلية.',
    ),
    more: l('More stories', 'قصص أخرى'),
    designProject: l('Test design project', 'مشروع تصميم اختبارات'),
    personalProjects: l('Personal projects', 'مشاريع شخصية'),
    personalNote: l('Practice projects on GitHub, built outside paid work.', 'مشاريع تدريبية على GitHub، خارج العمل المدفوع.'),
    viewCode: l('View on GitHub', 'عرض على GitHub'),
  },
  experience: { title: l('Experience', 'الخبرة') },
  skills: { title: l('Skills', 'المهارات') },
  education: { title: l('Education', 'التعليم') },
  certificates: { title: l('Certificates and training', 'الشهادات والتدريب') },
  languages: { title: l('Languages', 'اللغات') },
  services: {
    title: l('Freelance QA services', 'خدمات اختبار مستقلة'),
    intro: l(
      'For startups and product teams that need a careful second look before a release.',
      'للشركات الناشئة وفرق المنتجات التي تحتاج مراجعة دقيقة قبل الإطلاق.',
    ),
  },
  ai: {
    title: l('How I use AI in QA', 'كيف أستخدم الذكاء الاصطناعي في الاختبار'),
    more: l('See the full workflow', 'شاهد سير العمل كاملًا'),
  },
  /** Used on the holding /contact/ page (04C) until Phase 07C rebuilds it. */
  contact: {
    title: l('Contact', 'التواصل'),
    /** COPY_DECK §8 (approved in Phase 02); the page title already says "Contact". */
    hiringTitle: l('Hiring for a QA role', 'توظيف لوظيفة ضمان جودة'),
    intro: l(
      'The fastest way to reach me is email or WhatsApp. I reply in Arabic or English.',
      'أسرع طريقة للتواصل هي البريد الإلكتروني أو واتساب. أرد بالعربية أو الإنجليزية.',
    ),
  },
  /** Home QA Lab preview (Phase 04C). DocuTrail line from COPY_DECK §3; label from §9. */
  labPreview: {
    designed: l('test cases designed', 'حالة اختبار مصممة'),
    executed: l('executed', 'منفذة'),
    open: l('Open DocuTrail', 'افتح DocuTrail'),
    practiceTitle: l('Practice projects', 'مشاريع تدريبية'),
    practiceLabel: l('Practice project', 'مشروع تدريبي'),
  },
  /** Home About preview (Phase 04C). Text and link approved in Phase 02 (COPY_DECK §3). */
  aboutPreview: {
    title: l('About', 'عني'),
    body: l(
      'I started as a QA trainee, earned the ISTQB Foundation certificate, and now own QA alone at a SaaS company.',
      'بدأت كمتدرب ضمان جودة، وحصلت على شهادة ISTQB التأسيسية، وأتولى الآن ضمان الجودة وحدي في شركة SaaS.',
    ),
    now: l('Now', 'الآن'),
    before: l('Before', 'قبل ذلك'),
    certificate: l('Certificate', 'الشهادة'),
    more: l('More about me', 'المزيد عني'),
  },
  /** Home contact block (Phase 04C). Heading, intro and freelance line approved in Phase 02 (COPY_DECK §3). */
  contactBlock: {
    title: l("Let's talk", 'لنتحدث'),
    intro: l(
      'Email is the fastest way to reach me. I reply in Arabic or English.',
      'البريد الإلكتروني أسرع طريقة للتواصل معي. أرد بالعربية أو الإنجليزية.',
    ),
    email: l('Email me', 'راسلني بالبريد'),
    freelance: l(
      'Need testing for your product? See what I can do for your team.',
      'تحتاج اختبارًا لمنتجك؟ اطّلع على ما أستطيع تقديمه لفريقك.',
    ),
  },
};

/** Path of a case study page (without language prefix). Since Phase 05B: /work/<slug>/ (IA §8); /stories/<slug>/ redirects. */
export function caseStudyPath(slug: string) {
  return `work/${slug}`;
}

/** Case study page strings (Phase 05B template). New wording by Claude except the labels already in `storyLabels`. */
export const caseStudy = {
  youAreHere: l('You are here', 'أنت هنا'),
  summary: l('In short', 'باختصار'),
  problem: l('Problem', 'المشكلة'),
  role: l('My part', 'دوري'),
  outcome: l('Outcome so far', 'النتيجة حتى الآن'),
  next: l('Next case study', 'دراسة الحالة التالية'),
  all: l('All case studies', 'كل دراسات الحالة'),
  contact: l('Hiring for a QA role? Email me:', 'تبحث عن مهندس ضمان جودة؟ راسلني:'),
  moved: l('This page moved to', 'نُقلت هذه الصفحة إلى'),
};

/** Holding pages (Phase 04C, D-040): they carry the old home sections unchanged until 07A and 07C. */
export const pages = {
  /** Work overview (Phase 05A). Copy approved in Phase 02 (COPY_DECK §4). */
  work: {
    title: l('Case Studies', 'دراسات حالة'),
    intro: l(
      'Real problems from my current role at a B2B SaaS company: the risk, how I tested it, what I found and what is still open.',
      'مشكلات حقيقية من عملي الحالي في شركة برمجيات B2B: الخطر، وكيف اختبرته، وما وجدته، وما بقي مفتوحًا.',
    ),
    anonNote: l(
      'Anonymized: no employer, product or customer names, and no internal figures.',
      'مُجهَّلة: بلا أسماء جهة العمل أو المنتجات أو العملاء، وبلا أرقام داخلية.',
    ),
    description: l(
      'Eight anonymized case studies from my work as a QA engineer: payments, a production issue, integrations, bulk processing, tenant data and localization.',
      'ثماني دراسات حالة مُجهَّلة من عملي كمهندس ضمان جودة: المدفوعات، ومشكلة في الإنتاج، والتكامل، والمعالجة المجمّعة، وبيانات المستأجرين، والتوطين.',
    ),
    listLabel: l('Case studies', 'دراسات الحالة'),
  },
  /** QA Lab landing (Phase 06A). Copy approved in Phase 02 (COPY_DECK §6) except `description` and `homeLink` (Claude, D-045). */
  lab: {
    title: l('QA Lab', 'مختبر الجودة'),
    intro: l(
      'Everything here was done outside paid work. Each item says what it is: a fictional project, a practice project, or an illustrative example.',
      'كل ما هنا أُنجز خارج العمل المدفوع. ويوضح كل عنصر طبيعته: مشروع وهمي، أو مشروع تدريبي، أو مثال توضيحي.',
    ),
    docutrailIntro: l(
      'A fictional document-processing SaaS that I specified so I could show my full test design process: risks, requirements, 52 test cases, traceability and example bug reports.',
      'منصة SaaS وهمية لمعالجة المستندات، وضعت مواصفاتها لأعرض طريقتي الكاملة في تصميم الاختبارات: المخاطر، والمتطلبات، و52 حالة اختبار، والتتبع، وتقارير أخطاء نموذجية.',
    ),
    docutrailLimits: l(
      'There is no running application. No test was executed, so there is no pass rate. Data is synthetic.',
      'لا يوجد تطبيق فعلي. لم يُنفَّذ أي اختبار، لذلك لا توجد نسبة نجاح. البيانات مصطنعة.',
    ),
    practiceIntro: l(
      'Automation and API projects I built to learn, against public practice sites.',
      'مشاريع أتمتة واختبار API بنيتها للتعلم، على مواقع تدريبية عامة.',
    ),
    /** COPY_DECK §6 AI teaser without its "How I use AI in QA:" lead-in, which is the heading right above it. */
    aiTeaser: l(
      'The assistant drafts, I decide, and nothing is marked passed without evidence.',
      'المساعد يصوغ، وأنا أقرر، ولا تُعلَّم أي حالة ناجحة دون دليل.',
    ),
    onGithub: l('on GitHub', 'على GitHub'),
    flagshipTitle: l('Flagship: DocuTrail', 'المشروع الرئيسي: DocuTrail'),
    tryIt: l('Try it here: pick a risk and see the cases written for it.', 'جرّبه هنا: اختر خطرًا وشاهد الحالات المكتوبة له.'),
    fromRepo: l('From the repository', 'من المستودع'),
    viewRepo: l('View the code', 'اطّلع على الكود'),
    aiWho: l('Who does what', 'من يفعل ماذا'),
    aiAssistant: l('Assistant', 'المساعد'),
    aiMe: l('Me', 'أنا'),
    description: l(
      'Work Ibrahim Nahya did outside paid work: DocuTrail, a fictional test design project, practice automation and API projects, and how he uses AI in QA.',
      'أعمال أنجزها ابراهيم نهيا خارج العمل المدفوع: DocuTrail، مشروع وهمي لتصميم الاختبارات، ومشاريع تدريبية في الأتمتة واختبار API، وطريقته في استخدام الذكاء الاصطناعي في الاختبار.',
    ),
    homeLink: l('See the whole QA Lab', 'اطّلع على مختبر الجودة كاملًا'),
  },
  /** About (Phase 07A). Intro and "How I work" approved in Phase 02 (COPY_DECK §7). */
  about: {
    title: l('About', 'عني'),
    description: l(
      'Experience, education, certificates, languages and skills of Ibrahim Nahya, Software QA Engineer in Amman.',
      'خبرة ابراهيم نهيا، مهندس ضمان جودة البرمجيات في عمّان، وتعليمه وشهاداته ولغاته ومهاراته.',
    ),
    intro: [
      l(
        "I'm a Software QA Engineer in Amman. My path into software testing: a QA trainee role, the ISTQB Foundation certificate, and since July 2026 my first full-time QA job.",
        'أنا مهندس ضمان جودة برمجيات في عمّان. طريقي إلى اختبار البرمجيات: تدريب في ضمان الجودة، ثم شهادة ISTQB التأسيسية، ومنذ تموز 2026 أول وظيفة بدوام كامل في ضمان الجودة.',
      ),
      l(
        "I'm the only QA engineer there, across a B2B SaaS platform, a messaging and marketing platform, and the company website. I owned the integration testing with an external government platform: individual and group registration, invoice and status sync, and data consistency between the two systems.",
        'أنا مهندس ضمان الجودة الوحيد هناك، عبر منصة SaaS للشركات، ومنصة للرسائل والتسويق، وموقع الشركة. وتوليت اختبار التكامل مع منصة حكومية خارجية: التسجيل الفردي والجماعي، ومزامنة الفواتير والحالات، واتساق البيانات بين النظامين.',
      ),
    ],
    howTitle: l('How I work', 'طريقة عملي'),
    how: l(
      'I start from what could hurt a customer, design tests from the requirement, and keep "found", "fixed" and "verified" separate. AI helps me draft; I decide and I verify.',
      'أبدأ مما قد يضر العميل، وأصمم الاختبارات من المتطلب، وأفصل دائمًا بين "اكتُشف" و"أُصلح" و"تم التحقق منه". يساعدني الذكاء الاصطناعي في الصياغة، والقرار والتحقق لي.',
    ),
    cvTitle: l('CV', 'السيرة الذاتية'),
    cvNote: l('One page, PDF.', 'صفحة واحدة، بصيغة PDF.'),
  },
  /** Contact (Phase 07C). Copy approved in Phase 02 (COPY_DECK §8) except `examples` (Claude, D-045). */
  contact: {
    title: l('Contact', 'التواصل'),
    hiringText: l(
      'Email or LinkedIn works best. My CV is a one-page PDF.',
      'البريد الإلكتروني أو لينكدإن هما الأفضل. سيرتي الذاتية ملف PDF من صفحة واحدة.',
    ),
    servicesTitle: l('Testing for your product', 'اختبار منتجك'),
    examples: l('Examples of how I test:', 'أمثلة على طريقتي في الاختبار:'),
    startTitle: l('How to start', 'كيف نبدأ'),
    start: l(
      'Send me a short message: what the product does, what is about to change, and your deadline. Email or WhatsApp.',
      'أرسل لي رسالة قصيرة: ماذا يفعل المنتج، وما الذي سيتغير قريبًا، وما موعدك النهائي. عبر البريد الإلكتروني أو واتساب.',
    ),
    description: l(
      'How to reach Ibrahim Nahya for QA roles or freelance testing: email, LinkedIn, WhatsApp and phone.',
      'طرق التواصل مع ابراهيم نهيا لوظائف ضمان الجودة أو الاختبار المستقل: البريد الإلكتروني ولينكدإن وواتساب والهاتف.',
    ),
  },
};

/* ------------------------------------------------------------------ */
/* Professional stories (anonymized)                                   */
/* ------------------------------------------------------------------ */

export interface Story {
  slug: string;
  featured: boolean;
  title: L;
  area: L;
  risk: L;
  role: L;
  observed: L[];
  approach: L[];
  /** Verification that actually happened, as stated in approved material. */
  completedVerification: L[];
  /** Retest steps that were planned or requested. Not claimed as done. */
  proposedRetest: L[];
  /** Confirmed result after a fix, as stated in the CV (Portfolio 3.0 stories only). */
  outcome?: L[];
  attribution?: L;
  /** Three-line summary at the top of the case study (COPY_DECK §5, Phase 05C). */
  summary?: { problem: L; role: L; outcome: L };
  /** Home teaser (Phase 02 copy, COPY_DECK §3). Featured stories only. */
  teaser?: L;
  /** Small home diagram built only from this story's own text: no new facts, no numbers. */
  diagram?: WorkDiagram;
}

/** Home "Selected work" diagrams (Phase 04B). Plain HTML, readable by screen readers, mirrored in Arabic. */
export type WorkDiagram =
  | { kind: 'decision'; title: L; head: [L, L]; rows: [L, L][]; failedRow: number; failNote: L }
  | { kind: 'boundary'; title: L; points: L[]; limitIndex: number }
  | { kind: 'states'; title: L; states: L[]; failedInto: number; failNote: L }
  | { kind: 'race'; title: L; lanes: number; expected: L; observed: L }
  | { kind: 'bars'; title: L; before: number; after: number; beforeLabel: L; afterLabel: L };

export const stories: Story[] = [
  {
    slug: 'payment-disabled-service',
    featured: true,
    title: l('The payment went through. The credits didn’t.', 'تمّ الدفع. ولم يُضف الرصيد.'),
    area: l('Billing and credits · Decision table testing', 'الفوترة والرصيد · اختبار جداول القرار'),
    // Three-line summary (COPY_DECK §5, Phase 05C): only what the sections below already say.
    summary: {
      problem: l('A tenant could pay for credits of a disabled service and receive nothing.', 'قد يدفع المستأجر ثمن رصيد لخدمة موقوفة دون أن يحصل على شيء.'),
      role: l('I found it, built the negative scenario from the acceptance criteria, ran it on staging, and reported it.', 'اكتشفت المشكلة، وبنيت السيناريو السلبي من معايير القبول، ونفذته على بيئة الاختبار، وأبلغت عنه.'),
      outcome: l('Reported as one defect; retest planned, not yet claimed as done.', 'أُبلغ عنه كخلل واحد؛ إعادة الاختبار مخطط لها ولا يُدَّعى أنها نُفذت.'),
    },
    teaser: l(
      'A tenant could pay for credits of a switched-off service and receive nothing. I found it, reported it, and planned the retest.',
      'كان يمكن للمستأجر أن يدفع ثمن رصيد لخدمة موقوفة دون أن يحصل على شيء. اكتشفت المشكلة وأبلغت عنها وخططت لإعادة الاختبار.',
    ),
    diagram: {
      kind: 'decision',
      title: l('Decision table: service state × purchase', 'جدول قرار: حالة الخدمة × الشراء'),
      head: [l('Service state', 'حالة الخدمة'), l('Expected result', 'النتيجة المتوقعة')],
      rows: [
        // Corrected by Ibrahim (D-039): a switched-off service still accepts the purchase and adds the credits; it stays off until turned on.
        [l('Off', 'موقوفة'), l('Credits are added; the service stays off until it is turned on', 'يُضاف الرصيد، وتبقى الخدمة موقوفة حتى تُفعَّل')],
        [l('On', 'مفعّلة'), l('Credits are added and the service can be used', 'يُضاف الرصيد وتعمل الخدمة')],
      ],
      failedRow: 0,
      failNote: l('Found: the payment went through and no credits were added.', 'وجدت: تمّ الدفع ولم يُضف أي رصيد.'),
    },
    risk: l(
      'A tenant could pay for credits of a service that was switched off for them and receive nothing.',
      'قد يدفع المستأجر ثمن رصيد لخدمة موقوفة عنه ولا يحصل على شيء.',
    ),
    role: l(
      'I found this issue. I built the negative scenario from the acceptance criteria, ran it on staging, reported it and prepared the retest plan.',
      'أنا من اكتشف هذه المشكلة. بنيت السيناريو السلبي من معايير القبول، ونفذته على بيئة الاختبار، وأبلغت عنه، وجهزت خطة إعادة الاختبار.',
    ),
    observed: [
      l(
        'With the service switched off, the purchase still reached payment and confirmed it. The credit balance did not change.',
        'مع إيقاف الخدمة، وصلت عملية الشراء إلى الدفع وأكدته، ولم يتغير رصيد الحساب.',
      ),
      l(
        'A second paid service showed the same pattern, and the credits were still missing after the service was switched back on.',
        'ظهر النمط نفسه في خدمة مدفوعة ثانية، وبقي الرصيد ناقصًا حتى بعد إعادة تفعيل الخدمة.',
      ),
      l(
        'Both symptoms pointed to the same gap: buying credits while a service was switched off did not add them. I reported them as one defect that cited the acceptance criteria.',
        'أشار العَرَضان إلى الثغرة نفسها: شراء الرصيد أثناء إيقاف الخدمة لا يضيفه إلى الحساب، فأبلغت عنهما كخلل واحد يستند إلى معايير القبول.',
      ),
    ],
    approach: [
      l('Decision table: service state × purchase path.', 'جدول قرار: حالة الخدمة × مسار الشراء.'),
      l('Money paths treated as the highest risk: money must never move without delivery.', 'مسارات المال لها أعلى أولوية: لا يجوز أن يتحرك المال دون تسليم الخدمة.'),
    ],
    completedVerification: [],
    proposedRetest: [
      l('Service off: purchase succeeds, credits are added, and the service stays off until it is turned on.', 'الخدمة موقوفة: ينجح الشراء ويُضاف الرصيد، وتبقى الخدمة موقوفة حتى تُفعَّل.'),
      l('Service on: purchase succeeds and credits are added.', 'الخدمة مفعّلة: ينجح الشراء ويُضاف الرصيد.'),
      l('Service turned on after a purchase: it works with the credits already added.', 'تفعيل الخدمة بعد الشراء: تعمل بالرصيد المضاف سابقًا.'),
      l('Repeat for every paid service.', 'التكرار لكل خدمة مدفوعة.'),
    ],
  },
  {
    slug: 'bulk-splitting-ownership',
    featured: true,
    title: l('A page in the wrong person’s group', 'صفحة في مجموعة الشخص الخطأ'),
    area: l('Bulk processing · Boundary and state testing', 'المعالجة المجمّعة · اختبار الحدود والحالات'),
    // Three-line summary (COPY_DECK §5, Phase 05C): only what the sections below already say.
    summary: {
      problem: l('Pages could end up in the wrong owner\'s group, and some failures had no clear status.', 'قد تنتهي صفحات في مجموعة المالك الخطأ، وبعض الإخفاقات بلا حالة واضحة.'),
      role: l('I found the splitting and ownership issues with boundary and bulk tests, and reported each as its own defect.', 'اكتشفت مشكلتَي التقسيم والملكية باختبارات الحدود والرفع المجمّع، وأبلغت عن كل منهما كخلل مستقل.'),
      outcome: l('Developer confirmed a backend cause from my evidence; retest proposed.', 'أكد المطوّر أن السبب في الخادم بناءً على أدلتي؛ إعادة الاختبار مقترحة.'),
    },
    teaser: l(
      'In large uploads, a page could stay attached to the wrong person’s group. Boundary tests at the group limit exposed it.',
      'في الرفع المجمّع الكبير، قد تبقى صفحة مرتبطة بمجموعة الشخص الخطأ. كشفتها اختبارات القيم الحدية عند حد المجموعة.',
    ),
    diagram: {
      kind: 'boundary',
      title: l('Boundary values around the group limit', 'قيم حدّية حول حد المجموعة'),
      points: [
        l('Below the limit', 'تحت الحد'),
        l('At the limit', 'عند الحد'),
        l('Above the limit', 'فوق الحد'),
        l('About twice the limit', 'ضعف الحد تقريبًا'),
      ],
      limitIndex: 1,
    },
    risk: l(
      'In large uploads, a document page could end up attached to the wrong person, or files could fail without a clear status.',
      'في الرفع المجمّع الكبير، قد تُربط صفحة مستند بالشخص الخطأ، أو تفشل ملفات دون حالة واضحة.',
    ),
    role: l(
      'I found the splitting and page ownership issues. I designed boundary and bulk scenarios, ran them on staging and reported each problem as its own defect.',
      'أنا من اكتشف مشكلتَي التقسيم وملكية الصفحات. صممت سيناريوهات الحدود والرفع المجمّع، ونفذتها على بيئة الاختبار، وأبلغت عن كل مشكلة كخلل مستقل.',
    ),
    observed: [
      l(
        'Splitting a group while viewing its last page left the records table unable to load, because that page no longer existed.',
        'تقسيم مجموعة أثناء عرض صفحتها الأخيرة جعل جدول السجلات يفشل في التحميل، لأن تلك الصفحة لم تعد موجودة.',
      ),
      l(
        'When an owner record moved to the next group, its supplementary page stayed in the first group’s review queue and could be linked across groups.',
        'عندما انتقل السجل المالك إلى المجموعة التالية، بقيت صفحته الإضافية في قائمة مراجعة المجموعة الأولى وأمكن ربطها عبر المجموعات.',
      ),
      l(
        'Temporary processing conflicts in large uploads were treated as final failures, and a failed extraction could leave a record loading forever.',
        'عوملت التعارضات المؤقتة في الرفع الكبير كإخفاق نهائي، وقد يبقى السجل في حالة تحميل دائمة عند فشل استخراج البيانات.',
      ),
      l(
        'From my UI evidence, the developer confirmed the page ownership cause was on the backend.',
        'بناءً على الأدلة التي جمعتها من الواجهة، أكد المطوّر أن سبب مشكلة ملكية الصفحات في الخادم.',
      ),
    ],
    approach: [
      l('Boundary values below, at and above the group limit, and around twice the limit.', 'قيم حدّية تحت حد المجموعة وعنده وفوقه، وعند ضعفه تقريبًا.'),
      l('Mixed uploads where the page count differs from the record count.', 'رفع مختلط يختلف فيه عدد الصفحات عن عدد السجلات.'),
      l('UI state, such as the current table page, treated as part of the test.', 'حالة الواجهة، مثل صفحة الجدول الحالية، جزء من الاختبار.'),
    ],
    completedVerification: [],
    proposedRetest: [
      l('Re-run the same upload set at the group boundary.', 'إعادة تشغيل مجموعة الرفع نفسها عند حد المجموعة.'),
      l('Pages appear inside their owner’s group, and review lists show only the current group.', 'تظهر الصفحات داخل مجموعة مالكها، وتعرض قوائم المراجعة المجموعة الحالية فقط.'),
      l('Splitting from the last page loads a valid page.', 'التقسيم من الصفحة الأخيرة يفتح صفحة صالحة.'),
    ],
  },
  {
    slug: 'partial-external-sync',
    featured: true,
    title: l('Two systems, two versions of one record', 'نظامان، ونسختان من السجل نفسه'),
    area: l('External integration · State transition testing', 'التكامل الخارجي · اختبار انتقال الحالات'),
    // Three-line summary (COPY_DECK §5, Phase 05C): only what the sections below already say.
    summary: {
      problem: l('The platform and an external system could disagree about a record.', 'قد تختلف المنصة ونظام خارجي حول السجل نفسه.'),
      role: l('I tested and retested integration flows on staging, checked production through the UI, and wrote the defect reports.', 'اختبرت مسارات التكامل وأعدت اختبارها على بيئة الاختبار، وتحققت من الإنتاج عبر الواجهة، وكتبت تقارير الأخطاء.'),
      outcome: l('One fix retested: partly fixed, the remaining failure reported. Other retests proposed.', 'أُعيد اختبار إصلاح واحد: نجح جزئيًا وأُبلغ عن الجزء المتبقي. وإعادات الاختبار الأخرى مقترحة.'),
    },
    teaser: l(
      'The platform and an external system disagreed about the same record. I modelled each record as a state machine and retested the fixes.',
      'اختلفت المنصة ونظام خارجي حول السجل نفسه. نمذجت كل سجل كآلة حالات، وأعدت اختبار الإصلاحات.',
    ),
    diagram: {
      kind: 'states',
      title: l('States of one record, on both sides', 'حالات السجل الواحد على الطرفين'),
      states: [
        l('Not sent', 'غير مرسل'),
        l('Sent', 'مرسل'),
        l('Accepted', 'مقبول'),
        l('Deleted on one side or both', 'محذوف من طرف أو من الطرفين'),
        l('Re-sent', 'أُعيد إرساله'),
      ],
      failedInto: 4,
      failNote: l(
        'Re-sending after a delete on the external side failed on the first attempt and worked on the second.',
        'إعادة الإرسال بعد الحذف في النظام الخارجي فشلت في المحاولة الأولى ونجحت في الثانية.',
      ),
    },
    risk: l(
      'The platform and an external registration system could disagree about a record, so customers retry actions or wait for missing invoice data.',
      'قد تختلف المنصة ونظام تسجيل خارجي حول السجل نفسه، فيعيد العملاء المحاولة أو ينتظرون بيانات فاتورة ناقصة.',
    ),
    role: l(
      'I tested and retested integration flows on staging, checked behavior in production through the UI, and wrote the defect reports with the expected behavior.',
      'اختبرت مسارات التكامل وأعدت اختبارها على بيئة الاختبار، وتحققت من السلوك في بيئة الإنتاج عبر الواجهة، وكتبت تقارير الأخطاء مع السلوك المتوقع.',
    ),
    observed: [
      l(
        'Manual sync updated the status but not the invoice data, so the invoice action appeared only after the later automatic sync. I observed this independently; others on the team reported it too.',
        'حدّثت المزامنة اليدوية الحالة دون بيانات الفاتورة، فلم يظهر إجراء الفاتورة إلا بعد المزامنة التلقائية اللاحقة. لاحظت ذلك بشكل مستقل، وأبلغ عنه آخرون في الفريق أيضًا.',
      ),
      l(
        'I found that re-sending a group after it was deleted on the external side failed on the first attempt and worked on the second. The team’s explanation was that the old, deleted reference was being reused.',
        'اكتشفت أن إعادة إرسال مجموعة بعد حذفها في النظام الخارجي تفشل في المحاولة الأولى وتنجح في الثانية. وكان تفسير الفريق أن المرجع القديم المحذوف يُعاد استخدامه.',
      ),
    ],
    approach: [
      l('Each entity modeled as a state machine: not sent, sent, accepted, deleted on one side or both, re-sent.', 'نمذجة كل كيان كآلة حالات: غير مرسل، مرسل، مقبول، محذوف من طرف أو من الطرفين، أُعيد إرساله.'),
      l('Focus on transitions that happen outside our system or out of order.', 'التركيز على الانتقالات التي تحدث خارج نظامنا أو بترتيب غير متوقع.'),
    ],
    completedVerification: [
      l(
        'Retest of a fixed ticket: the reset and the change of filing details now worked, but sending the group after that change still failed. I confirmed the retry did not create a duplicate record.',
        'إعادة اختبار لتذكرة تم إصلاحها: أصبحت إعادة الضبط وتغيير بيانات التسجيل تعملان، لكن إرسال المجموعة بعد التغيير ظل يفشل. وتأكدت أن إعادة المحاولة لم تُنشئ سجلًا مكررًا.',
      ),
    ],
    proposedRetest: [
      l('Delete on the external side, then act in the platform: the first attempt succeeds.', 'الحذف في النظام الخارجي ثم التنفيذ في المنصة: تنجح المحاولة الأولى.'),
      l('Manual sync brings the invoice data with the status.', 'المزامنة اليدوية تجلب بيانات الفاتورة مع الحالة.'),
      l('No duplicates and no orphan records; neighboring transitions as regression.', 'لا تكرار ولا سجلات يتيمة، مع اختبار انحداري للانتقالات المجاورة.'),
    ],
    attribution: l(
      'Root-cause explanations come from the development team. I did not implement any fix.',
      'تفسيرات السبب الجذري من فريق التطوير. لم أنفّذ أي إصلاح بنفسي.',
    ),
  },
  {
    slug: 'tenant-validation',
    featured: false,
    title: l('Another tenant’s email, accepted', 'بريد مستأجر آخر، مقبول'),
    area: l('Tenant administration · Equivalence partitioning', 'إدارة المستأجرين · تقسيم فئات التكافؤ'),
    // Three-line summary (COPY_DECK §5, Phase 05C): only what the sections below already say.
    summary: {
      problem: l('Duplicate identifiers across tenants and silently changed values.', 'معرّفات مكررة بين المستأجرين وقيم تتغير بصمت.'),
      role: l('I set up two test tenants and reported frontend and backend parts as separate defects.', 'أعددت مستأجرَين للاختبار، وأبلغت عن أجزاء الواجهة والخادم كأخطاء منفصلة.'),
      outcome: l('Reported; retest proposed.', 'أُبلغ عنها؛ إعادة الاختبار مقترحة.'),
    },
    risk: l(
      'Duplicate identifiers across tenants and silently changed values make login and support unpredictable.',
      'تكرار المعرّفات بين المستأجرين وتغيير القيم بصمت يجعلان تسجيل الدخول والدعم غير متوقَّعين.',
    ),
    role: l(
      'I set up two test tenants, designed cross-tenant and input-class tests, and reported frontend and backend parts as separate defects.',
      'أعددت مستأجرَين للاختبار، وصممت اختبارات عبر المستأجرين وفئات الإدخال، وأبلغت عن أجزاء الواجهة والخادم كأخطاء منفصلة.',
    ),
    observed: [
      l('Editing a user in one tenant to another tenant’s email was accepted.', 'قُبل تعديل بريد مستخدم في مستأجر ليطابق بريد مستخدم في مستأجر آخر.'),
      l('Non-Latin identity values were accepted, and one email was silently converted instead of rejected.', 'قُبلت قيم هوية بأحرف غير لاتينية، وحُوِّل بريد إلكتروني بصمت بدل رفضه.'),
      l('An admin limit field rejected 0, the value needed to block a feature.', 'رفض حقل الحد الإداري القيمة 0، وهي القيمة اللازمة لإيقاف ميزة.'),
    ],
    approach: [
      l('Two tenants, because one tenant cannot reveal cross-tenant gaps.', 'مستأجران، لأن مستأجرًا واحدًا لا يكشف الثغرات بين المستأجرين.'),
      l('Input classes: Latin, Arabic, mixed. Create and edit tested separately.', 'فئات الإدخال: لاتيني، عربي، مختلط. والإنشاء والتعديل كلٌّ على حدة.'),
    ],
    completedVerification: [],
    proposedRetest: [
      l('Each input class on create and edit, in both tenants and for both admin levels.', 'كل فئة إدخال عند الإنشاء والتعديل، في المستأجرَين ولمستويَي الإدارة.'),
    ],
  },
  {
    slug: 'localization-name-parsing',
    featured: false,
    title: l('Middle names in the wrong field', 'الاسم الأوسط في الحقل الخطأ'),
    area: l('Localization · Data quality', 'التوطين · جودة البيانات'),
    // Three-line summary (COPY_DECK §5, Phase 05C): only what the sections below already say.
    summary: {
      problem: l('Wrong name fields and half-translated screens lead to rejections and manual fixes.', 'حقول أسماء خاطئة وشاشات مترجمة جزئيًا تؤدي إلى الرفض وتصحيحات يدوية.'),
      role: l('I found the name parsing issues and checked every screen and report in both languages.', 'اكتشفت مشكلات تقسيم الأسماء، وفحصت كل شاشة وتقرير باللغتين.'),
      outcome: l('Reported; retest proposed.', 'أُبلغ عنها؛ إعادة الاختبار مقترحة.'),
    },
    risk: l(
      'Wrong name fields or wrong-language documents lead to rejections by external platforms and manual corrections.',
      'حقول الأسماء الخاطئة أو المستندات بلغة غير صحيحة تؤدي إلى رفض من منصات خارجية وتصحيحات يدوية.',
    ),
    role: l(
      'I found the name parsing issues. I tested extracted identity data across naming conventions and UI and report languages.',
      'أنا من اكتشف مشكلات تقسيم الأسماء. اختبرت بيانات الهوية المستخرجة عبر أنماط تسمية مختلفة ولغات الواجهة والتقارير.',
    ),
    observed: [
      l('For some naming conventions, middle names and particles landed in the wrong field.', 'في بعض أنماط التسمية، وُضعت الأسماء الوسطى وأدوات النسب في الحقل الخطأ.'),
      l('Some names, places and statuses stayed in English while the UI or printed report was in Arabic.', 'بقيت بعض الأسماء والأماكن والحالات بالإنجليزية بينما الواجهة أو التقرير المطبوع بالعربية.'),
      l('A long official country name was not matched to its short form in reference data.', 'لم يُطابَق الاسم الرسمي الطويل لدولة مع اسمها المختصر في البيانات المرجعية.'),
    ],
    approach: [
      l('Test data partitioned by rule, such as naming convention, not by country list.', 'تقسيم بيانات الاختبار حسب القاعدة، مثل نمط التسمية، لا حسب قائمة الدول.'),
      l('Every screen and report checked in Arabic and English.', 'فحص كل شاشة وتقرير بالعربية والإنجليزية.'),
    ],
    completedVerification: [],
    proposedRetest: [
      l('Re-run the same document set per pattern and check every name field in UI, exports and print, in both languages.', 'إعادة تشغيل مجموعة المستندات نفسها لكل نمط وفحص كل حقل اسم في الواجهة والتصدير والطباعة باللغتين.'),
    ],
  },

  /* Portfolio 3.0 (V3-D-010): three stories written only from the CV text, with Ibrahim's go-ahead. */
  {
    slug: 'concurrent-payments',
    featured: false,
    title: l('Twenty payments at the same moment', 'عشرون دفعة في اللحظة نفسها'),
    area: l('Payments · Concurrency testing', 'المدفوعات · اختبار التزامن'),
    summary: {
      problem: l('When many customers pay at once, a payment system can create orders it should not, or show the wrong status.', 'عندما يدفع عملاء كثيرون في الوقت نفسه، قد ينشئ نظام الدفع طلبات لا يجب أن توجد، أو يعرض حالة خاطئة.'),
      role: l('I tested payments end to end and ran a stress test of 20 payments sent at the same time.', 'اختبرت المدفوعات من البداية للنهاية، وشغّلت اختبار ضغط لعشرين دفعة تُرسل في الوقت نفسه.'),
      outcome: l('The race condition that created duplicate open orders was fixed. A payment-link status error shown to customers was also found.', 'أُصلح خلل التسابق الذي كان ينشئ طلبات مفتوحة مكررة، وظهر أيضًا خطأ في حالة رابط الدفع يراه العملاء.'),
    },
    risk: l(
      'Money paths under load: duplicate orders and a wrong payment status are both things a customer sees.',
      'مسارات المال تحت الضغط: الطلبات المكررة وحالة الدفع الخاطئة كلاهما يراه العميل.',
    ),
    role: l(
      'I tested the payment gateway end to end and wrote a Playwright stress test, with an AI assistant’s help, that sends 20 payments at the same time.',
      'اختبرت بوابة الدفع من البداية للنهاية، وكتبت اختبار ضغط بـ Playwright، بمساعدة مساعد ذكاء اصطناعي، يرسل عشرين دفعة في الوقت نفسه.',
    ),
    approach: [
      l('End-to-end payments: in-app checkout, payment links, 3-D Secure and declined cards.', 'مدفوعات من البداية للنهاية: الدفع داخل التطبيق، وروابط الدفع، و3-D Secure، والبطاقات المرفوضة.'),
      l('A stress test of 20 concurrent payments, written in Playwright with AI assistance.', 'اختبار ضغط لعشرين دفعة متزامنة، مكتوب بـ Playwright بمساعدة الذكاء الاصطناعي.'),
    ],
    observed: [
      l('A race condition created duplicate open orders.', 'خلل تسابق أنشأ طلبات مفتوحة مكررة.'),
      l('A payment-link status error was shown to customers.', 'خطأ في حالة رابط الدفع ظهر للعملاء.'),
    ],
    completedVerification: [],
    outcome: [l('The duplicate open orders were fixed.', 'أُصلحت مشكلة الطلبات المفتوحة المكررة.')],
    proposedRetest: [],
    diagram: {
      kind: 'race',
      title: l('Same moment, one order expected', 'في اللحظة نفسها، والمتوقع طلب واحد'),
      lanes: 20,
      expected: l('One order per payment', 'طلب واحد لكل دفعة'),
      observed: l('Duplicate open orders', 'طلبات مفتوحة مكررة'),
    },
  },
  {
    slug: 'print-hang',
    featured: false,
    title: l('Print requests that hung for half an hour', 'طلبات طباعة تعلّقت نصف ساعة'),
    area: l('Production issue · Investigation', 'مشكلة في الإنتاج · تحقيق'),
    summary: {
      problem: l('More than 100 document-print requests across several customers hung, some for up to 30 minutes.', 'أكثر من 100 طلب طباعة مستندات لدى عدة عملاء تعلّقت، بعضها حتى 30 دقيقة.'),
      role: l('I investigated the production issue.', 'حقّقت في المشكلة على بيئة الإنتاج.'),
      outcome: l('The fix that followed cut the longest hang from 30 to 5 minutes and stopped crashes under concurrent requests.', 'الإصلاح الذي تلا ذلك خفّض أطول تعليق من 30 دقيقة إلى 5، وأوقف الانهيار عند الطلبات المتزامنة.'),
    },
    risk: l(
      'Customers waiting up to half an hour for a document, and a service that crashed when requests arrived together.',
      'عملاء ينتظرون حتى نصف ساعة لمستند، وخدمة تنهار عندما تصل الطلبات معًا.',
    ),
    role: l('I investigated the issue in production, across the affected customers.', 'حقّقت في المشكلة على بيئة الإنتاج، عبر العملاء المتأثرين.'),
    approach: [l('Production investigation across the affected requests and customers.', 'تحقيق على بيئة الإنتاج عبر الطلبات والعملاء المتأثرين.')],
    observed: [
      l('More than 100 document-print requests across several customers were affected.', 'تأثّر أكثر من 100 طلب طباعة مستندات لدى عدة عملاء.'),
      l('The longest hang was 30 minutes, and concurrent requests could crash the service.', 'أطول تعليق كان 30 دقيقة، وكانت الطلبات المتزامنة قد تُسقط الخدمة.'),
    ],
    completedVerification: [],
    outcome: [l('After the fix, the longest hang is 5 minutes and concurrent requests no longer crash the service.', 'بعد الإصلاح صار أطول تعليق 5 دقائق، ولم تعد الطلبات المتزامنة تُسقط الخدمة.')],
    proposedRetest: [],
    diagram: { kind: 'bars', title: l('Longest hang, in minutes', 'أطول تعليق، بالدقائق'), before: 30, after: 5, beforeLabel: l('Before', 'قبل'), afterLabel: l('After the fix', 'بعد الإصلاح') },
  },
  {
    slug: 'government-integration',
    featured: false,
    title: l('Two systems that had to agree', 'نظامان يجب أن يتفقا'),
    area: l('External integration · Integration testing', 'تكامل خارجي · اختبار التكامل'),
    summary: {
      problem: l('Registrations, invoices and statuses had to match between our platform and an external government platform.', 'كان يجب أن تتطابق التسجيلات والفواتير والحالات بين منصتنا ومنصة حكومية خارجية.'),
      role: l('I owned the integration testing, end to end.', 'توليت اختبار التكامل من البداية للنهاية.'),
      outcome: l('I logged more than 95 integration defects.', 'سجّلت أكثر من 95 خللًا في التكامل.'),
    },
    risk: l(
      'When two systems disagree about a registration or an invoice, the customer is the one who has to sort it out.',
      'عندما يختلف نظامان على تسجيل أو فاتورة، يكون العميل هو من يتحمّل تصحيح الأمر.',
    ),
    role: l(
      'I was the only QA engineer on the integration with an external government platform, and I owned its integration testing.',
      'كنت مهندس الجودة الوحيد في التكامل مع منصة حكومية خارجية، وتوليت اختبار التكامل فيه.',
    ),
    approach: [
      l('Individual and group registration.', 'التسجيل الفردي والجماعي.'),
      l('Invoice and status synchronization.', 'مزامنة الفواتير والحالات.'),
      l('Data consistency between the two systems.', 'اتساق البيانات بين النظامين.'),
    ],
    observed: [l('More than 95 integration defects, each logged.', 'أكثر من 95 خللًا في التكامل، سجّلتها كلها.')],
    completedVerification: [],
    proposedRetest: [],
  },
];

/** Case study order, Portfolio 3.0: the interactive lead case, then the three stories with confirmed results from the CV, then the rest. */
export const caseOrder = [
  'payment-disabled-service',
  'concurrent-payments',
  'print-hang',
  'government-integration',
  'bulk-splitting-ownership',
  'partial-external-sync',
  'tenant-validation',
  'localization-name-parsing',
];

export const storyLabels = {
  risk: l('Risk', 'الخطر'),
  role: l('My role', 'دوري'),
  observed: l('What I observed', 'ما لاحظته'),
  approach: l('How I tested it', 'كيف اختبرته'),
  completed: l('Completed verification', 'تحقق تم تنفيذه'),
  /** Portfolio 3.0 case page. */
  risk3: l('Why it mattered', 'لماذا كان مهمًا'),
  explore: l('Explore it', 'جرّبها بنفسك'),
  found: l('What I found', 'ما وجدته'),
  outcome: l('Confirmed result', 'نتيجة مؤكدة'),
  detail: l('Test detail: my part and how I tested it', 'تفاصيل الاختبار: دوري وكيف اختبرت'),
  proposed: l('Proposed retest', 'إعادة اختبار مقترحة'),
  proposedNote: l('Planned steps, not claimed as completed.', 'خطوات مخطط لها، لا يُدَّعى أنها نُفذت.'),
};

/* ------------------------------------------------------------------ */
/* Experience, skills, education                                       */
/* ------------------------------------------------------------------ */

export const experience = [
  {
    id: 'qa-engineer',
    title: l('QA Engineer', 'مهندس ضمان جودة'),
    org: l('Fekra for Artificial Intelligence', 'فكرة للذكاء الاصطناعي'),
    location: l('Amman, Jordan', 'عمّان، الأردن'),
    dates: l('Jul 2026 – Present', 'تموز 2026 – حتى الآن'),
    current: true,
    bullets: [
      l('Sole QA engineer for multi-tenant B2B SaaS products, from requirements review to release readiness input.', 'مهندس ضمان الجودة الوحيد لمنتجات SaaS متعددة المستأجرين، من مراجعة المتطلبات حتى المساهمة في قرار جاهزية الإطلاق.'),
      l('Functional, regression, integration, permissions and Arabic/English localization testing on staging, plus production validation.', 'اختبار وظيفي وانحداري وتكاملي واختبار صلاحيات وتوطين عربي/إنجليزي على بيئة الاختبار، مع التحقق في بيئة الإنتاج.'),
      l('Works in Scrum, directly with developers and the CEO. Separates frontend and backend failures with Chrome DevTools.', 'العمل ضمن Scrum مباشرة مع المطورين والرئيس التنفيذي، وفصل أخطاء الواجهة عن أخطاء الخادم باستخدام Chrome DevTools.'),
      l('Writes bilingual Jira defects with steps, expected and actual results, severity and priority.', 'كتابة تقارير أخطاء ثنائية اللغة في Jira بخطوات ونتائج متوقعة وفعلية وخطورة وأولوية.'),
      l('Uses Claude and ChatGPT to draft test cases and defect reports, always reviewed and approved by me.', 'استخدام Claude وChatGPT لصياغة مسودات حالات الاختبار وتقارير الأخطاء، مع مراجعتي وموافقتي دائمًا.'),
      l('Completed mentoring of a QA intern through a structured weekly training plan.', 'أتممت توجيه متدرب في ضمان الجودة وفق خطة تدريب أسبوعية منظمة.'),
    ],
  },
  {
    id: 'qa-trainee',
    title: l('QA Trainee', 'متدرب ضمان جودة'),
    org: l('University training center', 'مركز تدريب جامعي'),
    location: l('Amman, Jordan', 'عمّان، الأردن'),
    dates: l('Oct 2025 – Jan 2026', 'تشرين الأول 2025 – كانون الثاني 2026'),
    current: false,
    bullets: [
      l('Executed manual test cases for a live web app across functional, regression and integration cycles.', 'نفذت حالات اختبار يدوية لتطبيق ويب فعلي عبر دورات وظيفية وانحدارية وتكاملية.'),
      l('Basic API checks in Postman.', 'فحوصات API أساسية باستخدام Postman.'),
      l('Training exercise: Selenium WebDriver scripts in Java with the Page Object Model for login flows.', 'تمرين تدريبي: سكربتات Selenium WebDriver بلغة Java بنمط Page Object Model لمسارات تسجيل الدخول.'),
    ],
  },
];

export interface SkillGroup {
  id: string;
  title: L;
  note?: L;
  items: L[];
  /** One extra sentence under the items (Phase 07B), e.g. the approved Playwright line (B-11). */
  detail?: L;
  /** Pages on this site that show the skill in use (Phase 07B). Paths without language prefix. */
  evidence?: { to: string; label: L }[];
}

/** Skills block strings (Phase 07B, new wording by Claude). */
export const skillsText = {
  seeIt: l('Where to see it:', 'أين تراها:'),
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'core',
    title: l('Core testing', 'الاختبار الأساسي'),
    items: [
      l('Functional testing', 'الاختبار الوظيفي'),
      l('Regression testing', 'الاختبار الانحداري'),
      l('Integration testing', 'اختبار التكامل'),
      l('Permissions and tenant isolation', 'الصلاحيات وعزل المستأجرين'),
      l('Localization and RTL', 'التوطين والاتجاه من اليمين لليسار'),
      l('Test design: EP, BVA, decision tables, state transitions', 'تصميم الاختبارات: فئات التكافؤ، القيم الحدية، جداول القرار، انتقال الحالات'),
      l('Requirements traceability', 'تتبع المتطلبات'),
    ],
    evidence: [
      { to: 'work', label: l('Case studies', 'دراسات الحالة') },
      { to: 'lab/docutrail', label: l('DocuTrail test design', 'تصميم اختبارات DocuTrail') },
    ],
  },
  {
    id: 'tools',
    title: l('Daily tools', 'أدوات يومية'),
    items: [l('Jira', 'Jira'), l('Google Sheets', 'Google Sheets'), l('Chrome DevTools', 'Chrome DevTools'), l('Brave', 'Brave')],
  },
  {
    id: 'training',
    title: l('Personal projects and training', 'مشاريع شخصية وتدريب'),
    note: l('Not used in production work.', 'لم تُستخدم في عمل إنتاجي.'),
    items: [
      l('Selenium WebDriver with Java, TestNG and Maven (personal projects)', 'Selenium WebDriver مع Java وTestNG وMaven (مشاريع شخصية)'),
      l('Postman and Newman API checks (personal project and training)', 'فحوصات API باستخدام Postman وNewman (مشروع شخصي وتدريب)'),
      l('SQL (self-study)', 'SQL (تعلم ذاتي)'),
      l('Performance testing (introductory)', 'اختبار الأداء (مستوى تمهيدي)'),
      l('Mobile testing (introductory exposure)', 'اختبار تطبيقات الجوال (اطلاع تمهيدي)'),
    ],
    evidence: [{ to: 'lab', label: l('Practice projects in the QA Lab', 'المشاريع التدريبية في مختبر الجودة') }],
  },
  {
    id: 'learning',
    title: l('Currently learning', 'أتعلمها حاليًا'),
    items: [l('TypeScript', 'TypeScript'), l('Playwright', 'Playwright'), l('n8n', 'n8n')],
    // COPY_DECK §7, Q-2 answered by Ibrahim (B-11).
    detail: l(
      "Playwright: learning; used at work, with Claude's help, for a concurrent-payments stress test.",
      'Playwright: أتعلمه حاليًا، واستخدمته في العمل بمساعدة Claude لاختبار ضغط على مدفوعات متزامنة.',
    ),
  },
  {
    id: 'ai',
    title: l('AI-assisted documentation', 'التوثيق بمساعدة الذكاء الاصطناعي'),
    note: l('Drafting support under my review.', 'دعم في الصياغة تحت مراجعتي.'),
    items: [l('Claude', 'Claude'), l('ChatGPT', 'ChatGPT')],
    evidence: [{ to: 'lab/ai-workflow', label: l('How I use AI in QA', 'كيف أستخدم الذكاء الاصطناعي في الاختبار') }],
  },
];

export const education = [
  {
    id: 'ba',
    degree: l('B.A. in Sports Management and Training', 'بكالوريوس في الإدارة والتدريب الرياضي'),
    school: l('The Hashemite University', 'الجامعة الهاشمية'),
    dates: l('2018 – 2022', '2018 – 2022'),
  },
];

export const certificates = [
  {
    id: 'istqb',
    title: l('ISTQB Certified Tester – Foundation Level (CTFL 4.0.1)', 'ISTQB مختبِر معتمد – المستوى التأسيسي (CTFL 4.0.1)'),
    date: l('Feb 2026', 'شباط 2026'),
    inProgress: false,
  },
  {
    id: 'field-training',
    title: l('QA field training', 'تدريب ميداني في ضمان الجودة'),
    date: l('Apr 2026', 'نيسان 2026'),
    inProgress: false,
  },
  {
    id: 'manual-selenium',
    title: l('Manual Software Testing; Automation Testing with Selenium (course)', 'اختبار البرمجيات اليدوي؛ الاختبار الآلي بـ Selenium (دورة)'),
    date: l('Dec 2025', 'كانون الأول 2025'),
    inProgress: false,
  },
  {
    id: 'ai-automation',
    title: l('QA Automation with AI: Playwright, n8n', 'أتمتة الاختبار بالذكاء الاصطناعي: Playwright وn8n'),
    date: l('In progress', 'قيد الدراسة'),
    inProgress: true,
  },
];

export const languages = [
  { id: 'ar', name: l('Arabic', 'العربية'), level: l('Native', 'اللغة الأم') },
  { id: 'en', name: l('English', 'الإنجليزية'), level: l('Professional working proficiency', 'كفاءة مهنية في العمل') },
];

export const services = [
  {
    id: 'manual',
    title: l('Manual test design and execution', 'تصميم وتنفيذ الاختبارات اليدوية'),
    body: l('Test cases traced to your requirements, run in the UI with evidence for every result.', 'حالات اختبار مرتبطة بمتطلباتك، تُنفذ عبر الواجهة مع دليل لكل نتيجة.'),
  },
  {
    id: 'release',
    title: l('Regression before a release', 'اختبار انحداري قبل الإطلاق'),
    body: l('A focused pass over the flows that cost you most when they break: payments, permissions, data sync.', 'مراجعة مركّزة للمسارات الأكثر كلفة عند تعطلها: الدفع، الصلاحيات، مزامنة البيانات.'),
  },
  {
    id: 'l10n',
    title: l('Arabic and RTL testing', 'اختبار العربية والاتجاه من اليمين لليسار'),
    body: l('Layout direction, translated data, Arabic input and printed reports checked by a native speaker.', 'اتجاه التخطيط، البيانات المترجمة، الإدخال العربي والتقارير المطبوعة يفحصها متحدث أصلي.'),
  },
  {
    id: 'docs',
    title: l('QA documentation', 'توثيق ضمان الجودة'),
    body: l('Test plans, traceability matrices and clear bug reports your developers can act on.', 'خطط اختبار ومصفوفات تتبع وتقارير أخطاء واضحة يستطيع مطوروك العمل بها.'),
  },
];

/* ------------------------------------------------------------------ */
/* AI-assisted workflow (summary of ai-assisted-qa/workflow.md)        */
/* ------------------------------------------------------------------ */

export const aiWorkflow = {
  title: l('AI-assisted QA, with a human in charge', 'اختبار بمساعدة الذكاء الاصطناعي، والقرار للإنسان'),
  intro: l(
    'Claude and ChatGPT help me draft documentation. They do not run tests, decide results or post anything. Every final decision is mine.',
    'يساعدني Claude وChatGPT في صياغة الوثائق. لا يشغّلان الاختبارات ولا يقرران النتائج ولا ينشران شيئًا. كل قرار نهائي يعود لي.',
  ),
  steps: [
    { ai: l('Lists rules, fields, limits, roles and affected features from the requirement.', 'يستخرج القواعد والحقول والحدود والأدوار والميزات المتأثرة من المتطلب.'), me: l('I check the list against the story and my product knowledge.', 'أراجع القائمة مقابل القصة ومعرفتي بالمنتج.'), title: l('Requirement analysis', 'تحليل المتطلب') },
    { ai: l('Drafts up to 7 numbered clarification questions before any test file exists.', 'يصوغ حتى 7 أسئلة توضيحية مرقّمة قبل إنشاء أي ملف اختبار.'), me: l('I choose which questions go to the product owner and get the answers.', 'أختار الأسئلة التي تذهب لمالك المنتج وأحصل على الإجابات.'), title: l('Clarification questions', 'أسئلة التوضيح') },
    { ai: l('Derives test data from the requirement, such as N-1 / N / N+1 boundaries.', 'يشتق بيانات الاختبار من المتطلب، مثل الحدود N-1 / N / N+1.'), me: l('I reject random or vague data and supply real staging records when needed.', 'أرفض البيانات العشوائية أو المبهمة وأوفر سجلات حقيقية من بيئة الاختبار عند الحاجة.'), title: l('Test data', 'بيانات الاختبار') },
    { ai: l('Drafts test cases mapped to requirements and grouped by category.', 'يصوغ حالات اختبار مرتبطة بالمتطلبات ومصنفة حسب الفئة.'), me: l('I remove duplicates, fix expected results and add cases from risk knowledge.', 'أحذف المكرر وأصحح النتائج المتوقعة وأضيف حالات من معرفتي بالمخاطر.'), title: l('Draft and human review', 'المسودة والمراجعة البشرية') },
    { ai: l('Nothing. Execution is manual.', 'لا شيء. التنفيذ يدوي.'), me: l('I run every test in the UI and collect evidence.', 'أنفذ كل اختبار عبر الواجهة وأجمع الأدلة.'), title: l('Manual execution', 'التنفيذ اليدوي') },
    { ai: l('Classifies results only from the evidence I give. Weak evidence stays Not Run.', 'يصنف النتائج بناءً على الأدلة التي أقدمها فقط. الدليل الضعيف يبقى "لم يُنفَّذ".'), me: l('I confirm every final status.', 'أؤكد كل حالة نهائية.'), title: l('Evidence review', 'مراجعة الأدلة') },
    { ai: l('Drafts the bug report: bilingual title, steps, expected and actual, severity with a reason.', 'يصوغ تقرير الخلل: عنوان ثنائي اللغة، خطوات، متوقع وفعلي، وخطورة مع السبب.'), me: l('I correct facts, choose the assignee and links.', 'أصحح الوقائع وأختار المسؤول والروابط.'), title: l('Bug draft', 'مسودة الخلل') },
    { ai: l('Creates the Jira issue only after I approve the exact text.', 'لا يُنشئ تذكرة Jira إلا بعد موافقتي على النص بالضبط.'), me: l('I approve, and I write Jira comments myself.', 'أوافق، وأكتب تعليقات Jira بنفسي.'), title: l('Human approval before Jira', 'موافقة بشرية قبل Jira') },
    { ai: l('Drafts retest notes and regression scope.', 'يصوغ ملاحظات إعادة الاختبار ونطاق الاختبار الانحداري.'), me: l('I retest with the same data and close or reopen the issue.', 'أعيد الاختبار بالبيانات نفسها وأغلق التذكرة أو أعيد فتحها.'), title: l('Retest', 'إعادة الاختبار') },
  ],
  labels: { ai: l('Assistant drafts', 'المساعد يصوغ'), me: l('I decide', 'أنا أقرر') },
  guardrailsTitle: l('Guardrails', 'ضوابط'),
  guardrails: [
    l('No invented behavior, messages, causes or IDs. Anything unconfirmed is marked as such.', 'لا اختلاق لسلوك أو رسائل أو أسباب أو معرّفات. وكل ما لم يُؤكَّد يُعلَّم بذلك.'),
    l('No auto-pass: a test is never marked Pass without execution evidence.', 'لا نجاح تلقائي: لا تُعلَّم أي حالة "ناجحة" دون دليل تنفيذ.'),
    l('No unattended execution. Nothing is sent or posted without my go-ahead on the exact content.', 'لا تنفيذ دون إشراف، ولا يُرسل أو يُنشر شيء دون موافقتي على المحتوى بالضبط.'),
    l('Production data stays out of prompts unless a specific defect needs it.', 'تبقى بيانات الإنتاج خارج الطلبات إلا إذا احتاجها خلل محدد.'),
  ],
  ownership: l(
    'The assistant is fast at structure and consistency. Deciding what matters this week, what counts as a defect and whether a fix brought back an old bug stays with me.',
    'المساعد سريع في الترتيب والاتساق. أما تحديد ما يهم هذا الأسبوع، وما يُعد خللًا، وما إذا أعاد إصلاحٌ خللًا قديمًا، فيبقى مسؤوليتي.',
  ),
};

/* ------------------------------------------------------------------ */
/* DocuTrail editorial content                                         */
/* ------------------------------------------------------------------ */

/** DocuTrail lives under the QA Lab since Phase 06B (IA §8, D-011 option A). Paths have no language prefix. */
export const DOCUTRAIL = 'lab/docutrail';

/**
 * Old one-page anchors on /work/docutrail/ → the pages that hold them now (IA §8). Used by the
 * static redirect page and the in-app redirect; a value may carry its own #hash.
 */
export const docutrailHashMap: Record<string, string> = {
  explorer: `${DOCUTRAIL}/cases`,
  requirements: `${DOCUTRAIL}/requirements`,
  reports: `${DOCUTRAIL}/reports`,
  'bug-template': `${DOCUTRAIL}/reports#bug-template`,
  files: `${DOCUTRAIL}/reports#files`,
};

/**
 * Sections that left the home page in Phase 04C (B-24). An old link such as /#experience
 * goes to the section's new place; the value is a path without language and may carry a #hash.
 */
export const homeHashMap: Record<string, string> = {
  experience: '#about',
  skills: '#about',
  'hero-glance': '#about',
  work: '#case-studies',
  'personal-projects': 'lab#lab-practice',
};

export const docutrailText = {
  title: l('DocuTrail: manual test design', 'DocuTrail: تصميم اختبارات يدوية'),
  /** Overview and its pages under /lab/docutrail/ (Phase 06B). New wording by Claude (D-045); counts come from the CSV. */
  inside: {
    title: l('Inside the project', 'داخل المشروع'),
    cases: l('All {n} test cases, with search and filters by module, category and priority.', 'كل حالات الاختبار ({n})، مع البحث والتصفية حسب الوحدة والفئة والأولوية.'),
    requirements: l('{n} requirements, each with the cases that cover it.', '{n} متطلبًا، ولكل منها الحالات التي تغطيه.'),
    reports: l('{n} example bug reports, the bug report template and the test summary template.', '{n} تقارير أخطاء نموذجية، وقالب تقرير الخطأ، وقالب ملخص الاختبار.'),
  },
  statsTitle: l('In numbers', 'بالأرقام'),
  sample: {
    title: l('A sample test case', 'نموذج حالة اختبار'),
    open: l('Open the full case', 'افتح الحالة كاملة'),
  },
  meta: {
    cases: l(
      'Search and filter the 52 designed test cases of DocuTrail, a fictional project. None was executed.',
      'ابحث وصفِّ حالات الاختبار الـ52 المصممة لمشروع DocuTrail الوهمي. لم يُنفَّذ أي منها.',
    ),
    // Detail pages (Phase 09): the item's own name comes first, then one of these.
    caseDetail: l('A designed test case from DocuTrail, a fictional project. Not executed.', 'حالة اختبار مصممة من مشروع DocuTrail الوهمي. لم تُنفَّذ.'),
    requirementDetail: l(
      'A requirement from DocuTrail, a fictional project, with the test cases designed for it.',
      'متطلب من مشروع DocuTrail الوهمي مع حالات الاختبار المصممة له.',
    ),
    reportDetail: l(
      'An illustrative bug report written for DocuTrail, a fictional project. Not from a real test run.',
      'تقرير خطأ توضيحي كُتب لمشروع DocuTrail الوهمي، وليس من تنفيذ حقيقي.',
    ),
  },
  tagline: l(
    'A fictional multi-tenant document-processing SaaS, specified for this portfolio to show how I plan and design tests.',
    'منصة SaaS وهمية متعددة المستأجرين لمعالجة المستندات، صُممت لهذا الملف لتوضيح طريقتي في تخطيط الاختبارات وتصميمها.',
  ),
  disclaimer: l(
    'There is no running application and no test was executed. Every case is Not Run, so there is no pass rate. Data is synthetic.',
    'لا يوجد تطبيق فعلي ولم يُنفَّذ أي اختبار. كل الحالات "لم تُنفَّذ"، لذلك لا توجد نسبة نجاح. البيانات مصطنعة.',
  ),
  stats: {
    cases: l('test cases', 'حالة اختبار'),
    requirements: l('requirements', 'متطلبًا'),
    linked: l('requirements linked to cases', 'متطلبات مرتبطة بحالات'),
    executed: l('executed', 'حالة منفذة'),
    linkedNote: l('Design linkage only, not execution.', 'ربط في التصميم فقط، لا تنفيذ.'),
    executedNote: l('No pass rate is shown because nothing ran.', 'لا تُعرض نسبة نجاح لأن شيئًا لم يُنفَّذ.'),
  },
  tabs: {
    why: l('Why these cases', 'لماذا هذه الحالات'),
    explorer: l('Test explorer', 'مستكشف الحالات'),
    requirements: l('Requirements', 'المتطلبات'),
    reports: l('Illustrative reports', 'تقارير توضيحية'),
    files: l('Files', 'الملفات'),
  },
  why: {
    intro: l(
      'The test plan starts from what can hurt a customer, then uses decision tables and a risk matrix to decide where cases go.',
      'تبدأ خطة الاختبار مما قد يضر العميل، ثم تستخدم جداول القرار ومصفوفة المخاطر لتحديد أين توضع الحالات.',
    ),
    risksTitle: l('Risk matrix (from the workbook)', 'مصفوفة المخاطر (من ملف العمل)'),
    decisionTitle: l('Decision tables (from the workbook)', 'جداول القرار (من ملف العمل)'),
    techniquesTitle: l('Techniques from the test plan', 'الأساليب من خطة الاختبار'),
    columns: {
      risk: l('Risk', 'الخطر'),
      reqs: l('Requirements', 'المتطلبات'),
      impact: l('Impact', 'الأثر'),
      likelihood: l('Likelihood', 'الاحتمال'),
      score: l('Score', 'الدرجة'),
      mitigation: l('How cases target it', 'كيف تستهدفه الحالات'),
      rule: l('Rule', 'القاعدة'),
      condition: l('Condition', 'الشرط'),
      input: l('Input / state', 'المدخل / الحالة'),
      decision: l('Expected decision', 'القرار المتوقع'),
      tests: l('Test IDs', 'معرّفات الحالات'),
    },
  },
  explorer: {
    search: l('Search cases', 'ابحث في الحالات'),
    searchPlaceholder: l('ID, title, data or expected result', 'المعرّف أو العنوان أو البيانات أو النتيجة'),
    module: l('Module', 'الوحدة'),
    category: l('Category', 'الفئة'),
    priority: l('Priority', 'الأولوية'),
    all: l('All', 'الكل'),
    reset: l('Reset filters', 'إعادة ضبط الفلاتر'),
    results: l('{n} of {total} cases', '{n} من {total} حالة'),
    emptyTitle: l('No cases match these filters.', 'لا توجد حالات تطابق هذه الفلاتر.'),
    emptyBody: l('Try a different word or reset the filters.', 'جرّب كلمة أخرى أو أعد ضبط الفلاتر.'),
    showDetails: l('Show details', 'عرض التفاصيل'),
    permalink: l('Link to this case', 'رابط هذه الحالة'),
  },
  requirements: {
    intro: l(
      'Each requirement joins to its cases through the Requirement / AC column. Linkage shows design coverage. Execution is listed separately and is Not Run for all.',
      'يرتبط كل متطلب بحالاته عبر عمود Requirement / AC. الربط يوضح تغطية التصميم، والتنفيذ معروض بشكل منفصل وهو "لم يُنفَّذ" للجميع.',
    ),
    linkage: l('Linked in design', 'مرتبط في التصميم'),
  },
  reports: {
    intro: l(
      'Six example bug reports written against the fictional app to show reporting style. They are not real findings.',
      'ستة تقارير أخطاء نموذجية كُتبت للتطبيق الوهمي لتوضيح أسلوب كتابة التقارير. ليست نتائج حقيقية.',
    ),
  },
  bugTemplate: {
    title: l('Bug report template', 'قالب تقرير الخطأ'),
    intro: l(
      'The format every report above follows. Severity reflects impact; priority reflects urgency, each with a one-line reason.',
      'الصيغة التي تتبعها كل التقارير أعلاه. الخطورة تعكس الأثر، والأولوية تعكس الإلحاح، ولكلٍّ منهما سبب في سطر واحد.',
    ),
    fields: [
      { name: l('Title (English | Arabic)', 'العنوان (إنجليزي | عربي)'), hint: l('What breaks, where, and under which condition.', 'ما الذي يتعطل وأين وتحت أي شرط.') },
      { name: l('Severity', 'الخطورة'), hint: l('Critical / Major / Minor / Trivial, with the reason.', 'حرجة / كبيرة / بسيطة / شكلية، مع السبب.') },
      { name: l('Priority', 'الأولوية'), hint: l('Highest / High / Medium / Low, with the reason.', 'الأعلى / عالية / متوسطة / منخفضة، مع السبب.') },
      { name: l('Reproducibility', 'قابلية التكرار'), hint: l('Always, or the exact condition when it happens.', 'دائمًا، أو الشرط الدقيق لحدوثه.') },
      { name: l('Linked', 'الربط'), hint: l('Requirement and test case IDs.', 'معرّفات المتطلب وحالة الاختبار.') },
      { name: l('Environment', 'البيئة'), hint: l('Environment, build, device and browser.', 'البيئة والإصدار والجهاز والمتصفح.') },
      { name: l('Description', 'الوصف'), hint: l('One or two sentences on the behavior.', 'جملة أو جملتان عن السلوك.') },
      { name: l('Preconditions', 'الشروط المسبقة'), hint: l('Roles, data and state needed before step 1.', 'الأدوار والبيانات والحالة المطلوبة قبل الخطوة الأولى.') },
      { name: l('Steps to reproduce', 'خطوات إعادة الإنتاج'), hint: l('Numbered, one action per step, with the exact data.', 'مرقّمة، إجراء واحد في كل خطوة، مع البيانات بالضبط.') },
      { name: l('Expected result', 'النتيجة المتوقعة'), hint: l('Taken from the requirement, not from opinion.', 'مأخوذة من المتطلب، لا من الرأي.') },
      { name: l('Actual result', 'النتيجة الفعلية'), hint: l('What happened; unconfirmed points written as "appears".', 'ما حدث فعلًا، والنقاط غير المؤكدة تُكتب بصيغة "يبدو".') },
      { name: l('Business impact', 'الأثر على العمل'), hint: l('Who is affected and what it costs them.', 'من يتأثر وما الكلفة عليه.') },
      { name: l('Evidence', 'الأدلة'), hint: l('Recording, screenshots, times, records.', 'تسجيل شاشة، لقطات، أوقات، سجلات.') },
    ],
    severityTitle: l('Severity guide', 'دليل الخطورة'),
  },
  reportPage: {
    description: l('Description', 'الوصف'),
    preconditions: l('Preconditions', 'الشروط المسبقة'),
    steps: l('Steps to reproduce', 'خطوات إعادة الإنتاج'),
    impact: l('Business impact', 'الأثر على العمل'),
    evidence: l('Evidence reference', 'مرجع الأدلة'),
    environment: l('Environment', 'البيئة'),
    reproducibility: l('Reproducibility', 'قابلية التكرار'),
    sourceNote: l('Full report text in English, as in the source file.', 'نص التقرير الكامل بالإنجليزية كما في ملف المصدر.'),
  },
  summaryTemplate: {
    title: l('Test summary report', 'تقرير ملخص الاختبار'),
    body: l(
      'The project includes a test summary report template for a future cycle: execution by category, defects by severity, exit criteria and a Go / No-Go recommendation. All fields are empty because nothing was executed.',
      'يتضمن المشروع قالب تقرير ملخص لدورة اختبار مستقبلية: التنفيذ حسب الفئة، الأخطاء حسب الخطورة، معايير الخروج، وتوصية بالإطلاق أو عدمه. كل الحقول فارغة لأن شيئًا لم يُنفَّذ.',
    ),
  },
  downloads: {
    workbook: l('Download the workbook (.xlsx)', 'تحميل ملف العمل (.xlsx)'),
    workbookNote: l(
      'Original file, unchanged: Test Cases, RTM, Summary, Decision Tables and Risk Matrix sheets.',
      'الملف الأصلي دون تعديل: أوراق الحالات، مصفوفة التتبع، الملخص، جداول القرار، ومصفوفة المخاطر.',
    ),
  },
  techniques: [
    { name: l('Equivalence partitioning', 'تقسيم فئات التكافؤ'), use: l('Latin vs non-Latin input, readable vs unreadable documents, service on vs off.', 'إدخال لاتيني وغير لاتيني، مستندات مقروءة وغير مقروءة، خدمة مفعّلة وموقوفة.') },
    { name: l('Boundary value analysis', 'تحليل القيم الحدية'), use: l('Upload limit at 100 and 101; batch limit at 25, 26 and 27 with a supplementary page.', 'حد الرفع عند 100 و101؛ حد الدفعة عند 25 و26 و27 مع صفحة إضافية.') },
    { name: l('Decision tables', 'جداول القرار'), use: l('Credits purchase: service state × role × package.', 'شراء الرصيد: حالة الخدمة × الدور × الباقة.') },
    { name: l('State transitions', 'انتقال الحالات'), use: l('Batch: Draft → Submitted → Accepted / Rejected, delete and re-submit.', 'الدفعة: مسودة ← مُرسلة ← مقبولة / مرفوضة، والحذف وإعادة الإرسال.') },
  ],
};

/** Values copied from the workbook's Risk Matrix sheet. Score = impact × likelihood. */
export const riskMatrix = [
  { risk: l('Unauthorized charge', 'خصم غير مستحق'), reqs: ['REQ-12'], impact: 5, likelihood: 3, mitigation: l('Recheck service eligibility before charging.', 'إعادة فحص أهلية الخدمة قبل الخصم.') },
  { risk: l('Tenant exposure', 'انكشاف بيانات المستأجر'), reqs: ['REQ-01', 'REQ-15'], impact: 5, likelihood: 3, mitigation: l('Check role permissions and direct navigation.', 'فحص صلاحيات الأدوار والوصول المباشر بالرابط.') },
  { risk: l('Wrong document owner', 'مالك مستند خاطئ'), reqs: ['REQ-05', 'REQ-06', 'REQ-14'], impact: 5, likelihood: 3, mitigation: l('Compare owner fields across split boundaries.', 'مقارنة حقول المالك عبر حدود التقسيم.') },
  { risk: l('Stale partner data', 'بيانات شريك قديمة'), reqs: ['REQ-08', 'REQ-09', 'REQ-10', 'REQ-11'], impact: 4, likelihood: 4, mitigation: l('Compare local and partner references after sync.', 'مقارنة المراجع المحلية ومراجع الشريك بعد المزامنة.') },
  { risk: l('Processing stalls', 'تعثر المعالجة'), reqs: ['REQ-03', 'REQ-04', 'REQ-07'], impact: 4, likelihood: 3, mitigation: l('Exercise retries, failed extraction and paging.', 'اختبار إعادة المحاولة وفشل الاستخراج والتنقل بين الصفحات.') },
  { risk: l('Input or locale errors', 'أخطاء الإدخال أو اللغة'), reqs: ['REQ-02', 'REQ-13'], impact: 3, likelihood: 3, mitigation: l('Check field validation and both report directions.', 'فحص التحقق من الحقول واتجاهَي التقارير.') },
];

/** Values copied from the workbook's Decision Tables sheet. */
export const decisionTable = [
  { rule: 'D1', condition: l('Service disabled', 'الخدمة موقوفة'), input: l('Before checkout', 'قبل الدفع'), decision: l('Reject before charge', 'الرفض قبل الخصم'), tests: ['TC-021'] },
  { rule: 'D2', condition: l('Service enabled', 'الخدمة مفعّلة'), input: l('Valid purchase', 'شراء صالح'), decision: l('Allow purchase', 'السماح بالشراء'), tests: ['TC-022'] },
  { rule: 'D3', condition: l('Service disabled', 'الخدمة موقوفة'), input: l('At confirmation', 'عند التأكيد'), decision: l('Reject before charge', 'الرفض قبل الخصم'), tests: ['TC-046'] },
  { rule: 'D4', condition: l('Operator', 'المشغّل'), input: l('Settings or billing', 'الإعدادات أو الفوترة'), decision: l('Deny both direct URLs', 'منع الرابطين المباشرين'), tests: ['TC-027', 'TC-052'] },
  { rule: 'D5', condition: l('Tenant Admin', 'مدير المستأجر'), input: l('Own tenant', 'مستأجره'), decision: l('Allow both pages', 'السماح بالصفحتين'), tests: ['TC-051'] },
  { rule: 'D6', condition: l('Platform Admin', 'مدير المنصة'), input: l('Tenant records', 'سجلات المستأجر'), decision: l('Deny record access', 'منع الوصول للسجلات'), tests: ['TC-028'] },
  { rule: 'D7', condition: l('Temporary conflict', 'تعارض مؤقت'), input: l('Retry budget available', 'رصيد إعادة المحاولة متاح'), decision: l('Retry processing', 'إعادة المعالجة'), tests: ['TC-008', 'TC-034'] },
  { rule: 'D8', condition: l('Temporary conflict', 'تعارض مؤقت'), input: l('Three retries exhausted', 'استُنفدت ثلاث محاولات'), decision: l('Mark Failed', 'التعليم كفاشل'), tests: ['TC-033'] },
];

/** Six illustrative bug reports from bug-reports/illustrative-bug-reports.md. */
export const illustrativeReports = [
  {
    id: 'BUG-001',
    title: l('Credits purchase takes payment while the service is disabled for the tenant', 'شراء الرصيد يخصم الدفعة بينما الخدمة موقوفة للجهة'),
    severity: 'Critical', priority: 'Highest', requirement: 'REQ-12', cases: ['TC-021'],
    expected: l('Purchase refused before the payment step. No payment recorded.', 'يُرفض الشراء قبل خطوة الدفع، ولا تُسجَّل أي دفعة.'),
    actual: l('Payment succeeds and the credit balance is unchanged.', 'ينجح الدفع ولا يتغير الرصيد.'),
    impact: l('Customers pay for a service they cannot use.', 'يدفع العملاء ثمن خدمة لا يمكنهم استخدامها.'),
  },
  {
    id: 'BUG-002',
    title: l('Supplementary page stays in the first batch after auto-split', 'الصفحة الإضافية تبقى في الدفعة الأولى بعد التقسيم'),
    severity: 'Major', priority: 'High', requirement: 'REQ-06', cases: ['TC-013', 'TC-014'],
    expected: l('The page is linked to its owner inside batch "- 2"; review lists show only the current batch.', 'ترتبط الصفحة بمالكها داخل الدفعة "- 2"، وتعرض قوائم المراجعة الدفعة الحالية فقط.'),
    actual: l('Batch "- 1" shows the page as Needs review and offers records from "- 2".', 'تعرض الدفعة "- 1" الصفحة كبحاجة لمراجعة وتقترح سجلات من "- 2".'),
    impact: l('Documents can be attached to records in the wrong batch.', 'قد تُرفق مستندات بسجلات في دفعة خاطئة.'),
  },
  {
    id: 'BUG-003',
    title: l('Records table fails to load after splitting from the last page', 'فشل تحميل جدول السجلات بعد التقسيم من الصفحة الأخيرة'),
    severity: 'Minor', priority: 'Medium', requirement: 'REQ-07', cases: ['TC-015'],
    expected: l('The table loads the last valid page.', 'يحمّل الجدول آخر صفحة صالحة.'),
    actual: l('"Failed to load table data" until the user goes to page 1.', 'تظهر "Failed to load table data" حتى ينتقل المستخدم للصفحة 1.'),
    impact: l('Users think the split lost their records.', 'يظن المستخدمون أن التقسيم أضاع سجلاتهم.'),
  },
  {
    id: 'BUG-004',
    title: l('Deleting a batch returns partner-deleted records to the list without a batch', 'حذف الدفعة يعيد سجلات محذوفة عند الشريك بدون دفعة'),
    severity: 'Major', priority: 'High', requirement: 'REQ-09', cases: ['TC-018'],
    expected: l('"Record not found" from the partner counts as already deleted.', 'رد "Record not found" من الشريك يُعد حذفًا مسبقًا.'),
    actual: l('The record reappears with no batch and a "Delete failed" label.', 'يعود السجل دون دفعة مع وسم "Delete failed".'),
    impact: l('Orphan records pile up.', 'تتراكم سجلات يتيمة.'),
  },
  {
    id: 'BUG-005',
    title: l('Re-submitting after deletion at the partner fails on the first attempt', 'أول محاولة لإعادة الإرسال تفشل بعد حذف الدفعة عند الشريك'),
    severity: 'Major', priority: 'High', requirement: 'REQ-10', cases: ['TC-019'],
    expected: l('The first attempt succeeds with a new partner reference.', 'تنجح المحاولة الأولى بمرجع شريك جديد.'),
    actual: l('The first attempt fails and the old reference is still shown; the second succeeds.', 'تفشل المحاولة الأولى ويبقى المرجع القديم ظاهرًا، وتنجح الثانية.'),
    impact: l('Users learn to submit twice.', 'يتعلم المستخدمون الإرسال مرتين.'),
  },
  {
    id: 'BUG-006',
    title: l('Middle-name particle "BIN" is moved into the last name', 'نقل "BIN" من الاسم الأوسط إلى اسم العائلة'),
    severity: 'Major', priority: 'High', requirement: 'REQ-14', cases: ['TC-025'],
    expected: l('First "AHMAD", Middle "BIN YUSOF", Last "RAHMAN".', 'الأول "AHMAD"، الأوسط "BIN YUSOF"، العائلة "RAHMAN".'),
    actual: l('Middle is empty; Last is "BIN YUSOF RAHMAN".', 'الأوسط فارغ، والعائلة "BIN YUSOF RAHMAN".'),
    impact: l('Records need manual correction before submission.', 'تحتاج السجلات لتصحيح يدوي قبل الإرسال.'),
  },
];

/** Labels for raw data values (categories, priorities, modules) shown in Arabic. */
export const valueLabels: Record<string, L> = {
  'Happy Path': l('Happy Path', 'المسار السليم'),
  Negative: l('Negative', 'سلبي'),
  'Edge Case': l('Edge Case', 'حالة طرفية'),
  Regression: l('Regression', 'انحداري'),
  Localization: l('Localization', 'توطين'),
  Permissions: l('Permissions', 'صلاحيات'),
  Highest: l('Highest', 'الأعلى'),
  High: l('High', 'عالية'),
  Medium: l('Medium', 'متوسطة'),
  Low: l('Low', 'منخفضة'),
  Critical: l('Critical', 'حرجة'),
  Major: l('Major', 'كبيرة'),
  Minor: l('Minor', 'بسيطة'),
  'Not Run': l('Not Run', 'لم يُنفَّذ'),
  Covered: l('Covered', 'مغطّى'),
  'User Management': l('User Management', 'إدارة المستخدمين'),
  'Bulk Processing': l('Bulk Processing', 'المعالجة المجمّعة'),
  'Batch Management': l('Batch Management', 'إدارة الدفعات'),
  'Partner Integration': l('Partner Integration', 'التكامل مع الشريك'),
  'Status Sync': l('Status Sync', 'مزامنة الحالة'),
  'Billing & Credits': l('Billing & Credits', 'الفوترة والرصيد'),
  'Data Extraction': l('Data Extraction', 'استخراج البيانات'),
  'Access Control': l('Access Control', 'التحكم بالوصول'),
};

/* ------------------------------------------------------------------ */
/* Portfolio 3.0 home (direction A "Trace"). New wording by Claude     */
/* from Ibrahim's own material (CONTENT_STRATEGY §2–§7); V3-D-008.     */
/* ------------------------------------------------------------------ */

export const home = {
  /**
   * Refinement R3: four stages, one question each, walked through one real case (S-01, rule
   * corrected in D-039). The scenario panel changes with the stage; no example chips.
   */
  approach: {
    title: l('How I test', 'كيف أختبر'),
    caseLink: l('Read the full case', 'اقرأ الحالة كاملة'),
    scenario: l('One real case, stage by stage', 'حالة حقيقية واحدة، مرحلة بمرحلة'),
    stages: [
      {
        id: 'understand',
        title: l('Understand', 'أفهم'),
        q: l('What should happen?', 'ما الذي يجب أن يحدث؟'),
        k: l('The rule', 'القاعدة'),
        v: l(
          'Buying credits adds them to the account, even while the service is switched off. The service stays off until it is turned on.',
          'شراء الرصيد يضيفه إلى الحساب حتى لو كانت الخدمة موقوفة، وتبقى الخدمة موقوفة حتى تُفعَّل.',
        ),
      },
      {
        id: 'design',
        title: l('Design', 'أصمّم'),
        q: l('Which scenarios prove it?', 'أي السيناريوهات تثبت ذلك؟'),
        k: l('Scenarios', 'السيناريوهات'),
        rows: [
          [l('Service on, buy credits', 'الخدمة مفعّلة، شراء رصيد'), l('credits added', 'يُضاف الرصيد')],
          [l('Service off, buy credits', 'الخدمة موقوفة، شراء رصيد'), l('credits added, service stays off', 'يُضاف الرصيد وتبقى الخدمة موقوفة')],
        ],
      },
      {
        id: 'investigate',
        title: l('Investigate', 'أحقّق'),
        q: l('What actually happens?', 'ما الذي يحدث فعلًا؟'),
        k: l('On staging, service off', 'على بيئة الاختبار، والخدمة موقوفة'),
        rows: [
          [l('Payment', 'الدفع'), l('accepted', 'مقبول')],
          [l('Credits', 'الرصيد'), l('not added', 'لم يُضف')],
        ],
        bad: 1,
      },
      {
        id: 'verify',
        title: l('Verify', 'أتحقّق'),
        q: l('Is it fixed, and can I prove it?', 'هل أُصلح، وهل أستطيع إثبات ذلك؟'),
        k: l('Status', 'الحالة'),
        v: l(
          'Reported as one defect against the acceptance criteria. The retest is planned: buy with the service off, credits must be added. Not claimed as done.',
          'أُبلغ عنه كخلل واحد مقابل معايير القبول. إعادة الاختبار مخطط لها: شراء والخدمة موقوفة، ويجب أن يُضاف الرصيد. لا يُدَّعى أنها نُفذت.',
        ),
      },
    ],
  },
  /**
   * Refinement R3: AI and automation on the home page (owner decision 17). AI-assisted QA and test
   * automation are kept apart. Every line comes from aiWorkflow, a case study or a public repo.
   */
  /**
   * Refinement round 2 (V3-R-12): the tools I use, as compact tiles. Every tile comes from the CV
   * (experience bullets, skillGroups); the "where" line says honestly where each one is used.
   */
  tools: {
    title: l('Tools I use', 'أدواتي'),
    lede: l('What I work with every day, and what I use in my own projects.', 'ما أعمل به يوميًا، وما أستخدمه في مشاريعي الخاصة.'),
    items: [
      { id: 'jira', mono: 'Ji', name: 'Jira', kind: l('Defect tracking', 'تتبع الأخطاء'), where: l('Daily · bilingual bug reports', 'يوميًا · تقارير أخطاء بلغتين') },
      { id: 'devtools', mono: 'Dt', name: 'Chrome DevTools', kind: l('Investigation', 'التحقيق'), where: l('Daily · frontend or backend?', 'يوميًا · واجهة أم خادم؟') },
      { id: 'sheets', mono: 'Gs', name: 'Google Sheets', kind: l('Test cases', 'حالات الاختبار'), where: l('Daily at work', 'يوميًا في العمل') },
      { id: 'ai', mono: 'AI', name: 'Claude · ChatGPT', kind: l('AI assistants', 'مساعدات ذكاء اصطناعي'), where: l('Daily · drafts I review', 'يوميًا · مسودات أراجعها') },
      { id: 'playwright', mono: 'Pw', name: 'Playwright', kind: l('Automation', 'الأتمتة'), where: l('Learning · used for a stress test at work', 'أتعلمها · استخدمتها لاختبار ضغط في العمل') },
      { id: 'selenium', mono: 'Se', name: 'Selenium · Java', kind: l('UI automation', 'أتمتة الواجهات'), where: l('Personal projects · Page Object Model', 'مشاريع شخصية · Page Object Model') },
      { id: 'postman', mono: 'Pm', name: 'Postman · Newman', kind: l('API testing', 'اختبار API'), where: l('Personal project and training', 'مشروع شخصي وتدريب') },
      { id: 'sql', mono: 'Sq', name: 'SQL', kind: l('Data checks', 'فحص البيانات'), where: l('Self-study', 'تعلم ذاتي') },
    ],
  },
  ai: {
    title: l('AI and automation', 'الذكاء الاصطناعي والأتمتة'),
    lede: l('The assistant drafts. I decide. Evidence settles the result.', 'المساعد يصوغ، وأنا أقرّر، والدليل يحسم النتيجة.'),
    more: l('See my AI workflow', 'طريقتي مع الذكاء الاصطناعي'),
    aiTab: l('AI-assisted QA', 'اختبار بمساعدة الذكاء الاصطناعي'),
    autoTab: l('Test automation', 'أتمتة الاختبار'),
    assistant: l('Assistant', 'المساعد'),
    me: l('Me', 'أنا'),
    /** Indexes into aiWorkflow.steps: analysis, draft and review, evidence review, approval before Jira. */
    steps: [0, 3, 5, 7],
    autoItems: [
      {
        id: 'playwright',
        title: l('20 payments at once', 'عشرون دفعة في اللحظة نفسها'),
        where: l('At work · Playwright, written with an AI assistant', 'في العمل · Playwright، كُتب بمساعدة مساعد ذكاء اصطناعي'),
        body: l(
          'A stress test that sends 20 payments at the same time. It exposed a race condition that created duplicate open orders, since fixed.',
          'اختبار ضغط يرسل عشرين دفعة في الوقت نفسه. كشف خلل تسابق كان ينشئ طلبات مفتوحة مكررة، وقد أُصلح.',
        ),
        link: 'work/concurrent-payments',
        linkLabel: l('Read the case', 'اقرأ الحالة'),
      },
      {
        id: 'postman',
        title: l('Login API checks in CI', 'فحوص واجهة تسجيل الدخول في CI'),
        where: l('Practice project · Postman, Newman, Jenkins', 'مشروع تدريبي · Postman وNewman وJenkins'),
        project: 'postman-api',
      },
      {
        id: 'selenium',
        title: l('UI regression with page objects', 'اختبار انحدار للواجهة بنمط Page Object'),
        where: l('Practice project · Java, Selenium, TestNG', 'مشروع تدريبي · Java وSelenium وTestNG'),
        project: 'automationexercise-pom',
      },
    ],
  },
  cases: {
    title: l('Case studies', 'دراسات حالة'),
    intro: l('Real problems from my current role at a B2B SaaS company. Names and internal figures removed.', 'مشكلات حقيقية من عملي الحالي في شركة برمجيات B2B، بعد حذف الأسماء والأرقام الداخلية.'),
    lead: {
      title: l('The payment went through. The credits didn’t.', 'تمّ الدفع. ولم يُضف الرصيد.'),
      area: l('Billing · decision table', 'الفوترة · جدول قرار'),
      body: l(
        'Try both states: what should happen, and what I saw when the service was switched off.',
        'جرّب الحالتين: ما الذي يجب أن يحدث، وما الذي رأيته عندما كانت الخدمة موقوفة.',
      ),
    },
    sim: {
      label: l('Service state', 'حالة الخدمة'),
      off: l('Off', 'موقوفة'),
      on: l('On', 'مفعّلة'),
      expected: l('Expected', 'المتوقع'),
      observed: l('What I saw', 'ما لاحظته'),
      payment: l('Payment', 'الدفع'),
      credits: l('Credits', 'الرصيد'),
      service: l('Service', 'الخدمة'),
      accepted: l('accepted', 'مقبول'),
      added: l('added', 'يُضاف'),
      notAdded: l('not added', 'لم يُضف'),
      staysOff: l('off until turned on', 'موقوفة حتى التفعيل'),
      off2: l('off', 'موقوفة'),
      usable: l('can be used', 'تعمل'),
      noFinding: l('No defect reported for this state. The finding is in the other one.', 'لم يُبلَّغ عن خلل في هذه الحالة. الخلل في الحالة الأخرى.'),
      finding: l('Found: the payment went through and no credits were added. Reported; retest planned.', 'وُجد: تمّ الدفع ولم يُضف أي رصيد. أُبلغ عنه، وإعادة الاختبار مخطط لها.'),
      simplified: l('Simplified from the case study.', 'مبسّط من دراسة الحالة.'),
    },
    more: ['concurrent-payments', 'print-hang'],
    all: l('View all case studies', 'كل دراسات الحالة'),
    try: l('Try it', 'جرّبها'),
  },
  lab: {
    title: l('QA Lab', 'مختبر الجودة'),
    intro: l('Projects I build outside work, where every step of my process is open to inspect.', 'مشاريع أبنيها خارج العمل، تستطيع فيها فحص كل خطوة من طريقتي.'),
    descriptor: l('Test design and requirements traceability for a fictional document platform.', 'تصميم اختبارات وتتبّع متطلبات لمنصة مستندات وهمية.'),
    docutrail: l(
      'A full test design for a product that doesn’t exist, so every decision is visible.',
      'تصميم اختبارات كامل لمنتج غير موجود، حتى يظهر كل قرار.',
    ),
    designed: l('cases designed', 'حالة مصممة'),
    traced: l('requirements traced', 'متطلبات مربوطة'),
    executed: l('executed', 'منفذة'),
    pick: l('Pick a risk from the risk matrix', 'اختر خطرًا من مصفوفة المخاطر'),
    risk: l('risk', 'الخطر'),
    notRun: l('not run', 'لم يُنفَّذ'),
    enter: l('Enter the QA Lab', 'ادخل مختبر الجودة'),
    open: l('Open DocuTrail', 'افتح DocuTrail'),
    projectsTitle: l('Also in the Lab', 'وفي المختبر أيضًا'),
  },
  contact: {
    title: l('Let’s talk', 'لنتحدث'),
    intro: l(
      'Open to on-site, hybrid and remote QA roles, including relocation to the GCC, and to freelance testing. I reply in Arabic or English.',
      'متاح لوظائف ضمان الجودة حضوريًا أو بنظام هجين أو عن بُعد، ومستعد للانتقال إلى دول الخليج، ولمشاريع اختبار مستقلة. أرد بالعربية أو الإنجليزية.',
    ),
    email: l('Email me', 'راسلني'),
    cv: l('Download CV', 'تحميل السيرة الذاتية'),
    more: l('All contact details', 'كل وسائل التواصل'),
    copy: l('Copy email', 'نسخ البريد'),
    copied: l('Copied', 'تم النسخ'),
    status: l('Available for QA roles', 'متاح لوظائف ضمان الجودة'),
  },
};
