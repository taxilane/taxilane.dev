import { test } from 'node:test';
import assert from 'node:assert/strict';
import { exampleConfiguration, newWorktreeCommand, registerCommand } from './quickstart.ts';

test('the example configuration is the demo repository file as-is', () => {
  assert.deepEqual(JSON.parse(exampleConfiguration), {
    copy: ['/.env'],
    providers: {
      'docker-compose': { portVariables: ['DB_PORT', 'API_PORT'] },
      maven: { mavenMaxHeap: '1g' },
    },
  });
});

test('quickstart commands are the documented ones', () => {
  assert.equal(registerCommand, 'taxilane project add');
  assert.equal(newWorktreeCommand, 'cd "$(taxilane new TASK-123)"');
});

test('no quickstart command names the former product name', () => {
  for (const text of [registerCommand, newWorktreeCommand, exampleConfiguration]) {
    assert.doesNotMatch(text, /shogun/i);
  }
});
