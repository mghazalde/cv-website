import { test, expect } from '@playwright/test';
import { open, label, langBtn, themeBtn, theme } from './helpers';

const bodyText = (p: any) => p.evaluate(() => ['nav.cv-nav', '.cv-cta', '#impact h2', '#career', '#skills', '#tests', '#domain', '#projects', '#more'].map((s) => document.querySelector(s)!.textContent!.replace(/\s+/g, ' ')).join('|').replace(/T \+ \d+ min/, ''));

test.describe('Language toggle (EN/DE)', () => {
  test.beforeEach(async ({ page }) => { await label('Language toggle (EN/DE)'); await open(page); });

  test('LANG-01 Default is English @smoke', async ({ page }) => {
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(langBtn(page)).toHaveText('EN');
    await expect(page.locator('.cv-btn').first()).toHaveText('See the impact');
  });

  test('LANG-02 Switch to German', async ({ page }) => {
    await langBtn(page).click();
    await expect(langBtn(page)).toHaveText('DE');
    await expect(page.locator('.cv-btn').first()).toHaveText('Ergebnisse ansehen');
    await expect(page.locator('#skills h2')).toHaveText('Skills, gruppiert nach der Art der Arbeit');
    await expect(page.locator('nav.cv-nav a[href="#projects"]').first()).not.toHaveText('Projects');
    await expect(page.locator('#skills input')).not.toHaveAttribute('placeholder', /Search/);
    await expect(page.locator('#skills input')).toHaveAttribute('aria-label', /.+/);
    await expect(page.locator('#skills input')).not.toHaveAttribute('aria-label', 'Search skills');
  });

  test('LANG-03 Document language updates', async ({ page }) => {
    await langBtn(page).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(page).toHaveTitle(/Mohamed Ghazal/);
  });

  test('LANG-04 CV download switches to the German PDF and back', async ({ page }) => {
    const btns = page.locator('a[download]');
    expect(await btns.count()).toBeGreaterThanOrEqual(2);
    await langBtn(page).click();
    for (const a of await btns.all()) await expect(a).toHaveAttribute('href', '/Mohamed_Ghazal_CV_DE.pdf');
    await langBtn(page).click();
    for (const a of await btns.all()) await expect(a).toHaveAttribute('href', '/Mohamed_Ghazal_CV.pdf');
  });

  test('LANG-05 Language choice persists', async ({ page }) => {
    await langBtn(page).click();
    expect(await page.evaluate(() => localStorage.getItem('cvlang'))).toBe('de');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(langBtn(page)).toHaveText('DE');
  });

  test('LANG-06 Switch back restores English exactly', async ({ page }) => {
    await expect(page.locator('nav.cv-nav2')).toBeAttached(); // nav script finished building
    await expect(page.locator('#tests .cv-specnote')).toBeVisible(); // specs.json loaded, so the text is stable
    await expect(langBtn(page)).toHaveText('EN');
    const before = await bodyText(page);
    await langBtn(page).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await langBtn(page).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    expect(await bodyText(page)).toBe(before);
  });

  test('LANG-08 Language hint is written in the language you would switch to', async ({ page }) => {
    await expect(langBtn(page)).toHaveAttribute('data-tip', 'Sprache: Englisch (zu Deutsch wechseln)');
    await langBtn(page).click();
    await expect(langBtn(page)).toHaveAttribute('data-tip', 'Language: German (switch to English)');
    await langBtn(page).click();
    await expect(langBtn(page)).toHaveAttribute('data-tip', 'Sprache: Englisch (zu Deutsch wechseln)');
  });

  test('LANG-07 Performance section is localized', async ({ page }) => {
    await langBtn(page).click();
    const perf = page.locator('#perf');
    await expect(perf).toContainText('Lasttest-Ergebnisse');
    await expect(perf).toContainText('Durchschnitt');
    await expect(perf).toContainText('Antwortzeit pro Lauf');
    await expect(perf).not.toContainText('Load test results');
  });
});

test.describe('Theme toggle (light/dark)', () => {
  test.beforeEach(async ({ page }) => { await label('Theme toggle (light/dark)'); await open(page); });

  test('THEME-01 Dark system setting gives the dark theme', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'dark' });
    const p = await ctx.newPage();
    await open(p);
    expect(await theme(p)).toBe('dark');
    await expect(themeBtn(p)).toHaveText('Dark');
    await ctx.close();
  });

  test('THEME-05 Light system setting gives the light theme with no wrong-theme first paint', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'light' });
    const p = await ctx.newPage();
    await p.addInitScript(() => {
      (window as any).__seen = [];
      new MutationObserver(() => (window as any).__seen.push(document.documentElement.dataset.theme))
        .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    });
    await open(p);
    expect(await theme(p)).toBe('light');
    await expect(themeBtn(p)).toHaveText('Light');
    expect(await p.evaluate(() => (window as any).__seen)).not.toContain('dark');
    await ctx.close();
  });

  test('THEME-06 Follows live system changes until the user toggles, then keeps the choice', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'dark' });
    const p = await ctx.newPage();
    await open(p);
    expect(await theme(p)).toBe('dark');
    await p.emulateMedia({ colorScheme: 'light' });
    await expect.poll(() => theme(p)).toBe('light');
    await p.emulateMedia({ colorScheme: 'dark' });
    await expect.poll(() => theme(p)).toBe('dark');
    await themeBtn(p).click();
    expect(await theme(p)).toBe('light');
    await p.emulateMedia({ colorScheme: 'dark' });
    await p.emulateMedia({ colorScheme: 'light' });
    await p.emulateMedia({ colorScheme: 'dark' });
    await p.waitForTimeout(300);
    expect(await theme(p)).toBe('light');
    await p.reload();
    await expect.poll(() => theme(p)).toBe('light');
    await ctx.close();
  });

  test('THEME-02 Switch to light and back @smoke', async ({ page }) => {
    await themeBtn(page).click();
    expect(await theme(page)).toBe('light');
    await expect(themeBtn(page)).toHaveText('Light');
    await themeBtn(page).click();
    expect(await theme(page)).toBe('dark');
    await expect(themeBtn(page)).toHaveText('Dark');
  });

  test('THEME-03 Theme choice persists', async ({ page }) => {
    await themeBtn(page).click();
    expect(await page.evaluate(() => localStorage.getItem('cvtheme'))).toBe('light');
    await page.reload();
    await expect.poll(() => theme(page)).toBe('light');
  });

  test('THEME-04 Button label follows the language', async ({ page }) => {
    await langBtn(page).click();
    await expect(themeBtn(page)).toHaveText('Dunkel');
    await themeBtn(page).click();
    await expect(themeBtn(page)).toHaveText('Hell');
  });

  test('THEME-05 Charts and cards readable in both themes', async ({ page }) => {
    const AxeBuilder = (await import('@axe-core/playwright')).default;
    for (const t of ['dark', 'light']) {
      if ((await theme(page)) !== t) await themeBtn(page).click();
      await page.locator('#perf').scrollIntoViewIfNeeded();
      await page.waitForTimeout(1200); // let reveal fades finish before measuring contrast
      // Reveal fades can still be running right after a scroll, so poll until the page settles.
      await expect.poll(async () => {
        const r = await new AxeBuilder({ page }).include('#perf').include('#career').withRules(['color-contrast']).analyze();
        return r.violations.flatMap((v) => v.nodes.map((n) => n.target.join(' '))).slice(0, 5);
      }, { message: `contrast in ${t}`, timeout: 15_000 }).toEqual([]);
    }
  });
});
