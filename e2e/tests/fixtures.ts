import { test as base, expect } from '@playwright/test';
import { CvSite } from '../pages/site';

/** `site` is the page-object model of the CV site, bound to the test's page. */
export const test = base.extend<{ site: CvSite }>({
  site: async ({ page }, use) => { await use(new CvSite(page)); },
});
export { expect, CvSite };
