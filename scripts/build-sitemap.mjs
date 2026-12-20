import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { escapeHtml } from './lib/render.mjs';

export async function buildSitemap(publicDir, site) {
  await writeFile(path.join(publicDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://${escapeHtml(site.domain)}/</loc></url>
</urlset>
`);
}
