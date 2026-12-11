import fs from 'node:fs';
import * as si from 'simple-icons';
const map = {
  javascript: si.siJavascript, typescript: si.siTypescript, python: si.siPython,
  react: si.siReact, nextjs: si.siNextdotjs, html5: si.siHtml5, css: si.siCss, tailwindcss: si.siTailwindcss,
  pwa: si.siPwa, nodejs: si.siNodedotjs, supabase: si.siSupabase,
  postgresql: si.siPostgresql, git: si.siGit, github: si.siGithub,
  vercel: si.siVercel, githubactions: si.siGithubactions, twitch: si.siTwitch,
  youtube: si.siYoutube, obsstudio: si.siObsstudio, whatsapp: si.siWhatsapp,
  vite: si.siVite, codemirror: si.siCodemirror,
};
const entries = Object.entries(map).map(([key, icon]) => `  ${key}: { title: ${JSON.stringify(icon.title)}, hex: '${icon.hex}', paths: [{ d: ${JSON.stringify(icon.path)} }] },`);
const svg = fs.readFileSync('.shots/assets/playwright.svg', 'utf8');
const pw = [...svg.matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)].map((m) => `      { d: ${JSON.stringify(m[1])}, fill: '${m[2]}' },`);
const out = `// Generated from simple-icons 16.x and the official Playwright logo (playwright.dev).
// Run scripts/generate-brand-icons.mjs to refresh. Only the glyphs used by the site are bundled.
export interface BrandGlyph { d: string; fill?: string }
export interface BrandIconData { title: string; hex: string; paths: readonly BrandGlyph[]; viewBox?: string }

export const brandIcons = {
${entries.join('\n')}
  playwright: {
    title: 'Playwright',
    hex: '2EAD33',
    viewBox: '0 0 400 400',
    paths: [
${pw.join('\n')}
    ],
  },
} as const;

export type BrandIconName = keyof typeof brandIcons;
`;
fs.writeFileSync('src/data/brand-icons.ts', out);
console.log('written', out.length, 'chars; playwright paths:', pw.length);
