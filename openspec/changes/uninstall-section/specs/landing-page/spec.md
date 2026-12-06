## ADDED Requirements

### Requirement: Uninstall instructions
The landing SHALL show, in both languages and after the install instructions, how to remove Taxilane and what it added to the machine, stating that repositories and worktrees are never touched and that the app must be quit first. It SHALL show the uninstall command for Homebrew, Scoop and the `.deb`, each with a copy button, explain the `.msi` case, and link to the uninstall section of the installation page in the same language, with no winget command while its package isn't published.

#### Scenario: Copying the Homebrew uninstall command
- **WHEN** a visitor presses the copy button next to the Homebrew uninstall command
- **THEN** `brew uninstall --zap --cask taxilane` is copied to the clipboard and the button confirms it

#### Scenario: Linux uninstall order
- **WHEN** a visitor opens the Linux tab of the uninstall section
- **THEN** the command runs `taxilane uninstall` before `sudo apt remove taxilane`

#### Scenario: Independent tabs
- **WHEN** a visitor picks the Windows tab in the install section
- **THEN** the uninstall section's selected tab doesn't change

#### Scenario: Full uninstall instructions
- **WHEN** a visitor on `/es/` follows the uninstall section's link to the documentation
- **THEN** they land on the "Desinstalar" section of `/es/docs/guide/installation/`
