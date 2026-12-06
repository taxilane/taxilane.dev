import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  linuxUninstallMethods,
  macOsMethods,
  macOsUninstallMethods,
  windowsMethods,
  windowsUninstallMethods,
} from './install.ts';

const uninstallMethods = [...macOsUninstallMethods, ...windowsUninstallMethods, ...linuxUninstallMethods];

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

test('releases URL treats an empty or blank DOCS_REPOSITORY as unset', () => {
  for (const value of ['', ' ']) {
    assert.equal(
      releasesUrlWith({ ...process.env, DOCS_REPOSITORY: value }),
      'https://github.com/CiroFeliu/Taxilane/releases/latest',
    );
  }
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

test('windows offers no winget command until its package is published', () => {
  assert.equal(windowsMethods.some((method) => method.id === 'winget'), false);
});

test('no install command names the former package names', () => {
  for (const method of [...macOsMethods, ...windowsMethods]) assert.doesNotMatch(method.command, /shogun/i);
});

test('homebrew installs the cask by its fully qualified name', () => {
  const lines = macOsMethods.find((method) => method.id === 'homebrew')?.command.split('\n') ?? [];
  assert.deepEqual(lines, ['brew install --cask CiroFeliu/taxilane/taxilane']);
});

test('every uninstall method has a command and an id unique among all methods', () => {
  const methods = [...macOsMethods, ...windowsMethods, ...uninstallMethods];
  assert.equal(new Set(methods.map((method) => method.id)).size, methods.length);
  for (const method of uninstallMethods) assert.notEqual(method.command.trim(), '');
});

test('homebrew uninstall zaps the cask so nothing is left behind', () => {
  const lines = macOsUninstallMethods.find((method) => method.id === 'homebrew-uninstall')?.command.split('\n') ?? [];
  assert.deepEqual(lines, ['brew uninstall --zap --cask taxilane']);
});

test('scoop uninstall removes the taxilane package', () => {
  const lines = windowsUninstallMethods.find((method) => method.id === 'scoop-uninstall')?.command.split('\n') ?? [];
  assert.deepEqual(lines, ['scoop uninstall taxilane']);
});

test('the deb is removed only after taxilane uninstall cleans the machine', () => {
  const lines = linuxUninstallMethods.find((method) => method.id === 'deb-uninstall')?.command.split('\n') ?? [];
  assert.deepEqual(lines, ['taxilane uninstall && sudo apt remove taxilane']);
});

test('windows offers no winget uninstall command until its package is published', () => {
  assert.equal(windowsUninstallMethods.some((method) => /winget/i.test(method.command)), false);
});

test('no uninstall command names the former package names', () => {
  for (const method of uninstallMethods) assert.doesNotMatch(method.command, /shogun/i);
});
