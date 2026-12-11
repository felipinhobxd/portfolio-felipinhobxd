import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

if (existsSync(resolve('.env'))) process.loadEnvFile(resolve('.env'));
const siteUrl = process.env.VITE_SITE_URL?.replace(/\/$/, '');
const dist = resolve('dist');

if (!siteUrl) {
  console.info('SEO: sitemap e canonical serão gerados quando VITE_SITE_URL for definido.');
  process.exit(0);
}

let url;
try {
  url = new URL(siteUrl);
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') throw new Error();
} catch {
  throw new Error('VITE_SITE_URL deve ser uma URL HTTPS válida, sem caminho de arquivo.');
}

const base = process.env.VITE_BASE_PATH || '/';
const normalizedBase = base.endsWith('/') ? base : `${base}/`;
const location = new URL(normalizedBase, `${siteUrl}/`).toString();
const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${location}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;
await writeFile(resolve(dist, 'sitemap.xml'), sitemap);
const robotsPath = resolve(dist, 'robots.txt');
const robots = await readFile(robotsPath, 'utf8');
const sitemapLine = `Sitemap: ${new URL(`${normalizedBase}sitemap.xml`, `${siteUrl}/`)}`;
await writeFile(robotsPath, `${robots.replace(/\n?Sitemap:.*$/gm, '').trim()}\n\n${sitemapLine}\n`);
console.info(`SEO: sitemap gerado para ${location}`);
