# Design

## Context

The landing is built from `src/components/landing/`, with its copy in `src/i18n/landing.ts` keyed the same in English and Spanish. Its sections are the hero, the problem (a list of collisions with a yellow left edge), the features (four cards with taxiway signs A1–A4), the demos and the install instructions.

## Decisions

### A section of its own after the features

The problem section lists what goes wrong and the features say what Taxilane does; the savings are the consequence of both, so they go right after the features and before the demos, as a section with its own sign ("Why it pays off" / "Por qué compensa"). Folding them into the problem's list would mix causes with costs, and adding a fifth feature card would present a benefit as a feature.

### Three benefits, each tied to a collision the page already shows

Each benefit names the concrete failure (port 8080, a missing `.env`, an overwritten app, shared containers, files copied by hand) so it reads as the cost of the collisions listed above it, not as a generic claim. Each ends with what Taxilane changes.

### No figures

There is no measurement of the savings yet, so the copy says what the agent stops spending tokens on, not how many. Even vague quantities such as "thousands of tokens" are left out.

### Same visual language

The three items reuse the problem section's yellow left edge in a responsive grid, so the section looks part of the page without repeating the feature cards. Colors come from the theme tokens, so it works in light and dark mode.
