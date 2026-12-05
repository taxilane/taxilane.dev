# Proposal

## Why

The landing's dashed taxiway centerlines are static, and in light mode the site swaps the signage yellow for an ochre (`#A37800` for the mark, `#856100` for accents) that reads as a different, muddier brand color. Real airfield markings solve the same problem on light concrete: the yellow stays yellow and gets a thin black border.

## What Changes

- A small top-view airliner taxis along each centerline divider of the landing, driven by scroll with CSS scroll-driven animations (no JavaScript). Consecutive dividers alternate direction, like agents in different lanes. Where scroll-driven animations aren't supported, or with reduced motion, the plane stays still on the line.
- The divider above the footer is removed, so the dividers only separate the page's sections.
- In light mode, the ochre is gone: everything that used it as a surface or stroke (the mark, the docs logo, the primary and secondary buttons, the problem list's bars, the active install tab, the centerline dividers and planes, the active sidebar item) uses the signage yellow `#F5C518` with a thin near-black edge. Accent text (links, the active table-of-contents entry) becomes near-black with a yellow underline, since yellow text is unreadable on white. Focus outlines become near-black. Dark mode is unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `landing-page`: adds the taxiing planes on the centerline dividers and states how the signage yellow is shown in light mode.

## Impact

- `src/styles/theme.css`: light-mode accent tokens, new `--taxilane-mark-edge`, `--taxilane-link*`, `--taxilane-focus` and `--taxilane-on-mark` tokens, and light-mode overrides for Starlight's content links, active sidebar item, active table-of-contents entry, search focus, banner and badge text.
- `src/components/landing/`: `Centerline.astro` (plane and animation), `Landing.astro` (divider directions and ranges, links, focus), `LandingFooter.astro` (divider removed), `Hero.astro`, `Install.astro`, `Problem.astro`, `CommandBlock.astro`, `TaxilaneMark.astro` (edged yellow).
- `src/assets/taxilane-mark-light.svg`: yellow mark with a near-black outline.
- No landing text changes; the documentation picks up the colors through the theme tokens.
