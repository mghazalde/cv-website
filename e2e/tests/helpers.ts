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

/** Click a section link the way a visitor does: in the bar, or under More when it is folded away. */
export async function goTo(page: Page, id: string) {
  const direct = page.locator(`.cv-nav > a[href="#${id}"]`);
  if (await direct.isVisible()) { await direct.click(); return; }
  const more = page.locator('.cv-more-menu a[href="#' + id + '"]');
  if (await page.locator('.cv-more > button').isVisible()) {
    await page.locator('.cv-more > button').click();
    await more.click();
    return;
  }
  await page.locator('.cv-burger').click();
  await page.locator(`.cv-panel a[href="#${id}"]`).click();
}
