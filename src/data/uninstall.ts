export type RemovalCommand = {
  id: 'projectSettings';
  command: string;
};

export const repositoryCommands: RemovalCommand[] = [
  {
    id: 'projectSettings',
    command: 'taxilane hooks uninstall --project\ntaxilane guide uninstall --project',
  },
];
