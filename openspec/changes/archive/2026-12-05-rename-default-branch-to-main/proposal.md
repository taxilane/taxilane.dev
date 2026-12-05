# Proposal

## Why

Every merge into the default branch goes straight to production: `deploy.yml` publishes on every push to it, and there is no other long-lived branch. The branch is called `develop`, a name that suggests an integration branch ahead of a release one. Calling it `main` says what it is. The site's dependencies and the pinned GitHub Actions also only get updated when someone remembers to, while security updates alone don't cover new versions.

## What Changes

- Point `ci.yml` (pull requests) and `deploy.yml` (pushes) at `main` instead of `develop`.
- Update `AGENTS.md` and `README.md` wherever they name this repository's default branch. References to the product repository's `develop` branch (`DOCS_REF=develop`) stay as they are.
- Add `.github/dependabot.yml` with weekly version updates for `npm` and `github-actions`, each ecosystem grouped into a single pull request and targeting `main`.
- After this change is merged, rename `develop` to `main` on GitHub (which moves the default branch and retargets open pull requests), drop the `develop` deployment branch policy of the `production` environment, check the first deploy from `main`, and update the main local checkout.

## Capabilities

### New Capabilities

- `dependency-updates`: how the site's npm dependencies and GitHub Actions are kept up to date.

### Modified Capabilities

- `site-deployment`: publication on push and the non-overlap scenario now name `main` instead of `develop`. The "Publication triggers" requirement becomes "Publication triggers from main", because a scenario's name can't change under MODIFIED.

## Impact

- `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, new `.github/dependabot.yml`, `AGENTS.md`, `README.md`.
- Repository settings on GitHub: default branch name and the `production` environment's deployment branch policies. The environment already allows both `develop` and `main`, so the deploy keeps working between the merge and the rename.
- Between the merge and the rename, pushes to `develop` don't trigger a deploy and pull requests to `develop` don't run CI; the rename right after the merge closes that gap. The merge itself isn't published by a push, since the workflow on `develop` already listens to `main`, so the first deploy from `main` is started manually if no other trigger arrives.
