import { test, expect } from '@playwright/test';
import { open, label, SECTIONS, goTo, langBtn } from './helpers';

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

  test('SM-04 Favicon set served (MG icon: svg, png, apple touch)', async ({ page, request }) => {
    await open(page);
    for (const [path, type] of [['/favicon.svg', 'svg'], ['/favicon-32.png', 'png'], ['/favicon-64.png', 'png'], ['/apple-touch-icon.png', 'png']]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
      expect(res.headers()['content-type'], path).toContain(type);
    }
    await expect(page.locator('link[rel="icon"][href^="/favicon.svg"]')).toHaveCount(1);
    await expect(page.locator('link[rel="icon"][href^="/favicon-64.png"]')).toHaveCount(1);
    await expect(page.locator('link[rel="apple-touch-icon"][href^="/apple-touch-icon.png"]')).toHaveCount(1);
    const svg = await (await request.get('/favicon.svg')).text();
    expect(svg).toContain('#60a5fa');
    expect(svg).not.toContain('#ff');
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
    const body = await res.body();
    expect(body.readUInt32BE(16)).toBe(1200);
    expect(body.readUInt32BE(20)).toBe(630);
    expect(img).toContain('og-mg.png');
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', img!);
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

  test('NAV-ICONS desktop nav is icons with tooltips, no More menu, no Contact or Download buttons', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await open(page);
    const names = ['Impact', 'Career', 'Skills', 'Live test', 'Domain', 'Projects', 'Credentials', 'Contact'];
    const icons = page.locator('.cv-nav > a.cv-navic');
    await expect(icons).toHaveCount(8);
    for (const [i, n] of names.entries()) {
      const a = icons.nth(i);
      await expect(a).toBeVisible();
      await expect(a).toHaveAttribute('aria-label', n);
      await expect(a).toHaveAttribute('data-tip', n);
      await expect(a.locator('svg')).toBeVisible();
      expect(((await a.innerText()) || '').trim()).toBe('');
    }
    await expect(page.locator('.cv-more')).toBeHidden();
    await expect(page.locator('.cv-nav .cv-cta-cv, .cv-nav .cv-cta-contact')).toHaveCount(0);
    await icons.nth(3).hover();
    await expect.poll(() => icons.nth(3).evaluate((e) => getComputedStyle(e, '::after').opacity)).toBe('1');
    await expect(icons.nth(3)).toHaveCSS('background-image', /gradient/);
  });

  test('NAV-ALIGN header content lines up with the page content, language and theme end at the right edge', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await open(page);
    await expect(page.locator('nav.cv-nav2')).toBeAttached();
    const r = await page.evaluate(() => {
      const left = document.querySelector('.cv-navic[data-id=impact] svg')!.getBoundingClientRect().left;
      const right = document.querySelector('#cv-theme button svg')!.getBoundingClientRect().right;
      const h = document.querySelector('.cv-herogrid')!.getBoundingClientRect();
      return { left, right, hl: h.left, hr: h.right };
    });
    expect(Math.abs(r.left - r.hl)).toBeLessThanOrEqual(12);
    expect(Math.abs(r.right - r.hr)).toBeLessThanOrEqual(12);
  });

  test('NAV-NOBORDER icon buttons have no blue border', async ({ page }) => {
    await open(page);
    for (const sel of ['#cv-lang', '#cv-lang button', '#cv-theme', '#cv-theme button', '.cv-navic']) {
      const w = await page.locator(sel).first().evaluate((e) => parseFloat(getComputedStyle(e).borderTopWidth));
      expect(w, sel).toBe(0);
    }
  });

  test('FAB-DL floating download button bottom right with tooltip', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await open(page);
    const fab = page.locator('a.cv-fab-dl');
    await expect(fab).toBeVisible();
    await expect(fab).toHaveAttribute('aria-label', 'Download CV (PDF)');
    await expect(fab).toHaveAttribute('data-tip', 'Download CV (PDF)');
    const b = (await fab.boundingBox())!;
    expect(b.x + b.width).toBeGreaterThan(1280 - 40);
    expect(b.y + b.height).toBeGreaterThan(800 - 40);
    await fab.hover();
    await expect.poll(() => fab.evaluate((e) => getComputedStyle(e, '::after').opacity)).toBe('1');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(fab).toBeInViewport();
    await langBtn(page).click();
    await expect(fab).toHaveAttribute('href', '/Mohamed_Ghazal_CV_DE.pdf');
    await expect(fab).toHaveAttribute('data-tip', /Lebenslauf/);
  });

  test('NAV-MOB On the phone, language and theme sit at the right edge, menu at the left', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await open(page);
    await expect(page.locator('.cv-burger')).toBeVisible();
    await expect(page.locator('#cv-theme button')).toBeVisible();
    const r = await page.evaluate(() => {
      const b = (s: string) => document.querySelector(s)!.getBoundingClientRect();
      return { burger: b('.cv-burger'), lang: b('#cv-lang button'), theme: b('#cv-theme button') };
    });
    expect(r.burger.left).toBeLessThan(24);
    expect(390 - r.theme.right).toBeLessThan(20);
    expect(r.lang.right).toBeLessThanOrEqual(r.theme.left + 1);
    expect(r.lang.left).toBeGreaterThan(r.burger.right + 60);
  });

  test('MOT-01 Scroll progress line grows with the page', async ({ page }) => {
    await open(page);
    await expect(page.locator('nav.cv-nav2')).toBeAttached();
    const bar = page.locator('#cv-progress');
    await expect(bar).toBeAttached();
    const scale = () => bar.evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).a);
    expect(await scale()).toBeLessThan(0.05);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect.poll(scale).toBeGreaterThan(0.95);
  });

  test('MOT-02 Hero entrance ends fully visible, and is off with reduced motion', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const rp = await ctx.newPage();
    await open(rp);
    expect(await rp.locator('h1.cv-h1').evaluate((e) => getComputedStyle(e).animationName)).toBe('none');
    await ctx.close();
    const ctx2 = await browser.newContext({ reducedMotion: 'no-preference' });
    const p2 = await ctx2.newPage();
    await open(p2);
    await p2.waitForTimeout(1600);
    for (const sel of ['h1.cv-h1', '.cv-herogrid .cv-pipe']) expect(await p2.locator(sel).evaluate((e) => getComputedStyle(e).opacity), sel).toBe('1');
    await ctx2.close();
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
