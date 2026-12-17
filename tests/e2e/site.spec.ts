import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const EXPECTED_EXTERNAL = new Set([
  'https://github.com/ibrahimanahya',
  'https://www.linkedin.com/in/ibrahim-nahya/',
  'mailto:ibrahim.anahya@gmail.com',
  'tel:+962780337075',
  'https://wa.me/962780337075',
  'https://github.com/ibrahimanahya/AutomationExercise-POM-Framework',
  'https://github.com/ibrahimanahya/QA-Automation-Selenium-Testng',
  'https://github.com/ibrahimanahya/Postman-API-Testing-Automation',
  'https://github.com/ibrahimanahya/QA-Bug-Reports',
]);

async function caseCount(page: Page) {
  return page.getByTestId('case-row').count();
}

// Headline chosen by Ibrahim in the Phase 04A review (DECISIONS D-033).
const HEADLINE_EN = 'Software QA for SaaS products in Arabic and English.';
const HEADLINE_AR = 'ضمان جودة لمنتجات SaaS بالعربية والإنجليزية.';

test.describe('first screen', () => {
  test('English hero: headline, employer, credibility line, two actions', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(HEADLINE_EN);
    const hero = page.locator('.hero');
    await expect(hero.locator('.hero-kicker')).toHaveText('Ibrahim Nahya · Software QA Engineer, Amman');
    await expect(page.getByTestId('hero-summary')).toContainText('the only QA engineer at Fekra for Artificial Intelligence');
    const proof = page.getByTestId('hero-proof');
    await expect(proof.locator('li')).toHaveText(['ISTQB CTFL 4.0.1', '500+ bilingual defect reports', '750+ tickets verified']);
    // At most two calls to action in the hero (IA §5).
    await expect(hero.getByRole('link')).toHaveCount(2);
    await expect(hero.getByRole('link', { name: 'View selected work' })).toHaveAttribute('href', '/#work');
    await expect(hero.getByRole('link', { name: 'Download CV (PDF)' })).toBeVisible();
    await expect(hero).toContainText('Open to QA roles in Amman, remote, or with relocation, including the GCC.');
    // The portrait sits next to the name, so it is decorative.
    await expect(hero.locator('img')).toHaveAttribute('alt', '');
    await expect.poll(() => hero.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(400);
  });

  // Phase 04C: the sample test case panel left the home page; the case keeps its own page.
  test('sample test case TC-021 is still published, Not Run', async ({ page }) => {
    await page.goto('/lab/docutrail/cases/TC-021/');
    await expect(page.locator('main')).toContainText('Buy credits for a disabled service');
    await expect(page.locator('main')).toContainText('Not Run');
  });

  test('personal GitHub projects are listed with links', async ({ page }) => {
    await page.goto('/');
    const list = page.getByTestId('personal-projects');
    await expect(list.locator(':scope > li')).toHaveCount(4);
    await expect(list.getByRole('link')).toHaveCount(4);
  });

  test('Arabic switch: RTL, persisted, IDs stay LTR', async ({ page }) => {
    await page.goto('/');
    // The accessible name is the visible text (WCAG 2.5.3).
    await page.locator('.site-header').getByRole('link', { name: 'عربي', exact: true }).click();
    await expect(page).toHaveURL(/\/ar\/$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(HEADLINE_AR);
    await expect(page.getByTestId('hero-summary')).toContainText('فكرة للذكاء الاصطناعي');
    await expect(page.getByTestId('hero-proof').locator('li')).toHaveText(['ISTQB CTFL 4.0.1', 'أكثر من 500 تقرير خلل ثنائي اللغة', 'أكثر من 750 تذكرة تحققت منها']);
    await expect(page.getByTestId('lab-docutrail')).toContainText('مشروع وهمي');
    await expect(page.getByTestId('lab-docutrail')).toContainText('52 حالة اختبار مصممة');
    // Tool names stay left-to-right inside Arabic text.
    await expect(page.locator('.hp-tools').first()).toHaveAttribute('dir', 'ltr');
    // Preference survives a visit to the root URL.
    await page.goto('/');
    await expect(page).toHaveURL(/\/ar\/$/);
    await page.locator('.site-header').getByRole('link', { name: 'English', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await page.goto('/');
    await expect(page).toHaveURL(/localhost:4173\/$/);
  });

  for (const lang of ['en', 'ar'] as const) {
    test(`hero fits one phone screen with the header (${lang}, 390 × 844)`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(lang === 'ar' ? '/ar/' : '/');
      await page.evaluate(() => document.fonts.ready);
      const bottom = await page.locator('.hero').evaluate((el) => el.getBoundingClientRect().bottom + window.scrollY);
      expect(bottom).toBeLessThanOrEqual(844);
      await expect(page.locator('.hero').getByRole('link', { name: lang === 'ar' ? 'شاهد أعمالًا مختارة' : 'View selected work' })).toBeInViewport();
    });
  }
});

test.describe('selected work', () => {
  const featured = [
    ['payment-disabled-service', 'Payment taken for a disabled service', 'دفع مقابل خدمة موقوفة'],
    ['bulk-splitting-ownership', 'Bulk splitting and document ownership', 'التقسيم التلقائي وملكية المستندات'],
    ['partial-external-sync', 'Partial external synchronization', 'مزامنة خارجية ناقصة'],
  ];

  for (const lang of ['en', 'ar'] as const) {
    test(`three case studies in order, each with a diagram and a link (${lang})`, async ({ page }) => {
      await page.goto(lang === 'ar' ? '/ar/' : '/');
      const section = page.locator('#work');
      await expect(section.getByRole('heading', { level: 2 })).toHaveText(lang === 'ar' ? 'أعمال مختارة' : 'Selected work');
      // The anonymization label is always visible, never collapsed.
      await expect(section.locator('.label-anon')).toBeVisible();
      const cases = page.getByTestId('selected-work').locator(':scope > li');
      await expect(cases).toHaveCount(3);
      await expect(cases.locator('h3')).toHaveText(featured.map((f) => (lang === 'ar' ? f[2] : f[1])));
      for (const [i, [slug]] of featured.entries()) {
        const item = cases.nth(i);
        await expect(item.getByTestId('work-diagram')).toBeVisible();
        const link = item.getByRole('link');
        await expect(link).toHaveCount(1);
        await expect(link).toHaveAttribute('href', `${lang === 'ar' ? '/ar' : ''}/work/${slug}/`);
      }
      // Where the defect showed up is marked in words, not by colour alone.
      await expect(cases.nth(0).locator('.wd-defect')).toHaveText(lang === 'ar' ? 'وجدت: تمّ الدفع ولم يُضف أي رصيد.' : 'Found: the payment went through and no credits were added.');
      await expect(cases.nth(2).locator('.wd-fail')).toBeVisible();
      // The other case studies are on the Work page (05A); home links to it once.
      await expect(page.getByTestId('all-case-studies')).toHaveText(lang === 'ar' ? 'كل دراسات الحالة الخمس' : 'All 5 case studies');
      await expect(page.getByTestId('all-case-studies')).toHaveAttribute('href', lang === 'ar' ? '/ar/work/' : '/work/');
      // No template cards in this section.
      await expect(section.locator('.card, .badge, .eyebrow')).toHaveCount(0);
    });
  }

  // D-037: on phones only the lead case keeps its diagram; from 600 px up all three show.
  for (const lang of ['en', 'ar'] as const) {
    test(`phones show only the lead diagram, tablets show all three (${lang})`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(lang === 'ar' ? '/ar/' : '/');
      const cases = page.getByTestId('selected-work').locator(':scope > li');
      await expect(cases.nth(0).getByTestId('work-diagram')).toBeVisible();
      await expect(cases.nth(1).getByTestId('work-diagram')).toBeHidden();
      await expect(cases.nth(2).getByTestId('work-diagram')).toBeHidden();
      // Every case keeps its teaser and link on phones.
      for (let i = 0; i < 3; i++) {
        await expect(cases.nth(i).locator('.sw-teaser')).toBeVisible();
        await expect(cases.nth(i).getByRole('link')).toBeVisible();
      }
      await page.setViewportSize({ width: 768, height: 1024 });
      for (let i = 0; i < 3; i++) await expect(cases.nth(i).getByTestId('work-diagram')).toBeVisible();
    });
  }

  test('decision table is a real table with row and column headers', async ({ page }) => {
    await page.goto('/');
    const table = page.locator('#work .wd-table');
    await expect(table.getByRole('columnheader')).toHaveText(['Service state', 'Expected result']);
    await expect(table.getByRole('rowheader')).toHaveText(['Off', 'On']);
  });

  test('state arrows point the reading direction in Arabic', async ({ page }) => {
    await page.goto('/ar/');
    const arrow = await page.locator('#work .wd-states li').nth(1).evaluate((el) => getComputedStyle(el, '::before').content);
    expect(arrow).toContain('←');
  });

  test('QA Lab preview: DocuTrail with its label and CSV counts, the practice projects, the AI workflow', async ({ page }) => {
    await page.goto('/');
    const lab = page.locator('#lab');
    await expect(lab.getByRole('heading', { level: 2 })).toHaveText('QA Lab');
    const dt = page.getByTestId('lab-docutrail');
    await expect(dt.locator('.label-fictional')).toHaveText('Fictional project');
    await expect(dt).toContainText('52 test cases designed · 0 executed');
    await expect(dt).toContainText('no test was executed');
    await expect(dt.getByRole('link', { name: 'Open DocuTrail' })).toHaveAttribute('href', '/lab/docutrail/');
    await expect(lab.locator('.label-practice')).toHaveText('Practice project');
    await expect(lab.getByTestId('personal-projects').locator(':scope > li')).toHaveCount(4);
    await expect(lab.locator('a[href="/lab/ai-workflow/"]')).toHaveCount(1);
    await expect(lab.getByTestId('all-lab')).toHaveAttribute('href', '/lab/');
  });

  test('About preview and contact block on home; full sections live on their pages', async ({ page }) => {
    await page.goto('/');
    const about = page.locator('#about');
    await expect(about.getByRole('heading', { level: 2 })).toHaveText('About');
    await expect(about).toContainText('I started as a QA trainee');
    // Ibrahim asked to drop the degree from the introductions (D-068); it stays under Education on /about/.
    await expect(about).not.toContainText('sports');
    await expect(page.getByTestId('about-facts').locator('dd')).toHaveText([
      'QA Engineer, Fekra for Artificial Intelligence',
      'QA Trainee',
      'ISTQB CTFL 4.0.1',
    ]);
    await expect(about.getByRole('link', { name: 'More about me' })).toHaveAttribute('href', '/about/');
    const contact = page.locator('#contact');
    await expect(contact.getByRole('heading', { level: 2 })).toHaveText("Let's talk");
    await expect(contact.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', 'mailto:ibrahim.anahya@gmail.com');
    await expect(contact.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/ibrahim-nahya/');
    await expect(contact.getByTestId('contact-cv')).toHaveAttribute('download', /.+\.pdf$/);
    await expect(contact.getByRole('link', { name: /Need testing for your product/ })).toHaveAttribute('href', '/contact/#services');
    // The long sections moved to /about/ and /contact/ (D-040).
    await expect(page.locator('#experience, #skills, #services')).toHaveCount(0);
    // No template cards, badges or chips in the new home sections.
    await expect(page.locator('#lab, #about, #contact').locator('.card, .badge, .chips, .eyebrow')).toHaveCount(0);
  });
});

test.describe('header', () => {
  test('desktop: wordmark, four links, language, theme and CV', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    const header = page.locator('.site-header');
    await expect(header.getByRole('link', { name: 'Ibrahim Nahya', exact: true })).toHaveAttribute('href', '/');
    const nav = header.getByRole('navigation', { name: 'Main navigation' });
    await expect(nav.getByRole('link')).toHaveText(['Work', 'QA Lab', 'About', 'Contact']);
    await expect(header.getByRole('link', { name: 'عربي', exact: true })).toHaveAttribute('lang', 'ar');
    await expect(header.getByRole('group', { name: 'Theme' }).getByRole('button')).toHaveCount(3);
    const cv = header.getByRole('link', { name: 'CV (PDF)' });
    await expect(cv).toHaveCount(1);
    await expect(cv).toHaveAttribute('href', '/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf');
    await expect(page.locator('.menu-btn')).toBeHidden();
    // Home sections are anchors, so nothing is marked current on the home page.
    await expect(nav.locator('[aria-current]')).toHaveCount(0);
  });

  test('current section is marked on QA Lab and Work pages', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    await page.goto('/lab/');
    await expect(nav.getByRole('link', { name: 'QA Lab' })).toHaveAttribute('aria-current', 'page');
    await page.goto('/lab/docutrail/');
    await expect(nav.getByRole('link', { name: 'QA Lab' })).toHaveAttribute('aria-current', 'true');
    await page.goto('/lab/ai-workflow/');
    await expect(nav.getByRole('link', { name: 'QA Lab' })).toHaveAttribute('aria-current', 'true');
    await page.goto('/lab/docutrail/cases/TC-021/');
    await expect(nav.getByRole('link', { name: 'QA Lab' })).toHaveAttribute('aria-current', 'true');
    await page.goto('/work/payment-disabled-service/');
    await expect(nav.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'true');
    await expect(nav.locator('[aria-current]')).toHaveCount(1);
  });

  test('English pages load IBM Plex but not the Arabic web font; Arabic pages load it', async ({ page }) => {
    const fonts: string[] = [];
    page.on('request', (r) => {
      if (/\.woff2?$/.test(r.url())) fonts.push(r.url());
    });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    expect(fonts.some((f) => f.includes('ibm-plex-sans-latin'))).toBe(true);
    expect(fonts.filter((f) => f.includes('arabic'))).toEqual([]);
    fonts.length = 0;
    await page.goto('/ar/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    expect(fonts.some((f) => f.includes('ibm-plex-sans-arabic-arabic'))).toBe(true);
  });
});

test.describe('theme', () => {
  test('dark theme persists across reloads', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Dark' }).first().click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('button', { name: 'Dark' }).first()).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'System' }).first().click();
    await page.reload();
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.+/);
  });

  test('system dark scheme is respected', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'dark' });
    const page = await ctx.newPage();
    await page.goto('/');
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe('rgb(17, 21, 19)'); // --color-bg dark, #111513
    await ctx.close();
  });
});

for (const lang of ['en', 'ar'] as const) {
  test(`mobile navigation (${lang}) @mobile`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(lang === 'ar' ? '/ar/' : '/');
    const menu = page.locator('.menu-btn');
    await expect(menu).toBeVisible();
    await expect(page.locator('#site-menu')).toBeHidden();
    // The CV stays in the bar on phones, outside the closed menu.
    const cv = page.locator('.site-header').getByRole('link', { name: lang === 'ar' ? 'السيرة الذاتية (PDF)' : 'CV (PDF)' });
    await expect(cv).toHaveCount(1);
    await expect(cv).toBeVisible();
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#site-menu')).toBeVisible();
    await expect(page.locator('#site-menu').getByRole('link', { name: lang === 'ar' ? 'English' : 'عربي', exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#site-menu')).toBeHidden();
    await expect(menu).toBeFocused();
    // Work (05A), QA Lab (06A), About and Contact (04C, D-040) are pages.
    for (const nav of ['work', 'lab', 'about', 'contact']) {
      await menu.click();
      await page.locator(`#site-menu a[data-nav="${nav}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${lang === 'ar' ? '/ar' : ''}/${nav}/$`));
      await expect(page.locator(`#site-menu a[data-nav="${nav}"]`)).toHaveAttribute('aria-current', 'page');
      await expect(page.locator('#site-menu')).toBeHidden();
    }
  });
}

// Phase 05A: Work overview page.
test.describe('Work page', () => {
  for (const lang of ['en', 'ar'] as const) {
    test(`lists all five case studies, featured first, each linked (${lang})`, async ({ page }) => {
      await page.goto(lang === 'ar' ? '/ar/work/' : '/work/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'ar' ? 'الأعمال' : 'Work');
      await expect(page).toHaveTitle(lang === 'ar' ? 'الأعمال · ابراهيم نهيا' : 'Work · Ibrahim Nahya');
      await expect(page.locator('main .label-anon')).toBeVisible();
      const items = page.getByTestId('work-list').locator(':scope > li');
      await expect(items).toHaveCount(5);
      const slugs = await items.getByRole('link').evaluateAll((as) => as.map((a) => a.getAttribute('href')!.replace(/^\/ar/, '').split('/').filter(Boolean).pop()));
      expect(slugs).toEqual(['payment-disabled-service', 'bulk-splitting-ownership', 'partial-external-sync', 'tenant-validation', 'localization-name-parsing']);
      for (let i = 0; i < 5; i++) await expect(items.nth(i).locator('.work-risk')).not.toBeEmpty();
      await expect(page.locator('main').locator('.card, .badge, .eyebrow')).toHaveCount(0);
      await expect(page.locator('.site-header a[data-nav="work"]')).toHaveAttribute('aria-current', 'page');
    });
  }

  test('a case study links back to the Work page and marks Work as the current area', async ({ page }) => {
    await page.goto('/work/');
    await page.getByTestId('work-list').getByRole('link').nth(3).click();
    await expect(page.locator('.site-header a[data-nav="work"]')).toHaveAttribute('aria-current', 'true');
    await page.getByRole('navigation', { name: 'You are here' }).getByRole('link', { name: 'Work' }).click();
    await expect(page).toHaveURL(/\/work\/$/);
  });
});

// Phase 06A: QA Lab landing and the AI workflow under it.
test.describe('QA Lab page', () => {
  for (const lang of ['en', 'ar'] as const) {
    test(`DocuTrail with its limits, four labelled practice projects, the AI workflow (${lang})`, async ({ page }) => {
      const p = lang === 'ar' ? '/ar' : '';
      await page.goto(`${p}/lab/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'ar' ? 'مختبر الجودة' : 'QA Lab');
      await expect(page).toHaveTitle(lang === 'ar' ? 'مختبر الجودة · ابراهيم نهيا' : 'QA Lab · Ibrahim Nahya');
      const dt = page.getByTestId('lab-docutrail');
      await expect(dt.locator('.label-fictional')).toBeVisible();
      await expect(page.getByTestId('lab-counts')).toContainText(lang === 'ar' ? '52 حالة اختبار مصممة' : '52 test cases designed');
      await expect(page.getByTestId('lab-counts')).toContainText(lang === 'ar' ? '0 منفذة' : '0 executed');
      await expect(page.getByTestId('lab-limits')).toBeVisible();
      await expect(dt.getByRole('link')).toHaveAttribute('href', `${p}/lab/docutrail/`);
      const projects = page.getByTestId('lab-projects').locator(':scope > li');
      await expect(projects).toHaveCount(4);
      for (let i = 0; i < 4; i++) {
        await expect(projects.nth(i).locator('.label-practice')).toBeVisible();
        await expect(projects.nth(i).locator('a')).toHaveAttribute('href', /^https:\/\/github\.com\/ibrahimanahya\//);
      }
      await expect(page.getByTestId('lab-ai').getByRole('link')).toHaveAttribute('href', `${p}/lab/ai-workflow/`);
      await expect(page.locator('main').locator('.card, .badge, .eyebrow')).toHaveCount(0);
    });
  }

  test('AI workflow lives under QA Lab, keeps its nine steps and guardrails, and links back', async ({ page }) => {
    await page.goto('/lab/ai-workflow/');
    await expect(page.getByTestId('ai-workflow').locator('.aiw-steps > li')).toHaveCount(9);
    await expect(page.locator('.aiw-guardrails li')).toHaveCount(4);
    await expect(page.locator('main').locator('.card')).toHaveCount(0);
    await page.getByRole('navigation', { name: 'You are here' }).getByRole('link', { name: 'QA Lab' }).click();
    await expect(page).toHaveURL(/\/lab\/$/);
  });

  test('old /ai-workflow/ URL redirects to /lab/ai-workflow/ and keeps the query and hash', async ({ page, request }) => {
    for (const [from, to] of [
      ['/ai-workflow/', '/lab/ai-workflow/'],
      ['/ar/ai-workflow/', '/ar/lab/ai-workflow/'],
    ]) {
      await page.goto(from + '?ref=old#top');
      await expect(page).toHaveURL(new RegExp(`${to.replace(/\//g, '\\/')}\\?ref=old#top$`));
      await expect(page.getByTestId('ai-workflow')).toBeVisible();
      const html = await (await request.get(from)).text();
      expect(html).toContain(`<meta http-equiv="refresh" content="0; url=${to}">`);
      expect(html).toContain('noindex');
    }
    const xml = await (await request.get('/sitemap.xml')).text();
    expect(xml).toContain('https://ibrahimanahya.github.io/lab/');
    expect(xml).toContain('https://ibrahimanahya.github.io/ar/lab/ai-workflow/');
    expect(xml).not.toContain('https://ibrahimanahya.github.io/ai-workflow/');
  });
});

// Phase 04C (D-040): holding pages carry the old home sections unchanged until 07A and 07C.
test.describe('About and Contact pages', () => {
  for (const lang of ['en', 'ar'] as const) {
    // Phase 07A: About rebuilt (COPY_DECK §7); experience, education, certificates and languages keep their text.
    test(`about page: story, at a glance, experience, education, certificates, languages, skills, how I work, CV (${lang})`, async ({ page }) => {
      await page.goto(lang === 'ar' ? '/ar/about/' : '/about/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'ar' ? 'عني' : 'About');
      await expect(page).toHaveTitle(lang === 'ar' ? 'عني · ابراهيم نهيا' : 'About · Ibrahim Nahya');
      await expect(page.locator('.about-head img')).toHaveAttribute('alt', lang === 'ar' ? 'ابراهيم نهيا' : 'Ibrahim Nahya');
      await expect(page.locator('.about-head')).toContainText(lang === 'ar' ? 'منذ تموز 2026' : 'since July 2026');
      const glance = page.getByTestId('about-glance');
      await expect(glance).toContainText(lang === 'ar' ? 'Jira، Postman، Chrome DevTools' : 'Jira, Postman, Chrome DevTools');
      await expect(glance.locator('dt')).toContainText([lang === 'ar' ? 'مشاريع تدريبية' : 'Practice projects']);
      await expect(page.locator('#experience [data-experience]')).toHaveCount(2);
      await expect(page.locator('#experience')).toContainText(lang === 'ar' ? 'فكرة للذكاء الاصطناعي' : 'Fekra for Artificial Intelligence');
      await expect(page.locator('#certificates')).toContainText('CTFL 4.0.1');
      await expect(page.locator('#education')).toContainText(lang === 'ar' ? 'الجامعة الهاشمية' : 'The Hashemite University');
      await expect(page.locator('#languages li')).toHaveCount(2);
      await expect(page.locator('#skills [data-skill-group]')).not.toHaveCount(0);
      await expect(page.locator('#how a')).toHaveAttribute('href', `${lang === 'ar' ? '/ar' : ''}/lab/ai-workflow/`);
      await expect(page.getByTestId('about-cv')).toHaveAttribute('href', '/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf');
      await expect(page.locator('main').locator('.card, .chips, .badge, .timeline')).toHaveCount(0);
      await expect(page.locator('.site-header a[data-nav="about"]')).toHaveAttribute('aria-current', 'page');
    });

    test(`contact page holds every contact link, the CV and the services (${lang})`, async ({ page }) => {
      await page.goto(lang === 'ar' ? '/ar/contact/' : '/contact/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'ar' ? 'التواصل' : 'Contact');
      const ids = await page.locator('#contact [data-contact]').evaluateAll((as) => as.map((a) => a.getAttribute('data-contact')));
      expect(ids).toEqual(['email', 'linkedin', 'github', 'whatsapp', 'phone']);
      await expect(page.locator('#contact a[download]')).toHaveCount(1);
      await expect(page.locator('#services .service-list > li')).toHaveCount(4);
      await expect(page.locator('main').locator('.card, .section-alt')).toHaveCount(0);
      await expect(page.locator('.site-header a[data-nav="contact"]')).toHaveAttribute('aria-current', 'page');
    });
  }

  // Phase 07B: skills are grouped text with links to where they are shown; no bars, meters or chips.
  test('skills link to evidence and carry the approved Playwright line', async ({ page }) => {
    await page.goto('/about/#skills');
    const skills = page.locator('#skills');
    await expect(skills.locator('progress, meter, [role="progressbar"], .chips, .skill-bar')).toHaveCount(0);
    expect(await skills.locator('.skill-evidence a').evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual([
      '/work/',
      '/lab/docutrail/',
      '/lab/',
      '/lab/ai-workflow/',
    ]);
    await expect(skills.locator('[data-skill-group="learning"] .skill-detail')).toHaveText(
      "Playwright: learning; used at work, with Claude's help, for a concurrent-payments stress test.",
    );
    await expect(skills.locator('[data-skill-group="training"]')).toContainText('Not used in production work.');
  });

  test('the freelance link opens the services on the contact page', async ({ page }) => {
    await page.goto('/');
    await page.locator('#contact').getByRole('link', { name: /Need testing for your product/ }).click();
    await expect(page).toHaveURL(/\/contact\/#services$/);
    await expect(page.locator('#services')).toBeInViewport();
  });
});

// Phase 08: the narrowest supported phone (320 px) in both languages; nothing scrolls sideways.
test('320 px: no horizontal overflow on key pages in English and Arabic', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ['/', '/ar/', '/ar/work/partial-external-sync/', '/lab/docutrail/cases/', '/ar/lab/docutrail/', '/ar/about/', '/ar/contact/']) {
    await page.goto(path);
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(sw, path).toBeLessThanOrEqual(cw);
  }
});

test.describe('footer', () => {
  for (const path of ['/', '/ar/', '/lab/docutrail/', '/work/partial-external-sync/', '/about/']) {
    test(`footer on ${path}: honesty line, nav, language and contact links`, async ({ page }) => {
      await page.goto(path);
      const ar = path.startsWith('/ar/');
      const footer = page.locator('.site-footer');
      await expect(footer.getByTestId('footer-honesty')).toHaveText(
        ar ? 'القصص المهنية مُجهَّلة، وDocuTrail مشروع وهمي.' : 'Professional stories are anonymized. DocuTrail is a fictional project.',
      );
      await expect(footer.locator('[data-footer-nav]')).toHaveCount(4);
      await expect(footer.getByRole('link', { name: ar ? 'English' : 'عربي', exact: true })).toBeVisible();
      const contacts = await footer.locator('[data-footer-contact]').evaluateAll((as) => as.map((a) => a.getAttribute('data-footer-contact')));
      expect(contacts).toEqual(['email', 'linkedin', 'github', 'cv']);
      // The developer line is gone (AUDIT L-4).
      await expect(footer).not.toContainText('React');
    });
  }
});

test.describe('DocuTrail explorer', () => {
  test('counts come from the CSV and no pass rate is shown', async ({ page }) => {
    await page.goto('/lab/docutrail/');
    await expect(page.locator('[data-stat="cases"]')).toHaveText('52');
    await expect(page.locator('[data-stat="requirements"]')).toHaveText('15');
    await expect(page.locator('[data-stat="executed"]')).toHaveText('0');
    await expect(page.getByTestId('docutrail-stats')).not.toContainText('%');
    await expect(page.locator('main')).not.toContainText(/pass rate:/i);
    await page.goto('/lab/docutrail/cases/');
    expect(await caseCount(page)).toBe(52);
  });

  test('filters by module, category, priority and search; reset', async ({ page }) => {
    await page.goto('/lab/docutrail/cases/');
    await page.getByLabel('Category').selectOption('Permissions');
    expect(await caseCount(page)).toBe(4);
    await page.getByLabel('Reset filters').or(page.getByRole('button', { name: 'Reset filters' })).first().click();
    expect(await caseCount(page)).toBe(52);
    await page.getByLabel('Priority').selectOption('Highest');
    expect(await caseCount(page)).toBe(2);
    await page.getByRole('button', { name: 'Reset filters' }).first().click();
    await page.getByLabel('Module').selectOption('Billing & Credits');
    expect(await caseCount(page)).toBe(3);
    await page.getByRole('button', { name: 'Reset filters' }).first().click();
    await page.getByLabel('Search cases').fill('TC-021');
    expect(await caseCount(page)).toBe(1);
    await expect(page.getByTestId('results-count')).toHaveText('1 of 52 cases');
    // Filter state is in the URL, so it can be shared.
    expect(page.url()).toContain('q=TC-021');
  });

  test('no-results state and recovery', async ({ page }) => {
    await page.goto('/lab/docutrail/cases/?q=zzzz-no-match');
    await expect(page.getByTestId('empty-state')).toBeVisible();
    await page.getByTestId('empty-state').getByRole('button').click();
    expect(await caseCount(page)).toBe(52);
  });

  test('case details open with the keyboard', async ({ page }) => {
    await page.goto('/lab/docutrail/cases/?q=TC-021');
    const toggle = page.getByTestId('case-row').getByRole('button');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const row = page.getByTestId('case-row');
    await expect(row.getByText('Steps')).toBeVisible();
    await expect(row.getByText('Expected result')).toBeVisible();
    await expect(row.locator('.steps li')).toHaveCount(3);
    await page.keyboard.press('Space');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  // Phase 06C: explorer and case page use labels and hairlines, not badges, pills or cards.
  test('explorer page: trail, labels, rows without pills; a row links to its case page', async ({ page }) => {
    await page.goto('/lab/docutrail/cases/?q=TC-046');
    await expect(page.getByRole('navigation', { name: 'You are here' }).getByRole('link')).toHaveText(['QA Lab', 'DocuTrail']);
    await expect(page.locator('main').locator('.badge, .tag, .card, .chevron')).toHaveCount(0);
    await expect(page.getByTestId('case-row').locator('.case-tags')).toHaveText('Negative · Highest');
    await page.getByTestId('case-row').getByRole('button').click();
    await page.getByTestId('case-row').getByRole('link', { name: 'Link to this case' }).click();
    await expect(page).toHaveURL(/\/lab\/docutrail\/cases\/TC-046\/$/);
    const cp = page.getByTestId('case-page');
    await expect(cp.locator('.label-fictional')).toBeVisible();
    await expect(cp.locator('.cs-meta .label-notrun')).toHaveText('Not Run');
    await expect(cp.locator('.badge, .notice')).toHaveCount(0);
  });

  test('Arabic explorer works and keeps IDs LTR', async ({ page }) => {
    await page.goto('/ar/lab/docutrail/cases/');
    await page.getByLabel('الفئة').selectOption('Localization');
    expect(await caseCount(page)).toBe(4);
    await expect(page.locator('.case-toggle .code').first()).toHaveAttribute('dir', 'ltr');
    await page.getByLabel('ابحث في الحالات').fill('لا يوجد شيء');
    await expect(page.getByTestId('empty-state')).toContainText('لا توجد حالات');
  });
});

// Phase 06B: DocuTrail moved to /lab/docutrail/ (IA §8). Overview, three pages, trails, redirects.
test.describe('DocuTrail under QA Lab', () => {
  for (const lang of ['en', 'ar'] as const) {
    test(`overview: trail, label, limits, links to the three pages, sample case, workbook (${lang})`, async ({ page }) => {
      const p = lang === 'ar' ? '/ar' : '';
      await page.goto(`${p}/lab/docutrail/`);
      const trail = page.getByRole('navigation', { name: lang === 'ar' ? 'أنت هنا' : 'You are here' });
      await expect(trail.getByRole('link')).toHaveAttribute('href', `${p}/lab/`);
      await expect(page.locator('main .label-fictional').first()).toBeVisible();
      await expect(page.getByTestId('docutrail-limits')).toBeVisible();
      const inside = page.getByTestId('docutrail-inside').getByRole('link');
      expect(await inside.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toEqual([
        `${p}/lab/docutrail/cases/`,
        `${p}/lab/docutrail/requirements/`,
        `${p}/lab/docutrail/reports/`,
      ]);
      await expect(page.getByTestId('sample-case')).toContainText('TC-021');
      await expect(page.getByTestId('sample-case').getByRole('link').last()).toHaveAttribute('href', `${p}/lab/docutrail/cases/TC-021/`);
      await expect(page.getByTestId('workbook-download')).toBeVisible();
      await expect(page.locator('main').getByText(lang === 'ar' ? 'العودة إلى الأعمال' : 'Back to work')).toHaveCount(0);
    });
  }

  test('detail pages carry the trail back through DocuTrail', async ({ page }) => {
    await page.goto('/lab/docutrail/requirements/REQ-12/');
    const trail = page.getByRole('navigation', { name: 'You are here' });
    await expect(trail.getByRole('link')).toHaveText(['QA Lab', 'DocuTrail', 'Requirements']);
    await trail.getByRole('link', { name: 'Requirements' }).click();
    await expect(page).toHaveURL(/\/lab\/docutrail\/requirements\/$/);
    await expect(page.locator('[data-req-id]')).toHaveCount(15);
  });

  test('old /work/docutrail/ URLs and anchors land on the new pages, keeping the query', async ({ page, request }) => {
    for (const [from, to] of [
      ['/work/docutrail/', /\/lab\/docutrail\/$/],
      ['/work/docutrail/#why', /\/lab\/docutrail\/#why$/],
      ['/work/docutrail/?q=TC-021#explorer', /\/lab\/docutrail\/cases\/\?q=TC-021$/],
      ['/ar/work/docutrail/#requirements', /\/ar\/lab\/docutrail\/requirements\/$/],
      ['/work/docutrail/#bug-template', /\/lab\/docutrail\/reports\/#bug-template$/],
      ['/ar/work/docutrail/#files', /\/ar\/lab\/docutrail\/reports\/#files$/],
      ['/work/docutrail/cases/TC-011/', /\/lab\/docutrail\/cases\/TC-011\/$/],
      ['/ar/work/docutrail/requirements/REQ-03/', /\/ar\/lab\/docutrail\/requirements\/REQ-03\/$/],
      ['/work/docutrail/reports/BUG-004/', /\/lab\/docutrail\/reports\/BUG-004\/$/],
    ] as const) {
      await page.goto(from);
      await expect(page, from).toHaveURL(to);
      await expect(page.getByTestId('not-found')).toHaveCount(0);
    }
    await page.goto('/work/docutrail/?q=TC-021#explorer');
    expect(await caseCount(page)).toBe(1);
    const html = await (await request.get('/work/docutrail/cases/TC-011/')).text();
    expect(html).toContain('<meta http-equiv="refresh" content="0; url=/lab/docutrail/cases/TC-011/">');
    expect(html).toContain('noindex');
    const xml = await (await request.get('/sitemap.xml')).text();
    expect(xml).toContain('https://ibrahimanahya.github.io/lab/docutrail/cases/');
    expect(xml).not.toContain('/work/docutrail/');
  });
});

test.describe('linking', () => {
  test('requirement links to its cases and back', async ({ page }) => {
    await page.goto('/lab/docutrail/requirements/REQ-12/');
    const linked = page.getByTestId('linked-cases');
    await expect(linked.locator('a')).toHaveText(['TC-021', 'TC-022', 'TC-046']);
    await linked.getByRole('link', { name: 'TC-021' }).click();
    await expect(page).toHaveURL(/\/lab\/docutrail\/cases\/TC-021\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('TC-021');
    await expect(page.locator('main')).toContainText('Not Run');
    await page.getByRole('link', { name: 'BUG-001' }).click();
    await expect(page.locator('main')).toContainText('Illustrative');
    await page.getByRole('link', { name: 'REQ-12' }).click();
    await expect(page).toHaveURL(/requirements\/REQ-12\/$/);
  });

  // Phase 06D: requirements and reports pages use hairline lists and labels, no cards or chips.
  test('requirements and reports pages: lists, labels, templates and files', async ({ page }) => {
    await page.goto('/lab/docutrail/requirements/');
    await expect(page.locator('.req-item')).toHaveCount(15);
    await expect(page.locator('main').locator('.card, .badge, .notice')).toHaveCount(0);
    await expect(page.locator('[data-req-id="REQ-12"] .label-notrun')).toHaveText('Not Run');
    await page.goto('/lab/docutrail/reports/');
    await expect(page.locator('.report-item')).toHaveCount(6);
    await expect(page.locator('.report-item .label-illustrative')).toHaveCount(6);
    await expect(page.locator('main').locator('.card, .badge, .notice')).toHaveCount(0);
    await expect(page.getByTestId('bug-template').locator('.label-template')).toBeVisible();
    await expect(page.locator('#files').getByTestId('workbook-download')).toBeVisible();
    await page.goto('/lab/docutrail/reports/BUG-001/');
    await expect(page.getByRole('navigation', { name: 'You are here' }).getByRole('link')).toHaveText(['QA Lab', 'DocuTrail', 'Illustrative reports']);
    await expect(page.getByTestId('report-page').locator('.cs-meta .label-illustrative')).toBeVisible();
  });

  test('every illustrative report is labelled and links to matching cases', async ({ page }) => {
    await page.goto('/lab/docutrail/reports/');
    const cards = page.locator('[data-report-id]');
    await expect(cards).toHaveCount(6);
    for (let i = 0; i < 6; i++) await expect(cards.nth(i)).toContainText('Illustrative');
    await expect(page.getByTestId('bug-template')).toContainText('Bug report template');
    await expect(page.getByTestId('bug-template')).toContainText('Steps to reproduce');
    await page.goto('/lab/docutrail/reports/BUG-006/');
    const full = page.getByTestId('full-report');
    await expect(full).toContainText('AHMAD BIN YUSOF RAHMAN');
    await expect(full.locator('.steps li')).toHaveCount(2);
    await page.goto('/ar/lab/docutrail/reports/BUG-001/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('شراء الرصيد');
  });

  test('deep links load directly in both languages', async ({ page }) => {
    for (const url of ['/ar/lab/docutrail/cases/TC-011/', '/lab/docutrail/requirements/', '/ar/lab/docutrail/reports/', '/work/partial-external-sync/', '/ar/work/tenant-validation/', '/ar/lab/ai-workflow/', '/lab/']) {
      const res = await page.goto(url);
      expect(res?.status()).toBe(200);
      await expect(page.getByTestId('not-found')).toHaveCount(0);
    }
    await page.goto('/lab/docutrail/cases/TC-999/');
    await expect(page.getByTestId('not-found')).toBeVisible();
  });

  test('case study separates completed verification from proposed retest', async ({ page }) => {
    await page.goto('/work/partial-external-sync/');
    await expect(page.getByTestId('completed-verification')).toBeVisible();
    await expect(page.getByTestId('proposed-retest')).toContainText('not claimed as completed');
    await page.goto('/work/payment-disabled-service/');
    await expect(page.getByTestId('completed-verification')).toHaveCount(0);
  });

  // Phase 05B: case study template and the move from /stories/<slug>/ to /work/<slug>/ (IA §8).
  for (const lang of ['en', 'ar'] as const) {
    test(`case study template: you-are-here, label, sections, next case, contact line (${lang})`, async ({ page }) => {
      const p = lang === 'ar' ? '/ar' : '';
      await page.goto(`${p}/work/bulk-splitting-ownership/`);
      const crumbs = page.getByRole('navigation', { name: lang === 'ar' ? 'أنت هنا' : 'You are here' });
      await expect(crumbs.getByRole('link')).toHaveAttribute('href', `${p}/work/`);
      await expect(crumbs.locator('[aria-current="page"]')).toHaveText(lang === 'ar' ? 'التقسيم التلقائي وملكية المستندات' : 'Bulk splitting and document ownership');
      await expect(page.locator('main .label-anon')).toBeVisible();
      await expect(page.getByTestId('work-diagram')).toBeVisible();
      await expect(page.getByTestId('proposed-retest').locator('.label-proposed')).toBeVisible();
      await expect(page.getByTestId('next-case')).toHaveAttribute('href', `${p}/work/partial-external-sync/`);
      await expect(page.locator('.cs-contact a')).toHaveAttribute('href', 'mailto:ibrahim.anahya@gmail.com');
      await expect(page.locator('main').locator('.card, .badge, .eyebrow')).toHaveCount(0);
    });
  }

  // Phase 05C: every migrated case study opens with the three-line summary (COPY_DECK §5).
  test('all five case studies show the problem, role and outcome summary in both languages', async ({ page }) => {
    const slugs = ['payment-disabled-service', 'bulk-splitting-ownership', 'partial-external-sync', 'tenant-validation', 'localization-name-parsing'];
    for (const lang of ['en', 'ar'] as const) {
      for (const slug of slugs) {
        await page.goto(`${lang === 'ar' ? '/ar' : ''}/work/${slug}/`);
        const summary = page.getByTestId('case-summary');
        await expect(summary.locator('dt')).toHaveText(lang === 'ar' ? ['المشكلة', 'دوري', 'النتيجة حتى الآن'] : ['Problem', 'My role', 'Outcome so far']);
        const dd = summary.locator('dd');
        await expect(dd).toHaveCount(3);
        for (let i = 0; i < 3; i++) await expect(dd.nth(i)).not.toBeEmpty();
      }
    }
  });

  test('old /stories/ URLs redirect to /work/ and keep the query and hash', async ({ page, request }) => {
    for (const [from, to] of [
      ['/stories/payment-disabled-service/', '/work/payment-disabled-service/'],
      ['/ar/stories/localization-name-parsing/', '/ar/work/localization-name-parsing/'],
    ]) {
      await page.goto(from + '?ref=old#top');
      await expect(page).toHaveURL(new RegExp(`${to.replace(/\//g, '\\/')}\\?ref=old#top$`));
      await expect(page.getByTestId('case-study')).toBeVisible();
      // Without JavaScript the static page still redirects and names the new canonical URL.
      const html = await (await request.get(from)).text();
      expect(html).toContain(`<meta http-equiv="refresh" content="0; url=${to}">`);
      expect(html).toContain(`<link rel="canonical" href="https://ibrahimanahya.github.io${to}">`);
      expect(html).toContain('noindex');
    }
  });

  test('sitemap lists the new case study URLs and none of the old ones', async ({ request }) => {
    const xml = await (await request.get('/sitemap.xml')).text();
    expect(xml).toContain('https://ibrahimanahya.github.io/work/payment-disabled-service/');
    expect(xml).toContain('https://ibrahimanahya.github.io/ar/work/tenant-validation/');
    expect(xml).not.toContain('/stories/');
  });
});

test.describe('downloads', () => {
  test('workbook downloads byte-for-byte unchanged', async ({ page }) => {
    await page.goto('/lab/docutrail/reports/#files');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.getByTestId('workbook-download').click()]);
    expect(dl.suggestedFilename()).toBe('DocuTrail-QA-Classic.xlsx');
    const got = createHash('sha256').update(readFileSync((await dl.path())!)).digest('hex');
    const expected = readFileSync('src/content/docutrail/DocuTrail-QA-Classic.xlsx.sha256', 'utf8').trim();
    expect(got).toBe(expected);
  });

  test('public CV downloads as a PDF', async ({ page }) => {
    await page.goto('/');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.getByTestId('cv-download').click()]);
    expect(dl.suggestedFilename()).toBe('Ibrahim-Nahya-QA-Engineer-CV.pdf');
    expect(readFileSync((await dl.path())!).subarray(0, 5).toString()).toBe('%PDF-');
  });
});

test('no broken internal links, and only approved external links', async ({ page, request }) => {
  const pages = ['/', '/ar/', '/work/', '/lab/', '/ar/lab/', '/lab/docutrail/', '/ar/lab/docutrail/', '/lab/docutrail/cases/', '/lab/docutrail/requirements/', '/ar/lab/docutrail/reports/', '/lab/ai-workflow/', '/work/tenant-validation/', '/about/', '/ar/contact/'];
  const internal = new Set<string>();
  for (const p of pages) {
    await page.goto(p);
    const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    for (const h of hrefs) {
      if (h.startsWith('#')) continue;
      if (/^(https?:|mailto:|tel:)/.test(h)) {
        expect(EXPECTED_EXTERNAL.has(h), `unexpected external link ${h}`).toBe(true);
        continue;
      }
      internal.add(h.split('#')[0]);
    }
  }
  expect(internal.size).toBeGreaterThan(50);
  for (const h of internal) {
    const res = await request.get(h);
    expect(res.status(), h).toBe(200);
  }
  // Every page-like internal link renders real content, not the not-found view.
  for (const h of [...internal].filter((x) => !x.includes('/downloads/')).slice(0, 40)) {
    await page.goto(h);
    await expect(page.getByTestId('not-found'), h).toHaveCount(0);
  }
});

for (const [lang, path, scheme] of [
  ['en', '/', 'light'],
  ['ar', '/ar/', 'dark'],
  ['en', '/lab/docutrail/', 'dark'],
  ['ar', '/ar/lab/docutrail/', 'light'],
  ['en', '/lab/docutrail/cases/', 'light'],
  ['ar', '/ar/lab/docutrail/requirements/', 'dark'],
  ['en', '/lab/docutrail/reports/', 'light'],
  ['en', '/about/', 'light'],
  ['ar', '/ar/contact/', 'dark'],
  ['ar', '/ar/work/', 'light'],
  ['en', '/lab/', 'dark'],
  ['ar', '/ar/lab/ai-workflow/', 'light'],
] as const) {
  test(`accessibility: ${path} (${scheme})`, async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: scheme });
    const page = await ctx.newPage();
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious.map((v) => `${v.id}: ${v.nodes.length} ${v.nodes[0]?.target}`)).toEqual([]);
    await ctx.close();
  });
}

// Phase 09: old home anchors (B-24), font preload (B-14), icons in the new palette (B-16).
test.describe('phase 09', () => {
  test('old home anchors for moved sections go to their new place', async ({ page }) => {
    for (const [from, to, target] of [
      ['/#experience', /\/about\/#experience$/, '#experience'],
      ['/ar/#skills', /\/ar\/about\/#skills$/, '#skills'],
      ['/#hero-glance', /\/about\/#glance$/, '#glance'],
      ['/#personal-projects', /\/lab\/#lab-practice$/, '#lab-practice'],
    ] as const) {
      await page.goto(from);
      await expect(page, from).toHaveURL(to);
      await expect(page.locator(target), from).toBeInViewport();
    }
    // Anchors that still exist on the home page stay there.
    await page.goto('/#contact');
    await expect(page).toHaveURL(/\/#contact$/);
    await expect(page.locator('#contact')).toBeInViewport();
  });

  test('each language preloads its own two body font files', async ({ request }) => {
    const en = await (await request.get('/about/')).text();
    const ar = await (await request.get('/ar/about/')).text();
    const preloads = (html: string) => [...html.matchAll(/<link rel="preload" href="([^"]+)" as="font"/g)].map((m) => m[1]);
    expect(preloads(en)).toHaveLength(2);
    expect(preloads(en).every((f) => /ibm-plex-sans-latin-(400|600)-normal/.test(f))).toBe(true);
    expect(preloads(ar)).toHaveLength(2);
    expect(preloads(ar).every((f) => /ibm-plex-sans-arabic-arabic-(400|600)-normal/.test(f))).toBe(true);
    for (const f of [...preloads(en), ...preloads(ar)]) expect((await request.get(f)).status(), f).toBe(200);
  });

  test('DocuTrail detail pages have their own description, in the static page and in the app', async ({ page, request }) => {
    const description = page.locator('meta[name="description"]');
    for (const [path, start] of [
      ['/lab/docutrail/cases/TC-001/', 'TC-001: Create user with an email not used on the platform.'],
      ['/ar/lab/docutrail/requirements/REQ-02/', 'REQ-02: '],
      ['/lab/docutrail/reports/BUG-002/', 'BUG-002: '],
    ] as const) {
      const html = await (await request.get(path)).text();
      const staticText = html.match(/<meta name="description" content="([^"]*)"/)![1];
      expect(staticText.startsWith(start), path).toBe(true);
      await page.goto(path);
      const live = await description.getAttribute('content');
      expect(live!.startsWith(start), path).toBe(true);
      expect(live!.length, path).toBeLessThanOrEqual(200);
    }
  });

  test('the favicon uses the site ink colour', async ({ request }) => {
    const svg = await (await request.get('/favicon.svg')).text();
    expect(svg).toContain('#17211f');
  });
});
