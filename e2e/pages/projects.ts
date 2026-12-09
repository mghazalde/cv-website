import { Locator } from '@playwright/test';
import { BasePage } from './base';

/** Projects section: eight numbered cards that open into a case. */
export class ProjectsPage extends BasePage {
  readonly cards = this.locate('.cv-proj');
  readonly numbers = this.locate('.cv-proj .cv-pn');
  readonly openCards = this.locate('.cv-proj.is-open');
  readonly visibleCases = this.locate('.cv-case:visible');

  card(i: number): Locator {
    return this.cards.nth(i);
  }
  async toggle(i: number) {
    await this.card(i).click();
  }
  field(i: number, k: number): Locator {
    return this.card(i).locator('.cv-cf').nth(k);
  }
  keys(i: number): Locator {
    return this.card(i).locator('.cv-ck');
  }
  confirmBadges(i: number): Locator {
    return this.card(i).locator('.cv-confirm');
  }
  async scrollIntoView() {
    await this.locate('#projects').scrollIntoViewIfNeeded();
  }
  /** Top, height and right edge of each side-by-side pair of boxes (Credentials, Time by focus). */
  async pairedBoxes() {
    return this.locate('.cv-two').evaluateAll((els) => els.map((e) => [...e.querySelectorAll(':scope > * > .cv-card')].map((c) => { const r = c.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), h: Math.round(r.height), right: r.right }; })));
  }
  /** Top, height and right edge of each project card. */
  async cardBoxes() {
    return this.locate('.cv-projgrid .cv-proj').evaluateAll((els) => els.map((e) => { const r = e.getBoundingClientRect(); return { top: Math.round(r.top + scrollY), h: Math.round(r.height), right: r.right }; }));
  }
  async cardTops(): Promise<number[]> {
    return this.cards.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().top));
  }
}
