import { test, expect } from './fixtures';

const pairedCards = [
  { en: 'Web automation', de: 'Web-Automatisierung', cards: ['Playwright (JavaScript/TypeScript)', 'Selenium', 'TDD/BDD', 'Cypress', 'Robot Framework'] },
  { en: 'Mobile', de: 'Mobile', cards: ['Appium'] },
  { en: 'API', de: 'API', cards: ['Postman', 'REST Assured', 'Playwright API', 'Payment QA demo'] },
] as const;

// The other paired cards describe personal demos only and have no matching career role.
const interactiveRoleButtonCount: Record<string, number> = {
  'Playwright (JavaScript/TypeScript)': 1,
  Selenium: 2,
  'TDD/BDD': 1,
  Appium: 1,
  Postman: 1,
  'REST Assured': 1,
};

for (const variant of ['Classic', 'Interactive'] as const) {
  for (const lang of ['en', 'de'] as const) {
    test(`SKL-08 ${variant} GitHub, Allure and any career buttons match on every paired card (${lang}) @mobile`, async ({ site, page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(locale => localStorage.setItem('cvlang', locale), lang);
      if (variant === 'Classic') await site.open();
      else await page.goto('/#skills');
      await expect(page.locator('html')).toHaveAttribute('lang', lang);

      for (const group of pairedCards) {
        const title = group[lang];
        const groupName = new RegExp(`^${title}$`);
        const classicGroup = site.skills.group(groupName);
        if (variant === 'Classic') await site.skills.groupChip(groupName).click();
        else await site.skills.openInteractiveGroup(title);

        for (const card of group.cards) {
          await test.step(`${title}: ${card}`, async () => {
            const label = card === 'Payment QA demo' && lang === 'de' ? 'Payment-QA-Demo' : card;
            const repoName = lang === 'de' ? 'Repo auf GitHub ansehen' : 'View the repo on GitHub';
            const reportName = lang === 'de' ? /^Allure-Reports? ansehen$/ : /^View the Allure reports?$/;
            if (variant === 'Classic') await classicGroup.open(label);
            const panel = variant === 'Interactive' ? await site.skills.openInteractiveSkill(label) : classicGroup.proof;
            const repo = panel.getByRole('link', { name: repoName, exact: true });
            const report = panel.getByRole('link', { name: reportName });
            await expect(repo).toHaveAttribute('href', /^https:\/\/github\.com\//);
            await expect(report).toHaveAttribute('href', /^https:\/\/mghazalde\.github\.io\//);
            await report.scrollIntoViewIfNeeded();
            const roleName = variant === 'Classic'
              ? (lang === 'de' ? /^Passende Karrierestationen ansehen$/ : /^See matching career roles$/)
              : (lang === 'de' ? /^Karrierekarte öffnen:/ : /^Open Career card:/);
            const roleButtons = panel.getByRole('button', { name: roleName });
            const roleCount = interactiveRoleButtonCount[card] ?? 0;
            await expect(roleButtons).toHaveCount(variant === 'Classic' ? Math.min(1, roleCount) : roleCount);
            await expect(repo).toBeVisible();
            const base = await repo.boundingBox();
            expect(base!.height).toBeGreaterThanOrEqual(44);
            for (const button of [report, ...(await roleButtons.all())]) {
              await expect(button).toBeVisible();
              const size = await button.boundingBox();
              expect(Math.abs(base!.width - size!.width)).toBeLessThan(1);
              expect(Math.abs(base!.height - size!.height)).toBeLessThan(1);
            }
          });
        }
      }
    });
  }
}
