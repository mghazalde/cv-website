import { expect } from '@playwright/test';
import { BasePage } from './base';

/** "Live test" section: the in-page check runner with its terminal. */
export class LiveTestPage extends BasePage {
  readonly terminal = this.locate('#tests .cv-term');
  readonly runButton = this.locate('#tests .cv-runbtn');
  readonly footer = this.locate('#tests .cv-pipefoot');
  readonly okFooter = this.locate('#tests .cv-pipefoot.is-ok');
  readonly specNote = this.locate('#tests .cv-specnote');
  readonly specs = this.locate('#tests .cv-spec');
  readonly specIds = this.locate('#tests .cv-spec .cv-spech a');
  readonly specLabel = this.locate('#tests .cv-spech b');

  async run() {
    await this.runButton.click();
  }
  async waitForFinish() {
    await expect(this.footer).toContainText(/\d+ of \d+ passed|\d+ failed, \d+ passed/, { timeout: 45_000 });
  }
  async terminalText(): Promise<string> {
    return this.terminal.innerText();
  }
  /** Click Run and watch the results appear: which counts of finished checks were seen, and how long the run took. */
  async watchReveal(timeoutMs = 40_000) {
    await this.run();
    const seen = new Set<number>();
    const t0 = Date.now();
    while (Date.now() - t0 < timeoutMs) {
      const n = ((await this.terminalText()).match(/✓|✗/g) || []).length;
      seen.add(n);
      if (n >= 10) break;
      await this.page.waitForTimeout(100);
    }
    return { seen, elapsedMs: Date.now() - t0 };
  }
  async replaceGermanPdfWithHtml() {
    await this.page.route('**/Mohamed_Ghazal_CV_DE.pdf', (route) => route.fulfill({
      status: 200, contentType: 'text/html', body: '<h1>Not a PDF</h1>',
    }));
  }
  async specCode(): Promise<string[]> {
    return this.specs.locator('pre').allInnerTexts();
  }
}
