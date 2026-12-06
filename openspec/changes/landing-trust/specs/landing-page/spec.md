# Spec Delta

## MODIFIED Requirements

### Requirement: What Taxilane is
The landing SHALL open with the product name, a headline about the pain it removes (running 3 agents in the same repository without port, Docker or emulator conflicts), a one-line description of what it does and calls to action to get started and to view the source on GitHub, all visible without scrolling on a common laptop screen.

#### Scenario: First screen
- **WHEN** a visitor opens the landing on a 1280×720 viewport
- **THEN** the product name, the pain headline, its one-line description and both calls to action are visible without scrolling

### Requirement: Token savings
The landing SHALL explain, in both languages, that Taxilane saves the tokens an agent would spend on problems that aren't in the code: less environment debugging, fewer false diagnoses caused by shared services, and less setup by hand in each session. The section SHALL NOT state a token, cost or percentage saving.

#### Scenario: Savings section
- **WHEN** a visitor scrolls past the features section
- **THEN** they find a section with one block for each of the three savings, before the demos

#### Scenario: No unmeasured figures
- **WHEN** a visitor reads the savings section in either language
- **THEN** it states no number of tokens, no cost and no percentage

## ADDED Requirements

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
The landing SHALL explain how to remove Taxilane: that in a repository it writes only the files the repository declares and keeps each worktree's state inside Git's own folder for that worktree, what it keeps on the machine (`~/.taxilane/`, agent hooks and guides, the command-line tool), the commands that undo each of them, and the uninstall command for each package manager.

#### Scenario: Clean uninstall
- **WHEN** a visitor reads the removal section in either language
- **THEN** they find the commands to remove the agent hooks and guides, the uninstall command for Homebrew, Scoop and winget, and the folder to delete afterwards

### Requirement: Who makes it
The landing SHALL say in a short section that Taxilane is made by one developer, Ciro Feliu, with a link to his website, and why: he ran 20 to 30 worktrees with several agents and couldn't give them the resources they needed. It SHALL NOT name or hint at any employer.

#### Scenario: Maker section
- **WHEN** a visitor reads the maker section in either language
- **THEN** they find the developer's name linked to his website and the reason he built Taxilane
