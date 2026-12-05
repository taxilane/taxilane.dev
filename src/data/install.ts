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
    command: 'brew tap CiroFeliu/shogunai\nbrew install --cask shogunai',
  },
];

export const windowsMethods: InstallMethod[] = [
  {
    id: 'winget',
    label: 'winget',
    command: 'winget install CiroFeliu.ShogunAi',
  },
  {
    id: 'scoop',
    label: 'Scoop',
    command:
      'scoop bucket add shogunai https://github.com/CiroFeliu/scoop-shogunai\nscoop install shogunai',
  },
];
