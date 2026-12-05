import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fetchSource, ImportError, sourceConfiguration } from './source.mjs';

describe('sourceConfiguration', () => {
  it('defaults to the product repository main branch', () => {
    assert.deepEqual(sourceConfiguration({}), { repository: 'CiroFeliu/Taxilane', ref: 'main', localPath: undefined });
  });

  it('reads the repository, ref and local path from the environment', () => {
    const environment = { DOCS_REPOSITORY: 'example/project', DOCS_REF: 'develop', DOCS_LOCAL_PATH: '/tmp/checkout' };

    assert.deepEqual(sourceConfiguration(environment), { repository: 'example/project', ref: 'develop', localPath: '/tmp/checkout' });
  });

  it('treats empty variables as unset', () => {
    assert.deepEqual(sourceConfiguration({ DOCS_REPOSITORY: '', DOCS_REF: ' ' }), sourceConfiguration({}));
  });
});

describe('fetchSource from a local checkout', () => {
  let workspace;

  before(async () => {
    workspace = await mkdtemp(path.join(tmpdir(), 'docs-source-test-'));
  });

  after(async () => {
    await rm(workspace, { recursive: true, force: true });
  });

  async function repository(name, files) {
    const root = path.join(workspace, name);
    for (const [file, content] of Object.entries(files)) {
      await mkdir(path.dirname(path.join(root, file)), { recursive: true });
      await writeFile(path.join(root, file), content);
    }
    const git = (...args) => execFileSync('git', args, { cwd: root, stdio: 'pipe' }).toString().trim();
    git('init', '--quiet');
    git('add', '.');
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '--quiet', '-m', 'Docs');
    return { root, commit: git('rev-parse', 'HEAD') };
  }

  it('reads the checkout in place and records its commit', async () => {
    const { root, commit } = await repository('with-docs', { 'docs/index.md': '# Home\n' });

    const source = await fetchSource({ repository: 'example/project', ref: 'main', localPath: root }, path.join(workspace, 'clone'));

    assert.deepEqual(source, { root, commit });
    assert.match(source.commit, /^[0-9a-f]{40}$/);
  });

  it('fails when there is no docs folder', async () => {
    const { root } = await repository('without-docs', { 'README.md': '# Readme\n' });

    await assert.rejects(
      fetchSource({ repository: 'example/project', ref: 'main', localPath: root }, path.join(workspace, 'clone')),
      new ImportError('no docs/ folder'),
    );
  });
});
