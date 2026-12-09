import { BasePage } from './base';

/** Headline result: the suite race, the pipeline replay and the result rings. */
export class ImpactPage extends BasePage {
  readonly heading = this.locate('#impact h2');
  readonly clock = this.locate('#impact .cv-clock');
  readonly laneLabels = this.locate('#impact .cv-lanelabel');
  readonly runBoth = this.page.getByRole('button', { name: 'Run both suites' });
  readonly runAgain = this.page.getByRole('button', { name: 'Run again' }).first();
  readonly replay = this.page.getByRole('button', { name: 'Replay pipeline' });
  readonly pipeItems = this.locate('.cv-pipe:has(.cv-pipere) .cv-pipelist li');
  readonly runningItems = this.locate('.cv-pipe:has(.cv-pipere) .cv-pipelist li.is-run');
  readonly rings = this.locate('#impact svg.cv-ring');
  ring(label: string) {
    return this.locate(`#impact svg[aria-label="${label}"]`);
  }
}
