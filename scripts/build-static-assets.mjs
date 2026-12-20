import { cp, mkdir } from 'node:fs/promises';
import path from 'node:path';

export async function buildStaticAssets(root, publicDir) {
  const target = path.join(publicDir, 'assets');
  await mkdir(target, { recursive: true });
  await cp(path.join(root, 'assets'), target, {
    recursive: true,
    filter: (source) => !path.basename(source).startsWith('.')
  });
  for (const folder of ['css', 'js']) {
    await cp(path.join(root, 'src', folder), path.join(target, folder), { recursive: true });
  }
  await cp(path.join(root, 'src', 'static'), publicDir, { recursive: true });
}
