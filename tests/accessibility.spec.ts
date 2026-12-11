import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { openPortfolio } from './helpers';

async function expectNoViolations(page: Parameters<typeof openPortfolio>[0], testInfo: import('@playwright/test').TestInfo, name: string) {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  await testInfo.attach(`${name}-axe.json`, { body: JSON.stringify(results.violations, null, 2), contentType: 'application/json' });
  expect(results.violations).toEqual([]);
}

test('home page passes automated WCAG A/AA checks in both themes', async ({ page }, testInfo) => {
  await openPortfolio(page);
  await expect(page.locator('.palette-trigger')).toHaveAccessibleName(/Ctrl K|⌘K/);
  await expectNoViolations(page, testInfo, 'home-dark');
  await page.getByRole('button', { name: 'Alternar tema' }).click();
  await expectNoViolations(page, testInfo, 'home-light');
});

test('project drawer passes automated accessibility checks', async ({ page }, testInfo) => {
  await openPortfolio(page);
  await page.getByRole('button', { name: 'Ver detalhes: NoMeuBairro' }).click();
  await expectNoViolations(page, testInfo, 'project-dialog');
});

test('command palette and mobile navigation pass automated accessibility checks', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPortfolio(page);
  await expect(page.locator('.header-inner > .brand')).toHaveAccessibleName(/Felipe Veçoski/);
  await page.getByRole('button', { name: 'Abrir central de comandos' }).click();
  await expectNoViolations(page, testInfo, 'command-palette');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  await expectNoViolations(page, testInfo, 'mobile-navigation');
});
