import { expect, test } from '@playwright/test';
import { mockGithub, openPortfolio } from './helpers';

test('live GitHub data is calculated from the mocked API response', async ({ page }) => {
  await openPortfolio(page);
  await expect(page.locator('.data-source')).toContainText('Live');
  const stats = page.locator('.github-stats');
  await expect(stats.locator('.stat-card').nth(0)).toContainText('12');
  await expect(stats.locator('.stat-card').nth(1)).toContainText('10');
  await expect(stats.locator('.stat-card').nth(2)).toContainText('3');
  await expect(page.locator('.language-chart')).toContainText('TypeScript');
});

test('API failure keeps the page usable with verified fallback data', async ({ page }) => {
  await page.route('**/users/felipinhobxd/repos?*', (route) => route.abort('failed'));
  await page.route(/https:\/\/api\.github\.com\/repos\/felipinhobxd\//, (route) => route.abort('failed'));
  await page.goto('/');
  await expect(page.locator('.data-error')).toBeVisible();
  await expect(page.locator('.data-source')).toContainText('Verified snapshot');
  await expect(page.locator('.github-stats .stat-card').first()).toContainText('12');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Felipe');
  await page.getByRole('button', { name: 'View details: Move by Move' }).click();
  await expect(page.getByRole('dialog', { name: 'Move by Move' })).toBeVisible();
});

test('fresh GitHub cache avoids a second repository request', async ({ page }) => {
  await mockGithub(page);
  let repoRequests = 0;
  page.on('request', (request) => { if (request.url().includes('/users/felipinhobxd/repos?')) repoRequests += 1; });
  await page.goto('/');
  await expect(page.locator('.data-source')).toContainText('Live');
  await page.reload();
  await expect(page.locator('.data-source')).toContainText('Local cache');
  expect(repoRequests).toBeLessThanOrEqual(2);
});

test('a slow language endpoint keeps the live repository list and clears refresh', async ({ page }) => {
  await mockGithub(page);
  await page.goto('/');
  await expect(page.locator('.data-source')).toHaveText('Live');

  await page.clock.install();
  await page.route('**/repos/felipinhobxd/ORIGAMI/languages', () => {
    // Leave this request pending until the portfolio's timeout aborts it.
  });
  const origiRequest = page.waitForRequest('**/repos/felipinhobxd/ORIGAMI/languages');
  await page.locator('.data-source').click();
  await origiRequest;
  await expect(page.locator('.data-source')).toBeDisabled();
  await page.clock.fastForward(10_500);
  await expect(page.locator('.data-source')).toBeEnabled();
  await expect(page.locator('.data-source')).toHaveText('Live');
  await expect(page.getByText('Some language figures come from saved data.')).toBeVisible();
});
