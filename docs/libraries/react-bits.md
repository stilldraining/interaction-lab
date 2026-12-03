---
name: React Bits
url: https://reactbits.dev
repo: https://github.com/DavidHDev/react-bits
licence: MIT + Commons Clause (use in any product; don't sell or redistribute the components, tools or sounds)
cost: free
layers: [field, material, motion, 3D, sound]
install: null
status: candidate
verdict: idea bank
good_for: [WebGL and canvas backgrounds, contour lines and pulse rings, dot grids, glass, shader fields like liquid chrome and ferrofluid, physics toys, cursor effects, odometer counter, sound effects]
tried_on: null
example: null
---

# React Bits

## What it is

A huge library of interactive components by David Haz (DavidHDev), the same author as [canvas-ui](canvas-ui.md): backgrounds, cursor effects, text, physics toys, micro-interactions and a sound library. About 53,000 stars, pushed 1 December 2026. Every setting is a prop; the style is loud and demo-heavy.

## How to recognise it

- **On screen:** loud, interactive WebGL and canvas backgrounds and effects: liquid chrome, silk, ferrofluid, galaxies, dot grids the cursor drags through like jelly, topographic contour lines, glowing rings, splash cursors, physics ball pits.
- **Gives it away:** effects that fill the whole background and react to the cursor, each with many tunable props, in a dark, neon-violet demo style.
- **Not to confuse with:** Crucible (quieter, instrument-like), Paper shaders (cleaner gradients).
- **From its own demos** (read from its pages, not seen running): https://reactbits.dev (its WebGL previews didn't render in our pane, so this is from the descriptions)

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 1,290 entries: about 420 components, each in four variants (JS or TS, CSS or Tailwind), so names end in a suffix such as `Counter-TS-TW`.
- **Dependencies:** often `ogl` (40 items), `gsap` (72), `motion` (112) or `three` (24); a few use `matter-js` or R3F.
- **Items by look:**
  - contours and pulse rings: `Topography`, `MagicRings`, `Radar`;
  - LED dot matrix: `DotGrid`, `DotField`;
  - rolling digits: `Counter` (odometer-style);
  - depth-of-field blur: `ShapeBlur`, `GradualBlur`;
  - shader fields: `LiquidChrome`, `Silk`, `Ferrofluid`, `MoltenMetal`, `LightPillar`, `Dither`, `PixelBlast`;
  - glass: `GlassSurface`, `FluidGlass`.
- **Also:** `SplitFlapText`, `FallingText` and `Ballpit` (physics), `SplashCursor`, `Antigravity`.
- **No paid tier found.**

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@react-bits`), passed on by the main thread.

## When to reach for it

The first stop for shader fields, contours, pulse rings and dot grids: it covers nearly every field look (contours, rings, dot grids, shader fields). Try `Topography`, `MagicRings` and `DotGrid` first.
