import { Locator } from '@playwright/test';
import { BasePage } from './base';

/** Career timeline (Gantt) and the detail panel under it. */
export class CareerPage extends BasePage {
  readonly bars = this.locate('.cv-gbar');
  readonly detailTitle = this.locate('#career .cv-detail h3');
  readonly detailItems = this.locate('#career .cv-detail li');
  readonly focusChart = this.locate('#career [aria-label*="Share of career time"]');
  readonly gantt = this.locate('.cv-gantt');
  readonly detail = this.locate('#career .cv-detail');

  bar(i: number): Locator {
    return this.bars.nth(i);
  }
  async selectBar(i: number) {
    await this.bar(i).click();
  }
  async barWidths(): Promise<number[]> {
    const widths: number[] = [];
    for (const b of await this.bars.all()) widths.push((await b.boundingBox())!.width);
    return widths;
  }
}
