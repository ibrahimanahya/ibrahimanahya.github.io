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

test.describe('first screen', () => {
  test('English hero with title, summary, and the Not Run panel in Work', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.getByRole('heading', { level: 1, name: 'Ibrahim Nahya' })).toBeVisible();
    await expect(page.getByText('Software QA Engineer').first()).toBeVisible();
    await expect(page.getByText('ISTQB Certified', { exact: true })).toBeVisible();
    await expect(page.locator('.hero').getByRole('link', { name: 'View QA Work' })).toBeVisible();
    await expect(page.getByTestId('hero-summary')).toContainText('ISTQB-certified Software QA Engineer');
    await expect(page.getByTestId('hero-glance')).toContainText('ISTQB CTFL 4.0.1');
    const panel = page.getByTestId('hero-panel');
    await expect(panel).toContainText('TC-021');
    await expect(panel).toContainText('Not Run');
    await expect(panel).toContainText('Buy credits for a disabled service');
  });

  test('personal GitHub projects are listed with links', async ({ page }) => {
    await page.goto('/');
    const list = page.getByTestId('personal-projects');
    await expect(list.locator(':scope > li')).toHaveCount(4);
    await expect(list.getByRole('link')).toHaveCount(4);
  });

  test('Arabic switch: RTL, persisted, IDs stay LTR', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'العربية', exact: true }).click();
    await expect(page).toHaveURL(/\/ar\/$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('ابراهيم نهيا');
    await expect(page.getByTestId('hero-summary')).toContainText('مهندس ضمان جودة');
    await expect(page.getByTestId('hero-panel')).toContainText('لم يُنفَّذ');
    await expect(page.getByTestId('hero-panel').locator('.code').first()).toHaveAttribute('dir', 'ltr');
    // Preference survives a visit to the root URL.
    await page.goto('/');
    await expect(page).toHaveURL(/\/ar\/$/);
    await page.getByRole('link', { name: 'English', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await page.goto('/');
    await expect(page).toHaveURL(/localhost:4173\/$/);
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
    expect(bg).toBe('rgb(14, 15, 17)');
    await ctx.close();
  });
});

for (const lang of ['en', 'ar'] as const) {
  test(`mobile navigation (${lang}) @mobile`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(lang === 'ar' ? '/ar/' : '/');
    const menu = page.locator('.menu-button');
    await expect(menu).toBeVisible();
    await expect(page.locator('#site-menu')).toBeHidden();
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#site-menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#site-menu')).toBeHidden();
    await expect(menu).toBeFocused();
    // Work → Experience → Skills → Contact
    for (const id of ['work', 'experience', 'skills', 'contact']) {
      await menu.click();
      await page.locator(`#site-menu a[href$="#${id}"]`).click();
      await expect(page).toHaveURL(new RegExp(`#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
  });
}

test.describe('DocuTrail explorer', () => {
  test('counts come from the CSV and no pass rate is shown', async ({ page }) => {
    await page.goto('/work/docutrail/');
    await expect(page.locator('[data-stat="cases"]')).toHaveText('52');
    await expect(page.locator('[data-stat="requirements"]')).toHaveText('15');
    await expect(page.locator('[data-stat="executed"]')).toHaveText('0');
    expect(await caseCount(page)).toBe(52);
    await expect(page.getByTestId('docutrail-stats')).not.toContainText('%');
    await expect(page.locator('main')).not.toContainText(/pass rate:/i);
  });

  test('filters by module, category, priority and search; reset', async ({ page }) => {
    await page.goto('/work/docutrail/#explorer');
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
    await page.goto('/work/docutrail/?q=zzzz-no-match#explorer');
    await expect(page.getByTestId('empty-state')).toBeVisible();
    await page.getByTestId('empty-state').getByRole('button').click();
    expect(await caseCount(page)).toBe(52);
  });

  test('case details open with the keyboard', async ({ page }) => {
    await page.goto('/work/docutrail/?q=TC-021#explorer');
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

  test('Arabic explorer works and keeps IDs LTR', async ({ page }) => {
    await page.goto('/ar/work/docutrail/#explorer');
    await page.getByLabel('الفئة').selectOption('Localization');
    expect(await caseCount(page)).toBe(4);
    await expect(page.locator('.case-toggle .code').first()).toHaveAttribute('dir', 'ltr');
    await page.getByLabel('ابحث في الحالات').fill('لا يوجد شيء');
    await expect(page.getByTestId('empty-state')).toContainText('لا توجد حالات');
  });
});

test.describe('linking', () => {
  test('requirement links to its cases and back', async ({ page }) => {
    await page.goto('/work/docutrail/requirements/REQ-12/');
    const linked = page.getByTestId('linked-cases');
    await expect(linked.locator('a')).toHaveText(['TC-021', 'TC-022', 'TC-046']);
    await linked.getByRole('link', { name: 'TC-021' }).click();
    await expect(page).toHaveURL(/\/work\/docutrail\/cases\/TC-021\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('TC-021');
    await expect(page.locator('main')).toContainText('Not Run');
    await page.getByRole('link', { name: 'BUG-001' }).click();
    await expect(page.locator('main')).toContainText('Illustrative');
    await page.getByRole('link', { name: 'REQ-12' }).click();
    await expect(page).toHaveURL(/requirements\/REQ-12\/$/);
  });

  test('every illustrative report is labelled and links to matching cases', async ({ page }) => {
    await page.goto('/work/docutrail/#reports');
    const cards = page.locator('[data-report-id]');
    await expect(cards).toHaveCount(6);
    for (let i = 0; i < 6; i++) await expect(cards.nth(i)).toContainText('Illustrative');
    await expect(page.getByTestId('bug-template')).toContainText('Bug report template');
    await expect(page.getByTestId('bug-template')).toContainText('Steps to reproduce');
    await page.goto('/work/docutrail/reports/BUG-006/');
    const full = page.getByTestId('full-report');
    await expect(full).toContainText('AHMAD BIN YUSOF RAHMAN');
    await expect(full.locator('.steps li')).toHaveCount(2);
    await page.goto('/ar/work/docutrail/reports/BUG-001/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('شراء الرصيد');
  });

  test('deep links load directly in both languages', async ({ page }) => {
    for (const url of ['/ar/work/docutrail/cases/TC-011/', '/stories/partial-external-sync/', '/ar/ai-workflow/']) {
      const res = await page.goto(url);
      expect(res?.status()).toBe(200);
      await expect(page.getByTestId('not-found')).toHaveCount(0);
    }
    await page.goto('/work/docutrail/cases/TC-999/');
    await expect(page.getByTestId('not-found')).toBeVisible();
  });

  test('story separates completed verification from proposed retest', async ({ page }) => {
    await page.goto('/stories/partial-external-sync/');
    await expect(page.getByTestId('completed-verification')).toBeVisible();
    await expect(page.getByTestId('proposed-retest')).toContainText('not claimed as completed');
    await page.goto('/stories/payment-disabled-service/');
    await expect(page.getByTestId('completed-verification')).toHaveCount(0);
  });
});

test.describe('downloads', () => {
  test('workbook downloads byte-for-byte unchanged', async ({ page }) => {
    await page.goto('/work/docutrail/#files');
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
  const pages = ['/', '/ar/', '/work/docutrail/', '/ar/work/docutrail/', '/ai-workflow/', '/stories/tenant-validation/'];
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
  ['en', '/work/docutrail/', 'dark'],
  ['ar', '/ar/work/docutrail/', 'light'],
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
