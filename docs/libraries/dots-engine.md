---
name: Dots Engine
use_it_for: "A free dot-matrix engine: 34 generative patterns across 7 layouts and 9 dot shapes"
category: [Dot-matrix displays and loaders, Dot and dither fields]
tags: [dots, simulated, loader, gooey, ripple, confetti, canvas 2d]
tried: yes
made_with: []
link: "https://dotsengine.dev"
price: Free
---

# Dots Engine

## What it is

Made by the author linked on the site as dobroslav_dev. The homepage shows an Engine Playground, and no public GitHub repo was found.

Source: no public repo · MIT with the Commons Clause (you can use it in any app but not sell the items themselves)

## How to recognise it

- **On screen** (seen, `dot-matrix` with a custom scene in a comparison build on 3 December 2026): perfectly uniform round dots on a lattice with no glow, each dot's size, light and tint set per cell. Transitions between tints pass through in-between colours, so a sweeping white band picks up grey-green dots at its edge.
- **Gives it away** (seen):
  - Very even, glow-free dots.
  - Clean bands with a few in-between dots at their edges.
  - Loops that repeat on a short cycle, because the scene is baked ahead.
- **Our frames** (seen): `app/lab/compare/terrain/dots-engine/` (comparison build).

## What it can do, and what it can't

From its site, repo and registry index, Coverage gaps (3 December 2026), unless marked seen.

- **Registry** (read): 242 index entries: `dot-matrix` (core, canvas), `dot-matrix-svg`, `dot-matrix-dom`, `dot-matrix-webgl`, then pattern items each in 7 layouts (square, circle, rounded, ring, capsule, bar, hex).
- **Patterns** (read): orbit, spinner, pulse, breathe, scan, radar, spiral, bounce, equalizer, typing, wave, rain, sparkle, plasma, metaballs, forms, ripple, snake, helix, heartbeat, fill, progress, progress-ring, voice, marquee, life, sand, flock, reaction, swell, confetti, spectrum, check, cross.
- **Generative standouts** (read): `life-*`, `flock-*`, `sand-*`, `reaction-*`, `plasma-*`, `metaballs-*`.
- **Worth trying first** (read): the `life`, `flock` and `metaballs` families for a living dot grid, and `dot-matrix-webgl` for a large field.
- **Needs** (read): `@ui-sdk/core` and `@ui-sdk/react` at a beta version (0.1.0-beta.23). Patterns are baked once in a worker; WebGL recommended for large fields.
- **Export** (read): patterns as a preset JSON or React code from the Playground. React and shadcn only.
- **Licence** (read): free; Commons Clause forbids selling the items themselves.
- **Can't** (seen): play a long or live animation cheaply. It bakes the scene ahead, and baking synchronously blocked the page for about 10 s on load. See Not this.

## What we tried

### 2026-12-03: Dot-map comparison build

- **Route:** `app/lab/compare/terrain/dots-engine/`: `dot-matrix` with a `ScenePattern` on an 80 × 100 lattice, for the [dot-field comparison](comparisons/dot-fields.md).
- **What we saw:** very even, glow-free dots, with in-between tints at the edges of bands. 4th of 8 by eye, but the closest flash curve on the numbers.
- **What bit us:** it bakes the scene ahead at 30 fps: a 6 s loop took 45 s, and baking synchronously blocked the page for about 10 s on load. Its worker bake doesn't finish under a frozen clock. It needs the beta `@ui-sdk` packages.

## Not this

- **For a long or live dot animation** ([dot-field comparison](comparisons/dot-fields.md), 4th of 8 by eye, but the closest flash curve on the numbers). It bakes the scene ahead at 30 fps: a 6 s loop took 45 s, and baking synchronously blocked the page for about 10 s on load. Its worker bake doesn't finish under a frozen clock. It needs the beta `@ui-sdk` packages.
