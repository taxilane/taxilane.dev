# Proposal

## Why

An early user reviewed the landing and couldn't tell in a few seconds what Taxilane fixes, whether it can be trusted on a real repository, or who stands behind it. The hero opens with a concept (a worktree isolates code, not its environment) instead of the pain, the token section has no measured figure, nothing says how to remove the tool or what it needs, and the recent rename from ShogunAi can read as an abandoned project relaunched.

## What Changes

- **Hero sells the pain.** A headline about running 3 agents in the same repository without port, Docker or emulator conflicts replaces the worktree-versus-environment framing as the first impression, next to a muted, looping before/after clip of about 15 seconds cut from the two existing demo videos, labelled "Without Taxilane" and "With Taxilane" in the page's language.
- **Rename line.** One line in the hero says ShogunAi was renamed Taxilane on December 5, 2026, same project and same author, and that the `shogun` command and `.shogunai.json` keep working until January 10, 2027.
- **Quickstart.** A three-step quickstart that isn't tied to one coding agent (install and register the repository, declare what a worktree needs, create a worktree per task and open any agent in it), with a real `.taxilane.json` shown as-is.
- **Why it pays off, measured.** The savings section adds the measured figure: in the taxilane-demo repository, agents spent 7 commands per round of three agents on the environment with Taxilane versus 15 without, across three rounds per condition. It states the honest limits: Taxilane doesn't reduce the tokens a task needs, it avoids the ones wasted on environment failures; working in parallel raises total spend. No cost or token saving is claimed.
- **Requirements and removal.** A section with what Taxilane needs (the operating systems it ships for, Git 2.29 or later, and the optional tools with their documented minimum versions: Docker Compose 2.0 with its daemon running, Xcode 26, the Android SDK) and how to remove it: what it writes in a repository (only what you declare), what it keeps on the machine, and the uninstall steps per package manager.
- **Who makes it and why.** A short section: Taxilane is made by one developer, Ciro Feliu (linked to his website), who ran 20 to 30 worktrees with several agents and couldn't give them the resources they needed.
- Everything in English and Spanish, in light and dark mode.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `landing-page`: the first screen leads with the pain and a before/after clip and states the rename; the token savings section carries a measured figure and its limits; new quickstart, requirements and removal, and maker sections.

## Impact

- `src/i18n/landing.ts` and its test, `src/components/landing/Hero.astro`, `Savings.astro`, `Landing.astro`, new components for the quickstart, requirements and removal, and maker sections, and `src/data/` for the quickstart's commands and `.taxilane.json` example.
- New video assets in `public/videos/` (one before/after clip and poster per language), produced with ffmpeg from the existing demo videos.
- Facts come from the product repository's `docs/` (installation, configuration, CLI and providers guides); anything not documented there (minimum OS versions, recommended RAM, Android SDK version) is left out.
- New public copy: Ciro reads it in the built page in both languages and gives his explicit OK before it is committed.
