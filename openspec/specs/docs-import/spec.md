# docs-import Specification

## Purpose

Pulls the product documentation from the product repository at build time and converts it into pages of the site, so the product repository stays the only place where documentation is written.

## Requirements

### Requirement: Configurable documentation source
The build SHALL pull the documentation from a product repository and ref given by configuration, defaulting to the product's published branch, so that renaming the product repository or previewing another branch needs no code change.

#### Scenario: Default source
- **WHEN** the site is built without any source configuration
- **THEN** the documentation comes from the product repository's `main` branch

#### Scenario: Overridden repository and ref
- **WHEN** the site is built with a different repository and ref configured
- **THEN** the documentation comes from that repository at that ref

### Requirement: Pulled documentation is never committed
The pulled and generated documentation SHALL live only in build-time locations ignored by Git, so the site never keeps an edited copy of the product documentation.

#### Scenario: Clean working tree after a build
- **WHEN** the site is built
- **THEN** `git status` shows no new or modified files caused by the import

### Requirement: Failed import fails the build
The build SHALL fail with a message naming the repository and ref when the documentation cannot be pulled or has no `docs/` folder, instead of publishing a site without documentation.

#### Scenario: Unknown ref
- **WHEN** the configured ref does not exist in the configured repository
- **THEN** the build stops with an error that names the repository and the ref

### Requirement: Bilingual page mapping
Each `<page>.md` in `docs/` SHALL become the English page `/docs/<page>/` and each `<page>.es.md` SHALL become the Spanish page `/es/docs/<page>/`, with `index.md` mapping to the folder's own URL.

#### Scenario: Page with both languages
- **WHEN** `docs/guide/installation.md` and `docs/guide/installation.es.md` exist
- **THEN** the site has `/docs/guide/installation/` in English and `/es/docs/guide/installation/` in Spanish

#### Scenario: Home page of the documentation
- **WHEN** `docs/index.md` exists
- **THEN** it is published at `/docs/`

### Requirement: Page title from the first heading
The title of each imported page SHALL be the text of its first level-one heading, and that heading SHALL not be repeated in the page body. The home of the documentation SHALL instead be titled "Documentation" in English and "Documentación" in Spanish, so its browser title describes the page instead of repeating the site's name.

#### Scenario: Title extraction
- **WHEN** a page starts with `# Installation`
- **THEN** the published page is titled "Installation" and shows that title once

#### Scenario: Documentation home
- **WHEN** `docs/index.md` and `docs/index.es.md` start with `# Taxilane`
- **THEN** `/docs/` is titled "Documentation" and `/es/docs/` "Documentación", and neither shows the heading "Taxilane"

### Requirement: Admonitions rendered as callouts
MkDocs admonitions (`!!! <type> "<title>"` with an indented body) SHALL render as callouts of the matching kind, keeping their custom title and their body's Markdown.

#### Scenario: Note with a custom title
- **WHEN** a page contains `!!! note "Superseded"` followed by an indented paragraph
- **THEN** the page shows a note callout titled "Superseded" containing that paragraph

### Requirement: MkDocs-compatible heading anchors
Heading anchors SHALL be generated the way MkDocs generates them, and explicit `{#id}` attributes on headings SHALL set the anchor, so in-page and cross-page fragment links written for MkDocs keep working.

#### Scenario: Accented heading
- **WHEN** a Spanish page has the heading `## Dispositivos físicos` and another page links to `#dispositivos-fisicos`
- **THEN** the link lands on that heading

#### Scenario: Explicit heading id
- **WHEN** a heading ends with `{#release-title}`
- **THEN** its anchor is `release-title` and the attribute text is not shown

### Requirement: Relative links resolved to site URLs
Relative links between documentation pages SHALL point to the corresponding page of the same language on the site, keeping any fragment; links to files of the product repository outside `docs/` SHALL point to that file on GitHub at the configured ref.

#### Scenario: Link between Spanish pages
- **WHEN** a Spanish page links to `guide/providers.md#tests-de-kmp`
- **THEN** the link points to `/es/docs/guide/providers/#tests-de-kmp`

#### Scenario: Link outside the documentation
- **WHEN** a page links to a file outside `docs/`, such as the repository's `AGENTS.md`
- **THEN** the link points to that file in the product repository on GitHub at the configured ref

### Requirement: Images and diagrams
Images referenced from `docs/` SHALL be published with the site and shown on every page that references them, in both languages; Mermaid code blocks SHALL render as diagrams that follow the active theme.

#### Scenario: Screenshot in a Spanish page
- **WHEN** a Spanish page references `assets/control-tower.png`
- **THEN** the image is shown on that page

#### Scenario: Mermaid diagram in dark mode
- **WHEN** a page with a Mermaid block is viewed in dark mode
- **THEN** the diagram is rendered as a graphic with colors readable on the dark background

### Requirement: Changelog from release notes
The build SHALL publish a changelog page at `/docs/changelog/` and `/es/docs/changelog/` from the product's `.github/release-notes/<version>.md` and `<version>.es.md` files: an introduction linking to all GitHub releases, then one section per version, newest first, each linking to its GitHub release.

#### Scenario: Releases in order
- **WHEN** the release notes contain `0.9.5.md` and `0.10.0.md`
- **THEN** the changelog shows 0.10.0 before 0.9.5, each with a link to `releases/tag/v<version>` in the product repository

#### Scenario: Spanish notes missing for a version
- **WHEN** a version has `<version>.md` but no `<version>.es.md`
- **THEN** the Spanish changelog shows the English notes for that version

#### Scenario: No release notes yet
- **WHEN** the release notes folder is missing or empty
- **THEN** the changelog page exists and says that no release has notes yet

### Requirement: Release note headings nested under their version
Headings inside each version's notes SHALL be shifted so the shallowest one sits one level below the version heading, ignoring lines inside code fences, and never deeper than level six.

#### Scenario: Notes starting at level one
- **WHEN** a release note's shallowest heading is `# Highlights`
- **THEN** it is shown one level below its version's heading

### Requirement: Imported source recorded
The import SHALL record the documentation repository, ref and the commit it resolved to, for other build steps to read.

#### Scenario: Source recorded after import
- **WHEN** the import finishes
- **THEN** the repository, ref and full commit hash of the imported documentation are available to the rest of the build

### Requirement: Page description from the opening prose
Each imported page SHALL get a description built from the prose paragraphs at the start of its body, as plain text without Markdown and at most 155 characters long, so the published page has a meta description and an `og:description`. A page without any prose paragraph SHALL get no description.

#### Scenario: Short opening paragraph
- **WHEN** a page's first paragraph after its title is `Which branch work starts from and where its [pull request](x.md) goes.`
- **THEN** the page's description is "Which branch work starts from and where its pull request goes."

#### Scenario: Blocks before the first paragraph
- **WHEN** a page's body starts with a code block followed by a paragraph
- **THEN** the description comes from that paragraph, not from the code

#### Scenario: Very short first paragraph
- **WHEN** a page opens with the paragraph "ShogunAi is now Taxilane." followed by another paragraph
- **THEN** the description starts with "ShogunAi is now Taxilane." and continues with the next paragraph

#### Scenario: Long paragraph
- **WHEN** a page's opening prose is longer than 155 characters
- **THEN** the description ends at a sentence end or, with an ellipsis, at a word boundary, and is at most 155 characters long

#### Scenario: Page without prose
- **WHEN** a page's body has only headings, tables and code blocks
- **THEN** the page has no description
