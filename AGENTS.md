# AGENTS.md

Guidelines for AI agents working in this repository: the website of Taxilane, served at `taxilane.dev`. `CLAUDE.md` and any other tool-specific file redirect here instead of duplicating content.

## What this repository is

- A static site built with Astro and Starlight: a landing page plus the product documentation, in English (default) and Spanish.
- The documentation's source of truth is `docs/` in the product repository (`CiroFeliu/ShogunAi`, being renamed to Taxilane). This site pulls it at build time and never keeps an edited copy: fixes to the documentation go to the product repository.
- The built site is deployed to a self-hosted server by GitHub Actions over rsync. The repository only describes that at a high level.

## Visibility

This repository is **public**. Every commit, commit message, pull request and issue is published permanently.

- Never commit secrets (deploy keys, tokens, `.env` files). They live in GitHub Actions secrets.
- Never commit operational details of the server: hostnames, IPs, users, filesystem paths, SSH configuration. The deploy workflow reads them from secrets.
- No personal data. Examples and tests use generic placeholders.

## Code style

- All code, commit messages and OpenSpec artifacts are written in English. Spanish is only for the Spanish pages of the site.
- No comments in code of any kind: clear names and small components instead.
- Shell commands in scripts are run as argument lists, never as strings for a shell to parse.

## Process

- Non-trivial changes are planned with OpenSpec (`/opsx:propose` → `/opsx:apply` → `/opsx:archive`) before being implemented.
- Each change gets its own worktree and branch (`feature/<id>` or `fix/<id>`) from `develop`, the default branch, and reaches it by pull request.
- Archive the change right after its implementation is validated, in the same branch and before opening the pull request.
- A change is validated when the site builds without warnings, its pages have been checked in a browser in both languages and in light and dark mode, and links are not broken.
