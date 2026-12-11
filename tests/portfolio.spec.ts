import { expect, test } from '@playwright/test';
import { CONTACT_EMAIL } from '../src/lib/contact';
import { openPortfolio } from './helpers';

test('home shows Felipe Veçoski and the profile photo, with projects in the navigation', async ({ page }) => {
  await openPortfolio(page);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Felipe Veçoski');
  await expect(page.locator('.black-hole-canvas')).toBeVisible();
  await expect(page.locator('.hero-profile-photo')).toBeVisible();
  await expect(page.locator('.hero-profile-photo')).toHaveCount(1);
  await expect(page.locator('.site-header img')).toHaveCount(0);
  await expect(page.locator('#about img')).toHaveCount(0);
  await expect(page.getByText('Personal profile', { exact: true })).toBeVisible();
  await expect(page.getByText('Become an electrician', { exact: true })).toBeVisible();
  await expect(page.locator('.about-interest')).toHaveCount(5);
  await expect(page.locator('.about-interest').filter({ hasText: /movies|animation/i })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'View on GitHub', exact: true })).toHaveAttribute('href', 'https://github.com/felipinhobxd');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/#projects$/);
});

test('electrician labels animate their SVG current and respect reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await openPortfolio(page);

  const animatedLabels = [
    page.locator('.hero-badge .electrician-energy'),
    page.locator('.hero-profile-facts .electrician-energy'),
  ];

  for (const label of animatedLabels) {
    await expect(label).toBeVisible();
    const arc = label.locator('.electrician-energy__arc').first();
    await expect(arc).toBeAttached();

    const initial = await arc.evaluate((element) => {
      const style = window.getComputedStyle(element);
      return {
        animationName: style.animationName,
        animationDuration: style.animationDuration,
        dashOffset: style.getPropertyValue('stroke-dashoffset'),
      };
    });

    expect(initial.animationName).toContain('electrician-current-flow');
    expect(initial.animationDuration).toContain('1.05s');

    await page.waitForTimeout(220);
    const nextDashOffset = await arc.evaluate((element) => window.getComputedStyle(element).getPropertyValue('stroke-dashoffset'));
    expect(nextDashOffset).not.toBe(initial.dashOffset);
  }

  await page.emulateMedia({ reducedMotion: 'reduce' });
  const reducedDuration = await page.locator('.hero-badge .electrician-energy__arc').first()
    .evaluate((element) => window.getComputedStyle(element).animationDuration.split(',')[0].trim());
  const reducedMilliseconds = Number.parseFloat(reducedDuration) * (reducedDuration.endsWith('ms') ? 1 : 1000);
  expect(reducedMilliseconds).toBeLessThanOrEqual(0.02);
});

test('project search, categories and empty state are functional', async ({ page }) => {
  await openPortfolio(page);
  const search = page.getByRole('searchbox', { name: 'Search projects' });
  await search.fill('stockfish');
  await expect(page.locator('.projects-grid .project-card')).toHaveCount(1);
  await expect(page.locator('.projects-grid')).toContainText('Move by Move');
  await search.fill('no-result-at-all');
  await expect(page.getByText('No projects match this search.')).toBeVisible();
  await page.locator('.empty-projects').getByRole('button', { name: 'Clear search and filters' }).click();
  await expect(page.locator('.projects-grid .project-card')).toHaveCount(7);
  await page.getByRole('button', { name: 'Android', exact: true }).click();
  await expect(page.locator('.projects-grid .project-card')).toHaveCount(1);
  await expect(page.locator('.projects-grid')).toContainText('Síndrome Chat Overlay');
  await page.getByRole('button', { name: 'Studies', exact: true }).click();
  await expect(page.locator('.projects-grid .project-card')).toHaveCount(3);
});

test('ORIGAMI card uses the real cover and project dialog has working links', async ({ page }) => {
  await openPortfolio(page);
  const origami = page.locator('.projects-grid .project-card').filter({ hasText: 'ORIGAMI' });
  await expect(origami).toHaveCount(1);
  const cover = origami.locator('img');
  await expect(cover).toBeVisible();
  expect(await cover.evaluate((img: HTMLImageElement) => img.decode().then(() => img.naturalWidth))).toBeGreaterThan(1000);

  await origami.getByRole('button', { name: 'View details: ORIGAMI' }).click();
  const dialog = page.getByRole('dialog', { name: 'ORIGAMI' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Repository' })).toHaveAttribute('href', 'https://github.com/felipinhobxd/ORIGAMI');
  await expect(dialog.getByRole('link', { name: 'Open live demo' })).toHaveAttribute('href', 'https://origami-sand-eight.vercel.app/');
  await expect(dialog).toContainText('Pyodide');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
});

test('project dialog has working links and keyboard dismissal', async ({ page }) => {
  await openPortfolio(page);
  const trigger = page.getByRole('button', { name: 'View details: Move by Move' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Move by Move' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Open live demo' })).toHaveAttribute('href', 'https://freechessanalysis.vercel.app/');
  await expect(dialog.getByText('Stockfish 19 running locally in the browser')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('dark/light theme persists and the document stays in English', async ({ page }) => {
  await openPortfolio(page);
  await page.getByRole('button', { name: 'Toggle theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('link', { name: 'Tech Stack', exact: true })).toBeVisible();
  const bodyText = await page.locator('body').innerText();
  expect(bodyText).not.toMatch(/Português|Projetos|Sobre|Processo|Contato|Tecnologias|Currículo|Desenvolvido|Todos os direitos|Configurações/i);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('button', { name: 'Toggle theme' })).toBeVisible();
});

test('command palette supports search, arrows, projects and actions', async ({ page }) => {
  await openPortfolio(page);
  await page.keyboard.press('Control+k');
  const search = page.getByRole('combobox', { name: 'Search commands' });
  await expect(search).toBeFocused();
  await search.fill('Move by Move');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog', { name: 'Move by Move' })).toBeVisible();
  await page.keyboard.press('Escape');
  await page.keyboard.press('Control+k');
  await search.fill('light theme');
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('public contact can be opened and copied', async ({ page }) => {
  await openPortfolio(page);
  await expect(page.locator('.footer-email a')).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
  await page.locator('.footer-email').getByRole('button', { name: 'Copy email' }).click();
  await expect(page.locator('.footer-email').getByRole('button', { name: 'Email copied' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(CONTACT_EMAIL);
});

test('mobile navigation opens, navigates and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPortfolio(page);
  await page.getByRole('button', { name: 'Open menu' }).click();
  const nav = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(nav).toBeVisible();
  await nav.getByRole('link', { name: /Projects/ }).click();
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
