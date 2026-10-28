import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';

// A new filename prevents cached CSS/JS from styling a different HTML release.
const root = new URL('../', import.meta.url);
await mkdir(new URL('assets/', root), { recursive: true });
const versions = {};
for (const source of ['styles.css', 'app.js']) {
  const contents = await readFile(new URL(source, root));
  const hash = createHash('sha256').update(contents).digest('hex').slice(0, 12);
  const [name, extension] = source.split('.');
  versions[source] = `assets/${name}.${hash}.${extension}`;
  await writeFile(new URL(versions[source], root), contents);
}
for (const file of await readdir(root)) {
  if (!file.endsWith('.html')) continue;
  const url = new URL(file, root);
  const original = await readFile(url, 'utf8');
  const updated = original
    .replace(/href="(?:styles\.css(?:\?[^\"]*)?|assets\/styles\.[a-f0-9]+\.css)"/g, `href="${versions['styles.css']}"`)
    .replace(/src="(?:app\.js(?:\?[^\"]*)?|assets\/app\.[a-f0-9]+\.js)"/g, `src="${versions['app.js']}"`);
  if (updated !== original) await writeFile(url, updated);
}
console.log(versions);
