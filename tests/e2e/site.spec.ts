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

// Refinement R2 headline (owner decision 9; PORTFOLIO_V3_REFINEMENT_PLAN §3, option D).
const HEADLINE_EN = 'I test what software should do, and what it actually does.';
const HEADLINE_AR = 'أختبر ما يجب أن يفعله البرنامج، وما يفعله فعلًا.';

test.describe('first screen', () => {
  test('English hero: headline, role, introduction, clean portrait, two actions', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(HEADLINE_EN);
    await expect(page.locator('.hero-mark')).toHaveText('actually does');
    const hero = page.locator('#about');
    await expect(hero.locator('.hero-kicker')).toHaveText('Software QA Engineer · Amman, Jordan');
    await expect(page.getByTestId('hero-summary')).toContainText('I turn requirements into test scenarios');
    await expect(page.getByTestId('hero-own')).toHaveText('I aim to find defects and risks early, and to give every release decision clear evidence.');
    // Owner decisions 9–12: no "slightly", no portrait annotations, no only-QA or remote-only claims, no employer in the hero.
    await expect(hero).not.toContainText('slightly');
    await expect(hero).not.toContainText(/only QA engineer|remote-only|remote only|Fekra/i);
    await expect(page.getByTestId('hero-notes')).toHaveCount(0);
    await expect(hero.locator('.hero-actions').getByRole('link')).toHaveCount(2);
    await expect(hero.getByRole('link', { name: 'See how I test' })).toHaveAttribute('href', '/#approach');
    await expect(hero.getByRole('link', { name: 'Contact me' })).toHaveAttribute('href', '/contact/');
    // The CV lives on Contact, not in the hero (owner decision 5).
    await expect(hero.locator('a[download]')).toHaveCount(0);
    await expect(hero.locator('img')).toHaveAttribute('alt', '');
  });

  // Phase 04C: the sample test case panel left the home page; the case keeps its own page.
  test('sample test case TC-021 is still published, Not Run', async ({ page }) => {
    await page.goto('/lab/docutrail/cases/TC-021/');
    await expect(page.locator('main')).toContainText('Buy credits for a disabled service');
    await expect(page.locator('main')).toContainText('Not Run');
  });

  test('Arabic switch: RTL, persisted, IDs stay LTR', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    // The accessible name is the visible text (WCAG 2.5.3).
    await page.locator('.site-header .lang-btn').click();
    await expect(page).toHaveURL(/\/ar\/$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(HEADLINE_AR);
    await expect(page.getByTestId('hero-summary')).toContainText('أحوّل المتطلبات إلى سيناريوهات اختبار');
    await expect(page.locator('.site-header .lang-btn')).toHaveText('AR');
    await expect(page.locator('.site-header .lang-btn')).toHaveAttribute('aria-label', 'AR, التبديل إلى الإنجليزية');
    await expect(page.locator('#lab .lab-desc')).toContainText('وهمية');
    await expect(page.getByTestId('lab-counts')).toContainText('52');
    // Case IDs stay left-to-right inside Arabic text.
    await expect(page.locator('.ex-id').first()).toHaveAttribute('dir', 'ltr');
    // Preference survives a visit to the root URL.
    await page.goto('/');
    await expect(page).toHaveURL(/\/ar\/$/);
    await page.locator('.site-header .lang-btn').click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await page.goto('/');
    await expect(page).toHaveURL(/localhost:4173\/$/);
  });

  for (const lang of ['en', 'ar'] as const) {
    test(`headline and first action fit one phone screen (${lang}, 390 × 844)`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(lang === 'ar' ? '/ar/' : '/');
      await page.evaluate(() => document.fonts.ready);
      await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
      await expect(page.locator('#about .hero-actions .btn-primary')).toBeInViewport();
    });
  }
});

test.describe('home sections', () => {
  test('approach: four stages as keyboard tabs', async ({ page }) => {
    await page.goto('/');
    const tabs = page.getByTestId('approach-tabs').getByRole('tab');
    await expect(tabs).toHaveCount(4);
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
    await tabs.nth(0).focus();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(1)).toBeFocused();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('End');
    await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#approach [role="tabpanel"]')).toBeVisible();
  });

  for (const lang of ['en', 'ar'] as const) {
    test(`case studies: action beside the heading, payment simulator, two visual cases (${lang})`, async ({ page }) => {
      const p = lang === 'ar' ? '/ar' : '';
      await page.goto(`${p}/`);
      const section = page.locator('#case-studies');
      await expect(section.getByRole('heading', { level: 2 })).toHaveText(lang === 'ar' ? 'دراسات حالة' : 'Case studies');
      // The section action sits in the heading row, styled as a primary button (owner decision 19).
      const all = page.getByTestId('all-case-studies');
      await expect(all).toHaveAttribute('href', `${p}/work/`);
      await expect(all).toHaveClass(/btn-primary/);
      await expect(section.locator('.r-head').getByTestId('all-case-studies')).toHaveCount(1);
      await expect(section.locator('.r-lede')).toContainText(lang === 'ar' ? 'بعد حذف الأسماء' : 'Names and internal figures removed');
      const sim = page.getByTestId('payment-sim');
      await expect(sim).toHaveAttribute('data-state', 'off');
      await expect(sim.locator('.finding')).toContainText(lang === 'ar' ? 'تمّ الدفع ولم يُضف أي رصيد' : 'the payment went through and no credits were added');
      await sim.getByRole('radio', { name: lang === 'ar' ? 'مفعّلة' : 'On' }).click();
      await expect(sim).toHaveAttribute('data-state', 'on');
      await expect(sim.locator('.finding')).toHaveCount(0);
      await expect(page.getByTestId('lead-case').getByRole('link')).toHaveAttribute('href', `${p}/work/payment-disabled-service/`);
      const cards = page.getByTestId('case-cards').locator(':scope > li');
      await expect(cards).toHaveCount(2);
      for (const [i, slug] of ['concurrent-payments', 'print-hang'].entries()) {
        await expect(cards.nth(i).getByRole('link')).toHaveAttribute('href', `${p}/work/${slug}/`);
        await expect(cards.nth(i).getByTestId('case-diagram')).toBeVisible();
      }
    });
  }

  test('QA Lab preview: DocuTrail explained, counts from the CSV, risk explorer, action beside the heading', async ({ page }) => {
    await page.goto('/');
    const lab = page.locator('#lab');
    await expect(lab.getByRole('heading', { level: 2 })).toHaveText('QA Lab');
    await expect(page.getByTestId('enter-lab')).toHaveText('Enter the QA Lab');
    await expect(page.getByTestId('enter-lab')).toHaveAttribute('href', '/lab/');
    await expect(lab.locator('.r-head').getByTestId('enter-lab')).toHaveCount(1);
    // DocuTrail says what it is before the visitor opens it (brief §14.3).
    await expect(lab.locator('.lab-desc')).toHaveText('Test design and requirements traceability for a fictional document platform.');
    await expect(page.getByTestId('lab-counts').locator('dd')).toHaveText(['52', '15/15', '0']);
    await expect(lab.getByRole('link', { name: 'Open DocuTrail' })).toHaveAttribute('href', '/lab/docutrail/');
    const explorer = page.getByTestId('docutrail-preview');
    const chips = explorer.locator('.chip');
    await expect(chips).toHaveCount(4);
    await expect(chips.nth(0)).toHaveAttribute('aria-pressed', 'true');
    const first = await explorer.locator('.ex-id').first().textContent();
    await chips.nth(2).click();
    await expect(chips.nth(2)).toHaveAttribute('aria-pressed', 'true');
    await expect(explorer.locator('.ex-id').first()).not.toHaveText(first!);
    for (const s of await explorer.locator('.ex-nr').allTextContents()) expect(s).toBe('Not Run');
  });

  test('AI and automation: its own home section, AI help and automation kept apart', async ({ page }) => {
    await page.goto('/');
    const ai = page.locator('#ai');
    await expect(ai.getByRole('heading', { level: 2 })).toHaveText('AI and automation');
    await expect(page.getByTestId('ai-more')).toHaveAttribute('href', '/lab/ai-workflow/');
    const tabs = ai.getByRole('tab');
    await expect(tabs).toHaveText(['AI-assisted QA', 'Test automation']);
    const pipe = page.getByTestId('ai-pipe').locator(':scope > li');
    await expect(pipe).toHaveCount(4);
    // Every step says what the assistant does and what Ibrahim decides.
    for (let i = 0; i < 4; i++) {
      await expect(pipe.nth(i).locator('.pipe-ai')).not.toBeEmpty();
      await expect(pipe.nth(i).locator('.pipe-me')).not.toBeEmpty();
    }
    await tabs.nth(1).click();
    await expect(page.getByTestId('ai-pipe')).toBeHidden();
    const picks = ai.locator('.auto-pick');
    await expect(picks).toHaveCount(3);
    await expect(ai.locator('.auto-view')).toContainText('20 payments at the same time');
    await expect(ai.locator('.auto-view a')).toHaveAttribute('href', '/work/concurrent-payments/');
    await picks.nth(1).click();
    await expect(picks.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await expect(ai.locator('.auto-view pre')).toContainText('pm.environment.set("token", token);');
    await expect(ai.locator('.auto-view pre')).toHaveAttribute('dir', 'ltr');
    await picks.nth(2).click();
    await expect(ai.locator('.auto-view pre')).toContainText('By LoginButton');
  });

  test('how I test: one case changes with each stage, and the line fills up to it', async ({ page }) => {
    await page.goto('/');
    const tabs = page.getByTestId('approach-tabs').getByRole('tab');
    await expect(tabs).toHaveText([/Understand/, /Design/, /Investigate/, /Verify/]);
    await expect(page.locator('.flow-card')).toHaveAttribute('data-stage', 'understand');
    await tabs.nth(2).click();
    await expect(page.locator('.flow-card')).toHaveAttribute('data-stage', 'investigate');
    await expect(page.locator('.flow-rows .is-bad dd')).toHaveText('not added');
    await tabs.nth(3).click();
    // The retest is planned, never claimed as done (D-039, brief §13).
    await expect(page.locator('.flow-card')).toContainText('Not claimed as done.');
    // No "Real example" chips (brief §10.1).
    await expect(page.locator('#approach')).not.toContainText('Real example');
  });

  test('the home page ends with Let’s talk: email, CV, LinkedIn, GitHub and availability', async ({ page }) => {
    await page.goto('/');
    const contact = page.locator('#contact');
    await expect(contact.getByRole('heading', { level: 2 })).toHaveText('Let’s talk');
    await expect(contact).toContainText('Open to on-site, hybrid and remote QA roles');
    await expect(contact.locator('a[data-contact="email"]')).toHaveAttribute('href', 'mailto:ibrahim.anahya@gmail.com');
    await expect(contact.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/ibrahim-nahya/');
    await expect(contact.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/ibrahimanahya');
    await expect(contact.getByTestId('contact-cv')).toHaveAttribute('download', /.+\.pdf$/);
    await expect(contact.getByRole('link', { name: 'All contact details' })).toHaveAttribute('href', '/contact/');
    // No footer after it (owner decision 20).
    await expect(page.locator('.site-footer, main ~ footer')).toHaveCount(0);
  });
});

test.describe('header', () => {
  test('desktop: name-only wordmark, four links, round language button, no CV', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    const header = page.locator('.site-header');
    const mark = header.locator('.wordmark');
    await expect(mark).toHaveText('Ibrahim Nahya');
    await expect(mark).toHaveAttribute('href', '/');
    await expect(mark.locator('svg, img, .wordmark-mark')).toHaveCount(0);
    const nav = header.getByRole('navigation', { name: 'Main navigation' });
    await expect(nav.getByRole('link')).toHaveText(['About', 'Case Studies', 'QA Lab', 'Contact']);
    // Contact uses the same link style as the others (brief §5.4).
    await expect(nav.locator('a.btn')).toHaveCount(0);
    const lang = header.locator('.lang-btn');
    await expect(lang).toHaveText('EN');
    await expect(lang).toHaveAttribute('aria-label', 'EN, Switch to Arabic');
    await expect(lang).toHaveAttribute('title', 'Switch to Arabic');
    await expect(nav.locator('.lang-btn')).toHaveCount(0);
    const box = await lang.boundingBox();
    expect(Math.round(box!.width)).toBe(Math.round(box!.height));
    expect(box!.width).toBeGreaterThanOrEqual(44);
    await expect(header.locator('a[download]')).toHaveCount(0);
    await expect(header.getByRole('group', { name: 'Theme' })).toHaveCount(0);
    await expect(page.locator('.menu-btn')).toBeHidden();
    await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    // Scrolling past the case studies preview does not move the current page (brief §5.6).
    await page.locator('#case-studies').scrollIntoViewIfNeeded();
    await expect(nav.locator('[aria-current]')).toHaveText('About');
  });

  test('the language button keeps the current page', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/work/print-hang/');
    await page.locator('.lang-btn').click();
    await expect(page).toHaveURL(/\/ar\/work\/print-hang\/$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await page.locator('.lang-btn').click();
    await expect(page).toHaveURL(/localhost:4173\/work\/print-hang\/$/);
  });

  test('current section is marked on QA Lab and Case Studies pages', async ({ page }) => {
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
    await expect(nav.getByRole('link', { name: 'Case Studies' })).toHaveAttribute('aria-current', 'true');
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
    // Only the language link's one Arabic word may pull in a single Arabic file.
    expect(fonts.filter((f) => f.includes('arabic')).length).toBeLessThanOrEqual(1);
    fonts.length = 0;
    await page.goto('/ar/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    expect(fonts.some((f) => f.includes('ibm-plex-sans-arabic-arabic'))).toBe(true);
  });
});

test.describe('one light theme', () => {
  test('a dark system scheme still gets the light paper, and the old theme key is cleared', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'dark' });
    const page = await ctx.newPage();
    await page.addInitScript(() => {
      if (!sessionStorage.getItem('seeded')) {
        localStorage.setItem('in-portfolio-theme', 'dark');
        sessionStorage.setItem('seeded', '1');
      }
    });
    await page.goto('/');
    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe('rgb(19, 19, 18)'); // --color-bg, #131312 (one dark theme, V3-R-11)
    await expect(page.locator('html')).not.toHaveAttribute('data-theme', /.+/);
    expect(await page.evaluate(() => localStorage.getItem('in-portfolio-theme'))).toBeNull();
    await ctx.close();
  });
});

for (const lang of ['en', 'ar'] as const) {
  test(`mobile navigation (${lang}) @mobile`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const p = lang === 'ar' ? '/ar' : '';
    await page.goto(`${p}/`);
    const menu = page.locator('.menu-btn');
    await expect(menu).toBeVisible();
    await expect(page.locator('#site-menu')).toBeHidden();
    // The round language button stays in the bar on phones, outside the closed menu.
    await expect(page.locator('.site-header .lang-btn')).toBeVisible();
    await expect(page.locator('#site-menu .lang-btn')).toHaveCount(0);
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#site-menu')).toBeVisible();
    await expect(page.locator('#site-menu').getByRole('link')).toHaveCount(4);
    await expect(page.locator('#site-menu a[download]')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(page.locator('#site-menu')).toBeHidden();
    await expect(menu).toBeFocused();
    for (const nav of ['work', 'lab', 'contact']) {
      await menu.click();
      await page.locator(`#site-menu a[data-nav="${nav}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${p}/${nav}/$`));
      await expect(page.locator(`#site-menu a[data-nav="${nav}"]`)).toHaveAttribute('aria-current', 'page');
      await expect(page.locator('#site-menu')).toBeHidden();
    }
    await menu.click();
    await page.locator('#site-menu a[data-nav="about"]').click();
    await expect(page).toHaveURL(new RegExp(`${p}/$`));
    await expect(page.locator('#site-menu a[data-nav="about"]')).toHaveAttribute('aria-current', 'page');
  });
}

const CASE_ORDER = [
  'payment-disabled-service',
  'concurrent-payments',
  'print-hang',
  'government-integration',
  'bulk-splitting-ownership',
  'partial-external-sync',
  'tenant-validation',
  'localization-name-parsing',
];

// Case Studies overview page (Portfolio 3.0, 09C); URLs stay under /work/ (V3-D-006).
test.describe('Case Studies page', () => {
  for (const lang of ['en', 'ar'] as const) {
    test(`lists all eight case studies in order, each linked (${lang})`, async ({ page }) => {
      await page.goto(lang === 'ar' ? '/ar/work/' : '/work/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'ar' ? 'دراسات حالة' : 'Case Studies');
      await expect(page).toHaveTitle(lang === 'ar' ? 'دراسات حالة · ابراهيم نهيا' : 'Case Studies · Ibrahim Nahya');
      await expect(page.locator('main .page-label-note')).toBeVisible();
      const items = page.getByTestId('work-list').locator(':scope > li');
      await expect(items).toHaveCount(8);
      const slugs = await items.locator('h2 a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!.replace(/^\/ar/, '').split('/').filter(Boolean).pop()));
      expect(slugs).toEqual(CASE_ORDER);
      for (let i = 0; i < 8; i++) await expect(items.nth(i).locator('.cs-card-out')).not.toBeEmpty();
      await expect(page.locator('.site-header a[data-nav="work"]')).toHaveAttribute('aria-current', 'page');
    });
  }

  test('a case study links back to the overview and marks Case Studies as the current area', async ({ page }) => {
    await page.goto('/work/');
    await page.getByTestId('work-list').locator('h2 a').nth(3).click();
    await expect(page.getByTestId('case-study')).toBeVisible();
    await expect(page.locator('.site-header a[data-nav="work"]')).toHaveAttribute('aria-current', 'true');
    await page.getByRole('navigation', { name: 'You are here' }).getByRole('link', { name: 'Case Studies' }).click();
    await expect(page).toHaveURL(/\/work\/$/);
  });
});

// QA Lab landing (Portfolio 3.0, 09D).
test.describe('QA Lab page', () => {
  for (const lang of ['en', 'ar'] as const) {
    test(`DocuTrail with its limits and explorer, four labelled practice projects, the AI workflow (${lang})`, async ({ page }) => {
      const p = lang === 'ar' ? '/ar' : '';
      await page.goto(`${p}/lab/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'ar' ? 'مختبر الجودة' : 'QA Lab');
      await expect(page).toHaveTitle(lang === 'ar' ? 'مختبر الجودة · ابراهيم نهيا' : 'QA Lab · Ibrahim Nahya');
      const dt = page.getByTestId('lab-docutrail');
      await expect(dt.locator('.lab-desc')).toContainText(lang === 'ar' ? 'وهمية' : 'fictional');
      await expect(page.getByTestId('lab-counts').locator('dd')).toHaveText(['52', '15/15', '0']);
      await expect(page.getByTestId('lab-limits')).toBeVisible();
      await expect(dt.locator('.lab-link')).toHaveAttribute('href', `${p}/lab/docutrail/`);
      await expect(dt.getByTestId('docutrail-preview')).toBeVisible();
      const projects = page.getByTestId('lab-projects').locator(':scope > li');
      await expect(projects).toHaveCount(4);
      for (let i = 0; i < 4; i++) {
        await expect(projects.nth(i).locator('.lab-kind')).toHaveText(lang === 'ar' ? 'مشروع تدريبي' : 'Practice project');
        await expect(projects.nth(i).locator('a')).toHaveAttribute('href', /^https:\/\/github\.com\/ibrahimanahya\//);
      }
      // Code excerpts come from the public repositories and stay left-to-right.
      await expect(page.locator('.lab-code pre')).toHaveCount(2);
      for (const pre of await page.locator('.lab-code pre').all()) await expect(pre).toHaveAttribute('dir', 'ltr');
      await expect(page.getByTestId('lab-ai').locator('tbody tr')).toHaveCount(3);
      await expect(page.getByTestId('lab-ai').locator('.lab-link')).toHaveAttribute('href', `${p}/lab/ai-workflow/`);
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

// Portfolio 3.0 (V3-D-006): /about/ retires into the home page; Contact is simplified (09E).
test.describe('About and Contact', () => {
  test('old /about/ URLs land on the home About section, in the app and without JavaScript', async ({ page, request }) => {
    for (const [from, to] of [
      ['/about/', /localhost:4173\/#about$/],
      ['/about/#experience', /localhost:4173\/#about$/],
      ['/ar/about/', /\/ar\/#about$/],
    ] as const) {
      await page.goto(from);
      await expect(page, from).toHaveURL(to);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
    const html = await (await request.get('/about/')).text();
    expect(html).toContain('<meta http-equiv="refresh" content="0; url=/#about">');
    expect(html).toContain('noindex');
    const xml = await (await request.get('/sitemap.xml')).text();
    expect(xml).not.toContain('/about/');
  });

  for (const lang of ['en', 'ar'] as const) {
    test(`contact page: email, LinkedIn, GitHub and CV first, phone and WhatsApp after, services (${lang})`, async ({ page }) => {
      await page.goto(lang === 'ar' ? '/ar/contact/' : '/contact/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'ar' ? 'التواصل' : 'Contact');
      const ids = await page.locator('#contact [data-contact]').evaluateAll((as) => as.map((a) => a.getAttribute('data-contact')));
      expect(ids).toEqual(['email', 'linkedin', 'github', 'whatsapp', 'phone']);
      await expect(page.locator('#contact a[download]')).toHaveCount(1);
      await expect(page.locator('#services .service-list > li')).toHaveCount(4);
      await expect(page.locator('.site-header a[data-nav="contact"]')).toHaveAttribute('aria-current', 'page');
    });
  }
});

// Phase 08: the narrowest supported phone (320 px) in both languages; nothing scrolls sideways.
test('320 px: no horizontal overflow on key pages in English and Arabic', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ['/', '/ar/', '/work/', '/ar/work/concurrent-payments/', '/ar/work/partial-external-sync/', '/lab/', '/ar/lab/', '/lab/docutrail/cases/', '/ar/lab/docutrail/', '/ar/contact/']) {
    await page.goto(path);
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(sw, path).toBeLessThanOrEqual(cw);
  }
});

// Owner decision 20: no footer. Every former footer destination is still one step away.
test.describe('refinement round 2 (dark theme, tools, status)', () => {
  test('home shows the tools grid, the available status and the closing name', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('hero-status')).toContainText('Available');
    const tiles = page.getByTestId('tool-grid').locator('li');
    await expect(tiles).toHaveCount(8);
    await expect(page.getByTestId('tool-grid')).toContainText('Playwright');
    await expect(page.getByTestId('tool-grid')).toContainText('Self-study');
    await expect(page.locator('.r-signoff')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.r-signoff')).toHaveText('Ibrahim Nahya');
  });

  test('copy email button copies the address and says so', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');
    const btn = page.getByTestId('copy-email');
    await expect(btn).toHaveAttribute('aria-label', 'Copy email');
    await btn.click();
    await expect(btn).toHaveAttribute('aria-label', 'Copied');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('@gmail.com');
  });

  test('back to top appears after scrolling and returns to the top', async ({ page }) => {
    await page.goto('/ar/');
    const btn = page.getByTestId('to-top');
    await expect(btn).toHaveAttribute('aria-hidden', 'true');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(btn).toHaveAttribute('aria-label', 'العودة إلى الأعلى');
    await expect(btn).not.toHaveAttribute('aria-hidden', 'true');
    await btn.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
  });
});

test.describe('no footer', () => {
  for (const path of ['/', '/ar/', '/lab/docutrail/', '/work/partial-external-sync/', '/contact/']) {
    test(`no footer on ${path}; the header still reaches every section and the language`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('.site-footer, main ~ footer')).toHaveCount(0);
      await expect(page.locator('.site-header [data-nav]')).toHaveCount(4);
      await expect(page.locator('.site-header .lang-btn')).toHaveCount(1);
    });
  }

  test('contact page carries what the footer used to, and the honesty notes live with their content', async ({ page }) => {
    await page.goto('/contact/');
    const ids = await page.locator('#contact [data-contact]').evaluateAll((as) => as.map((a) => a.getAttribute('data-contact')));
    expect(ids.slice(0, 3)).toEqual(['email', 'linkedin', 'github']);
    await expect(page.locator('#contact a[download]')).toHaveAttribute('href', '/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf');
    await expect(page.locator('main')).toContainText('Open to on-site, hybrid and remote QA roles');
    await page.goto('/work/');
    await expect(page.locator('main')).toContainText(/anonymized/i);
    await page.goto('/lab/');
    await expect(page.locator('main')).toContainText(/fictional/i);
  });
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
      await expect(crumbs.locator('[aria-current="page"]')).toHaveText(await page.getByRole('heading', { level: 1 }).innerText());
      await expect(page.locator('main .cs-anon')).toBeVisible();
      await expect(page.locator('.cs-explore [data-testid$="-diagram"]').first()).toBeVisible();
      await expect(page.getByTestId('proposed-retest').locator('.label-proposed')).toBeVisible();
      await expect(page.getByTestId('next-case')).toHaveAttribute('href', `${p}/work/partial-external-sync/`);
      await expect(page.locator('.cs-contact a')).toHaveAttribute('href', 'mailto:ibrahim.anahya@gmail.com');
    });
  }

  // Phase 05C: every migrated case study opens with the three-line summary (COPY_DECK §5).
  test('every case study shows the problem, my part and outcome summary in both languages', async ({ page }) => {
    const slugs = CASE_ORDER;
    for (const lang of ['en', 'ar'] as const) {
      for (const slug of slugs) {
        await page.goto(`${lang === 'ar' ? '/ar' : ''}/work/${slug}/`);
        const summary = page.getByTestId('case-summary');
        await expect(summary.locator('dt')).toHaveText(lang === 'ar' ? ['المشكلة', 'دوري', 'النتيجة حتى الآن'] : ['Problem', 'My part', 'Outcome so far']);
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

  test('public CV downloads as a PDF from Contact, in both languages', async ({ page }) => {
    await page.goto('/ar/contact/');
    await expect(page.locator('#contact a[download]')).toHaveAttribute('href', '/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf');
    await page.goto('/contact/');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('#contact a[download]').click()]);
    expect(dl.suggestedFilename()).toBe('Ibrahim-Nahya-QA-Engineer-CV.pdf');
    expect(readFileSync((await dl.path())!).subarray(0, 5).toString()).toBe('%PDF-');
  });
});

test('no broken internal links, and only approved external links', async ({ page, request }) => {
  const pages = ['/', '/ar/', '/work/', '/lab/', '/ar/lab/', '/lab/docutrail/', '/ar/lab/docutrail/', '/lab/docutrail/cases/', '/lab/docutrail/requirements/', '/ar/lab/docutrail/reports/', '/lab/ai-workflow/', '/work/tenant-validation/', '/work/concurrent-payments/', '/contact/', '/ar/contact/'];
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

// One light theme (V3-D-011): axe runs on the light page only.
for (const [lang, path] of [
  ['en', '/'],
  ['ar', '/ar/'],
  ['en', '/lab/docutrail/'],
  ['ar', '/ar/lab/docutrail/'],
  ['en', '/lab/docutrail/cases/'],
  ['ar', '/ar/lab/docutrail/requirements/'],
  ['en', '/lab/docutrail/reports/'],
  ['en', '/contact/'],
  ['ar', '/ar/contact/'],
  ['en', '/work/'],
  ['ar', '/ar/work/'],
  ['en', '/work/payment-disabled-service/'],
  ['ar', '/ar/work/concurrent-payments/'],
  ['en', '/work/print-hang/'],
  ['en', '/lab/'],
  ['ar', '/ar/lab/'],
  ['ar', '/ar/lab/ai-workflow/'],
] as const) {
  test(`accessibility: ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    // Let entrance animations finish so axe measures the final colours.
    await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getComputedTiming().endTime !== Infinity).map((a) => a.finished.catch(() => null))));
    await page.waitForTimeout(300);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious.map((v) => `${v.id}: ${v.nodes.length} ${v.nodes[0]?.target}`)).toEqual([]);
  });
}

// Phase 09: old home anchors (B-24), font preload (B-14), icons in the new palette (B-16).
test.describe('phase 09', () => {
  test('old home anchors for moved sections go to their new place', async ({ page }) => {
    for (const [from, to, target] of [
      ['/#experience', /localhost:4173\/#about$/, '#about'],
      ['/ar/#skills', /\/ar\/#about$/, '#about'],
      ['/#hero-glance', /localhost:4173\/#about$/, '#about'],
      ['/#work', /localhost:4173\/#case-studies$/, '#case-studies'],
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
    const en = await (await request.get('/contact/')).text();
    const ar = await (await request.get('/ar/contact/')).text();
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
    expect(svg).toContain('#f2f2ef');
  });
});
