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


// Refinement R2 headline (owner decision 9; PORTFOLIO_V3_REFINEMENT_PLAN §3, option D).
const HEADLINE_EN = 'I test what software should do, and what it actually does.';
const HEADLINE_AR = 'أختبر ما يجب أن يفعله البرنامج، وما يفعله فعلًا.';

test.describe('first screen', () => {
  test('English hero: name, title, headline, introduction, evidence first and then the CV', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(HEADLINE_EN);
    // Dashed is what should happen, solid is what does.
    const line = (s: string) => page.locator(`h1 ${s}`).evaluate((e) => getComputedStyle(e).textDecorationStyle);
    await expect(page.locator('h1 .should')).toHaveText('should do');
    expect(await line('.should')).toBe('dashed');
    await expect(page.locator('h1 .does')).toHaveText('actually does');
    expect(await line('.does')).toBe('solid');
    const hero = page.locator('#about');
    await expect(page.getByTestId('hero-name')).toHaveText('Ibrahim Nahya');
    await expect(hero.locator('.intro-who')).toContainText('Software QA Engineer, Amman');
    await expect(hero.locator('.intro-who')).toContainText('ISTQB certified');
    await expect(page.getByTestId('hero-summary')).toContainText('I turn requirements into test scenarios');
    // Owner decisions 9–12: no "slightly", no only-QA or remote-only claims, no employer in the hero.
    await expect(hero).not.toContainText('slightly');
    await expect(hero).not.toContainText(/only QA engineer|remote-only|remote only|Fekra/i);
    // V3-R-21: two actions, evidence first; Contact is in the header and ends the page.
    await expect(hero.locator('.intro-actions').getByRole('link')).toHaveText(['View case studies', 'Download CV']);
    await expect(hero.getByRole('link', { name: 'View case studies' })).toHaveAttribute('href', '/work/');
    await expect(hero.locator('.intro-actions .btn-primary')).toHaveText('View case studies');
    await expect(hero.getByRole('link', { name: 'Download CV (PDF)' })).toHaveAttribute('href', '/downloads/Ibrahim-Nahya-QA-Engineer-CV.pdf');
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
      await expect(page.locator('#about .intro-actions .btn-primary')).toBeInViewport();
    });
  }
});

test.describe('home sections', () => {
  // V3-R-22: nothing to press. All four stages are readable at once, in order, on every screen.
  test('how I test: four stages, all visible without interaction', async ({ page }) => {
    for (const [path, names] of [['/', ['Understand', 'Design', 'Investigate', 'Verify']], ['/ar/', ['أفهم', 'أصمّم', 'أحقّق', 'أتحقّق']]] as const) for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const stages = page.getByTestId('approach').locator(':scope > li');
      await expect(stages.locator('h3')).toHaveText([...names]);
      for (let i = 0; i < 4; i++) {
        await expect(stages.nth(i).locator('p')).toHaveCount(1);
        await expect(stages.nth(i).locator('p')).toBeVisible();
      }
      await expect(page.locator('#approach').locator('button, [role="tab"], details')).toHaveCount(0);
    }
  });

  for (const lang of ['en', 'ar'] as const) {
    test(`case studies: action beside the heading, three covers that say how each one ended (${lang})`, async ({ page }) => {
      const ar = lang === 'ar';
      const p = ar ? '/ar' : '';
      await page.goto(`${p}/`);
      const section = page.locator('#case-studies');
      await expect(section.getByRole('heading', { level: 2 })).toHaveText(ar ? 'دراسات حالة' : 'Case studies');
      // The section action sits in the heading row, styled as a primary button (owner decision 19).
      const all = section.locator('.band-head').getByTestId('all-case-studies');
      await expect(all).toHaveAttribute('href', `${p}/work/`);
      await expect(all).toHaveClass(/btn-primary/);
      await expect(section.locator('.band-intro')).toContainText(ar ? 'بلا أسماء' : 'with the names removed');
      const cards = page.getByTestId('case-cards').locator(':scope > li');
      const want = [
        ['print-hang', ar ? 'أطول تعليق: كان 30 دقيقة، وصار 5 دقائق' : 'Longest hang: 30 minutes, now 5 minutes'],
        ['concurrent-payments', ar ? 'أُصلح، ونجحت إعادة اختباري' : 'Fixed, and my retest passed'],
        ['partial-external-sync', ar ? 'اكتمل الإصلاح بعد أن كشفت إعادة اختباري الأولى نقصًا' : 'Fixed fully after my first retest caught a gap'],
      ];
      await expect(cards).toHaveCount(want.length);
      for (const [i, [slug, result]] of want.entries()) {
        await expect(cards.nth(i).getByRole('link')).toHaveCount(1);
        await expect(cards.nth(i).getByRole('link')).toHaveAttribute('href', `${p}/work/${slug}/`);
        await expect(cards.nth(i).locator('.cover-result')).toHaveText(result);
      }
      // The whole cover opens the case, not only its title.
      await cards.nth(1).locator('.cover-art').click({ force: true }); // the title link stretches over the picture
      await expect(page).toHaveURL(new RegExp(`${p}/work/concurrent-payments/$`));
    });
  }

  test('sections run from evidence to practice: cases, how I test, AI, QA Lab, contact', async ({ page }) => {
    for (const path of ['/', '/ar/']) {
      await page.goto(path);
      expect(await page.locator('.home > section[id]').evaluateAll((els) => els.map((e) => e.id))).toEqual(['about', 'case-studies', 'approach', 'ai', 'lab', 'contact']);
    }
  });

  test('AI and automation: the assistant drafts, I decide, and the recorded run is practice work', async ({ page }) => {
    await page.goto('/');
    const ai = page.locator('#ai');
    await expect(ai.getByRole('heading', { level: 2 })).toHaveText('AI and automation');
    await expect(page.getByTestId('ai-more')).toHaveAttribute('href', '/lab/ai-workflow/');
    // The review is readable without a press: what I kept, removed and added.
    const review = page.getByTestId('draft-review');
    const drafts = review.locator('li');
    await expect(drafts).toHaveCount(6);
    await expect(drafts.locator('em')).toHaveText(['Keep', 'Keep', 'Keep', 'Duplicate, removed', 'Too vague, rejected', 'Added from my risk knowledge']);
    await expect(drafts.locator('s')).toHaveCount(2);
    await expect(review).toContainText('Nothing is generated here');
    // The button shows the drafts as they came: no verdicts, and without mine.
    await review.getByRole('button', { name: 'See the draft before my review' }).press('Enter');
    await expect(drafts).toHaveCount(5);
    await expect(drafts.locator('em, s')).toHaveCount(0);
    await review.getByRole('button').click();
    await expect(drafts).toHaveCount(6);
    const run = page.getByTestId('recorded-run');
    await expect(run).toContainText('Practice project');
    await expect(run.locator('li')).toHaveCount(6);
    await expect(run).toContainText('8 checks, 0 failed');
  });

  test('the QA Lab preview leads to three experiences, and the page ends with one way to reach me', async ({ page }) => {
    await page.goto('/');
    const tries = page.getByTestId('lab-preview').getByRole('link');
    await expect(tries).toHaveText(['Find the defect', 'Follow a browser test', 'Read a real test report']);
    // The technical map is on the Lab page, not here.
    await expect(page.getByTestId('lab-map')).toHaveCount(0);
    for (const [i, id] of ['lab-defect', 'lab-trace', 'lab-run'].entries()) {
      await tries.nth(i).press('Enter');
      await expect(page).toHaveURL(new RegExp(`/lab/#${id}$`));
      await expect(page.locator(`#${id}`)).toBeInViewport();
      await page.goBack();
    }
    await expect(page.getByTestId('enter-lab')).toHaveAttribute('href', '/lab/');
    const contact = page.locator('#contact');
    await expect(contact.getByRole('heading', { level: 2 })).toHaveText('Have a role, or a product that needs testing?');
    await expect(contact.getByRole('link')).toHaveCount(1);
    await expect(contact.getByRole('link', { name: 'Contact me' })).toHaveAttribute('href', '/contact/');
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

// V3-R-21: the payment case as a drawing, with one round control whose ring is the timeline.
test.describe('hero drawing', () => {
  const COPY = {
    en: {
      controls: { play: 'Play the animation', pause: 'Pause the animation', resume: 'Resume the animation', replay: 'Replay the animation' },
      none: 'Not checked yet', found: ['Payment accepted', 'Service switched off', 'Credits not added'], fixed: ['Payment accepted', 'Service switched off', 'Credits added'],
      say: 'Fixed. My retest passed.', note: 'Illustration of a real case, not a live system.',
    },
    ar: {
      controls: { play: 'شغّل الحركة', pause: 'أوقف الحركة مؤقتًا', resume: 'تابع الحركة', replay: 'أعد الحركة' },
      none: 'لم يُفحص بعد', found: ['الدفع مقبول', 'الخدمة موقوفة', 'لم يُضف الرصيد'], fixed: ['الدفع مقبول', 'الخدمة موقوفة', 'أُضيف الرصيد'],
      say: 'أُصلح، ونجحت إعادة اختباري.', note: 'رسم توضيحي لحالة حقيقية، وليس نظامًا حيًا.',
    },
  } as const;
  const ring = (page: Page) => page.locator('[data-m="ring"]').evaluate((e) => Number(e.getAnimations()[0].currentTime));

  for (const lang of ['en', 'ar'] as const) {
    test(`plays once, pauses, resumes, finishes and replays from one control (${lang})`, async ({ page }) => {
      const c = COPY[lang];
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(lang === 'ar' ? '/ar/' : '/');
      const control = page.getByTestId('payment-control');
      const stage = page.getByTestId('payment-stage');
      const results = stage.locator('.pay-result');
      await expect(stage).toContainText(c.note);
      await expect(stage.getByRole('button')).toHaveCount(4); // three layers and one control
      // It starts by itself when it is on screen, and the name says what a press will do.
      await expect(control).toHaveAttribute('data-state', 'pause');
      await expect(control).toHaveAttribute('aria-label', c.controls.pause);
      await control.focus();
      await page.keyboard.press('Enter');
      await expect(control).toHaveAttribute('data-state', 'resume');
      await expect(control).toHaveAttribute('aria-label', c.controls.resume);
      const at = await ring(page);
      await page.waitForTimeout(400);
      expect(await ring(page), 'paused').toBe(at);
      await page.keyboard.press('Space');
      await expect(control).toHaveAttribute('data-state', 'pause');
      await expect.poll(() => ring(page)).toBeGreaterThan(at);
      // The defect is found before it is fixed.
      await expect(stage).toHaveAttribute('data-stage', '2', { timeout: 9000 });
      await expect(results).toHaveText([...c.found]);
      await expect(control).toHaveAttribute('data-state', 'replay', { timeout: 9000 });
      await expect(control).toHaveAttribute('aria-label', c.controls.replay);
      await expect(results).toHaveText([...c.fixed]);
      await expect(stage.locator('.pay-say')).toHaveText(c.say);
      await control.click();
      await expect(control).toHaveAttribute('data-state', 'pause');
      await expect(results.last()).toHaveText(c.none);
    });
  }

  test('each layer button stops the drawing on that check', async ({ page }) => {
    await page.goto('/');
    const stage = page.getByTestId('payment-stage');
    for (const [i, result] of COPY.en.found.entries()) {
      const layer = stage.locator('.pay-layer').nth(i);
      await layer.click();
      await expect(layer).toHaveAttribute('aria-pressed', 'true');
      await expect(stage).toHaveAttribute('data-stage', String(i));
      await expect(layer.locator('.pay-result')).toHaveText(result);
      await expect(page.getByTestId('payment-control')).toHaveAttribute('data-state', 'resume');
      // V3-R-25: the status names the finding, not only that the drawing stopped.
      await expect(stage.locator('.pay-say')).toHaveText(['Interface: payment accepted', 'Logic: service switched off', 'Defect in the data: credits not added'][i]);
    }
  });

  test('scrolling away pauses it, and never undoes a pause made by the visitor', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const control = page.getByTestId('payment-control');
    const top = () => page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    const away = () => page.evaluate(() => window.scrollTo({ top: 3000, behavior: 'instant' }));
    await expect(control).toHaveAttribute('data-state', 'pause');
    await away();
    await expect(control).toHaveAttribute('data-state', 'resume');
    await top();
    await expect(control).toHaveAttribute('data-state', 'pause');
    await control.click();
    await away();
    await top();
    await page.waitForTimeout(700);
    await expect(control).toHaveAttribute('data-state', 'resume');
  });

  for (const path of ['/', '/ar/'])
    test(`on a phone it opens, waits for the visitor, and says what it finds beside the control (${path})`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(path);
      const control = page.getByTestId('payment-control');
      const stage = page.getByTestId('payment-stage');
      await expect.poll(() => ring(page)).toBe(900);
      await page.waitForTimeout(1200);
      expect(await ring(page), 'waits').toBe(900);
      await expect(control).toHaveAttribute('data-state', 'play');
      await expect(stage).toHaveAttribute('data-stage', '-1');
      // Control and status are on the first screen, above the picture and beside each other.
      const [c, s, art] = await Promise.all([control, stage.locator('.pay-say'), stage.locator('.pay-iso').first()].map((x) => x.boundingBox()));
      expect(c!.y + c!.height).toBeLessThan(844);
      expect(Math.abs(c!.y - s!.y)).toBeLessThan(4);
      expect(art!.y).toBeGreaterThan(c!.y);
      await control.click();
      await expect(control).toHaveAttribute('data-state', 'pause');
      await expect(stage).toHaveAttribute('data-stage', '2', { timeout: 9000 });
      await expect(stage.locator('.pay-say')).toHaveText(path === '/' ? 'Defect in the data: credits not added' : 'الخلل في البيانات: لم يُضف الرصيد');
      await expect(control).toHaveAttribute('data-state', 'replay', { timeout: 9000 });
    });

  test('with reduced motion it shows the result and does not move until asked', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/');
    const stage = page.getByTestId('payment-stage');
    await expect(stage).toHaveAttribute('data-stage', '3');
    await expect(stage.locator('.pay-result')).toHaveText([...COPY.en.fixed]);
    await page.waitForTimeout(700);
    await expect(page.getByTestId('payment-control')).toHaveAttribute('data-state', 'replay');
    await ctx.close();
  });

  test('its stages do not move the control or the page, on desktop and phone', async ({ page }) => {
    for (const path of ['/', '/ar/']) for (const [width, height] of [[390, 844], [1024, 768], [1280, 720], [1440, 900], [1920, 1080]]) {
      await page.setViewportSize({ width, height });
      await page.goto(path, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const at = () => page.evaluate(() => [document.querySelector('.pay-control')!.getBoundingClientRect().top + scrollY, document.documentElement.scrollHeight].map(Math.round));
      const seen: number[][] = [];
      for (let i = 0; i < 3; i++) {
        await page.locator('.pay-layer').nth(i).click();
        seen.push(await at());
      }
      expect(seen[1], `${path} ${width}`).toEqual(seen[0]);
      expect(seen[2], `${path} ${width}`).toEqual(seen[0]);
    }
  });
});

// V3-R-17: hero layout and header at the sizes in Ibrahim's brief, in both languages.
const SIZES = [[320, 568], [360, 800], [375, 812], [390, 844], [412, 915], [430, 932], [480, 900], [768, 1024], [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080]];
for (const lang of ['en', 'ar'] as const) {
  test(`hero layout at thirteen screen sizes (${lang})`, async ({ page }) => {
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
          bar, inBar, text: box('.intro-text'), pay: box('.pay'), name: box('.intro-who'), control: box('.pay-control'),
          actions: ['hero-cases', 'hero-cv'].map((id) => box(`[data-testid="${id}"]`)),
        };
      });
      expect(m.overflow, `${at}: sideways scroll`).toBeLessThanOrEqual(0);
      expect(m.name.t, `${at}: header covers the name`).toBeGreaterThanOrEqual(m.bar.b);
      for (const [i, a] of m.inBar.entries()) {
        expect(a.l, `${at}: ${a.s} leaves the header`).toBeGreaterThanOrEqual(m.bar.l);
        expect(a.r, `${at}: ${a.s} leaves the header`).toBeLessThanOrEqual(m.bar.r);
        for (const b of m.inBar.slice(i + 1)) expect(a.r <= b.l + 0.5 || b.r <= a.l + 0.5, `${at}: ${a.s} and ${b.s} overlap`).toBe(true);
      }
      // One height for both actions, large enough to touch.
      for (const a of m.actions) expect(a.h, `${at}: action height`).toBeGreaterThanOrEqual(44);
      expect(new Set(m.actions.map((a) => Math.round(a.h))).size, `${at}: action heights`).toBe(1);
      expect(m.actions[0].b, `${at}: main button on the first screen`).toBeLessThanOrEqual(height);
      if (width >= 1024) {
        // Two columns that do not touch, with the actions and the whole drawing on the first screen.
        expect(lang === 'ar' ? m.pay.r <= m.text.l : m.text.r <= m.pay.l, `${at}: columns`).toBe(true);
        for (const a of m.actions) expect(a.b, `${at}: actions on the first screen`).toBeLessThanOrEqual(height);
        expect(m.pay.b, `${at}: drawing on the first screen`).toBeLessThanOrEqual(height);
      } else {
        expect(m.pay.t, `${at}: the drawing follows the actions`).toBeGreaterThan(m.actions[1].b);
      }
      expect(Math.round(m.control.w), `${at}: control size`).toBe(64);
      expect(Math.round(m.control.h), `${at}: control size`).toBe(64);
    }
  });

  test(`hero actions work by keyboard and lead where they say (${lang})`, async ({ page }) => {
    const p = lang === 'ar' ? '/ar' : '';
    for (const [id, url] of [['hero-cases', `${p}/work/`], ['hero-case', `${p}/work/payment-disabled-service/`], ['home-contact', `${p}/contact/`]]) {
      await page.goto(`${p}/`);
      await page.getByTestId(id).focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(new RegExp(`${url}$`));
      await expect(page.getByTestId('not-found')).toHaveCount(0);
    }
    await page.goto(`${p}/`);
    const [dl] = await Promise.all([page.waitForEvent('download'), page.getByTestId('hero-cv').click()]);
    expect(readFileSync((await dl.path())!).subarray(0, 5).toString()).toBe('%PDF-');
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
    // The drawing and the theme icon are the dark ones too.
    const art = await page.locator('.pay-iso image').evaluateAll((all) => all.map((i) => i.getAttribute('href')));
    expect(art.length).toBeGreaterThan(8);
    expect(art.every((h) => h!.includes('/dark-'))).toBe(true);
    await expect(page.locator('.pay-iso')).toBeVisible();
    await expect(page.locator('.theme-btn .to-light')).toBeVisible();
    await expect(page.locator('.theme-btn .to-dark')).toBeHidden();
  });

  for (const theme of ['light', 'dark'])
    test(`only the ${theme} artwork is downloaded`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('in-portfolio-theme', t), theme);
      const files: string[] = [];
      page.on('request', (r) => /(light|dark)-[^/]*\.webp$/.test(r.url()) && files.push(r.url().split('/').pop()!));
      await page.goto('/', { waitUntil: 'networkidle' });
      expect(new Set(files).size).toBe(8);
      expect(files.every((f) => f.startsWith(theme))).toBe(true);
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

// V3-R-25 (IR-06): the phone menu is not a dialog, so anything outside it closes it.
for (const [lang, theme] of [['en', 'light'], ['en', 'dark'], ['ar', 'light'], ['ar', 'dark']] as const)
  test(`the phone menu closes on an outside tap, on Tab and on the current page (${lang}, ${theme}) @mobile`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('in-portfolio-theme', t), theme);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(lang === 'ar' ? '/ar/contact/' : '/contact/');
    const menu = page.locator('.menu-btn');
    const panel = page.locator('#site-menu');
    const open = async () => {
      await menu.click();
      await expect(panel).toBeVisible();
      await expect(panel.getByRole('link').first()).toBeFocused();
    };
    await open();
    await page.mouse.click(195, 820);
    await expect(panel).toBeHidden();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeFocused();
    // Tab past the last link: the menu closes and the focus stays where the visitor moved it.
    await open();
    for (let i = 0; i < 4; i++) await page.keyboard.press('Tab');
    await expect(panel).toBeHidden();
    await expect(page.getByTestId('theme-switch')).toBeFocused();
    // The page the visitor is already on.
    await open();
    await panel.locator('[data-nav="contact"]').click();
    await expect(panel).toBeHidden();
    await expect(menu).toBeFocused();
    // The Menu button still closes what it opened.
    await open();
    await menu.click();
    await expect(panel).toBeHidden();
  });

test('an unknown address keeps its own title, in both languages', async ({ page }) => {
  for (const [path, title] of [['/no-such-page/', 'Page not found · Ibrahim Nahya'], ['/ar/no-such-page/', 'الصفحة غير موجودة · ابراهيم نهيا'], ['/work/no-such-case/', 'Page not found · Ibrahim Nahya']]) {
    await page.goto(path);
    await expect(page.getByTestId('not-found')).toBeVisible();
    await expect(page).toHaveTitle(title);
  }
});

test('a link to a disclosure opens it', async ({ page }) => {
  for (const [path, id] of [['/contact/', 'services'], ['/ar/contact/', 'services'], ['/lab/', 'lab-build'], ['/ar/lab/', 'lab-build']]) {
    await page.goto(`${path}#${id}`);
    await expect(page.locator(`#${id}`), path).toHaveAttribute('open', '');
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});

for (const path of ['/', '/ar/'])
  test(`without JavaScript the drawing, the navigation and the note are there (${path})`, async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(path);
    await expect(page.locator('.menu-btn')).toBeHidden();
    await expect(page.locator('.theme-btn')).toBeHidden();
    await expect(page.getByTestId('payment-control')).toBeHidden();
    await expect(page.locator('.pay-still .pay-iso image').first()).toHaveAttribute('href', /light-/);
    await expect(page.locator('.pay-still .pay-iso')).toBeVisible();
    await expect(page.locator('body > noscript p')).toContainText(path === '/' ? 'Email' : 'البريد الإلكتروني');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    await page.locator('.nav [data-nav="work"]').click();
    await expect(page).toHaveURL(new RegExp(`${path}work/$`));
    await ctx.close();
  });

test('on paper each page ends with the contact details', async ({ page }) => {
  await page.goto('/work/print-hang/');
  await expect(page.locator('.print-contact')).toBeHidden();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.print-contact')).toBeVisible();
  await expect(page.locator('.print-contact')).toContainText('ibrahim.anahya@gmail.com');
});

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
      await expect(page).toHaveTitle(lang === 'ar' ? 'دراسات حالة في اختبار البرمجيات: الدفع والتكامل والإنتاج · ابراهيم نهيا' : 'QA Case Studies: payments, integrations, production · Ibrahim Nahya');
      // That all eight are fixed and retested is said once, above them.
      await expect(page.locator('main .page-top-intro')).toContainText(lang === 'ar' ? 'ونجح كل إصلاح في إعادة اختباري' : 'every fix passed my retest');
      await expect(page.locator('main .page-top-note')).toHaveCount(1);
      const items = page.getByTestId('work-list').locator(':scope > li');
      await expect(items).toHaveCount(8);
      const slugs = await items.locator('h2 a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!.replace(/^\/ar/, '').split('/').filter(Boolean).pop()));
      expect(slugs).toEqual(CASE_ORDER);
      for (let i = 0; i < 8; i++) {
        await expect(items.nth(i).locator('.cover-text p').first()).not.toBeEmpty();
        await expect(items.nth(i).locator('.cover-result')).not.toBeEmpty();
      }
      // No status badge on each cover: eight equal badges say nothing.
      await expect(items.locator('[data-status]')).toHaveCount(0);
      await expect(page.locator('.site-header a[data-nav="work"]')).toHaveAttribute('aria-current', 'page');
    });
  }

  test('a case marked Verified records the passed retest on its own page', async ({ page }) => {
    for (const base of ['', '/ar']) for (const slug of CASE_ORDER) {
      await page.goto(`${base}/work/${slug}/`);
      await expect(page.locator('[data-status]'), slug).toHaveCount(1);
      await expect(page.locator('[data-status="verified"]'), slug).toBeVisible();
      const steps = page.getByTestId('case-trail').locator('li');
      await expect(steps.last(), slug).toContainText(base ? /أنا.*نجح/ : /^Me.*retest.*passed$/i);
      // The fix before it belongs to the developers.
      await expect(steps.nth(-2), slug).toHaveClass(/is-team/);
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
    test(`practice projects and the AI workflow, no fictional project (${lang})`, async ({ page }) => {
      const p = lang === 'ar' ? '/ar' : '';
      await page.goto(`${p}/lab/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'ar' ? 'مختبر الجودة' : 'QA Lab');
      await expect(page).toHaveTitle(lang === 'ar' ? 'مختبر الجودة: Selenium وPostman وتقارير الأخطاء · ابراهيم نهيا' : 'QA Lab: Selenium, Postman and bug reports · Ibrahim Nahya');
      await expect(page.getByTestId('lab-docutrail')).toHaveCount(0);
      await expect(page.locator('main')).not.toContainText(lang === 'ar' ? 'وهمي' : 'DocuTrail');
      // Each repository sits in the section it belongs to: two browser projects, one API collection, the bug reports.
      const projects = page.locator('[data-testid="repo"], .report-note');
      await expect(projects).toHaveCount(4);
      for (let i = 0; i < 4; i++) {
        await expect(projects.nth(i).locator('a')).toHaveAttribute('href', /^https:\/\/github\.com\/ibrahimanahya\//);
      }
      await expect(page.locator('main .page-top')).toContainText(lang === 'ar' ? 'كل ما هنا تدريب شخصي' : 'personal practice, not employer work');
      await expect(page.locator('main .page-top')).toContainText(lang === 'ar' ? 'وفي عملي اختبرت API أيضًا باستخدام Postman' : 'At work I also tested APIs with Postman');
      // From the easiest to the most technical.
      expect(await page.locator('main h2').evaluateAll((els) => els.map((e) => e.id))).toEqual(['lab-defect', 'lab-trace', 'lab-run']);
      await expect(page.locator('[aria-labelledby="lab-trace"]').getByTestId('repo')).toHaveCount(2);
      await expect(page.locator('[aria-labelledby="lab-run"]').getByTestId('repo')).toHaveCount(1);
      await expect(page.getByTestId('lab-ai').getByRole('link')).toHaveAttribute('href', `${p}/lab/ai-workflow/`);
      await expect(page.getByRole('img', { name: /Newman/ })).toBeVisible();
      await expect(page.getByTestId('api-steps').locator('li')).toHaveCount(6);
      const map = page.getByTestId('lab-map');
      await expect(map).toBeHidden();
      await page.getByTestId('tests-built').locator('summary').click();
      await expect(map).toBeVisible();
      for (const name of ['Signup', 'Logout', 'Login', 'DeleteAccount', 'SignupPage', 'LoginPage', 'BasePage']) await expect(map.getByText(name, { exact: true })).toHaveCount(1);
    });
  }

  test('the Newman report opens at its full size', async ({ page, request }) => {
    await page.goto('/lab/');
    const url = await page.getByRole('link', { name: 'Open the report at full size' }).last().getAttribute('href');
    const res = await request.get(url!);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toMatch(/^image\//);
  });

  test('a browser test says what it does first, then traces to its code, and breaking a selector stops one action', async ({ page }) => {
    await page.goto('/lab/');
    const tabs = page.locator('.tracer-tests').getByRole('tab');
    await expect(tabs).toHaveText(['Create an account', 'Sign out', 'Sign in', 'Delete the account']);
    await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
    const steps = page.getByTestId('test-steps').locator('li');
    await expect(steps).toHaveText(['Type the email', 'Type the password', 'Press Login', /The Logout link appears/]);
    const tracer = page.getByTestId('tracer');
    await expect(tracer).toBeHidden();
    await page.getByTestId('tracer-code').locator('summary').press('Enter');
    await expect(tracer).toBeVisible();
    await expect(tracer.locator('li').last()).toContainText("button[data-qa='login-button']");
    await page.locator('.tracer-try button').click();
    await expect(tracer.locator('li.is-broken')).toHaveCount(1);
    await expect(page.locator('.tracer-try p')).toContainText('LoginPage.java');
    await tabs.nth(2).focus();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(3)).toBeFocused();
    await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'true');
    await expect(tracer.locator('li.is-broken')).toHaveCount(0);
    await expect(tracer).toBeVisible();
    // Code stays left to right in Arabic.
    await page.goto('/ar/lab/');
    await expect(page.getByTestId('tracer')).toHaveAttribute('dir', 'ltr');
  });

  test('the defect is found by the icon, not by the message, and then the report opens', async ({ page }) => {
    await page.goto('/lab/');
    const defect = page.getByTestId('find-defect');
    const report = defect.locator('.report-body');
    await expect(report).toBeHidden();
    await defect.locator('.toast button').nth(1).click();
    await expect(defect).toHaveAttribute('data-found', 'false');
    await expect(report).toBeHidden();
    await defect.locator('.toast-icon').press('Enter');
    await expect(defect).toHaveAttribute('data-found', 'true');
    await expect(report).toBeVisible();
    await expect(defect.getByRole('link', { name: 'Open all five reports' })).toHaveAttribute('href', 'https://github.com/ibrahimanahya/QA-Bug-Reports');
  });

  test('AI workflow opens with one worked example, keeps its nine steps and guardrails, and links back', async ({ page }) => {
    await page.goto('/lab/ai-workflow/');
    // The five decisions are on the page; the drafts beside them are one click away.
    await expect(page.getByTestId('ai-decisions').locator('b')).toHaveText(['Keep', 'Correct it', 'Remove it', 'Add it', 'Add it']);
    const example = page.getByTestId('ai-example');
    await expect(example).toBeHidden();
    await page.getByTestId('ai-compare').locator('summary').click();
    await expect(example).toBeVisible();
    await expect(example.locator('.review-mine b')).toHaveText(['Keep', 'Correct it', 'Remove it', 'Add it', 'Add it']);
    await expect(page.locator('.aiw-example')).toContainText('nothing is generated here');
    const steps = page.getByTestId('ai-steps');
    await expect(steps.locator('tbody tr').first()).toBeHidden();
    await steps.locator('summary').click();
    await expect(steps.locator('tbody tr')).toHaveCount(9);
    await expect(steps.locator('tbody tr').first()).toBeVisible();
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
    test(`contact page: email, phone and WhatsApp, CV, profiles, and freelance services on request (${lang})`, async ({ page }) => {
      await page.goto(lang === 'ar' ? '/ar/contact/' : '/contact/');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'ar' ? 'التواصل' : 'Contact');
      const ids = await page.locator('#contact [data-contact]').evaluateAll((as) => as.map((a) => a.getAttribute('data-contact')));
      expect(ids).toEqual(['email', 'phone', 'whatsapp', 'linkedin', 'github']);
      await expect(page.locator('#contact a[download]')).toHaveCount(1);
      const services = page.locator('#services li');
      await expect(services).toHaveCount(4);
      await expect(services.first()).toBeHidden();
      await page.locator('#services summary').press('Enter');
      await expect(services.first()).toBeVisible();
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
test.describe('refinement round 2 (copy, back to top)', () => {
  test('copy buttons copy the address and the number, and say so', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/contact/');
    for (const [id, value] of [['copy-email', 'ibrahim.anahya@gmail.com'], ['copy-mobile', '+962780337075']]) {
      const btn = page.getByTestId(id);
      await expect(btn).toHaveText('Copy');
      await btn.click();
      await expect(btn).toHaveText('Copied');
      await expect(page.getByRole('status').filter({ hasText: 'Copied' })).not.toHaveCount(0);
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(value);
      await expect(btn).toHaveText('Copy', { timeout: 4000 });
    }
  });

  test('when the browser blocks copying, the text is selected and the page says what to do', async ({ page }) => {
    await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('blocked')) } }));
    await page.goto('/contact/');
    await page.getByTestId('copy-email').click();
    await expect(page.getByTestId('copy-email')).toHaveText('Copy');
    await expect(page.locator('.reach-message')).toBeVisible();
    expect(await page.evaluate(() => getSelection()!.toString())).toBe('ibrahim.anahya@gmail.com');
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
  test('no fictional project on the home page', async ({ page }) => {
    await page.goto('/');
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
    expect(ids).toEqual(expect.arrayContaining(['email', 'linkedin', 'github']));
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

  // V3-R-22: one order of parts for all eight, with a picture that fits each problem.
  for (const lang of ['en', 'ar'] as const) {
    test(`every case study: problem, its picture, investigation, outcome and who did what, next case (${lang})`, async ({ page }) => {
      const p = lang === 'ar' ? '/ar' : '';
      for (const [i, slug] of CASE_ORDER.entries()) {
        await page.goto(`${p}/work/${slug}/`);
        const crumbs = page.getByRole('navigation', { name: lang === 'ar' ? 'أنت هنا' : 'You are here' });
        await expect(crumbs.getByRole('link')).toHaveAttribute('href', `${p}/work/`);
        await expect(crumbs.locator('[aria-current="page"]')).toHaveText((await page.getByRole('heading', { level: 1 }).textContent())!);
        await expect(page.locator('.case-intro'), slug).not.toBeEmpty();
        await expect(page.getByTestId('case-figure'), slug).toBeVisible();
        await expect(page.locator('main h2'), slug).toHaveText(lang === 'ar' ? ['المشكلة', 'تحقيقي', 'النتيجة', 'دراسة الحالة التالية'] : ['The problem', 'My investigation', 'The outcome', 'Next case study']);
        // What I tested, and what I found when the picture does not already show it.
        const lists: Record<string, number> = { 'print-hang': 0, 'government-integration': 1, 'tenant-validation': 1 };
        await expect(page.getByTestId('case-investigation').locator('ul'), slug).toHaveCount(lists[slug] ?? 2);
        // The email address is in Contact, not repeated on every case.
        await expect(page.locator('main a[href^="mailto:"]')).toHaveCount(0);
        await expect(page.locator('.case-next .cover-link')).toHaveAttribute('href', `${p}/work/${CASE_ORDER[(i + 1) % 8]}/`);
      }
    });
  }

  test('payment case: the picture says in words what should happen, what happened, and after the fix', async ({ page }) => {
    await page.goto('/work/payment-disabled-service/');
    const panels = page.getByTestId('case-figure').locator('.fig-panel');
    await expect(panels.locator('h3')).toHaveText(['What should happen', 'What happened', 'After the fix']);
    await expect(panels.locator('dl > div:nth-child(2) dd')).toHaveText(['Added', 'Not added', 'Added']);
  });

  test('test design and retest steps open on request, and the steps are named as a plan', async ({ page }) => {
    await page.goto('/work/partial-external-sync/');
    const steps = page.getByTestId('retest-steps');
    await expect(steps).toBeHidden();
    await page.getByTestId('case-detail').locator('summary').press('Enter');
    await expect(steps).toBeVisible();
    await expect(steps).toContainText('The steps I prepared for the retest.');
    // A case with no recorded test design has no empty panel.
    await page.goto('/work/print-hang/');
    await expect(page.getByTestId('case-detail')).toHaveCount(0);
  });

  test('case tables keep each value beside its column name on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const path of ['/work/partial-external-sync/', '/ar/work/tenant-validation/']) {
      await page.goto(path);
      const cell = page.locator('.fields tbody td').first();
      await expect(cell).toHaveCSS('display', 'grid');
      expect(await cell.evaluate((e) => getComputedStyle(e, '::before').content)).toContain(path.includes('sync') ? 'Expected' : (await page.locator('.fields thead th').nth(1).textContent())!);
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
    expect(dl.suggestedFilename()).toBe('Ibrahim_Nahya_CV.pdf');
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
      ['/#tools', /\/lab\/#lab-practice$/, '#lab-practice'],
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
    bands: Array.from(document.querySelectorAll('.home > .band')).map((el) => getComputedStyle(el).boxShadow),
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
      const seen = await page.evaluate(() => [document.title, document.querySelector('meta[name="description"]')?.getAttribute('content'), document.querySelector('main')!.innerText].join('\n'));
      expect(seen, base + path).not.toMatch(count);
      expect(seen, base + path).toMatch(base ? /دفعات/ : /payments/i);
    }
    await expect(page.locator('main')).toContainText(base ? 'اختبار ضغط' : 'stress test');
  }
});

/* Search engines, AI crawlers and link previews read the file itself. Most AI crawlers do not run JavaScript. */
test.describe('search and AI crawlers', () => {
  const urls = async (request: import('@playwright/test').APIRequestContext) =>
    [...(await (await request.get('/sitemap.xml')).text()).matchAll(/<loc>https:\/\/ibrahimanahya\.github\.io([^<]*)<\/loc>/g)].map((m) => m[1]);

  test('every page has its text, one title, one description and valid structured data in the file', async ({ request }) => {
    const paths = await urls(request);
    expect(paths).toHaveLength(26);
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const path of paths) {
      const html = await (await request.get(path)).text();
      expect(html.match(/<h1[ >]/g), path).toHaveLength(1);
      expect(html, path).toContain(`<link rel="canonical" href="https://ibrahimanahya.github.io${path}"`);
      titles.add(html.match(/<title>([^<]+)<\/title>/)![1]);
      const description = html.match(/<meta name="description" content="([^"]+)"/)![1];
      expect(description.length, path).toBeLessThanOrEqual(165);
      descriptions.add(description);
      const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)![1])['@graph'] as { '@type': string }[];
      const types = graph.map((x) => x['@type']);
      expect(types.slice(0, 2), path).toEqual(['WebSite', 'Person']);
      expect(types.includes('BreadcrumbList'), path).toBe(!['/', '/ar/'].includes(path));
      if (/\/work\/./.test(path)) expect(types, path).toContain('Article');
    }
    expect(titles.size).toBe(26);
    expect(descriptions.size).toBe(26);
  });

  test('the app takes over every written page without errors, in both themes', async ({ page, request }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    for (const theme of ['light', 'dark']) {
      await page.addInitScript((t) => localStorage.setItem('in-portfolio-theme', t), theme);
      for (const path of await urls(request)) {
        await page.goto(path);
        await expect(page.locator('#root')).toHaveAttribute('data-live', '');
      }
    }
    expect(errors).toEqual([]);
  });

  test('a written page keeps the query and the hash in the language link', async ({ page }) => {
    await page.goto('/work/?ref=cv#main');
    await expect(page.locator('[data-lang-switch]')).toHaveAttribute('href', '/ar/work/?ref=cv#main');
  });

  test('llms.txt links only to pages that exist', async ({ request }) => {
    const res = await request.get('/llms.txt');
    expect(res.status()).toBe(200);
    const text = await res.text();
    expect(text).toMatch(/^# Ibrahim Nahya\n\n> /);
    const links = [...text.matchAll(/\(https:\/\/ibrahimanahya\.github\.io([^)]*)\)/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(13);
    for (const path of links) expect((await request.get(path)).status(), path).toBe(200);
  });
});

/** V3-R-27: phone header, and text enlarged up to 200% (WCAG 2.2, 1.4.4 and 1.4.10). */
test.describe('phone header and enlarged text', () => {
  /** The browser's own font-size setting, so rem, em and media queries all follow it. */
  const enlarge = async (page: Page, percent: number) => {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Page.enable');
    await cdp.send('Page.setFontSizes', { fontSizes: { standard: (16 * percent) / 100, fixed: Math.round((13 * percent) / 100) } });
  };
  /** What does not fit: the page's own scroll, header controls outside the bar, and text past either edge. */
  const misfits = (page: Page) =>
    page.evaluate(() => {
      const width = document.documentElement.clientWidth;
      const bar = document.querySelector('.site-header .bar')!.getBoundingClientRect();
      const out: string[] = [];
      if (document.documentElement.scrollWidth > width) out.push(`page scrolls to ${document.documentElement.scrollWidth}`);
      for (const s of ['.wordmark', '.theme-btn', '.lang-btn', '.menu-btn']) {
        const r = document.querySelector(`.site-header ${s}`)!.getBoundingClientRect();
        if (!r.width || r.left < bar.left || r.right > bar.right || r.top < bar.top || r.bottom > bar.bottom) out.push(`${s} outside the bar`);
        if (s !== '.wordmark' && Math.min(r.width, r.height) < 44) out.push(`${s} under 44px`);
      }
      const walk = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        if (!n.nodeValue!.trim() || n.parentElement!.closest('.sr-only')) continue;
        const range = document.createRange();
        range.selectNodeContents(n);
        if (Array.from(range.getClientRects()).some((r) => r.width > 1 && (r.right > width + 1 || r.left < -1))) out.push(`text "${n.nodeValue!.slice(0, 24)}"`);
      }
      return out;
    });

  for (const lang of ['en', 'ar']) {
    for (const width of [320, 360, 390]) {
      test(`${lang} at ${width}px: every page fits with text at 150% and 200%`, async ({ page }) => {
        await page.setViewportSize({ width, height: 844 });
        const base = lang === 'ar' ? '/ar' : '';
        for (const percent of [150, 200]) {
          await enlarge(page, percent);
          for (const path of ['/', '/work/', '/lab/', '/lab/ai-workflow/', '/contact/', '/work/concurrent-payments/', '/work/government-integration/', '/work/tenant-validation/']) {
            await page.goto(base + path);
            expect(await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize))).toBe((16 * percent) / 100);
            expect(await misfits(page), `${path} at ${percent}%`).toEqual([]);
          }
        }
      });

      test(`${lang} at ${width}px: the menu, theme and language work at 200%, in both themes`, async ({ page }) => {
        await page.setViewportSize({ width, height: 844 });
        await enlarge(page, 200);
        await page.goto(lang === 'ar' ? '/ar/' : '/');
        const menu = page.locator('.menu-btn');
        const panel = page.locator('#site-menu');
        for (const theme of ['light', 'dark']) {
          await page.locator('html').evaluate((e, t) => e.dataset.theme !== t && document.querySelector<HTMLElement>('.theme-btn')!.click(), theme);
          await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
          await menu.focus();
          await page.keyboard.press('Enter');
          await expect(menu).toHaveAttribute('aria-expanded', 'true');
          expect(await misfits(page)).toEqual([]);
          // Every destination can be reached with the keyboard and is not under the bar or off the screen.
          const links = panel.getByRole('link');
          await expect(links).toHaveCount(4);
          for (let i = 0; i < 4; i++) {
            if (i) await page.keyboard.press('Tab'); // Opening puts the focus on the first link.
            await expect(links.nth(i)).toBeFocused();
            await expect(links.nth(i)).toBeInViewport({ ratio: 1 });
          }
          await page.keyboard.press('Escape');
          await expect(menu).toHaveAttribute('aria-expanded', 'false');
          await expect(menu).toBeFocused();
        }
        await page.locator('.lang-btn').click();
        await expect(page.locator('html')).toHaveAttribute('lang', lang === 'ar' ? 'en' : 'ar');
      });
    }
  }

  test('the page also fits when a style sheet doubles the root font size', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 844 });
    for (const path of ['/', '/ar/', '/lab/ai-workflow/', '/work/government-integration/']) {
      await page.goto(path);
      await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
      await expect.poll(() => misfits(page), path).toEqual([]);
    }
  });

  for (const path of ['/', '/ar/']) {
    test(`${path} the menu panel is as wide as the bar and ends with its last item @mobile`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(path);
      await page.locator('.menu-btn').click();
      await page.waitForTimeout(400);
      const m = await page.evaluate(() => {
        const r = (s: string) => document.querySelector(s)!.getBoundingClientRect();
        const items = Array.from(document.querySelectorAll('#site-menu li'));
        const style = (s: string) => getComputedStyle(document.querySelector(s)!);
        return {
          bar: r('.site-header .bar'), panel: r('#site-menu'), last: items[items.length - 1].getBoundingClientRect(),
          lastLine: getComputedStyle(items[items.length - 1]).borderBottomWidth, firstLine: getComputedStyle(items[0]).borderBottomWidth,
          radii: [style('.site-header .bar').borderRadius, style('#site-menu').borderRadius],
        };
      });
      expect(Math.abs(m.panel.left - m.bar.left)).toBeLessThanOrEqual(0.5);
      expect(Math.abs(m.panel.right - m.bar.right)).toBeLessThanOrEqual(0.5);
      expect(m.panel.bottom - m.last.bottom).toBeLessThanOrEqual(6);
      expect(m.lastLine).toBe('0px');
      expect(m.firstLine).toBe('1px');
      expect(m.radii[1]).toBe(m.radii[0]);
    });
  }

  test('the three header controls are one family, and a tap leaves no accent colour behind @mobile', async ({ page, hasTouch }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const look = () => page.locator('.theme-btn, .lang-btn, .menu-btn').evaluateAll((all) => all.map((e) => {
      const s = getComputedStyle(e);
      return [e.getBoundingClientRect().height, s.borderTopWidth, s.borderTopColor, s.backgroundColor].join(' ');
    }));
    const rest = await look();
    expect(new Set(rest).size).toBe(1);
    if (!hasTouch) return;
    const accent = await page.evaluate(() => getComputedStyle(document.querySelector('h1 .does')!).textDecorationColor);
    for (const s of ['.theme-btn', '.lang-btn']) {
      await page.locator(s).tap();
      await page.waitForTimeout(400);
      const now = await page.locator(s).evaluate((e) => [getComputedStyle(e).color, getComputedStyle(e).borderTopColor]);
      expect(now).not.toContain(accent);
    }
  });

  test('the name under the bar is left out on a phone, and kept on a computer and on paper', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const name = page.getByTestId('hero-name');
    await expect(name).toBeHidden();
    await expect(page.locator('.site-header .wordmark')).toContainText('Ibrahim');
    await expect(page.locator('.intro-who')).toContainText('Software QA Engineer, Amman');
    await page.emulateMedia({ media: 'print' });
    await expect(name).toBeVisible();
    await page.emulateMedia({ media: 'screen' });
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(name).toBeVisible();
  });

  test('the menu button still shows its icon in a high-contrast theme', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 844 }); // Below 375px the word "Menu" is not drawn.
    await page.emulateMedia({ forcedColors: 'active' });
    await page.goto('/');
    const colours = await page.locator('.menu-btn').evaluate((e) => [getComputedStyle(e.querySelector('.menu-icon')!).backgroundColor, getComputedStyle(e).backgroundColor]);
    expect(colours[0]).toBe('rgb(0, 0, 0)');
    expect(colours[1]).not.toBe(colours[0]);
  });

  for (const path of ['/', '/ar/']) {
    test(`${path} the headline's drawn lines stay between the words and the next line`, async ({ page }) => {
      for (const width of [320, 390, 768, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const m = await page.locator('h1').evaluate((h) => {
          const does = getComputedStyle(h.querySelector('.does')!);
          const size = parseFloat(getComputedStyle(h).fontSize);
          return { line: parseFloat(getComputedStyle(h).lineHeight) / size, offset: parseFloat(does.textUnderlineOffset) / size, thick: parseFloat(does.textDecorationThickness) / size };
        });
        const arabic = path === '/ar/';
        expect(m.offset).toBeGreaterThan(arabic ? 0.33 : 0.2);
        expect(m.thick).toBeLessThan(0.1);
        // Baseline to the next line's tallest mark: about 0.72em of capitals, or 1em of Arabic with tanween.
        expect(m.offset + m.thick).toBeLessThan(m.line - (arabic ? 1 : 0.72));
      }
    });
  }
});
