import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

const port = process.argv[2] || '5173';
const base = `http://127.0.0.1:${port}/`;
const out = new URL('../docs/screenshots/', import.meta.url);
await mkdir(out, { recursive: true });

const browser = await chromium.launch();

async function capture(name, path, viewport, theme = 'dark', reveal = () => Promise.resolve()) {
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  try {
    await context.addInitScript((value) => localStorage.setItem('fv-theme', value), theme);
    await context.route('https://api.github.com/**', (route) => route.abort());
    const page = await context.newPage();
    await page.goto(new URL(path, base).href);
    await page.evaluate(() => document.fonts.ready);
    await reveal(page);
    const screenshot = await page.screenshot({ animations: 'disabled' });
    const encoded = await page.evaluate(async (png) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      canvas.getContext('2d').drawImage(image, 0, 0);
      return canvas.toDataURL('image/webp', .89).split(',')[1];
    }, screenshot.toString('base64'));
    await writeFile(new URL(`${name}.webp`, out), Buffer.from(encoded, 'base64'));
  } finally {
    await context.close();
  }
}

const waitForPortrait = (page) => page.waitForFunction(() =>
  document.querySelector('.black-hole-canvas')?.dataset.ready === 'true'
  && document.querySelector('.hero-profile-photo')?.naturalWidth > 0);
const waitForCover = (page) => page.waitForFunction(() =>
  document.querySelector('dialog[open] .dialog-preview img, .project-card--featured img')?.naturalWidth > 0);

try {
  await capture('home', '', { width: 1440, height: 900 }, 'dark', waitForPortrait);
  await capture('mobile', '', { width: 390, height: 844 }, 'dark', waitForPortrait);
  await capture('projects', '', { width: 1440, height: 1080 }, 'light', async (page) => {
    await page.locator('#projects').evaluate((section) => {
      window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - 80, behavior: 'instant' });
    });
    await waitForCover(page);
  });
  await capture('details', 'projects/origami/', { width: 1440, height: 940 }, 'dark', async (page) => {
    await page.getByRole('dialog', { name: 'ORIGAMI' }).waitFor();
    await page.waitForFunction(() => document.querySelector('dialog[open] .dialog-preview img')?.naturalWidth > 0);
  });
} finally {
  await browser.close();
}

console.log('Updated README screenshots in docs/screenshots.');
