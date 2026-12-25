import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { existsSync, readFileSync } from 'node:fs';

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
  test('English hero: name, title, headline, introduction, three actions in recruiter order', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(HEADLINE_EN);
    await expect(page.locator('.hero-mark')).toHaveText('actually does');
    const hero = page.locator('#about');
    await expect(hero.locator('.hero-name')).toHaveText('Ibrahim Nahya');
    await expect(hero.locator('.hero-kicker')).toHaveText('Software QA Engineer · Amman, Jordan');
    await expect(page.getByTestId('hero-summary')).toContainText('I turn requirements into test scenarios');
    await expect(page.getByTestId('hero-own')).toHaveText('I aim to find defects and risks early, and to give every release decision clear evidence.');
    // Owner decisions 9–12: no "slightly", no portrait annotations, no only-QA or remote-only claims, no employer in the hero.
    await expect(hero).not.toContainText('slightly');
    await expect(hero).not.toContainText(/only QA engineer|remote-only|remote only|Fekra/i);
    await expect(page.getByTestId('hero-notes')).toHaveCount(0);
    // V3-R-17: evidence first, then the CV (supersedes owner decision 5), then contact.
    await expect(hero.locator('.hero-actions').getByRole('link')).toHaveText(['View Case Studies', 'Download CV', 'Contact Me']);
    await expect(hero.getByRole('link', { name: 'View Case Studies' })).toHaveAttribute('href', '/work/');
    await expect(hero.locator('.hero-actions .btn-primary')).toHaveText('View Case Studies');
    await expect(hero.getByRole('link', { name: 'Download CV (PDF)' })).toHaveAttribute('href', '/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf');
    await expect(hero.getByRole('link', { name: 'Contact Me' })).toHaveAttribute('href', '/contact/');
    await expect(hero.getByRole('link', { name: 'See how I test' })).toHaveAttribute('href', '/#approach');
    // V3-R-13: Ibrahim asked to remove his photo.
    await expect(hero.locator('img, picture')).toHaveCount(0);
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
    // Tool names and repo tools stay left-to-right inside Arabic text.
    await expect(page.locator('.tool-name').first()).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('.lab-repo-tools').first()).toHaveAttribute('dir', 'ltr');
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
    test(`case studies: action beside the heading, three cases with facts and an honest status (${lang})`, async ({ page }) => {
      const ar = lang === 'ar';
      const p = ar ? '/ar' : '';
      await page.goto(`${p}/`);
      const section = page.locator('#case-studies');
      await expect(section.getByRole('heading', { level: 2 })).toHaveText(ar ? 'دراسات حالة' : 'Case studies');
      // The section action sits in the heading row, styled as a primary button (owner decision 19).
      const all = page.getByTestId('all-case-studies');
      await expect(all).toHaveAttribute('href', `${p}/work/`);
      await expect(all).toHaveClass(/btn-primary/);
      await expect(section.locator('.r-head').getByTestId('all-case-studies')).toHaveCount(1);
      await expect(section.locator('.r-lede')).toContainText(ar ? 'بعد حذف الأسماء' : 'Names and internal figures removed');
      const cards = page.getByTestId('case-cards').locator(':scope > li');
      const want = [
        ['print-hang', ['verified']],
        ['concurrent-payments', ['verified']],
        ['partial-external-sync', ['partlyFixed', 'retestProposed']],
      ] as const;
      await expect(cards).toHaveCount(want.length);
      for (const [i, [slug, status]] of want.entries()) {
        await expect(cards.nth(i).getByRole('link')).toHaveAttribute('href', `${p}/work/${slug}/`);
        await expect(cards.nth(i).locator('.case-facts > div > dt')).toContainText(ar ? ['المشكلة', 'التحقيق', 'ما وُجد', 'الحالة'] : ['Problem', 'Investigation', 'Finding', 'Status']);
        expect(await cards.nth(i).locator('[data-status]').evaluateAll((els) => els.map((e) => e.getAttribute('data-status')))).toEqual([...status]);
      }
      // The documented improvement, and no simulator repeated from the hero.
      await expect(page.getByTestId('case-outcome-figure').locator('bdi')).toHaveText(['30', '5']);
      await expect(section.getByTestId('payment-sim')).toHaveCount(0);
      await expect(page.getByTestId('payment-sim')).toHaveCount(1);
    });
  }

  test('sections run from evidence to practice: cases, how I test, AI, tools, QA Lab, contact', async ({ page }) => {
    for (const path of ['/', '/ar/']) {
      await page.goto(path);
      expect(await page.locator('.r-home section[id]').evaluateAll((els) => els.map((e) => e.id))).toEqual(['about', 'case-studies', 'approach', 'ai', 'tools', 'lab', 'contact']);
    }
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
    await expect(ai.locator('.auto-view')).toContainText('A stress test that sends payments at the same time');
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
  test('desktop: name-only wordmark, four links, round theme and language buttons, no CV', async ({ page }) => {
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
    await page.goto('/lab/ai-workflow/');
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

// V3-R-17: the QA investigation. Off comes from the payment case study (D-039), on from Ibrahim (V3-R-18).
test.describe('QA investigation', () => {
  const COPY = {
    en: {
      off: { expected: ['Payment accepted', 'Credits added', 'Existing service state preserved'], actual: ['Passed: Payment accepted', 'Failed: Credits not added', 'Passed: Service remains disabled'] },
      on: { expected: ['Payment accepted', 'Credits added', 'Service can be used'], actual: ['Passed: Payment accepted', 'Passed: Credits added', 'Passed: Service works'] },
      names: ['Off', 'On'], simulated: 'Simulated scenario', summary: ['3 checks', '2 passed', '1 failed'], onSummary: '3 passed',
    },
    ar: {
      off: { expected: ['الدفع مقبول', 'أُضيف الرصيد', 'حالة الخدمة لم تتغير'], actual: ['ناجح: الدفع مقبول', 'فاشل: لم يُضف الرصيد', 'ناجح: بقيت الخدمة موقوفة'] },
      on: { expected: ['الدفع مقبول', 'أُضيف الرصيد', 'الخدمة تعمل'], actual: ['ناجح: الدفع مقبول', 'ناجح: أُضيف الرصيد', 'ناجح: الخدمة تعمل'] },
      names: ['موقوفة', 'مفعّلة'], simulated: 'سيناريو محاكاة', summary: ['3 فحوص', 'نجح 2', 'فشل 1'], onSummary: 'نجح 3',
    },
  } as const;

  for (const lang of ['en', 'ar'] as const) for (const where of ['hero', 'case page'] as const) {
    test(`expected and actual results per service state, by mouse and keyboard (${lang}, ${where})`, async ({ page }) => {
      const c = COPY[lang];
      const p = lang === 'ar' ? '/ar' : '';
      await page.goto(where === 'hero' ? `${p}/` : `${p}/work/payment-disabled-service/`);
      const inv = page.getByTestId('payment-sim');
      const expected = inv.locator('.inv-want');
      const actual = inv.locator('.inv-got');
      const summary = page.getByTestId('inv-summary');
      await expect(inv).toContainText(c.simulated);
      // Off: the documented finding. The summary matches the rows.
      await expect(inv).toHaveAttribute('data-state', 'off');
      await expect(expected).toHaveText([...c.off.expected]);
      await expect(actual).toHaveText([...c.off.actual]);
      expect(await inv.locator('tbody tr').evaluateAll((r) => r.map((x) => x.getAttribute('data-result')))).toEqual(['pass', 'fail', 'pass']);
      for (const x of c.summary) await expect(summary).toContainText(x);
      await expect(inv.locator('.finding')).toContainText(lang === 'ar' ? 'تمّ الدفع ولم يُضف أي رصيد' : 'the payment went through and no credits were added');
      // On: all three passed (result given by Ibrahim, V3-R-18).
      await inv.getByRole('radio', { name: c.names[1] }).click();
      await expect(inv).toHaveAttribute('data-state', 'on');
      await expect(expected).toHaveText([...c.on.expected]);
      await expect(actual).toHaveText([...c.on.actual]);
      await expect(summary).toContainText(c.onSummary);
      await expect(summary).not.toContainText(c.summary[2]);
      await expect(inv.locator('.finding')).toHaveCount(0);
      // Keyboard: arrows move the choice and the focus.
      await page.keyboard.press('ArrowRight');
      await expect(inv).toHaveAttribute('data-state', 'off');
      await expect(inv.getByRole('radio', { name: c.names[0] })).toBeFocused();
      await expect(inv.getByRole('radio', { name: c.names[0] })).toBeChecked();
      const link = page.getByTestId('inv-case');
      if (where === 'hero') await expect(link).toHaveAttribute('href', `${p}/work/payment-disabled-service/`);
      else await expect(link).toHaveCount(0);
    });
  }

  test('switching the state does not move the switch or the page on desktop', async ({ page }) => {
    for (const [width, height] of [[1024, 768], [1280, 720], [1440, 900], [1920, 1080]]) {
      await page.setViewportSize({ width, height });
      await page.goto('/', { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const at = () => page.evaluate(() => [document.querySelector('.inv .switch')!.getBoundingClientRect().top, document.documentElement.scrollHeight].map(Math.round));
      const before = await at();
      await page.getByRole('radio', { name: 'On' }).click();
      expect(await at(), `${width}`).toEqual(before);
    }
  });
});

// V3-R-17: hero layout and header at the sizes in Ibrahim's brief, in both languages.
const SIZES = [[320, 568], [360, 800], [375, 812], [390, 844], [768, 1024], [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080]];
for (const lang of ['en', 'ar'] as const) {
  test(`hero layout at ten screen sizes (${lang})`, async ({ page }) => {
    for (const [width, height] of SIZES) {
      const at = `${width} × ${height}`;
      await page.setViewportSize({ width, height });
      await page.goto(lang === 'ar' ? '/ar/' : '/');
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(350); // entrance animation
      const m = await page.evaluate(() => {
        const box = (s: string) => { const r = document.querySelector(s)!.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: r.height }; };
        const bar = box('.site-header .bar');
        const inBar = ['.wordmark', '.theme-btn', '.lang-btn', '.menu-btn', '.nav a[data-nav="about"]', '.nav a[data-nav="contact"]']
          .map((s) => [s, document.querySelector(`.site-header ${s}`) as HTMLElement] as const)
          .filter(([, e]) => e && e.checkVisibility({ visibilityProperty: true }) && e.offsetWidth)
          .map(([s, e]) => { const r = e.getBoundingClientRect(); return { s, l: r.left, r: r.right }; });
        return {
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          bar, inBar, text: box('.r-hero-text'), inv: box('.inv'), name: box('.hero-name'),
          actions: ['hero-cases', 'hero-cv', 'hero-contact'].map((id) => box(`[data-testid="${id}"]`)),
        };
      });
      expect(m.overflow, `${at}: sideways scroll`).toBeLessThanOrEqual(0);
      expect(m.name.t, `${at}: header covers the name`).toBeGreaterThanOrEqual(m.bar.b);
      for (const [i, a] of m.inBar.entries()) {
        expect(a.l, `${at}: ${a.s} leaves the header`).toBeGreaterThanOrEqual(m.bar.l);
        expect(a.r, `${at}: ${a.s} leaves the header`).toBeLessThanOrEqual(m.bar.r);
        for (const b of m.inBar.slice(i + 1)) expect(a.r <= b.l + 0.5 || b.r <= a.l + 0.5, `${at}: ${a.s} and ${b.s} overlap`).toBe(true);
      }
      // One height for all three actions, large enough to touch.
      for (const a of m.actions) expect(a.h, `${at}: action height`).toBeGreaterThanOrEqual(44);
      expect(new Set(m.actions.map((a) => Math.round(a.h))).size, `${at}: action heights`).toBe(1);
      expect(m.actions[0].b, `${at}: main button on the first screen`).toBeLessThanOrEqual(height);
      if (width >= 1024) {
        // Two columns, 55–60% for the text, actions on the first screen.
        const share = m.text.w / (m.text.w + m.inv.w);
        expect(share, `${at}: text column`).toBeGreaterThanOrEqual(0.55);
        expect(share, `${at}: text column`).toBeLessThanOrEqual(0.6);
        expect(lang === 'ar' ? m.inv.r <= m.text.l : m.text.r <= m.inv.l, `${at}: columns`).toBe(true);
        for (const a of m.actions) expect(a.b, `${at}: actions on the first screen`).toBeLessThanOrEqual(height);
      } else {
        expect(m.inv.t, `${at}: the panel follows the actions`).toBeGreaterThan(m.actions[2].b);
      }
    }
  });

  test(`hero actions work by keyboard and lead where they say (${lang})`, async ({ page }) => {
    const p = lang === 'ar' ? '/ar' : '';
    for (const [id, url] of [['hero-cases', `${p}/work/`], ['hero-contact', `${p}/contact/`], ['inv-case', `${p}/work/payment-disabled-service/`]]) {
      await page.goto(`${p}/`);
      await page.getByTestId(id).focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(new RegExp(`${url}$`));
      await expect(page.getByTestId('not-found')).toHaveCount(0);
    }
    await page.goto(`${p}/`);
    const [dl] = await Promise.all([page.waitForEvent('download'), page.getByTestId('hero-cv').click()]);
    expect(readFileSync((await dl.path())!).subarray(0, 5).toString()).toBe('%PDF-');
    await page.getByTestId('hero-approach').click();
    await expect(page.locator('#approach-title')).toBeInViewport();
    // The forward arrow points along the reading direction.
    const flip = await page.locator('[data-testid="hero-cases"] .ico').evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).a);
    expect(flip).toBe(lang === 'ar' ? -1 : 1);
  });
}

// V3-R-16: Navy & Teal, light by default, dark by choice.
test.describe('theme', () => {
  const LIGHT = 'rgb(248, 250, 252)'; // --color-background, #f8fafc
  const DARK = 'rgb(11, 17, 32)'; // #0b1120
  const bodyBg = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  test('a first visit is light, even when the system is dark', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'dark' });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await bodyBg(page)).toBe(LIGHT);
    await ctx.close();
  });

  for (const lang of ['en', 'ar'] as const) {
    test(`the switch works by keyboard, names its action and lasts across reloads and pages (${lang})`, async ({ page }) => {
      const p = lang === 'ar' ? '/ar' : '';
      const [toDark, toLight] = lang === 'ar' ? ['التبديل إلى الوضع الداكن', 'التبديل إلى الوضع الفاتح'] : ['Switch to dark mode', 'Switch to light mode'];
      await page.goto(`${p}/`);
      const btn = page.locator('.site-header').getByTestId('theme-switch');
      await expect(btn).toHaveAttribute('aria-label', toDark);
      await btn.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      await expect(btn).toHaveAttribute('aria-label', toLight);
      await expect(btn).toBeFocused();
      await expect.poll(() => bodyBg(page)).toBe(DARK);
      await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#0b1120');
      await page.reload();
      expect(await bodyBg(page)).toBe(DARK);
      for (const path of ['/work/', '/work/print-hang/', '/lab/', '/lab/ai-workflow/', '/contact/', '/no-such-page/']) {
        await page.goto(p + path);
        expect(await bodyBg(page), path).toBe(DARK);
      }
      await page.getByTestId('theme-switch').press('Space');
      await expect.poll(() => bodyBg(page)).toBe(LIGHT);
      await page.reload();
      expect(await bodyBg(page)).toBe(LIGHT);
    });
  }

  test('a saved dark theme is set before the first paint', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('in-portfolio-theme', 'dark'));
    // Without the app bundle only the inline script and the stylesheet run, as in the first frame.
    await page.route(/\/assets\/.*\.js$/, (r) => r.abort());
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    expect(await bodyBg(page)).toBe(DARK);
  });

  test('switching does not move the layout, and reduced motion skips the fade', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready); // a late font also changes the height
    const height = () => page.evaluate(() => document.documentElement.scrollHeight);
    const before = await height();
    await page.getByTestId('theme-switch').click();
    expect(await page.evaluate(() => parseFloat(getComputedStyle(document.body).transitionDuration))).toBeLessThan(0.001);
    await expect.poll(() => bodyBg(page)).toBe(DARK);
    expect(await height()).toBe(before);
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
      await expect(page.locator('main .page-label-note')).toHaveCount(2); // anonymized, and what the statuses mean
      const items = page.getByTestId('work-list').locator(':scope > li');
      await expect(items).toHaveCount(8);
      const slugs = await items.locator('h2 a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!.replace(/^\/ar/, '').split('/').filter(Boolean).pop()));
      expect(slugs).toEqual(CASE_ORDER);
      for (let i = 0; i < 8; i++) {
        await expect(items.nth(i).locator('.cs-card-out')).not.toBeEmpty();
        await expect(items.nth(i).locator('[data-status]')).not.toHaveCount(0);
      }
      // Verified only where the case itself records a passed retest (V3-R-19).
      const verified = await items.filter({ has: page.locator('[data-status="verified"]') }).locator('h2 a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
      expect(verified.map((h) => h.split('/').filter(Boolean).pop()).sort()).toEqual(['concurrent-payments', 'print-hang']);
      await expect(page.locator('.site-header a[data-nav="work"]')).toHaveAttribute('aria-current', 'page');
    });
  }

  test('a case marked Verified records the passed retest on its own page', async ({ page }) => {
    for (const [path, retest] of [['/work/print-hang/', 'I retested the print fix, and it passed.'], ['/ar/work/print-hang/', 'أعدت اختبار إصلاح الطباعة، ونجح.'], ['/work/concurrent-payments/', 'I retested the duplicate-order fix, and it passed.'], ['/ar/work/concurrent-payments/', 'أعدت اختبار إصلاح الطلبات المكررة، ونجح.']]) {
      await page.goto(path);
      await expect(page.locator('[data-status="verified"]').first()).toBeVisible();
      await expect(page.getByTestId('completed-verification')).toContainText(retest);
    }
  });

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
    test(`four labelled practice projects and the AI workflow, no fictional project (${lang})`, async ({ page }) => {
      const p = lang === 'ar' ? '/ar' : '';
      await page.goto(`${p}/lab/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'ar' ? 'مختبر الجودة' : 'QA Lab');
      await expect(page).toHaveTitle(lang === 'ar' ? 'مختبر الجودة · ابراهيم نهيا' : 'QA Lab · Ibrahim Nahya');
      await expect(page.getByTestId('lab-docutrail')).toHaveCount(0);
      await expect(page.locator('main')).not.toContainText(lang === 'ar' ? 'وهمي' : 'DocuTrail');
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
  for (const path of ['/', '/ar/', '/work/', '/ar/work/concurrent-payments/', '/ar/work/partial-external-sync/', '/lab/', '/ar/lab/', '/ar/contact/']) {
    await page.goto(path);
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(sw, path).toBeLessThanOrEqual(cw);
  }
});

// Owner decision 20: no footer. Every former footer destination is still one step away.
test.describe('refinement round 2 (tools, status)', () => {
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

test.describe('fictional project removed (V3-R-13)', () => {
  test('home QA Lab shows the public practice projects', async ({ page }) => {
    await page.goto('/');
    const repos = page.getByTestId('lab-repos').locator(':scope > li');
    await expect(repos).toHaveCount(4);
    for (const a of await repos.locator('a').all()) await expect(a).toHaveAttribute('href', /^https:\/\/github\.com\/ibrahimanahya\//);
    await expect(page.locator('main')).not.toContainText('DocuTrail');
    await expect(page.locator('#about img, #about picture')).toHaveCount(0);
  });

  test('old DocuTrail URLs go to the QA Lab', async ({ page, request }) => {
    for (const [from, to] of [
      ['/lab/docutrail/', /\/lab\/$/],
      ['/ar/lab/docutrail/cases/', /\/ar\/lab\/$/],
      ['/work/docutrail/', /\/lab\/$/],
      ['/lab/docutrail/cases/TC-021/', /\/lab\/$/],
    ] as const) {
      await page.goto(from);
      await expect(page, from).toHaveURL(to);
    }
    const xml = await (await request.get('/sitemap.xml')).text();
    expect(xml).not.toContain('docutrail');
    expect(existsSync('dist/downloads/DocuTrail-QA-Classic.xlsx')).toBe(false);
  });
});

test.describe('no footer', () => {
  for (const path of ['/', '/ar/', '/lab/', '/work/partial-external-sync/', '/contact/']) {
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
    // V3-R-13: the fictional project is gone; the Lab says its projects are practice projects.
    await page.goto('/lab/');
    await expect(page.locator('main')).not.toContainText(/fictional|DocuTrail/i);
    await expect(page.locator('main')).toContainText(/practice/i);
  });
});



test.describe('linking', () => {



  test('deep links load directly in both languages', async ({ page }) => {
    for (const url of ['/work/partial-external-sync/', '/ar/work/tenant-validation/', '/ar/lab/ai-workflow/', '/lab/']) {
      const res = await page.goto(url);
      expect(res?.status()).toBe(200);
      await expect(page.getByTestId('not-found')).toHaveCount(0);
    }
    await page.goto('/work/no-such-case/');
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
  const pages = ['/', '/ar/', '/work/', '/lab/', '/ar/lab/', '/lab/ai-workflow/', '/work/tenant-validation/', '/work/concurrent-payments/', '/contact/', '/ar/contact/'];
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
  expect(internal.size).toBeGreaterThan(15);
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

// axe runs on every listed page in both themes.
for (const theme of ['light', 'dark']) for (const [lang, path] of [
  ['en', '/'],
  ['ar', '/ar/'],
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
  test(`accessibility: ${path} (${theme})`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('in-portfolio-theme', t), theme);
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


  test('the favicon uses the site navy and teal', async ({ request }) => {
    const svg = await (await request.get('/favicon.svg')).text();
    expect(svg).toContain('#0f172a');
    expect(svg).toContain('#2dd4bf');
  });
});

test('printing from dark mode uses light colors, no running animations, and no band over the next section', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('in-portfolio-theme', 'dark'));
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.emulateMedia({ media: 'print' });
  const p = await page.evaluate(() => ({
    heading: getComputedStyle(document.querySelector('#ai-title')!).color,
    animated: Array.from(document.querySelectorAll('main *')).filter((el) => getComputedStyle(el).animationName !== 'none').length,
    bands: Array.from(document.querySelectorAll('.r-home .r-section')).map((el) => getComputedStyle(el).boxShadow),
  }));
  expect(p.heading).toBe('rgb(15, 23, 42)');
  expect(p.animated).toBe(0);
  expect(p.bands.length).toBeGreaterThan(3);
  expect(p.bands.every((s) => s === 'none')).toBe(true);
});

test('the stress test is described without a payment count, in both languages', async ({ page }) => {
  const count = /\b20\b|٢٠|twenty|عشرين|عشرون/i;
  for (const base of ['', '/ar']) {
    for (const path of ['/', '/work/', '/work/concurrent-payments/']) {
      await page.goto(base + path);
      if (path === '/') await page.locator('.ai-tab').nth(1).click();
      const seen = await page.evaluate(() => [document.title, document.querySelector('meta[name="description"]')?.getAttribute('content'), document.querySelector('main')!.innerText].join('\n'));
      expect(seen, base + path).not.toMatch(count);
      expect(seen, base + path).toMatch(base ? /دفعات/ : /payments/i);
    }
    await expect(page.locator('main')).toContainText(base ? 'اختبار ضغط' : 'stress test');
  }
});
