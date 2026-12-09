import { test, expect } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { open, label, langBtn, history } from './helpers';

test.describe('Skills', () => {
  test.beforeEach(async ({ page }) => { await label('Skills'); await open(page); });
  const tags = (p: any) => p.locator('#skills .cv-tag');
  const search = (p: any) => p.getByLabel('Search skills');

  test('SKL-01 All skill groups render', async ({ page }) => {
    expect(await tags(page).count()).toBeGreaterThanOrEqual(30);
    expect(await page.locator('#skills .cv-skillbox').count()).toBeGreaterThanOrEqual(9);
  });

  test('SKL-02 Search filters the skills', async ({ page }) => {
    const groups = await page.locator('#skills .cv-skillbox').count();
    await search(page).fill('Jenkins');
    await expect(tags(page).filter({ hasText: 'Jenkins' })).toBeVisible();
    for (const t of await tags(page).all()) await expect(t).toContainText(/jenkins/i);
    expect(await page.locator('#skills .cv-skillbox').count()).toBeLessThan(groups);
  });

  test('SKL-03 No-match search degrades gracefully', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await search(page).fill('zzzz-no-match');
    await expect(tags(page)).toHaveCount(0);
    await expect(page.locator('#skills h2')).toBeVisible();
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });

  test('SKL-04 Clearing restores everything', async ({ page }) => {
    const n = await tags(page).count();
    const g = await page.locator('#skills .cv-skillbox').count();
    await search(page).fill('Jenkins');
    await search(page).fill('');
    await expect(tags(page)).toHaveCount(n);
    await expect(page.locator('#skills .cv-skillbox')).toHaveCount(g);
  });

  test('SKL-06 Mobile lists Appium and the hands-on tools together; the AI-assisted caption names only the five', async ({ page }) => {
    const mobile = page.locator('#skills .cv-skillbox', { has: page.locator('b', { hasText: /^Mobile$/ }) });
    await expect(mobile.locator('.cv-tag')).toHaveText(['Appium', 'Maestro', 'Mobilewright', 'Espresso', 'XCUITest', 'Detox']);
    await expect(page.locator('#skills')).not.toContainText('Ria Money Transfer app');
    await expect(page.locator('#skills')).not.toContainText('epay Green Card app');
    await expect(page.locator('#skills')).not.toContainText(/demo/i);
    await expect(mobile.locator('.cv-gcap')).toHaveText('Maestro to Detox: hands-on projects, built with AI assistance.');
    await mobile.locator('.cv-tag', { hasText: 'Appium' }).click();
    await expect(mobile.locator('.cv-pr')).toContainText('Manually tested');
    await expect(mobile.locator('.cv-pnote')).toContainText('personal project');
    await expect(mobile.locator('.cv-proof')).not.toContainText(/AI assistance|hands-on/i);
    await expect(mobile.getByRole('link', { name: 'View the repo on GitHub' })).toHaveAttribute('href', 'https://github.com/mghazalde/appium-webdriverio-android-demo');
    await expect(mobile.getByRole('link', { name: 'View the Allure report' })).toHaveAttribute('href', 'https://mghazalde.github.io/appium-webdriverio-android-demo/');
    await expect(mobile.getByRole('button', { name: 'See it on the timeline' })).toBeVisible();
    await mobile.locator('.cv-tag', { hasText: 'Maestro' }).click();
    await expect(mobile.locator('.cv-pnote')).toContainText('Built with AI assistance');
    await expect(mobile.getByRole('link', { name: 'View the repo on GitHub' })).toHaveAttribute('href', 'https://github.com/mghazalde/maestro-android-demo');
    await langBtn(page).click();
    await expect(mobile.locator('.cv-gcap')).toHaveText('Maestro bis Detox: praktische Projekte, mit KI-Unterstützung entwickelt.');
    await expect(mobile.getByRole('link', { name: 'Repo auf GitHub ansehen' })).toBeVisible();
    await expect(page.locator('#skills')).not.toContainText(/demo/i);
  });

  test('SKL-05 Group filter chips narrow the list; clicking a skill shows CV evidence', async ({ page }) => {
    await page.locator('#skills .cv-chip', { hasText: /^Performance and monitoring$/ }).click();
    await expect(tags(page).filter({ hasText: 'JMeter' })).toBeVisible();
    await expect(tags(page).filter({ hasText: 'Selenium' })).toHaveCount(0);
    await page.locator('#skills .cv-chip', { hasText: /^All$/ }).click();
    const before = await page.locator('#skills').innerText();
    await tags(page).filter({ hasText: 'Playwright' }).first().click();
    await expect(tags(page).filter({ hasText: 'Playwright' }).first()).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(async () => (await page.locator('#skills').innerText()) !== before).toBeTruthy();
  });
});

test.describe('Live test', () => {
  test.beforeEach(async ({ page }) => { test.setTimeout(90_000); await label('Live test'); await open(page); });
  const term = (p: any) => p.locator('#tests .cv-term');
  const run = (p: any) => p.locator('#tests .cv-runbtn');
  const finish = (p: any) => expect(p.locator('#tests .cv-pipefoot')).toContainText(/\d+ of \d+ passed|\d+ failed, \d+ passed/, { timeout: 45_000 });

  test('LIV-01 Run tests executes the 10 checks sequentially @smoke', async ({ page }) => {
    await expect(term(page)).toContainText('cvtest run --all');
    await run(page).click();
    await expect(run(page)).toBeDisabled();
    await expect(run(page)).toHaveText('Running...');
    await finish(page);
    expect((await term(page).innerText()).match(/\$ cvtest check /g)).toHaveLength(10);
    await expect(run(page)).toBeEnabled();
  });

  test('LIV-02 Every check reports pass with detail and duration', async ({ page }) => {
    await run(page).click();
    await finish(page);
    const text = await term(page).innerText();
    expect((text.match(/✓/g) || []).length).toBe(10);
    expect(text).not.toMatch(/✗|✕|FAIL/);
    expect((text.match(/\d+ ms/g) || []).length).toBeGreaterThanOrEqual(10);
  });

  test('LIV-03 Summary and Run again', async ({ page }) => {
    await run(page).click();
    await finish(page);
    await expect(page.locator('#tests .cv-pipefoot')).toContainText('10 of 10 passed');
    await expect(run(page)).toHaveText('Run again');
    await run(page).click();
    await expect(run(page)).toHaveText('Running...');
    await finish(page);
    expect((await term(page).innerText()).match(/\$ cvtest run --all/g)!.length).toBeGreaterThanOrEqual(1);
  });

  test('LIV-06 Results appear one by one, also with reduced motion', async ({ browser }) => {
    for (const rm of ['no-preference', 'reduce'] as const) {
      const ctx = await browser.newContext({ reducedMotion: rm });
      const page = await ctx.newPage();
      await open(page);
      await run(page).click();
      const seen = new Set<number>();
      const t0 = Date.now();
      while (Date.now() - t0 < 40_000) {
        const n = ((await term(page).innerText()).match(/✓|✗/g) || []).length;
        seen.add(n);
        if (n >= 10) break;
        await page.waitForTimeout(100);
      }
      expect(seen.has(10)).toBeTruthy();
      expect(seen.size, 'results revealed in at least 6 distinct steps (' + rm + ')').toBeGreaterThanOrEqual(6);
      expect(Date.now() - t0, 'run takes at least 4 s so it feels like a real run').toBeGreaterThan(4000);
      await ctx.close();
    }
  });

  test('LIV-05 Each check shows its real Playwright spec and links the CI report', async ({ page }) => {
    const note = page.locator('#tests .cv-specnote');
    await expect(note).toContainText('runs in CI');
    await expect(note.getByRole('link', { name: /Allure/ })).toHaveAttribute('href', 'https://mghazalde.github.io/cv-website/latest/');
    await run(page).click();
    await finish(page);
    const specs = page.locator('#tests .cv-spec');
    await expect(specs).toHaveCount(10);
    const ids = await specs.locator('.cv-spech a').allInnerTexts();
    expect(ids.map((t) => t.split(' ')[0])).toEqual(['PDF-01', 'LINK-04', 'LINK-05', 'LINK-03', 'CAR-01', 'SKL-01', 'SM-03', 'SM-01', 'SM-02', 'CRD-03']);
    for (const pre of await specs.locator('pre').allInnerTexts()) expect(pre).toMatch(/test\(|for \(/);
    await expect(specs.locator('.cv-spech a').first()).toHaveAttribute('href', /^https:\/\/github\.com\/mghazalde\/cv-website\/blob\/main\/e2e\/tests\//);
    // the spec code lives inside the terminal: no page-level overflow
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
  });

  test('LIV-06 Spec labels are localized in German', async ({ page }) => {
    await langBtn(page).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(page.locator('#tests .cv-specnote')).toContainText('läuft bei jedem Push in der CI');
    await run(page).click();
    await expect(page.locator('#tests .cv-pipefoot.is-ok')).toBeVisible({ timeout: 30_000 }); // footer text is German here
    await expect(page.locator('#tests .cv-spech b').first()).toHaveText('Playwright-Spec');
  });

  test('SPEC-SYNC site/specs.json matches the real spec files', async () => {
    // fails when a spec changed but `node scripts/build-specs.mjs` was not run
    expect(() => execFileSync('node', ['../scripts/build-specs.mjs', '--check'], { cwd: __dirname + '/..', stdio: 'pipe' })).not.toThrow();
  });

  test('LIV-04 Failures are shown, not hidden', async ({ page }) => {
    await page.route('**/*.pdf', (r) => r.abort());
    await run(page).click();
    await finish(page);
    await expect(page.locator('#tests .cv-pipefoot')).not.toContainText('10 of 10 passed');
    const text = await term(page).innerText();
    expect(text).toMatch(/✗|✕|✖|FAIL|fail/i);
    await expect(page.locator('#tests .cv-pipefoot')).toContainText('1 failed, 9 passed');
  });
});

test.describe('Performance panel', () => {
  test.beforeEach(async ({ page }) => { await label('Performance panel'); });

  test('PRF-01 Panel loads with real run data', async ({ page }) => {
    await open(page);
    const stats = page.locator('#perf .cv-pstats > div');
    await expect(stats).toHaveCount(5);
    await expect(stats.nth(0)).toContainText(/\d+ ms/);
    await expect(stats.nth(1)).toContainText(/\d+ ms/);
    await expect(stats.nth(3)).toContainText(/\d+(\.\d+)? %/);
    await expect(stats.nth(4)).toContainText(/\d+/);
    await expect(page.locator('#perf .cv-pmeta')).toContainText(/Latest run/);
  });

  test('PRF-02 Both charts render', async ({ page, request }) => {
    const h = await history(request);
    await open(page);
    await expect(page.locator('#perf svg[aria-label="Response time per run (ms)"]')).toBeVisible();
    await expect(page.locator('#perf .cv-pbars[aria-label="Latest run by request (ms)"] .cv-pbar')).toHaveCount(5);
    await expect(page.locator('#perf .cv-pmeta')).toContainText(`${h.length} runs`);
  });

  test('PRF-06 Time axis shows run times, not the same date twice', async ({ page }) => {
    await open(page);
    await page.locator('#perf').scrollIntoViewIfNeeded();
    const ticks = page.locator('#perf .cv-ptick');
    await expect(ticks.first()).toBeVisible();
    const txt = await ticks.allTextContents();
    expect(txt.length).toBeGreaterThanOrEqual(2);
    for (const t of txt) expect(t).toMatch(/\d{2}:\d{2}/);
    expect(new Set(txt).size).toBe(txt.length);
  });

  test('PRF-03 GitHub run link points to an Actions run', async ({ page }) => {
    await open(page);
    const a = page.locator('#perf a.cv-lnk');
    await expect(a).toHaveAttribute('href', /^https:\/\/github\.com\/mghazalde\/cv-website\/actions\/runs\/\d+$/);
    await expect(a).toHaveAttribute('target', '_blank');
    await expect(a).toHaveAttribute('rel', /noopener/);
  });

  test('PRF-04 Numbers match the stored data', async ({ page, request }) => {
    const h = await history(request);
    expect(h.length).toBeGreaterThan(0);
    const last = h[h.length - 1];
    await open(page);
    // The numbers count up when they scroll into view, so poll until they settle.
    await page.locator('#perf').scrollIntoViewIfNeeded();
    await expect.poll(async () => (await page.locator('#perf .cv-pstats > div > b').allInnerTexts()).map((t) => parseFloat(t)), { timeout: 10_000 })
      .toEqual([last.avg_ms, last.p95_ms, last.max_ms, last.error_pct, last.samples]);
    const last2 = await page.locator('#perf .cv-pmeta a').getAttribute('href');
    expect(JSON.stringify(h)).toContain(last2!.split('/').pop()!);
  });

  test('PRF-05 Missing data shows an honest empty state', async ({ page }) => {
    await page.route('**/history.json*', (r) => r.abort());
    await page.route('**/latest.json*', (r) => r.abort());
    await open(page);
    await expect(page.locator('#perf')).toContainText(/no jmeter results/i);
    await expect(page.locator('#perf .cv-pstats')).toHaveCount(0);
  });
});
