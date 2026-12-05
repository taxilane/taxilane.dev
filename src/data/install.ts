import { productRepositoryUrl } from './repository.ts';

export type InstallMethod = {
  id: string;
  label: string;
  command: string;
};

export const releasesUrl = `${productRepositoryUrl}/releases/latest`;

export const macOsMethods: InstallMethod[] = [
  {
    id: 'homebrew',
    label: 'Homebrew',
    command: 'brew tap CiroFeliu/taxilane\nbrew trust --tap CiroFeliu/taxilane\nbrew install --cask taxilane',
  },
];

export const windowsMethods: InstallMethod[] = [
  {
    id: 'scoop',
    label: 'Scoop',
    command:
      'scoop bucket add taxilane https://github.com/CiroFeliu/scoop-taxilane\nscoop install taxilane',
  },
];
