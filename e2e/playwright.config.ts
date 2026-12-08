import { defineConfig, devices } from '@playwright/test';

// BASE_URL set  -> test that URL (e.g. the live site).
// BASE_URL unset -> serve ./site locally and test the code in the repo.
const baseURL = process.env.BASE_URL || 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['allure-playwright', { resultsDir: 'allure-results', detail: true, suiteTitle: true }],
  ],
  use: { baseURL, colorScheme: 'dark', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'python3 -m http.server 4173 --bind 127.0.0.1 --directory ../site', url: 'http://127.0.0.1:4173', reuseExistingServer: !process.env.CI },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] }, grep: /@mobile/ },
  ],
});
