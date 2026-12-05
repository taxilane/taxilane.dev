# Proposal

## Why

The product's 1.0.0 release ships the Taxilane name, and the product repositories are renamed: `CiroFeliu/Taxilane`, the `taxilane` cask in `CiroFeliu/homebrew-taxilane` and the `taxilane` manifest in `CiroFeliu/scoop-taxilane`. The landing still shows the ShogunAi commands, a note saying the packages are still published as `shogunai`, and `CiroFeliu/ShogunAi` as the default product repository. Its winget command (`CiroFeliu.ShogunAi`) has never worked, because that package was never accepted, and `CiroFeliu.Taxilane` isn't in winget yet.

## What Changes

- The Homebrew command becomes `brew tap CiroFeliu/taxilane`, `brew trust --tap CiroFeliu/taxilane` (recent Homebrew versions only load casks from third-party taps you trust) and `brew install --cask taxilane`.
- The Scoop command becomes `scoop bucket add taxilane https://github.com/CiroFeliu/scoop-taxilane` and `scoop install taxilane`.
- The winget command is removed until `CiroFeliu.Taxilane` is published. The Windows tab says the winget package is on its way and points to Scoop or the `.msi` of the latest release, with the latest release link. It replaces the note about the `shogunai` packages under the tabs.
- The default product repository becomes `CiroFeliu/Taxilane`, for the documentation import and the releases link. `DOCS_REPOSITORY` still overrides it.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `landing-page`: the Windows install instructions show Scoop, and winget only once its package is published.

## Impact

- `src/data/install.ts`, `src/data/repository.ts`, `src/i18n/landing.ts`, `scripts/docs-import/source.mjs` and their tests.
- `README.md` and `AGENTS.md` name the new default repository.
- Merged once the product's 1.0.0 release is published, since the `taxilane` cask and manifest only exist from that release on.
