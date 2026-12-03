// Builds the whole site into dist/. Usage: npm run build
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { loadEnv } from '../libs/env.js';
import { loadContent } from '../libs/content.js';
import { routes } from '../routes/pages.js';

loadEnv();

const OUT = 'dist';
const base = (process.env.SITE_BASE || '').replace(/\/$/, '');
const siteUrl = (process.env.SITE_URL || '').replace(/\/$/, '');

const content = loadContent();
const ctx = { base, siteUrl, site: content.site, content };

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// Static files first: public/ goes to the root, assets/ to /assets
if (existsSync('public')) cpSync('public', OUT, { recursive: true });
if (existsSync('assets')) cpSync('assets', join(OUT, 'assets'), { recursive: true });

const pages = routes(content);
for (const page of pages) {
  const html = page.render({ ...ctx, path: page.path });
  const target = join(OUT, page.file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
}

const urls = pages.filter((p) => !p.hidden).map((p) => `${siteUrl}${base}${p.path}`);
if (siteUrl) {
  writeFileSync(
    join(OUT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${u}</loc></url>`)
      .join('\n')}\n</urlset>\n`,
  );
}

console.log(`Built ${pages.length} pages into ${OUT}/ (base "${base}")`);
