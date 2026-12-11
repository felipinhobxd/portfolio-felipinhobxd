import { chromium } from '@playwright/test';
const browser = await chromium.launch();
for (const width of [360, 768, 1024, 1100, 1280, 1920]) {
  const context = await browser.newContext({ viewport: { width, height: width < 500 ? 844 : 720 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.addInitScript(() => localStorage.setItem('fv-theme', 'dark'));
  await page.goto('http://localhost:5193/', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await page.screenshot({ path: `.shots/bp-${width}.png` });
  await context.close();
}
await browser.close();
