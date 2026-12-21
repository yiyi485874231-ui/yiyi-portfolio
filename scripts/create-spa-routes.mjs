import { mkdir, copyFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const source = join('dist', 'index.html');
const routes = [
  'ai-projects',
  'ai-projects/portfolio-website',
  'ai-projects/ai-virtual-character',
  'ai-projects/ai-music-mv',
  'bao',
  'bao/story',
  'bao/storyboard',
  'bao/world',
  'bao/gallery',
];

for (const route of routes) {
  const destination = join('dist', route, 'index.html');
  await mkdir(dirname(destination), { recursive: true });
  await copyFile(source, destination);
}

console.log(`Created static entry points for ${routes.length} project routes.`);
