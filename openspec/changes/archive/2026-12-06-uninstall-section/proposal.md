# Proposal

Issue: CiroFeliu/Taxilane#359 (product pull request CiroFeliu/Taxilane#360)

## Why

The next Taxilane release adds `taxilane uninstall` and "Uninstall Taxilane…" in the app's Preferences, which remove everything Taxilane added to the machine besides the app. The landing's "What it needs, and how to remove it" section still lists the current release's manual steps (one command per hook, guide and init script, a plain `brew uninstall --cask` and deleting `~/.taxilane` by hand), which the new command replaces.

## What Changes

- In the requirements section's "How to remove it":
  - "In your repository" stays, with the commands that undo what `--project` installed, which `taxilane uninstall` doesn't touch.
  - "On your machine" and "Uninstall" are replaced by one part: what `taxilane uninstall` removes (its Claude Code hooks, its blocks in Codex's and Gemini's instructions, its Gradle init script, its launcher and `~/.taxilane`), that repositories and worktrees are never touched, and that the app must be quit first; then the install section's macOS / Windows / Linux tabs with `brew uninstall --zap --cask taxilane`, `scoop uninstall taxilane` with a note for `.msi` installs, and `taxilane uninstall && sudo apt remove taxilane` for the `.deb`, each with a copy button; then a link to the "Uninstall" section of the installation page in the same language, which covers winget, `.zip` and the Herdr plugin.
- The same in Spanish at `/es/`.
- The pull request stays in draft until the Taxilane release that ships `taxilane uninstall` is published, since the commands don't exist in the current release.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `landing-page`: the removal part of the requirements section uses `taxilane uninstall` and one command per install channel.

## Impact

- `src/data/install.ts` and its tests (uninstall commands), `src/data/uninstall.ts` and its tests (only the `--project` commands remain), `src/i18n/landing.ts` and its tests, `src/i18n/paths.ts` (link to the docs' uninstall section), `Requirements.astro`, the OS tabs extracted from `Install.astro` into a shared `OsTabs.astro`, and `Landing.astro`.
- New public copy: Ciro reads it in the built page in both languages and gives his explicit OK before it is committed.
