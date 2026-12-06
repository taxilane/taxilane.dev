export type RemovalCommand = {
  id: 'hooks' | 'guides' | 'gradleInit' | 'projectSettings' | 'homebrew' | 'scoop' | 'winget';
  command: string;
};

export const machineCommands: RemovalCommand[] = [
  { id: 'hooks', command: 'taxilane hooks uninstall' },
  {
    id: 'guides',
    command: 'taxilane guide uninstall --agent codex\ntaxilane guide uninstall --agent gemini',
  },
  { id: 'gradleInit', command: 'taxilane simulator gradle-init uninstall' },
  {
    id: 'projectSettings',
    command: 'taxilane hooks uninstall --project\ntaxilane guide uninstall --project',
  },
];

export const uninstallCommands: RemovalCommand[] = [
  { id: 'homebrew', command: 'brew uninstall --cask taxilane' },
  { id: 'scoop', command: 'scoop uninstall taxilane' },
  { id: 'winget', command: 'winget uninstall CiroFeliu.Taxilane' },
];
