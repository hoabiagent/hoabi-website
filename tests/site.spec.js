const { test, expect } = require('@playwright/test');

test('page loads with no script errors or missing files', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('MEPF contractor for high-rises');
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('every nav link lands on a section', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('a[href^="#"]').evaluateAll(as => [...new Set(as.map(a => a.getAttribute('href')))]);
  for (const h of hrefs) await expect(page.locator(h === '#top' ? 'main#top' : h)).toHaveCount(1);
});

test('services list swaps the photo', async ({ page, isMobile }) => {
  await page.goto('/');
  const row = page.locator('#services li[data-peek-to="elec"]');
  if (isMobile) await row.tap(); else await row.hover();
  await expect(page.locator('#services img[data-peek-for="elec"]')).toBeVisible();
});

test('every image has alt text and size', async ({ page }) => {
  await page.goto('/');
  const bad = await page.locator('img').evaluateAll(is => is.filter(i => !i.hasAttribute('alt') || !i.getAttribute('width')).map(i => i.src));
  expect(bad).toEqual([]);
});

test('quote form goes to the HOABI inbox', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#quote form')).toHaveAttribute('action', 'mailto:hoabuilders@gmail.com');
  await expect(page.locator('#quote label')).toHaveCount(5);
});

test('no sideways scroll', async ({ page }) => {
  await page.goto('/');
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(over).toBeLessThanOrEqual(0);
});

test('full-page screenshot', async ({ page }, info) => {
  await page.goto('/');
  await page.screenshot({ path: `screenshots/${info.project.name}.png`, fullPage: true });
});
