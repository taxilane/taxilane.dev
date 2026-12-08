# Tasks

## 1. Section order

- [ ] 1.1 In `src/components/landing/Landing.astro`, move `Install` to right after the hero's divider and add a westbound divider after it; flip the divider before the demos to eastbound and move `nearPageEnd` to a westbound divider before `Requirements`. Verify with `npm run build` and that the section ids in `dist/index.html` and `dist/es/index.html` appear in the order hero, install, problem, features, quickstart, savings, demo, requirements, maker
- [ ] 1.2 Check in a browser, at 1280×720 and on a narrow viewport, that every divider's plane completes its run in alternating directions and that the last one completes its `nearPageEnd` range; adjust the range in `src/components/landing/Centerline.astro` only if it doesn't, and verify again
- [ ] 1.3 Check that the hero's "Get started" and the quickstart's "How to install →" land on the install section in `/` and `/es/`

## 2. Validation

- [ ] 2.1 `npm test`, `npm run check` and `npm run build` with no warnings
- [ ] 2.2 Open the built `/` and `/es/` in light and dark mode for Ciro to read the page in its new order, and record his explicit OK before committing
- [ ] 2.3 Check that no link is broken and the first screen at 1280×720 still shows the name, headline, tagline, both calls to action, the rename notice and the clip
