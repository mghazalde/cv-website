import { test, expect } from '@playwright/test';

test('STYLE-01 open and return without sign-in; inherit settings @mobile', async ({page}, info) => {
  const unrelated: string[] = [];
  page.on('request', request => {
    if (/\binstinct\.com\b/.test(request.url())) unrelated.push(request.url());
  });
  await page.goto('/');
  const control = page.getByRole('link', {name: 'Apple Style', exact: true});
  await expect(page.locator('#cv-theme + .cv-style-link')).toBeVisible();
  if (info.project.name === 'desktop') {
    await control.hover();
    await expect.poll(() => control.evaluate(el => getComputedStyle(el,'::after').visibility)).toBe('visible');
    expect(await control.evaluate(el => getComputedStyle(el,'::after').content)).toBe('"Apple Style"');
    await control.focus();
    await page.keyboard.press('Enter');
  } else {
    await control.tap();
  }
  await expect(page).toHaveURL(/\/apple-style\/$/);
  await expect(page.locator('main h1')).toHaveText(/Mohamed\s*Ghazal/);
  expect(page.frames()).toHaveLength(1);
  await expect(page.locator('.cv-proj')).toHaveCount(8);
  await page.getByRole('button',{name:'Auf Deutsch wechseln'}).click();
  await page.getByRole('button',{name:'Hellmodus einschalten'}).click();
  await expect(page.locator('html')).toHaveAttribute('lang','de');
  await expect(page.getByRole('link',{name:'Lebenslauf herunterladen (PDF)'})).toHaveAttribute('href','/Mohamed_Ghazal_CV_DE.pdf');
  await page.getByRole('link',{name:'Originalansicht',exact:true}).click();
  await expect(control).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang','de');
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  expect(unrelated).toEqual([]);
});

test('STYLE-02 direct anonymous route has no horizontal overflow @mobile', async ({page}) => {
  const response = await page.goto('/apple-style/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('main h1')).toHaveText(/Mohamed\s*Ghazal/);
  await expect(page.getByRole('link',{name:'Original Style',exact:true})).toHaveAttribute('href','/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(() => innerWidth + 1));
});

test('STYLE-03 browse the Store shelves and open a matching case study @mobile', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/apple-style/');
  await expect(page.getByRole('navigation',{name:'Browse by topic'}).getByRole('link')).toHaveCount(9);
  const highlights = page.locator('#mg-feature-rail');
  const next = page.getByRole('button',{name:'Next card: Highlights.'});
  const previous = page.getByRole('button',{name:'Previous card: Highlights.'});
  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();
  await next.click();
  await expect.poll(() => highlights.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await previous.click();
  await expect.poll(() => highlights.evaluate(el => el.scrollLeft)).toBe(0);
  await page.locator('#mg-project-shelf-rail').getByRole('link',{name:/SIMO Payment Switch/}).click();
  await expect(page.locator('#case-5')).toHaveAttribute('aria-expanded','true');
  await expect(page.locator('.cv-proj')).toHaveCount(8);
});
