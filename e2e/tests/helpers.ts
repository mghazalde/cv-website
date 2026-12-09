import { expect, APIRequestContext } from '@playwright/test';
import * as allure from 'allure-js-commons';

// Shared test infrastructure only. Everything that touches the page lives in ../pages.
export const HISTORY_URL = 'https://raw.githubusercontent.com/mghazalde/cv-website/results/history.json';

export async function label(area: string) {
  await allure.epic('CV site regression suite');
  await allure.feature(area);
}
export async function history(request: APIRequestContext): Promise<any[]> {
  const res = await request.get(HISTORY_URL);
  expect(res.status(), 'history.json reachable').toBe(200);
  const j = await res.json();
  return Array.isArray(j) ? j : j.runs || j.history || [];
}
