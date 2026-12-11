// Captura visual para iteração de design. Uso: node scripts/capture.mjs [port] [theme]
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const port = process.argv[2] || '5193';
const theme = process.argv[3] || 'dark';
const base = `http://localhost:${port}/`;
const out = '.shots';
await mkdir(out, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
const page = await context.newPage();
await page.addInitScript((value) => {
  localStorage.setItem('fv-theme', value);
  localStorage.setItem('fv-language', 'pt-BR');
}, theme);
await page.goto(base, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1200);
await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });

// Rola a página inteira para disparar todos os reveals antes das capturas.
async function scrollThrough(target) {
  await target.evaluate(async () => {
    const step = Math.max(320, Math.round(window.innerHeight * 0.7));
    const height = document.documentElement.scrollHeight;
    for (let y = 0; y < height; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
    window.scrollTo(0, height);
    await new Promise((resolve) => setTimeout(resolve, 300));
    window.scrollTo(0, 0);
    await new Promise((resolve) => setTimeout(resolve, 500));
  });
}

await scrollThrough(page);
await page.screenshot({ path: `${out}/${theme}-full.png`, fullPage: true });

// Esconde elementos fixos (header, skip link, voltar ao topo) para evitar artefatos nas capturas por seção.
await page.addStyleTag({ content: '.site-header, .skip-link, .back-to-top, .toast, .scroll-progress { visibility: hidden !important; } html { scroll-behavior: auto !important; }' });

const sections = [
  ['hero', '#top'],
  ['projects', '#projects'],
  ['about', '#about'],
  ['process', '#process'],
  ['technologies', '#technologies'],
  ['github', '#github-data'],
  ['activity', '#activity'],
  ['terminal', '#terminal'],
  ['footer', '#contact'],
];

for (const [name, selector] of sections) {
  const element = page.locator(selector);
  if (await element.count()) {
    await element.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1300);
    await element.screenshot({ path: `${out}/${theme}-${name}.png` });
  }
}

// Dialog
await page.locator('#projects').scrollIntoViewIfNeeded();
await page.getByRole('button', { name: 'Ver detalhes: NoMeuBairro' }).click();
await page.waitForTimeout(600);
await page.screenshot({ path: `${out}/${theme}-dialog.png` });
await page.keyboard.press('Escape');
await page.waitForTimeout(250);

// Palette
await page.keyboard.press('Control+k');
await page.waitForTimeout(400);
await page.screenshot({ path: `${out}/${theme}-palette.png` });
await page.keyboard.press('Escape');

// Mobile
const mobile = await context.newPage();
await mobile.setViewportSize({ width: 390, height: 844 });
await mobile.goto(base, { waitUntil: 'networkidle' });
await mobile.evaluate(() => document.fonts.ready);
await mobile.waitForTimeout(900);
await mobile.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
await scrollThrough(mobile);
await mobile.screenshot({ path: `${out}/${theme}-mobile-full.png`, fullPage: true });

const mobileSections = [
  ['hero', '#top'],
  ['projects', '#projects'],
  ['about', '#about'],
  ['process', '#process'],
  ['github', '#github-data'],
  ['footer', '#contact'],
];

for (const [name, selector] of mobileSections) {
  const element = mobile.locator(selector);
  if (await element.count()) {
    await mobile.evaluate((target) => {
      const node = document.querySelector(target);
      if (node) window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY - 72);
    }, selector);
    await mobile.waitForTimeout(1400);
    await mobile.screenshot({ path: `${out}/${theme}-mobile-${name}.png` });
  }
}

// Menu mobile aberto
await mobile.evaluate(() => window.scrollTo(0, 0));
await mobile.waitForTimeout(300);
await mobile.getByRole('button', { name: 'Abrir menu' }).click();
await mobile.waitForTimeout(450);
await mobile.screenshot({ path: `${out}/${theme}-mobile-menu.png` });

await browser.close();
console.log(`Capturas em ${out} (${theme})`);
