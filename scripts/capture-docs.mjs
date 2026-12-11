// Gera as capturas usadas no README. Uso: node scripts/capture-docs.mjs [port]
import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const port = process.argv[2] || '5193';
const base = `http://localhost:${port}/`;
const out = '.shots/docs';
await mkdir(out, { recursive: true });

const browser = await chromium.launch();

async function openPage(theme, viewport) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.addInitScript((value) => {
    localStorage.setItem('fv-theme', value);
    localStorage.setItem('fv-language', 'pt-BR');
  }, theme);
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(900);
  return { context, page };
}

// Home (tema escuro)
{
  const { context, page } = await openPage('dark', { width: 1440, height: 860 });
  await page.screenshot({ path: `${out}/home.png` });
  await context.close();
}

// Projetos e detalhes (tema claro)
{
  const { context, page } = await openPage('light', { width: 1440, height: 1080 });
  await page.evaluate(() => {
    const section = document.querySelector('#projects');
    if (section) window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY - 88);
  });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/projects.png` });

  await page.getByRole('button', { name: 'Ver detalhes: NoMeuBairro' }).click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/details.png` });
  await context.close();
}

// Mobile (tema escuro)
{
  const { context, page } = await openPage('dark', { width: 390, height: 844 });
  await page.screenshot({ path: `${out}/mobile.png` });
  await context.close();
}

await browser.close();
console.log(`Capturas de documentação em ${out}`);
