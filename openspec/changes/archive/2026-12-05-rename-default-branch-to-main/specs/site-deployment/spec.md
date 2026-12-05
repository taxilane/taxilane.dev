## REMOVED Requirements

### Requirement: Publication triggers
**Reason**: It names `develop`, which is renamed to `main`.
**Migration**: Replaced by "Publication triggers from main", identical except for the branch name.

## ADDED Requirements

### Requirement: Publication triggers from main
The site SHALL be built and published when `main` receives a push, when run manually, when the product repository reports a documentation change, and once a day.

#### Scenario: Merge into main
- **WHEN** a pull request is merged into `main`
- **THEN** the site is rebuilt and published from that commit

#### Scenario: Product documentation changed
- **WHEN** the product repository sends the documentation-updated event
- **THEN** the site is rebuilt with the latest documentation and published

#### Scenario: No signal from the product repository
- **WHEN** the product documentation changed but no event arrived
- **THEN** the daily run publishes it within a day

## MODIFIED Requirements

### Requirement: Publications do not overlap
At most one publication SHALL run at a time, and a publication in progress SHALL not be cancelled by a newer one.

#### Scenario: Two triggers close together
- **WHEN** a push to `main` happens while a scheduled publication is uploading
- **THEN** the new publication waits for the first one to finish and then runs
