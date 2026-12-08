import { test, expect } from '@playwright/test';
import { open } from './helpers';
import * as allure from 'allure-js-commons';

test.describe('Live test and Performance panel', () => {
  test.beforeEach(async ({ page }) => { await allure.epic('CV site'); await allure.feature('Live test and Performance'); await open(page); });

  test('TC-LIV the Live test runs all checks and they pass @smoke', async ({ page }) => {
    const term = page.locator('#tests .cv-term');
    await expect(term).toContainText('cvtest run --all');
    await page.locator('#tests .cv-runbtn').click();
    await expect(term).toContainText('cvtest check no-overflow', { timeout: 20_000 });
    await expect.poll(async () => ((await term.innerText()).match(/✓/g) || []).length, { timeout: 20_000 }).toBeGreaterThanOrEqual(10);
    expect(await term.innerText()).not.toMatch(/✗|✕|FAIL/);
  });

  test('TC-PRF performance section has charts and a GitHub run link', async ({ page }) => {
    const perf = page.locator('#perf');
    await expect(perf.locator('h2')).toContainText('JMeter');
    const link = perf.locator('a.cv-lnk');
    if (await link.count()) {
      await expect(link).toHaveAttribute('href', /^https:\/\/github\.com\/mghazalde\/cv-website\/actions\/runs\/\d+/);
      await expect(perf.locator('svg[aria-label="Response time per run (ms)"]')).toBeVisible();
    }
  });
});
