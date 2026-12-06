# Proposal

## Why

The landing explains that Taxilane keeps agents from colliding, but not what that saves. An agent that trips over its environment doesn't stop: it reads logs, retries and spends tokens on failures that have nothing to do with the code. That cost is a reason to use Taxilane that the page doesn't state yet.

## What Changes

- A new landing section, between "What it does" and the demos, that presents the token savings as three benefits:
  - Less environment debugging: a taken port, a missing `.env` or an app overwritten on the emulator by another agent send the agent into logs and retries on a failure that isn't in the code.
  - Fewer false diagnoses: when two Docker Compose runs share containers, an agent tests another agent's code, "fixes" what wasn't broken, spends tokens and introduces bugs.
  - Less setup by hand: a worktree starts ready, so nobody has to ask the agent each session to copy files or configure things.
- The same section in Spanish at `/es/`.
- No figures or percentages: there is no measurement yet.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `landing-page`: the landing explains the tokens Taxilane saves.

## Impact

- `src/i18n/landing.ts` (new `savings` copy in both languages), a new `src/components/landing/Savings.astro`, and `src/components/landing/Landing.astro`.
- New public copy: Ciro reads it in the built page in both languages and gives his explicit OK before it is committed.
