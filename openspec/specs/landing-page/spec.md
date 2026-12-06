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
The landing SHALL open with the product name, a one-line description of what it does and calls to action to get started and to view the source on GitHub, all visible without scrolling on a common laptop screen.

#### Scenario: First screen
- **WHEN** a visitor opens the landing on a 1280×720 viewport
- **THEN** the product name, its one-line description and both calls to action are visible without scrolling

### Requirement: Problem and features
The landing SHALL explain the problem Taxilane solves (a worktree isolates an agent's code but not its environment) and its main features: provisioned worktrees, a per-worktree environment (ports, services, emulators and simulators), the desktop control tower and the coding agents it works with.

#### Scenario: Features section
- **WHEN** a visitor scrolls past the first screen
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
The landing SHALL explain, in both languages, that Taxilane saves the tokens an agent would spend on problems that aren't in the code: less environment debugging, fewer false diagnoses caused by shared services, and less setup by hand in each session. The section SHALL NOT state figures or percentages of savings.

#### Scenario: Savings section
- **WHEN** a visitor scrolls past the features section
- **THEN** they find a section with one block for each of the three savings, before the demos

#### Scenario: No unmeasured figures
- **WHEN** a visitor reads the savings section in either language
- **THEN** it states no number of tokens and no percentage
