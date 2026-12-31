import { test, expect } from './fixtures';
import { label } from './helpers';

test.describe('Domain bubbles', () => {
  test.beforeEach(async ({ site }) => { await label('Domain bubbles'); await site.open(); });

  test('DOM-01 Bubble opens its explanation', async ({ site }) => {
    const { domain } = site;
    const idle = await domain.readoutText();
    await domain.press(0);
    await expect(domain.bubble(0)).toHaveAttribute('aria-pressed', 'true');
    await expect(domain.readout).not.toHaveText(idle);
    await expect(domain.readout).toContainText(/\S{3}/);
  });

  test('DOM-02 Bubbles toggle', async ({ site }) => {
    const { domain } = site;
    const idle = await domain.readoutText();
    await domain.press(0);
    const first = await domain.readoutText();
    await domain.press(0);
    await expect(domain.bubble(0)).toHaveAttribute('aria-pressed', 'false');
    await expect(domain.readout).toHaveText(idle);
    await domain.press(0);
    await domain.press(3);
    await expect(domain.bubble(3)).toHaveAttribute('aria-pressed', 'true');
    await expect(domain.bubble(0)).toHaveAttribute('aria-pressed', 'false');
    await expect(domain.readout).not.toHaveText(first);
  });
});

test.describe('Projects', () => {
  test.beforeEach(async ({ site }) => { await label('Projects'); await site.open(); });

  test('BOX-EQ Paired boxes (Credentials, Time by focus) have the same height side by side', async ({ site }) => {
    for (const vp of [{ width: 1280, height: 900 }, { width: 820, height: 900 }, { width: 720, height: 900 }]) {
      await site.projects.setViewport(vp.width, vp.height);
      const pairs = await site.projects.pairedBoxes();
      expect(pairs.length).toBeGreaterThanOrEqual(2);
      for (const p of pairs) {
        expect(p.length).toBe(2);
        if (Math.abs(p[0].top - p[1].top) < 3) expect(Math.abs(p[0].h - p[1].h)).toBeLessThanOrEqual(1);
        for (const b of p) expect(b.right).toBeLessThanOrEqual(vp.width);
      }
    }
  });

  test('PRJ-LIST Classic projects stay in one readable column across viewports', async ({ site }) => {
    for (const width of [1440, 1280, 1024, 820, 390, 320]) {
      await site.projects.setViewport(width, 900);
      await site.projects.scrollIntoView();
      const boxes = await site.projects.cardBoxes();
      expect(boxes).toHaveLength(8);
      expect(boxes[0].right).toBeLessThanOrEqual(width);
      for (let i = 0; i < boxes.length; i++) {
        expect(boxes[i].right).toBe(boxes[0].right);
        if (i) expect(boxes[i].top).toBeGreaterThanOrEqual(boxes[i - 1].top + boxes[i - 1].h - 1);
      }
      await expect(site.projects.cards.first()).toHaveCSS('background-image', 'none');
    }
  });
  test('PRJ-01 All eight numbered project cards render', async ({ site }) => {
    await expect(site.projects.cards).toHaveCount(8);
    await expect(site.projects.numbers).toHaveText(['01', '02', '03', '04', '05', '06', '07', '08']);
  });
  test('PRJ-CASE2 epay, Piraeus, SIMO, OMV, Sybase and RBL cards carry his case text, and no confirm badges', async ({ site }) => {
    const { projects } = site;
    const expectCase = async (idx: number, texts: string[], badges: number) => {
      await projects.toggle(idx);
      await expect(projects.keys(idx)).toHaveText(['Problem', 'Work', 'Tools', 'Result']);
      for (let k = 0; k < 4; k++) if (texts[k]) await expect(projects.field(idx, k)).toContainText(texts[k]);
      await expect(projects.confirmBadges(idx)).toHaveCount(badges);
    };
    await expectCase(2, ['regression suite was required before every merge', 'Web automation with Playwright', 'Playwright', 'approved pipeline'], 0);
    await expectCase(3, ['accepted against the business workflows', 'User acceptance testing', 'Postman', 'implementing a test automation framework'], 0);
    await expectCase(4, ["bank shipped only one POS", 'fixed the configurations', 'JMeter, Mastercard and Visa simulators', 'delivered on time'], 0);
    await expectCase(7, ['6,500 test cases', 'SWIFT solution and an automatic signature verification', 'Coded UI', 'proof of concept'], 0);
    await expectCase(5, ["OMV's own software", "Loaded OMV's software onto our POS", 'Real POS machines connected to our switch', 'successfully delivered after UAT'], 0);
    await expectCase(6, ['Sybase to Oracle', 'data validation', 'Sybase, Oracle', 'Honor Award'], 0);
    await site.controls.toggleLanguage();
    await projects.toggle(5);
    await expect(projects.field(5, 0)).toContainText('Release-Zeit');
    expect(await site.home.fitsViewportWidth()).toBe(true);
  });

  test('PRJ-CASE Migration card opens into problem, work, tools and result from the site facts', async ({ site }) => {
    const { projects } = site;
    await projects.toggle(0);
    await expect(projects.keys(0)).toHaveText(['Problem', 'Work', 'Tools', 'Result']);
    await expect(projects.field(0, 3)).toContainText('75%');
    await expect(projects.field(0, 3)).toContainText('45 minutes');
    await expect(projects.confirmBadges(0)).toHaveCount(0);
    await projects.toggle(1);
    await expect(projects.confirmBadges(1)).toHaveCount(0);
    await expect(projects.field(1, 0)).toContainText('regression suite was required before every merge');
    await expect(projects.field(1, 3)).toContainText('approved pipeline');
    await site.controls.toggleLanguage();
    await projects.toggle(0);
    await expect(projects.keys(0)).toHaveText(['Ausgangslage', 'Arbeit', 'Werkzeuge', 'Ergebnis']);
    expect(await site.home.fitsViewportWidth()).toBe(true);
  });

  test('PRJ-MIG2 Migration case study leads the list with the approved problem, work, tools and result', async ({ site }) => {
    const { projects } = site;
    await expect(projects.numbers.first()).toHaveText('01');
    await expect(projects.cards.first()).toContainText('Selenium to Playwright: migrating 1,500 regression tests');
    await projects.toggle(0);
    await expect(projects.keys(0)).toHaveText(['Problem', 'Work', 'Tools', 'Result']);
    await expect(projects.field(0, 0)).toContainText('built on SHAFT ENGINE');
    await expect(projects.field(0, 0)).toContainText('dedicated runner that kept Maven dependencies warm');
    await expect(projects.field(0, 0)).toContainText('dependency downloads pushed a full run to three hours');
    await expect(projects.field(0, 1)).toContainText('proof of concept on the most critical payment flows');
    await expect(projects.field(0, 1)).toContainText('Page Object Model framework');
    await expect(projects.field(0, 1)).toContainText('coached our manual testers into automation');
    await expect(projects.field(0, 2)).toContainText('Playwright (JavaScript/TypeScript), Allure, GitHub Actions, Jenkins');
    await expect(projects.field(0, 3)).toContainText('Runtime dropped from three hours to 45 minutes (-75%)');
    await expect(projects.field(0, 3)).toContainText('all 1,500 scripts now run on every pull request');
    await expect(projects.confirmBadges(0)).toHaveCount(0);
    await site.controls.toggleLanguage();
    await expect(projects.cards.first()).toContainText('Selenium zu Playwright: Migration von 1.500 Regressionstests');
    await projects.toggle(0);
    await expect(projects.keys(0)).toHaveText(['Ausgangslage', 'Arbeit', 'Werkzeuge', 'Ergebnis']);
    await expect(projects.field(0, 0)).toContainText('Maven-Dependencies warm hielt');
    await expect(projects.field(0, 3)).toContainText('Flaky-Test-Quote sank auf 3 %');
    expect(await site.home.fitsViewportWidth()).toBe(true);
  });

  test('PRJ-DEF All project cards are closed after load', async ({ site }) => {
    const all = await site.projects.cards.all();
    expect(all.length).toBe(8);
    for (const b of all) await expect(b).toHaveAttribute('aria-expanded', 'false');
    await expect(site.projects.openCards).toHaveCount(0);
    await expect(site.projects.visibleCases).toHaveCount(0);
  });

  test('PRJ-02 Cards expand and collapse', async ({ site }) => {
    const { projects } = site;
    await projects.toggle(1);
    await expect(projects.card(1)).toHaveAttribute('aria-expanded', 'true');
    await expect(projects.card(0)).toHaveAttribute('aria-expanded', 'false');
    await projects.toggle(1);
    await expect(projects.card(1)).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('Credentials and contact', () => {
  test.beforeEach(async ({ site }) => { await label('Credentials and contact'); await site.open(); });

  test('CRD-01 Credential lists render', async ({ site }) => {
    const { contact } = site;
    await expect(contact.section).toContainText('ISTQB Certified Tester Foundation Level');
    await expect(contact.section).toContainText('Alexandria University');
    for (const l of ['Arabic', 'English', 'German']) await expect(contact.languageBar(l)).toBeVisible();
  });

  test('CRD-02 Contact list is complete and functional', async ({ site }) => {
    const { contact } = site;
    await expect(contact.section).toContainText('Munich, Germany (CET / CEST)');
    await expect(contact.link('mailto:m.aa.ghazal@gmail.com')).toBeVisible();
    await expect(contact.link('https://www.linkedin.com/in/mohamed-ghazal-309595194')).toBeVisible();
    await expect(contact.link('https://github.com/mghazalde')).toBeVisible();
    await expect(contact.link('/Mohamed_Ghazal_CV.pdf')).toBeVisible();
  });

  test('CRD-03 No phone number exposed', async ({ site }) => {
    const text = await site.home.visibleText();
    const hrefs = await site.home.linkTargets();
    expect(hrefs.filter((h) => /^(tel|sms|whatsapp):/i.test(h) || /wa\.me/.test(h))).toEqual([]);
    expect(text).not.toMatch(/\+\d{1,3}[\s().-]?\d[\d\s().-]{7,}\d/);
    expect(text).not.toMatch(/\b0\d{2,4}[\s/-]\d{6,9}\b/);
    expect(text).not.toMatch(/\b\d{10,}\b/);
  });
});

test.describe('Responsive, keyboard and accessibility', () => {
  test.beforeEach(async () => { await label('Responsive, keyboard and accessibility'); });

  test('RSP-01 Phone layout at 390px', async ({ site }) => {
    await site.home.setViewport(390, 844);
    await site.open();
    expect(await site.home.overflow()).toBeLessThanOrEqual(1);
    for (const s of ['impact', 'career', 'skills', 'tests', 'domain', 'projects', 'more']) {
      expect(await site.home.sectionWidth(s), `${s} fits`).toBeLessThanOrEqual(390);
    }
    for (const sel of ['.cv-cta a.cv-btn', '#cv-lang button', '#cv-theme button', '.cv-runbtn', '.cv-proj']) {
      const el = site.home.byCss(sel).first();
      await el.scrollIntoViewIfNeeded();
      const b = (await el.boundingBox())!;
      expect(b.height, sel).toBeGreaterThanOrEqual(28);
      expect(b.x + b.width, sel).toBeLessThanOrEqual(391);
    }
  });

  test('RSP-02 Desktop layout at 1280px', async ({ site }) => {
    await site.home.setViewport(1280, 900);
    await site.open();
    expect(await site.home.overflow()).toBeLessThanOrEqual(1);
    const tops = await site.projects.cardTops();
    expect(new Set(tops.map((t) => Math.round(t))).size).toBe(8);
    await expect(site.career.detail).toBeHidden();
    await site.career.selectCard(0);
    await expect(site.career.detail).toBeVisible();
    const roles = (await site.career.card(0).boundingBox())!;
    const detail = (await site.career.detail.boundingBox())!;
    expect(detail.width).toBeGreaterThan(300);
    expect(roles.x + roles.width).toBeLessThan(detail.x);
  });

  test('RSP-03 Full keyboard operation', async ({ site }) => {
    await site.open();
    const { reached: all, visibleFocus } = await site.a11y.tabThrough(160);
    for (const needle of ['BUTTON|||Dark', 'cv-navic', '#impact', 'cv-fab-dl', 'cv-chip|Test Automation Team Lead', 'cv-tag', 'cv-runbtn', 'cv-bubble', 'cv-proj', 'linkedin.com', 'github.com', 'mailto:']) expect(all, `reached ${needle}`).toContain(needle);
    expect(visibleFocus).toBeGreaterThan(20);
    // Enter and Space operate controls
    await site.controls.pressOn(site.projects.card(2), 'Enter');
    await expect(site.projects.card(2)).toHaveAttribute('aria-expanded', 'true');
    await site.controls.pressOn(site.projects.card(3), 'Space');
    await expect(site.projects.card(3)).toHaveAttribute('aria-expanded', 'true');
    await site.controls.pressOn(site.controls.themeBtn, 'Enter');
    await expect(site.home.html).toHaveAttribute('data-theme', 'light');
    await site.controls.pressOn(site.controls.langBtn, 'Space');
    await expect(site.home.html).toHaveAttribute('lang', 'de');
    await site.controls.pressOn(site.domain.bubble(0), 'Enter');
    await expect(site.domain.bubble(0)).toHaveAttribute('aria-pressed', 'true');
  });

  test('RSP-04 Accessible names and states', async ({ site }) => {
    await site.open();
    for (const a of await site.contact.iconLinks.all()) await expect(a).toHaveAccessibleName(/.+/);
    await expect(site.controls.themeBtn).toHaveAttribute('aria-label', /.+/);
    for (const b of await site.domain.bubbles.all()) await expect(b).toHaveAttribute('aria-pressed', /true|false/);
    for (const b of await site.projects.cards.all()) await expect(b).toHaveAttribute('aria-expanded', /true|false/);
    for (const b of await site.skills.allTags.all()) await expect(b).toHaveAttribute('aria-pressed', /true|false/);
    await expect(site.home.html).toHaveAttribute('lang', /.+/);
  });

  test('A11Y-01 No serious or critical axe violations (known Gantt rule excluded)', async ({ site }) => {
    await site.open();
    await site.page.waitForTimeout(1500); // let the hero entrance animation finish so contrast is measured on final colors
    expect(await site.a11y.seriousViolations()).toEqual([]);
  });

  // Gantt bars are buttons with aria-pressed inside a role=group (fixed).
  // test.fail keeps the gate green now and turns red the day it is fixed, as a reminder to remove it.
  test('A11Y-02 Career Gantt bars use valid ARIA', async ({ site }) => {
    await site.open();
    expect(await site.a11y.ariaAttributeViolations('#career')).toEqual([]);
  });

  test('RSP-05 Controls work on a phone @mobile', async ({ site }) => {
    await site.open();
    expect(await site.home.overflow()).toBeLessThanOrEqual(1);
    await site.controls.toggleLanguage();
    await expect(site.home.html).toHaveAttribute('lang', 'de');
    await site.controls.toggleTheme();
    await expect(site.home.section('projects')).toBeAttached();
  });
});
