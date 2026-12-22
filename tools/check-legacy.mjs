// Checks that legacy.html, the page for old iPhones and iPads, was built from the source as it is now.
//   node tools/check-legacy.mjs
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (file) => readFileSync(ROOT + file, 'utf8');
const problems = [];

// The same list, in the same order, as `sources` in tools/legacy/make.mjs.
const index = read('index.html');
const found = (pattern) => [...index.matchAll(pattern)].map((m) => m[1]);
const sources = ['index.html', ...found(/<link rel="stylesheet" href="([^"]+)"/g), ...found(/<script src="([^"]+)"/g),
  ...['make.mjs', 'shims.js', 'old-css.js', 'base.css', 'extra.css'].map((file) => `tools/legacy/${file}`)];
const stamp = createHash('sha256').update(sources.map(read).join('\0')).digest('hex').slice(0, 16);

const page = read('legacy.html'), built = page.match(/Source ([0-9a-f]{16})/)?.[1];
if (built !== stamp) problems.push(`legacy.html is out of date (built from ${built}, the source is ${stamp})`);

const files = new Set([...(page + read('legacy/app.js')).matchAll(/legacy\/[\w./-]+\.(?:png|jpg|js)/g)].map((m) => m[0]));
for (const file of files) if (!existsSync(ROOT + file)) problems.push(`${file} is missing`);

if (problems.length) {
  console.error(problems.join('\n') + '\nBuild it again: cd tools/legacy && npm install && node make.mjs');
  process.exit(1);
}
console.log(`legacy.html matches the source; ${files.size} files it names are there`);
