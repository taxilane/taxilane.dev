## ADDED Requirements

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

## MODIFIED Requirements

### Requirement: Page title from the first heading
The title of each imported page SHALL be the text of its first level-one heading, and that heading SHALL not be repeated in the page body. The home of the documentation SHALL instead be titled "Documentation" in English and "Documentación" in Spanish, so its browser title describes the page instead of repeating the site's name.

#### Scenario: Title extraction
- **WHEN** a page starts with `# Installation`
- **THEN** the published page is titled "Installation" and shows that title once

#### Scenario: Documentation home
- **WHEN** `docs/index.md` and `docs/index.es.md` start with `# Taxilane`
- **THEN** `/docs/` is titled "Documentation" and `/es/docs/` "Documentación", and neither shows the heading "Taxilane"
