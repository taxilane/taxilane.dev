import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { resolveSiteCommit, writeBuildInfo } from './build-info.mjs';

const siteCommit = '1111111111111111111111111111111111111111';
const env = { GITHUB_SHA: siteCommit };

function makeRoot() {
  return mkdtempSync(join(tmpdir(), 'build-info-'));
}

function readWritten(rootDir) {
  return JSON.parse(readFileSync(join(rootDir, 'public', 'build-info.json'), 'utf8'));
}

test('writes the site commit alone when the docs source is missing', () => {
  const rootDir = makeRoot();
  writeBuildInfo(rootDir, env);
  assert.deepEqual(readWritten(rootDir), { site: { commit: siteCommit } });
});

test('adds the docs repository, ref and commit when the docs source exists', () => {
  const rootDir = makeRoot();
  const docs = { repository: 'example/product', ref: 'main', commit: '2222222222222222222222222222222222222222' };
  mkdirSync(join(rootDir, 'src', 'generated'), { recursive: true });
  writeFileSync(join(rootDir, 'src', 'generated', 'docs-source.json'), JSON.stringify({ ...docs, extra: true }));
  writeBuildInfo(rootDir, env);
  assert.deepEqual(readWritten(rootDir), { site: { commit: siteCommit }, docs });
});

test('reports an unknown commit outside a Git checkout', () => {
  assert.equal(resolveSiteCommit(makeRoot(), {}), 'unknown');
});

test('falls back to the checked out commit outside GitHub Actions', () => {
  assert.match(resolveSiteCommit(process.cwd(), {}), /^[0-9a-f]{40}$/);
});
