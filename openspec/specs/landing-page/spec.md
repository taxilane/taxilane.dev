# landing-page Specification

## Purpose

The home page of taxilane.dev: explains what Taxilane is, shows it working, tells visitors how to install it and leads them to the documentation and the source code, in English and Spanish.

## Requirements

### Requirement: Landing in both languages
The site SHALL serve the landing page in English at `/` and in Spanish at `/es/`, with the same sections in both, and a language switcher that leads to the other one.

#### Scenario: Spanish landing
- **WHEN** a visitor opens `/es/`
- **THEN** every text of the landing is in Spanish and the switcher leads to `/`

### Requirement: What Taxilane is
The landing SHALL open with the product name, a headline about the pain it removes (running 3 agents in the same repository without port, Docker or emulator conflicts), a one-line description of what it does and calls to action to get started and to view the source on GitHub, all visible without scrolling on a common laptop screen.

#### Scenario: First screen
- **WHEN** a visitor opens the landing on a 1280×720 viewport
- **THEN** the product name, the pain headline, its one-line description and both calls to action are visible without scrolling

### Requirement: Problem and features
The landing SHALL explain the problem Taxilane solves (a worktree isolates an agent's code but not its environment) and its main features: provisioned worktrees, a per-worktree environment (ports, services, emulators and simulators), the desktop control tower and the coding agents it works with.

#### Scenario: Features section
- **WHEN** a visitor scrolls past the install section
- **THEN** they find the problem statement and one block per main feature

### Requirement: Demo videos in the page's language
The landing SHALL show the product demo videos in the language of the page, playable inline with controls, without autoplay and without downloading the video until the visitor plays it.

#### Scenario: Playing the Spanish demo
- **WHEN** a visitor on `/es/` plays a demo
- **THEN** the Spanish version of that video plays inline

#### Scenario: No video download on load
- **WHEN** the landing finishes loading and no video has been played
- **THEN** only the video posters and metadata have been fetched, not the video files

### Requirement: Install instructions
The landing SHALL show the install command for macOS (Homebrew) and Windows (Scoop, and winget once its package is published), point Linux and manual installs to the release downloads, offer a copy button for each command and link to the full installation page of the documentation in the same language. Every command SHALL use the product's current package names.

#### Scenario: Copying the Homebrew command
- **WHEN** a visitor presses the copy button next to the Homebrew command
- **THEN** the command is copied to the clipboard and the button confirms it

#### Scenario: Full instructions
- **WHEN** a visitor on `/es/` follows the link to all installation options
- **THEN** they land on `/es/docs/guide/installation/`

#### Scenario: Windows before the winget package exists
- **WHEN** a visitor opens the Windows tab while the winget package isn't published
- **THEN** they see the Scoop command and a note pointing to the `.msi` of the latest release, and no winget command

### Requirement: Navigation to docs and GitHub
The landing SHALL link to the documentation home in the same language and to the product repository on GitHub from its header and its footer.

#### Scenario: Documentation from the Spanish landing
- **WHEN** a visitor on `/es/` follows the header's documentation link
- **THEN** they land on `/es/docs/`

### Requirement: Shared theme in light and dark mode
The landing SHALL follow the same theme choice as the documentation (light, dark or system, remembered across pages) and use only theme colors that keep text readable in both modes. In light mode, the signage yellow SHALL be shown as a surface or stroke only with a thin dark edge, and accent text SHALL be dark rather than yellow.

#### Scenario: Theme carried from the docs
- **WHEN** a visitor picks light mode in the documentation and goes back to the landing
- **THEN** the landing is shown in light mode

#### Scenario: Edged yellow in light mode
- **WHEN** a page is shown in light mode
- **THEN** the mark, buttons, dividers and other yellow surfaces show the signage yellow with a dark edge, and links are dark text with a yellow underline

### Requirement: Page metadata
Each landing SHALL declare its language, a title and description in that language, alternate-language links, a favicon and a social preview image.

#### Scenario: Link shared in a chat
- **WHEN** the URL of `/es/` is shared in an app that reads Open Graph metadata
- **THEN** the preview shows the Spanish title, description and the social image

### Requirement: Taxiing planes on the centerline dividers
Each centerline divider between the landing's sections SHALL show a small top-view airplane on the line that advances along it as the divider crosses the viewport, alternating direction between consecutive dividers, without JavaScript and without making the page scroll sideways.

#### Scenario: Plane advances with scroll
- **WHEN** a visitor scrolls a divider from the bottom of the viewport towards the top in a browser that supports scroll-driven animations
- **THEN** the divider's plane moves from one end of the line towards the other, in the direction opposite to the previous divider's plane

#### Scenario: Still plane without support or with reduced motion
- **WHEN** the browser doesn't support scroll-driven animations, or the visitor prefers reduced motion
- **THEN** each plane stays still on its line and nothing else on the page changes

### Requirement: Token savings
The landing SHALL explain, in both languages, that Taxilane saves the tokens an agent would spend on problems that aren't in the code: less environment debugging, fewer false diagnoses caused by shared services, and less setup by hand in each session. The section SHALL NOT state a token, cost or percentage saving.

#### Scenario: Savings section
- **WHEN** a visitor scrolls past the features section
- **THEN** they find a section with one block for each of the three savings, before the demos

#### Scenario: No unmeasured figures
- **WHEN** a visitor reads the savings section in either language
- **THEN** it states no number of tokens, no cost and no percentage

### Requirement: Measured environment commands
The savings section SHALL state the measured figure of environment commands per round of three agents (7 with Taxilane, 15 without, in the taxilane-demo repository) and how it was measured, and SHALL state its limits: Taxilane doesn't reduce the tokens a task needs, and working in parallel raises total spend.

#### Scenario: Measured figure with its method
- **WHEN** a visitor reads the savings section in either language
- **THEN** it states 7 versus 15 environment commands per round of three agents, measured on the taxilane-demo repository over three rounds per condition with headless Claude Code sessions

#### Scenario: Honest limits
- **WHEN** a visitor reads the savings section in either language
- **THEN** it says Taxilane doesn't reduce the tokens a task needs but avoids the ones wasted on environment failures, and that working in parallel raises total spend

### Requirement: Before and after clip in the hero
The first screen SHALL show a clip of about 15 seconds, cut from the demo videos, that shows agents colliding without Taxilane and then working without collisions with it, labelled "without" and "with" Taxilane in the page's language and without the product's former name in its labels. The clip SHALL play muted and in a loop, and SHALL NOT play by itself when the visitor prefers reduced motion.

#### Scenario: Clip on the Spanish landing
- **WHEN** a visitor opens `/es/`
- **THEN** the hero shows the Spanish clip, playing muted in a loop, with Spanish labels for the part without Taxilane and the part with it

#### Scenario: Reduced motion
- **WHEN** a visitor who prefers reduced motion opens the landing
- **THEN** the clip shows its poster with controls and only plays when the visitor starts it

### Requirement: Rename notice
The first screen SHALL say in one line that ShogunAi was renamed Taxilane on December 5, 2026, that it is the same project by the same author, and that the `shogun` command and `.shogunai.json` keep working until January 10, 2027.

#### Scenario: Visitor who knew ShogunAi
- **WHEN** a visitor reads the hero in either language
- **THEN** they find the rename date, that project and author are the same, and until when the old names keep working

### Requirement: Agent-neutral quickstart
The landing SHALL show a quickstart of three steps that works with any coding agent: install Taxilane and register the repository, declare what each worktree needs in `.taxilane.json`, and create a worktree per task and open any agent in it. It SHALL show a real `.taxilane.json` as-is, and every command it shows SHALL be a command the product documents.

#### Scenario: Quickstart section
- **WHEN** a visitor scrolls past the features section
- **THEN** they find three numbered steps, a complete `.taxilane.json` example and the commands to register a repository and create a worktree, none of which requires a specific coding agent

### Requirement: Requirements
The landing SHALL list what Taxilane needs, using only facts its documentation states: the operating systems it ships installers for, that no JDK is needed, Git 2.29 or later, and the optional tools each feature uses with their documented minimum versions (Docker Compose 2.0 or later with its daemon running, Xcode 26 or later, the Android SDK).

#### Scenario: Checking requirements
- **WHEN** a visitor looks for what Taxilane needs
- **THEN** they find the supported operating systems, the Git version and each optional tool with its documented minimum version, and no figure the documentation doesn't state

### Requirement: How to remove it
The landing SHALL explain how to remove Taxilane: that in a repository it writes only the files the repository declares and keeps each worktree's state inside Git's own folder for that worktree, with the commands that undo what `--project` installed, and that on the machine `taxilane uninstall` removes everything Taxilane added besides the app, never touching repositories or worktrees, once the app is quit.

#### Scenario: Clean uninstall
- **WHEN** a visitor reads the removal part of the requirements section in either language
- **THEN** they find what `taxilane uninstall` removes, the commands that undo `--project`, and the uninstall command for Homebrew, Scoop and the `.deb`

### Requirement: Who makes it
The landing SHALL say in a short section that Taxilane is made by one developer, Ciro Feliu, with a link to his website, and why: he ran 20 to 30 worktrees with several agents and couldn't give them the resources they needed. It SHALL NOT name or hint at any employer.

#### Scenario: Maker section
- **WHEN** a visitor reads the maker section in either language
- **THEN** they find the developer's name linked to his website and the reason he built Taxilane

### Requirement: Uninstall command per channel
The landing's removal part SHALL show the uninstall command for Homebrew (with `--zap`), Scoop and the `.deb` in macOS, Windows and Linux tabs with a copy button each, explain the `.msi` case, and link to the uninstall section of the installation page in the same language, with no winget command while its package isn't published.

#### Scenario: Copying the Homebrew uninstall command
- **WHEN** a visitor presses the copy button next to the Homebrew uninstall command
- **THEN** `brew uninstall --zap --cask taxilane` is copied to the clipboard and the button confirms it

#### Scenario: Linux uninstall order
- **WHEN** a visitor opens the Linux tab of the removal part
- **THEN** the command runs `sudo apt remove taxilane` only after `taxilane uninstall` succeeds

#### Scenario: Independent tabs
- **WHEN** a visitor picks the Windows tab in the install section
- **THEN** the removal part's selected tab doesn't change

#### Scenario: Full uninstall instructions
- **WHEN** a visitor on `/es/` follows the removal part's link to the documentation
- **THEN** they land on the "Desinstalar" section of `/es/docs/guide/installation/`

### Requirement: Section order
The landing SHALL show its sections in this order, in both languages: the hero, install, the problem, the features, the quickstart, the token savings, the demos, requirements and removal, and who makes it, followed by the footer. The install section SHALL come right after the first screen, while the hero's content stays as the first screen.

#### Scenario: Install right after the hero
- **WHEN** a visitor on `/` or `/es/` scrolls past the first screen
- **THEN** the first section they find is the install section, with its commands and copy buttons, before the problem statement

#### Scenario: First screen unchanged
- **WHEN** a visitor opens the landing on a 1280×720 viewport
- **THEN** the product name, the pain headline, its one-line description, both calls to action, the rename notice and the before and after clip are visible without scrolling, and the install section starts below them

#### Scenario: Requirements after the demos
- **WHEN** a visitor scrolls past the demos
- **THEN** they find the requirements and removal section, followed by the maker section
