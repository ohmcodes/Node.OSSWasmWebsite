// Keeps tool/vendor traces out of the repo: files and commit messages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { BLOCKED_TERMS } from '../libs/projects.js';

const SKIP = new Set(['node_modules', '.git', 'dist', 'package-lock.json']);
const walk = (d) =>
  readdirSync(d).flatMap((n) => {
    if (SKIP.has(n)) return [];
    const p = join(d, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

test('no blocked terms in repository files', () => {
  for (const f of walk('.').filter((p) => !/\.(png|jpe?g|webp|gif|mp4|webm|ico)$/i.test(p))) {
    const text = readFileSync(f, 'utf8').toLowerCase();
    for (const t of BLOCKED_TERMS) assert.ok(!text.includes(t), `${f} contains a blocked term`);
  }
});

test('no blocked terms or tool co-author trailers in commit messages', () => {
  let log = '';
  try {
    log = execFileSync('git', ['log', '--format=%an %ae %B'], { encoding: 'utf8' }).toLowerCase();
  } catch {
    return; // not a git checkout (for example inside a Docker build)
  }
  for (const t of BLOCKED_TERMS) assert.ok(!log.includes(t), 'a commit contains a blocked term');
});
