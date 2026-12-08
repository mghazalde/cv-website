import { test, expect } from '@playwright/test';
import { open, langBtn } from './helpers';
import * as allure from 'allure-js-commons';

test.describe('CV downloads', () => {
  test.beforeEach(async ({ page }) => { await allure.epic('CV site'); await allure.feature('CV downloads'); await open(page); });

  for (const [name, path] of [['EN', '/Mohamed_Ghazal_CV.pdf'], ['DE', '/Mohamed_Ghazal_CV_DE.pdf']]) {
    test(`TC-PDF ${name} CV file is served as a real PDF @smoke`, async ({ request }) => {
      const res = await request.get(path);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toContain('pdf');
      expect((await res.body()).subarray(0, 4).toString()).toBe('%PDF');
    });
  }

  test('TC-PDF hero button links to the EN CV, DE switch links to the DE CV', async ({ page }) => {
    await expect(page.locator('a.cv-btn[href$="Mohamed_Ghazal_CV.pdf"]')).toBeVisible();
    await langBtn(page).click();
    await expect(page.locator('a.cv-btn[href$="Mohamed_Ghazal_CV_DE.pdf"]')).toBeVisible();
  });
});
