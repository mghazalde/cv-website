import { expect, Locator } from '@playwright/test';
import { BasePage } from './base';

export const SECTIONS = ['impact', 'career', 'lifecycle', 'skills', 'tests', 'domain', 'projects', 'more'];

/** The top navigation bar: text links on desktop, burger menu on a phone, scroll progress. */
export class NavBar extends BasePage {
  readonly bar = this.locate('nav.cv-nav');
  readonly barBuilt = this.locate('nav.cv-nav2');
  readonly desktopLinks = this.locate('.cv-nav > a.cv-navic');
  readonly burger = this.locate('.cv-burger');
  readonly panelLinks = this.locate('.cv-panel a');
  readonly progress = this.locate('#cv-progress');

  /** First nav link (desktop link or menu entry) pointing at a section. */
  link(id: string): Locator {
    return this.locate(`nav.cv-nav a[href="#${id}"]`).first();
  }
  panelLink(id: string): Locator {
    return this.locate(`.cv-nav .cv-panel a[href="#${id}"]`);
  }
  /** Click a section link the way a visitor does: the text link in the bar on desktop, the menu on a phone. */
  async goTo(id: string) {
    await expect(this.barBuilt).toBeAttached();
    const link = this.locate(`.cv-nav > a.cv-navic[href="#${id}"]`);
    if (await link.isVisible()) { await link.click(); return; }
    await this.burger.click();
    await this.locate(`.cv-panel a[href="#${id}"]`).click();
  }
  async hash(): Promise<string> {
    return this.page.evaluate(() => location.hash);
  }
  async position(): Promise<string> {
    return this.bar.evaluate((e) => getComputedStyle(e).position);
  }
  async top(): Promise<number> {
    return this.bar.evaluate((e) => e.getBoundingClientRect().top);
  }
  async topY(): Promise<number> {
    return (await this.bar.boundingBox())!.y;
  }
  async progressScale(): Promise<number> {
    return this.progress.evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).a);
  }
  /** Left edge of the first label, right edge of the Interactive Portfolio label, and the hero grid edges they should line up with. */
  async alignmentEdges() {
    return this.page.evaluate(() => {
      const label = document.createRange();
      label.selectNodeContents(document.querySelector('.cv-navic[data-id=impact]')!);
      const left = label.getBoundingClientRect().left;
      const switchLabel=document.createRange();
      switchLabel.selectNodeContents(document.querySelector('.cv-style-link')!);
      const right=switchLabel.getBoundingClientRect().right;
      const h = document.querySelector('.cv-herogrid')!.getBoundingClientRect();
      return { left, right, hl: h.left, hr: h.right };
    });
  }
  /** Bounding boxes of the burger, language, theme and style-switch controls. */
  async phoneRects() {
    return this.page.evaluate(() => {
      const b = (s: string) => document.querySelector(s)!.getBoundingClientRect();
      return { burger: b('.cv-burger'), lang: b('#cv-lang button'), theme: b('#cv-theme button'), style: b('.cv-style-link') };
    });
  }
}
