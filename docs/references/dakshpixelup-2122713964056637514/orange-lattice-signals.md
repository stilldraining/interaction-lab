---
concept: Orange lattice signals
post: dakshpixelup-2122713964056637514
author: "@dakshpixelup"
what_it_is: An orange sheet ruled with a dotted grid whose edges light up as chains of white rings and squares, flickering through colour.
kind: Generative
drawn_with: [Dots, Vector]
material: [Flat]
motion_feel: [Stepped]
libraries: []
status: Documented
made: []
analysed: 2026-12-02
---

# Orange lattice signals

> An orange sheet ruled with a dotted grid whose edges light up as chains of white rings and squares, flickering through colour.

**What it's like to watch:** graph paper wired up like a city's power grid. Routes switch on and off between the grid's crossings as strings of little white beads, and every so often the whole network flushes blue, then magenta, then red, before going white again.

**Frames:** `reference/x-dakshpixelup-2122713964056637514/media-3/` (local only)

**Scale:** 1080×1350 (4:5 portrait poster), shown at its own size. Sizes are canvas px at 1080 wide.

## What makes it good

**A plain grid that carries signals.** The dotted ruling is quiet; lit edges are drawn in beads, not lines, so the network reads like current running along wires. Clusters of lit edges form rooms and corridors, which gives it a map-like structure.

## What happens

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | Dense, white | Many edges lit as chains of white rings or dark-centred white squares, clustered in patches | 0–0.5 s, again ~3.5–4.5 s and ~5.5 s | measured (2 fps frames) |
| 2 | Colour wave | Lit edges shift through blue, then magenta and red, thinning out as they go | ~1.0–3.0 s | measured (frames) |
| 3 | Back to white | The network returns to white and dense | ~3.5 s | measured (frames) |

**Always moving or following the pointer.**

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| Lit edges | Individual edges switch on and off in steps; clusters persist while their members flicker | several changes a second | estimated (10 fps frames) |
| Colour | A slow cycle over all lit edges: white → blue → magenta → red → white | ~3–5 s per cycle | estimated |

**Not shown in the clip.**

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| Looping | Seamless 6 s loop: the colour cycle and the edge noise both periodic | Poster clip |

## Properties

### Content
No text.

### Source assets

| Asset | What it is | How it maps to what you see | How known |
|---|---|---|---|
| Edge noise | A smooth 2D noise over the grid's edges, moving in time | An edge is lit where noise > threshold, so lit edges cluster into patches | estimated |
| Bead styles | Two bead types | White ring (open circle); white square with a dark centre; lit edges pick one per edge (or per run) | measured (frames) |

### Behaviour

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Edges, not cells | S | What lights up is the grid's edges between crossings | — | measured (frames) |
| Clustered by noise | S | Lit edges group into connected patches | — | estimated |
| Stepped time | S | Changes happen in hard steps, not fades | — | measured (10 fps frames) |

### Layout

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Grid | S | Square grid over the whole sheet | pitch ~67.5 px (16 columns × 20 rows) | measured (counted) |
| Dotted ruling | F | Unlit edges shown as small yellow dots | dot ~3 px, ~10 px apart | estimated |
| Beads | F | Lit edges as chains of ~7 beads per edge | bead ~8 px, ~10 px apart | estimated |

### Motion

- **What drives what:** time drives the edge noise (stepped) and a global colour cycle.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Edge switching | F | Hard on and off | ~10–12 steps a second | estimated |
| Colour cycle | F | Slow wave through the palette | ~3–5 s | estimated |

### Material

- **Depth:** flat.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Ground | F | Saturated orange | #fe7a19 | measured (sampled) |
| Ruling dots | F | Warm yellow | ~#ffd23a | estimated |
| Lit beads | F | White, with dark centres on the square beads | #ffffff, centres ~#3a1a10 | estimated |
| Cycle colours | F | Blue, magenta, red, olive | ~#5a4ad8, ~#d02a9a, ~#d83a3a, ~#8a8a3a | estimated |

### Drawn with

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Beads along lines | S | Edges drawn as rows of small rings or squares | — | measured (frames) |

**How the marks move.**

| Phase | What the marks do | Values | How known |
|---|---|---|---|
| Switch on | An edge's beads appear together | one step | estimated |
| Recolour | Beads take the cycle's current colour | global | estimated |
| Switch off | Beads go, the dotted ruling remains | one step | estimated |

### Sound
No audio track.

## How it's built

| Part | Library or technique | How sure | What gave it away |
|---|---|---|---|
| Grid, beads and switching | **Custom: Canvas 2D.** For each grid edge, sample noise at its midpoint and a stepped time; lit if above threshold; draw beads along it in the current cycle colour; otherwise draw the dotted ruling | strong | Same family as our noise-on-a-grid canvases (ASCII Field) |
| Not this | Paper shaders `NeuroNoise` | — | Libraries tried it as the nearest stock match: "not a match; needs custom GLSL" |
| Semantics and focus | None: a video piece | | |
| Where state lives | A seed and the time | | |

**Sent to the Libraries thread:** nothing needed.

## What a remix keeps and changes

- **Keeps (structure):** a square grid whose edges, not cells, are lit by a noise field into clusters, drawn as beads, switching in hard steps, with a global colour cycle.
- **Changes (feel):** the ground and bead colours, bead shapes, grid pitch, switching rate, cycle length.

## What we made from it

*(Empty until something is made.)*
