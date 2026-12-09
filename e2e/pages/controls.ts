import { Locator } from '@playwright/test';
import { BasePage } from './base';

/** The language and theme buttons in the top bar. */
export class HeaderControls extends BasePage {
  readonly langBtn = this.locate('#cv-lang button');
  readonly themeBtn = this.locate('#cv-theme button');

  async toggleLanguage() {
    await this.langBtn.click();
  }
  async toggleTheme() {
    await this.themeBtn.click();
  }
  async currentTheme(): Promise<string | undefined> {
    return this.page.evaluate(() => document.documentElement.dataset.theme);
  }
  async emulateColorScheme(scheme: 'dark' | 'light') {
    await this.page.emulateMedia({ colorScheme: scheme });
  }
  /** Records every data-theme value the page goes through, from the first paint on. Call before opening the page. */
  async recordThemeChanges() {
    await this.page.addInitScript(() => {
      (window as any).__seen = [];
      new MutationObserver(() => (window as any).__seen.push(document.documentElement.dataset.theme))
        .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    });
  }
  async themesSeen(): Promise<string[]> {
    return this.page.evaluate(() => (window as any).__seen);
  }
  async langFontSize(): Promise<string> {
    return this.langBtn.evaluate((e) => getComputedStyle(e).fontSize);
  }
  async themeLabelWidth(): Promise<number> {
    return (await this.themeBtn.locator('span').boundingBox())!.width;
  }
  async borderTopWidth(selector: string): Promise<number> {
    return this.locate(selector).first().evaluate((e) => parseFloat(getComputedStyle(e).borderTopWidth));
  }
  /** Bounding boxes of the language and theme buttons (language first). */
  async rects(): Promise<any[]> {
    return this.locate('#cv-lang button, #cv-theme button').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()));
  }
  /** Tab to the control, press the key. */
  async pressOn(target: Locator, key: string) {
    await target.focus();
    await this.page.keyboard.press(key);
  }
}
