---
name: Canvas 2D dot field (custom technique)
use_it_for: Dot maps with several tones and sizes, twinkles and sweeps; won the dot-field comparison
category: ["Dot, pixel and dither fields"]
tags: []
tried: yes
made_with: ["[Green Dot Terrain](https://claude.ai/artifact/BjGzSU3G7PmsaCHWzaQBkj)"]
link: null
price: Free
---

# Canvas 2D dot field (custom technique)

## What it is

Our own code, no library: a fixed grid of round dots drawn with Canvas 2D, where each cell's colour and size come from noise that we compute. Making wrote it for dakshpixelup's green dot terrain (`components/green-dot-terrain/`). It **won the [dot-field comparison](comparisons/dot-fields.md)** ("strong (won comparison)"): it tied first with dotgrain by eye, and dotgrain needed about 12 layers to match it.

Source: no public repo · our own code

## How to recognise it

- **On screen:** a still map of flat round dots on a regular grid, every dot one solid colour with no outline, glow or shading. Several tones (shore, mid, dark) and two or three dot sizes share one field. Land and water are noise cut into bands, so coasts wander and the bands keep fixed shares of the grid. A scatter of white and yellow dots twinkles by stepping on and off, about ten times a second, not by fading. A band of white sweeps the land and drains, lighting whole dots only.
- **Gives it away, against look-alikes:**
  - **Every mark is a true circle** locked to the grid at any size. [dotgrain](dotgrain.md) draws square marks (round only under a CSS mask), and [Crucible UI](crucible-ui.md)'s stipple and [Componentry](componentry.md) draw square blocks.
  - **Several tones and sizes in one field.** dotgrain draws one colour per layer, so matching this costs it about 12 stacked layers.
  - **The flash's edge is whole dots, stepped.** dotgrain's blue-noise threshold gives a finer, dithered edge; borrow that idea if the reference has it.
  - **Dots stay flat inside.** [Paper shaders](paper-shaders.md) with our own GLSL drew darker interiors and a blobby, clean-edged flash.
  - **The map holds still while lights move on it.** dots-engine bakes its scene ahead, so it loops in about 1.7 s, and its flash came out solid with a hard edge.
- **Our frames:** the piece at `/green-dot-terrain`, and the comparison builds under `/lab/compare/terrain/` (`ours` is the fresh same-budget build; the others are the libraries).
- **Not visible in a clip:** the map is drawn once to an offscreen canvas, and each frame redraws only the lit dots. Band cut-offs are quantiles of the noise, so the shares hold whatever the seed.

## What it can do, and what it can't

- **Can:** any grid pitch, any number of tones and sizes, per-cell logic of any kind (a map, a mask, data), twinkles and sweeps on their own clocks, a frozen clock for frame-exact capture. Cheap: one fill per lit dot per frame.
- **Can't, as written:** dithered or soft edges (add a blue-noise threshold), glow or bloom (needs a second pass or a shader), and very large grids at 60 fps (past tens of thousands of lit dots per frame, move to WebGL or [PixiJS](pixi.md)).
- **One thing to check:** in the comparison, the shipped terrain's mint shoreline often read one dot wide where the clip's is two or three. Making has been told.

## What we tried

*Before the reshape:* tried on 2026-12-03; install `none (our own code, about 350 lines in four files)`; example `components/green-dot-terrain/`.

- **Green Dot Terrain** (`components/green-dot-terrain/`, `/green-dot-terrain`): an 80 × 100 grid on a 13.5 px pitch, five bands by quantile, twinkles at 10 Hz, a flash three times a 6 s loop. Grid, colours and timings are in `terrain-config.ts`.
- The pixel canvas in Vibe Select is the same idea with fewer tones. Halogen Timer's LED display looks similar but is DOM dots (`rounded-full` cells), not a canvas.

## When to reach for it

For any dot, LED or phosphor field where each cell's tone depends on something you compute: a map, a mask, data. Start from `components/green-dot-terrain/`. Use [Paper shaders](paper-shaders.md) instead for stock dither or halftone with no per-cell input, and [cobe](cobe.md) for a dot globe.
