import { test, expect } from './fixtures';

const projects = {
  Postman: 'postman-api-automation-demo',
  'REST Assured': 'rest-assured-api-automation-demo',
  'Playwright API': 'playwright-api-automation-demo',
};
const tools = Object.keys(projects) as Array<keyof typeof projects>;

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
    if (tool === 'Playwright API') {
      await expect(api.roleBlocks).toHaveCount(0);
    } else {
      await expect(api.roleBlocks).toContainText('Validated card management REST APIs');
      await expect(api.careerRolesButton).toBeVisible();
    }
  }
  await site.controls.toggleLanguage();
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(api.caption).toContainText('mit KI-Unterstützung');
  await expect(api.note).toContainText('Persönliches Projekt:');
  await expect(api.link('Repo auf GitHub ansehen')).toBeVisible();
  await expect(api.link('Allure-Report ansehen')).toBeVisible();
  await api.open('Payment-QA-Demo');
  await expect(api.note).toContainText('Abweichung von einem Cent');
  await expect(api.link('Repo auf GitHub ansehen')).toHaveAttribute('href', 'https://github.com/mghazalde/payment-qa-demo');
  await expect(api.roleBlocks).toHaveCount(0);
  expect(await site.skills.overflow()).toBeLessThanOrEqual(1);
});
