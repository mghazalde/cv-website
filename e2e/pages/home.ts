import { APIRequestContext, expect, Locator, Response } from '@playwright/test';
import { BasePage } from './base';

/** The page as a whole: loading it, the hero, the head tags and the floating download button. */
export class HomePage extends BasePage {
  readonly html = this.locate('html');
  readonly heading = this.locate('h1.cv-h1');
  readonly header = this.locate('header.cv-hero');
  readonly heroGrid = this.locate('.cv-herogrid');
  readonly heroPipe = this.locate('.cv-herogrid .cv-pipe');
  readonly downloadFab = this.locate('a.cv-fab-dl');
  readonly firstButton = this.locate('.cv-btn').first();
  readonly downloadLinks = this.locate('a[download]');

  /** Open Classic Portfolio and wait until the hero heading is on screen. */
  async open() {
    await this.page.goto('/classic/');
    await expect(this.heading).toBeVisible();
  }
  /** Plain navigation to Classic Portfolio, returning the response (no waiting for the hero). */
  async load(): Promise<Response | null> {
    return this.page.goto('/classic/');
  }
  async reload() {
    await this.page.reload();
  }
  recordErrors(): string[] {
    const errors: string[] = [];
    this.page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    this.page.on('pageerror', (e) => errors.push(String(e)));
    return errors;
  }
  recordPageErrors(): string[] {
    const errors: string[] = [];
    this.page.on('pageerror', (e) => errors.push(String(e)));
    return errors;
  }
  ctaButton(name: string): Locator {
    return this.locate('.cv-cta a.cv-btn').filter({ hasText: new RegExp(`^${name}$`) });
  }
  section(id: string): Locator {
    return this.locate(`#${id}`);
  }
  async sectionWidth(id: string): Promise<number> {
    return (await this.section(id).boundingBox())!.width;
  }
  async loadEnd(): Promise<number> {
    return this.page.evaluate(() => (performance.getEntriesByType('navigation')[0] as any).loadEventEnd);
  }
  async loadDuration(): Promise<number> {
    return this.page.evaluate(() => { const n = performance.getEntriesByType('navigation')[0] as any; return n.loadEventEnd - n.startTime; });
  }
  async headingAnimationName(): Promise<string> {
    return this.heading.evaluate((e) => getComputedStyle(e).animationName);
  }
  /** Distance between the top of the hero and the bottom of the bar (negative means the bar covers the hero). */
  async gapUnderBar(): Promise<number> {
    return this.page.evaluate(() => document.querySelector('header.cv-hero')!.getBoundingClientRect().top - document.querySelector('nav.cv-nav')!.getBoundingClientRect().bottom);
  }
  async fitsViewportWidth(): Promise<boolean> {
    return this.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  }
  async visibleText(): Promise<string> {
    return this.page.evaluate(() => document.body.innerText);
  }
  async linkTargets(): Promise<string[]> {
    return this.locate('a[href]').evaluateAll((a) => a.map((x) => x.getAttribute('href') || ''));
  }
  async downloadTargets(): Promise<(string | null)[]> {
    return this.downloadLinks.evaluateAll((els) => els.map((e) => e.getAttribute('href')));
  }
  async stored(key: string): Promise<string | null> {
    return this.page.evaluate((k) => localStorage.getItem(k), key);
  }
  /** Text of the main areas, used to check that switching language and back restores the page exactly. */
  async bodyText(): Promise<string> {
    return this.page.evaluate(() => ['nav.cv-nav', '.cv-cta', '#impact h2', '#career', '#skills', '#tests', '#domain', '#projects', '#more'].map((s) => document.querySelector(s)!.textContent!.replace(/\s+/g, ' ')).join('|').replace(/T \+ \d+ min/, ''));
  }
  async waitForNavScript() {
    await expect(this.locate('nav.cv-nav2')).toBeAttached();
  }

  // head tags
  metaProperty(name: string): Locator {
    return this.locate(`meta[property="${name}"]`);
  }
  metaName(name: string): Locator {
    return this.locate(`meta[name="${name}"]`);
  }
  linkTag(rel: string, hrefPrefix: string): Locator {
    return this.locate(`link[rel="${rel}"][href^="${hrefPrefix}"]`);
  }
  async fetchAsset(request: APIRequestContext, path: string) {
    return request.get(path);
  }

  // the floating download button
  async downloadFabBox() {
    return (await this.downloadFab.boundingBox())!;
  }
}
