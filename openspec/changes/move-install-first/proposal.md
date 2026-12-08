# Proposal

## Why

Taxilane's audience is developers, who usually want to reach the install command early and judge the rest afterwards. Today the install section sits near the end of the page, after the problem, features, quickstart, savings and demos, so a visitor who already knows what they want has to scroll past almost everything to find it.

## What Changes

- The install section moves to right after the hero, before the problem section, in both languages.
- The requirements and removal section stays where it is, after the demos, so install and requirements are no longer next to each other.
- The centerline dividers are rearranged so they still separate sections and alternate direction with the new order.
- The hero's "Get started" call to action and the quickstart's "How to install" link keep pointing to the install section, which is now right below the hero (the quickstart link now points upward).
- The landing's section order is recorded in the spec so it doesn't drift.
- No copy changes: every text stays as it is in both languages.

## Capabilities

### New Capabilities

### Modified Capabilities
- `landing-page`: the problem statement is no longer the first thing past the first screen; the install section is. A new requirement records the section order.

## Impact

- `src/components/landing/Landing.astro`: section and divider order.
- `src/components/landing/Centerline.astro`: only if the divider near the page end needs a different animation range.
- No change to `src/i18n/landing.ts`, `src/data/install.ts` or the documentation.
