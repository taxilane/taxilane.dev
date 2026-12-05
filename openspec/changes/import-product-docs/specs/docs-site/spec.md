# Spec Delta

## Purpose

Presents the imported product documentation on taxilane.dev: languages, navigation, search, themes, edit links and link integrity.

## ADDED Requirements

### Requirement: English and Spanish locales
The documentation SHALL be served in English at the root locale and in Spanish under `/es/`, with a language switcher on every page that leads to the same page in the other language.

#### Scenario: Switching language
- **WHEN** a reader on `/docs/guide/cli/` chooses Español
- **THEN** they land on `/es/docs/guide/cli/`

### Requirement: English fallback for untranslated pages
A page that exists only in English SHALL still be reachable under the Spanish locale, showing the English content with a notice that it is not translated.

#### Scenario: English-only page
- **WHEN** `docs/process/benchmark.md` has no Spanish file and a reader opens `/es/docs/process/benchmark/`
- **THEN** the English content is shown with an untranslated-page notice

### Requirement: Sidebar from the product navigation
The documentation sidebar SHALL follow the order, grouping and labels of the `nav` in the product's `mkdocs.yml`, using its Spanish `nav_translations` for the Spanish sidebar; entries whose page is not in `docs/` SHALL be left out.

#### Scenario: Spanish group label
- **WHEN** `mkdocs.yml` has the group "User guide" translated as "Guía de uso"
- **THEN** the Spanish sidebar shows "Guía de uso" with the same pages in the same order

#### Scenario: Navigation entry without a page
- **WHEN** `mkdocs.yml` lists `changelog.md` but `docs/changelog.md` does not exist
- **THEN** the sidebar has no entry for it and the build does not fail

### Requirement: Search per language
The site SHALL offer full-text search over the documentation that returns results in the language of the page the reader is on.

#### Scenario: Spanish search
- **WHEN** a reader on a Spanish page searches for "emulador"
- **THEN** results are Spanish documentation pages

### Requirement: Light, dark and system themes
Every documentation page SHALL be readable in light and dark mode, defaulting to the system preference and remembering the reader's choice.

#### Scenario: Remembered choice
- **WHEN** a reader picks dark mode and opens another page
- **THEN** the other page is shown in dark mode

### Requirement: Edit links to the product repository
Each documentation page SHALL link to its own source file in the product repository, in the language being read, so fixes are proposed where the documentation lives.

#### Scenario: Edit link of a Spanish page
- **WHEN** a reader follows the edit link on `/es/docs/agents/`
- **THEN** they reach `docs/agents.es.md` in the product repository

### Requirement: Broken internal links fail the build
The build SHALL fail when a documentation page links to a page or heading of the site that does not exist.

#### Scenario: Link to a missing page
- **WHEN** an imported page links to a documentation page that is not in `docs/`
- **THEN** the build fails and names the page with the broken link
