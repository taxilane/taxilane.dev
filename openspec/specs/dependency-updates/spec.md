# dependency-updates Specification

## Purpose

Keeps the site's npm dependencies and pinned GitHub Actions up to date through reviewable, grouped pull requests.

## Requirements

### Requirement: Weekly grouped version updates
The repository SHALL receive version update pull requests for its npm dependencies and its GitHub Actions once a week, with at most one pull request per ecosystem per week, targeting `main`.

#### Scenario: Several npm packages have new versions
- **WHEN** the weekly check finds new versions of several npm dependencies
- **THEN** a single pull request to `main` updates all of them

#### Scenario: A pinned Action has a new major version
- **WHEN** the weekly check finds a new major version of an Action used by the workflows
- **THEN** a pull request to `main` updates its pin, grouped with any other Action updates of that week

### Requirement: Updates pass the pull request checks
Version update pull requests SHALL go through the same pull request checks as any other change before they can be merged.

#### Scenario: An update breaks the build
- **WHEN** a version update pull request makes the tests or the build fail
- **THEN** its pull request check fails and the site is not published
