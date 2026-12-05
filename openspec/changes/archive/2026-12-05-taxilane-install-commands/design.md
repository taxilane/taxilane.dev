# Design

## Context

The landing's install commands live in `src/data/install.ts`, its copy in `src/i18n/landing.ts`, and the default product repository in `src/data/repository.ts` and `scripts/docs-import/source.mjs`.

## Decisions

### Drop winget instead of showing a command that fails

`CiroFeliu.Taxilane` isn't in winget yet, and a visitor copying a command that answers "No package found" loses trust in the rest. The Windows tab keeps Scoop, and a note in that tab points to the `.msi` of the latest release, next to its link. The note only concerns Windows, so it isn't shown in the other tabs. When the package is published, a follow-up adds the command back.

### Merge after the release

The `taxilane` cask and Scoop manifest are written by the product's release workflow, so the new commands only work once 1.0.0 is published. GitHub redirects the old repository names, so the default repository can change before or after without breaking the build.

### Trust the tap before installing the cask

Recent Homebrew versions only load casks from third-party taps that the user trusts, so the Homebrew block runs `brew trust --tap CiroFeliu/taxilane` between `brew tap` and `brew install`, as the product's README does.

## Risks / Trade-offs

- [Windows visitors who prefer winget] → The note names the `.msi`, which is what winget would install.
- [Homebrew versions without `brew trust`] → The second line fails with an unknown command and the install still runs; the block follows the product's README, which is the source of truth for the commands.
- [The imported installation page lags behind] → The "All installation options" link opens the guide pulled from the product's `main`, which only shows the Taxilane commands once 1.0.0 reaches `main`; this pull request waits for that release.
