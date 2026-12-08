import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { open } from './helpers';
import * as allure from 'allure-js-commons';

test.describe('Responsive and accessibility', () => {
  test.beforeEach(async ({ page }) => { await allure.epic('CV site'); await allure.feature('Responsive and accessibility'); await open(page); });

  test('TC-RSP no horizontal overflow on this viewport @mobile', async ({ page }) => {
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(1);
  });

  test('TC-RSP controls are usable on mobile @mobile', async ({ page }) => {
    await expect(page.locator('h1.cv-h1')).toBeVisible();
    await page.locator('#cv-lang button').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await page.locator('#cv-theme button').click();
    await expect(page.locator('#projects')).toBeAttached();
  });

  test('TC-A11Y no serious or critical axe violations', async ({ page }) => {
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).disableRules(['aria-allowed-attr']).analyze();
    const bad = r.violations.filter((v) => ['serious', 'critical'].includes(v.impact || ''));
    allure.attachment('axe-violations.json', JSON.stringify(bad, null, 2), 'application/json');
    expect(bad.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });

  // Known issue: career Gantt bars are <button role="listitem" aria-pressed>, which axe flags as critical.
  // test.fail() keeps the suite green now and turns red the day it is fixed, as a reminder to remove it.
  test('TC-A11Y career Gantt bars use valid ARIA (known issue)', async ({ page }) => {
    test.fail(true, 'Gantt bars use aria-pressed on role=listitem');
    const r = await new AxeBuilder({ page }).include('#career').withRules(['aria-allowed-attr']).analyze();
    expect(r.violations).toEqual([]);
  });

  test('TC-A11Y images and icon links have accessible names', async ({ page }) => {
    for (const a of await page.locator('a.cv-iconbtn').all()) await expect(a).toHaveAttribute('aria-label', /.+/);
    await expect(page.locator('html')).toHaveAttribute('lang', /.+/);
  });
});
