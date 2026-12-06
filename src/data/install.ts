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
    command: 'brew install --cask CiroFeliu/taxilane/taxilane',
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

export const macOsUninstallMethods: InstallMethod[] = [
  {
    id: 'homebrew-uninstall',
    label: 'Homebrew',
    command: 'brew uninstall --zap --cask taxilane',
  },
];

export const windowsUninstallMethods: InstallMethod[] = [
  {
    id: 'scoop-uninstall',
    label: 'Scoop',
    command: 'scoop uninstall taxilane',
  },
];

export const linuxUninstallMethods: InstallMethod[] = [
  {
    id: 'deb-uninstall',
    label: '.deb',
    command: 'taxilane uninstall && sudo apt remove taxilane',
  },
];
