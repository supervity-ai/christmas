import { access, readFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const names = ['village', 'calling', 'tree', 'desk', 'delivery', 'future'];
async function exists(p) { await access(path.join(root, p)); }
await exists('assets/js/config.json');
JSON.parse(await readFile(path.join(root, 'assets/js/config.json'), 'utf8'));
for (const file of ['assets/js/app.js', 'scenes/tree/bingo.js', 'scenes/village/elves.js', ...names.map(n => `scenes/${n}/scene.js`)]) {
  execFileSync(process.execPath, ['--check', path.join(root, file)], { stdio:'inherit' });
}
for (const name of names) {
  for (const file of ['markup.html', 'scene.css', 'scene.js']) await exists(`scenes/${name}/${file}`);
  const files = await readdir(path.join(root, 'assets/media', name));
  if (!files.length) throw new Error(`No media in ${name}`);
  for (const file of files) await exists(`assets/media/${name}/${file}`);
}
for (const file of ['scenes/tree/bingo.html', 'scenes/tree/bingo.css']) await exists(file);
const app = await readFile(path.join(root, 'assets/js/app.js'), 'utf8');
if (!app.includes("tree:'future', future:'delivery', delivery:'desk'")) throw new Error('Unexpected scene order');
console.log('Checks passed: JavaScript syntax, configuration, scene files, media folders, and scene order.');
