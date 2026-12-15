const { test, expect } = require('@playwright/test');

test('page loads with no script errors or missing files', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('MEPF systems');
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('every nav link lands on a section', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('a[href^="#"]').evaluateAll(as => [...new Set(as.map(a => a.getAttribute('href')))]);
  for (const h of hrefs) await expect(page.locator(h === '#top' ? 'main#top' : h)).toHaveCount(1);
});

test('project filter and preview work', async ({ page }) => {
  await page.goto('/');
  await page.click('[data-f="Completed"]');
  const tags = await page.locator('#plist .st').allTextContents();
  expect(new Set(tags)).toEqual(new Set(['Completed']));
  await page.locator('#plist button').nth(1).click();
  await expect(page.locator('#pv-name')).toHaveText(await page.locator('#plist button .nm').nth(1).evaluate(e => e.firstChild.textContent));
});

test('tower finishes building at the end of its section', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; const t = document.querySelector('.tower .track'); scrollTo(0, t.getBoundingClientRect().top + scrollY + t.offsetHeight - innerHeight); });
  await expect(page.locator('#done')).toHaveAttribute('opacity', '1');
});

test('every image has alt text and size', async ({ page }) => {
  await page.goto('/');
  const bad = await page.locator('img').evaluateAll(is => is.filter(i => !i.hasAttribute('alt') || !i.getAttribute('width')).map(i => i.src));
  expect(bad).toEqual([]);
});

test('quote form goes to the HOABI inbox', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#contact')).toContainText('hoabuilders@gmail.com');
  await expect(page.locator('#qform label')).toHaveCount(6);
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
