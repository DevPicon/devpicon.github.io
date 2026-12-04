import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

for (const locale of ['es', 'en', 'pt']) {
  const root = join('out', locale);
  const pages = (await readdir(root, { recursive: true })).filter(path => path.endsWith('.html'));
  assert(pages.includes('index.html'), `Missing homepage for ${locale}`);
  for (const page of pages) {
    const html = await readFile(join(root, page), 'utf8');
    const lang = html.match(/<html\b[^>]*\blang="([^"]+)"/i)?.[1];
    assert.equal(lang, locale, `Incorrect document language in ${root}/${page}`);
  }
  console.log(`${pages.length} exported pages verified for ${locale}`);
}
