import { test, expect } from '@playwright/test';
test.use({ viewport: { width: 390, height: 844 } });

test('loading the first page preserves keyboard focus in an open menu', async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route('**/pages/HomePage.tsx*', async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('header button').click();
  await page.keyboard.press('Tab');
  const firstLink = page.locator('#mobile-menu a').first();
  await expect(firstLink).toBeFocused();
  release();
  await expect(page.locator('main h1')).toBeVisible();
  await expect(firstLink).toBeFocused();
});

test('Arabic project results and unit availability agree with their counts', async ({ page }) => {
  await page.goto('/projects');
  const results = page.locator('h2[aria-live]');
  await expect(results).toHaveText('6 مشاريع مطابقة');
  await expect(page.getByText('6 وحدات متاحة', { exact: true })).toBeVisible();
  await expect(page.getByText('86 وحدة متاحة', { exact: true })).toBeVisible();
  await expect(page.getByText('لا توجد وحدات متاحة', { exact: true })).toBeVisible();
  await page.locator('#project-city').selectOption('المنطقة الشمالية');
  await expect(results).toHaveText('مشروعان مطابقان');
  await page.locator('#project-search').fill('الياسمين');
  await expect(results).toHaveText('مشروع واحد مطابق');
  await page.locator('#project-search').fill('الربوة');
  await expect(results).toHaveText('لا توجد نتائج');
  await page.goto('/projects/al-nour-towers');
  await expect(page.getByText('المتاح: 2 من 80')).toBeVisible();
});

test('keyboard menu, Arabic search, combined filters, reset, gallery and deep link', async ({ page }) => {
  await page.goto('/');
  const menu = page.locator('header button');
  await menu.click();
  await page.keyboard.press('Tab');
  await expect(page.locator('#mobile-menu a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.click();
  await page.locator('#mobile-menu a[href="/projects"]').click();
  await expect(page.locator('#mobile-menu')).toHaveCount(0);
  const search = page.locator('#project-search');
  await search.fill('اليَاسـمِين');
  await expect(page.locator('article')).toHaveCount(1);
  await page.locator('#project-type').selectOption('villas');
  await expect(page.getByText('لا توجد مشاريع مطابقة')).toBeVisible();
  await page.getByRole('button', { name: 'إعادة الضبط' }).first().click();
  await expect(page.locator('article')).toHaveCount(6);
  await page.locator('article a').first().click();
  await page.reload();
  await expect(page.locator('h1')).toContainText('الياسمين');
  await page.locator('button[aria-pressed]').nth(1).click();
  await expect(page.locator('main img').first()).toHaveAttribute('src', /living/);
});
for (const route of ['contact', 'membership'])
  test(route + ' validates and submits locally', async ({ page }) => {
    const posts: string[] = [];
    page.on('request', (req) => {
      if (req.method() === 'POST') posts.push(req.url());
    });
    await page.goto('/' + route);
    const send = page.locator('form button[type=submit]');
    await send.click();
    await expect(page.locator('form input').first()).toBeFocused();
    await page.locator('form input').first().fill('  اسم تجريبي  ');
    const email = page.locator('[name=email]');
    for (const bad of ['x..x@test.com', 'x@-test.com', 'invalid']) {
      await email.fill(bad);
      await email.blur();
      await expect(email).toHaveAttribute('aria-invalid', 'true');
    }
    await email.fill('demo@example.test');
    const phone = page.locator('[name=phone]');
    for (const bad of ['--------', '000000000', '+963123', '1234abcd', '+00000000000']) {
      await phone.fill(bad);
      await phone.blur();
      await expect(phone).toHaveAttribute('aria-invalid', 'true');
    }
    for (const valid of ['+44 20 7946 0958', '٠٩٤٤١٢٣٤٥٦', '+963944123456']) {
      await phone.fill(valid);
      await phone.blur();
      await expect(phone).not.toHaveAttribute('aria-invalid', 'true');
    }
    if (route === 'membership') {
      await page.locator('[name=nationalId]').fill('١٢٣٤٥٦٧٨٩٠١');
      await page.locator('[name=agree]').check();
    } else await page.locator('textarea').fill('رسالة اختبار للنموذج');
    for (const field of await page.locator('form select').all()) await field.selectOption({ index: 1 });
    await send.click();
    await expect(send).toBeDisabled();
    await expect(page.getByRole('status')).toContainText('لم تُحفظ أي بيانات');
    expect(posts).toEqual([]);
    expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  });
test('project data failure shows a retry action', async ({ page }) => {
  await page.route('**/src/services/api.ts*', (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      body: 'export const projectsApi={list:async()=>{throw Error("offline")}}',
    }),
  );
  await page.goto('/projects');
  await expect(page.getByRole('alert')).toContainText('تعذّر تحميل البيانات');
  await expect(page.getByRole('alert').getByRole('button')).toBeEnabled();
});
test('catalog links resolve to the right mock detail records', async ({ page }) => {
  for (const list of ['projects', 'news']) {
    await page.goto('/' + list);
    await expect(page.locator('article')).toHaveCount(6);
    const entries = await page
      .locator('article a')
      .evaluateAll((nodes) => nodes.map((a) => [a.getAttribute('href')!, a.textContent!]));
    for (const [url, title] of entries) {
      await page.goto(url);
      await expect(page.locator('h1')).toHaveText(title);
      await expect(page.locator('main img').first()).toBeVisible();
    }
  }
});
test('installment estimator and FAQ respond', async ({ page }) => {
  await page.goto('/payments');
  const payment = page.locator('[aria-live=polite] p').nth(1);
  const previous = await payment.innerText();
  await page.locator('[name=plan]').last().check();
  await expect(payment).not.toHaveText(previous);
  const faq = page.locator('main button[aria-expanded]').nth(1);
  await faq.click();
  await expect(faq).toHaveAttribute('aria-expanded', 'true');
});

test('unknown catalog paths stay on the site and render the missing record state', async ({ page }) => {
  for (const [path, title] of [
    ['projects', 'المشروع غير موجود'],
    ['news', 'الخبر غير موجود'],
  ]) {
    await page.goto('/' + path + '/unknown%2Frecord');
    await expect(page.locator('h1')).toHaveText(title);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await page.locator('main a').click();
    await expect(page).toHaveURL('/' + path);
  }
});
