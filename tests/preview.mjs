import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { loadEnv, preview } from 'vite';
import headers from '../security-headers.json' with { type: 'json' };

const rules = ['/*', ...Object.entries(headers).map(([name, value]) => `  ${name}: ${value}`)];
assert.deepEqual(readFileSync('dist/_headers', 'utf8').trimEnd().split(/\r?\n/), rules);
// A shell variable may have been set for the build command only.
const siteUrl = loadEnv('production', process.cwd()).VITE_SITE_URL ||
  readFileSync('dist/robots.txt', 'utf8').match(/^Sitemap: (.+)$/m)?.[1];
const publicOrigin = siteUrl && new URL(siteUrl).origin;

const server = await preview({ preview: { host: '127.0.0.1', port: 4173, strictPort: true } });
const origin = server.resolvedUrls.local[0];

async function checkDiscovery(browser, paths) {
  const crawler = await browser.newPage({ baseURL: origin, javaScriptEnabled: false });
  const robots = await crawler.request.get('/robots.txt');
  assert((await robots.text()).split('\n').includes('Sitemap: ' + publicOrigin + '/sitemap.xml'));
  const sitemap = await crawler.request.get('/sitemap.xml');
  const urls = await crawler.evaluate((xml) => {
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    if (doc.documentElement.namespaceURI !== 'http://www.sitemaps.org/schemas/sitemap/0.9')
      throw new Error('Invalid sitemap');
    return Array.from(doc.querySelectorAll('urlset > url > loc'), (loc) => loc.textContent);
  }, await sitemap.text());
  assert.deepEqual(urls.sort(), [...paths].map((path) => publicOrigin + path).sort());
  for (const path of paths) {
    await crawler.goto(path);
    assert.equal(await crawler.locator('link[rel=canonical]').getAttribute('href'), publicOrigin + path);
    const og = (key) => crawler.locator(`meta[property="og:${key}"]`).getAttribute('content');
    assert.equal(await og('url'), publicOrigin + path);
    assert.equal(await og('image'), publicOrigin + '/share.jpg');
    assert.equal(await og('locale'), 'ar_SY');
    assert.equal(await og('type'), 'website');
    assert(await og('title'));
    assert(await og('description'));
  }
  await crawler.goto('/share.jpg');
  const size = await crawler.locator('img').evaluate((img) => [img.naturalWidth, img.naturalHeight]);
  assert.deepEqual(size, [1200, 630]);
  await crawler.close();
  console.log(urls.length, 'sitemap entries match linked routes. Sharing metadata passed without JavaScript.');
}

let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ baseURL: origin, viewport: { width, height: 900 } });
    page.setDefaultTimeout(10000);
    const errors = [];
    const paths = new Set(['/']);
    let worst = 0;
    page.on('console', (entry) => {
      if (entry.type() === 'error') errors.push(entry.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('requestfailed', (req) => errors.push(req.url() + ' ' + req.failure()?.errorText));
    page.on('response', (res) => {
      if (res.status() >= 400) errors.push(res.url());
    });
    await page.addInitScript(() => {
      window.shiftSum = 0;
      new PerformanceObserver((list) => {
        for (const shift of list.getEntries()) if (!shift.hadRecentInput) window.shiftSum += shift.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    for (const path of paths) {
      for (const refresh of [false, true]) {
        const response = refresh ? await page.reload() : await page.goto(path);
        assert.equal(response.status(), 200);
        for (const [key, value] of Object.entries(headers))
          assert.equal(response.headers()[key.toLowerCase()], value, key);
        await page.locator('h1').waitFor();
        await page.locator('meta[name="robots"][content="index,follow"]').waitFor({ state: 'attached' });
        const expectedUrl = (publicOrigin || new URL(origin).origin) + path;
        assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), expectedUrl);
        assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'), expectedUrl);
        const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
        assert.equal(ogTitle, await page.title());
        const image = new URL(await page.locator('meta[property="og:image"]').getAttribute('content'));
        assert.equal(image.origin, new URL(expectedUrl).origin);
        assert((await page.request.head(image.pathname)).headers()['content-type'].startsWith('image/'));
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            Array.from(document.images, (img) => {
              img.loading = 'eager';
              return img.decode();
            }),
          );
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        });
        const state = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          shift: window.shiftSum,
          links: Array.from(document.links, (a) => a.href),
          arabic:
            document.dir === 'rtl' &&
            [...document.fonts].some(
              (f) => f.family.includes('IBM Plex Sans Arabic') && f.status === 'loaded',
            ),
        }));
        assert.equal(state.width, width, path);
        assert(state.arabic, path);
        assert.equal(await page.locator('main [role=img], main [role=alert]').count(), 0, path);
        for (const href of state.links) {
          const url = new URL(href);
          assert.equal(url.origin, new URL(origin).origin);
          paths.add(url.pathname);
        }
        worst = Math.max(worst, state.shift);
        assert.deepEqual(errors, [], path);
      }
    }
    assert.equal(paths.size, 19);
    if (publicOrigin && width === 390) await checkDiscovery(browser, paths);
    console.log(width, paths.size, 'routes loaded and refreshed. Largest observed layout shift sum', worst);
    await page.close();
  }
} finally {
  await browser?.close();
  await server.close();
}
