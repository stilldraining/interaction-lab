---
name: Canvas 2D dot field (custom technique)
use_it_for: Dot maps with several tones and sizes, twinkles and sweeps; won the dot-field comparison
category: [Dot and dither fields]
tags: [dots, flat, stepped, noise field, canvas 2d]
tried: yes
made_with: ["[Green dot terrain](https://claude.ai/artifact/GdDfeMzkH4DRt1afd5qgj9) ([video](file:///C:/Users/Jack/Documents/Code/ui-interaction-replicator/showcase/videos/green-dot-terrain-round-3.mp4))"]
link: null
price: Free
---

# Canvas 2D dot field (custom technique)

## What it is

Our own code, no library: a fixed grid of round dots drawn with Canvas 2D, where each cell's colour and size come from noise that we compute. Making, and then the green dot terrain's own thread, wrote it for dakshpixelup's green dot terrain (`components/green-dot-terrain/`). It **won the [dot-field comparison](comparisons/dot-fields.md)**: it tied first with dotgrain by eye, and dotgrain needed about 12 layers to match it.

Source: no public repo · our own code

## How to recognise it

All seen, in our own piece and comparison builds.

- **On screen** (seen): a still map of flat round dots on a regular grid, every dot one solid colour with no outline, glow or shading. Several tones (shore, mid, dark) and two or three dot sizes share one field. Land and water are noise cut into bands, so coasts wander and the bands keep fixed shares of the grid. A scatter of white and yellow dots twinkles by stepping on and off, about ten times a second, not by fading. A flash of white lights whole dots only: in round 1 a noise band that sweeps the land and drains; since round 2 an expanding ring in which each dot holds white for 13 frames, as in the clip.
- **Gives it away, against look-alikes** (seen):
  - **Every mark is a true circle** locked to the grid at any size. [dotgrain](dotgrain.md) draws square marks (round only under a CSS mask), and [Crucible UI](crucible-ui.md)'s stipple and [Componentry](componentry.md) draw square blocks.
  - **Several tones and sizes in one field.** dotgrain draws one colour per layer, so matching this costs it about 12 stacked layers.
  - **The flash's edge is whole dots, stepped.** dotgrain's blue-noise threshold gives a finer, dithered edge; borrow that idea if the reference has it.
  - **Dots stay flat inside.** [Paper shaders](paper-shaders.md) with our own GLSL drew darker interiors and a blobby, clean-edged flash.
  - **The map holds still while lights move on it.** dots-engine bakes its scene ahead, so it loops in about 1.7 s, and its flash came out solid with a hard edge.
- **Our frames** (seen): the piece at `/green-dot-terrain`, and the comparison builds under `/lab/compare/terrain/` (`ours` is the fresh same-budget build; the others are the libraries).
- **Not visible in a clip** (seen, in our code): the map is drawn once to an offscreen canvas, and each frame redraws only the lit dots. Band cut-offs are quantiles of the noise, so the shares hold whatever the seed.

## What it can do, and what it can't

- **Can** (seen): any grid pitch, any number of tones and sizes, per-cell logic of any kind (a map, a mask, data), twinkles and sweeps on their own clocks, a frozen clock for frame-exact capture. Cheap: one fill per lit dot per frame.
- **Can't, as written** (seen): dithered or soft edges (add a blue-noise threshold), glow or bloom (needs a second pass or a shader), and very large grids at 60 fps (past tens of thousands of lit dots per frame, move to WebGL or [PixiJS](pixi.md)).
- **When to use it** (seen): for any dot, LED or phosphor field where each cell's tone depends on something you compute: a map, a mask, data. Start from `components/green-dot-terrain/`. Use [Paper shaders](paper-shaders.md) instead for stock dither or halftone with no per-cell input, and [cobe](cobe.md) for a dot globe.

## What we tried

### 2026-12-03: Green Dot Terrain and the dot-field comparison

- **Install:** none (our own code, about 350 lines in four files).
- **Path:** `components/green-dot-terrain/`, shown at `/green-dot-terrain`. Grid, colours and timings are in `terrain-config.ts`.
- **The piece:** an 80 × 100 grid on a 13.5 px pitch, five bands by quantile, twinkles at 10 Hz, a flash three times a 6 s loop.
- **Comparison:** a fresh same-budget build, `ours`, under `/lab/compare/terrain/`, for the [dot-field comparison](comparisons/dot-fields.md). It tied first with dotgrain by eye.
- **Related:** the pixel canvas in Vibe Select is the same idea with fewer tones. Halogen Timer's LED display looks similar but is DOM dots (`rounded-full` cells), not a canvas.
- **What bit us:** in the comparison, the shipped terrain's mint shoreline often read one dot wide where the clip's is two or three. Round 2 measured it from the clip.

### 2026-12-03: Round 2, matched to the clip

- **Where:** the green dot terrain's thread, commits a0faec0 and ffd78b2, in `components/green-dot-terrain/`. Round 1's map code is kept unchanged at `components/green-dot-terrain/round-1/`; the comparison pages have their own copy in `app/lab/compare/terrain/_terrain-round-1/`.
- **What changed:** the map is sampled from the clip, the shoreline is measured, and the flash and twinkles follow the clip.
- **What we saw** (seen, in the clip by the thread): the flash is an expanding ring of per-dot 13-frame holds, not a noise band.
- **What bit us** (seen): small dots in an H.264 4:2:0 clip read greyer than their true colour, so sampling a clip's small-dot colours undershoots. Proved by encoding our own frames at the clip's bitrate. Compare against our frames encoded the same way, not against raw canvas pixels.

### 2026-12-04: Round 3, approved

- **Approved:** the user approved round 3, [Green dot terrain](https://claude.ai/artifact/GdDfeMzkH4DRt1afd5qgj9) (tag `approved/green-dot-terrain/round-3`). No library: Canvas 2D only.
- **What bit us** (seen, by the thread): X clips carry no colour tag, so browsers decode them as BT.709. Sample a reference clip's colours that way, or every tone comes out shifted.
- **The fix for paler small dots** (seen): H.264 makes small dots read paler than large ones, so the replica draws small dots from a second, paler palette instead of the large dots' colours.
