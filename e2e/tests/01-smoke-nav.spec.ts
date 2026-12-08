import { test, expect } from '@playwright/test';
import { open } from './helpers';
import * as allure from 'allure-js-commons';

test.describe('Smoke and navigation', () => {
  test.beforeEach(async ({ page }) => { await allure.epic('CV site'); await allure.feature('Smoke and navigation'); await open(page); });

  test('TC-SMK page loads with title, hero and no console errors @smoke', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.reload();
    await expect(page).toHaveTitle(/Mohamed Ghazal/);
    await expect(page.locator('h1.cv-h1')).toContainText(/Mohamed\s*Ghazal/);
    expect(errors).toEqual([]);
  });

  for (const id of ['impact', 'career', 'skills', 'tests', 'domain', 'projects', 'more']) {
    test(`TC-NAV nav link #${id} scrolls to its section @smoke`, async ({ page }) => {
      await page.locator(`a[href="#${id}"]`).first().click();
      await expect(page.locator(`#${id}`)).toBeInViewport({ timeout: 10_000 });
    });
  }

  test('TC-NAV hero buttons reach impact, career and contact', async ({ page }) => {
    await page.locator('.cv-btn[href="#impact"]').click();
    await expect(page.locator('#impact')).toBeInViewport();
    await page.locator('.cv-btn[href="#career"]').click();
    await expect(page.locator('#career')).toBeInViewport();
    await page.locator('.cv-btn[href="#contact"]').click();
    await expect(page.locator('#contact')).toBeInViewport();
  });

  test('TC-NAV external links point to the right places', async ({ page }) => {
    await expect(page.locator('a[aria-label="LinkedIn profile"]').first()).toHaveAttribute('href', /^https:\/\/www\.linkedin\.com\/in\/mohamed-ghazal-/);
    await expect(page.locator('a[aria-label="GitHub profile"]').first()).toHaveAttribute('href', 'https://github.com/mghazalde');
    await expect(page.locator('a[aria-label="Send an email"]').first()).toHaveAttribute('href', /^mailto:.+@.+/);
  });
});
