import { test } from 'node:test';
import assert from 'node:assert/strict';
import { machineCommands, uninstallCommands } from './uninstall.ts';

const allCommands = [...machineCommands, ...uninstallCommands];

test('every removal command has a unique id and a command', () => {
  assert.equal(new Set(allCommands.map((entry) => entry.id)).size, allCommands.length);
  for (const entry of allCommands) assert.notEqual(entry.command.trim(), '');
});

test('machine commands are the documented uninstall subcommands', () => {
  const lines = machineCommands.flatMap((entry) => entry.command.split('\n'));
  assert.deepEqual(lines, [
    'taxilane hooks uninstall',
    'taxilane guide uninstall --agent codex',
    'taxilane guide uninstall --agent gemini',
    'taxilane simulator gradle-init uninstall',
    'taxilane hooks uninstall --project',
    'taxilane guide uninstall --project',
  ]);
});

test('each package manager uninstalls the documented package name', () => {
  assert.deepEqual(
    uninstallCommands.map((entry) => entry.command),
    ['brew uninstall --cask taxilane', 'scoop uninstall taxilane', 'winget uninstall CiroFeliu.Taxilane'],
  );
});
