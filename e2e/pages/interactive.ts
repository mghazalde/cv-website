import { expect } from '@playwright/test';
import { BasePage } from './base';

/** The theme controls and preference behavior on Interactive Portfolio. */
export class InteractivePage extends BasePage {
  readonly html = this.locate('html');
  private readonly lightMode = this.page.getByRole('button', { name: 'Switch to light mode' });
  private readonly darkMode = this.page.getByRole('button', { name: 'Switch to dark mode' });

  async open() {
    await this.page.goto('/');
    await expect(this.page.getByRole('link', { name: 'Classic Portfolio', exact: true })).toBeVisible();
  }

  readonly projectsHeading = this.locate('#projects h2');
  readonly quickProjects = this.locate('.mg-nav-quick a[href="#projects"]');
  readonly quickCurrent = this.locate('.mg-nav-quick a[aria-current="location"]');
  readonly menu = this.locate('.mg-picker');
  readonly menuProjects = this.locate('#mg-section-list a[href="#projects"]');
  readonly menuCurrent = this.locate('#mg-section-list a[aria-current="location"]');
  readonly language = this.locate('.mg-tools button:has(.mg-lang)');
  readonly methodsRail = this.locate('#mg-methods-rail');
  readonly methodsPrevious = this.locate('button[aria-controls="mg-methods-rail"]').first();
  readonly methodsNext = this.locate('button[aria-controls="mg-methods-rail"]').last();

  async openPath(path: string) { await this.page.goto(path); }
  async chooseProjects() {
    if (await this.quickProjects.isVisible()) await this.quickProjects.click();
    else { await this.menu.click(); await this.menuProjects.click(); }
  }
  async reduceMotion() { await this.page.emulateMedia({ reducedMotion: 'reduce' }); }
  async currentUrl() { return new URL(this.page.url()); }
  async methodRailOffset() { return this.methodsRail.evaluate(el => el.scrollLeft); }
  async keyboard(key: string) { await this.page.keyboard.press(key); }
  async scrollPastProjects() {
    await this.locate('#career').evaluate(el => el.scrollIntoView({ block: 'start' }));
  }

  async chooseTheme(theme: 'light' | 'dark') {
    await (theme === 'light' ? this.lightMode : this.darkMode).click();
  }

  async blockThemeSaves() {
    await this.page.addInitScript(() => {
      const setItem = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key: string, value: string) {
        if (this === window.localStorage && key === 'cvtheme') {
          throw new DOMException('Theme save blocked by test', 'QuotaExceededError');
        }
        return setItem.call(this, key, value);
      };
    });
  }

  async savedTheme() {
    return this.page.evaluate(() => localStorage.getItem('cvtheme'));
  }

  /** Use a same-origin iframe so the browser emits a real sessionStorage event. */
  async writeSameNamedSessionPreference() {
    return this.page.evaluate(async () => {
      const iframe = document.createElement('iframe');
      iframe.hidden = true;
      document.body.append(iframe);
      const frame = iframe.contentWindow!;
      try {
        const received = new Promise<boolean>((resolve) => {
          function onStorage(event: StorageEvent) {
            if (event.key !== 'cvtheme') return;
            window.removeEventListener('storage', onStorage);
            resolve(event.storageArea === window.sessionStorage);
          }
          window.addEventListener('storage', onStorage);
        });
        frame.sessionStorage.setItem('cvtheme', 'dark');
        const isSessionEvent = await received;
        // Wait for React to paint any theme change caused by the event.
        await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
        return isSessionEvent;
      } finally {
        iframe.remove();
      }
    });
  }
}
