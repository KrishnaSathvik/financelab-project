import { test, expect, type Page } from '@playwright/test';

async function setField(page: Page, label: string, value: string) {
  const field = page.getByLabel(label, { exact: true }).first();
  await field.fill(value);
  await field.blur();
}

test('unknown calculator and guide URLs are real 404s, not the homepage', async ({ page }) => {
  for (const path of ['/calculators/salary', '/guides/not-a-guide']) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
    await expect(page).toHaveTitle(/Page not found/);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  }
});

test('loan payoff never-payoff state shows guidance, not a 100-year interest total', async ({ page }) => {
  await page.goto('/calculators/loan-payoff');
  await setField(page, 'Current loan balance', '25000');
  await setField(page, 'Interest rate', '8');
  await setField(page, 'Current monthly payment', '100');
  await setField(page, 'Extra monthly payment', '0');
  const product = page.locator('.calculator-product');
  await expect(product).toContainText('Pay more than $167 a month');
  await expect(product).toContainText('Keeps growing');
  await expect(product).not.toContainText(/\$\d{1,3},\d{3},\d{3}/);
  await expect(page.locator('.calculator-form')).toContainText('Less than the $167 of interest charged each month');
});

test('invalid mortgage input highlights the field with a plain reason', async ({ page }) => {
  await page.goto('/calculators/mortgage');
  const price = page.getByLabel('Home price', { exact: true });
  await price.fill('');
  await price.blur();
  await expect(price).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByLabel('Down payment', { exact: true })).toHaveValue('80,000');
  await expect(page.locator('.empty-results')).toContainText('Home price: Enter a number.');
  await setField(page, 'Home price', '9999999999999');
  await expect(price).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#home-price-message')).toHaveText('Must be 1,000,000,000,000 or less.');
  await expect(page.getByLabel('Down payment', { exact: true })).toHaveValue('1,999,999,999,999.80');
  const text = await page.locator('main').innerText();
  expect(text).not.toMatch(/homePrice|downPayment|finite number/);
});

test('share panel fits its content and Reset returns it to a clean state', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/calculators/mortgage');
  await page.getByText('Share', { exact: true }).click();
  const panel = page.locator('.share-popover');
  expect((await panel.boundingBox())!.width).toBeGreaterThanOrEqual(280);
  const title = panel.getByText('Share this calculation');
  expect((await title.boundingBox())!.height).toBeLessThan(30);
  await page.getByRole('button', { name: 'Copy link' }).click();
  await expect(panel.getByRole('status')).toHaveText('Link copied');
  await page.getByRole('button', { name: 'Reset to defaults' }).click();
  await expect(page.locator('details.share-action')).not.toHaveAttribute('open', '');
  await page.getByText('Share', { exact: true }).click();
  await expect(panel.getByRole('status')).toHaveText('');
});

test('switching salary and hourly modes keeps gross and take-home unchanged', async ({ page }) => {
  await page.goto('/calculators/salary-hourly');
  const summary = page.locator('.calculator-summary');
  // The two modes order their cards differently, so compare the figures themselves.
  const figures = async () => ((await summary.innerText()).match(/\$[\d,.]+/g) ?? []).sort();
  const before = await figures();
  expect(before).toEqual(expect.arrayContaining(['$75,000', '$36.06']));
  await page.getByText('Hourly → Salary').click();
  await expect(page.getByLabel('Hourly rate', { exact: true })).toHaveValue('36.06');
  expect(await figures()).toEqual(before);
  await page.getByText('Salary → Hourly').click();
  await expect(page.getByLabel('Annual salary', { exact: true })).toHaveValue('75,000');
  expect(await figures()).toEqual(before);
});

test('screen-reader text keeps its spaces', async ({ page }) => {
  await page.goto('/calculators/rent-vs-buy');
  const footer = await page.locator('footer').ariaSnapshot();
  expect(footer).toMatch(/© \d{4} MoneyBasis\./);
  const results = await page.locator('.calculator-summary').ariaSnapshot();
  expect(results).toMatch(/After \d+ years/);
  expect(results).not.toMatch(/Ahead\b.*Ahead/);
  await page.goto('/guides');
  expect(await page.locator('main').ariaSnapshot()).toMatch(/· \d+ min read/);
});

test('net worth defaults pair the home with a smaller mortgage', async ({ page }) => {
  await page.goto('/calculators/net-worth');
  await expect(page.locator('.calculator-summary')).toContainText('$160,000');
});
