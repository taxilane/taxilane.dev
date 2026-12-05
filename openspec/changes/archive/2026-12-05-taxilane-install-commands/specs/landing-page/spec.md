## MODIFIED Requirements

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
