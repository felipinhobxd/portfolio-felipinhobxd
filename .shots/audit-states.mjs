import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
await page.goto('http://localhost:5193/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const states = {};
await page.getByRole('button', { name: 'View details: ORIGAMI' }).click();
states.dialog = await page.getByRole('dialog').innerText();
await page.keyboard.press('Escape');
await page.keyboard.press('Control+k');
states.palette = await page.getByRole('dialog').innerText();
await page.keyboard.press('Escape');
const terminal = page.locator('#terminal');
await terminal.scrollIntoViewIfNeeded();
const input = page.getByRole('textbox', { name: 'Type a command in the terminal' });
for (const command of ['help', 'projects', 'skills', 'about', 'contact']) {
  await input.fill(command);
  await input.press('Enter');
}
states.terminal = await page.getByRole('log').innerText();
states.labels = await page.evaluate(() => [...document.querySelectorAll('[aria-label], [title], [alt], [placeholder]')].map((el) => [el.getAttribute('aria-label'), el.getAttribute('title'), el.getAttribute('alt'), el.getAttribute('placeholder')].filter(Boolean).join(' | ')));
await page.setViewportSize({ width: 390, height: 844 });
await page.getByRole('button', { name: 'Open menu' }).click();
states.mobileMenu = await page.getByRole('navigation', { name: 'Mobile navigation' }).innerText();
await writeFile('.shots/visible-states.json', JSON.stringify(states, null, 2));
await browser.close();
console.log('states', Object.keys(states).map((key) => `${key}:${states[key].length}`).join(' '));
