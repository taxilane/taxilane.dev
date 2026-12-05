# Design

## Context

The landing's design (`add-landing-page`) chose a darker amber for light mode so that accent text keeps WCAG AA contrast on white, and used the brand amber `#A37800` for the mark. In practice the amber reads as a different color from the signage yellow of dark mode, and the centerline dividers were purely static.

## Goals / Non-Goals

**Goals:**

- One brand yellow in both modes, recognizable on white.
- Keep every piece of text readable (AA or better) and focus indicators visible.
- A light, decorative motion on the dividers that costs no JavaScript and degrades to a still image.

**Non-Goals:**

- Changing the favicon or the social image: they are self-contained yellow-on-asphalt tiles shown outside the page's theme.
- Restyling dark mode.

## Decisions

### Yellow with a black edge, like airfield markings

In light mode, the signage yellow `#F5C518` is used as a surface or stroke only together with a thin near-black edge (`--taxilane-mark-edge: #15181D`), which is transparent in dark mode so the same rules apply to both themes. The edge is drawn without extra markup: `box-shadow` (outer and inset) around borders and buttons, four zero-blur `drop-shadow` filters around irregular shapes (the mark, the dashes, the plane), and a stroke layer under the fill in the static docs logo, so overlapping paths don't show seams.

Text never uses the yellow on white: accent text becomes near-black (`--sl-color-text-accent` and `--taxilane-link`) with a yellow underline, and focus outlines become near-black (`--taxilane-focus`). The yellow surfaces are decorative or carry near-black text, so contrast for text stays well above AA. Starlight's own accent tokens are remapped (`--sl-color-accent` yellow, `--sl-color-accent-high` a darker yellow for hovers, `--sl-color-accent-low` a pale yellow), with light-mode overrides in `theme.css` for what Starlight would otherwise show as yellow on white or white on yellow: the content links' underline, the active sidebar item, the active table-of-contents entry (yellow underline), the search dialog's focus indicators (near-black), and the text of banners and default badges (near-black). `--sl-color-text-invert` stays white, because the skip link and the file tree's highlight put it on the now near-black `--sl-color-text-accent`. Text on yellow surfaces uses `--taxilane-on-mark`, near-black in both modes.

Alternatives considered: keeping the amber for text only (still two yellows on one page), and outlined yellow text (`-webkit-text-stroke`), which becomes muddy at body sizes.

### Scroll-driven planes with a still fallback

Each divider holds an inline SVG airliner seen from above, filled from theme tokens. Its runway element is the divider's width minus the plane's length, and a `translateX` animation from `0` to `100%` of that width carries the plane from one end of the line to the other without overflowing it; the divider also clips its x axis so the page never scrolls sideways. The animation runs on a named view timeline on the divider itself (`view-timeline: --centerline block`), so progress tracks the line, not the plane's box.

The animation is declared with longhands only: the build's CSS minifier merges `animation` and `animation-timeline` into a single shorthand that browsers reject. It sits inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`; otherwise the plane rests at 18% of the line (eastbound) or 82% (westbound). A `westbound` prop flips the plane and the animation, and the landing alternates it per divider.

The first divider keeps the default `cover` range: it is already on screen when the page loads, so its plane starts partway and finishes as the line leaves the top. The divider above the install section can't reach the top on tall windows (at the end of the scroll it sits about 670px above the bottom edge at 1280px wide, more on narrow screens), so a `nearPageEnd` prop gives it a fixed range, `cover 0% cover 32rem`, which any window can complete. The divider above the footer is removed: it could not complete even that, and it separated nothing.

## Risks / Trade-offs

- [Four `drop-shadow` filters per mark and plane] → small, static elements; no measurable cost in the browser.
- [The yellow-on-white surfaces are below 3:1 against the page] → each one carries the near-black edge, which provides the contrast.
