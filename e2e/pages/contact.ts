import { Locator } from '@playwright/test';
import { BasePage } from './base';

/** Credentials and contact section, plus the profile links used elsewhere on the page. */
export class ContactPage extends BasePage {
  readonly section = this.locate('#more');
  readonly emailLinks = this.locate('#contact ~ ul a.cv-lnkic[href^="mailto:"]');
  readonly linkedinLinks = this.locate('#contact ~ ul a.cv-lnkic[href^="https://www.linkedin.com/in/"]');
  readonly githubLinks = this.locate('#contact ~ ul a.cv-lnkic[href^="https://github.com/"]');
  readonly classicContactLinks = this.locate('#contact ~ ul .cv-lnkic:not([download])');
  readonly interactiveContactLinks = this.locate('.mg-contact-cards a[data-contact]');
  readonly mailtoLink = this.locate('#more a.cv-lnk[href^="mailto:"]');
  readonly iconLinks = this.locate('a.cv-iconbtn, a.cv-lnkic:not([download])');

  languageBar(name: string): Locator {
    return this.section.locator('.cv-bar', { hasText: name });
  }
  link(href: string): Locator {
    return this.section.locator(`a[href="${href}"]`);
  }
}
