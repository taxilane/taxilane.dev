import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findWarnings } from './check-build-warnings.mjs';

const cleanLog = [
  '16:21:41 [build] output: "static"',
  '16:21:41   ├─ /docs/warnings/index.html (+8ms)',
  '16:21:42 [build] Complete!',
].join('\n');

const warningLog = [
  '16:21:41 [build] output: "static"',
  '\u001b[33m16:21:42 [WARN] [@astrojs/sitemap] No pages found!\u001b[39m',
  '16:21:42 [build] Complete!',
].join('\n');

const scriptPath = fileURLToPath(new URL('./check-build-warnings.mjs', import.meta.url));

function runCheck(log) {
  const logPath = join(mkdtempSync(join(tmpdir(), 'build-log-')), 'build.log');
  writeFileSync(logPath, log);
  try {
    execFileSync(process.execPath, [scriptPath, logPath], { stdio: 'pipe' });
    return 0;
  } catch (error) {
    return error.status;
  }
}

test('finds no warnings in a clean build log', () => {
  assert.deepEqual(findWarnings(cleanLog), []);
});

test('finds Astro warnings even when colored', () => {
  assert.deepEqual(findWarnings(warningLog), ['16:21:42 [WARN] [@astrojs/sitemap] No pages found!']);
});

test('finds Vite and bare warning lines', () => {
  const log = '(!) Some chunks are larger than 500 kB\nwarning: something odd\n16:00:00 [warning] [vite] odd';
  assert.equal(findWarnings(log).length, 3);
});

test('finds Node process warnings and Vite warnings in the middle of a line', () => {
  const log = [
    '(node:2345) [DEP0040] DeprecationWarning: The punycode module is deprecated',
    '(node:2345) ExperimentalWarning: something',
    '16:00:00 [vite] warning: odd chunk',
  ].join('\n');
  assert.equal(findWarnings(log).length, 3);
});

test('passes on a clean log and fails on a log with a warning', () => {
  assert.equal(runCheck(cleanLog), 0);
  assert.equal(runCheck(warningLog), 1);
});
