import { Locator } from '@playwright/test';
import { BasePage } from './base';

/** Career role cards and their shared detail panel. */
export class CareerPage extends BasePage {
  readonly cards = this.locate('#career .cv-roles button');
  readonly panel = this.locate('#career .cv-career-roles');
  readonly detailTitle = this.locate('#career .cv-detail h3');
  readonly detailItems = this.locate('#career .cv-detail li');
  readonly focusChart = this.locate('#career [aria-label*="Share of career time"]');
  readonly detail = this.locate('#career .cv-detail');

  card(i: number): Locator {
    return this.cards.nth(i);
  }
  async selectCard(i: number) {
    await this.card(i).click();
  }
}
