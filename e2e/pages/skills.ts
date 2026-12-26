import { Locator } from '@playwright/test';
import { BasePage } from './base';

/** Toolbox section: group chips, search, skill tags and the evidence panel. */
export class SkillsPage extends BasePage {
  readonly heading = this.locate('#skills h2');
  readonly section = this.locate('#skills');
  /** Every skill tag on the page, whatever the filter (same as tags). */
  readonly allTags = this.locate('.cv-tag');
  readonly tags = this.locate('#skills .cv-tag');
  readonly groups = this.locate('#skills .cv-skillbox');
  readonly searchInput = this.locate('#skills input');
  readonly search = this.page.getByLabel('Search skills');

  tag(name: string): Locator {
    return this.tags.filter({ hasText: name });
  }
  groupChip(name: RegExp): Locator {
    return this.page.locator('#skills .cv-chip', { hasText: name });
  }
  /** A group box found by its title, e.g. "Mobile". */
  group(title: RegExp): GroupBox {
    return new GroupBox(this.page.locator('#skills .cv-skillbox', { has: this.page.locator('b', { hasText: title }) }));
  }
  async openInteractiveGroup(name: string) {
    await this.section.locator('.mg-illustrated-cover').filter({ has: this.page.getByText(name, { exact: true }) }).click();
  }
  async openInteractiveSkill(name: string): Promise<Locator> {
    await this.section.getByRole('button', { name, exact: true }).click();
    return this.section.getByRole('region', { name, exact: true });
  }
  async text(): Promise<string> {
    return this.section.innerText();
  }
}

export class GroupBox {
  readonly tags: Locator;
  readonly caption: Locator;
  readonly roleBlocks: Locator;
  readonly note: Locator;
  readonly proof: Locator;
  readonly careerRolesButton: Locator;
  constructor(readonly box: Locator) {
    this.tags = box.locator('.cv-tag');
    this.caption = box.locator('.cv-gcap');
    this.roleBlocks = box.locator('.cv-pr');
    this.note = box.locator('.cv-pnote');
    this.proof = box.locator('.cv-proof');
    this.careerRolesButton = box.getByRole('button', { name: 'See matching career roles' });
  }
  tag(name: string): Locator {
    return this.tags.filter({ hasText: name });
  }
  link(name: string): Locator {
    return this.box.getByRole('link', { name });
  }
  async open(name: string) {
    await this.tag(name).click();
  }
}
