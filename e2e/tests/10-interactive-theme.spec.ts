import { CvSite, expect, test } from './fixtures';
import { label } from './helpers';

test.use({ colorScheme: 'dark' });

test('THEME-07 Interactive keeps an unsaved Light choice through a sessionStorage event @mobile', async ({ site, context }) => {
  await label('Interactive Portfolio theme');
  const { interactive } = site;

  await test.step('Choose Light even though saving the theme fails', async () => {
    await interactive.blockThemeSaves();
    await interactive.open();
    await expect(interactive.html).toHaveAttribute('data-theme', 'dark');
    await interactive.chooseTheme('light');
    await expect(interactive.html).toHaveAttribute('data-theme', 'light');
    expect(await interactive.savedTheme()).toBeNull();
  });

  await test.step('Ignore a same-key sessionStorage event', async () => {
    expect(await interactive.writeSameNamedSessionPreference()).toBe(true);
    await expect(interactive.html).toHaveAttribute('data-theme', 'light');
  });

  await test.step('Still synchronize real localStorage changes from another tab', async () => {
    const other = new CvSite(await context.newPage()).interactive;
    await other.open();
    await other.chooseTheme('light');
    expect(await other.savedTheme()).toBe('light');
    await other.chooseTheme('dark');
    expect(await other.savedTheme()).toBe('dark');
    await expect(interactive.html).toHaveAttribute('data-theme', 'dark');
  });
});
