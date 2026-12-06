# Design

## Context

The landing's requirements section ("What it needs, and how to remove it", added by `landing-trust`) explains removal in three parts: what Taxilane writes in a repository, what it keeps on the machine with one command per item, and the uninstall command per package manager. The install section (`Install.astro`) shows CSS-only radio tabs for macOS, Windows and Linux, with a `CommandBlock` and copy button per command from `src/data/install.ts`. The pulled docs document uninstalling per channel (the "Uninstall" / "Desinstalar" section of `guide/installation`), so the landing only needs the common cases and a link there.

## Decisions

### Inside the requirements section, not a section of its own

The first version of this change added a separate "Uninstall" section after the install instructions. `landing-trust` reached `main` meanwhile with its own removal part, so two sections would have given contradicting instructions. The machine part and the package-manager part of "How to remove it" are replaced by the new instructions; "In your repository" stays, since `taxilane uninstall` only removes user-level setup and leaves what `--project` installed in each repository.

### Same tabs, shared component

The removal part reuses the install section's tabs. The tab markup and styles move from `Install.astro` into an `OsTabs.astro` component that takes a group name (so the two radio groups don't interfere) and receives the three panels as named slots. Duplicating the tab CSS was discarded.

### Only the channels the landing installs from

The install section offers Homebrew, Scoop and the release downloads (`.msi`, `.deb`), so the removal part mirrors them: a command for Homebrew, Scoop and the `.deb`, and a note for the `.msi`. winget stays out, as in the install section, until its package is published; winget, `.zip` and the Herdr plugin are covered by the docs link.

### Commands in the data modules, tested

The uninstall commands live in `src/data/install.ts` next to the install ones, with the same `InstallMethod` shape, so tests check them: unique ids, the exact Homebrew `--zap` command, `apt remove` chained after a successful `taxilane uninstall` for the `.deb`, no winget, and no former package names. `src/data/uninstall.ts` keeps only the `--project` commands.

### The `.deb` commands chained

`taxilane uninstall && sudo apt remove taxilane` on one line, so the package is removed only if the cleanup succeeded: with two separate lines, a refusal (the app still open) or a declined prompt would still remove the app and leave the hooks pointing at a missing launcher.

### Link to the docs' uninstall section

The link goes to the installation page with the heading's anchor in each language (`#uninstall`, `#desinstalar`), the slugs Starlight generates from the docs' headings. Those headings reach the product's `main` with CiroFeliu/Taxilane#360, so the anchors are checked against a build from `main` before the pull request leaves draft.

### Published only with the release

The commands don't exist in the current release, so the pull request stays in draft until the release that ships `taxilane uninstall` is published.
