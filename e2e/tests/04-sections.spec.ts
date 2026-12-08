import { test, expect } from '@playwright/test';
import { open } from './helpers';
import * as allure from 'allure-js-commons';

test.describe('Interactive sections', () => {
  test.beforeEach(async ({ page }) => { await allure.epic('CV site'); await allure.feature('Interactive sections'); await open(page); });

  test('TC-IMP impact section shows the headline result and runs both suites', async ({ page }) => {
    await expect(page.locator('#impact h2')).toContainText('1,500');
    await page.getByRole('button', { name: 'Run both suites' }).click();
    await expect(page.locator('#impact svg[aria-label^="Runtime reduced"]')).toBeVisible();
    await expect(page.locator('#impact svg[aria-label^="Flaky-test"]')).toBeVisible();
  });

  test('TC-IMP pipeline card can be replayed', async ({ page }) => {
    await page.getByRole('button', { name: 'Replay pipeline' }).click();
    await expect(page.getByRole('button', { name: 'Replay pipeline' })).toBeVisible();
  });

  test('TC-CAR career Gantt shows 6 roles; selecting a role works', async ({ page }) => {
    const bars = page.locator('.cv-gbar');
    await expect(bars).toHaveCount(6);
    await bars.first().click();
    await expect(bars.first()).toHaveClass(/is-sel/);
    await expect(bars.last()).not.toHaveClass(/is-sel/);
    await expect(page.locator('#career .cv-stack')).toBeVisible();
  });

  test('TC-CAR role chips select the matching role', async ({ page }) => {
    const chips = page.locator('#career .cv-chip');
    await expect(chips).toHaveCount(6);
    await chips.nth(5).click();
    await expect(chips.nth(5)).toHaveClass(/is-on/);
    await expect(chips.nth(0)).not.toHaveClass(/is-on/);
  });

  test('TC-SKL skills render, filter by group and search', async ({ page }) => {
    const tags = page.locator('#skills .cv-tag');
    expect(await tags.count()).toBeGreaterThanOrEqual(30);
    await page.locator('#skills .cv-chip', { hasText: /^Performance and monitoring$/ }).click();
    await expect(tags.filter({ hasText: 'JMeter' })).toBeVisible();
    await expect(tags.filter({ hasText: 'Selenium' })).toHaveCount(0);
    await page.locator('#skills .cv-chip', { hasText: /^All$/ }).click();
    await page.getByLabel('Search skills').fill('playwright');
    await expect(tags.filter({ hasText: 'Playwright' })).toBeVisible();
    await expect(tags.filter({ hasText: 'Selenium' })).toHaveCount(0);
    await page.getByLabel('Search skills').fill('zzzz-no-match');
    await expect(tags).toHaveCount(0);
  });

  test('TC-SKL clicking a skill shows its CV evidence', async ({ page }) => {
    const before = await page.locator('#skills').innerText();
    await page.locator('#skills .cv-tag', { hasText: 'Playwright' }).first().click();
    await expect.poll(async () => (await page.locator('#skills').innerText()) !== before).toBeTruthy();
  });

  test('TC-DOM domain bubbles toggle on click', async ({ page }) => {
    const bubble = page.locator('.cv-bubble').first();
    await expect(bubble).toHaveAttribute('aria-pressed', 'false');
    await bubble.dispatchEvent('click');
    await expect(bubble).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.cv-bubble')).toHaveCount(11);
  });

  test('TC-PRJ projects expand one at a time', async ({ page }) => {
    const p = page.locator('.cv-proj');
    await expect(p).toHaveCount(8);
    await expect(p.nth(0)).toHaveAttribute('aria-expanded', 'true');
    await p.nth(1).click();
    await expect(p.nth(1)).toHaveAttribute('aria-expanded', 'true');
    await expect(p.nth(0)).toHaveAttribute('aria-expanded', 'false');
  });

  test('TC-CON contact section shows email, LinkedIn, GitHub and CV links', async ({ page }) => {
    const c = page.locator('#more');
    await expect(c.locator('a[href^="mailto:"]')).toBeVisible();
    await expect(c.locator('a[href*="linkedin.com/in/"]')).toBeVisible();
    await expect(c.locator('a[href="https://github.com/mghazalde"]')).toBeVisible();
    await expect(c.locator('a[href$="Mohamed_Ghazal_CV.pdf"]')).toBeVisible();
  });
});
