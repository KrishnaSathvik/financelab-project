import { test, expect } from '@playwright/test';

const screenshot = (name: string) => `output/playwright/trust-pages-v1/${name}`;
const hideHeader = 'header.sticky { visibility: hidden; }';

test('about combines who we are, privacy and the disclaimer on one page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/about');
  await expect(page.locator('[data-content-section]')).toHaveCount(3);
  for (const name of ['See what drives the number', 'Open math', 'Private by default']) await expect(page.getByRole('heading', { name })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Privacy', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Not financial advice', exact: true })).toBeVisible();
  await expect(page.getByText('Google Analytics 4', { exact: false })).toBeVisible();
  await expect(page.getByText('Include my current inputs', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explore calculators →' })).toHaveAttribute('href', '/calculators');
  await expect(page.getByRole('link', { name: 'How it works →' })).toHaveAttribute('href', '/how-it-works');
  expect(await page.locator('.principle-card').evaluateAll((nodes) => new Set(nodes.map((node) => Math.round(node.getBoundingClientRect().x))).size)).toBe(3);
  await page.screenshot({ path: screenshot('about-desktop.png'), fullPage: true, style: hideHeader });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.locator('.principle-card').evaluateAll((nodes) => new Set(nodes.map((node) => Math.round(node.getBoundingClientRect().x))).size)).toBe(1);
  await page.screenshot({ path: screenshot('about-mobile.png'), fullPage: true, style: hideHeader });
});

test('saved data can be cleared from the privacy section', async ({ page }) => {
  await page.goto('/about#privacy');
  await page.evaluate(() => { localStorage.setItem('moneybasis:networth', '{}'); localStorage.setItem('theme', 'light'); });
  await page.getByRole('button', { name: 'Clear saved data', exact: true }).click();
  await expect(page.getByRole('alertdialog', { name: 'Clear saved MoneyBasis data?' })).toBeVisible();
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  await page.getByRole('button', { name: 'Clear saved data', exact: true }).click();
  await page.getByRole('button', { name: 'Clear data', exact: true }).click();
  await expect(page.getByRole('status')).toHaveText('Saved data cleared');
  expect(await page.evaluate(() => localStorage.getItem('moneybasis:networth'))).toBeNull();
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');
});

test('old footer pages redirect to their new homes', async ({ page }) => {
  for (const [from, to] of [['/privacy', '/about#privacy'], ['/disclaimer', '/about#disclaimer'], ['/sources', '/how-it-works']]) {
    await page.goto(from);
    await expect(page).toHaveURL(new RegExp(`${to.replace('#', '#?')}$`));
  }
  await page.goto('/disclaimer');
  await expect(page.locator('#disclaimer')).toBeInViewport();
});

test('footer links point at the combined page', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('navigation', { name: 'Footer', exact: true });
  await expect(footer.getByRole('link')).toHaveText(['About', 'Privacy', 'Disclaimer']);
  for (const [label, href] of [['About', '/about'], ['Privacy', '/about#privacy'], ['Disclaimer', '/about#disclaimer']]) await expect(footer.getByRole('link', { name: label, exact: true })).toHaveAttribute('href', href);
});

test('about holds dark-mode surfaces', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/about');
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.screenshot({ path: screenshot('dark-mode-about.png'), fullPage: true, style: hideHeader });
});

for (const width of [1440, 1280, 1024, 768, 430, 390, 375]) {
  test(`about does not overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/about');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}
