import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, relative, join } from 'node:path';

const dist = resolve('dist');
const prefix = '/' + (process.env.BASE_PATH || '').split('/').filter(Boolean).join('/');
const base = prefix === '/' ? '/' : prefix + '/';
const files = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith('.html')) files.push(path);
  }
}
await walk(dist);

const problems = [];
let checked = 0;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const local = relative(dist, file).split('\\').join('/');
  const pagePath = base + local.replace(/index\.html$/, '');
  for (const match of html.matchAll(/\b(?:href|src|data)="([^"]*)"/g)) {
    const value = match[1].replaceAll('&amp;', '&');
    if (!value || /^(?:https?:|mailto:|tel:|data:|\/\/)/i.test(value)) continue;
    const url = new URL(value, 'https://local.invalid' + pagePath);
    if (!url.pathname.startsWith(base)) {
      problems.push(`${local}: outside base path: ${value}`);
      continue;
    }
    const pathname = decodeURIComponent(url.pathname.slice(base.length));
    const target = resolve(dist, pathname || '.');
    try {
      const info = await stat(target);
      const targetFile = info.isDirectory() ? join(target, 'index.html') : target;
      await stat(targetFile);
      if (url.hash && targetFile.endsWith('.html')) {
        const targetHtml = targetFile === file ? html : await readFile(targetFile, 'utf8');
        const id = decodeURIComponent(url.hash.slice(1));
        if (!targetHtml.includes(`id="${id}"`)) problems.push(`${local}: missing anchor: ${value}`);
      }
      checked++;
    } catch {
      problems.push(`${local}: missing target: ${value}`);
    }
  }
}
if (!files.length) problems.push('No HTML files found. Run the build first.');
if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Verified ${checked} local links and assets across ${files.length} HTML pages.`);
}
