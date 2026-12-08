import { test, expect } from '@playwright/test';
import { open, langBtn, themeBtn, theme } from './helpers';
import * as allure from 'allure-js-commons';

test.describe('Language and theme', () => {
  test.beforeEach(async ({ page }) => { await allure.epic('CV site'); await allure.feature('Language and theme'); await open(page); });

  test('TC-LNG default is English with the UK flag button @smoke', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(langBtn(page)).toHaveAttribute('lang', 'de');
  });

  test('TC-LNG switching to DE translates the page, CV link and persists', async ({ page }) => {
    await langBtn(page).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(langBtn(page)).toHaveAttribute('lang', 'en');
    await expect(page.locator('.cv-btn').first()).toHaveText('Ergebnisse ansehen');
    await expect(page.locator('a[href$="Mohamed_Ghazal_CV_DE.pdf"]').first()).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('cvlang'))).toBe('de');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  });

  test('TC-LNG switching back to EN restores English CV link', async ({ page }) => {
    await langBtn(page).click();
    await langBtn(page).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('a[href$="/Mohamed_Ghazal_CV.pdf"]').first()).toBeVisible();
  });

  test('TC-THM theme toggles light and dark and persists @smoke', async ({ page }) => {
    const start = await theme(page);
    await themeBtn(page).click();
    const next = await theme(page);
    expect(next).not.toBe(start);
    expect(['light', 'dark']).toContain(next);
    expect(await page.evaluate(() => localStorage.getItem('cvtheme'))).toBe(next);
    await page.reload();
    await expect.poll(() => theme(page)).toBe(next);
    await themeBtn(page).click();
    expect(await theme(page)).toBe(start);
  });
});
