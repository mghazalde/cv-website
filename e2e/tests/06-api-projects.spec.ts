import type { Locator } from '@playwright/test';
import { test, expect } from './fixtures';

const projects = {
  Postman: 'postman-api-automation-demo',
  'REST Assured': 'rest-assured-api-automation-demo',
  'Playwright API': 'playwright-api-automation-demo',
};
const tools = Object.keys(projects) as Array<keyof typeof projects>;
const paymentRepo = 'https://github.com/mghazalde/payment-qa-demo';
const paymentAllure = 'https://mghazalde.github.io/payment-qa-demo/';

async function expectEqualButtons(repo: Locator, report: Locator) {
  await expect(repo).toBeVisible();
  await expect(report).toBeVisible();
  const [a, b] = await Promise.all([repo.boundingBox(), report.boundingBox()]);
  expect(Math.abs(a!.width - b!.width)).toBeLessThan(1);
  expect(Math.abs(a!.height - b!.height)).toBeLessThan(1);
}



test('SKL-07 API projects are distinct from job evidence in English and German @mobile', async ({ site, page }) => {
  await site.open();
  await site.skills.groupChip(/^API$/).click();
  const api = site.skills.group(/^API$/);
  await expect(api.tags).toHaveText(['REST APIs', ...tools, 'Payment QA demo']);
  await expect(api.caption).toContainText('projects, built with AI assistance');
  for (const tool of tools) {
    await api.open(tool);
    await expect(api.note).toContainText('Personal project:');
    const repo = `https://github.com/mghazalde/${projects[tool]}`;
    await expect(api.link('View the repo on GitHub')).toHaveAttribute('href', repo);
    await expect(api.link('View the Allure report')).toHaveAttribute('href', `https://mghazalde.github.io/${projects[tool]}/`);
    await expectEqualButtons(api.link('View the repo on GitHub'), api.link('View the Allure report'));
    if (tool === 'Playwright API') {
      await expect(api.roleBlocks).toHaveCount(0);
    } else {
      await expect(api.roleBlocks).toContainText('Validated card management REST APIs');
      await expect(api.careerRolesButton).toBeVisible();
    }
  }
  await api.open('Payment QA demo');
  await expect(api.link('View the Allure report')).toHaveAttribute('href', paymentAllure);
  await api.open('Playwright API');
  await site.controls.toggleLanguage();
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(api.caption).toContainText('mit KI-Unterstützung');
  await expect(api.note).toContainText('Persönliches Projekt:');
  await expect(api.link('Repo auf GitHub ansehen')).toBeVisible();
  await expect(api.link('Allure-Report ansehen')).toBeVisible();
  await api.open('Payment-QA-Demo');
  await expect(api.note).toContainText('Abweichung von einem Cent');
  await expect(api.link('Repo auf GitHub ansehen')).toHaveAttribute('href', paymentRepo);
  await expect(api.link('Allure-Report ansehen')).toHaveAttribute('href', paymentAllure);
  await expectEqualButtons(api.link('Repo auf GitHub ansehen'), api.link('Allure-Report ansehen'));
  await expect(api.roleBlocks).toHaveCount(0);
  expect(await site.skills.overflow()).toBeLessThanOrEqual(1);
});


test('Interactive Payment QA demo links to its browser Allure report in both languages @mobile', async ({ site, page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#skills');
  await site.skills.openInteractiveGroup('API');
  const en = await site.skills.openInteractiveSkill('Payment QA demo');
  await expect(en.getByRole('link', { name: 'View the repo on GitHub' })).toHaveAttribute('href', paymentRepo);
  const report = en.getByRole('link', { name: 'View the Allure report' });
  await expect(report).toHaveAttribute('href', paymentAllure);
  await expect(report).toHaveAttribute('target', '_blank');
  await expectEqualButtons(en.getByRole('link', { name: 'View the repo on GitHub' }), report);
  await page.getByRole('button', { name: 'Auf Deutsch wechseln' }).click();
  const de = site.skills.section.getByRole('region', { name: 'Payment-QA-Demo', exact: true });
  await expect(de.getByRole('link', { name: 'Allure-Report ansehen' })).toHaveAttribute('href', paymentAllure);
});
