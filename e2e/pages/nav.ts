import { Locator } from '@playwright/test';
import { BasePage } from './base';

export const SECTIONS = ['impact', 'career', 'skills', 'tests', 'domain', 'projects', 'more'];

/** The top navigation bar: icon links on desktop, burger menu on a phone, scroll progress. */
export class NavBar extends BasePage {
  readonly bar = this.locate('nav.cv-nav');
  readonly barBuilt = this.locate('nav.cv-nav2');
  readonly icons = this.locate('.cv-nav > a.cv-navic');
  readonly burger = this.locate('.cv-burger');
  readonly panelLinks = this.locate('.cv-panel a');
  readonly moreMenu = this.locate('.cv-more');
  readonly cvButtons = this.locate('.cv-nav .cv-cta-cv, .cv-nav .cv-cta-contact');
  readonly progress = this.locate('#cv-progress');

  /** First nav link (bar icon or menu entry) pointing at a section. */
  link(id: string): Locator {
    return this.locate(`nav.cv-nav a[href="#${id}"]`).first();
  }
  panelLink(id: string): Locator {
    return this.locate(`.cv-nav .cv-panel a[href="#${id}"]`);
  }
  /** Click a section link the way a visitor does: the icon in the bar on desktop, the menu on a phone. */
  async goTo(id: string) {
    const icon = this.locate(`.cv-nav > a.cv-navic[href="#${id}"]`);
    if (await icon.isVisible()) { await icon.click(); return; }
    await this.burger.click();
    await this.locate(`.cv-panel a[href="#${id}"]`).click();
  }
  async hash(): Promise<string> {
    return this.page.evaluate(() => location.hash);
  }
  async iconText(i: number): Promise<string> {
    return ((await this.icons.nth(i).innerText()) || '').trim();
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
  /** Left edge of the first icon, right edge of the Interactive Portfolio label, and the hero grid edges they should line up with. */
  async alignmentEdges() {
    return this.page.evaluate(() => {
      const left = document.querySelector('.cv-navic[data-id=impact] svg')!.getBoundingClientRect().left;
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
