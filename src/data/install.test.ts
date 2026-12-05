import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { macOsMethods, windowsMethods } from './install.ts';

const installModule = fileURLToPath(new URL('./install.ts', import.meta.url));

const releasesUrlWith = (env: NodeJS.ProcessEnv) =>
  execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '--eval',
      `const { releasesUrl } = await import(${JSON.stringify(installModule)}); console.log(releasesUrl);`,
    ],
    { env, encoding: 'utf8' },
  ).trim();

test('releases URL defaults to the product repository', () => {
  const { DOCS_REPOSITORY, ...env } = process.env;
  assert.equal(releasesUrlWith(env), 'https://github.com/CiroFeliu/Taxilane/releases/latest');
});

test('releases URL ignores a blank DOCS_REPOSITORY', () => {
  assert.equal(
    releasesUrlWith({ ...process.env, DOCS_REPOSITORY: ' ' }),
    'https://github.com/CiroFeliu/Taxilane/releases/latest',
  );
});

test('releases URL follows DOCS_REPOSITORY', () => {
  assert.equal(
    releasesUrlWith({ ...process.env, DOCS_REPOSITORY: 'example/product' }),
    'https://github.com/example/product/releases/latest',
  );
});

test('every install method has a command and a unique id', () => {
  const methods = [...macOsMethods, ...windowsMethods];
  assert.equal(new Set(methods.map((method) => method.id)).size, methods.length);
  for (const method of methods) assert.notEqual(method.command.trim(), '');
});
