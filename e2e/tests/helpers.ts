import { Page, expect, APIRequestContext } from '@playwright/test';
import * as allure from 'allure-js-commons';

export async function open(page: Page) {
  await page.goto('/');
  await expect(page.locator('h1.cv-h1')).toBeVisible();
}
export const langBtn = (p: Page) => p.locator('#cv-lang button');
export const themeBtn = (p: Page) => p.locator('#cv-theme button');
export const theme = (p: Page) => p.evaluate(() => document.documentElement.dataset.theme);
export const SECTIONS = ['impact', 'career', 'skills', 'tests', 'domain', 'projects', 'more'];
export const HISTORY_URL = 'https://raw.githubusercontent.com/mghazalde/cv-website/results/history.json';

export async function label(area: string) {
  await allure.epic('CV site regression suite');
  await allure.feature(area);
}
export async function history(request: APIRequestContext): Promise<any[]> {
  const res = await request.get(HISTORY_URL);
  expect(res.status(), 'history.json reachable').toBe(200);
  const j = await res.json();
  return Array.isArray(j) ? j : j.runs || j.history || [];
}

/** Click a section link the way a visitor does: the icon in the bar on desktop, the menu on a phone. */
export async function goTo(page: Page, id: string) {
  const icon = page.locator(`.cv-nav > a.cv-navic[href="#${id}"]`);
  if (await icon.isVisible()) { await icon.click(); return; }
  await page.locator('.cv-burger').click();
  await page.locator(`.cv-panel a[href="#${id}"]`).click();
}
