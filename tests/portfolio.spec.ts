import { expect, test } from '@playwright/test';
import { CONTACT_EMAIL } from '../src/lib/contact';
import { openPortfolio } from './helpers';

test('home shows Felipe Veçoski and the profile photo, with projects in the navigation', async ({ page }) => {
  await openPortfolio(page);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Felipe Veçoski');
  await expect(page.locator('.black-hole-canvas')).toBeVisible();
  await expect(page.locator('.hero-profile-photo')).toBeVisible();
  await expect(page.locator('.hero-profile-photo')).toHaveCount(1);
  const portrait = await page.locator('.hero-profile-photo').boundingBox();
  const stage = await page.locator('.black-hole').boundingBox();
  expect(portrait).not.toBeNull();
  expect(stage).not.toBeNull();
  if (portrait && stage) {
    expect(portrait.width / stage.width).toBeGreaterThan(.6);
    expect(portrait.x + portrait.width / 2).toBeCloseTo(stage.x + stage.width / 2, 0);
    expect(portrait.y + portrait.height / 2).toBeCloseTo(stage.y + stage.height / 2, 0);
  }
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

test('electrician labels generate changing discharges and respect motion changes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await openPortfolio(page);

  for (const region of ['.hero-badge', '.hero-profile-facts']) {
    const label = page.locator(`${region} .electrician-energy`);
    await expect(label).toHaveCSS('color', 'rgb(121, 221, 255)');
    await expect(label).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(label).toHaveCSS('border-top-width', '0px');
    const arc = page.locator(`${region} .electrician-energy__arcs`);
    await arc.scrollIntoViewIfNeeded();
    await expect(arc).toBeVisible();
    await expect(arc).toHaveAttribute('aria-hidden', 'true');
    const frames = new Set<string>();
    await expect.poll(async () => {
      const frame = await arc.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
      frames.add(frame);
      return frames.size;
    }).toBeGreaterThan(3);
  }

  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const arc of await page.locator('.electrician-energy__arcs').all()) {
    await expect(arc).toBeHidden();
    await expect.poll(() => arc.evaluate((canvas: HTMLCanvasElement) => {
      const bytes = canvas.getContext('2d')?.getImageData(0, 0, canvas.width, canvas.height).data;
      return bytes?.some((byte) => byte !== 0);
    })).toBe(false);
  }
  await page.getByRole('button', { name: 'Toggle theme' }).click();
  for (const label of await page.locator('.electrician-energy').all()) {
    await expect(label).toHaveCSS('color', 'rgb(0, 88, 135)');
    await expect(label).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  }
});

test('black hole renders, pauses offscreen and draws only a still with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    const original = WebGL2RenderingContext.prototype.drawArrays;
    WebGL2RenderingContext.prototype.drawArrays = function (...args) {
      if (this.canvas instanceof HTMLCanvasElement && this.canvas.matches('.black-hole-canvas')) {
        this.canvas.dataset.draws = String(Number(this.canvas.dataset.draws ?? 0) + 1);
      }
      original.apply(this, args);
    };
  });
  await openPortfolio(page);
  const scene = page.locator('.black-hole-canvas');
  const draws = async () => Number(await scene.getAttribute('data-draws'));
  await scene.scrollIntoViewIfNeeded();
  await expect(scene).toHaveAttribute('data-ready', 'true');
  await expect.poll(draws).toBeGreaterThan(3);
  const previous = await draws();
  await expect.poll(draws).toBeGreaterThan(previous);

  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect.poll(async () => {
    const before = await draws();
    await new Promise((resolve) => setTimeout(resolve, 180));
    return await draws() - before;
  }).toBe(0);

  const paused = await draws();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await scene.scrollIntoViewIfNeeded();
  await expect.poll(draws).toBeGreaterThan(paused);
  await expect.poll(async () => {
    const before = await draws();
    await new Promise((resolve) => setTimeout(resolve, 350));
    return await draws() - before;
  }).toBe(0);
});

test('black hole keeps an accessible fallback when WebGL2 is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = new Proxy(HTMLCanvasElement.prototype.getContext, {
      apply(target, canvas, args) {
        if (args[0] === 'webgl2') return null;
        return Reflect.apply(target, canvas, args);
      },
    });
  });
  await openPortfolio(page);
  await expect(page.getByRole('img', { name: /black hole with a lensed accretion disk/i })).toBeVisible();
  await expect(page.locator('.black-hole-fallback')).toBeVisible();
  await expect(page.locator('.black-hole-canvas')).toHaveAttribute('data-ready', 'false');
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

test('project addresses work on reload and closing restores focus', async ({ page }) => {
  await openPortfolio(page);
  const opener = page.getByRole('button', { name: 'View details: ORIGAMI' });
  await opener.click();
  const dialog = page.getByRole('dialog', { name: 'ORIGAMI' });
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(/\/projects\/origami\/$/);
  await expect(dialog.getByRole('heading', { name: 'Case study' })).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Close project details' })).toBeFocused();
  await dialog.getByRole('button', { name: 'Copy project link' }).click();
  await expect(dialog.getByRole('status')).toHaveText('Project link copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
  const sharedAddress = page.url();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();

  await page.goto(sharedAddress);
  await expect(dialog).toBeVisible();
  await expect(page).toHaveTitle('ORIGAMI | Felipe Veçoski');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'ORIGAMI | Felipe Veçoski');
  await page.reload();
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeFocused();
});

test('the new screenshot galleries expose the individual captures at full size', async ({ page }) => {
  await openPortfolio(page);
  const captures = {
    origami: ['origami-editor.webp'],
    'sindrome-overlay': ['sindrome-overlay-transparent.webp', 'sindrome-overlay-dark.webp'],
    'chat-plays': ['chat-plays-profiles.webp', 'chat-plays-connections.webp'],
  };

  for (const [project, files] of Object.entries(captures)) {
    await page.goto(`/projects/${project}/`);
    const gallery = page.getByRole('region', { name: 'Screenshots' });
    const links = gallery.getByRole('link', { name: /Open full-size screenshot/ });
    await expect(links).toHaveCount(files.length);
    for (const [index, file] of files.entries()) {
      const path = `/projects/${file}`;
      await expect(links.nth(index)).toHaveAttribute('href', path);
      expect((await page.request.get(path)).ok()).toBe(true);
    }
  }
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
  for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 1000 });
    await openPortfolio(page);
    const dimensions = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    expect(dimensions.scroll, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport + 1);
    if (!process.env.PLAYWRIGHT_TEXT_ONLY) {
      await page.screenshot({ path: testInfo.outputPath(`portfolio-${width}.png`), fullPage: width === 390 || width === 1440 });
    }
  }
});
