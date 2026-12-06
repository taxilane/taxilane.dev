# Tasks

## 1. Hero: pain headline, rename line and before/after clip

- [ ] 1.1 Pick the cut points in the mobile demo (without: an agent finds its app overwritten; with: control tower and six untouched screenshots) and produce `public/videos/before-after.{en,es}.mp4` and `.webp` with ffmpeg (label bar cropped, 960×540, no audio, about 15 s, about 1 MB each); verify with ffprobe and by looking at extracted frames that no "ShogunAi" label remains
- [ ] 1.2 Add `hero` copy for the brand line, pain headline, tagline, rename line and the clip's "without"/"with" labels in both languages; verify `npm test` passes
- [ ] 1.3 Rework `Hero.astro` into the two-column layout with the clip, the label overlay switched by `timeupdate` and the reduced-motion script; verify at 1280×720 that the name, headline, tagline and both calls to action are above the fold and that with reduced motion the clip doesn't autoplay

## 2. Quickstart

- [ ] 2.1 Add `src/data/quickstart.ts` with the commands and the taxilane-demo `.taxilane.json` as-is, plus a test that the example parses as JSON and the commands match the documented ones; verify `npm test` passes
- [ ] 2.2 Add `quickstart` copy in both languages and a `Quickstart.astro` section with three numbered steps and copyable commands after the features; verify it renders in both languages

## 3. Why it pays off, measured

- [ ] 3.1 Add the measured figure, the method sentence and the two limits to the `savings` copy in both languages and render them in `Savings.astro`; narrow the "no figures" test to forbid token, cost and percentage figures and add a test that both languages state 7 and 15; verify `npm test` passes

## 4. Requirements and removal

- [ ] 4.1 Add the uninstall commands to `src/data/` and `requirements` copy in both languages from the documented facts only, and a `Requirements.astro` section after install with the requirements list and the removal groups; verify `npm test` passes and every fact matches the product docs

## 5. Who makes it

- [ ] 5.1 Add `maker` copy in both languages and a `Maker.astro` section before the footer, linking the name to the website; verify the text names no employer

## 6. Validation

- [ ] 6.1 `npm run build` without warnings, `npm test` and `npm run check` pass, and no link is broken
- [ ] 6.2 Check `/` and `/es/` in a browser in light and dark mode, desktop and narrow widths, clip playing and labels switching
- [ ] 6.3 Ciro reads the built page in both languages and gives an explicit "go ahead" for the copy before anything is committed

## Workflow follow-up

- Run the code review, fix its findings and re-run the tests.
- Archive the change, commit, push, bring the branch up to date with `main` and open the pull request assigned to Ciro.
