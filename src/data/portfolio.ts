/**
 * Single source of truth for the portfolio's editorial content.
 *
 * - Every visible string has an English and an Arabic version.
 * - Asset paths, visibility switches and future projects live here.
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
  favicon: '/favicon.svg',
  ogImage: '/og-image.png',
  cv: {
    path: '/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf',
    /** The name the file is saved under. The path stays the same, so links already shared keep working. */
    fileName: 'Ibrahim_Nahya_CV.pdf',
  },
};

export const visibility = {
  /** Public CV PDF: Ibrahim's own file with the portfolio link; text checked by scripts/verify_cv_pdf.py. */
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
}

/**
 * Four tests of the POM framework, traced to the line that does the work. Copied verbatim from
 * src/automationexercise/MyTest.java and src/pages/*.java in the public repository (commit 463a3bf):
 * [call in the test, locator in the page object, action in the base page].
 */
export interface TracedTest {
  name: string;
  /** What the test does, for a reader who does not know the code (V3-R-22). One step per call. */
  title: L;
  steps: { act: 'type' | 'press' | 'choose'; text: L }[];
  result: L;
  file: string;
  calls: [string, string, string][];
  /** Code or a plain description of what the test expects. */
  expects: string | L;
  note?: L;
}
export const tracedTests: TracedTest[] = [
  {
    name: 'Signup',
    title: l('Create an account', 'إنشاء حساب'),
    steps: [
      { act: 'type', text: l('Type a name', 'اكتب الاسم') },
      { act: 'type', text: l('Type an email', 'اكتب البريد') },
      { act: 'press', text: l('Press Signup', 'اضغط Signup') },
      { act: 'choose', text: l('Choose a birth day', 'اختر يوم الميلاد') },
      { act: 'press', text: l('Press Create Account', 'اضغط Create Account') },
    ],
    result: l('The page says “ACCOUNT CREATED!”', 'تعرض الصفحة «ACCOUNT CREATED!»'),
    file: 'SignupPage.java',
    calls: [
      ['signupPage.enterName(TheName)', "input[data-qa='signup-name']", 'type'],
      ['signupPage.enterEmail(Email)', "input[data-qa='signup-email']", 'type'],
      ['signupPage.clickSignupButton()', "button[data-qa='signup-button']", 'click'],
      ['signupPage.selectDay(5)', 'id = days', 'selectByIndex'],
      ['signupPage.clickCreateAccount()', "button[data-qa='create-account']", 'click'],
    ],
    expects: '"ACCOUNT CREATED!"',
    note: l('5 of its 18 steps shown.', '5 من خطواته الـ18.'),
  },
  {
    name: 'Logout',
    title: l('Sign out', 'تسجيل الخروج'),
    steps: [
      { act: 'press', text: l('Press Logout', 'اضغط Logout') },
    ],
    result: l('The site goes back to the login page', 'يعود الموقع إلى صفحة الدخول'),
    file: 'LoginPage.java',
    calls: [['loginPage.clickLogoutButton()', 'linkText = Logout', 'click']],
    expects: l('the address contains LoginPageUrl', 'العنوان يحتوي LoginPageUrl'),
  },
  {
    name: 'Login',
    title: l('Sign in', 'تسجيل الدخول'),
    steps: [
      { act: 'type', text: l('Type the email', 'اكتب البريد') },
      { act: 'type', text: l('Type the password', 'اكتب كلمة المرور') },
      { act: 'press', text: l('Press Login', 'اضغط Login') },
    ],
    result: l('The Logout link appears, so the user is in', 'يظهر رابط Logout، أي أن المستخدم دخل'),
    file: 'LoginPage.java',
    calls: [
      ['loginPage.enterLEmailAddress(Email)', "input[data-qa='login-email']", 'type'],
      ['loginPage.enterPassword(Password)', "input[placeholder='Password']", 'type'],
      ['loginPage.clickLoginButton()', "button[data-qa='login-button']", 'click'],
    ],
    expects: l('the Logout link is visible', 'رابط Logout ظاهر'),
  },
  {
    name: 'DeleteAccount',
    title: l('Delete the account', 'حذف الحساب'),
    steps: [
      { act: 'press', text: l('Press Delete Account', 'اضغط Delete Account') },
      { act: 'press', text: l('Press Continue', 'اضغط Continue') },
    ],
    result: l('The page says “ACCOUNT DELETED!”', 'تعرض الصفحة «ACCOUNT DELETED!»'),
    file: 'LoginPage.java',
    calls: [
      ['loginPage.clickDeleteAccountButton()', 'linkText = Delete Account', 'click'],
      ['loginPage.clickContinueButton()', "a[data-qa='continue-button']", 'click'],
    ],
    expects: '"ACCOUNT DELETED!"',
  },
];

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
  viewQaWork: l('View QA Work', 'شاهد أعمال الاختبار'),
  /** Home hero copy (V3-R-21). The headline carries the drawing rule: `should` is underlined with a dashed line, `does` with a solid one. */
  hero: {
    role: l('Software QA Engineer, Amman', 'مهندس ضمان جودة البرمجيات، عمّان'),
    headline: {
      before: l('I test what software ', 'أختبر ما '),
      should: l('should do', 'يجب أن يفعله'),
      between: l(', and what it ', ' البرنامج، وما '),
      does: l('actually does', 'يفعله فعلًا'),
      after: l('.', '.'),
    },
    intro: l(
      'I turn requirements into test scenarios, investigate until the evidence is clear, and retest the fix. AI and automation make me faster; the judgement stays mine.',
      'أحوّل المتطلبات إلى سيناريوهات اختبار، وأحقّق حتى يكتمل الدليل، وأعيد اختبار الإصلاح. الذكاء الاصطناعي والأتمتة يجعلانني أسرع، ويبقى الحكم لي.',
    ),
    viewCases: l('View case studies', 'شاهد دراسات الحالة'),
    getCv: l('Download CV', 'السيرة الذاتية'),
    /** Full name of the CV link for screen readers. */
    downloadCv: l('Download CV (PDF)', 'تحميل السيرة الذاتية (PDF)'),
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
    anonymized: l('Anonymized professional work', 'عمل مهني مُجهَّل'),
  },
  caseOutcome: l('Outcome:', 'النتيجة:'),
  /** Portfolio 3.0 diagram controls. */
  diagram: {
    expected: l('Expected', 'المتوقع'),
    found: l('Found', 'ما وُجد'),
    next: l('Next state', 'الحالة التالية'),
    restart: l('Start again', 'من البداية'),
  },
  /** Theme button: the name says what a press does. */
  theme: {
    toDark: l('Switch to dark mode', 'التبديل إلى الوضع الداكن'),
    toLight: l('Switch to light mode', 'التبديل إلى الوضع الفاتح'),
  },
  notFound: {
    title: l('Page not found', 'الصفحة غير موجودة'),
    body: l('This link does not match any page.', 'هذا الرابط لا يطابق أي صفحة.'),
    home: l('Back to home', 'العودة إلى الرئيسية'),
  },
  back: l('Back', 'رجوع'),
  backToWork: l('Back to work', 'العودة إلى الأعمال'),
  readStory: l('Read the story', 'اقرأ القصة'),
  /** Footer (Phase 04C, COPY_DECK §2). Replaces the developer line (AUDIT L-4). */
  footer: {
    line: l('Ibrahim Nahya · Software QA Engineer · Amman, Jordan', 'ابراهيم نهيا · مهندس ضمان جودة البرمجيات · عمّان، الأردن'),
    honesty: l(
      'Professional stories are anonymized.',
      'القصص المهنية مُجهَّلة.',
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
      'Work I did outside my job: automation and API practice projects on GitHub.',
      'أعمال أنجزتها خارج وظيفتي: مشاريع تدريبية في الأتمتة واختبار API على GitHub.',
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
      'Real problems from my current role, anonymized.',
      'مشكلات حقيقية من عملي الحالي بعد إخفاء التفاصيل.',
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
  /** Home QA Lab preview (Phase 04C). */
  labPreview: {
    designed: l('test cases designed', 'حالة اختبار مصممة'),
    executed: l('executed', 'منفذة'),
    code: l('View the code', 'اطّلع على الكود'),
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
  next: l('Next case study', 'دراسة الحالة التالية'),
  all: l('All case studies', 'كل دراسات الحالة'),
  moved: l('This page moved to', 'نُقلت هذه الصفحة إلى'),
};

/** Holding pages (Phase 04C, D-040): they carry the old home sections unchanged until 07A and 07C. */
export const pages = {
  /** Work overview (Phase 05A). Copy approved in Phase 02 (COPY_DECK §4). */
  work: {
    title: l('Case Studies', 'دراسات حالة'),
    intro: l(
      'Eight real problems from my work at a B2B SaaS company. Every one was fixed, and every fix passed my retest.',
      'ثماني مشكلات حقيقية من عملي في شركة برمجيات B2B. أُصلحت كلها، ونجح كل إصلاح في إعادة اختباري.',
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
  /** QA Lab (V3-R-22): try it, then the browser test, the API test, how it is built, and the code. */
  lab: {
    title: l('QA Lab', 'مختبر الجودة'),
    intro: l(
      'Find a defect yourself, then see how I test a website and an API. Everything here is personal practice, not employer work.',
      'اكتشف خللًا بنفسك، ثم شاهد كيف أختبر موقعًا وواجهة API. كل ما هنا تدريب شخصي، وليس عملًا لجهة توظيف.',
    ),
    defect: {
      title: l('Can you find the defect?', 'هل تستطيع اكتشاف الخلل؟'),
      intro: l(
        'A chat app showed this when something failed. One part of it would mislead the user. Tap that part.',
        'عرض تطبيق دردشة هذا عندما فشل شيء ما. جزء واحد منه يضلّل المستخدم. اضغط عليه.',
      ),
      icon: l('The green tick', 'علامة الصح الخضراء'),
      message: l('Something went wrong', 'حدث خطأ'),
      ask: l('What would confuse you here?', 'ما الذي قد يربكك هنا؟'),
      wrong: l('Not that part. The words are right, so look at what sits next to them.', 'ليس هذا الجزء. الكلمات صحيحة، فانظر إلى ما بجانبها.'),
      right: l('You found it. A failure that looks like a success.', 'وجدته. فشل يبدو كأنه نجاح.'),
      shown: l('It is the green tick. A failure that looks like a success.', 'إنها علامة الصح الخضراء. فشل يبدو كأنه نجاح.'),
      reveal: l('Show me the answer', 'أرني الجواب'),
      again: l('Try again', 'حاول مجددًا'),
      reported: l('How I reported it', 'كيف أبلغت عنه'),
      expected: l('Expected', 'المتوقع'),
      expectedText: l('An error message with an error icon', 'رسالة خطأ مع أيقونة خطأ'),
      actual: l('Actual', 'الفعلي'),
      actualText: l('An error message with a success icon', 'رسالة خطأ مع أيقونة نجاح'),
      report: l(
        'Report CH-05. Severity low, priority medium. Android 14, in Arabic and English.',
        'التقرير CH-05. الخطورة منخفضة، الأولوية متوسطة. أندرويد 14، بالعربية والإنجليزية.',
      ),
      open: l('Open all five reports', 'افتح التقارير الخمسة'),
      note: l('Screen redrawn from my report, not a capture of the app.', 'شاشة معاد رسمها من تقريري، وليست لقطة من التطبيق.'),
    },
    trace: {
      title: l('A script that uses a website like a person', 'برنامج يستخدم الموقع مثل إنسان'),
      intro: l(
        'I wrote four tests for a public practice shop. Each one opens the site, does what a customer would do, and checks the result.',
        'كتبت أربعة اختبارات لمتجر تدريبي عام. كل اختبار يفتح الموقع، ويفعل ما يفعله العميل، ثم يتحقق من النتيجة.',
      ),
      tests: l('Tests', 'الاختبارات'),
      checks: l('Then it checks', 'ثم يتحقق'),
      codeTitle: l('See the code behind these steps', 'شاهد الكود خلف هذه الخطوات'),
      codeIntro: l('Java, Selenium and TestNG. Each row is one step.', 'Java وSelenium وTestNG. كل سطر خطوة واحدة.'),
      heads: [
        l('The test says what to do', 'الاختبار يقول ماذا يفعل'),
        l('This file knows where', 'هذا الملف يعرف المكان'),
        l('Wait, then act', 'انتظر ثم نفّذ'),
      ],
      expects: l('Expects', 'يتوقع'),
      whatIf: l('What if the site changes this element?', 'ماذا لو غيّر الموقع هذا العنصر؟'),
      break: l('Break a selector', 'اكسر محددًا'),
      restore: l('Put it back', 'أعده كما كان'),
      broken: l('One line to fix, in {file}. The test itself does not change.', 'سطر واحد للإصلاح في {file}. الاختبار نفسه لا يتغير.'),
      code: l('Code on GitHub', 'الكود على GitHub'),
    },
    run: {
      title: l('Is a deleted account really gone?', 'هل حُذف الحساب فعلًا؟'),
      intro: l(
        'Six API requests follow one account from creation to deletion. The last one looks for it again and must not find it.',
        'ستة طلبات API تتبع حسابًا واحدًا من إنشائه حتى حذفه. والأخير يبحث عنه مجددًا، ويجب ألا يجده.',
      ),
      /** Request and status of each step, from Login-collection.json. */
      steps: [
        { text: l('Create an account', 'أنشئ حسابًا'), request: 'POST /register', status: '201' },
        { text: l('Sign in', 'سجّل الدخول'), request: 'POST /Login', status: '200' },
        { text: l('Read the account', 'اقرأ الحساب'), request: 'GET /660/users/{id}', status: '200' },
        { text: l('Change it', 'عدّله'), request: 'PUT /660/users/{id}', status: '200' },
        { text: l('Delete it', 'احذفه'), request: 'DELETE /660/users/{id}', status: '200' },
        { text: l('Look for it again: not found, as it should be', 'ابحث عنه مجددًا: غير موجود، كما يجب'), request: 'GET /660/users/{id}', status: '404' },
      ],
      reportTitle: l('The report from that run', 'تقرير ذلك التشغيل'),
      report: l(
        'Postman collection, run with Newman on 23 April 2026: six requests, eight checks, none failed.',
        'مجموعة Postman، شُغّلت بـ Newman في 23 نيسان 2026: ستة طلبات، وثمانية فحوص، ولا فشل.',
      ),
      alt: l(
        'Newman run dashboard, 23 April 2026: 6 requests, 8 assertions, 0 failed tests, 0 skipped tests',
        'لوحة تشغيل Newman، ‏23 نيسان 2026: ‏6 طلبات، 8 تأكيدات، لا اختبارات فاشلة ولا متخطاة',
      ),
      full: l('Open the report at full size', 'افتح التقرير بالحجم الكامل'),
      open: l('Collection on GitHub', 'المجموعة على GitHub'),
    },
    build: {
      title: l('How the browser tests are built', 'كيف بُنيت اختبارات المتصفح'),
      intro: l(
        'The four tests share the same building blocks. When the site changes, I fix one file instead of every test.',
        'تشترك الاختبارات الأربعة في الأجزاء نفسها. عندما يتغير الموقع، أصلح ملفًا واحدًا بدل كل الاختبارات.',
      ),
      parts: [
        { name: l('Tests', 'الاختبارات'), text: l('say what to do and what to expect', 'تقول ماذا نفعل وماذا نتوقع') },
        { name: l('Page files', 'ملفات الصفحات'), text: l('know where each button and field is', 'تعرف مكان كل زر وحقل') },
        { name: l('Base file', 'الملف الأساسي'), text: l('waits for the page, then clicks or types', 'ينتظر الصفحة، ثم يضغط أو يكتب') },
      ],
      map: l('Four tests lead to two page files, and both share one base file.', 'أربعة اختبارات تصل إلى ملفَّي صفحات، ويشتركان في ملف أساسي واحد.'),
    },
    projects: l('The code', 'الكود'),
    projectsIntro: l('Four personal practice projects, public on GitHub.', 'أربعة مشاريع تدريب شخصية، منشورة على GitHub.'),
    viewRepo: l('View the code', 'اطّلع على الكود'),
    onGithub: l('on GitHub', 'على GitHub'),
    description: l(
      'Practice automation and API projects Ibrahim Nahya built outside paid work, and how he uses AI in QA.',
      'مشاريع تدريبية في الأتمتة واختبار API أنجزها ابراهيم نهيا خارج العمل المدفوع، وطريقته في استخدام الذكاء الاصطناعي في الاختبار.',
    ),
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
    intro: l(
      'Open to on-site, hybrid and remote QA roles, including relocation to the GCC. I reply in Arabic or English.',
      'متاح لوظائف ضمان الجودة حضوريًا أو بنظام هجين أو عن بُعد، ومستعد للانتقال إلى دول الخليج. أرد بالعربية أو الإنجليزية.',
    ),
    listLabel: l('Contact details', 'وسائل التواصل'),
    mobile: l('Mobile', 'الهاتف المحمول'),
    profiles: l('Profiles', 'الملفات المهنية'),
    write: l('Write', 'راسلني'),
    writeName: l('Write an email to Ibrahim', 'راسلني بالبريد الإلكتروني'),
    call: l('Call', 'اتصال'),
    whatsapp: l('WhatsApp', 'واتساب'),
    copy: l('Copy', 'نسخ'),
    copyEmail: l('Copy email address', 'نسخ البريد الإلكتروني'),
    copyMobile: l('Copy mobile number', 'نسخ رقم الهاتف'),
    copied: l('Copied', 'تم النسخ'),
    copyFailed: l(
      'Your browser blocked copying. The text is selected, so press Ctrl+C or ⌘C, or hold it on a phone.',
      'منع المتصفح النسخ. النص محدد، فاضغط Ctrl+C أو ‎⌘C، أو اضغط عليه مطولًا على الهاتف.',
    ),
    cv: l('Curriculum Vitae', 'السيرة الذاتية'),
    cvNote: l('ATS-friendly · PDF', 'متوافقة مع أنظمة التوظيف (ATS) · PDF'),
    cvGet: l('Download CV', 'تحميل السيرة الذاتية'),
    freelance: l('Need freelance testing for your product?', 'تحتاج اختبارًا مستقلًا لمنتجك؟'),
    start: l(
      'Send me what the product does, what is about to change, and your deadline.',
      'أرسل لي ماذا يفعل المنتج، وما الذي سيتغير قريبًا، وما موعدك النهائي.',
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

export type CaseStatus = 'reported' | 'fixed' | 'verified' | 'partlyFixed' | 'retestPlanned' | 'retestProposed';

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
  /** Steps prepared for the retest. The result is in completedVerification. */
  proposedRetest: L[];
  attribution?: L;
  /** Where the work stands, from this story's own text. "Verified" needs an entry in completedVerification that passed. */
  status: CaseStatus[];
  /** One sentence each. The problem is the same on the cover and at the top of the case page. */
  summary: { problem: L; outcome: L };
  /** How it ended, short enough for a cover. */
  result: L;
  /** Who did what, in order (V3-R-22). Finding, fixing and retesting are never merged. */
  trail: TrailStep[];
  /** Test design drawing for the detail part of the page: no new facts, no numbers. */
  diagram?: WorkDiagram;
}

export interface TrailStep {
  by: 'me' | 'team';
  text: L;
}

/** Test design diagrams (Phase 04B). Plain HTML, readable by screen readers, mirrored in Arabic. */
export type WorkDiagram =
  | { kind: 'decision'; title: L; head: [L, L]; rows: [L, L][]; failedRow: number; failNote: L }
  | { kind: 'boundary'; title: L; points: L[]; limitIndex: number }
  | { kind: 'states'; title: L; states: L[]; failedInto: number; failNote: L };

const fixedByTeam: TrailStep = { by: 'team', text: l('Fixed by the development team', 'أصلحه فريق التطوير') };
const retestPassed: TrailStep = { by: 'me', text: l('Retested it, and it passed', 'أعدت اختباره، ونجح') };

export const stories: Story[] = [
  {
    slug: 'payment-disabled-service',
    status: ['verified'],
    featured: true,
    title: l('Credits not added after a successful payment', 'رصيد لا يُضاف بعد دفع ناجح'),
    area: l('Billing and credits · Decision table testing', 'الفوترة والرصيد · اختبار جداول القرار'),
    summary: {
      problem: l('A customer could pay for credits of a service that was switched off, and receive nothing.', 'كان العميل يستطيع أن يدفع مقابل رصيد لخدمة موقوفة، ولا يحصل على شيء.'),
      outcome: l('The defect was fixed. I retested the fix, and it passed.', 'أُصلح الخلل. أعدت اختبار الإصلاح، ونجح.'),
    },
    result: l('Fixed, and my retest passed', 'أُصلح، ونجحت إعادة اختباري'),
    trail: [
      { by: 'me', text: l('Found it on staging, with a negative scenario', 'اكتشفته على بيئة الاختبار، بسيناريو سلبي') },
      { by: 'me', text: l('Reported both symptoms as one defect', 'أبلغت عن العَرَضين كخلل واحد') },
      fixedByTeam,
      retestPassed,
    ],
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
    risk: l('I treat money paths as the highest risk: money must never move without delivery.', 'أعامل مسارات المال كأعلى خطر: لا يجوز أن يتحرك المال دون تسليم الخدمة.'),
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
      l('The purchase tried with the service on, with it off, and turned on again afterwards.', 'تجربة الشراء والخدمة مفعّلة، ثم موقوفة، ثم بعد إعادة تفعيلها.'),
    ],
    completedVerification: [l('I retested the fix, and it passed.', 'أعدت اختبار الإصلاح، ونجح.')],
    proposedRetest: [
      l('Service off: purchase succeeds, credits are added, and the service stays off until it is turned on.', 'الخدمة موقوفة: ينجح الشراء ويُضاف الرصيد، وتبقى الخدمة موقوفة حتى تُفعَّل.'),
      l('Service on: purchase succeeds and credits are added.', 'الخدمة مفعّلة: ينجح الشراء ويُضاف الرصيد.'),
      l('Service turned on after a purchase: it works with the credits already added.', 'تفعيل الخدمة بعد الشراء: تعمل بالرصيد المضاف سابقًا.'),
      l('Repeat for every paid service.', 'التكرار لكل خدمة مدفوعة.'),
    ],
  },
  {
    slug: 'bulk-splitting-ownership',
    status: ['verified'],
    featured: true,
    title: l('One person’s pages split across two groups', 'صفحات شخص واحد انقسمت بين مجموعتين'),
    area: l('Bulk processing · Boundary and state testing', 'المعالجة المجمّعة · اختبار الحدود والحالات'),
    summary: {
      problem: l('In large uploads, a person’s record could move to the next group while one of its pages stayed behind.', 'في الرفع المجمّع الكبير، قد ينتقل سجل الشخص إلى المجموعة التالية وتبقى إحدى صفحاته في الأولى.'),
      outcome: l('The issues were fixed. I retested the fixes, and they passed.', 'أُصلحت المشكلات. أعدت اختبار الإصلاحات، ونجحت.'),
    },
    result: l('Fixed, and my retest passed', 'أُصلح، ونجحت إعادة اختباري'),
    trail: [
      { by: 'me', text: l('Found it with tests around the group limit', 'اكتشفته باختبارات حول حد المجموعة') },
      { by: 'me', text: l('Reported each problem as its own defect', 'أبلغت عن كل مشكلة كخلل مستقل') },
      { by: 'team', text: l('Confirmed a backend cause from my evidence, and fixed it', 'أكد فريق التطوير السبب في الخادم من أدلتي، وأصلحه') },
      retestPassed,
    ],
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
    risk: l('A document page could be linked to the wrong person, or a file could fail with no clear status.', 'قد تُربط صفحة مستند بالشخص الخطأ، أو يفشل ملف دون حالة واضحة.'),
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
    completedVerification: [l('I retested the fixes, and they passed.', 'أعدت اختبار الإصلاحات، ونجحت.')],
    proposedRetest: [
      l('Re-run the same upload set at the group boundary.', 'إعادة تشغيل مجموعة الرفع نفسها عند حد المجموعة.'),
      l('Pages appear inside their owner’s group, and review lists show only the current group.', 'تظهر الصفحات داخل مجموعة مالكها، وتعرض قوائم المراجعة المجموعة الحالية فقط.'),
      l('Splitting from the last page loads a valid page.', 'التقسيم من الصفحة الأخيرة يفتح صفحة صالحة.'),
    ],
  },
  {
    slug: 'partial-external-sync',
    status: ['verified'],
    featured: true,
    title: l('Sync updated the status but not the invoice', 'المزامنة حدّثت الحالة دون الفاتورة'),
    area: l('External integration · State transition testing', 'التكامل الخارجي · اختبار انتقال الحالات'),
    summary: {
      problem: l('After a manual sync with an external system, a record showed the new status but not its invoice data.', 'بعد مزامنة يدوية مع نظام خارجي، ظهرت حالة السجل الجديدة دون بيانات فاتورته.'),
      outcome: l('My first retest showed that one fix was incomplete, so I reported the rest. It was fixed, and the next retest passed.', 'كشفت إعادة الاختبار الأولى أن أحد الإصلاحات غير مكتمل، فأبلغت عن الجزء المتبقي. ثم أُصلح، ونجحت إعادة الاختبار التالية.'),
    },
    result: l('Fixed fully after my first retest caught a gap', 'اكتمل الإصلاح بعد أن كشفت إعادة اختباري الأولى نقصًا'),
    trail: [
      { by: 'me', text: l('Tested on staging, checked production, and reported', 'اختبرت على بيئة الاختبار، وتحققت من الإنتاج، وأبلغت') },
      { by: 'team', text: l('Fixed by the development team', 'أصلحه فريق التطوير') },
      { by: 'me', text: l('First retest: one step still failed', 'إعادة الاختبار الأولى: خطوة واحدة ما زالت تفشل') },
      { by: 'team', text: l('The rest was fixed', 'أُصلح الجزء المتبقي') },
      { by: 'me', text: l('Next retest passed', 'نجحت إعادة الاختبار التالية') },
    ],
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
    risk: l('When two systems disagree about a record, customers retry actions or wait for missing invoice data.', 'عندما يختلف نظامان حول سجل، يعيد العملاء المحاولة أو ينتظرون بيانات فاتورة ناقصة.'),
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
      l('The remaining failure was then fixed. I retested the fixes, and they passed.', 'ثم أُصلح الجزء المتبقي. وأعدت اختبار الإصلاحات، ونجحت.'),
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
    status: ['verified'],
    featured: false,
    title: l('The same email accepted in two customer accounts', 'البريد نفسه مقبول في حسابَي عميلين'),
    area: l('Tenant administration · Equivalence partitioning', 'إدارة المستأجرين · تقسيم فئات التكافؤ'),
    summary: {
      problem: l('A user in one customer account (a tenant) could be given an email that already belonged to a user in another.', 'كان يمكن إعطاء مستخدم في حساب عميل (مستأجر) بريدًا يخص مستخدمًا في حساب عميل آخر.'),
      outcome: l('The defects were fixed. I retested the fixes, and they passed.', 'أُصلحت الأخطاء. أعدت اختبار الإصلاحات، ونجحت.'),
    },
    result: l('Fixed, and my retest passed', 'أُصلح، ونجحت إعادة اختباري'),
    trail: [
      { by: 'me', text: l('Found it by testing with two tenants', 'اكتشفته بالاختبار بمستأجرَين') },
      { by: 'me', text: l('Reported frontend and backend parts separately', 'أبلغت عن أجزاء الواجهة والخادم كلٍّ على حدة') },
      fixedByTeam,
      retestPassed,
    ],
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
    completedVerification: [l('I retested the fixes, and they passed.', 'أعدت اختبار الإصلاحات، ونجحت.')],
    proposedRetest: [
      l('Each input class on create and edit, in both tenants and for both admin levels.', 'كل فئة إدخال عند الإنشاء والتعديل، في المستأجرَين ولمستويَي الإدارة.'),
    ],
  },
  {
    slug: 'localization-name-parsing',
    status: ['verified'],
    featured: false,
    title: l('Middle names saved in the wrong field', 'الاسم الأوسط محفوظ في الحقل الخطأ'),
    area: l('Localization · Data quality', 'التوطين · جودة البيانات'),
    summary: {
      problem: l('For some naming styles, middle names read from a document landed in the wrong field.', 'في بعض أنماط التسمية، وُضعت الأسماء الوسطى المقروءة من المستند في الحقل الخطأ.'),
      outcome: l('The issues were fixed. I retested the fixes, and they passed.', 'أُصلحت المشكلات. أعدت اختبار الإصلاحات، ونجحت.'),
    },
    result: l('Fixed, and my retest passed', 'أُصلح، ونجحت إعادة اختباري'),
    trail: [
      { by: 'me', text: l('Found it with test names grouped by naming rule', 'اكتشفته بأسماء اختبار مقسّمة حسب نمط التسمية') },
      { by: 'me', text: l('Reported the issues', 'أبلغت عن المشكلات') },
      fixedByTeam,
      retestPassed,
    ],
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
    completedVerification: [l('I retested the fixes, and they passed.', 'أعدت اختبار الإصلاحات، ونجحت.')],
    proposedRetest: [
      l('Re-run the same document set per pattern and check every name field in UI, exports and print, in both languages.', 'إعادة تشغيل مجموعة المستندات نفسها لكل نمط وفحص كل حقل اسم في الواجهة والتصدير والطباعة باللغتين.'),
    ],
  },

  /* Portfolio 3.0 (V3-D-010): three stories written only from the CV text, with Ibrahim's go-ahead. */
  {
    slug: 'concurrent-payments',
    status: ['verified'],
    featured: false,
    title: l('Payments at the same moment opened duplicate orders', 'دفعات في اللحظة نفسها فتحت طلبات مكررة'),
    area: l('Payments · Concurrency testing', 'المدفوعات · اختبار التزامن'),
    summary: {
      problem: l('One payment should open one order. When payments arrived together, some orders were opened twice.', 'كل دفعة يجب أن تفتح طلبًا واحدًا. عندما وصلت الدفعات معًا، تكررت بعض الطلبات.'),
      outcome: l('The duplicate orders and the payment-link status were both fixed. I retested both fixes, and they passed.', 'أُصلحت الطلبات المكررة وحالة رابط الدفع. أعدت اختبار الإصلاحين، ونجحا.'),
    },
    result: l('Fixed, and my retest passed', 'أُصلح، ونجحت إعادة اختباري'),
    trail: [
      { by: 'me', text: l('Tested payments end to end, then all at once', 'اختبرت الدفع من البداية للنهاية، ثم دفعات معًا') },
      fixedByTeam,
      { by: 'me', text: l('Retested both fixes, and they passed', 'أعدت اختبار الإصلاحين، ونجحا') },
    ],
    risk: l(
      'Money paths under load: duplicate orders and a wrong payment status are both things a customer sees.',
      'مسارات المال تحت الضغط: الطلبات المكررة وحالة الدفع الخاطئة كلاهما يراه العميل.',
    ),
    role: l(
      'I tested the payment gateway end to end and wrote a Playwright stress test, with an AI assistant’s help, that sends payments at the same time.',
      'اختبرت بوابة الدفع من البداية للنهاية، وكتبت اختبار ضغط بـ Playwright، بمساعدة مساعد ذكاء اصطناعي، يرسل دفعات في الوقت نفسه.',
    ),
    approach: [
      l('End-to-end payments: in-app checkout, payment links, 3-D Secure and declined cards.', 'مدفوعات من البداية للنهاية: الدفع داخل التطبيق، وروابط الدفع، و3-D Secure، والبطاقات المرفوضة.'),
      l('A stress test of concurrent payments, written in Playwright with AI assistance.', 'اختبار ضغط لدفعات متزامنة، مكتوب بـ Playwright بمساعدة الذكاء الاصطناعي.'),
    ],
    observed: [
      l('A race condition created duplicate open orders.', 'خلل تسابق أنشأ طلبات مفتوحة مكررة.'),
      l('A payment-link status error was shown to customers.', 'خطأ في حالة رابط الدفع ظهر للعملاء.'),
    ],
    completedVerification: [l('I retested the fixes for the duplicate orders and the payment-link status, and they passed.', 'أعدت اختبار إصلاح الطلبات المكررة وإصلاح حالة رابط الدفع، ونجحا.')],
    proposedRetest: [],
  },
  {
    slug: 'print-hang',
    status: ['verified'],
    featured: false,
    title: l('Print requests stuck for up to 30 minutes', 'طلبات طباعة عالقة حتى 30 دقيقة'),
    area: l('Production issue · Investigation', 'مشكلة في الإنتاج · تحقيق'),
    summary: {
      problem: l('More than 100 document-print requests across several customers hung, some for up to 30 minutes.', 'أكثر من 100 طلب طباعة مستندات لدى عدة عملاء تعلّقت، بعضها حتى 30 دقيقة.'),
      outcome: l('The fix cut the longest hang from 30 minutes to 5, and requests arriving together no longer crash the service.', 'خفّض الإصلاح أطول تعليق من 30 دقيقة إلى 5، ولم تعد الطلبات المتزامنة تُسقط الخدمة.'),
    },
    result: l('Longest hang: 30 minutes, now 5', 'أطول تعليق: كان 30 دقيقة، وصار 5'),
    trail: [
      { by: 'me', text: l('Investigated it in production', 'حقّقت فيه على بيئة الإنتاج') },
      fixedByTeam,
      { by: 'me', text: l('Retested the print fix, and it passed', 'أعدت اختبار إصلاح الطباعة، ونجح') },
    ],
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
    completedVerification: [l('I retested the print fix, and it passed.', 'أعدت اختبار إصلاح الطباعة، ونجح.')],
    proposedRetest: [],
  },
  {
    slug: 'government-integration',
    status: ['verified'],
    featured: false,
    title: l('Matching our records with a government platform', 'مطابقة سجلاتنا مع منصة حكومية'),
    area: l('External integration · Integration testing', 'تكامل خارجي · اختبار التكامل'),
    summary: {
      problem: l('Registrations, invoices and statuses had to be the same on our platform and on an external government platform.', 'كان يجب أن تتطابق التسجيلات والفواتير والحالات بين منصتنا ومنصة حكومية خارجية.'),
      outcome: l('The defects I logged were fixed. I retested the fixes, and they passed.', 'أُصلحت الأخطاء التي سجّلتها. أعدت اختبار الإصلاحات، ونجحت.'),
    },
    result: l('More than 95 defects logged, fixed and retested', 'أكثر من 95 خللًا سُجّلت وأُصلحت وأُعيد اختبارها'),
    trail: [
      { by: 'me', text: l('Tested the integration end to end', 'اختبرت التكامل من البداية للنهاية') },
      { by: 'me', text: l('Logged more than 95 defects', 'سجّلت أكثر من 95 خللًا') },
      fixedByTeam,
      retestPassed,
    ],
    risk: l(
      'When two systems disagree about a registration or an invoice, the customer is the one who has to sort it out.',
      'عندما يختلف نظامان على تسجيل أو فاتورة، يكون العميل هو من يتحمّل تصحيح الأمر.',
    ),
    role: l('I owned the integration testing, end to end, and logged every defect I found.', 'توليت اختبار التكامل من البداية للنهاية، وسجّلت كل خلل وجدته.'),
    approach: [
      l('Individual and group registration.', 'التسجيل الفردي والجماعي.'),
      l('Invoice and status synchronization.', 'مزامنة الفواتير والحالات.'),
      l('Data consistency between the two systems.', 'اتساق البيانات بين النظامين.'),
    ],
    observed: [l('More than 95 integration defects, each logged.', 'أكثر من 95 خللًا في التكامل، سجّلتها كلها.')],
    completedVerification: [l('I retested the fixes, and they passed.', 'أعدت اختبار الإصلاحات، ونجحت.')],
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

/** Status words on case cards (V3-R-17). Fixed is not Verified. */
export const caseStatusLabels: Record<CaseStatus, L> = {
  reported: l('Reported', 'أُبلغ عنه'),
  fixed: l('Fixed', 'أُصلح'),
  verified: l('Verified', 'تم التحقق منه'),
  partlyFixed: l('Retested: partly fixed', 'أُعيد اختباره: أُصلح جزئيًا'),
  retestPlanned: l('Retest planned', 'إعادة الاختبار مخطط لها'),
  retestProposed: l('Retest proposed', 'إعادة الاختبار مقترحة'),
};

export const storyLabels = {
  problem: l('The problem', 'المشكلة'),
  role: l('My investigation', 'تحقيقي'),
  approach: l('What I tested', 'ما اختبرته'),
  found: l('What I found', 'ما وجدته'),
  outcome: l('The outcome', 'النتيجة'),
  me: l('Me', 'أنا'),
  team: l('Developers', 'المطوّرون'),
  detail: l('Test design and retest steps', 'تصميم الاختبار وخطوات إعادته'),
  proposed: l('Retest steps', 'خطوات إعادة الاختبار'),
  proposedNote: l('The steps I prepared for the retest.', 'الخطوات التي أعددتها لإعادة الاختبار.'),
  should: l('What should happen', 'ما يجب أن يحدث'),
  did: l('What happened', 'ما حدث'),
  fixed: l('After the fix', 'بعد الإصلاح'),
};

/**
 * The problem picture of each case (V3-R-22). Each case gets the form that explains it fastest, and
 * every value restates that case's own text. Reconstructions say so in their note.
 */
export const caseFigures = {
  /** Three states of the same purchase. */
  payment: {
    rows: [
      { label: l('Payment', 'الدفع'), values: [l('Accepted', 'مقبول'), l('Accepted', 'مقبول'), l('Accepted', 'مقبول')] },
      { label: l('Credits', 'الرصيد'), values: [l('Added', 'أُضيف'), l('Not added', 'لم يُضف'), l('Added', 'أُضيف')] },
      { label: l('Service', 'الخدمة'), values: [l('Stays off', 'تبقى موقوفة'), l('Off', 'موقوفة'), l('Stays off', 'تبقى موقوفة')] },
    ],
    note: l('The coins are symbols, not real amounts.', 'القطع رموز، وليست مبالغ حقيقية.'),
  },
  /** Two payments that overlap in time, and the orders each one opens. */
  payments: {
    moment: l('Same moment', 'اللحظة نفسها'),
    payment: [l('Payment A', 'الدفعة أ'), l('Payment B', 'الدفعة ب')],
    order: [l('Order A', 'الطلب أ'), l('Order B', 'الطلب ب')],
    duplicate: l('Duplicate order', 'طلب مكرر'),
    should: l('Each payment opens one order', 'كل دفعة تفتح طلبًا واحدًا'),
    did: l('A second order opened for the same payment', 'فُتح طلب ثانٍ للدفعة نفسها'),
    note: l('A drawing of the pattern. It is not a system log.', 'رسم للنمط، وليس سجلًا من النظام.'),
  },
  /** CV figures (V3-D-010): the longest hang before and after. */
  print: {
    title: l('Longest hang of a print request', 'أطول تعليق لطلب طباعة'),
    bars: [
      { label: l('Before', 'قبل'), minutes: 30 },
      { label: l('After the fix', 'بعد الإصلاح'), minutes: 5 },
    ],
    unit: l('minutes', 'دقيقة'),
    unitFew: l('minutes', 'دقائق'),
    unitShort: l('min', 'د'),
    note: l('This is the longest case, not the average print time.', 'هذه أطول حالة، وليست متوسط وقت الطباعة.'),
    togetherTitle: l('When requests arrived together', 'عند وصول الطلبات معًا'),
    together: [l('The service could crash', 'قد تنهار الخدمة'), l('It no longer crashes', 'لم تعد تنهار')],
  },
  /** What had to be equal on both sides. */
  government: {
    sides: [l('Our platform', 'منصتنا'), l('Government platform', 'المنصة الحكومية')],
    same: l('must match', 'يجب أن يتطابق'),
    rows: [
      { icon: 'person', label: l('Registration', 'التسجيل'), note: l('individual and group', 'فردي وجماعي') },
      { icon: 'invoice', label: l('Invoice', 'الفاتورة'), note: l('synced between the two', 'تُزامن بين الاثنتين') },
      { icon: 'status', label: l('Status', 'الحالة'), note: l('synced between the two', 'تُزامن بين الاثنتين') },
    ],
    count: '95+',
    finding: l('integration defects I logged while testing that the two sides agree', 'خللًا في التكامل سجّلتها وأنا أختبر اتفاق الطرفين'),
  },
  /** The rule, and the way it broke. */
  splitting: {
    rule: l('The rule: all pages of one person stay in the same group.', 'القاعدة: كل صفحات الشخص الواحد تبقى في المجموعة نفسها.'),
    groups: [l('First group', 'المجموعة الأولى'), l('Second group', 'المجموعة الثانية')],
    pages: [l('Main page', 'الصفحة الرئيسية'), l('Extra page', 'الصفحة الإضافية')],
    other: l('another person', 'شخص آخر'),
    should: l('Both pages move together', 'تنتقل الصفحتان معًا'),
    did: l('The extra page stayed behind', 'بقيت الصفحة الإضافية في الأولى'),
  },
  /** One record, field by field. */
  sync: {
    heads: [l('Expected after a manual sync', 'المتوقع بعد مزامنة يدوية'), l('What a manual sync did', 'ما فعلته المزامنة اليدوية'), l('After the later automatic sync', 'بعد المزامنة التلقائية اللاحقة')],
    record: l('In the record', 'في السجل'),
    rows: [
      { label: l('Status', 'الحالة'), values: [l('Updated', 'محدّثة'), l('Updated', 'محدّثة'), l('Updated', 'محدّثة')], bad: false },
      { label: l('Invoice data', 'بيانات الفاتورة'), values: [l('Updated', 'محدّثة'), l('Missing', 'ناقصة'), l('Updated', 'محدّثة')], bad: true },
      { label: l('Invoice action', 'إجراء الفاتورة'), values: [l('Available', 'متاح'), l('Not shown', 'لا يظهر'), l('Available', 'متاح')], bad: true },
    ],
  },
  /** Three values entered, what should happen to each, and what did. */
  tenant: {
    accounts: [l('Customer account A', 'حساب العميل أ'), l('Customer account B', 'حساب العميل ب')],
    user: [l('Existing user', 'مستخدم موجود'), l('User being edited', 'مستخدم يُعدَّل')],
    email: 'user@example.com',
    note: l('Example address. No real account is shown.', 'عنوان للتوضيح. لا يظهر أي حساب حقيقي.'),
    heads: [l('I entered', 'أدخلت'), l('Expected', 'المتوقع'), l('What happened', 'ما حدث')],
    rows: [
      [l('An email that belongs to another account', 'بريدًا يخص حسابًا آخر'), l('Rejected', 'يُرفض'), l('Accepted', 'قُبل')],
      [l('Identity values in non-Latin letters', 'قيم هوية بأحرف غير لاتينية'), l('Rejected', 'تُرفض'), l('Accepted, and one email was changed silently', 'قُبلت، وتغيّر بريد واحد بصمت')],
      [l('0 as a limit, to block a feature', '0 كحد أقصى، لإيقاف ميزة'), l('Accepted', 'يُقبل'), l('Rejected', 'رُفض')],
    ],
  },
  /** One name, three fields. */
  names: {
    source: l('Name on the document', 'الاسم في المستند'),
    name: l('Omar bin Khalid Saleh', 'عمر بن خالد صالح'),
    fields: [l('First', 'الأول'), l('Middle', 'الأوسط'), l('Last', 'العائلة')],
    should: [l('Omar', 'عمر'), l('bin Khalid', 'بن خالد'), l('Saleh', 'صالح')],
    did: [l('Omar', 'عمر'), null, l('bin Khalid Saleh', 'بن خالد صالح')],
    empty: l('empty', 'فارغ'),
    note: l('A made-up name that shows the pattern. It is not a customer record.', 'اسم غير حقيقي يوضّح النمط، وليس سجل عميل.'),
  },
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
  /**
   * One worked example (V3-R-22). The requirement and the reviewed scenarios are the payment case's own
   * (stories[payment-disabled-service]); the draft was written for this page, and the page says so.
   */
  example: {
    title: l('One example, from requirement to reviewed tests', 'مثال واحد، من المتطلب إلى اختبارات مُراجَعة'),
    requirementLabel: l('The requirement', 'المتطلب'),
    requirement: l(
      'A customer can buy credits while a service is switched off. The credits are added, and the service stays off until it is turned on.',
      'يستطيع العميل شراء رصيد والخدمة موقوفة. يُضاف الرصيد، وتبقى الخدمة موقوفة حتى تُفعَّل.',
    ),
    heads: [l('The assistant drafted', 'المساعد صاغ'), l('My decision', 'قراري'), l('The reviewed test', 'الاختبار بعد المراجعة')],
    rows: [
      {
        kind: 'keep',
        draft: l('Service on: buy credits. The credits are added.', 'الخدمة مفعّلة: اشترِ رصيدًا. يُضاف الرصيد.'),
        verdict: l('Keep', 'أبقيه'),
        why: l('It matches the requirement.', 'يطابق المتطلب.'),
        final: l('Service on: purchase succeeds and credits are added.', 'الخدمة مفعّلة: ينجح الشراء ويُضاف الرصيد.'),
      },
      {
        kind: 'fix',
        draft: l('Service off: buy credits. The payment is refused.', 'الخدمة موقوفة: اشترِ رصيدًا. يُرفض الدفع.'),
        verdict: l('Correct it', 'أصحّحه'),
        why: l('The expected result is a guess. The requirement says the opposite.', 'النتيجة المتوقعة تخمين. المتطلب يقول العكس.'),
        final: l('Service off: purchase succeeds, credits are added, and the service stays off.', 'الخدمة موقوفة: ينجح الشراء ويُضاف الرصيد، وتبقى الخدمة موقوفة.'),
      },
      {
        kind: 'cut',
        draft: l('Check that billing works correctly.', 'تأكد أن الفوترة تعمل بشكل صحيح.'),
        verdict: l('Remove it', 'أحذفه'),
        why: l('Too vague to pass or fail.', 'مبهم، فلا ينجح ولا يفشل.'),
        final: null,
      },
      {
        kind: 'add',
        draft: null,
        verdict: l('Add it', 'أضيفه'),
        why: l('The draft stopped at the purchase. The customer does not.', 'توقفت المسودة عند الشراء، والعميل لا يتوقف عنده.'),
        final: l('Service turned on after the purchase: it works with the credits already added.', 'تفعيل الخدمة بعد الشراء: تعمل بالرصيد المضاف سابقًا.'),
      },
      {
        kind: 'add',
        draft: null,
        verdict: l('Add it', 'أضيفه'),
        why: l('One service passing says nothing about the others.', 'نجاح خدمة واحدة لا يقول شيئًا عن غيرها.'),
        final: l('Repeat for every paid service.', 'التكرار لكل خدمة مدفوعة.'),
      },
    ],
    nothing: l('Nothing drafted', 'لا مسودة'),
    removed: l('No test', 'لا اختبار'),
    note: l(
      'The requirement and the reviewed tests come from a real case. The draft was prepared for this page; nothing is generated here.',
      'المتطلب والاختبارات المُراجَعة من حالة حقيقية. أما المسودة فأُعدّت لهذه الصفحة، ولا شيء يُولَّد هنا.',
    ),
    read: l('Read the real case', 'اقرأ الحالة الحقيقية'),
  },
  whoTitle: l('Who is responsible for what', 'من المسؤول عن ماذا'),
  who: [
    { id: 'ai', name: l('The assistant', 'المساعد'), text: l('Drafts text: questions, test ideas, bug reports. It never runs a test or decides a result.', 'يصوغ النصوص: أسئلة، وأفكار اختبارات، وتقارير أخطاء. لا يشغّل اختبارًا ولا يقرر نتيجة.') },
    { id: 'me', name: l('Me', 'أنا'), text: l('I run the tests, collect the evidence, confirm every result and approve every word that is sent.', 'أنفّذ الاختبارات، وأجمع الأدلة، وأؤكد كل نتيجة، وأوافق على كل كلمة تُرسل.') },
    { id: 'auto', name: l('Automation', 'الأتمتة'), text: l('Separate from AI. Scripts in my practice projects repeat fixed checks and report pass or fail.', 'منفصلة عن الذكاء الاصطناعي. برامج في مشاريعي التدريبية تعيد فحوصًا ثابتة وتعطي نجاحًا أو فشلًا.') },
  ],
  stepsTitle: l('The full workflow, step by step', 'سير العمل الكامل، خطوة بخطوة'),
  stepLabel: l('Step', 'الخطوة'),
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
export const homeHashMap: Record<string, string> = {
  experience: '#about',
  skills: '#about',
  'hero-glance': '#about',
  work: '#case-studies',
  'personal-projects': 'lab#lab-practice',
  /** "Tools I use" left the home page (V3-R-21); the tools are named with the projects that use them. */
  tools: 'lab#lab-practice',
};

/* ------------------------------------------------------------------ */
/* Portfolio 3.0 home (direction A "Trace"). New wording by Claude     */
/* from Ibrahim's own material (CONTENT_STRATEGY §2–§7); V3-D-008.     */
/* ------------------------------------------------------------------ */

/**
 * Home page (V3-R-21). One drawing per idea, and one drawing rule everywhere: a dashed line is what
 * should happen, a solid line is what does. Every statement comes from a case study, aiWorkflow or a
 * public repository.
 */
export const home = {
  /** Hero drawing: the payment case (S-01) as three layers of one app. */
  hero: {
    label: l('Software under inspection', 'برنامج تحت الفحص'),
    description: l(
      'Three layers of one app. The payment passes the interface, reaches the logic, and the credits never arrive in the data. After the fix they do.',
      'ثلاث طبقات لتطبيق واحد. ينجح الدفع في الواجهة ويصل إلى المنطق، ولا يصل الرصيد إلى البيانات. بعد الإصلاح يصل.',
    ),
    screen: { title: l('Buy credits', 'شراء رصيد'), side: l('Credits', 'الرصيد'), pay: l('Pay', 'ادفع') },
    layers: [l('Interface', 'الواجهة'), l('Logic', 'المنطق'), l('Data', 'البيانات')],
    unchecked: l('Not checked yet', 'لم يُفحص بعد'),
    accepted: l('Payment accepted', 'الدفع مقبول'),
    switchedOff: l('Service switched off', 'الخدمة موقوفة'),
    missing: l('Credits not added', 'لم يُضف الرصيد'),
    added: l('Credits added', 'أُضيف الرصيد'),
    was: l('Was: credits not added', 'كان: لم يُضف الرصيد'),
    /** The one round control: its name says what a press does. */
    control: {
      play: l('Play the animation', 'شغّل الحركة'),
      pause: l('Pause the animation', 'أوقف الحركة مؤقتًا'),
      resume: l('Resume the animation', 'تابع الحركة'),
      replay: l('Replay the animation', 'أعد الحركة'),
    },
    say: {
      ready: l('Follow one payment', 'تتبّع دفعة واحدة'),
      running: l('Following the payment', 'أتتبّع الدفعة'),
      paused: l('Paused', 'متوقف مؤقتًا'),
      found: l('Found the defect', 'وجدت الخلل'),
      fixed: l('Fixed. My retest passed.', 'أُصلح، ونجحت إعادة اختباري.'),
    },
    note: l('Illustration of a real case, not a live system.', 'رسم توضيحي لحالة حقيقية، وليس نظامًا حيًا.'),
    read: l('Read the case', 'اقرأ الحالة'),
  },
  cases: {
    title: l('Case studies', 'دراسات حالة'),
    intro: l('Real problems from my work, with the names removed.', 'مشكلات حقيقية من عملي، بلا أسماء.'),
    all: l('View all case studies', 'كل دراسات الحالة'),
    /** The payment case is told by the hero, so it is not repeated here. The first one is the large cover. */
    picks: ['print-hang', 'concurrent-payments', 'partial-external-sync'],
  },
  /** How I test (V3-R-22): four stages, one checklist that fills in from left to right. Nothing to click. */
  approach: {
    title: l('How I test', 'كيف أختبر'),
    intro: l('The same four steps for every feature, from the requirement to the retest.', 'الخطوات الأربع نفسها لكل ميزة، من المتطلب إلى إعادة الاختبار.'),
    stages: [
      {
        id: 'understand',
        title: l('Understand', 'أفهم'),
        does: l('I read the requirement, look for what could hurt a customer, and ask about anything unclear.', 'أقرأ المتطلب، وأبحث عما قد يضر العميل، وأسأل عن كل ما هو غير واضح.'),
        why: l('A wrong guess here becomes a wrong test later.', 'التخمين الخاطئ هنا يصبح اختبارًا خاطئًا لاحقًا.'),
      },
      {
        id: 'design',
        title: l('Design', 'أصمّم'),
        does: l('I write the scenarios most likely to break: limits, wrong states, and actions in an unusual order.', 'أكتب السيناريوهات الأقرب للكسر: الحدود، والحالات الخاطئة، والخطوات بترتيب غير معتاد.'),
        why: l('Problems hide at the edges, not on the normal path.', 'المشكلات تختبئ عند الحدود، لا في المسار المعتاد.'),
      },
      {
        id: 'investigate',
        title: l('Investigate', 'أحقّق'),
        does: l('I run them, and when one fails I collect the evidence and narrow it down.', 'أنفّذها، وعندما يفشل أحدها أجمع الأدلة وأضيّق السبب.'),
        why: l('A developer can act on a problem they can repeat.', 'يستطيع المطوّر معالجة مشكلة يمكنه تكرارها.'),
      },
      {
        id: 'verify',
        title: l('Verify', 'أتحقّق'),
        does: l('After the fix, I test again with the same data and check what is around it.', 'بعد الإصلاح، أعيد الاختبار بالبيانات نفسها وأفحص ما حوله.'),
        why: l('Fixed is not the same as verified.', '«أُصلح» لا تعني «تم التحقق منه».'),
      },
    ],
  },
  ai: {
    title: l('AI and automation', 'الذكاء الاصطناعي والأتمتة'),
    intro: l('The assistant drafts. I decide. Automation repeats.', 'المساعد يصوغ، وأنا أقرّر، والأتمتة تكرّر.'),
    more: l('See my AI workflow', 'طريقتي مع الذكاء الاصطناعي'),
    review: {
      title: l('AI drafts the tests. I review each one.', 'الذكاء الاصطناعي يصوغ الاختبارات، وأنا أراجع كل واحد'),
      rule: l('The rule: each group has a page limit.', 'القاعدة: كل مجموعة لها حد أقصى من الصفحات.'),
      drafts: [
        { kind: 'keep', text: l('One page below the limit', 'صفحة واحدة تحت الحد'), verdict: l('Keep', 'أبقيها') },
        { kind: 'keep', text: l('Exactly at the limit', 'عند الحد تمامًا'), verdict: l('Keep', 'أبقيها') },
        { kind: 'keep', text: l('One page above the limit', 'صفحة واحدة فوق الحد'), verdict: l('Keep', 'أبقيها') },
        { kind: 'cut', text: l('Exactly at the limit, again', 'عند الحد تمامًا، مرة أخرى'), verdict: l('Duplicate, removed', 'مكررة، أحذفها') },
        { kind: 'cut', text: l('Some large file', 'ملف كبير ما'), verdict: l('Too vague, rejected', 'مبهمة، أرفضها') },
        { kind: 'mine', text: l('About twice the limit', 'حوالي ضعف الحد'), verdict: l('Added from my risk knowledge', 'أضفتها من خبرتي بالمخاطر') },
      ],
      before: l('See the draft before my review', 'اعرض المسودة قبل مراجعتي'),
      after: l('Show my review again', 'اعرض مراجعتي مجددًا'),
      note: l('A prepared example that follows my real rules. Nothing is generated here.', 'مثال معدّ مسبقًا من قواعد عملي. لا شيء يُولَّد هنا.'),
    },
    /** The login collection in the public Postman repository, in plain words. Requests and codes are in the QA Lab. */
    run: {
      title: l('Automation repeats the routine checks', 'الأتمتة تعيد الفحوص المتكررة'),
      intro: l('Practice project: one account, followed from creation to deletion.', 'مشروع تدريبي: حساب واحد، من إنشائه حتى حذفه.'),
      steps: [
        l('Create an account', 'أنشئ حسابًا'),
        l('Sign in', 'سجّل الدخول'),
        l('Read the account', 'اقرأ الحساب'),
        l('Change it', 'عدّله'),
        l('Delete it', 'احذفه'),
        l('Confirm it is gone', 'تأكد أنه حُذف'),
      ],
      passed: l('passed', 'ناجح'),
      sum: l('8 checks, 0 failed', '8 فحوص، ولا فشل'),
      when: l('Recorded Newman run, 23 April 2026', 'تشغيل مسجّل بـ Newman، ‏23 نيسان 2026'),
    },
  },
  /** QA Lab (V3-R-22): the three things a visitor can do there, each one a link to its place. */
  lab: {
    title: l('QA Lab', 'مختبر الجودة'),
    intro: l('Try testing yourself, and see my practice projects at work.', 'جرّب الاختبار بنفسك، وشاهد مشاريعي التدريبية وهي تعمل.'),
    enter: l('Enter the QA Lab', 'ادخل مختبر الجودة'),
    defect: {
      title: l('Find the defect', 'اكتشف الخلل'),
      text: l('Something failed, and the app showed this. What is wrong with it?', 'فشل شيء ما، فعرض التطبيق هذا. ما الخطأ فيه؟'),
    },
    browser: {
      title: l('Follow a browser test', 'تتبّع اختبار متصفح'),
      text: l('A script signs in to a shop the way a customer would, then checks that it worked.', 'برنامج يسجّل الدخول إلى متجر كما يفعل العميل، ثم يتحقق أنه نجح.'),
    },
    report: {
      title: l('Read a real test report', 'اقرأ تقرير اختبار حقيقيًا'),
      text: l('Six API requests, eight checks, and the report they produced.', 'ستة طلبات API، وثمانية فحوص، والتقرير الذي نتج عنها.'),
    },
  },
  end: {
    title: l('Have a role, or a product that needs testing?', 'عندك وظيفة، أو منتج يحتاج اختبارًا؟'),
    action: l('Contact me', 'تواصل معي'),
  },
};
