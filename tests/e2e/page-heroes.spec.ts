import { test, expect } from '@playwright/test';

for (const route of ['/', '/guides', '/how-it-works', '/about']) {
  test(`${route} has the shared responsive hero`, async ({ page }) => {
    await page.goto(route);
    const hero = page.locator('[data-page-hero]');
    const textOnly = route === '/about';
    await expect(hero).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    if (textOnly) await expect(hero.getByRole('img')).toHaveCount(0);
    else await expect(hero.getByRole('img')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toHaveCount(0);
    const name = route.slice(1) || 'home';
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 1000 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      if (width !== 390) await hero.screenshot({ path: `output/playwright/shared-hero-${name}-${width}.png`, style: 'header.sticky { visibility: hidden; }' });
    }
    await expect(page.getByRole('button', { name: /menu/i })).toHaveCount(0);
    const header = page.locator('header');
    for (const label of ['Guides', 'How it works']) await expect(header.getByRole('link', { name: label, exact: true })).toBeVisible();
    await header.getByRole('button', { name: 'Switch to dark mode' }).click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    if (textOnly) await expect(hero.getByRole('img')).toHaveCount(0);
    else await expect(hero.getByRole('img')).toBeVisible();
    if (route === '/about') await hero.screenshot({ path: 'output/playwright/shared-hero-about-dark.png', style: 'header.sticky { visibility: hidden; }' });
  });
}

test('navigating to another page opens at the top instead of scrolling from the previous position', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 800 });
  await page.goto('/guides/apr-vs-apy');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.locator('footer').scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(400);
  await page.getByRole('navigation', { name: 'Footer' }).getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(8);
});


test('header shows Guides, How it works and theme at every width without a menu', async ({ page }) => {
  await page.goto('/');
  const header = page.locator('header');
  for (const width of [320, 360, 375, 390, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(page.getByRole('button', { name: /menu/i })).toHaveCount(0);
    const boxes = [];
    for (const target of [header.getByRole('link', { name: 'Guides', exact: true }), header.getByRole('link', { name: 'How it works', exact: true }), header.getByRole('button', { name: /Switch to/ })]) {
      await expect(target).toBeVisible();
      boxes.push((await target.boundingBox())!);
    }
    expect(boxes[0].x + boxes[0].width).toBeLessThanOrEqual(boxes[1].x);
    expect(boxes[1].x + boxes[1].width).toBeLessThanOrEqual(boxes[2].x);
    expect(boxes[2].x + boxes[2].width).toBeLessThanOrEqual(width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
});
