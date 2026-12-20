import { mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readJson } from './lib/render.mjs';
import { buildStaticAssets } from './build-static-assets.mjs';
import { buildContentPages } from './build-content-pages.mjs';
import { buildSitemap } from './build-sitemap.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const publicDir = path.join(root, 'public');
const site = await readJson(path.join(root, 'src', 'content', 'site.json'));

// public/ contains generated files only.
await rm(publicDir, { recursive: true, force: true });
await mkdir(publicDir, { recursive: true });

await buildStaticAssets(root, publicDir);
await buildContentPages(root, publicDir, site);
await buildSitemap(publicDir, site);

console.log('Portfolio built in public/.');
