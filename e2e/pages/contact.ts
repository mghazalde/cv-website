import { Locator } from '@playwright/test';
import { BasePage } from './base';

/** Credentials and contact section, plus the profile links used elsewhere on the page. */
export class ContactPage extends BasePage {
  readonly section = this.locate('#more');
  readonly emailLinks = this.locate('a[aria-label="Send an email"]');
  readonly linkedinLinks = this.locate('a[aria-label="LinkedIn profile"]');
  readonly githubLinks = this.locate('a[aria-label="GitHub profile"]');
  readonly mailtoLink = this.locate('#more a.cv-lnk[href^="mailto:"]');
  readonly iconLinks = this.locate('a.cv-iconbtn, a.cv-lnkic:not([download])');

  languageBar(name: string): Locator {
    return this.section.locator('.cv-bar', { hasText: name });
  }
  link(href: string): Locator {
    return this.section.locator(`a[href="${href}"]`);
  }
}
