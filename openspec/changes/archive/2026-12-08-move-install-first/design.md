# Design

## Context

The landing's sections are composed in `src/components/landing/Landing.astro`, shared by both languages; the copy lives in `src/i18n/landing.ts` and the install commands in `src/data/install.ts`. The current order comes from the "Section order" decision of the archived `landing-trust` change: Hero → Problem → What it does → Quickstart → Why it pays off → Demos → Install → Requirements and removal → Who makes it. That decision kept requirements and removal right after install on purpose, "where a visitor deciding to install looks for them".

Three centerline dividers separate the sections today: one after the hero (eastbound), one before the demos (westbound) and one before install (eastbound, `nearPageEnd`). The `nearPageEnd` prop gives the last divider a fixed animation range, `cover 0% cover 32rem`, because a divider that close to the end of the page can't scroll to the top of the viewport.

## Goals / Non-Goals

**Goals:**
- Install right after the hero in both languages, with everything else in its current relative order.
- Dividers that still alternate direction and still complete their animation.

**Non-Goals:**
- Moving requirements and removal next to install (Ciro decided to move only Install).
- Changing any copy, command or link target.
- Changing the hero's layout.

## Decisions

### Section order (supersedes `landing-trust`'s "Section order")
Hero → Install → Problem → What it does → Quickstart → Why it pays off → Demos → Requirements and removal → Who makes it → footer.

The audience is developers, who want to reach the install command early: many arrive already knowing what Taxilane does (from the repository, a post or the rename) and shouldn't have to scroll past the whole pitch to install it. The ones who don't know it yet still get the pitch right after, and the hero's "Get started" now jumps a short distance instead of almost to the end.

Install and requirements are now separated, which the previous design avoided on purpose. Accepted because the install section already carries the requirement visitors most often worry about (every installer bundles its runtime, no JDK needed) and links to the full installation page, which lists the requirements; the full list and the removal instructions are reference material that fits better near the end, next to the maker section. Alternative considered: moving install and requirements together after the hero; rejected by Ciro, as it would push the problem and the demos a long way down.

### Dividers
Four dividers, alternating direction: after the hero (eastbound), after install (westbound, so install reads as its own block before the pitch starts), before the demos (eastbound) and before requirements (westbound, `nearPageEnd`). The divider between the savings and the demos keeps its place but flips direction to keep the alternation. `nearPageEnd` moves to the divider before requirements, which is now the last one; since the content below it is shorter than before (install no longer sits there), its fixed range is checked in the browser on a tall and a narrow window and shortened only if the plane can't complete it. Checked during implementation: at 1280×720 the plane completes its run either way, but on a tall window the divider can no longer scroll to the top of the viewport (the content below it is about 1,600px), so the fixed range stays.

Alternative considered: no divider after install, so the hero and install read as one opening block; rejected because without it install runs straight into the problem section and the pitch loses its start.

### Links to the install section
The hero's "Get started" and the quickstart's step 1 "How to install →" both keep linking to `#install`. The quickstart link now points upward; its text stays, because it names the destination rather than a direction and the arrow reads as "go" in both languages.

## Risks / Trade-offs

- [A visitor looking for requirements before installing doesn't find them next to install] → The install section states that no JDK is needed and links to the installation page, which has every requirement; the requirements section is still on the page.
- [The last divider's fixed range no longer fits with less content below it] → Checked in the browser at 1280px and on a narrow viewport during implementation; the range is adjusted in `Centerline.astro` if needed.
