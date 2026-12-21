import { test, expect } from '@playwright/test';

for (const [name, path] of [['Interactive', '/'], ['Classic', '/classic/']]) {
  test(`${name} refresh returns to the top instead of restoring Performance @mobile`, async ({ page }) => {
    await page.goto(path);
    const heading = page.getByRole('heading', { level: 1, name: /Mohamed Ghazal/i });
    await expect(heading).toBeInViewport();
    expect(await page.evaluate(() => scrollY)).toBe(0);

    const chart = page.locator('#perf .cv-psvg');
    await expect(chart).toBeVisible();
    await chart.scrollIntoViewIfNeeded();
    await expect(chart).toBeInViewport();
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(0);

    await page.reload();
    await expect(heading).toBeInViewport();
    expect(await page.evaluate(() => scrollY)).toBe(0);
    // The chart redraws asynchronously; verify it can't shift the refreshed view.
    await expect(chart).toBeVisible();
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await expect(heading).toBeInViewport();
  });
}

test('Opening a shared Performance link jumps to the section; refresh returns home @mobile', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?view=portfolio#perf');
  const section = page.locator('#perf');
  await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
  await expect(page).toHaveURL(/\?view=portfolio#perf$/);

  await page.reload();
  await expect(section.locator('.cv-psvg')).toBeVisible();
  await expect(page).toHaveURL(/\?view=portfolio$/);
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await expect(page.getByRole('heading', { level: 1, name: /Mohamed Ghazal/i })).toBeInViewport();
});
