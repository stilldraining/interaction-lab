---
name: shad-fx
use_it_for: Small fire, lightning, sonar-ring, fluid and weather effects drawn as Bayer-dithered pixels or ASCII glyphs
category: [Dot and dither fields, Glyph and ASCII fields]
tags: [pixels, glyphs, dither, ascii, ripple, smoke, weather, liquid]
tried: no
made_with: []
link: "https://www.sekei.design/shad-fx"
price: Free
---

# shad-fx

## What it is

Canvas effects for React by Piergiorgio Gonni (sekei.design): fire, rings, beam, bolt, fluid, rain and snow, each drawn as Bayer-dithered pixels or ASCII glyphs through a renderer you pair it with. 2 stars, pushed October 2026. Candidate from the shadcn registry index (`@sekei`), passed on by the main thread.

Source: https://github.com/sekeidesign/shad-fx · MIT

## How to recognise it

- **On screen** (seen, its demos in the browser, 2 December 2026): small canvas effects (fire, lightning bolts, sonar rings, fluid, beams, rain, snow) drawn either as Bayer-dithered pixels or as ASCII glyphs, on a light or dark surface.
- **Gives it away** (seen): the same effect can be swapped between a dither renderer and an ASCII renderer; tiny cell sizes like 2px.
- **Not to confuse with** (read): textmode.js (whole glyph fields), dotgrain (dithers page content).
- **From its own demos** (seen in the browser, 2 December 2026): https://www.sekei.design/shad-fx

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 12 items.
  - renderers (take one with any effect): `shad-fx-dither`, `shad-fx-ascii`;
  - effects: `shad-fx-rings` (sonar rings), `shad-fx-fluid`, `shad-fx-beam`, `shad-fx-fire`, `shad-fx-bolt`, `shad-fx-rain`, `shad-fx-snow`;
  - also `shad-fx` (everything), `shad-fx-engine`, `use-prefers-reduced-motion`.
- **Pulse rings and dithered fields in one small, dependency-free package.** Worth trying first: `shad-fx-dither` with `shad-fx-rings`, compared with [textmode.js](textmode-js.md).
- **No npm dependencies.** Items chain to each other with repo-style paths (`sekeidesign/shad-fx/shad-fx-engine`), which may need a check at install.

## What we tried
