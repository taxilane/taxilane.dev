# Tasks

## 1. Taxiing planes

- [x] 1.1 Add the top-view airliner, its runway and the scroll-driven animation to `Centerline.astro` with a named view timeline, longhand animation properties, x-axis clipping and the still fallback; verify in Chrome and Firefox that each plane crosses its line and the page doesn't scroll sideways
- [x] 1.2 Alternate the direction per divider with a `westbound` prop and remove the divider above the footer; verify the three remaining dividers alternate
- [x] 1.3 Verify the fallback in Firefox with scroll-driven animations disabled and with reduced motion: planes still at 18% and 82%

## 2. Edged yellow in light mode

- [x] 2.1 Remap the light-mode accent tokens and add `--taxilane-mark-edge`, `--taxilane-link*` and `--taxilane-focus` in `theme.css`, with overrides for Starlight's content links and active sidebar item
- [x] 2.2 Apply the edge to the mark, the docs logo, the hero buttons, the problem bars, the active install tab, the copy button hover and the dividers; switch landing links and focus outlines to the new tokens
- [x] 2.3 Verify the landing and a docs page in light and dark mode, in English and Spanish: no ochre left in light mode, dark mode unchanged

## 3. Validation

- [x] 3.1 `npm run build` without warnings, `npm run check` and `npm test` pass
- [x] 3.2 Run `code-review high` and fix its findings
