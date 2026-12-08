# Spec Delta

## MODIFIED Requirements

### Requirement: Problem and features
The landing SHALL explain the problem Taxilane solves (a worktree isolates an agent's code but not its environment) and its main features: provisioned worktrees, a per-worktree environment (ports, services, emulators and simulators), the desktop control tower and the coding agents it works with.

#### Scenario: Features section
- **WHEN** a visitor scrolls past the install section
- **THEN** they find the problem statement and one block per main feature

## ADDED Requirements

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
