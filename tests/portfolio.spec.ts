import { expect, test } from '@playwright/test';
import { CONTACT_EMAIL } from '../src/lib/contact';
import { openPortfolio } from './helpers';

test('home shows the name and profile photo, with projects in the navigation', async ({ page }) => {
  await openPortfolio(page);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Felipe Veçoski');
  const avatar = page.locator('.site-header .brand img');
  await expect(avatar).toBeVisible();
  expect(await avatar.evaluate((img: HTMLImageElement) => img.decode().then(() => img.naturalWidth))).toBeGreaterThan(0);
  await expect(page.getByRole('img', { name: 'Avatar de Felipe Veçoski no GitHub' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Ver no GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/felipinhobxd');
  await page.getByRole('navigation', { name: 'Navegação principal' }).getByRole('link', { name: 'Projetos', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
});

test('project search, categories and empty state are functional', async ({ page }) => {
  await openPortfolio(page);
  const search = page.getByRole('searchbox', { name: 'Pesquisar projetos' });
  await search.fill('stockfish');
  await expect(page.locator('.projects-grid .project-card')).toHaveCount(1);
  await expect(page.locator('.projects-grid')).toContainText('Move by Move');
  await search.fill('no-result-at-all');
  await expect(page.getByText('Nenhum projeto corresponde a essa busca.')).toBeVisible();
  await page.locator('.empty-projects').getByRole('button', { name: 'Limpar busca e filtros' }).click();
  await expect(page.locator('.projects-grid .project-card')).toHaveCount(6);
  await page.getByRole('button', { name: 'Android', exact: true }).click();
  await expect(page.locator('.projects-grid .project-card')).toHaveCount(1);
  await expect(page.locator('.projects-grid')).toContainText('Síndrome Chat Overlay');
  await page.getByRole('button', { name: 'Estudos', exact: true }).click();
  await expect(page.locator('.projects-grid .project-card')).toHaveCount(3);
});

test('project dialog has working links and keyboard dismissal', async ({ page }) => {
  await openPortfolio(page);
  const trigger = page.getByRole('button', { name: 'Ver detalhes: Move by Move' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Move by Move' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Abrir demonstração' })).toHaveAttribute('href', 'https://freechessanalysis.vercel.app/');
  await expect(dialog.getByText('Stockfish 19 executado localmente no navegador')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('dark/light theme and Portuguese/English persist across reloads', async ({ page }) => {
  await openPortfolio(page);
  await page.getByRole('button', { name: 'Alternar tema' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: /Mudar para English/ }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('link', { name: 'Projects', exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('button', { name: /Mudar para Português/ })).toBeVisible();
});

test('command palette supports search, arrows, projects and actions', async ({ page }) => {
  await openPortfolio(page);
  await page.keyboard.press('Control+k');
  const search = page.getByRole('combobox', { name: 'Pesquisar comandos' });
  await expect(search).toBeFocused();
  await search.fill('Move by Move');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog', { name: 'Move by Move' })).toBeVisible();
  await page.keyboard.press('Escape');
  await page.keyboard.press('Control+k');
  await search.fill('tema claro');
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.keyboard.press('Control+k');
  await search.fill('English');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('terminal executes commands, history, project details and clear', async ({ page }) => {
  await openPortfolio(page);
  const input = page.getByRole('textbox', { name: 'Digite um comando no terminal' });
  await input.fill('help');
  await input.press('Enter');
  await expect(page.getByRole('log')).toContainText('Comandos disponíveis');
  await input.fill('projects');
  await input.press('Enter');
  await page.getByRole('log').getByRole('button', { name: /ChatPlays/ }).click();
  await expect(page.getByRole('dialog', { name: 'ChatPlays' })).toBeVisible();
  await page.keyboard.press('Escape');
  await input.fill('projects');
  await input.press('ArrowUp');
  await expect(input).toHaveValue('projects');
  await input.press('Enter');
  await page.getByRole('button', { name: 'Limpar terminal' }).click();
  await expect(page.getByRole('log')).toBeEmpty();
  await input.fill('invalid');
  await input.press('Enter');
  await expect(page.getByRole('log')).toContainText('Comando não encontrado');
});

test('public contact can be opened and copied', async ({ page }) => {
  await openPortfolio(page);
  await expect(page.locator('.footer-email a')).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
  await page.locator('.footer-email').getByRole('button', { name: 'Copiar e-mail' }).click();
  await expect(page.locator('.footer-email').getByRole('button', { name: 'E-mail copiado' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(CONTACT_EMAIL);
});

test('mobile navigation opens, navigates and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPortfolio(page);
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  const nav = page.getByRole('navigation', { name: 'Navegação móvel' });
  await expect(nav).toBeVisible();
  await nav.getByRole('link', { name: /Projetos/ }).click();
  await expect(nav).toHaveCount(0);
  await expect(page).toHaveURL(/#projects$/);
});

test('layout has no horizontal overflow at required viewport widths', async ({ page }, testInfo) => {
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 1000 });
    await openPortfolio(page);
    const dimensions = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    expect(dimensions.scroll, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport + 1);
    if (!process.env.PLAYWRIGHT_TEXT_ONLY) {
      await page.screenshot({ path: testInfo.outputPath(`portfolio-${width}.png`), fullPage: width === 390 || width === 1440 });
    }
  }
});
