import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createServer, loadEnv } from 'vite';

const env = loadEnv('production', process.cwd());
// Keep production SEO complete even when the hosting provider does not expose
// VITE_SITE_URL during a build. The env var still overrides this canonical origin.
const origin = new URL(env.VITE_SITE_URL || 'https://felipeve.vercel.app/');
if (origin && (origin.protocol !== 'https:' || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash)) {
  throw new Error('VITE_SITE_URL must be the HTTPS origin of the site, without a path.');
}

const base = (env.VITE_BASE_PATH || '/').replace(/\/?$/, '/');
const dist = resolve('dist');
const indexPath = resolve(dist, 'index.html');
const html = await readFile(indexPath, 'utf8');
const escape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const absolute = (path) => origin ? new URL(path, origin).href : path;
const setMeta = (document, attributes, value) => {
  const matchedTag = new RegExp('(<meta (?:property|name)="(?:' + attributes + ')" content=")[^"]*(")', 'g');
  return document.replace(matchedTag, (_, prefix, suffix) => `${prefix}${escape(value)}${suffix}`);
};

function withUrls(document, path, imagePath) {
  const imageHtml = setMeta(document, 'og:image|twitter:image', absolute(imagePath));
  if (!origin) return imageHtml;
  const url = escape(absolute(path));
  return imageHtml.replace('</head>', `    <link rel="canonical" href="${url}">\n    <meta property="og:url" content="${url}">\n  </head>`);
}

await writeFile(indexPath, withUrls(html, base, `${base}og-image.png`));

const loader = await createServer({ configFile: false, appType: 'custom', server: { middlewareMode: true, watch: null, ws: false } });
try {
  const { projects } = await loader.ssrLoadModule('/src/data/projects.ts');
  const paths = [base];
  await Promise.all(projects.map(async ({ id, name, description, screenshot }) => {
    const title = `${name} | Felipe Veçoski`;
    const path = `${base}projects/${id}/`;
    const image = screenshot ? `projects/${screenshot.file}` : 'og-image.png';
    let page = html.replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`);
    page = setMeta(page, 'og:title|twitter:title', title);
    page = setMeta(page, 'description|og:description|twitter:description', description.en);
    if (screenshot) {
      page = setMeta(page, 'og:image:alt|twitter:image:alt', screenshot.alt.en);
      page = page.replace(/\s*<meta property="og:image:(?:width|height)" content="\d+"\s*\/>/g, '');
    }
    const directory = resolve(dist, 'projects', id);
    await mkdir(directory, { recursive: true });
    await writeFile(resolve(directory, 'index.html'), withUrls(page, path, `${base}${image}`));
    paths.push(path);
  }));

  if (origin) {
    const urls = paths.sort().map((path) => `  <url><loc>${escape(absolute(path))}</loc></url>`).join('\n');
    await writeFile(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
    const robotsPath = resolve(dist, 'robots.txt');
    const robots = await readFile(robotsPath, 'utf8');
    await writeFile(robotsPath, `${robots.replace(/\n?Sitemap:.*$/gm, '').trim()}\n\nSitemap: ${absolute(`${base}sitemap.xml`)}\n`);
  }
  console.info(`SEO: generated metadata for ${projects.length} project pages${origin ? ' and updated the sitemap' : ''}.`);
} finally {
  await loader.close();
}
