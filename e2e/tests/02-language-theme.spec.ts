import { test, expect, CvSite } from './fixtures';
import { label } from './helpers';

test.describe('Language toggle (EN/DE)', () => {
  test.beforeEach(async ({ site }) => { await label('Language toggle (EN/DE)'); await site.open(); });

  test('LANG-01 Default is English @smoke', async ({ site }) => {
    await expect(site.home.html).toHaveAttribute('lang', 'en');
    await expect(site.controls.langBtn).toHaveText('EN');
    await expect(site.home.firstButton).toHaveText('See the impact');
  });

  test('LANG-02 Switch to German', async ({ site }) => {
    await site.controls.toggleLanguage();
    await expect(site.controls.langBtn).toHaveText('DE');
    await expect(site.home.firstButton).toHaveText('Ergebnisse ansehen');
    await expect(site.skills.heading).toHaveText('Skills, gruppiert nach der Art der Arbeit');
    await expect(site.nav.link('projects')).not.toHaveText('Projects');
    await expect(site.skills.searchInput).not.toHaveAttribute('placeholder', /Search/);
    await expect(site.skills.searchInput).toHaveAttribute('aria-label', /.+/);
    await expect(site.skills.searchInput).not.toHaveAttribute('aria-label', 'Search skills');
  });

  test('LANG-03 Document language updates', async ({ site }) => {
    await site.controls.toggleLanguage();
    await expect(site.home.html).toHaveAttribute('lang', 'de');
    await expect(site.page).toHaveTitle(/Mohamed Ghazal/);
  });

  test('LANG-04 CV download switches to the German PDF and back', async ({ site }) => {
    const btns = site.home.downloadLinks;
    expect(await btns.count()).toBeGreaterThanOrEqual(2);
    await site.controls.toggleLanguage();
    for (const a of await btns.all()) await expect(a).toHaveAttribute('href', '/Mohamed_Ghazal_CV_DE.pdf');
    await site.controls.toggleLanguage();
    for (const a of await btns.all()) await expect(a).toHaveAttribute('href', '/Mohamed_Ghazal_CV.pdf');
  });

  test('LANG-05 Language choice persists', async ({ site }) => {
    await site.controls.toggleLanguage();
    expect(await site.home.stored('cvlang')).toBe('de');
    await site.home.reload();
    await expect(site.home.html).toHaveAttribute('lang', 'de');
    await expect(site.controls.langBtn).toHaveText('DE');
  });

  test('LANG-06 Switch back restores English exactly', async ({ site }) => {
    await site.home.waitForNavScript(); // nav script finished building
    await expect(site.liveTest.specNote).toBeVisible(); // specs.json loaded, so the text is stable
    await expect(site.controls.langBtn).toHaveText('EN');
    const before = await site.home.bodyText();
    await site.controls.toggleLanguage();
    await expect(site.home.html).toHaveAttribute('lang', 'de');
    await site.controls.toggleLanguage();
    await expect(site.home.html).toHaveAttribute('lang', 'en');
    expect(await site.home.bodyText()).toBe(before);
  });

  test('LANG-08 Language hint is written in the language you would switch to', async ({ site }) => {
    const lang = site.controls.langBtn;
    await expect(lang).toHaveAttribute('data-tip', 'Sprache: Englisch (zu Deutsch wechseln)');
    await site.controls.toggleLanguage();
    await expect(lang).toHaveAttribute('data-tip', 'Language: German (switch to English)');
    await site.controls.toggleLanguage();
    await expect(lang).toHaveAttribute('data-tip', 'Sprache: Englisch (zu Deutsch wechseln)');
  });

  test('LANG-07 Performance section is localized', async ({ site }) => {
    await site.controls.toggleLanguage();
    const perf = site.performance.panel;
    await expect(perf).toContainText('Lasttest-Ergebnisse');
    await expect(perf).toContainText('Durchschnitt');
    await expect(perf).toContainText('Antwortzeit pro Lauf');
    await expect(perf).not.toContainText('Load test results');
  });
});

test.describe('Theme toggle (light/dark)', () => {
  test.beforeEach(async ({ site }) => { await label('Theme toggle (light/dark)'); await site.open(); });

  test('THEME-01 Dark system setting gives the dark theme', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'dark' });
    const site = new CvSite(await ctx.newPage());
    await site.open();
    expect(await site.controls.currentTheme()).toBe('dark');
    await expect(site.controls.themeBtn).toHaveText('Dark');
    await ctx.close();
  });

  test('THEME-05 Light system setting gives the light theme with no wrong-theme first paint', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'light' });
    const site = new CvSite(await ctx.newPage());
    await site.controls.recordThemeChanges();
    await site.open();
    expect(await site.controls.currentTheme()).toBe('light');
    await expect(site.controls.themeBtn).toHaveText('Light');
    expect(await site.controls.themesSeen()).not.toContain('dark');
    await ctx.close();
  });

  test('THEME-06 Follows live system changes until the user toggles, then keeps the choice', async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: 'dark' });
    const site = new CvSite(await ctx.newPage());
    const { controls } = site;
    await site.open();
    expect(await controls.currentTheme()).toBe('dark');
    await controls.emulateColorScheme('light');
    await expect.poll(() => controls.currentTheme()).toBe('light');
    await controls.emulateColorScheme('dark');
    await expect.poll(() => controls.currentTheme()).toBe('dark');
    await controls.toggleTheme();
    expect(await controls.currentTheme()).toBe('light');
    await controls.emulateColorScheme('dark');
    await controls.emulateColorScheme('light');
    await controls.emulateColorScheme('dark');
    await site.page.waitForTimeout(300);
    expect(await controls.currentTheme()).toBe('light');
    await site.home.reload();
    await expect.poll(() => controls.currentTheme()).toBe('light');
    await ctx.close();
  });

  test('THEME-02 Switch to light and back @smoke', async ({ site }) => {
    const { controls } = site;
    await controls.toggleTheme();
    expect(await controls.currentTheme()).toBe('light');
    await expect(controls.themeBtn).toHaveText('Light');
    await controls.toggleTheme();
    expect(await controls.currentTheme()).toBe('dark');
    await expect(controls.themeBtn).toHaveText('Dark');
  });

  test('THEME-03 Theme choice persists', async ({ site }) => {
    await site.controls.toggleTheme();
    expect(await site.home.stored('cvtheme')).toBe('light');
    await site.home.reload();
    await expect.poll(() => site.controls.currentTheme()).toBe('light');
  });

  test('THEME-04 Button label follows the language', async ({ site }) => {
    await site.controls.toggleLanguage();
    await expect(site.controls.themeBtn).toHaveText('Dunkel');
    await site.controls.toggleTheme();
    await expect(site.controls.themeBtn).toHaveText('Hell');
  });

  test('THEME-05 Charts and cards readable in both themes', async ({ site }) => {
    for (const t of ['dark', 'light']) {
      if ((await site.controls.currentTheme()) !== t) await site.controls.toggleTheme();
      await site.performance.scrollIntoView();
      await site.page.waitForTimeout(1200); // let reveal fades finish before measuring contrast
      // Reveal fades can still be running right after a scroll, so poll until the page settles.
      await expect.poll(() => site.a11y.contrastViolations(['#perf', '#career']), { message: `contrast in ${t}`, timeout: 15_000 }).toEqual([]);
    }
  });
});
