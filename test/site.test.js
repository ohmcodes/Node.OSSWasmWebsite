// Builds the site once, then checks pages, theme controls, links and trace rules on the output.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { findBrokenLinks } from '../functions/check-links.js';
import { BLOCKED_TERMS } from '../libs/projects.js';

execFileSync('node', ['functions/build.js'], { stdio: 'pipe' });

const read = (f) => readFileSync(join('dist', f), 'utf8');

test('all main pages are built', () => {
  for (const f of ['index.html', 'features/index.html', 'downloads/index.html', 'tutorials/index.html', 'changelog/index.html', 'contribute/index.html', '404.html', 'css/site.css', 'js/site.js', 'js/theme.js']) {
    assert.ok(existsSync(join('dist', f)), `${f} missing`);
  }
});

test('theme controls: mode toggle and five accents', () => {
  const html = read('index.html');
  assert.match(html, /id="mode-toggle"/);
  for (const a of ['cyan', 'violet', 'green', 'amber', 'rose']) {
    assert.match(html, new RegExp(`data-accent="${a}"`), `accent ${a}`);
    assert.match(read('css/site.css'), new RegExp(`\\[data-accent="${a}"\\]`));
  }
  assert.match(read('css/site.css'), /\[data-theme="light"\]/);
});

test('downloads page lists the four parts', () => {
  const html = read('downloads/index.html');
  for (const id of ['backend', 'plugin', 'sample-server', 'sample-client']) assert.match(html, new RegExp(`id="${id}"`));
});

test('contribute page renders CONTRIBUTING.md', () => {
  assert.match(read('contribute/index.html'), /Contributing to OSS WASM/);
});

test('no broken internal links', () => {
  assert.deepEqual(findBrokenLinks(), []);
});

test('built pages contain no blocked terms', () => {
  const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
  for (const f of walk('dist').filter((p) => /\.(html|xml|txt|css|js|json|svg)$/.test(p))) {
    const text = readFileSync(f, 'utf8').toLowerCase();
    for (const t of BLOCKED_TERMS) assert.ok(!text.includes(t), `${f} contains a blocked term`);
  }
});
