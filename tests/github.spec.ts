import { expect, test } from '@playwright/test';
import { mockGithub, openPortfolio } from './helpers';

test('live GitHub data is calculated from the mocked API response', async ({ page }) => {
  await openPortfolio(page);
  await expect(page.locator('.data-source')).toContainText('Ao vivo');
  const stats = page.locator('.github-stats');
  await expect(stats.locator('.stat-card').nth(0)).toContainText('12');
  await expect(stats.locator('.stat-card').nth(1)).toContainText('10');
  await expect(stats.locator('.stat-card').nth(2)).toContainText('03');
  await expect(page.locator('.language-chart')).toContainText('TypeScript');
  await expect(page.locator('.activity-timeline')).toContainText('ascendara');
  await expect(page.locator('.activity-timeline')).toContainText('Fork');
});

test('API failure keeps the page usable with verified fallback data', async ({ page }) => {
  await page.route('**/users/felipinhobxd/repos?*', (route) => route.abort('failed'));
  await page.route(/https:\/\/api\.github\.com\/repos\/felipinhobxd\//, (route) => route.abort('failed'));
  await page.goto('/');
  await expect(page.locator('.data-error')).toBeVisible();
  await expect(page.locator('.data-source')).toContainText('Snapshot verificado');
  await expect(page.locator('.github-stats .stat-card').first()).toContainText('12');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Felipe');
  await page.getByRole('button', { name: 'Ver detalhes: Move by Move' }).click();
  await expect(page.getByRole('dialog', { name: 'Move by Move' })).toBeVisible();
});

test('fresh GitHub cache avoids a second repository request', async ({ page }) => {
  await mockGithub(page);
  let repoRequests = 0;
  page.on('request', (request) => { if (request.url().includes('/users/felipinhobxd/repos?')) repoRequests += 1; });
  await page.goto('/');
  await expect(page.locator('.data-source')).toContainText('Ao vivo');
  await page.reload();
  await expect(page.locator('.data-source')).toContainText('Cache local');
  expect(repoRequests).toBe(1);
});
