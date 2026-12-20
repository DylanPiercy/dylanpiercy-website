import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { escapeHtml, readJson, replaceTokens } from './lib/render.mjs';

export async function buildContentPages(root, publicDir, site) {
  const templatesDir = path.join(root, 'src', 'templates');
  const contentDir = path.join(root, 'src', 'content');
  const shared = {
    NAME: escapeHtml(site.name),
    ROLE: escapeHtml(site.role),
    DOMAIN: escapeHtml(site.domain),
    YEAR: String(new Date().getFullYear())
  };

  for (const partial of ['head', 'header', 'footer', 'scripts']) {
    const template = await readFile(path.join(templatesDir, 'partials', `site-${partial}.html`), 'utf8');
    shared[`SITE_${partial.toUpperCase()}`] = replaceTokens(template, shared);
  }

  for (const [page, filename] of [['home', 'index.html'], ['404', '404.html']]) {
    const content = await readJson(path.join(contentDir, `${page}.json`));
    const template = await readFile(path.join(templatesDir, `${page}.html`), 'utf8');
    const html = replaceTokens(template, {
      ...shared,
      TITLE: escapeHtml(content.seo.title),
      META_DESCRIPTION: escapeHtml(content.seo.description),
      HEADING: escapeHtml(content.heading),
      DESCRIPTION: escapeHtml(content.description),
      HOME_LINK: escapeHtml(content.homeLink ?? '')
    });
    await writeFile(path.join(publicDir, filename), html);
  }
}
