import { readFile } from 'node:fs/promises';

export function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function replaceTokens(template, values) {
  return template.replace(/{{([A-Z_]+)}}/g, (_, key) => {
    if (!Object.hasOwn(values, key)) {
      throw new Error(`Missing template token: ${key}`);
    }
    return values[key];
  });
}

export async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, 'utf8'));
}
