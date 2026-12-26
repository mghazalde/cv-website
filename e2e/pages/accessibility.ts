import AxeBuilder from '@axe-core/playwright';
import { BasePage } from './base';

/** axe-core scans of the page or of parts of it. */
export class Accessibility extends BasePage {
  /** Serious and critical wcag2a/wcag2aa violations, as "rule: count". */
  async seriousViolations(): Promise<string[]> {
    const r = await new AxeBuilder({ page: this.page }).withTags(['wcag2a', 'wcag2aa']).disableRules(['aria-allowed-attr']).analyze();
    return r.violations.filter((v) => ['serious', 'critical'].includes(v.impact || '')).map((v) => `${v.id}: ${v.nodes.length}`);
  }
  async labelInNameViolations(): Promise<string[]> {
    const result = await new AxeBuilder({ page: this.page }).withRules(['label-content-name-mismatch']).analyze();
    return result.violations.flatMap(violation => violation.nodes.map(node => node.target.join(' ')));
  }
  async ariaAttributeViolations(include: string) {
    const r = await new AxeBuilder({ page: this.page }).include(include).withRules(['aria-allowed-attr']).analyze();
    return r.violations;
  }
  /** Targets of colour-contrast violations in the given sections (first five). */
  async contrastViolations(includes: string[]): Promise<string[]> {
    let b = new AxeBuilder({ page: this.page });
    for (const i of includes) b = b.include(i);
    const r = await b.withRules(['color-contrast']).analyze();
    return r.violations.flatMap((v) => v.nodes.map((n) => n.target.join(' '))).slice(0, 5);
  }
  /** Walk the page with Tab and report which elements got focus and how many showed a visible focus ring. */
  async tabThrough(steps: number) {
    const seen = new Set<string>();
    let visibleFocus = 0;
    for (let i = 0; i < steps; i++) {
      await this.page.keyboard.press('Tab');
      const info = await this.page.evaluate(() => {
        const e = document.activeElement as HTMLElement;
        if (!e || e === document.body) return null;
        const cs = getComputedStyle(e);
        const vis = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none';
        return { k: e.tagName + '|' + (e.id || '') + '|' + [...e.classList].join('.').split(' ')[0] + '|' + (e.getAttribute('href') || e.textContent || '').slice(0, 30), vis };
      });
      if (info) { seen.add(info.k); if (info.vis) visibleFocus++; }
    }
    return { reached: [...seen].join('\n'), visibleFocus };
  }
}
