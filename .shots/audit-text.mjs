import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
await page.goto('http://localhost:5193/', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const data = await page.evaluate(() => ({
  lang: document.documentElement.lang,
  title: document.title,
  description: document.querySelector('meta[name="description"]')?.getAttribute('content'),
  ogLocale: document.querySelector('meta[property="og:locale"]')?.getAttribute('content'),
  text: document.body.innerText,
  labels: [...document.querySelectorAll('[aria-label], [title], [alt], [placeholder]')].map((el) => ({
    tag: el.tagName,
    aria: el.getAttribute('aria-label'),
    title: el.getAttribute('title'),
    alt: el.getAttribute('alt'),
    placeholder: el.getAttribute('placeholder'),
  })),
}));
await writeFile('.shots/visible-text.json', JSON.stringify(data, null, 2));
await browser.close();
console.log(data.lang, data.title, data.text.length);
