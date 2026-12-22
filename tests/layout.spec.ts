import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
const routes = [
  '/',
  '/about',
  '/projects',
  '/projects/yasmin-gardens',
  '/membership',
  '/payments',
  '/contact',
  '/news',
  '/news/yasmin-gardens-registration',
  '/missing',
];
for (const width of [320, 360, 390, 412, 768, 1024, 1280, 1440, 1920]) {
  test('RTL at ' + width, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('requestfailed', (request) => errors.push(request.url() + ' ' + request.failure()?.errorText));
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('h1')).toBeVisible();
      await page.evaluate(async () => {
        await document.fonts.ready;
        if (!document.fonts.check('bold 24px "IBM Plex Sans Arabic"', 'العربية'))
          throw new Error('Arabic font failed');
        await Promise.all(
          Array.from(document.images, (img) => {
            img.loading = 'eager';
            return img.decode();
          }),
        );
      });
      expect.soft(await page.evaluate(() => document.documentElement.dir)).toBe('rtl');
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), route).toBe(width);
      expect
        .soft(
          await page
            .locator('h1,h2,h3,p,button,nav a')
            .evaluateAll((nodes) =>
              nodes
                .filter((n) => n.clientWidth && n.scrollWidth > n.clientWidth + 2)
                .map((n) => n.textContent),
            ),
          route,
        )
        .toEqual([]);
      await expect.soft(page.locator('main [role=img]')).toHaveCount(0);
      if (process.env.CAPTURE)
        await page.screenshot({
          path: testInfo.outputPath(width + '-' + (route.slice(1).replace('/', '-') || 'home') + '.png'),
          fullPage: true,
        });
    }
    expect(errors).toEqual([]);
  });
}
for (const width of [390, 1440])
  test('axe ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator('h1')).toBeVisible();
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect
        .soft(
          violations.map((v) => [v.id, v.nodes[0].html.slice(0, 140), v.nodes[0].failureSummary]),
          route,
        )
        .toEqual([]);
    }
  });
