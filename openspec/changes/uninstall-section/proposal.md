# Proposal

Issue: CiroFeliu/Taxilane#359 (product pull request CiroFeliu/Taxilane#360)

## Why

The next Taxilane release adds `taxilane uninstall` and "Uninstall Taxilane…" in the app's Preferences, which remove everything Taxilane added to the machine besides the app. The landing tells visitors how to install Taxilane but not how to remove it, and knowing that it leaves nothing behind lowers the cost of trying it.

## What Changes

- A new landing section after the install instructions, with the same macOS / Windows / Linux tabs:
  - A short intro: what `taxilane uninstall` removes (its Claude Code hooks, its blocks in Codex's and Gemini's instructions, its Gradle init script, its launcher and `~/.taxilane`), that repositories and worktrees are never touched, and that the app must be quit first.
  - macOS: `brew uninstall --zap --cask taxilane`, with a copy button.
  - Windows: `scoop uninstall taxilane`, with a copy button, and a note for `.msi` installs ("Uninstall Taxilane…" in the app first, then Windows' installed apps).
  - Linux: `taxilane uninstall` then `sudo apt remove taxilane` for the `.deb`, with a copy button.
  - A link to the "Uninstall" section of the installation page in the same language, which covers winget, `.zip` and the Herdr plugin.
- The same section in Spanish at `/es/`.
- The pull request stays in draft until the Taxilane release that ships `taxilane uninstall` is published, since the commands don't exist in the current release.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `landing-page`: the landing tells visitors how to uninstall Taxilane.

## Impact

- `src/data/install.ts` and its tests (uninstall commands), `src/i18n/landing.ts` (new `uninstall` copy in both languages), `src/i18n/paths.ts` (link to the docs' uninstall section), a new `src/components/landing/Uninstall.astro`, the OS tabs extracted from `Install.astro` into a shared component, and `Landing.astro`.
- New public copy: Ciro reads it in the built page in both languages and gives his explicit OK before it is committed.
