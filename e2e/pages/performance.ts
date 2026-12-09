import { BasePage } from './base';

/** Performance panel: JMeter numbers and charts read from the results history. */
export class PerformancePage extends BasePage {
  readonly panel = this.locate('#perf');
  readonly stats = this.locate('#perf .cv-pstats > div');
  readonly statsBlock = this.locate('#perf .cv-pstats');
  readonly meta = this.locate('#perf .cv-pmeta');
  readonly ticks = this.locate('#perf .cv-ptick');
  readonly runLink = this.locate('#perf a.cv-lnk');
  readonly responseChart = this.locate('#perf svg[aria-label="Response time per run (ms)"]');
  readonly requestBars = this.locate('#perf .cv-pbars[aria-label="Latest run by request (ms)"] .cv-pbar');

  async scrollIntoView() {
    await this.panel.scrollIntoViewIfNeeded();
  }
  async statNumbers(): Promise<number[]> {
    return (await this.locate('#perf .cv-pstats > div > b').allInnerTexts()).map((t) => parseFloat(t));
  }
  async metaRunHref(): Promise<string | null> {
    return this.locate('#perf .cv-pmeta a').getAttribute('href');
  }
  async blockResultFiles() {
    await this.page.route('**/history.json*', (r) => r.abort());
    await this.page.route('**/latest.json*', (r) => r.abort());
  }
}
