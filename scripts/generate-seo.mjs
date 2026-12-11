import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { loadEnv } from 'vite';

const env = loadEnv('production', process.cwd());
const siteOrigin = env.VITE_SITE_URL;
if (!siteOrigin) {
  console.info('SEO: set VITE_SITE_URL to generate the canonical URL and sitemap.');
  process.exit(0);
}

const origin = new URL(siteOrigin);
if (origin.protocol !== 'https:' || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash) {
  throw new Error('VITE_SITE_URL must be the HTTPS origin of the site, without a path.');
}

const base = env.VITE_BASE_PATH || '/';
const location = new URL(base.endsWith('/') ? base : `${base}/`, origin);
const image = new URL('og-image.png', location);
const dist = resolve('dist');

const escape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const indexPath = resolve(dist, 'index.html');
const html = await readFile(indexPath, 'utf8');
const metadata = [
  `<link rel="canonical" href="${escape(location)}">`,
  `<meta property="og:url" content="${escape(location)}">`,
].join('\n    ');
await writeFile(indexPath, html
  .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*(")/g, `$1${escape(image)}$2`)
  .replace('</head>', `    ${metadata}\n  </head>`));

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escape(location)}</loc></url>\n</urlset>\n`;
await writeFile(resolve(dist, 'sitemap.xml'), sitemap);
const robotsPath = resolve(dist, 'robots.txt');
const robots = await readFile(robotsPath, 'utf8');
await writeFile(robotsPath, `${robots.replace(/\n?Sitemap:.*$/gm, '').trim()}\n\nSitemap: ${new URL('sitemap.xml', location)}\n`);
console.info(`SEO: canonical URL and sitemap generated for ${location}`);
