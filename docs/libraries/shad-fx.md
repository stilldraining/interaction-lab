---
name: shad-fx
url: https://www.sekei.design/shad-fx
repo: https://github.com/sekeidesign/shad-fx
licence: MIT
cost: free
layers: [field]
install: null
status: candidate
verdict: idea bank
good_for: [Bayer-dithered or ASCII canvas effects, sonar pulse rings, fire and fluid and beam and bolt and rain and snow]
tried_on: null
example: null
---

# shad-fx

## What it is

Canvas effects for React by Piergiorgio Gonni (sekei.design): fire, rings, beam, bolt, fluid, rain and snow, each drawn as Bayer-dithered pixels or ASCII glyphs through a renderer you pair it with. 2 stars, pushed October 2026.

## How to recognise it

- **On screen:** small canvas effects (fire, lightning bolts, sonar rings, fluid, beams, rain, snow) drawn either as Bayer-dithered pixels or as ASCII glyphs, on a light or dark surface.
- **Gives it away:** the same effect can be swapped between a dither renderer and an ASCII renderer; tiny cell sizes like 2px.
- **Not to confuse with:** textmode.js (whole glyph fields), dotgrain (dithers page content).
- **From its own demos** (seen in the browser, 2 December 2026): https://www.sekei.design/shad-fx

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 12 items.
  - renderers (take one with any effect): `shad-fx-dither`, `shad-fx-ascii`;
  - effects: `shad-fx-rings` (sonar rings), `shad-fx-fluid`, `shad-fx-beam`, `shad-fx-fire`, `shad-fx-bolt`, `shad-fx-rain`, `shad-fx-snow`;
  - also `shad-fx` (everything), `shad-fx-engine`, `use-prefers-reduced-motion`.
- **No npm dependencies.** Items chain to each other with repo-style paths (`sekeidesign/shad-fx/shad-fx-engine`), which may need a check at install.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@sekei`), passed on by the main thread.

## When to reach for it

Pulse rings and dithered fields in one small, dependency-free package. Try `shad-fx-dither` with `shad-fx-rings` and compare with [textmode.js](textmode-js.md).
