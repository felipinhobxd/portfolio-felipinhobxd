import type { Page } from '@playwright/test';
import { fallbackLanguages, fallbackRepos } from '../src/data/github-fallback';

export async function mockGithub(page: Page) {
  await page.route('**/users/felipinhobxd/repos?*', async (route) => {
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(fallbackRepos) });
  });
  await page.route(/https:\/\/api\.github\.com\/repos\/felipinhobxd\/[^/]+\/languages$/, async (route) => {
    const name = route.request().url().match(/felipinhobxd\/([^/]+)\/languages$/)?.[1] || '';
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(fallbackLanguages[name] || {}) });
  });
}

export async function openPortfolio(page: Page) {
  await mockGithub(page);
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
}
