import { test } from 'node:test';
import assert from 'node:assert/strict';
import { repositoryCommands } from './uninstall.ts';

test('every repository removal command has a unique id and a command', () => {
  assert.equal(new Set(repositoryCommands.map((entry) => entry.id)).size, repositoryCommands.length);
  for (const entry of repositoryCommands) assert.notEqual(entry.command.trim(), '');
});

test('repository commands undo what --project installed', () => {
  const lines = repositoryCommands.flatMap((entry) => entry.command.split('\n'));
  assert.deepEqual(lines, ['taxilane hooks uninstall --project', 'taxilane guide uninstall --project']);
});
