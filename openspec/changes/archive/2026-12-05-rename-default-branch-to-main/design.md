# Design

## Context

`develop` is the only long-lived branch of `taxilane/taxilane.dev`. Pull requests target it, `ci.yml` checks them and `deploy.yml` publishes every push to it, plus manual runs, the product repository's `product-docs-updated` event and a daily schedule. Scheduled and `repository_dispatch` runs always use the default branch, whatever it is called. The `production` environment restricts which branches may deploy; it currently allows both `develop` and `main`.

## Goals / Non-Goals

**Goals:**

- The default branch is called `main`, and everything in the repository that names this repository's default branch says `main`.
- Dependencies and Actions get weekly version update pull requests, few enough to review.

**Non-Goals:**

- Changing the branching model (no release branch, no preview deployments).
- Changing which ref of the product repository the documentation is built from: `DOCS_REF=develop` in the README and in `scripts/docs-import/source.test.mjs` refers to the product repository and stays.
- Auto-merging Dependabot pull requests.

## Decisions

### Rename on GitHub rather than create a new branch

The branch is renamed with GitHub's rename endpoint after this change is merged into `develop`. GitHub moves the default branch, retargets open pull requests and redirects the old name for web links, and the history stays one line. Creating `main` from `develop` and deleting `develop` would lose the retargeting and the redirects.

The order is: merge this change (workflows already say `main`), rename, remove the `develop` deployment branch policy, check the first deploy from `main`, then rename the local branch in the main checkout. Renaming before the merge would leave the repository with workflows that trigger on a branch that no longer exists; merging first only leaves a short gap in which pushes to `develop` don't deploy, and nothing else is merged in it.

The rename itself doesn't push a commit, so it doesn't trigger `deploy.yml`. If no scheduled or dispatched run happens soon after, the first deploy from `main` is started manually with `workflow_dispatch` to confirm the environment policy accepts `main`.

### Dependabot version updates, grouped per ecosystem

`.github/dependabot.yml` declares two ecosystems, `npm` and `github-actions`, both at `/`, on a weekly schedule, with `target-branch: main`. Each ecosystem has one group matching every dependency (`patterns: ["*"]`), so a week produces at most one pull request per ecosystem instead of one per package. Security updates, already enabled in the repository settings, keep opening their own pull requests as soon as an advisory appears.

`target-branch` is explicit even though it equals the default branch after the rename, because before the rename the default branch is still `develop` and the file should not need a second change.

The Actions are pinned by major version (`@v7`, `@v8`), so Dependabot only proposes a change for a new major; minor and patch releases are picked up by the runner itself.

## Risks / Trade-offs

- **Dependabot runs before the rename** → with `target-branch: main` and no `main` yet, Dependabot reports an error for that run instead of opening pull requests; the rename right after the merge resolves it.
- **Local clones keep `develop`** → GitHub shows a notice to anyone who opens the repository; the main checkout is updated as the last step, and other clones follow GitHub's instructions.
- **Grouped pull requests are larger** → a failing group is bisected by hand; with a handful of dependencies that is cheap, and CI runs on each group pull request.
