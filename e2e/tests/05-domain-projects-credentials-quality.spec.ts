import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { open, label, langBtn, themeBtn } from './helpers';

test.describe('Domain bubbles', () => {
  test.beforeEach(async ({ page }) => { await label('Domain bubbles'); await open(page); });
  const readout = (p: any) => p.locator('#domain .cv-readout');
  // Bubbles float, so Playwright never sees them as stable: click through dispatchEvent.
  const press = (p: any, i: number) => p.locator('.cv-bubble').nth(i).dispatchEvent('click');

  test('DOM-01 Bubble opens its explanation', async ({ page }) => {
    const idle = await readout(page).innerText();
    await press(page, 0);
    await expect(page.locator('.cv-bubble').first()).toHaveAttribute('aria-pressed', 'true');
    await expect(readout(page)).not.toHaveText(idle);
    await expect(readout(page)).toContainText(/\S{3}/);
  });

  test('DOM-02 Bubbles toggle', async ({ page }) => {
    const idle = await readout(page).innerText();
    await press(page, 0);
    const first = await readout(page).innerText();
    await press(page, 0);
    await expect(page.locator('.cv-bubble').first()).toHaveAttribute('aria-pressed', 'false');
    await expect(readout(page)).toHaveText(idle);
    await press(page, 0);
    await press(page, 3);
    await expect(page.locator('.cv-bubble').nth(3)).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.cv-bubble').first()).toHaveAttribute('aria-pressed', 'false');
    await expect(readout(page)).not.toHaveText(first);
  });
});

test.describe('Projects', () => {
  test.beforeEach(async ({ page }) => { await label('Projects'); await open(page); });
  const cards = (p: any) => p.locator('.cv-proj');

  test('BOX-EQ Paired boxes (Credentials, Time by focus) have the same height side by side', async ({ page }) => {
    await open(page);
    for (const vp of [{ width: 1280, height: 900 }, { width: 820, height: 900 }, { width: 720, height: 900 }]) {
      await page.setViewportSize(vp);
      const pairs = await page.locator('.cv-two').evaluateAll((els) => els.map((e) => [...e.querySelectorAll(':scope > * > .cv-card')].map((c) => { const r = c.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), h: Math.round(r.height), right: r.right }; })));
      expect(pairs.length).toBeGreaterThanOrEqual(2);
      for (const p of pairs) {
        expect(p.length).toBe(2);
        if (Math.abs(p[0].top - p[1].top) < 3) expect(Math.abs(p[0].h - p[1].h)).toBeLessThanOrEqual(1);
        for (const b of p) expect(b.right).toBeLessThanOrEqual(vp.width);
      }
    }
  });

  test('PRJ-EQ All project cards in a row have the same height', async ({ page }) => {
    await open(page);
    for (const vp of [{ width: 1440, height: 900 }, { width: 1280, height: 900 }, { width: 1024, height: 900 }, { width: 820, height: 900 }, { width: 390, height: 800 }]) {
      await page.setViewportSize(vp);
      await page.locator('#projects').scrollIntoViewIfNeeded();
      const boxes = await page.locator('.cv-projgrid .cv-proj').evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), h: Math.round(r.height), right: r.right }; }));
      expect(boxes.length).toBeGreaterThan(4);
      const rows = new Map<number, number[]>();
      for (const b of boxes) { const k = [...rows.keys()].find((t) => Math.abs(t - b.top) < 3) ?? b.top; rows.set(k, [...(rows.get(k) ?? []), b.h]); }
      for (const hs of rows.values()) expect(Math.max(...hs) - Math.min(...hs)).toBeLessThanOrEqual(1);
      for (const b of boxes) expect(b.right).toBeLessThanOrEqual(vp.width);
    }
  });

  test('PRJ-01 All eight numbered project cards render', async ({ page }) => {
    await expect(cards(page)).toHaveCount(8);
    await expect(page.locator('.cv-proj .cv-pn')).toHaveText(['01', '02', '03', '04', '05', '06', '07', '08']);
  });

  test('PRJ-CASE2 epay, Piraeus, OMV and Sybase cards carry his case text, and no confirm badges', async ({ page }) => {
    const expectCase = async (idx: number, texts: string[], badges: number) => {
      await cards(page).nth(idx).click();
      const c = cards(page).nth(idx);
      await expect(c.locator('.cv-ck')).toHaveText(['Problem', 'Work', 'Tools', 'Result']);
      for (let k = 0; k < 4; k++) if (texts[k]) await expect(c.locator('.cv-cf').nth(k)).toContainText(texts[k]);
      await expect(c.locator('.cv-confirm')).toHaveCount(badges);
    };
    await expectCase(2, ['regression suite was required before every merge', 'Web automation with Playwright', 'Playwright', 'approved pipeline'], 0);
    await expectCase(3, ['accepted against the business workflows', 'User acceptance testing', 'Postman', 'implementing a test automation framework'], 0);
    await expectCase(5, ["OMV's own software", "Loaded OMV's software onto our POS", 'Real POS machines connected to our switch', 'successfully delivered after UAT'], 0);
    await expectCase(6, ['Sybase to Oracle', 'data validation', 'Sybase, Oracle', 'Honor Award'], 0);
    await langBtn(page).click();
    await cards(page).nth(5).click();
    await expect(cards(page).nth(5).locator('.cv-cf').nth(0)).toContainText('Release-Zeit');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });

  test('PRJ-CASE Migration card opens into problem, work, tools and result from the site facts', async ({ page }) => {
    await cards(page).nth(0).click();
    const c = cards(page).nth(0);
    await expect(c.locator('.cv-ck')).toHaveText(['Problem', 'Work', 'Tools', 'Result']);
    await expect(c.locator('.cv-cf').nth(3)).toContainText('75%');
    await expect(c.locator('.cv-cf').nth(3)).toContainText('45 minutes');
    await expect(c.locator('.cv-confirm')).toHaveCount(0);
    await cards(page).nth(1).click();
    await expect(cards(page).nth(1).locator('.cv-confirm')).toHaveCount(0);
    await expect(cards(page).nth(1).locator('.cv-cf').nth(0)).toContainText('regression suite was required before every merge');
    await expect(cards(page).nth(1).locator('.cv-cf').nth(3)).toContainText('approved pipeline');
    await langBtn(page).click();
    await cards(page).nth(0).click();
    await expect(cards(page).nth(0).locator('.cv-ck')).toHaveText(['Ausgangslage', 'Arbeit', 'Werkzeuge', 'Ergebnis']);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });

  test('PRJ-DEF All project cards are closed after load', async ({ page }) => {
    const all = await cards(page).all();
    expect(all.length).toBe(8);
    for (const b of all) await expect(b).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('.cv-proj.is-open')).toHaveCount(0);
    await expect(page.locator('.cv-case:visible')).toHaveCount(0);
  });

  test('PRJ-02 Cards expand and collapse', async ({ page }) => {
    await cards(page).nth(1).click();
    await expect(cards(page).nth(1)).toHaveAttribute('aria-expanded', 'true');
    await expect(cards(page).nth(0)).toHaveAttribute('aria-expanded', 'false');
    await cards(page).nth(1).click();
    await expect(cards(page).nth(1)).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('Credentials and contact', () => {
  test.beforeEach(async ({ page }) => { await label('Credentials and contact'); await open(page); });

  test('CRD-01 Credential lists render', async ({ page }) => {
    const more = page.locator('#more');
    await expect(more).toContainText('ISTQB Certified Tester Foundation Level');
    await expect(more).toContainText('Alexandria University');
    for (const l of ['Arabic', 'English', 'German']) await expect(more.locator('.cv-bar', { hasText: l })).toBeVisible();
  });

  test('CRD-02 Contact list is complete and functional', async ({ page }) => {
    const more = page.locator('#more');
    await expect(more).toContainText('Munich, Germany (CET / CEST)');
    await expect(more.locator('a[href="mailto:m.aa.ghazal@gmail.com"]')).toBeVisible();
    await expect(more.locator('a[href="https://www.linkedin.com/in/mohamed-ghazal-309595194"]')).toBeVisible();
    await expect(more.locator('a[href="https://github.com/mghazalde"]')).toBeVisible();
    await expect(more.locator('a[href="/Mohamed_Ghazal_CV.pdf"]')).toBeVisible();
  });

  test('CRD-03 No phone number exposed', async ({ page }) => {
    const text = await page.evaluate(() => document.body.innerText);
    const hrefs = await page.locator('a[href]').evaluateAll((a) => a.map((x) => x.getAttribute('href') || ''));
    expect(hrefs.filter((h) => /^(tel|sms|whatsapp):/i.test(h) || /wa\.me/.test(h))).toEqual([]);
    expect(text).not.toMatch(/\+\d{1,3}[\s().-]?\d[\d\s().-]{7,}\d/);
    expect(text).not.toMatch(/\b0\d{2,4}[\s/-]\d{6,9}\b/);
    expect(text).not.toMatch(/\b\d{10,}\b/);
  });
});

test.describe('Responsive, keyboard and accessibility', () => {
  test.beforeEach(async () => { await label('Responsive, keyboard and accessibility'); });

  test('RSP-01 Phone layout at 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    for (const s of ['impact', 'career', 'skills', 'tests', 'domain', 'projects', 'more']) {
      const b = await page.locator(`#${s}`).boundingBox();
      expect(b!.width, `${s} fits`).toBeLessThanOrEqual(390);
    }
    for (const sel of ['.cv-cta a.cv-btn', '#cv-lang button', '#cv-theme button', '.cv-runbtn', '.cv-proj']) {
      const el = page.locator(sel).first();
      await el.scrollIntoViewIfNeeded();
      const b = (await el.boundingBox())!;
      expect(b.height, sel).toBeGreaterThanOrEqual(28);
      expect(b.x + b.width, sel).toBeLessThanOrEqual(391);
    }
  });

  test('RSP-02 Desktop layout at 1280px', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await open(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    const proj = await page.locator('.cv-proj').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().top));
    expect(new Set(proj.map((t) => Math.round(t))).size).toBeLessThan(8);
    const g = await page.locator('.cv-gantt').boundingBox();
    const d = await page.locator('#career .cv-detail').boundingBox();
    expect(g!.width).toBeGreaterThan(300);
    expect(d!.width).toBeGreaterThan(300);
  });

  test('RSP-03 Full keyboard operation', async ({ page }) => {
    await open(page);
    const seen = new Set<string>();
    let visibleFocus = 0;
    for (let i = 0; i < 160; i++) {
      await page.keyboard.press('Tab');
      const info = await page.evaluate(() => {
        const e = document.activeElement as HTMLElement;
        if (!e || e === document.body) return null;
        const cs = getComputedStyle(e);
        const vis = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none';
        return { k: e.tagName + '|' + (e.id || '') + '|' + [...e.classList].join('.').split(' ')[0] + '|' + (e.getAttribute('href') || e.textContent || '').slice(0, 30), vis };
      });
      if (info) { seen.add(info.k); if (info.vis) visibleFocus++; }
    }
    const all = [...seen].join('\n');
    for (const needle of ['BUTTON|||Dark', 'cv-navic', '#impact', 'cv-fab-dl', 'cv-gbar', 'cv-tag', 'cv-runbtn', 'cv-bubble', 'cv-proj', 'linkedin.com', 'github.com', 'mailto:']) expect(all, `reached ${needle}`).toContain(needle);
    expect(visibleFocus).toBeGreaterThan(20);
    // Enter and Space operate controls
    await page.locator('.cv-proj').nth(2).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.cv-proj').nth(2)).toHaveAttribute('aria-expanded', 'true');
    await page.locator('.cv-proj').nth(3).focus();
    await page.keyboard.press('Space');
    await expect(page.locator('.cv-proj').nth(3)).toHaveAttribute('aria-expanded', 'true');
    await themeBtn(page).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await langBtn(page).focus();
    await page.keyboard.press('Space');
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await page.locator('.cv-bubble').first().focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.cv-bubble').first()).toHaveAttribute('aria-pressed', 'true');
  });

  test('RSP-04 Accessible names and states', async ({ page }) => {
    await open(page);
    for (const a of await page.locator('a.cv-iconbtn, a.cv-lnkic:not([download])').all()) await expect(a).toHaveAttribute('aria-label', /.+/);
    await expect(themeBtn(page)).toHaveAttribute('aria-label', /.+/);
    for (const b of await page.locator('.cv-bubble').all()) await expect(b).toHaveAttribute('aria-pressed', /true|false/);
    for (const b of await page.locator('.cv-proj').all()) await expect(b).toHaveAttribute('aria-expanded', /true|false/);
    for (const b of await page.locator('.cv-tag').all()) await expect(b).toHaveAttribute('aria-pressed', /true|false/);
    await expect(page.locator('html')).toHaveAttribute('lang', /.+/);
  });

  test('A11Y-01 No serious or critical axe violations (known Gantt rule excluded)', async ({ page }) => {
    await open(page);
    await page.waitForTimeout(1500); // let the hero entrance animation finish so contrast is measured on final colors
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).disableRules(['aria-allowed-attr']).analyze();
    const bad = r.violations.filter((v) => ['serious', 'critical'].includes(v.impact || ''));
    expect(bad.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });

  // Gantt bars are buttons with aria-pressed inside a role=group (fixed).
  // test.fail keeps the gate green now and turns red the day it is fixed, as a reminder to remove it.
  test('A11Y-02 Career Gantt bars use valid ARIA', async ({ page }) => {
    await open(page);
    const r = await new AxeBuilder({ page }).include('#career').withRules(['aria-allowed-attr']).analyze();
    expect(r.violations).toEqual([]);
  });

  test('RSP-05 Controls work on a phone @mobile', async ({ page }) => {
    await open(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
    await langBtn(page).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await themeBtn(page).click();
    await expect(page.locator('#projects')).toBeAttached();
  });
});
