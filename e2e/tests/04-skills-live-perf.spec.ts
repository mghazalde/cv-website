import { test, expect, CvSite } from './fixtures';
import { execFileSync } from 'node:child_process';
import { label, history } from './helpers';

test.describe('Skills', () => {
  test.beforeEach(async ({ site }) => { await label('Skills'); await site.open(); });

  test('SKL-01 All skill groups render', async ({ site }) => {
    expect(await site.skills.tags.count()).toBeGreaterThanOrEqual(30);
    expect(await site.skills.groups.count()).toBeGreaterThanOrEqual(9);
  });

  test('SKL-02 Search filters the skills', async ({ site }) => {
    const { skills } = site;
    const groups = await skills.groups.count();
    await skills.search.fill('Jenkins');
    await expect(skills.tag('Jenkins')).toBeVisible();
    for (const t of await skills.tags.all()) await expect(t).toContainText(/jenkins/i);
    expect(await skills.groups.count()).toBeLessThan(groups);
  });

  test('SKL-03 No-match search degrades gracefully', async ({ site }) => {
    const errors = site.home.recordPageErrors();
    await site.skills.search.fill('zzzz-no-match');
    await expect(site.skills.tags).toHaveCount(0);
    await expect(site.skills.heading).toBeVisible();
    expect(await site.skills.overflow()).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });

  test('SKL-04 Clearing restores everything', async ({ site }) => {
    const { skills } = site;
    const n = await skills.tags.count();
    const g = await skills.groups.count();
    await skills.search.fill('Jenkins');
    await skills.search.fill('');
    await expect(skills.tags).toHaveCount(n);
    await expect(skills.groups).toHaveCount(g);
  });

  test('SKL-06 Mobile lists Appium and the hands-on tools together; the AI-assisted caption names only the five', async ({ site }) => {
    const { skills } = site;
    const mobile = skills.group(/^Mobile$/);
    await expect(mobile.tags).toHaveText(['Appium', 'Maestro', 'Mobilewright', 'Espresso', 'XCUITest', 'Detox']);
    await expect(skills.section).not.toContainText('Ria Money Transfer app');
    await expect(skills.section).not.toContainText('epay Green Card app');
    await expect(skills.section).not.toContainText(/demo/i);
    await expect(mobile.caption).toHaveText('Maestro to Detox: hands-on projects, built with AI assistance.');
    await mobile.open('Appium');
    await expect(mobile.roleBlocks).toContainText('Manually tested');
    await expect(mobile.note).toContainText('personal project');
    await expect(mobile.proof).not.toContainText(/AI assistance|hands-on/i);
    await expect(mobile.link('View the repo on GitHub')).toHaveAttribute('href', 'https://github.com/mghazalde/appium-webdriverio-android-demo');
    await expect(mobile.link('View the Allure report')).toHaveAttribute('href', 'https://mghazalde.github.io/appium-webdriverio-android-demo/');
    await mobile.careerRolesButton.click();
    const matchingRole = site.career.cards.filter({ hasText: /2020–2022/ });
    await expect(matchingRole).toHaveClass(/is-hl/);
    await expect(matchingRole).toBeInViewport();
    await mobile.open('Maestro');
    await expect(mobile.note).toContainText('Built with AI assistance');
    await expect(mobile.link('View the repo on GitHub')).toHaveAttribute('href', 'https://github.com/mghazalde/maestro-android-demo');
    await site.controls.toggleLanguage();
    await expect(mobile.caption).toHaveText('Maestro bis Detox: praktische Projekte, mit KI-Unterstützung entwickelt.');
    await expect(mobile.link('Repo auf GitHub ansehen')).toBeVisible();
    await expect(skills.section).not.toContainText(/demo/i);
  });

  test('SKL-05 Group filter chips narrow the list; clicking a skill shows CV evidence', async ({ site }) => {
    const { skills } = site;
    await skills.groupChip(/^Performance and monitoring$/).click();
    await expect(skills.tag('JMeter')).toBeVisible();
    await expect(skills.tag('Selenium')).toHaveCount(0);
    await skills.groupChip(/^All$/).click();
    const before = await skills.text();
    await skills.tag('Playwright').first().click();
    await expect(skills.tag('Playwright').first()).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(async () => (await skills.text()) !== before).toBeTruthy();
  });
});

test.describe('Live test', () => {
  test.beforeEach(async ({ site }) => { test.setTimeout(90_000); await label('Live test'); await site.open(); });

  test('LIV-01 Run tests executes the 10 checks sequentially @smoke', async ({ site }) => {
    const live = site.liveTest;
    await expect(live.terminal).toContainText('cvtest run --all');
    await live.run();
    await expect(live.runButton).toBeDisabled();
    await expect(live.runButton).toHaveText('Running...');
    await live.waitForFinish();
    expect((await live.terminalText()).match(/\$ cvtest check /g)).toHaveLength(10);
    await expect(live.runButton).toBeEnabled();
  });

  test('LIV-02 Every check reports pass with detail and duration', async ({ site }) => {
    await site.liveTest.run();
    await site.liveTest.waitForFinish();
    const text = await site.liveTest.terminalText();
    expect((text.match(/✓/g) || []).length).toBe(10);
    expect(text).not.toMatch(/✗|✕|FAIL/);
    expect((text.match(/\d+ ms/g) || []).length).toBeGreaterThanOrEqual(10);
  });

  test('LIV-03 Summary and Run again', async ({ site }) => {
    const live = site.liveTest;
    await live.run();
    await live.waitForFinish();
    await expect(live.footer).toContainText('10 of 10 passed');
    await expect(live.runButton).toHaveText('Run again');
    await live.run();
    await expect(live.runButton).toHaveText('Running...');
    await live.waitForFinish();
    expect((await live.terminalText()).match(/\$ cvtest run --all/g)!.length).toBeGreaterThanOrEqual(1);
  });

  test('LIV-06 Results appear one by one, also with reduced motion', async ({ browser }) => {
    for (const rm of ['no-preference', 'reduce'] as const) {
      const ctx = await browser.newContext({ reducedMotion: rm });
      const site = new CvSite(await ctx.newPage());
      await site.open();
      const { seen, elapsedMs } = await site.liveTest.watchReveal();
      expect(seen.has(10)).toBeTruthy();
      expect(seen.size, 'results revealed in at least 6 distinct steps (' + rm + ')').toBeGreaterThanOrEqual(6);
      expect(elapsedMs, 'run takes at least 4 s so it feels like a real run').toBeGreaterThan(4000);
      await ctx.close();
    }
  });

  test('LIV-05 Each check shows its real Playwright spec and links the CI report', async ({ site }) => {
    const live = site.liveTest;
    await expect(live.specNote).toContainText('runs in CI');
    await expect(live.specNote.getByRole('link', { name: /Allure/ })).toHaveAttribute('href', 'https://mghazalde.github.io/cv-website/latest/');
    await live.run();
    await live.waitForFinish();
    await expect(live.specs).toHaveCount(10);
    const ids = await live.specIds.allInnerTexts();
    expect(ids.map((t) => t.split(' ')[0])).toEqual(['PDF-01', 'CRD-02', 'NAV-02', 'STYLE-01', 'LANG-02', 'THEME-01', 'LIFECYCLE-01', 'STYLE-02', 'SM-01', 'CRD-03']);
    for (const pre of await live.specCode()) expect(pre).toMatch(/test\(|for \(/);
    await expect(live.specIds.first()).toHaveAttribute('href', /^https:\/\/github\.com\/mghazalde\/cv-website\/blob\/main\/e2e\/tests\//);
    // the spec code lives inside the terminal: no page-level overflow
    expect(await live.overflow()).toBeLessThanOrEqual(1);
  });

  test('LIV-06 Spec labels are localized in German', async ({ site }) => {
    const live = site.liveTest;
    await site.controls.toggleLanguage();
    await expect(site.home.html).toHaveAttribute('lang', 'de');
    await expect(live.specNote).toContainText('läuft bei jedem Push in der CI');
    await live.run();
    await expect(live.okFooter).toBeVisible({ timeout: 30_000 }); // footer text is German here
    await expect(live.specLabel.first()).toHaveText('Playwright-Spec');
  });

  test('SPEC-SYNC site/specs.json matches the real spec files', async () => {
    // fails when a spec changed but `node scripts/build-specs.mjs` was not run
    expect(() => execFileSync('node', ['../scripts/build-specs.mjs', '--check'], { cwd: __dirname + '/..', stdio: 'pipe' })).not.toThrow();
  });

  test('LIV-04 Failures are shown, not hidden', async ({ site }) => {
    const live = site.liveTest;
    await live.replaceGermanPdfWithHtml();
    await live.run();
    await live.waitForFinish();
    await expect(live.footer).not.toContainText('10 of 10 passed');
    const text = await live.terminalText();
    expect(text).toMatch(/✗|✕|✖|FAIL|fail/i);
    await expect(live.footer).toContainText('1 failed, 9 passed');
    await expect(live.terminal).toContainText('Invalid response: DE');
  });
});

test.describe('Performance panel', () => {
  test.beforeEach(async () => { await label('Performance panel'); });

  test('PRF-01 Panel loads with real run data', async ({ site }) => {
    await site.open();
    const stats = site.performance.stats;
    await expect(stats).toHaveCount(5);
    await expect(stats.nth(0)).toContainText(/\d+ ms/);
    await expect(stats.nth(1)).toContainText(/\d+ ms/);
    await expect(stats.nth(3)).toContainText(/\d+(\.\d+)? %/);
    await expect(stats.nth(4)).toContainText(/\d+/);
    await expect(site.performance.meta).toContainText(/Latest run/);
  });

  test('PRF-02 Both charts render', async ({ site, request }) => {
    const h = await history(request);
    await site.open();
    await expect(site.performance.responseChart).toBeVisible();
    await expect(site.performance.requestBars).toHaveCount(5);
    await expect(site.performance.meta).toContainText(`${Math.min(h.length, 30)} runs`);
  });

  test('PRF-06 Time axis shows run times, not the same date twice', async ({ site }) => {
    await site.open();
    await site.performance.scrollIntoView();
    const ticks = site.performance.ticks;
    await expect(ticks.first()).toBeVisible();
    const txt = await ticks.allTextContents();
    expect(txt.length).toBeGreaterThanOrEqual(2);
    for (const t of txt) expect(t).toMatch(/\d{2}:\d{2}/);
    expect(new Set(txt).size).toBe(txt.length);
  });

  test('PRF-03 GitHub run link points to an Actions run', async ({ site }) => {
    await site.open();
    const a = site.performance.runLink;
    await expect(a).toHaveAttribute('href', /^https:\/\/github\.com\/mghazalde\/cv-website\/actions\/runs\/\d+$/);
    await expect(a).toHaveAttribute('target', '_blank');
    await expect(a).toHaveAttribute('rel', /noopener/);
  });

  test('PRF-04 Numbers match the stored data', async ({ site, request }) => {
    const h = await history(request);
    expect(h.length).toBeGreaterThan(0);
    const last = h[h.length - 1];
    await site.open();
    // The numbers count up when they scroll into view, so poll until they settle.
    await site.performance.scrollIntoView();
    await expect.poll(() => site.performance.statNumbers(), { timeout: 10_000 })
      .toEqual([last.avg_ms, last.p95_ms, last.max_ms, last.error_pct, last.samples]);
    const last2 = await site.performance.metaRunHref();
    expect(JSON.stringify(h)).toContain(last2!.split('/').pop()!);
  });

  test('PRF-05 Missing data shows an honest empty state', async ({ site }) => {
    await site.performance.blockResultFiles();
    await site.open();
    await expect(site.performance.panel).toContainText(/no jmeter results/i);
    await expect(site.performance.statsBlock).toHaveCount(0);
  });
});
