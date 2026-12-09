import { Page, Locator } from '@playwright/test';

/** Shared by every page object: holds the Playwright page and a few measuring helpers. */
export abstract class BasePage {
  constructor(readonly page: Page) {}

  protected locate(selector: string): Locator {
    return this.page.locator(selector);
  }
  /** Any element by CSS selector, for checks that loop over a list of selectors. */
  byCss(selector: string): Locator {
    return this.page.locator(selector);
  }
  /** Horizontal overflow of the document in px (0 or 1 means none). */
  async overflow(): Promise<number> {
    return this.page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  }
  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }
  async scrollToMiddle() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
  }
  async scrollToY(y: number) {
    await this.page.evaluate((v) => window.scrollTo(0, v), y);
  }
  async setViewport(width: number, height: number) {
    await this.page.setViewportSize({ width, height });
  }
  async opacityOf(target: Locator): Promise<string> {
    return target.evaluate((e) => getComputedStyle(e).opacity);
  }
  /** Opacity of the ::after tooltip bubble that data-tip elements show on hover. */
  async tooltipOpacity(target: Locator): Promise<string> {
    return target.evaluate((e) => getComputedStyle(e, '::after').opacity);
  }
}
