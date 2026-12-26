import { test, expect } from './fixtures';

for (const language of ['en', 'de'] as const) {
  test(`Interactive Projects becomes the current section in ${language} @mobile`, async ({ site }) => {
    const app = site.interactive;
    await app.open();
    if (language === 'de') await app.language.click();
    await expect(app.html).toHaveAttribute('lang', language);
    await app.chooseProjects();
    await expect(app.projectsHeading).toBeFocused();
    const current = (await app.quickProjects.isVisible()) ? app.quickCurrent : app.menuCurrent;
    await expect(current).toHaveCount(1);
    await expect(current).toHaveAttribute('href', '#projects');
    expect((await app.currentUrl()).hash).toBe('');
  });
}

test('Interactive Projects deep link and subsequent scroll update the section @mobile', async ({ site }) => {
  const app = site.interactive;
  await app.reduceMotion();
  await app.openPath('/#projects');
  await expect(app.projectsHeading).toBeInViewport();
  const current = (await app.quickProjects.isVisible()) ? app.quickCurrent : app.menuCurrent;
  await expect(current).toHaveAttribute('href', '#projects');
  await app.scrollPastProjects();
  await expect(current).toHaveAttribute('href', '#career');
  expect((await app.currentUrl()).hash).toBe('#projects');
});

for (const view of ['Interactive', 'Classic'] as const) {
  for (const language of ['en', 'de'] as const) {
    test(`${view} exposed controls include their visible labels in ${language} @mobile`, async ({ site }) => {
      const app = site.interactive;
      await app.openPath(view === 'Interactive' ? '/' : '/classic/');
      if (language === 'de') {
        await (view === 'Interactive' ? app.language : site.controls.langBtn).click();
      }
      await expect(app.html).toHaveAttribute('lang', language);
      const links = view === 'Interactive' ? site.contact.interactiveContactLinks : site.contact.classicContactLinks;
      const names = view === 'Interactive'
        ? [language === 'de' ? /^E-Mail\b.*m\.aa\.ghazal@gmail\.com$/i : /^Email\b.*m\.aa\.ghazal@gmail\.com$/i,
          /^LinkedIn\b.*mohamed-ghazal-309595194$/i, /^GitHub\b.*mghazalde$/i]
        : [/^m\.aa\.ghazal@gmail\.com$/, /^mohamed-ghazal-309595194$/, /^mghazalde$/];
      await expect(links).toHaveCount(view === 'Interactive' ? 4 : 3);
      for (const [i, name] of names.entries()) await expect(links.nth(i)).toHaveAccessibleName(name);
      expect(await site.a11y.labelInNameViolations()).toEqual([]);
    });
  }
}

test('Interactive Methods rail works with Tab, Enter and Space on a narrow screen @mobile', async ({ site }) => {
  const app = site.interactive;
  await app.setViewport(390, 844);
  await app.reduceMotion();
  await app.openPath('/#approaches');
  await expect(app.methodsPrevious).toBeDisabled();
  await expect(app.methodsNext).toHaveAccessibleName('Next card: Delivery and testing approaches');
  await app.methodsNext.focus();
  await app.keyboard('Enter');
  await expect.poll(() => app.methodRailOffset()).toBeGreaterThan(0);
  await expect(app.methodsNext).toBeFocused();
  await app.keyboard('Shift+Tab');
  await expect(app.methodsPrevious).toBeFocused();
  await expect(app.methodsPrevious).toHaveAccessibleName('Previous card: Delivery and testing approaches');
  await app.keyboard('Space');
  await expect.poll(() => app.methodRailOffset()).toBe(0);
});
