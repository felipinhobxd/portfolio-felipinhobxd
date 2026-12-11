import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const [display, mono, avatar] = await Promise.all([
  readFile(new URL('../public/fonts/space-grotesk-latin.woff2', import.meta.url), { encoding: 'base64' }),
  readFile(new URL('../public/fonts/jetbrains-mono-latin.woff2', import.meta.url), { encoding: 'base64' }),
  readFile(new URL('../public/avatar.png', import.meta.url), { encoding: 'base64' }),
]);
const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html>
    <html lang="en"><meta charset="utf-8"><style>
      @font-face { font-family: Display; src: url(data:font/woff2;base64,${display}); font-weight: 400 700; }
      @font-face { font-family: Mono; src: url(data:font/woff2;base64,${mono}); font-weight: 400 600; }
      * { box-sizing: border-box; }
      body { margin: 0; color: #eef4ff; font-family: Display, sans-serif; }
      main { position: relative; height: 630px; padding: 72px 76px; display: grid; grid-template-columns: 1fr 430px; gap: 40px; align-items: center; overflow: hidden;
        background: radial-gradient(700px 460px at 78% 40%, rgba(72, 128, 255, .28), transparent 68%), radial-gradient(520px 420px at 10% 100%, rgba(45, 212, 191, .13), transparent 70%), linear-gradient(150deg, #05070e, #081426 70%, #05070e); }
      main::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(140, 180, 255, .08) 1px, transparent 1px), linear-gradient(90deg, rgba(140, 180, 255, .08) 1px, transparent 1px); background-size: 56px 56px; mask-image: radial-gradient(ellipse at 55% 45%, #000, transparent 78%); }
      .copy, .photo { position: relative; }
      .eyebrow { display: inline-flex; align-items: center; gap: 10px; padding: 8px 14px; border: 1px solid rgba(140, 180, 255, .25); border-radius: 999px; background: rgba(10, 20, 38, .7); color: #a8bdd8; font: 500 15px Mono, monospace; letter-spacing: .08em; text-transform: uppercase; }
      .dot { width: 7px; height: 7px; border-radius: 50%; background: #7de2d1; box-shadow: 0 0 12px #7de2d1; }
      h1 { margin: 28px 0 0; font-size: 88px; line-height: 1.04; letter-spacing: -.065em; font-weight: 600; }
      h1 span { display: block; padding-inline-end: .065em; padding-block-end: .16em; margin-block-end: -.16em; background: linear-gradient(110deg, #7fb2ff, #7de2d1 60%, #b9a7ff); -webkit-background-clip: text; background-clip: text; color: transparent; }
      p { margin: 26px 0 0; color: #a8bdd8; font: 400 22px/1.5 Mono, monospace; }
      .meta { display: flex; gap: 26px; margin-top: 38px; color: #7187a3; font: 400 15px Mono, monospace; }
      .meta b { color: #dfe9ff; font-weight: 500; }
      .photo { width: 430px; height: 430px; display: grid; place-items: center; isolation: isolate; }
      .photo::before, .photo::after { content: ''; position: absolute; inset: 0; z-index: -1; }
      .photo::before { inset: 17% -10% 8%; transform: rotate(-18deg); filter: blur(5px);
        background: radial-gradient(ellipse, transparent 46%, #643383 54%, #ffad74 58%, #af75f7 61%, #334093 65%, transparent 73%); }
      .photo::after { border-radius: 50%; background:
        radial-gradient(circle closest-side, #060511 68%, #a879be 70%, #ffd0a2 72%, #7444ad 73%, #4b358d 77%, transparent 90%);
        mask-image: conic-gradient(from 60deg, #0008, #000 56%, #0008); }
      img { display: block; width: 70%; height: 70%; border-radius: 50%; object-fit: cover; object-position: center;
        border: 1px solid #583675; background: radial-gradient(ellipse at 54% 82%, #18112a, #060711 72%); }
    </style><main>
      <div class="copy">
        <div class="eyebrow"><span class="dot"></span>Curious mind · Future electrician</div>
        <h1>Felipe <span>Veçoski</span></h1>
        <p>Software experiments, computer hardware<br>and a curiosity for electricity.</p>
        <div class="meta"><span><b>@felipinhobxd</b> GitHub</span><span>Brazil</span></div>
      </div>
      <div class="photo"><img src="data:image/png;base64,${avatar}" width="418" height="418" alt=""></div>
    </main></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);
  await page.screenshot({ path: fileURLToPath(new URL('../public/og-image.png', import.meta.url)) });
} finally {
  await browser.close();
}
