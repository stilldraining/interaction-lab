---
name: React Bits
use_it_for: WebGL and canvas backgrounds; contour lines and pulse rings; dot grids
category: [Kits and sections, Shaders and backgrounds]
tags: [shader, dots, contour, ripple, chrome, liquid, glass, blur, glow, gravity, rolling digits, webgl]
tried: no
made_with: []
link: "https://reactbits.dev"
price: Free
---

# React Bits

## What it is

A huge library of interactive components by David Haz (DavidHDev), the same author as [canvas-ui](canvas-ui.md): backgrounds, cursor effects, text, physics toys, micro-interactions and a sound library. About 53,000 stars, pushed 1 December 2026. Every setting is a prop; the style is loud and demo-heavy. Candidate from the shadcn registry index (`@react-bits`), passed on by the main thread.

Source: https://github.com/DavidHDev/react-bits · MIT + Commons Clause (use in any product; don't sell or redistribute the components, tools or sounds)

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): loud, interactive WebGL and canvas backgrounds and effects: liquid chrome, silk, ferrofluid, galaxies, dot grids the cursor drags through like jelly, topographic contour lines, glowing rings, splash cursors, physics ball pits.
- **Gives it away** (read): effects that fill the whole background and react to the cursor, each with many tunable props, in a dark, neon-violet demo style.
- **Not to confuse with** (read): Crucible (quieter, instrument-like), Paper shaders (cleaner gradients).
- **From its own demos** (read from its pages, not seen running): https://reactbits.dev (its WebGL previews didn't render in our pane, so this is from the descriptions)

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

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
- **First stop for field looks:** it covers nearly every one (contours, rings, dot grids, shader fields). Worth trying first: `Topography`, `MagicRings` and `DotGrid`.
- **No paid tier found.**

## What we tried
