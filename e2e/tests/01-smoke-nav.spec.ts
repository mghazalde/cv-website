import { test, expect, CvSite } from './fixtures';
import { label } from './helpers';
import { SECTIONS } from '../pages/nav';

test.describe('Smoke and page load', () => {
  test.beforeEach(async () => { await label('Smoke and page load'); });

  test('SM-01 Home page loads clean @smoke', async ({ site }) => {
    const errors = site.home.recordErrors();
    const res = await site.home.load();
    expect(res!.status()).toBe(200);
    await expect(site.home.heading).toContainText(/Mohamed\s*Ghazal/);
    await expect(site.page).toHaveTitle(/Mohamed Ghazal/);
    await site.page.waitForTimeout(500);
    expect(errors).toEqual([]);
  });

  test('SM-02 Load stays fast', async ({ site }) => {
    await site.open();
    await expect.poll(() => site.home.loadEnd()).toBeGreaterThan(0);
    const t = await site.home.loadDuration();
    expect(t).toBeLessThan(3000);
  });

  test('SM-03 No horizontal overflow at 1280 and 390', async ({ site }) => {
    for (const w of [1280, 390]) {
      await site.home.setViewport(w, 900);
      await site.open();
      const over = await site.home.overflow();
      expect(over, `overflow at ${w}px`).toBeLessThanOrEqual(1);
    }
  });

  test('SM-04 Favicon set served (MG icon: svg, png, apple touch)', async ({ site, request }) => {
    await site.open();
    for (const [path, type] of [['/favicon.svg', 'svg'], ['/favicon-32.png', 'png'], ['/favicon-64.png', 'png'], ['/apple-touch-icon.png', 'png']]) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
      expect(res.headers()['content-type'], path).toContain(type);
    }
    await expect(site.home.linkTag('icon', '/favicon.svg')).toHaveCount(1);
    await expect(site.home.linkTag('icon', '/favicon-64.png')).toHaveCount(1);
    await expect(site.home.linkTag('apple-touch-icon', '/apple-touch-icon.png')).toHaveCount(1);
    const svg = await (await request.get('/favicon.svg')).text();
    expect(svg).toContain('#60a5fa');
    expect(svg).not.toContain('#ff');
  });

  test('SM-05 Social preview meta present', async ({ site, request }) => {
    await site.open();
    for (const p of ['og:title', 'og:description', 'og:image']) {
      await expect(site.home.metaProperty(p)).toHaveAttribute('content', /.+/);
    }
    const img = await site.home.metaProperty('og:image').getAttribute('content');
    const res = await request.get('/' + new URL(img!).pathname.replace(/^\//, ''));
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('image');
    const body = await res.body();
    expect(body.readUInt32BE(16)).toBe(1200);
    expect(body.readUInt32BE(20)).toBe(630);
    expect(img).toContain('og-mg.png');
    await expect(site.home.metaName('twitter:image')).toHaveAttribute('content', img!);
  });
});

test.describe('Navigation bar', () => {
  test.beforeEach(async ({ site }) => { await label('Navigation bar'); await site.open(); });

  test('NAV-01 All eight sections listed @smoke', async ({ site }) => {
    const names = ['Impact', 'Career', 'SDLC & STLC', 'Skills', 'Live test', 'Domain', 'Projects', 'Credentials'];
    for (const [i, id] of SECTIONS.entries()) await expect(site.nav.panelLink(id)).toHaveText(names[i]);
    await expect(site.controls.langBtn).toBeVisible();
    await expect(site.controls.themeBtn).toBeVisible();
  });

  test('NAV-02 Every nav link scrolls to its section and updates the hash @smoke', async ({ site }) => {
    for (const id of SECTIONS) {
      await site.nav.goTo(id);
      await expect(site.home.section(id)).toBeInViewport({ timeout: 20_000 });
    }
  });

  // Known gap vs the written case: the site scrolls but does not update the URL hash.
  test('NAV-02b URL hash updates after a nav click', async ({ site }) => {
    await site.nav.goTo('career');
    await expect.poll(() => site.nav.hash(), { timeout: 3000 }).toBe('#career');
  });

  test('NAV-03 Nav stays reachable at the bottom of the page', async ({ site }) => {
    await site.nav.scrollToBottom();
    await expect(site.nav.bar).toBeInViewport();
    await site.nav.goTo('impact');
    await expect(site.home.section('impact')).toBeInViewport({ timeout: 20_000 });
  });

  test('NAV-04 Nav usable on a phone', async ({ site }) => {
    await site.nav.setViewport(390, 844);
    await site.open();
    await site.nav.burger.click();
    await expect(site.nav.panelLinks).toHaveCount(9);
    for (const a of await site.nav.panelLinks.all()) await expect(a).toBeVisible();
    await site.nav.burger.click();
    await expect(site.controls.langBtn).toBeInViewport();
    await expect(site.controls.themeBtn).toBeInViewport();
    const [a, b] = await site.controls.rects();
    const overlap = a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    expect(overlap).toBe(false);
  });

  test('NAV-LABELS Classic desktop has visible text navigation in English and German', async ({ site }) => {
    await site.nav.setViewport(1280, 800);
    await site.open();
    const links = site.nav.desktopLinks;
    await expect(links).toHaveText(['Impact', 'Career', 'SDLC & STLC', 'Skills', 'Live test', 'Domain', 'Projects', 'Credentials', 'Contact']);
    for (const link of await links.all()) await expect(link).toBeVisible();
    await expect(site.nav.burger).toBeHidden();
    await site.controls.toggleLanguage();
    await expect(links).toHaveText(['Ergebnisse', 'Karriere', 'SDLC & STLC', 'Skills', 'Live-Test', 'Fachgebiet', 'Projekte', 'Qualifikationen', 'Kontakt']);
    await links.nth(1).focus();
    await site.page.keyboard.press('Enter');
    await expect(site.home.section('career')).toBeInViewport();
  });

  test('NAV-ALIGN header content lines up with the page content, the control group ends at the right edge', async ({ site }) => {
    await site.nav.setViewport(1280, 800);
    await site.open();
    await site.home.waitForNavScript();
    const r = await site.nav.alignmentEdges();
    expect(Math.abs(r.left - r.hl)).toBeLessThanOrEqual(12);
    expect(Math.abs(r.right - r.hr)).toBeLessThanOrEqual(12);
  });

  test('NAV-NOBORDER icon buttons have no blue border', async ({ site }) => {
    for (const sel of ['#cv-lang', '#cv-lang button', '#cv-theme', '#cv-theme button', '.cv-navic']) {
      const w = await site.controls.borderTopWidth(sel);
      expect(w, sel).toBe(0);
    }
  });

  test('FAB-DL Classic download floats at the lower right in a gutter outside the content', async ({ site }) => {
    for (const width of [320, 390, 768, 1280]) {
      await site.nav.setViewport(width, 800);
      await site.open();
      const download = site.home.downloadFab;
      await expect(download).toHaveAccessibleName('Download CV (PDF)');
      await expect(download).toHaveCSS('position', 'fixed');
      await expect(download).toHaveCSS('border-radius', '50%');
      const box = (await download.boundingBox())!;
      expect(width - box.x - box.width).toBeLessThanOrEqual(20);
      expect(800 - box.y - box.height).toBeLessThanOrEqual(20);
      expect(await site.page.locator('.cv-herogrid, .cv-stats, .cv-section, .cv-footer').evaluateAll((els) => Math.max(...els.map(e => e.getBoundingClientRect().right)))).toBeLessThan(box.x);
      await site.nav.scrollToBottom();
      await expect(download).toBeInViewport();
      expect((await download.boundingBox())!.y).toBe(box.y);
    }
    await site.controls.toggleLanguage();
    await expect(site.home.downloadFab).toHaveAttribute('href', '/Mohamed_Ghazal_CV_DE.pdf');
    await expect(site.home.downloadFab).toHaveAccessibleName(/Lebenslauf/);
  });

  test('NAV-MOB Classic menu, language, theme and view switch fit at phone widths', async ({ site }) => {
    for (const width of [320, 390, 768]) {
      await site.nav.setViewport(width, 800);
      await site.open();
      await expect(site.nav.burger).toBeVisible();
      const {burger, lang, theme, style} = await site.nav.phoneRects();
      expect(burger.left).toBeLessThan(24);
      expect(width - style.right).toBeLessThan(20);
      for (const [a, b] of [[burger,lang],[lang,theme],[theme,style]]) {
        expect(a.right).toBeLessThanOrEqual(b.left + 1);
        expect(Math.abs(a.top-b.top)).toBeLessThanOrEqual(1);
      }
    }
  });

  test('MOT-01 Scroll progress line grows with the page', async ({ site }) => {
    await site.home.waitForNavScript();
    await expect(site.nav.progress).toBeAttached();
    expect(await site.nav.progressScale()).toBeLessThan(0.05);
    await site.nav.scrollToBottom();
    await expect.poll(() => site.nav.progressScale()).toBeGreaterThan(0.95);
  });

  test('MOT-02 Hero entrance ends fully visible, and is off with reduced motion', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const reduced = new CvSite(await ctx.newPage());
    await reduced.open();
    expect(await reduced.home.headingAnimationName()).toBe('none');
    await ctx.close();
    const ctx2 = await browser.newContext({ reducedMotion: 'no-preference' });
    const full = new CvSite(await ctx2.newPage());
    await full.open();
    await full.page.waitForTimeout(1600);
    for (const el of [full.home.heading, full.home.heroPipe]) expect(await full.home.opacityOf(el)).toBe('1');
    await ctx2.close();
  });

  test('NAV-ICON toggle buttons are icon-only and reflect the current state', async ({ site }) => {
    const { langBtn: lang, themeBtn: thm } = site.controls;
    await expect(site.home.html).toHaveAttribute('lang', 'en');
    await expect(thm).toHaveAttribute('aria-label', /Dark mode on/);
    await expect(thm.locator('svg')).toBeVisible();
    // no visible words: the text is visually hidden (font-size 0 / clipped)
    expect(await site.controls.langFontSize()).toBe('0px');
    expect(await site.controls.themeLabelWidth()).toBeLessThanOrEqual(1);
    await site.controls.toggleTheme();
    await expect(thm).toHaveAttribute('aria-label', /Light mode on/);
    await site.controls.toggleLanguage();
    await expect(site.home.html).toHaveAttribute('lang', 'de');
    await expect(lang).toHaveAttribute('lang', 'en');
  });

  test('NAV-STICKY bar stays visible while scrolling', async ({ site }) => {
    await site.nav.scrollToMiddle();
    await expect(site.nav.bar).toBeInViewport({ ratio: 1 });
    expect(await site.nav.topY()).toBeLessThanOrEqual(1);
    await expect(site.controls.langBtn).toBeInViewport();
    await expect(site.controls.themeBtn).toBeInViewport();
  });

  test('NAV-FIXED bar stays pinned in a phone with desktop-site mode (touch, 980px wide)', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 980, height: 1750 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    const site = new CvSite(await ctx.newPage());
    await site.open();
    expect(await site.nav.position()).toBe('fixed');
    // nothing is hidden under the bar at the top of the page
    expect(await site.home.gapUnderBar()).toBeGreaterThanOrEqual(-1);
    for (const y of [400, 1800, 4000, 99999]) {
      await site.nav.scrollToY(y);
      await site.page.waitForTimeout(200);
      expect(await site.nav.top(), `nav top at scroll ${y}`).toBeLessThanOrEqual(1);
      await expect(site.nav.bar).toBeInViewport({ ratio: 1 });
    }
    await ctx.close();
  });
});
