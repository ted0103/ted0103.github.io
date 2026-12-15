import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const files = readdirSync('dist', { recursive: true });
const pages = files.filter((file) => file.endsWith('.html'));
const read = (file) => readFileSync(join('dist', file), 'utf8');
const retired = /questmark|playground/i;
assert.equal(pages.length, 13, 'Expected 13 generated HTML pages');
assert.ok(!files.some((file) => retired.test(file)), 'A retired page or asset was built');
assert.doesNotMatch(read('sitemap-0.xml'), retired);

for (const file of pages) {
  const html = read(file);
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, `Expected one main heading in ${file}`);
  assert.doesNotMatch(html, /Robin Vale|Wayline|Tandem|Halcyon/, `Reference identity leaked: ${file}`);
  assert.doesNotMatch(
    html,
    /questmark|your photo here|portrait placeholder/i,
    `Outdated content in ${file}`,
  );
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, `Duplicate IDs in ${file}`);
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!/^(?:\/(?!\/)|#)/.test(url)) continue;
    const [path, fragment] = url.split('#');
    const local = decodeURIComponent(path.split('?')[0]);
    const target = local ? join(local, local.endsWith('/') ? 'index.html' : '') : file;
    assert.ok(existsSync(join('dist', target)), `Broken local URL ${url} in ${file}`);
    if (fragment) {
      assert.ok(read(target).includes(`id="${fragment}"`), `Broken anchor ${url} in ${file}`);
    }
  }
}

const everlife = '/case-studies/everlife/';
for (const index of ['index.html', 'case-studies/index.html']) {
  const html = read(index);
  assert.equal(html.match(/class="project-main"/g)?.length, 3);
  assert.ok(html.includes(`href="${everlife}"`), `Missing Everlife in ${index}`);
  assert.match(html, /data-view="list"/);
  assert.match(html, /data-view="grid"/);
}

for (const slug of ['celestial-archive', 'everlife', 'teds-personal-portfolio']) {
  const path = `/case-studies/${slug}/`;
  assert.ok(read(`projects/${slug}/index.html`).includes(`url=${path}`));
  const detail = read(join(path, 'index.html'));
  assert.match(detail, /class="next-project"/);
  if (slug === 'teds-personal-portfolio') {
    assert.doesNotMatch(detail, /href="https:\/\/github.com\/ted0103\/ted0103.github.io"/);
  } else {
    assert.ok(detail.includes(`href="https://github.com/ted0103/${slug}"`));
    assert.ok(detail.includes(`href="https://ted0103.github.io/${slug}/"`));
  }
}
console.log(`Verified ${pages.length} pages, project navigation, links, anchors, assets and sitemap.`);
