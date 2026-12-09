import { Locator } from '@playwright/test';
import { BasePage } from './base';

/** Domain section: floating bubbles that open an explanation. */
export class DomainPage extends BasePage {
  readonly bubbles = this.locate('.cv-bubble');
  readonly readout = this.locate('#domain .cv-readout');

  async readoutText(): Promise<string> {
    return this.readout.innerText();
  }
  bubble(i: number): Locator {
    return this.bubbles.nth(i);
  }
  /** Bubbles float, so Playwright never sees them as stable: click through dispatchEvent. */
  async press(i: number) {
    await this.bubble(i).dispatchEvent('click');
  }
}
