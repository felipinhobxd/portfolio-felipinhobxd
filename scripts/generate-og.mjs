import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const [font, avatar] = await Promise.all([
  readFile(new URL('../public/fonts/space-grotesk-latin.woff2', import.meta.url), { encoding: 'base64' }),
  readFile(new URL('../public/avatar.png', import.meta.url), { encoding: 'base64' }),
]);
const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html>
    <html lang="pt-BR"><meta charset="utf-8"><style>
      @font-face { font-family: Space; src: url(data:font/woff2;base64,${font}); font-weight: 400 700; }
      body { margin: 0; color: #f1f6ff; font-family: Space, sans-serif; }
      main { box-sizing: border-box; height: 630px; padding: 75px; display: grid; grid-template-columns: 1.15fr .85fr; gap: 58px; align-items: center; background: radial-gradient(ellipse at 78% 35%, #163466, transparent 55%), #080f1f; }
      h1 { margin: 0; font-size: 113px; line-height: .86; letter-spacing: -.085em; }
      h1 span { display: block; color: #b0ceff; }
      p { margin: 22px 0 0; color: #b8c6dc; font-size: 22px; }
      .portrait { display: grid; place-items: end center; overflow: hidden; aspect-ratio: 1.05; border: 1px solid #547cb7; border-radius: 15px; background: radial-gradient(ellipse at 50% 67%, #6095ec, #23457c 74%); }
      img { display: block; width: 79%; height: auto; }
    </style><main>
      <div><h1>Felipe <span>Veçoski</span></h1><p>@felipinhobxd · Desenvolvimento de Sistemas</p></div>
      <div class="portrait"><img src="data:image/png;base64,${avatar}" width="256" height="256" alt=""></div>
    </main></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: fileURLToPath(new URL('../public/og-image.png', import.meta.url)) });
} finally {
  await browser.close();
}
