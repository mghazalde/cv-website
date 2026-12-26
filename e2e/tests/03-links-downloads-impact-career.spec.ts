import { test, expect } from './fixtures';
import { label } from './helpers';

const LI = 'https://www.linkedin.com/in/mohamed-ghazal-309595194';
const GH = 'https://github.com/mghazalde';

test.describe('Hero buttons and profile links', () => {
  test.beforeEach(async ({ site }) => { await label('Hero buttons and profile links'); await site.open(); });

  for (const [id, name, section] of [['LINK-01', 'See the impact', 'impact'], ['LINK-02', 'Explore the career', 'career'], ['LINK-03', 'Contact', 'contact']]) {
    test(`${id} "${name}" scrolls to ${section}`, async ({ site }) => {
      await site.home.ctaButton(name).click();
      await expect(site.home.section(section)).toBeInViewport({ timeout: 20_000 });
    });
  }

  test('LINK-04 LinkedIn link correct and safe', async ({ site }) => {
    const links = site.contact.linkedinLinks;
    await expect(links).toHaveCount(1); // contact list only, the hero icon was removed
    for (const a of await links.all()) {
      await expect(a).toHaveAttribute('href', LI);
      await expect(a).toHaveAttribute('target', '_blank');
      await expect(a).toHaveAttribute('rel', /noopener/);
      await expect(a).toHaveAttribute('rel', /noreferrer/);
    }
  });

  test('LINK-05 GitHub link correct and safe', async ({ site }) => {
    const links = site.contact.githubLinks;
    await expect(links).toHaveCount(1); // contact list only, the hero icon was removed
    for (const a of await links.all()) {
      await expect(a).toHaveAttribute('href', GH);
      await expect(a).toHaveAttribute('target', '_blank');
      await expect(a).toHaveAttribute('rel', /noopener noreferrer/);
    }
  });

  test('LINK-06 Email link is a prefilled mailto', async ({ site }) => {
    const links = site.contact.emailLinks;
    await expect(links).toHaveCount(1);
    for (const a of await links.all()) await expect(a).toHaveAttribute('href', 'mailto:m.aa.ghazal@gmail.com');
    await expect(site.contact.mailtoLink).toContainText('m.aa.ghazal@gmail.com');
  });
});

test.describe('CV download', () => {
  test.beforeEach(async ({ site }) => { await label('CV download'); await site.open(); });

  for (const [id, lang, path] of [['PDF-01', 'English', '/Mohamed_Ghazal_CV.pdf'], ['PDF-02', 'German', '/Mohamed_Ghazal_CV_DE.pdf']]) {
    test(`${id} ${lang} PDF downloads and is valid @smoke`, async ({ site, request }) => {
      if (lang === 'German') await site.controls.toggleLanguage();
      const dl = site.page.waitForEvent('download');
      await site.home.downloadFab.click();
      const d = await dl;
      expect(d.suggestedFilename()).toBe(path.slice(1));
      const res = await request.get(path);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toContain('pdf');
      const body = await res.body();
      expect(body.subarray(0, 5).toString()).toBe('%PDF-');
      expect(body.length).toBeGreaterThan(20_000);
    });
  }

  test('PDF-03 Both download buttons deliver the same file', async ({ site }) => {
    await site.home.waitForDownloadLinks();
    for (const l of ['en', 'de']) {
      if (l === 'de') await site.controls.toggleLanguage();
      const hrefs = await site.home.downloadTargets();
      expect(hrefs.length).toBeGreaterThanOrEqual(2);
      expect(new Set(hrefs).size).toBe(1);
      expect(hrefs[0]).toBe(l === 'de' ? '/Mohamed_Ghazal_CV_DE.pdf' : '/Mohamed_Ghazal_CV.pdf');
    }
  });
});

test.describe('Impact section', () => {
  test.beforeEach(async ({ site }) => { await label('Impact section'); await site.open(); });

  test('IMP-01 Suite race animation plays and settles', async ({ site }) => {
    const impact = site.impact;
    await expect(impact.clock).toHaveText('T + 180 min');
    await impact.runBoth.click();
    await expect(impact.runAgain).toBeVisible();
    await expect(impact.clock).toHaveText('T + 180 min', { timeout: 20_000 });
    await expect(impact.laneLabels.nth(0)).toContainText('180 min');
    await expect(impact.laneLabels.nth(1)).toContainText('45 min');
    await expect(impact.heading).toContainText('three hours down to 45 minutes');
  });

  test('IMP-02 Replay restarts the pipeline animation', async ({ site }) => {
    const items = site.impact.pipeItems;
    await expect(items.first()).toHaveClass(/is-done/, { timeout: 10_000 });
    await expect(items.last()).toHaveClass(/is-done/, { timeout: 10_000 });
    await site.impact.replay.click();
    await expect(site.impact.runningItems).toHaveCount(1, { timeout: 3000 });
    await expect(items.last()).not.toHaveClass(/is-done/);
    await expect(items.last()).toHaveClass(/is-done/, { timeout: 10_000 });
  });

  test('IMP-03 Result rings render with accessible labels', async ({ site }) => {
    await expect(site.impact.ring('Runtime reduced by 75 percent')).toBeVisible();
    await expect(site.impact.ring('Flaky-test rate 3 percent')).toBeVisible();
    await expect(site.impact.rings).toHaveCount(2);
  });
});

test.describe('Career roles', () => {
  test.beforeEach(async ({ site }) => { await label('Career roles'); await site.open(); });

  test('CAR-01 Six role cards render without a timeline', async ({ site }) => {
    await expect(site.career.cards).toHaveCount(6);
    await expect(site.career.panel.locator('.cv-gantt, .cv-axis, .cv-gbar, .cv-glabel')).toHaveCount(0);
    for (const card of await site.career.cards.all()) await expect(card).toBeVisible();
  });

  test('CAR-02 Selecting a role shows its detail', async ({ site }) => {
    const { career } = site;
    await career.selectCard(3);
    await expect(career.card(3)).toHaveAttribute('aria-expanded', 'true');
    await expect(career.detailTitle).toHaveText('Senior Software Test Engineer');
    await expect(career.detailItems.first()).toBeVisible();
  });

  test('CAR-03 Selection toggles and switches', async ({ site }) => {
    const { career } = site;
    await career.selectCard(3);
    await expect(career.card(3)).toHaveAttribute('aria-expanded', 'true');
    await career.selectCard(5);
    await expect(career.card(3)).toHaveAttribute('aria-expanded', 'false');
    await expect(career.card(5)).toHaveAttribute('aria-expanded', 'true');
    await expect(career.detailTitle).toHaveText('System and IT Engineer');
    await career.selectCard(0);
    await expect(career.card(5)).toHaveAttribute('aria-expanded', 'false');
    await expect(career.detailTitle).toHaveText('Test Automation Team Lead');
  });

  test('CAR-03b Clicking the open card again closes it', async ({ site }) => {
    await site.career.selectCard(3);
    await expect(site.career.detail).toBeVisible();
    await site.career.selectCard(3);
    await expect(site.career.card(3)).toHaveAttribute('aria-expanded', 'false');
    await expect(site.career.detail).toBeHidden();
  });

  test('CAR-04 Focus share bar renders', async ({ site }) => {
    const chart = site.career.focusChart;
    await expect(chart.first()).toBeVisible();
    await expect(chart.first()).toHaveAttribute('aria-label', /.{20,}/);
  });
});
