# Design

## Context

The landing's install commands live in `src/data/install.ts`, its copy in `src/i18n/landing.ts`, and the default product repository in `src/data/repository.ts` and `scripts/docs-import/source.mjs`.

## Decisions

### Drop winget instead of showing a command that fails

`CiroFeliu.Taxilane` isn't in winget yet, and a visitor copying a command that answers "No package found" loses trust in the rest. The Windows tab keeps Scoop, and a note in that tab points to the `.msi` of the latest release, next to its link. The note only concerns Windows, so it isn't shown in the other tabs. When the package is published, a follow-up adds the command back.

### Merge after the release

The `taxilane` cask and Scoop manifest are written by the product's release workflow, so the new commands only work once 1.0.0 is published. GitHub redirects the old repository names, so the default repository can change before or after without breaking the build.

## Risks / Trade-offs

- [Windows visitors who prefer winget] → The note names the `.msi`, which is what winget would install.
