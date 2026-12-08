import { Page, expect } from '@playwright/test';

export async function open(page: Page) {
  await page.goto('/');
  await expect(page.locator('h1.cv-h1')).toBeVisible();
}
export const langBtn = (p: Page) => p.locator('#cv-lang button');
export const themeBtn = (p: Page) => p.locator('#cv-theme button');
export const theme = (p: Page) => p.evaluate(() => document.documentElement.dataset.theme);
