# site-deployment Specification

## Purpose

Checks the site on every pull request, publishes it to taxilane.dev, keeps it in step with the product documentation and verifies each publication, without exposing any detail of the server in the repository.

## Requirements

### Requirement: Pull request checks
Every pull request SHALL run the site's tests and a full build against the configured documentation source, and report failure if either fails or the build prints warnings.

#### Scenario: Broken link in a pull request
- **WHEN** a pull request introduces a link to a page that does not exist
- **THEN** the pull request check fails

### Requirement: Publication triggers
The site SHALL be built and published when `develop` receives a push, when run manually, when the product repository reports a documentation change, and once a day.

#### Scenario: Merge into develop
- **WHEN** a pull request is merged into `develop`
- **THEN** the site is rebuilt and published from that commit

#### Scenario: Product documentation changed
- **WHEN** the product repository sends the documentation-updated event
- **THEN** the site is rebuilt with the latest documentation and published

#### Scenario: No signal from the product repository
- **WHEN** the product documentation changed but no event arrived
- **THEN** the daily run publishes it within a day

### Requirement: Publications do not overlap
At most one publication SHALL run at a time, and a publication in progress SHALL not be cancelled by a newer one.

#### Scenario: Two triggers close together
- **WHEN** a push to `develop` happens while a scheduled publication is uploading
- **THEN** the new publication waits for the first one to finish and then runs

### Requirement: Failed builds never reach production
A publication SHALL upload nothing when the tests or the build fail, so the live site stays on the last good build.

#### Scenario: Documentation import fails
- **WHEN** the documentation cannot be imported during a publication
- **THEN** the run fails before uploading and the live site is unchanged

### Requirement: Upload replaces the site as a whole
Each upload SHALL leave the server's site folder identical to the new build, removing files that are no longer part of it, and SHALL switch files in as late as possible so visitors rarely see a mix of two builds.

#### Scenario: Removed page
- **WHEN** a page is removed from the site and the site is published
- **THEN** its URL no longer serves the old page

### Requirement: Server details only in secrets
The deployment SHALL read the server's host, port, user, known host keys and the deploy key only from GitHub Actions secrets, and no file in the repository SHALL contain them.

#### Scenario: Reading the workflow
- **WHEN** someone reads the deploy workflow in the public repository
- **THEN** it names secrets but contains no host, IP, user, port, key or server path

### Requirement: Restricted deploy key
The key used to publish SHALL only be able to write files inside the site's folder on the server: no shell, no reads, no paths outside that folder and no forwarding.

#### Scenario: Attempt to open a shell
- **WHEN** someone tries to open a shell on the server with the deploy key
- **THEN** the server refuses it

### Requirement: Cache purge and live verification
After each upload, the publication SHALL purge the CDN cache and check that the live site serves the landing and the documentation in both languages and reports the commit that was just built; otherwise the run fails.

#### Scenario: Stale page served
- **WHEN** the live build-info does not report the commit that was just published
- **THEN** the publication run fails with a message saying which commit is live

### Requirement: Build information
Every build SHALL publish a build-info file reporting the site commit and the documentation repository, ref and commit it was built from.

#### Scenario: Which docs are live
- **WHEN** someone opens the build-info file on the live site
- **THEN** it shows the documentation repository, ref and commit of the published build
