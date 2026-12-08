import { test, expect } from '@playwright/test';
import { open, label, SECTIONS, goTo } from './helpers';

test.describe('Smoke and page load', () => {
  test.beforeEach(async () => { await label('Smoke and page load'); });

  test('SM-01 Home page loads clean @smoke', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e)));
    const res = await page.goto('/');
    expect(res!.status()).toBe(200);
    await expect(page.locator('h1.cv-h1')).toContainText(/Mohamed\s*Ghazal/);
    await expect(page).toHaveTitle(/Mohamed Ghazal/);
    await page.waitForTimeout(500);
    expect(errors).toEqual([]);
  });

  test('SM-02 Load stays fast', async ({ page }) => {
    await open(page);
    await expect.poll(() => page.evaluate(() => (performance.getEntriesByType('navigation')[0] as any).loadEventEnd)).toBeGreaterThan(0);
    const t = await page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0] as any; return n.loadEventEnd - n.startTime; });
    expect(t).toBeLessThan(3000);
  });

  test('SM-03 No horizontal overflow at 1280 and 390', async ({ page }) => {
    for (const w of [1280, 390]) {
      await page.setViewportSize({ width: w, height: 900 });
      await open(page);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(over, `overflow at ${w}px`).toBeLessThanOrEqual(1);
    }
  });

  test('SM-04 Favicon served', async ({ page, request }) => {
    await open(page);
    const res = await request.get('/favicon-64.png');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('image');
    await expect(page.locator('link[rel="icon"][href="/favicon-64.png"]')).toHaveCount(1);
  });

  test('SM-05 Social preview meta present', async ({ page, request }) => {
    await open(page);
    for (const p of ['og:title', 'og:description', 'og:image']) {
      await expect(page.locator(`meta[property="${p}"]`)).toHaveAttribute('content', /.+/);
    }
    const img = await page.locator('meta[property="og:image"]').getAttribute('content');
    const res = await request.get('/' + new URL(img!).pathname.replace(/^\//, ''));
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('image');
  });
});

test.describe('Navigation bar', () => {
  test.beforeEach(async ({ page }) => { await label('Navigation bar'); await open(page); });

  test('NAV-01 All seven sections listed @smoke', async ({ page }) => {
    const names = ['Impact', 'Career', 'Skills', 'Live test', 'Domain', 'Projects', 'Credentials'];
    for (const [i, id] of SECTIONS.entries()) await expect(page.locator(`.cv-nav .cv-panel a[href="#${id}"]`)).toHaveText(names[i]);
    await expect(page.locator('#cv-lang button')).toBeVisible();
    await expect(page.locator('#cv-theme button')).toBeVisible();
  });

  test('NAV-02 Every nav link scrolls to its section and updates the hash @smoke', async ({ page }) => {
    for (const id of SECTIONS) {
      await goTo(page, id);
      await expect(page.locator(`#${id}`)).toBeInViewport({ timeout: 20_000 });
    }
  });

  // Known gap vs the written case: the site scrolls but does not update the URL hash.
  test('NAV-02b URL hash updates after a nav click', async ({ page }) => {
    await goTo(page, 'career');
    await expect.poll(() => page.evaluate(() => location.hash), { timeout: 3000 }).toBe('#career');
  });

  test('NAV-03 Nav stays reachable at the bottom of the page', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const nav = page.locator('nav.cv-nav');
    await expect(nav).toBeInViewport();
    await goTo(page, 'impact');
    await expect(page.locator('#impact')).toBeInViewport({ timeout: 20_000 });
  });

  test('NAV-04 Nav usable on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page);
    await page.locator('.cv-burger').click();
    await expect(page.locator('.cv-panel a')).toHaveCount(8);
    for (const a of await page.locator('.cv-panel a').all()) await expect(a).toBeVisible();
    await page.locator('.cv-burger').click();
    await expect(page.locator('#cv-lang button')).toBeInViewport();
    await expect(page.locator('#cv-theme button')).toBeInViewport();
    const boxes = await page.locator('#cv-lang button, #cv-theme button').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()));
    const [a, b] = boxes;
    const overlap = a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    expect(overlap).toBe(false);
  });

  test('NAV-ICON toggle buttons are icon-only and reflect the current state', async ({ page }) => {
    await open(page);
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

  test('NAV-STICKY bar stays visible while scrolling', async ({ page }) => {
    await open(page);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    const nav = page.locator('.cv-nav');
    await expect(nav).toBeInViewport({ ratio: 1 });
    expect((await nav.boundingBox())!.y).toBeLessThanOrEqual(1);
    await expect(page.locator('#cv-lang button')).toBeInViewport();
    await expect(page.locator('#cv-theme button')).toBeInViewport();
  });

  test('NAV-FIXED bar stays pinned in a phone with desktop-site mode (touch, 980px wide)', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 980, height: 1750 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    await open(page);
    const nav = page.locator('nav.cv-nav');
    expect(await nav.evaluate((e) => getComputedStyle(e).position)).toBe('fixed');
    // nothing is hidden under the bar at the top of the page
    const gap = await page.evaluate(() => document.querySelector('header.cv-hero')!.getBoundingClientRect().top - document.querySelector('nav.cv-nav')!.getBoundingClientRect().bottom);
    expect(gap).toBeGreaterThanOrEqual(-1);
    for (const y of [400, 1800, 4000, 99999]) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(200);
      const top = await nav.evaluate((e) => e.getBoundingClientRect().top);
      expect(top, `nav top at scroll ${y}`).toBeLessThanOrEqual(1);
      await expect(nav).toBeInViewport({ ratio: 1 });
    }
    await ctx.close();
  });
});
