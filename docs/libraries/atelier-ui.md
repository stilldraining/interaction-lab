---
name: Atelier UI
url: https://www.atelier-ui.com
repo: https://github.com/whatisjery/atelier-ui
licence: MIT (free items); Pro terms not found
cost: 37 items free; Pro $79.99 lifetime
layers: [3D, field, motion]
install: null
status: candidate
verdict: idea bank
good_for: [many WebGL effects on one shared R3F canvas, fluid distortion, magnetic dot grid, lens and liquid and pixel media, pixelated and fluid text]
tried_on: null
example: null
---

# Atelier UI

## What it is

WebGL and motion effects, page transitions and primitives on Motion and React Three Fiber by whatisjery, all drawn on one shared canvas. 46 stars, pushed October 2026. Its registry health was "degraded" on 2 December 2026.

## How to recognise it

- **On screen:** WebGL media effects aligned to page elements: images that ripple with fluid distortion under the cursor, pixelated or liquid images and text, a magnetic dot grid, smooth page transitions.
- **Gives it away:** effects on several images at once that stay locked to their DOM boxes while scrolling (one shared canvas behind the page).
- **From its own demos** (read from its pages, not seen running): https://www.atelier-ui.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 51 items; 37 free.
  - free: `fluid-distortion`, `pixel-trail`, `magnetic-dot-grid`, `lens-media`, `liquid-media`, `pixel-media`, `pixelated-text`, `text-fluid`, `text-scramble`, `webgl-scene`;
  - Pro (the user's call): `dither-cursor`, `halftone-glow`, `glowing-fog`, `gradient-flow` and ten more.
- **The shared-canvas pattern,** worth studying for our own scenes:
  - `WebglProvider` mounts one R3F `<Canvas>` in the root layout.
  - Components teleport their WebGL children into it: a small store (a Map keyed by `useId`) written in `useLayoutEffect` and read inside the Canvas with `useSyncExternalStore`.
  - There are three layers: a main scene, an effect layer feeding one shared `EffectComposer` (mounted only when an effect registers), and an overlay scene drawn after clearing depth.
  - Elements align to their DOM hosts by `getBoundingClientRect`. The canvas runs `frameloop="never"` and is advanced from Motion's `frame.postRender`, the same tick as Lenis scrolling, so WebGL and scroll stay in step.
- **Needs:** three, R3F, drei, Motion; postprocessing for some; Next.js 15.3+ for page transitions.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@atelier`), passed on by the main thread.

## When to reach for it

Several WebGL effects on one page without one canvas each, and DOM-aligned media effects. Try `fluid-distortion` and `magnetic-dot-grid`, and read `webgl-provider` and `webgl-portal`.
