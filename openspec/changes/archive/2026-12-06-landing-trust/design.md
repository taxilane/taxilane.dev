# Design

## Context

The landing is one Astro page per language (`src/components/landing/Landing.astro`) assembled from section components whose copy lives in `src/i18n/landing.ts`, typed by `LandingCopy` and checked by `src/i18n/landing.test.ts` (same shape in both languages, no empty text, balanced inline code). Commands shown on the page live in `src/data/` (`install.ts`). Demo videos are per-language MP4s with WebP posters in `public/videos/`, 1280×720, about 140–150 s, with a "WITHOUT SHOGUNAI" / "WITH SHOGUNAI" label bar burned into the top of every frame and a ShogunAi end card.

Facts about the product come only from the product repository's `docs/`. Documented: installers for macOS (Apple Silicon and Intel), Windows and Linux (`.deb`), no JDK needed, Git 2.29 or later, Docker Compose 2.0 or later with its daemon, Xcode 26 or later for the Xcode provider, the Android SDK for the emulator provider, `~/.taxilane/` for machine files, per-worktree state in `.git/worktrees/<name>/`, `taxilane hooks uninstall`, `taxilane guide uninstall`, `taxilane simulator gradle-init uninstall`, "Remove command-line tool", `taxilane project add` writing nothing inside the repository. Not documented: minimum OS versions, recommended RAM, Android SDK version; those stay off the page.

## Goals / Non-Goals

**Goals:**
- The first screen answers "what pain does this remove" in seconds, with motion showing it.
- Every claim on the page can be traced to the product docs or to the approved measurement.

**Non-Goals:**
- Changing the existing demo section, the install tabs or the winget note.
- Comparison table, community links, per-stack recipes (out of scope for now).

## Decisions

### Section order
Hero (brand line, pain headline, tagline, calls to action, rename line, clip) → Problem → What it does → Quickstart → Why it pays off → Demos → Install → Requirements and removal → Who makes it → footer. The quickstart goes right after the features so "how does it work" is answered before the savings argument; requirements and removal sit after install, where a visitor deciding to install looks for them; the maker section closes the page.

### Hero layout
On wide screens the hero becomes two columns: text on the left, clip on the right, so the name, the headline, the tagline and both calls to action stay above the fold at 1280×720. Below about 60rem it stacks, with the clip after the calls to action. The product name moves from a large `h1` to a brand line with the mark; the `h1` is the pain headline, which is what search engines and screen readers should read first. The rename line replaces the current "Formerly ShogunAi…" line.

### The clip
Cut with ffmpeg from the existing per-language videos, so each language gets its own clip (the agents' text inside the frames is in that language): about 7 s from the mobile demo's "without" part, where an agent finds its app overwritten by another one on the shared emulator, then about 8 s of the "with" part, where the control tower shows each agent's state and the six screenshots come out untouched. The burned-in label bar is cropped off (crop the top band, scale back to 16:9 at 960×540), so the former name doesn't appear in the first impression; the "Without Taxilane" / "With Taxilane" label is an HTML overlay driven by the clip's `timeupdate`, from the copy file, using theme tokens. Without JavaScript the label shows both states as a static caption. No audio track, H.264 at a bitrate that keeps each clip around 1 MB, WebP poster from the first "with" frame.

Autoplay, muted, `loop`, `playsinline`. A small inline script checks `prefers-reduced-motion`: when set, it removes `autoplay`, pauses and shows controls. Alternative considered: click to play like the demos; rejected because a hero clip only works if it moves without asking, and at about 1 MB the cost is acceptable.

### Measured figure
Stated as commands, never tokens or cost, with the method in one sentence (taxilane-demo repository, three agents, headless Claude Code sessions in auto mode with only the repository's own settings, three rounds per condition). The figure is shown as a highlighted "7 vs 15" with its label, then the two limits as plain sentences. The existing test that forbids figures in the savings copy is narrowed to forbid token, cost and percentage figures, and a new test pins "7" and "15" in both languages.

### Quickstart content
Steps: (1) install (link to the install section) and run `taxilane project add` in the repository, which registers it with a worktrees folder next to it and writes nothing inside it; (2) commit a `.taxilane.json`, shown as-is from the taxilane-demo repository (copies `/.env`, Docker Compose ports `DB_PORT` and `API_PORT`, Maven heap); (3) `cd "$(taxilane new TASK-123)"` and start any agent there. The commands and the example live in `src/data/quickstart.ts`, with a test that the example parses as JSON. Agent-neutral text, no tabs: the steps are the same for every agent, so tabs would add nothing.

### Requirements and removal
One section with two columns: requirements as a short list from the documented facts, and removal as three short groups (in your repository / on your machine / uninstall) with copyable commands reusing `CommandBlock`. Uninstall commands: `brew uninstall --cask taxilane`, `scoop uninstall taxilane`, `winget uninstall CiroFeliu.Taxilane`, then delete `~/.taxilane`. These follow each package manager's standard syntax with the documented package names; Ciro approved assembling them since docs have no uninstall page.

### Maker section
Name linked to the website shown on his public GitHub profile. No employer and no hint of one: the text talks about running worktrees and agents, not about where. The section has no photo.

## Risks / Trade-offs

- [The clip's labels drift from the cut points if the clip is re-cut] → The switch time is a single data attribute next to the clip's source, set from the same cut list used by ffmpeg.
- [The uninstall commands aren't in the product docs] → Recorded here; a single `taxilane uninstall` command and package-manager hooks are proposed in CiroFeliu/Taxilane#359, after which this section shrinks to one command per platform.
- [Autoplay costs about 1 MB on every visit] → Small clip, `preload="auto"` only for the hero clip; the demos keep `preload="none"`.
- [The measurement is from one demo repository] → The page says where and how it was measured instead of generalizing.
