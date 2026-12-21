import { expect, test } from '@playwright/test';

for (const lang of ['en', 'de']) {
  test(`Classic Career toggles all six roles in ${lang.toUpperCase()} @mobile`, async ({ page }, info) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(language => localStorage.setItem('cvlang', language), lang);
    await page.goto('/classic/');
    const career = page.locator('#career');
    const cards = career.locator('.cv-roles button');
    const timeline = career.locator('.cv-gantt button');
    const detail = career.locator('#cv-career-detail');
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(cards).toHaveCount(6);
    await expect(cards.first().locator('.cv-role-dates')).toHaveText(lang === 'de' ? '(2022–heute)' : '(2022–present)');
    await expect(timeline).toHaveCount(6);
    const activate = async (button: typeof cards) => {
      if (info.project.name === 'mobile') await button.tap();
      else await button.press('Enter');
    };
    const checkClosed = async () => {
      await expect(detail).toBeHidden();
      await expect(career.locator('button[aria-expanded="true"]')).toHaveCount(0);
      await expect(career.locator('button[aria-expanded="false"][aria-controls="cv-career-detail"]')).toHaveCount(12);
    };
    await checkClosed();
    for (let index = 0; index < 6; index++) {
      const card = cards.nth(index);
      const bar = timeline.nth(5 - index);
      await activate(card);
      await expect(card).toHaveAttribute('aria-expanded', 'true');
      await expect(bar).toHaveAttribute('aria-expanded', 'true');
      await expect(career.locator('.cv-roles button[aria-expanded="true"]')).toHaveCount(1);
      await expect(detail.locator('li').first()).toBeVisible();
      if (index === 0) await expect(detail.locator('.cv-dmeta')).toContainText(lang === 'de' ? 'München, Deutschland' : 'Munich, Germany');
      await activate(card);
      await checkClosed();
    }
    await activate(timeline.first());
    await expect(cards.last()).toHaveAttribute('aria-expanded', 'true');
    await activate(cards.first());
    await expect(cards.last()).toHaveAttribute('aria-expanded', 'false');
    await expect(timeline.last()).toHaveAttribute('aria-expanded', 'true');
    await activate(timeline.last());
    await checkClosed();
    await activate(cards.first());
    await page.reload();
    await checkClosed();
  });
}

test('Classic Career aligns with the left content edge and stays clear of the CV button on narrow screens @mobile', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('cvlang', 'de'));
  await page.goto('/classic/');
  const career = page.locator('#career');
  const card = career.locator('.cv-roles button').first();
  await card.click();
  const detail = career.locator('#cv-career-detail');
  await expect(detail).toBeVisible();
  for (const width of [320, 360, 361, 390, 430, 760]) {
    await page.setViewportSize({ width, height: 840 });
    await expect(card).toHaveCSS('text-align', 'left');
    await expect(detail.locator('h3')).toHaveCSS('text-align', /^(start|left)$/);
    const fab = (await page.locator('.cv-fab-dl').boundingBox())!;
    const content = (await page.locator('#impact').boundingBox())!;
    for (const element of [career, card, detail]) {
      const box = (await element.boundingBox())!;
      expect(Math.abs(box.x - content.x)).toBeLessThan(1);
      expect(box.x + box.width).toBeLessThan(fab.x);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});

for (const lang of ['en', 'de']) {
  test(`Classic Career text fits the cards in ${lang.toUpperCase()} @mobile`, async ({ page }, info) => {
    test.skip(info.project.name !== 'mobile', 'Checks narrow mobile widths');
    await page.addInitScript(language => localStorage.setItem('cvlang', language), lang);
    await page.goto('/classic/');
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    const career = page.locator('#career');
    const cards = career.locator('.cv-roles button');
    const detail = career.locator('#cv-career-detail');
    for (let role = 0; role < 6; role++) {
      await cards.nth(role).evaluate((el: HTMLButtonElement) => el.click());
      await expect(cards.nth(role)).toHaveAttribute('aria-expanded', 'true');
      await expect(detail.locator('li').first()).toBeVisible();
      for (const width of [320, 390, 430, 760]) {
        await page.setViewportSize({ width, height: 840 });
        const outside = await career.evaluate(el => {
          const texts = el.querySelectorAll('.cv-roles button, #cv-career-detail h3, #cv-career-detail .cv-dmeta, #cv-career-detail .cv-org, #cv-career-detail li');
          return Array.from(texts).filter(node => {
            const bounds = node.getBoundingClientRect();
            const range = document.createRange();
            range.selectNodeContents(node);
            return Array.from(range.getClientRects()).some(rect =>
              rect.left < bounds.left - 1 || rect.right > bounds.right + 1 ||
              rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1);
          }).map(node => node.textContent);
        });
        expect(outside, `role ${role + 1} at ${width}px`).toEqual([]);
        expect(await career.locator('.cv-roles .cv-role-dates').evaluateAll(dates => dates.every(date => {
          const range = document.createRange();
          range.selectNodeContents(date);
          return range.getClientRects().length === 1;
        }))).toBe(true);
      }
    }
  });
}
