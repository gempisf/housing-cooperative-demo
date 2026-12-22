import { expect, test, type Locator } from '@playwright/test';

test.use({ reducedMotion: 'no-preference', viewport: { width: 1440, height: 900 } });

// Sample the live animation, including short transitions that end before an assertion polls.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    document.addEventListener('animationstart', (event) => {
      if (!(event.target instanceof HTMLElement)) return;
      const el = event.target;
      el.dataset.starts = String(Number(el.dataset.starts ?? 0) + 1);
      el.dataset.animation = event.animationName;
    });
    document.addEventListener('transitionrun', (event) => {
      if (event.target instanceof HTMLElement) {
        event.target.dataset.transitions =
          (event.target.dataset.transitions ?? '') + ' ' + event.propertyName;
      }
    });
  });
});

async function settled(el: Locator) {
  await el.evaluate(async (node) => {
    await Promise.allSettled(node.getAnimations().map((a) => a.finished));
  });
}

test('route handoff retains the shell, focus and scroll positions in both directions', async ({ page }) => {
  await page.goto('/');
  const main = page.locator('main.page');
  await expect(main).toHaveAttribute('data-animation', 'arrive');
  await page
    .locator('header, footer')
    .evaluateAll((nodes) => nodes.forEach((n) => n.setAttribute('data-shell', 'original')));
  await expect(page.locator('article')).toHaveCount(3);
  await page.evaluate(() => document.fonts.ready);
  await settled(main);
  await page.evaluate(() => window.scrollTo(0, 900));
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(900);
  await page.locator('article a').first().click();
  await expect(page.locator('h1')).toContainText('الياسمين');
  await expect(main).toBeFocused();
  await expect(main).toHaveAttribute('data-animation', 'arrive');
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await page.evaluate(() => window.scrollTo(0, 620));
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(620);
  await page.goBack();
  await expect(page.locator('article')).toHaveCount(3);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(900);
  await page.goForward();
  await expect(page.locator('h1')).toContainText('الياسمين');
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(620);
  await expect(page.locator('[data-shell=original]')).toHaveCount(2);
});

test('a pending lazy page keeps content visible and cannot replace a later choice', async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route('**/pages/AboutPage.tsx*', async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  const nav = page.locator('header nav');
  const pending = page.waitForRequest('**/pages/AboutPage.tsx*');
  await nav.locator('[href="/about"]').click();
  await pending;
  await expect(page.locator('main.leaving h1')).toContainText('الخرسانة');
  await nav.locator('[href="/news"]').click();
  await expect(page.locator('main h1')).toHaveText('الأخبار');
  const loaded = page.waitForResponse('**/pages/AboutPage.tsx*');
  release();
  await loaded;
  await expect(page.locator('main.page')).toBeFocused();
  await expect(page).toHaveURL('/news');
  await expect(nav.locator('[aria-current]')).toHaveAttribute('href', '/news');
});

test('scroll reveals run once and card hover and press settle without moving the grid', async ({ page }) => {
  await page.goto('/');
  const steps = page.locator('ol[data-reveal]');
  await expect(steps).toBeAttached();
  await expect(steps).not.toHaveClass(/revealed/);
  await steps.scrollIntoViewIfNeeded();
  await expect(steps).toHaveAttribute('data-animation', 'arrive');
  await settled(steps);
  await page.evaluate(() => scrollTo(0, 0));
  const action = page.locator('main .action').first();
  await action.hover();
  await settled(action);
  await expect(action).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, -1)');
  await page.mouse.down();
  await settled(action);
  await expect(action).toHaveCSS('transform', /matrix\(0.99/);
  await page.mouse.move(0, 0);
  await page.mouse.up();
  const card = page.locator('.listing').first();
  await card.hover();
  await settled(card);
  await expect(card).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, -3)');
  await expect(card.locator('img')).toHaveCSS('transform', /matrix\(1.025/);
  await expect(card.locator('.progress-fill')).toHaveAttribute('data-animation', 'measure');
  await steps.scrollIntoViewIfNeeded();
  await expect(steps).toHaveAttribute('data-starts', '1');
});

for (const width of [390, 768]) {
  test.describe('touch ' + width, () => {
    test.use({ viewport: { width, height: 844 }, hasTouch: true, isMobile: true });
    test('menu animates both ways without moving content or leaving focusable links', async ({ page }) => {
      await page.goto('/');
      const main = page.locator('main.page');
      await expect(main).toBeVisible();
      await settled(main);
      const top = await main.evaluate((el) => el.offsetTop);
      const button = page.locator('header button');
      const menu = page.locator('#mobile-menu');
      await button.tap();
      await expect(menu).toHaveAttribute('data-animation', 'arrive');
      await settled(menu);
      expect(await main.evaluate((el) => el.offsetTop)).toBe(top);
      await page.keyboard.press('Tab');
      await expect(menu.locator('a').first()).toBeFocused();
      await page.evaluate(() =>
        document.addEventListener('animationend', (event) => {
          if (event.animationName === 'withdraw') document.body.dataset.closed = 'yes';
        }),
      );
      await page.keyboard.press('Escape');
      await expect(page.locator('body')).toHaveAttribute('data-closed', 'yes');
      await expect(button).toBeFocused();
      await expect(menu).toHaveCount(0);
      await button.tap();
      await menu.locator('a[href="/projects"]').tap();
      await expect(page.locator('article')).toHaveCount(6);
      await expect(page.locator('.listing').first()).toHaveCSS('transform', 'none');
      await expect(page.locator('main')).toBeFocused();
    });
  });
}

test('filters, disclosure height and form feedback animate with usable controls', async ({ page }) => {
  await page.goto('/projects');
  await expect(page.locator('article')).toHaveCount(6);
  const search = page.locator('#project-search');
  await search.fill('الياسمين');
  await expect(page.locator('article')).toHaveCount(1);
  await expect(page.locator('.results')).toHaveAttribute('data-animation', 'arrive');
  await expect(search).toBeFocused();
  await page.locator('header a[href="/payments"]').click();
  const faq = page.locator('main button[aria-expanded]').nth(1);
  await faq.click();
  const panel = page.locator('.disclosure').nth(1);
  await expect(panel).toHaveAttribute('data-transitions', /grid-template-rows/);
  await settled(panel);
  expect(await panel.evaluate((el) => el.clientHeight)).toBeGreaterThan(0);
  await faq.click();
  await expect(panel).toHaveCSS('height', '0px');
  await page.locator('header a[href="/contact"]').click();
  await page.locator('form button[type=submit]').click();
  await expect(page.locator('form [role=alert]').first()).toHaveAttribute('data-animation', 'arrive');
  await expect(page.locator('form input').first()).toBeFocused();
});

test('reduced motion leaves content, validation and keyboard navigation usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.locator('ol[data-reveal]').scrollIntoViewIfNeeded();
  await page.locator('header a[href="/payments"]').click();
  await page.locator('main button[aria-expanded]').nth(1).click();
  await expect(page.locator('.disclosure').nth(1)).toHaveAttribute('aria-hidden', 'false');
  await page.locator('header a[href="/contact"]').click();
  await page.locator('form button[type=submit]').click();
  await expect(page.locator('form input').first()).toBeFocused();
  await expect(page.locator('[data-animation],[data-transitions]')).toHaveCount(0);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test('all public page types transition without a document reload', async ({ page }) => {
  await page.goto('/');
  await page.locator('main.page').waitFor();
  await page.evaluate(() => {
    document.body.dataset.visit = 'same';
    new MutationObserver(() => {
      if (document.querySelector('main [data-loading]')) document.body.dataset.loadingFlash = 'yes';
    }).observe(document.body, { childList: true, subtree: true });
  });
  for (const path of ['/about', '/membership', '/contact', '/payments', '/projects', '/news', '/']) {
    await page.locator('header nav a[href="' + path + '"]').click();
    await expect(page).toHaveURL(path);
    await expect(page.locator('header nav a[aria-current]')).toHaveAttribute('href', path);
    await expect(page.locator('main')).toBeFocused();
    await expect(page.locator('main')).toHaveAttribute('data-animation', 'arrive');
    if (path === '/news' || path === '/projects') {
      const first = page.locator('article a').first();
      const title = await first.innerText();
      await first.click();
      await expect(page.locator('h1')).toHaveText(title);
      await expect(page.locator('main')).toHaveAttribute('data-animation', 'arrive');
    }
  }
  await expect(page.locator('body')).toHaveAttribute('data-visit', 'same');
  await expect(page.locator('body')).not.toHaveAttribute('data-loading-flash', 'yes');
});

test('the catalog and form work without viewport observation', async ({ page }) => {
  await page.addInitScript(() => Reflect.deleteProperty(window, 'IntersectionObserver'));
  await page.goto('/projects');
  await expect(page.locator('article')).toHaveCount(6);
  const last = page.locator('article a').last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeVisible();
  await page.locator('header nav a[href="/contact"]').click();
  await page.locator('[name=name]').fill('اسم تجريبي');
  await page.locator('[name=email]').fill('demo@example.test');
  await page.locator('form select').selectOption({ index: 1 });
  await page.locator('textarea').fill('رسالة اختبار للنموذج');
  const submit = page.locator('form button[type=submit]');
  await submit.click();
  await expect(submit).toBeDisabled();
  const feedback = page.getByRole('status');
  await expect(feedback).toHaveAttribute('data-animation', 'arrive');
  await expect(feedback).toBeFocused();
  await expect(feedback).toContainText('لم تُحفظ أي بيانات');
});
