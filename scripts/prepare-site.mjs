import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const configPath = path.join(root, 'config', 'site.local.json');
const requireProject = process.argv.includes('--require-project');

let config;
try {
  config = JSON.parse(await readFile(configPath, 'utf8'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

const projectId = config?.firebaseProjectId;
if (typeof projectId !== 'string' || !/^[a-z][a-z0-9-]{4,28}[a-z0-9]$/.test(projectId)) {
  const message = 'Set firebaseProjectId in config/site.local.json using the example configuration.';
  if (requireProject) throw new Error(message);
  console.log(message + ' Local build is still available.');
} else {
  await writeFile(path.join(root, '.firebaserc'), JSON.stringify({
    projects: { default: projectId }
  }, null, 2) + '\n');
  console.log(`Firebase project configured: ${projectId}`);
}
