import { test, expect } from '@playwright/test';
import { label } from './helpers';

// The New Year greeting is date-gated, so every case sets the browser clock first.
const JAN_1 = new Date('2027-01-01T00:10:00');
const overlay = '[data-cv-newyear]';

// Automated browsers skip the greeting so it never slows the suite; ?newyear=1 forces it on.
function forced(path: string) {
  return path + (path.includes('?') ? '&' : '?') + 'newyear=1';
}

async function openOn(page: import('@playwright/test').Page, when: Date, path = '/') {
  await page.clock.setFixedTime(when);
  await page.goto(forced(path));
  return page.locator(overlay);
}

test('NY-01 Interactive opens on 1 January 2027 with the fireworks greeting @mobile', async ({page}) => {
  await label('New Year greeting');
  const box = await openOn(page, JAN_1);
  await expect(box).toBeVisible();
  await expect(box.getByText('Happy New Year', {exact: true})).toBeVisible();
  await expect(box.getByText('2027', {exact: true})).toBeVisible();
  await expect(box.locator('canvas')).toHaveCount(1);
  // it clears itself so nobody has to close it
  await expect(box).toHaveCount(0, {timeout: 12_000});
});

test('NY-02 Classic opens on 1 January 2027 with the fireworks greeting @mobile', async ({page}) => {
  await label('New Year greeting');
  const box = await openOn(page, JAN_1, '/classic/');
  await expect(box).toBeVisible();
  await expect(box.getByText('Happy New Year', {exact: true})).toBeVisible();
  await expect(box.locator('canvas')).toHaveCount(1);
});

test('NY-03 the greeting stays off every other day', async ({page}) => {
  await label('New Year greeting');
  for (const [path, when] of [
    ['/', new Date('2026-12-31T23:59:00')],
    ['/', new Date('2027-01-02T00:05:00')],
    ['/', new Date('2028-01-01T00:05:00')],
    ['/classic/', new Date('2026-12-31T23:59:00')],
    ['/classic/', new Date('2027-01-02T00:05:00')],
  ] as const) {
    const box = await openOn(page, when, path);
    await expect(box, `${path} on ${when.toISOString()}`).toHaveCount(0);
  }
});

test('NY-04 German visitors get the German greeting', async ({page}) => {
  await label('New Year greeting');
  await page.addInitScript(() => { try { localStorage.setItem('cvlang', 'de'); } catch (e) {} });
  const box = await openOn(page, JAN_1);
  await expect(box.getByText('Frohes neues Jahr', {exact: true})).toBeVisible();
  await expect(box.getByText('2027', {exact: true})).toBeVisible();
});

test('NY-05 the greeting never blocks the page underneath', async ({page}) => {
  await label('New Year greeting');
  const box = await openOn(page, JAN_1);
  await expect(box).toBeVisible();
  await page.getByRole('link', {name: 'Classic Portfolio', exact: true}).click();
  await expect(page).toHaveURL(/\/classic\/$/);
  await expect(page.locator('h1.cv-h1')).toBeVisible();
  await page.getByRole('link', {name: 'Interactive Portfolio', exact: true}).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('.mg-store-title h1')).toHaveText('Mohamed Ghazal');
});

test('NY-07 an automated browser gets no greeting, so the suite is not slowed', async ({page}) => {
  await label('New Year greeting');
  await page.clock.setFixedTime(JAN_1);
  await page.goto('/');
  await expect(page.locator('.mg-store-title h1')).toBeVisible();
  await expect(page.locator(overlay)).toHaveCount(0);
});

test('NY-06 reduced motion keeps the greeting without the animation', async ({page}) => {
  await label('New Year greeting');
  await page.emulateMedia({reducedMotion: 'reduce'});
  const box = await openOn(page, JAN_1);
  await expect(box).toBeVisible();
  await expect(box.getByText('Happy New Year', {exact: true})).toBeVisible();
  await expect(box.locator('canvas')).toHaveCount(0);
});
