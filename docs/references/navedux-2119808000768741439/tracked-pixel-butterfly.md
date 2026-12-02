---
concept: Tracked pixel butterfly
post: navedux-2119808000768741439
author: "@Navedux"
what_it_is: A butterfly built from glowing grid cells, half rendered and half wireframe, tracked by a HUD that locks onto the pointer and ripples colour across the wings on click.
kind: Generative
drawn_with: [Pixels, Dots, Vector]
material: [Glow, Gradient]
motion_feel: [Smooth, Springy]
libraries: [Motion]
status: In review
made: [https://claude.ai/artifact/LGgRNM4gwnohYFzCH4QDev]
analysed: 2026-12-02
---

# Tracked pixel butterfly

> A butterfly built from glowing grid cells, half rendered and half wireframe, tracked by a HUD that locks onto the pointer and ripples colour across the wings on click.

**What it's like to watch:** a specimen under a machine's gaze. The right half of the butterfly glows blue to violet to pink like a real wing; the left half is its scan, dark green dots with mint readings flickering. A targeting HUD draws lines from 25 tracked points on the wings to wherever you point, reading out coordinates, and snaps to "LOCK" over the body. Click and a ring of pink and cyan rolls out across the wings like a shockwave; now and then the wings fold and open.

**Frames:** `reference/x-navedux-2119808000768741439/` (`states/`, `transitions/`, `overview.png`) (local only)

**Scale:** 1080×1080, the butterfly ~760×520 in the middle. As a page piece, the working size is video px × 0.5, so the stage is 540×540 and the butterfly 380×260. Every size below is at that scale.

## What makes it good

**Two readings of one creature, joined by the machine's attention.** The beautiful half and the data half sit side by side, and the HUD's lines tie both to your pointer. It feels like the system is looking where you look. The click ripple makes you part of it.

## What happens

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | Idle | Butterfly at rest; the HUD box sits on the body reading LOCK, with lines from all tracked points to it | holds | measured (frames) |
| 2 | → pointer leaves the body | The box follows the pointer and reads TARGET; the lines from the 25 points stretch to it; coordinate labels update live | follows with a short lag | measured (frames), lag estimated |
| 3 | → pointer back on the body | Box snaps to the body, reads LOCK | ~0.1 s | estimated |
| 4 | → click on a wing | A ring wave starts at the click: a band of lit cells, pink outside and cyan inside on the wireframe half, pale lavender on the rendered half | starts at once | measured (10 fps frames) |
| 5 | → wave crosses | The ring expands through both wings, about 100 px per 0.1 s, fading past the far tip | ~0.8 s | measured (10 fps frames) |
| 6 | → after-pulses | Small rings blink on a few cells of the wireframe half behind the wave | ~0.3 s | measured (frames) |
| 7 | Wing flap | Both halves fold towards the body (foreshortened, as if seen in 3D), then open | ~0.4 s per beat; seen around 0.4, 1.7, 8.5 and 11.4 s | measured (4 fps overview), timing estimated |

**Always moving or following the pointer.**

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| HUD box and lines | Follow the pointer | slight lag (spring) | estimated |
| Coordinate labels | Track their points as the wings move, numbers updating | live | measured (frames) |
| Wireframe readings | Mint bars light and fade on random cells in the left half | constant flicker | estimated |
| Wing gradient | A soft lighter band slides across the rendered wing | slow | estimated |

**Not shown in the clip.**

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| What starts a flap | A flap on a slow idle timer (every 3–4 s), and on a click on the body | The clip shows flaps without an obvious cause |
| Pointer leaves the stage | The box eases back to the body and reads LOCK | Idle state reads LOCK |
| Touch | Tap = click ripple; the box jumps to the tap | No hover on touch |
| Reduced motion | No flap or wave; the HUD still follows | Standard practice |

## Properties

### Content

| Where | Exact content | Stand-in (brands only) |
|---|---|---|
| Top left, in a hairline box | TRACKING 25 POINTS | |
| HUD box label | LOCK (pointer on the body) / TARGET (elsewhere) | |
| Region boxes | HINDWING L, HINDWING R | |
| Point labels | `X 317 Y 476` format: X and Y in stage pixels (of the 1080 frame) | |

### Source assets

| Asset | What it is | How it maps to what you see | How known |
|---|---|---|---|
| Butterfly silhouette | A symmetrical butterfly outline: large rounded forewings, smaller hindwings, a narrow body, two curved antennae with teardrop tips | Sampled onto a cell grid; cells inside are drawn | measured (frames) |
| Tracked points | 25 points on the wings | Each gets a small square marker; some get coordinate labels | measured (counted label says 25) |

### Behaviour

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Pointer tracking | S | HUD lines join tracked points to the pointer | 25 points | measured |
| Lock on the body | S | Over the body the HUD locks instead of targeting | label LOCK | measured |
| Click ripple | S | A click sends a ring wave across the wings from that point | — | measured |
| Flap | F | The wings fold and open now and then | — | measured |

### Layout

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Butterfly | S | Centred, wings spread | ~380×260 | measured × 0.5 |
| Cell grid | S | Fine grid over the wings, its cells taller than wide | 7 px columns × 9.5 px rows at the clip's size (3.5 × 4.75 at the working size) | measured (by Making, counting runs along a row and a column) |
| Halves | S | Right half rendered, left half wireframe, split at the body | — | measured |
| Region boxes | F | Hairline boxes round each hindwing with a label tab on top | — | measured |
| HUD box | F | Square ~25 px with a label tab to its right | — | estimated |
| Background grid | F | Very faint square grid over the whole stage | ~48 px pitch | estimated |
| Corner label | F | Top-left, small boxed mono caps | — | measured |

### Motion

- **What drives what:** the pointer drives the HUD (box position, lines, LOCK/TARGET); clicks spawn waves (each with its own radius over time); a flap value (0 open → 1 folded) drives the wings' horizontal scale about the body.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| HUD follow | F | Close behind the pointer, no overshoot | Motion spring, `visualDuration: 0.15, bounce: 0` | estimated |
| Ripple | F | Constant speed, band ~3 cells wide, fading with distance | ~500 px/s, ~0.8 s | measured (frames) |
| Flap | F | Quick fold, slower open | fold ~0.15 s, open ~0.25 s; the far wingtips foreshorten the most (scaleX down to ~0.4) | estimated |

### Material

- **Depth:** flat cells that glow; no shadows.
- **Gradients as stops:** rendered wing, from the body out: blue ~#3a5cf0 → violet ~#7a4ae0 → pink ~#e060c0 at the scalloped edge; a lighter lavender band rides on top during the ripple.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Stage | F | Black | #010101 | measured (sampled) |
| Rendered cells | F | Glowing vertical pills, blue to violet to pink outwards | gradient above | estimated |
| Wireframe cells | F | Dark green dots, with mint bars lighting up | dots ~#1a3a2a; lit ~#5ef0b0 | estimated |
| Body | F | A column of brighter blue cells | ~#5a78ff | estimated |
| Antennae | F | Thin pale lavender curves with teardrop tips | ~1 px, ~#c8c8f0 | estimated |
| HUD | F | Thin pale grey lines and boxes; the active box teal | lines ~#9a9aa8 at ~40%; box ~#5ee0c8 | estimated |
| Text | F | Small mono caps, pale grey, wide tracking | ~6 px, ~#c8c8d0 | estimated |
| Ripple band | F | Pink outer edge, cyan inner; lavender-white on the rendered half | ~#ff6ac0, ~#40e8d0, ~#d8c8ff | estimated |

### Drawn with

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Two cell styles | S | Rendered half: short vertical pills; wireframe half: round dots on the same columns | pills ~3 × 7 px at the clip's size (1.5 × 3.5 at the working size); dots ~3 px at the working size | measured (pills by Making), estimated (dots) |
| HUD vectors | S | Lines, boxes and labels over the cells | — | measured |

**How the marks move.**

| Phase | What the marks do | Values | How known |
|---|---|---|---|
| Idle | Wireframe cells flicker mint; rendered cells hold | — | estimated |
| Wave | Cells inside the ring band take the wave colours, then return | band ~3 cells, ~0.15 s per cell | estimated |
| Flap | All cells move with their wing's scale | — | measured |

### Sound
No audio track.

## How it's built

| Part | Library or technique | How sure | What gave it away |
|---|---|---|---|
| Butterfly cells, halves and ripple | **Custom: Canvas 2D** sampling a butterfly mask onto a 7 × 9.5 px grid (clip size). Per cell: inside the mask? which half? colour by distance from the body; ripple = cells whose distance from a click point is within a moving band; flap = scale x about the body before sampling. No shader needed: a few thousand flat cells with no per-pixel effect | confirmed | Made this way and matched (see "What we made from it"). The post says "mostly webgl", but Canvas 2D gives the same look |
| HUD overlay | **Motion** on an SVG layer: the box springs after the pointer; lines and labels recomputed each frame | strong | Plain lines and boxes over the canvas |
| Palette and HUD style | **illos.dev** "Shader" theme as a reference for the look | guess | Named in the post; our catalogue knows illos as spot illustrations, not a renderer, so it's a style source only |
| Semantics and focus | Decorative (`aria-hidden`); a pointer toy | | |
| Where state lives | Local: pointer, active ripples, flap value | | |

**Sent to the Libraries thread:** nothing needed. illos.dev is already in the catalogue.

## What a remix keeps and changes

- **Keeps (structure):** a creature built from grid cells, split into a rendered half and a data half; a tracking HUD tying many points on it to the pointer, locking on the body; a click ripple through the cells; an occasional fold-and-open.
- **Changes (feel):** the creature, the palettes of both halves, the cell shapes, the HUD style and texts, the ripple colours and speed, the flap timing.

## What we made from it

### 2026-12-02: replica, https://claude.ai/artifact/LGgRNM4gwnohYFzCH4QDev

Built at `app/tracked-butterfly/` and `components/tracked-butterfly/`, laid out in the clip's own 1080 px and scaled to fit. Checked against the clip at that size, with the pointer placed where the clip's cursor is.

- **Matched:**
  - **Position and size:** the outline is traced from the clip's extents row by row, so the body column (x 595) and the wingtip (x ~950) fall where the clip's do.
  - **The cell grid:** 7 px columns and ~9.5 px rows, measured by counting runs along a row and a column. The rendered pills are ~3 × 7 px and the scan's dots sit on the same columns.
  - **The rendered half:** blue at the body, through violet, to pink at the rim. The cells' brightness is scattered and there's a soft glow. The body is a column of blue pills with bright highlights.
  - **The scan half:** eroded patches of dim dots, with mint readings flickering on.
  - **The HUD:** 25 tracked points with boxes and lines to the pointer, coordinate labels in the clip's pixels, TARGET away from the body and LOCK over it. Also the hindwing boxes and the corner label.
  - **Ripples:** pink outside and cyan inside on the scan, lavender on the rendered half, at ~500 px/s.
  - **The flap:** the wings fold towards the body and open.
- **Changed from the recipe:** Canvas 2D, not WebGL. With a few thousand flat cells and no per-pixel effect, Canvas 2D gets the same look, needs no shader, and exports as plainly as the toast stack and terrain. So this didn't test the export step on shader work after all; the toast stack's ring remains the shader proof.
- **Corrected from the analysis:** the grid isn't a square ~6 px (scaled). It's 7 × 9.5 px at the clip's size, and the pills are ~3 × 7.
- **Fell short, still different:**
  - **The outline is approximate.** Mine is a little blockier. The clip's has a softer, feathered rim (cells fade out rather than stop), and its forewing tip is narrower.
  - **The scan's eroded patches** are noise. The clip's look more like a dissolve along the wing's veins.
  - **The flap's foreshortening** is a plain squeeze of the wings' width about the body. The clip's looks more 3D: the tips shrink most.
  - **HUD lines go from every point** to the box. In the clip a few points have no line.
  - **Not checked:** touch, the artifact viewer itself, phones.
- **Learned about libraries:** none used.
