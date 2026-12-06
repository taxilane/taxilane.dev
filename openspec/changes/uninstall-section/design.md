# Design

## Context

The install section (`Install.astro`) shows CSS-only radio tabs for macOS, Windows and Linux, with a `CommandBlock` and copy button per command taken from `src/data/install.ts`, and links to the installation page of the docs. The pulled docs already document uninstalling per channel (the "Uninstall" / "Desinstalar" section of `guide/installation`), so the landing only needs the common cases and a link there.

## Decisions

### A section of its own after the install instructions

Uninstalling is a separate task from installing, so it gets its own sign and title right after the install section rather than extra lines inside each install tab, which would mix both commands in the same panel and make the copy buttons ambiguous.

### Same tabs, shared component

The section reuses the install section's tabs. The tab markup and styles move from `Install.astro` into an `OsTabs.astro` component that takes a group name (so the two radio groups don't interfere) and receives the three panels as named slots. Duplicating the tab CSS in a second component was discarded.

### Only the channels the landing installs from

The landing's install section offers Homebrew, Scoop and the release downloads (`.msi`, `.deb`), so the uninstall section mirrors them: a command for Homebrew, Scoop and the `.deb`, and a note for the `.msi`. winget stays out, as in the install section, until its package is published; winget, `.zip` and the Herdr plugin are covered by the docs link.

### Commands in the data module, tested

The uninstall commands live in `src/data/install.ts` next to the install ones, with the same `InstallMethod` shape, so tests check them: unique ids, the exact Homebrew `--zap` command, `taxilane uninstall` before `apt remove` for the `.deb`, no winget, and no former package names.

### Link to the docs' uninstall section

The link goes to the installation page with the heading's anchor in each language (`#uninstall`, `#desinstalar`), the slugs Starlight generates from the docs' headings.

### Published only with the release

The commands don't exist in the current release, so the pull request stays in draft until the release that ships `taxilane uninstall` is published.
