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
      if (['domain', 'projects', 'more'].includes(id)) {
        await page.locator('.cv-more > button').click();
        await page.locator(`.cv-more-menu a[href="#${id}"]`).click();
      } else {
        await page.locator(`.cv-nav > a[href="#${id}"]`).click();
      }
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

  test('TC-NAV toggle buttons are icon-only and reflect the current state', async ({ page }) => {
    const lang = page.locator('#cv-lang button'), thm = page.locator('#cv-theme button');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(thm).toHaveAttribute('aria-label', /Dark mode on/);
    await expect(thm.locator('svg')).toBeVisible();
    // no visible words: the text is visually hidden (font-size 0 / clipped)
    expect(await lang.evaluate((e) => getComputedStyle(e).fontSize)).toBe('0px');
    expect((await thm.locator('span').boundingBox())!.width).toBeLessThanOrEqual(1);
    await thm.click();
    await expect(thm).toHaveAttribute('aria-label', /Light mode on/);
    await lang.click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(lang).toHaveAttribute('lang', 'en');
  });

  test('TC-NAV bar stays visible while scrolling', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    const nav = page.locator('.cv-nav');
    await expect(nav).toBeInViewport({ ratio: 1 });
    expect((await nav.boundingBox())!.y).toBeLessThanOrEqual(1);
    await expect(page.locator('#cv-lang button')).toBeInViewport();
    await expect(page.locator('#cv-theme button')).toBeInViewport();
  });

  test('TC-NAV active section is highlighted while scrolling', async ({ page }) => {
    await page.evaluate(() => document.getElementById('skills')!.scrollIntoView());
    await expect(page.locator('.cv-nav > a[href="#skills"]')).toHaveAttribute('aria-current', 'true');
    await expect(page.locator('.cv-nav > a[aria-current="true"]')).toHaveCount(1);
    await page.evaluate(() => document.getElementById('projects')!.scrollIntoView());
    await expect(page.locator('.cv-more > button')).toHaveAttribute('data-active', 'true');
  });

  test('TC-NAV More menu holds Domain, Projects and Credentials and closes on Escape', async ({ page }) => {
    await page.locator('.cv-more > button').click();
    await expect(page.locator('.cv-more-menu a')).toHaveCount(3);
    await page.keyboard.press('Escape');
    await expect(page.locator('.cv-more-menu')).toBeHidden();
  });

  test('TC-NAV Contact and Download CV stay visible in the bar', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 2500));
    await expect(page.locator('.cv-cta-cv')).toBeVisible();
    await expect(page.locator('.cv-cta-cv')).toHaveAttribute('href', /Mohamed_Ghazal_CV\.pdf$/);
    await expect(page.locator('.cv-cta-contact')).toBeVisible();
    await page.locator('.cv-cta-contact').click();
    await expect(page.locator('#contact')).toBeInViewport();
  });

  test('TC-NAV mobile hamburger opens the full menu @mobile', async ({ page }) => {
    test.skip(!page.viewportSize() || page.viewportSize()!.width > 760, 'mobile only');
    await expect(page.locator('.cv-burger')).toBeVisible();
    await page.locator('.cv-burger').click();
    await expect(page.locator('.cv-panel a')).toHaveCount(8);
    await page.locator('.cv-panel a[href="#projects"]').click();
    await expect(page.locator('#projects')).toBeInViewport();
    await expect(page.locator('.cv-panel')).toBeHidden();
  });
});
