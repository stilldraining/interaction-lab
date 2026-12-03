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
status: Making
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

### 2026-12-03: second study (Making's own table, before any code)

The main thread pulled the first replica back for a second round. This table comes from the clip at its true 60 fps: it has no repeated frames, 720 frames over 12 s, checked by differencing every frame against the next. I worked from:
- a 4 fps overview of the whole clip;
- 30 fps contact sheets of a flap (frames 15–61) and two clicks (278–350, 470–566);
- 3× crops of the body, the right forewing tip and the left forewing;
- per-frame measurements: the right wingtip's x and the wing brightness on every frame, the antenna tips every 12 frames, and pixel profiles across the cells.

Sizes are in the clip's px (1080 frame). Frame n is at (n−1)/60 s.

**Event map (measured):**
- **Flaps:** the deepest fold is at frames 39, 109, 181, 253 and 685. Each fold takes ~26 frames (0.43 s) and each opening ~22 (0.37 s). The first four come ~1.2 s apart, then there's a pause of ~7 s (no flap from 277 to 661) while the clicks happen.
- **Clicks:** at ~284 on the left hindwing (scan half), ~390 near the body, and ~482 on the right hindwing (rendered half).
- **Pointer:** it rests on the body (LOCK) at the start, then moves out right (TARGET, ~1.7 s), back over the body, left over the scan half (~4 s), and around both halves during the clicks.

| Element | Rest (frame 1) | Pointer moving | Click wave on the scan half | Click wave on the rendered half | After the wave | Flap fold (to ~26 frames) | Flap open (~22 frames) |
|---|---|---|---|---|---|---|---|
| Stage | #010101, with a very faint square grid (~96 px pitch, lines ~#0a0a0a). Measured | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged |
| Butterfly position | Body column at x ≈ 540, antenna tips at (485, 384) and (595, 385). Rendered half x ≈ 540–893, y 348–824; scan half x ≈ 198–540, y 358–823. Measured | **The antennae sway, and the butterfly with them.** Over the clip the tips' midpoint moves x ≈ 515–590 and y ≈ 365–397, apparently leaning toward the pointer. Measured (tips), estimated (cause) | unchanged | unchanged | unchanged | see the flap columns | — |
| Rendered cells (right half) | Glowing vertical pills on a 7 px × 9.5 px grid. Each is a bright core 2 px wide and ~7 px tall, inside a dim block ~5 px wide (blue ~45 against a core of 190–255), so the wing reads as a soft glowing mesh, not hard bars. Blue #3a5cf0-ish at the body, through violet, to pink at the rim. Brightness varies cell to cell, with pink cells scattered inside the blue. The rim cells fade out, a feathered edge. Measured (pitch, profile), estimated (palette) | unchanged | unchanged | **a broad lavender-white band** (~60 px wide) sweeps through; the cells inside it turn near-white lavender, then return over ~0.3 s. Measured (frames) | blue again; a few small pink rings ("pings") blink on the cells | **the wing folds in 3D**: its width shrinks about the body, the wingtip x going 893 → ~699 (fold depth ~45%). The forewing tip stays high, so it reads as a rotation about the body's axis, not a plain squeeze. **The whole wing brightens toward lavender-white** as it turns (mean brightness 113 → 142). Measured | opens back, dimming to blue; sometimes it opens a little wider than at rest (tip x up to 957 after the second flap). Measured |
| Scan cells (left half) | Dim green pill outlines (#005736-ish), the same pitch as the rendered half, in eroded patches: dense near the veins, missing elsewhere. Measured (colour), estimated (pattern) | unchanged | **a ring wave**: a thick band, pink at the outer edge (#ff6ac0-ish) and cyan-teal inside, with a dark gap inside it. It isn't a full circle; arcs break up where there are no cells. It grows ~13 px a frame (~800 px/s), reaching the body ~21 frames after the click. Measured (frames, speed) | — | **a teal flood**: the outer parts of the forewing and hindwing stay lit cyan-teal (#40e8d0-ish, glowing), fading over ~1 s. Small teal rings blink on cells behind the wave. Measured (frames) | folds with its wing, mirrored. Measured | opens. Measured |
| Lit readings (scan) | Mint pills (#5ef0b0-ish), single or in runs of 2–3 along a row, flicker on and off across the scan half. Estimated (rate) | unchanged | swallowed by the wave | — | resume | move with the wing | — |
| Small rings ("pings") | Small rings 3–4 cells across blink on: teal on the scan half, pink on the rendered half (often near the forewing tip and the right hindwing's tracked point). Measured (frames), estimated (rate) | unchanged | many more, left behind the wave | — | fade | — | — |
| Body | A column of bright blue pills (2–3 cells wide), brightest along the middle, from below the antennae (y ≈ 500) to y ≈ 690. Measured | moves with the antennae | the wave passes through it | the band crosses it | — | stays; the wings fold toward it | — |
| Antennae | Two thin pale lavender curves (~1.5 px, #c8c8f0-ish) from the head, bowing outward, with small teardrop tips. Measured | **sway** (see Butterfly position) | unchanged | unchanged | unchanged | stay | — |
| HUD box | A teal rectangle (~52 × 37 px, ~1.5 px line, #5ee0c8-ish) centred on the pointer, with short ticks (~8 px) out of its left and right sides at mid-height. A cross of the tracking lines meets at its centre. Measured | follows the pointer closely (it sits under the cursor tip in every sheet). Measured | unchanged | unchanged | unchanged | unchanged | unchanged |
| HUD label | LOCK on the body, TARGET elsewhere, in a small dark box with a thin grey border, ~8 px right of the box's top right. Measured | switches LOCK/TARGET. Measured | unchanged | unchanged | unchanged | unchanged | unchanged |
| Tracked points | 25 small hollow squares (~13 px, pale grey, 1 px), most on the wings' edges and veins, ~12 on each half. Measured | move with the wings | unchanged | unchanged | unchanged | **ride the fold**, their labels' numbers changing live. Measured | — |
| Tracking lines | Thin (1 px) pale grey lines from every point to the HUD box's centre, ~40% opacity. Some reach out past the points, beyond the wing. Measured | stretch to the pointer. Measured | unchanged | unchanged | unchanged | move with the points | — |
| Point labels | `X 866 Y 359` style beside some points (~8 of 25), small mono caps, pale grey, wide tracking. Measured | numbers update with the points. Measured | unchanged | unchanged | unchanged | update every frame | — |
| Region boxes | HINDWING L and HINDWING R: hairline boxes round each hindwing, each with a boxed label tab on its top edge. Measured | unchanged | unchanged | unchanged | unchanged | **stay put**, so the folded wing pulls away from its box. Measured | — |
| Corner label | TRACKING 25 POINTS, top left (box at x 65–248, y 108–128), small boxed mono caps. Measured | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged |
| Glow | A soft bloom on every bright cell, so the wing glows. Measured (profile) | — | the wave glows | the band glows | the teal flood glows | — | — |
| Type | Thin, wide-tracked mono caps (~12 px). Lighter and wider than a code mono. Measured | — | — | — | — | — | — |

**Differences from my first build that this table shows (before any fix):**
1. **The butterfly is in the wrong place.** Mine sits ~60 px right and ~20 px lower than the clip's at rest. Round 1 traced its outline from a frame where the butterfly had swayed.
2. **The cells are hard bars.** The clip's are soft glowing pills inside dim blocks, with bloom, so the wing reads as a dense glowing mesh. Mine look like thin, separate lines.
3. **No sway.** The clip's antennae and body lean continually, apparently toward the pointer.
4. **The flap is a squeeze.** The clip's is a 3D turn about the body that lightens the wing toward white, and the flaps come in bursts ~1.2 s apart, not on a 3–4 s timer.
5. **The waves are too slow and too simple.** The clip's run ~800 px/s, not ~500. On the scan half the ring has a pink edge, cyan inside and a dark gap, and leaves a **teal flood** that lingers ~1 s. On the rendered half it's a broad lavender-white band.
6. **Small ring pings** blink on both halves all the time; mine has none.
7. **The HUD box** is ~52 × 37 with side ticks, and its label has its own dark box. The type is thinner and wider-tracked than mine.
8. **The scan half** is pill outlines on the same pitch as the rendered half, not small round dots.

### 2026-12-03: the blind table, and the merged list

A fresh subagent watched only the clip: no analysis and no table. It measured the clip frame by frame, tracking the cursor, the wingtips, the antenna tips and the cell colours. Its table is at the end of this entry, as written.

**What it found that my table missed or got wrong** (each checked against the frames before it was accepted):

| # | The frames show | The analysis said | My table | Checked |
|---|---|---|---|---|
| 1 | **LOCK only when there's no pointer.** With the pointer resting on the body (f373–f391) the label still reads TARGET; the box jumps between the body and the pointer in one frame, with no easing | LOCK over the body | LOCK over the body | yes, f373–391, f95/96, f603/604 |
| 2 | **The hindwing boxes track the hindwings**: they move with the butterfly and shrink with the fold (f38: the left box 410–521) | "Hairline boxes round each hindwing" | "stay put" (wrong) | yes, f38 and f145 |
| 3 | **Pings sit on tracked points**: the point's box turns teal and grows to ~22–26 px, then a rounded-square ring of cyan cells grows from ~15 to ~45 px and dims, ~25–30 frames, 1–3 at a time | "after-pulses behind the wave" | small rings on random cells | yes, f1 (375,628) and (812,683) |
| 4 | **The wave's wake goes dark**: just behind the band the scan's cells go nearly black and the rendered cells drop to ~65%, for ~10 frames, then recover | not mentioned | "a dark gap" on the scan only | yes, f296–304 |
| 5 | **The wave starts as a filled disc** (r ≈ 30–40 px, pink-white with a cyan rim) on the press frame; across the ring: a cyan front, a pink-white core, a violet or teal back | "pink outside, cyan inside" | partly | yes, f284–286 |
| 6 | **The flaps stop while clicking.** Flaps start ~70 frames apart (f12, 84, 153, 215); none from f278 to f656; the next comes ~80 frames after the last wave ends | "on a slow timer (every 3–4 s)" | "bursts of four, then a 7 s rest" | yes: every gap fits "every ~1.15 s, paused while a wave runs and ~1.35 s after" |
| 7 | **The butterfly bobs ±5 px** vertically with the flap rhythm | not mentioned | missing | yes, antenna tips f20–f92 |
| 8 | **The drift toward the pointer** is ~0.1–0.13 × the pointer's offset, lagging with a time constant of ~22 frames, gliding back (half-life ~15 frames) when the pointer leaves | not mentioned | "the antennae sway" (I corrected it to a drift by measuring before this table came in) | yes |
| 9 | **The fold lifts the wing**: the forewing tip rises ~28 px and the bottom ~19 px as it narrows; the dark navy cells near the body light up blue | "scale x down to ~0.4" | "the tip stays high" (wrong) | yes, f12–f38 |
| 10 | **The 25th point is at (375, 628)**, the one pinging at f1 | — | I guessed (517, 516) | yes |
| 11 | **Odd and even columns differ** in blue, but that's the video's chroma subsampling (2 px blocks against a 7 px pitch), not the design | — | I'd put it in (dull columns) | agreed: removed |
| 12 | **Text brightness by element**: LOCK/TARGET brightest (#ceceda), then the coordinates (#b5b3bd), the region labels (#a9a7bb), the corner label dimmest (#83818b). The grid is #0d0d0d at x, y = 0, 96 … 1056 | partly | one grey | sampled |
| 13 | **The box** is 53 × 35.5 with 7 px ticks; its label box sits at +34.5, −32.5 from the box's centre, with an opaque black fill. The lines meet ~2 px up-left of the arrow's tip | "~25 px square" | close | measured |
| 14 | **The pointer is the system arrow**, not a crosshair | — | — | yes |
| 15 | The scan's sparkles switch on and off **hard**, for 4–8 frames | "flicker" | "flicker" | yes, f520–526 |

**Where it disagreed with my measurements, and what I kept:**
- **Row pitch.** It says 9.40 px; mine said 9.5. Fitting the cores' rows over the whole wing height on two frames gives 9.45 (rows at y = 330.8 + 9.45j). I kept 9.45.
- **Wave speed.** It says 6.5–6.8 px a frame (~400 px/s). My table said ~13 px a frame, which was by eye; the median radius of the pink cells, measured frame by frame, gives ~410 px/s. I kept 410.

**The merged list of what to change** (round 1 against both tables):
1. **Position and shape:** the body at x ≈ 539, not 595. The wing's cells are taken from the clip's rest frame on its own grid (7 × 9.45 px, cores at x = 7k + 3.5).
2. **Cells:** a 2 × 7 px bright core in a dim block that touches its neighbours along the row, with a soft glow. Colours: blue at the body, periwinkle, violet, magenta-pink at the outer rim, dim purple at the very edge; a dark navy zone near the body. The scan: soft dark-green split blocks with ~20% holes, and mint sparkles switching hard.
3. **The flap:** a 3D turn about the body (~45% of the width at full fold), cosine-eased 26 + 26 frames; the wing lifts and lightens to lavender-white. Every ~1.15 s, paused while a wave runs and for ~1.35 s after.
4. **Drift and bob:** the butterfly drifts ~0.12 × toward the pointer (lag ~0.37 s) and bobs ±5 px with the flaps.
5. **The wave:** from a ~35 px disc at ~410 px/s, only inside the outline. Across the ring: a cyan front, a pink-white core, a violet or teal back, then a dark wake (black on the scan, ~65% on the rendered half) for ~10 frames.
6. **Pings on tracked points:** a teal, enlarged box and a growing ring of cyan cells, 25–30 frames, 1–3 at a time.
7. **HUD:** LOCK only with no pointer; the box sits on the pointer with no easing; the hindwing boxes track and squeeze with the hindwings; the text greys by element; the 25th point is at (375, 628).
8. **Pointer:** the system arrow, not a crosshair.

*The blind table itself (event map, element-by-moment table, must-get-right and easy-to-miss lists) is still to be appended here as written. It is in the Making session's transcript (2026-12-03).*
