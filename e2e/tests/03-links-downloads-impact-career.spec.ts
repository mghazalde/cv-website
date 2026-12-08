import { test, expect } from '@playwright/test';
import { open, label, langBtn } from './helpers';

const LI = 'https://www.linkedin.com/in/mohamed-ghazal-309595194';
const GH = 'https://github.com/mghazalde';

test.describe('Hero buttons and profile links', () => {
  test.beforeEach(async ({ page }) => { await label('Hero buttons and profile links'); await open(page); });

  for (const [id, name, section] of [['LINK-01', 'See the impact', 'impact'], ['LINK-02', 'Explore the career', 'career'], ['LINK-03', 'Contact', 'contact']]) {
    test(`${id} "${name}" scrolls to ${section}`, async ({ page }) => {
      await page.locator('.cv-cta a.cv-btn', { hasText: new RegExp(`^${name}$`) }).click();
      await expect(page.locator(`#${section}`)).toBeInViewport({ timeout: 20_000 });
    });
  }

  test('LINK-04 LinkedIn link correct and safe', async ({ page }) => {
    const links = page.locator('a[aria-label="LinkedIn profile"]');
    await expect(links).toHaveCount(2);
    for (const a of await links.all()) {
      await expect(a).toHaveAttribute('href', LI);
      await expect(a).toHaveAttribute('target', '_blank');
      await expect(a).toHaveAttribute('rel', /noopener/);
      await expect(a).toHaveAttribute('rel', /noreferrer/);
    }
  });

  test('LINK-05 GitHub link correct and safe', async ({ page }) => {
    const links = page.locator('a[aria-label="GitHub profile"]');
    await expect(links).toHaveCount(2);
    for (const a of await links.all()) {
      await expect(a).toHaveAttribute('href', GH);
      await expect(a).toHaveAttribute('target', '_blank');
      await expect(a).toHaveAttribute('rel', /noopener noreferrer/);
    }
  });

  test('LINK-06 Email link is a prefilled mailto', async ({ page }) => {
    const links = page.locator('a[aria-label="Send an email"]');
    await expect(links).toHaveCount(2);
    for (const a of await links.all()) await expect(a).toHaveAttribute('href', 'mailto:m.aa.ghazal@gmail.com');
    await expect(page.locator('#more a.cv-lnk[href^="mailto:"]')).toContainText('m.aa.ghazal@gmail.com');
  });
});

test.describe('CV download', () => {
  test.beforeEach(async ({ page }) => { await label('CV download'); await open(page); });

  for (const [id, lang, path] of [['PDF-01', 'English', '/Mohamed_Ghazal_CV.pdf'], ['PDF-02', 'German', '/Mohamed_Ghazal_CV_DE.pdf']]) {
    test(`${id} ${lang} PDF downloads and is valid @smoke`, async ({ page, request }) => {
      if (lang === 'German') await langBtn(page).click();
      const dl = page.waitForEvent('download');
      await page.locator('a.cv-btn[download]').click();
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

  test('PDF-03 Both download buttons deliver the same file', async ({ page }) => {
    for (const l of ['en', 'de']) {
      if (l === 'de') await langBtn(page).click();
      const hrefs = await page.locator('a[download]').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
      expect(hrefs.length).toBeGreaterThanOrEqual(2);
      expect(new Set(hrefs).size).toBe(1);
      expect(hrefs[0]).toBe(l === 'de' ? '/Mohamed_Ghazal_CV_DE.pdf' : '/Mohamed_Ghazal_CV.pdf');
    }
  });
});

test.describe('Impact section', () => {
  test.beforeEach(async ({ page }) => { await label('Impact section'); await open(page); });

  test('IMP-01 Suite race animation plays and settles', async ({ page }) => {
    await expect(page.locator('#impact .cv-clock')).toHaveText('T + 180 min');
    await page.getByRole('button', { name: 'Run both suites' }).click();
    await expect(page.getByRole('button', { name: 'Run again' }).first()).toBeVisible();
    await expect(page.locator('#impact .cv-clock')).toHaveText('T + 180 min', { timeout: 20_000 });
    await expect(page.locator('#impact .cv-lanelabel').nth(0)).toContainText('180 min');
    await expect(page.locator('#impact .cv-lanelabel').nth(1)).toContainText('45 min');
    await expect(page.locator('#impact h2')).toContainText('three hours down to 45 minutes');
  });

  test('IMP-02 Replay restarts the pipeline animation', async ({ page }) => {
    const replay = page.getByRole('button', { name: 'Replay pipeline' });
    const items = page.locator('.cv-pipe:has(.cv-pipere) .cv-pipelist li');
    await expect(items.first()).toHaveClass(/is-done/, { timeout: 10_000 });
    await expect(items.last()).toHaveClass(/is-done/, { timeout: 10_000 });
    await replay.click();
    await expect(page.locator('.cv-pipe:has(.cv-pipere) .cv-pipelist li.is-run')).toHaveCount(1, { timeout: 3000 });
    await expect(items.last()).not.toHaveClass(/is-done/);
    await expect(items.last()).toHaveClass(/is-done/, { timeout: 10_000 });
  });

  test('IMP-03 Result rings render with accessible labels', async ({ page }) => {
    await expect(page.locator('#impact svg[aria-label="Runtime reduced by 75 percent"]')).toBeVisible();
    await expect(page.locator('#impact svg[aria-label="Flaky-test rate 3 percent"]')).toBeVisible();
    await expect(page.locator('#impact svg.cv-ring')).toHaveCount(2);
  });
});

test.describe('Career timeline', () => {
  test.beforeEach(async ({ page }) => { await label('Career timeline'); await open(page); });
  const bars = (p: any) => p.locator('.cv-gbar');

  test('CAR-01 Gantt renders all roles', async ({ page }) => {
    expect(await bars(page).count()).toBeGreaterThanOrEqual(6);
    for (const b of await bars(page).all()) expect((await b.boundingBox())!.width).toBeGreaterThan(2);
  });

  test('CAR-02 Selecting a role shows its detail', async ({ page }) => {
    await bars(page).nth(2).click();
    await expect(bars(page).nth(2)).toHaveClass(/is-sel/);
    await expect(page.locator('#career .cv-detail h3')).toHaveText('Senior Software Test Engineer');
    await expect(page.locator('#career .cv-detail li').first()).toBeVisible();
  });

  test('CAR-03 Selection toggles and switches', async ({ page }) => {
    await bars(page).nth(2).click();
    await expect(bars(page).nth(2)).toHaveClass(/is-sel/);
    await bars(page).nth(0).click();
    await expect(bars(page).nth(0)).toHaveClass(/is-sel/);
    await expect(page.locator('#career .cv-detail h3')).toHaveText('System and IT Engineer');
    await bars(page).nth(5).click();
    await expect(bars(page).nth(0)).not.toHaveClass(/is-sel/);
    await expect(page.locator('#career .cv-detail h3')).toHaveText('Test Automation Team Lead');
  });

  // Known gap vs the written case: clicking the selected bar again keeps it selected.
  test('CAR-03b Clicking the selected bar again deselects it (known gap, expected to fail)', async ({ page }) => {
    test.fail(true, 'Selected role bar stays selected on a second click');
    await bars(page).nth(2).click();
    await bars(page).nth(2).click();
    await expect(bars(page).nth(2)).not.toHaveClass(/is-sel/, { timeout: 2000 });
  });

  test('CAR-04 Focus share bar renders', async ({ page }) => {
    const chart = page.locator('#career [aria-label*="Share of career time"]');
    await expect(chart.first()).toBeVisible();
    await expect(chart.first()).toHaveAttribute('aria-label', /.{20,}/);
  });
});
