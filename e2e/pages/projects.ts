import { expect, Locator } from '@playwright/test';
import { BasePage } from './base';

/** Projects section: eight numbered cards that open into a case. */
export class ProjectsPage extends BasePage {
  readonly cards = this.locate('.cv-proj');
  readonly numbers = this.locate('.cv-proj .cv-pn');
  readonly openCards = this.locate('.cv-proj.is-open');
  readonly visibleCases = this.locate('.cv-case:visible');

  private readonly interactiveShelf = this.locate('#projects');

  async traverseInteractiveRail(maxCards: number) {
    const rail = this.interactiveShelf.locator('#mg-project-shelf-rail');
    const previous = this.interactiveShelf.getByRole('button', { name: 'Previous card: Projects.' });
    const next = this.interactiveShelf.getByRole('button', { name: 'Next card: Projects.' });
    await expect(previous).toBeDisabled();
    const canScroll = (direction: 'next' | 'previous') => rail.evaluate((el, d) =>
      d === 'next' ? el.scrollWidth - el.clientWidth - el.scrollLeft > 4 : el.scrollLeft > 4, direction);
    for (const [direction, control, sign] of [['next', next, 1], ['previous', previous, -1]] as const) {
      for (let i = 0; i < maxCards && await canScroll(direction); i++) {
        await expect(control).toBeEnabled();
        const before = await rail.evaluate(el => el.scrollLeft);
        await control.press('Enter');
        await expect.poll(() => rail.evaluate((el, [start, step]) => step * (el.scrollLeft - start), [before, sign])).toBeGreaterThan(0);
      }
      await expect(control).toBeDisabled();
      if (direction === 'next') await expect(this.interactiveShelf.locator('.mg-project-tile').last()).toBeInViewport({ratio:0.85});
    }
  }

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
