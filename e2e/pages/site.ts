import { Page } from '@playwright/test';
import { Accessibility } from './accessibility';
import { CareerPage } from './career';
import { ContactPage } from './contact';
import { HeaderControls } from './controls';
import { DomainPage } from './domain';
import { HomePage } from './home';
import { ImpactPage } from './impact';
import { InteractivePage } from './interactive';
import { LiveTestPage } from './live-test';
import { NavBar } from './nav';
import { PerformancePage } from './performance';
import { ProjectsPage } from './projects';
import { SkillsPage } from './skills';

/** The whole CV site: one page object per area, all sharing the same Playwright page. */
export class CvSite {
  readonly home: HomePage;
  readonly nav: NavBar;
  readonly controls: HeaderControls;
  readonly impact: ImpactPage;
  readonly interactive: InteractivePage;
  readonly career: CareerPage;
  readonly skills: SkillsPage;
  readonly liveTest: LiveTestPage;
  readonly performance: PerformancePage;
  readonly domain: DomainPage;
  readonly projects: ProjectsPage;
  readonly contact: ContactPage;
  readonly a11y: Accessibility;

  constructor(readonly page: Page) {
    this.home = new HomePage(page);
    this.nav = new NavBar(page);
    this.controls = new HeaderControls(page);
    this.impact = new ImpactPage(page);
    this.interactive = new InteractivePage(page);
    this.career = new CareerPage(page);
    this.skills = new SkillsPage(page);
    this.liveTest = new LiveTestPage(page);
    this.performance = new PerformancePage(page);
    this.domain = new DomainPage(page);
    this.projects = new ProjectsPage(page);
    this.contact = new ContactPage(page);
    this.a11y = new Accessibility(page);
  }
  /** Open the site on the home page (waits for the hero). */
  async open() {
    await this.home.open();
  }
}
