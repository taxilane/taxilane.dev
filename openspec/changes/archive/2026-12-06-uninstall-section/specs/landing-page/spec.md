## MODIFIED Requirements

### Requirement: How to remove it
The landing SHALL explain how to remove Taxilane: that in a repository it writes only the files the repository declares and keeps each worktree's state inside Git's own folder for that worktree, with the commands that undo what `--project` installed, and that on the machine `taxilane uninstall` removes everything Taxilane added besides the app, never touching repositories or worktrees, once the app is quit.

#### Scenario: Clean uninstall
- **WHEN** a visitor reads the removal part of the requirements section in either language
- **THEN** they find what `taxilane uninstall` removes, the commands that undo `--project`, and the uninstall command for Homebrew, Scoop and the `.deb`

## ADDED Requirements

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
