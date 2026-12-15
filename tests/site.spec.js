const { test, expect } = require('@playwright/test');

test('page loads with no script errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Integrated engineering');
  expect(errors).toEqual([]);
});

test('project filter shows only ongoing projects', async ({ page }) => {
  await page.goto('/');
  await page.click('#f-ongoing');
  const tags = await page.locator('#plist .st').allTextContents();
  expect(tags.length).toBeGreaterThan(0);
  expect(new Set(tags)).toEqual(new Set(['Ongoing']));
});

test('tower finishes building at the end of its section', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    const t = document.querySelector('.build .track');
    scrollTo(0, t.offsetTop + t.offsetHeight - innerHeight);
  });
  await expect(page.locator('#done')).toHaveAttribute('opacity', '1');
});

test('before-and-after slider moves', async ({ page }) => {
  await page.goto('/');
  await page.locator('#ba-range').fill('20');
  await expect(page.locator('#ba')).toHaveAttribute('style', /--x: ?20%/);
});

test('contact form points to the HOABI inbox', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#contact')).toContainText('hoabuilders@gmail.com');
});

test('full-page screenshot', async ({ page }, info) => {
  await page.goto('/');
  await page.screenshot({ path: `screenshots/${info.project.name}.png`, fullPage: true });
});
