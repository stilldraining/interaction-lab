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
thread: local_577f87b4-14f1-41b4-be38-668c2124b2b3
slot: none
made: [https://claude.ai/artifact/LGgRNM4gwnohYFzCH4QDev, https://claude.ai/artifact/7MCrK9Z4eGyYuFoFnwCmUX, https://claude.ai/artifact/Rezog9u7f8VVNjbx1xvWp4]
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
### Round 3 (2026-12-04): the user's four points, re-measured

Measured on the clip's 60 fps frames (scripts in the thread's scratchpad, to go into `tools/tracked-butterfly/`):

1. **Why ours skips and the clip glides.** The clip re-rasterises onto a fixed grid too, but each cell's colour changes gradually as the butterfly moves (during the glide back, f604–656, cells change a few levels a frame), so the colours are sampled from a smoothly moving image. Ours looked each cell up by nearest neighbour, so the whole pattern jumped a full cell (7 px) at once every few frames. Frame rate wasn't the cause: one draw takes ~3 ms headless. **Measured.**
2. **The grid's rows are 9.40 px apart, not 9.45.** Fitting all 51 row centres on f2 and f70 gives y = 351.41 + 9.3986 i (±0.4 px, the clip rounding each row to whole pixels); the blind table's 9.40 was right. At 9.45 our rows drifted ~1.5 px out of phase across the wing. **Measured.**
3. **The cell isn't a flat block.** The clip's average cell (hindwing interior, f2) is a 2 px core ~7 px tall with a glow that falls off on every side: across a row 0.32, 0.37, 0.55 of the core, then the core, then 0.54, 0.37; down a column the glow fades through the gap rows (0.07 at the gap's middle). Ours was a flat block at 0.36 with hard top and bottom edges, so rows read as continuous bands: the "lower resolution" the user saw. The scan's cells are the same shape, dim (core ~45). **Measured.**
4. **The hindwing at rest:** the clip's outline is rounded, with a faint halo of dim cells outside it, and pink only on scattered rim cells; ours had hard row ends and bright pink-white bars along the bottom rows. **Measured (frames).**
5. **The scan's mint sparkles travel outward.** For a cell that lights, the cell it most often lights next is the one beside it away from the body (three frames later: 1767 one column out, 1357 two out, 285 one column in). They move ~0.47 columns a frame (~3.3 px a frame, ~200 px/s), straight out on the forewing and out and down on the hindwing, so radially from about the body's middle. Streaks are born and die anywhere on the wing; each cell stays lit 1–6 frames; ~91 cells are lit in an average frame. **Measured** (f1–11, 64–83, 137–152, 208–214, 610–656: no flap, no wave).
6. **The body changes a wave that crosses it.** Wave 1 (clicked on the scan): the body flares (brightness 136 → 239 at f309), then drops below rest (~105, f321–325) and recovers by ~f335. On the far side the band starts at the body when the ring reaches it (~f308) and runs out as a **straight** front parallel to the body (at f318 its x is 572–606 on every row from y 474 to 774; a circle from the click would bow ~70 px), moving ~6.2 px a frame. Wave 3 (clicked on the rendered wing) does the same into the scan: a straight pink line with cyan behind. Wave 2, clicked on the body, stays circular. **Measured.**
7. **The wave's bands are narrower and less bright than ours.** On the rendered half the band is violet-lavender with a few white cells, not a wide pink-white swath; on the scan half the wave lights the scan's own cells and leaves its gaps mostly dark, not a solid flood. **Measured (frames).**
8. **The scan's sparkles are bright mint:** lit cells average (109, 192, 163), the brightest tenth (156, 244, 213). **Measured.**

**Built in round 3** (each checked against the clip with the tools in `tools/tracked-butterfly/`):
- **A new renderer.** The cells are drawn pixel by pixel: each pixel is its cell's colour times the clip's measured cell shape (`wing-cells.ts`, from `tools/tracked-butterfly/cells.mjs`). Every cell's colour is re-sampled from the clip on the corrected grid (rendered half from f2; the scan from f1–11 without its sparkles; cells under pings and the HUD's opaque tabs filled from their neighbours). Each frame every screen cell samples those colours bilinearly at the point of the wing it shows, so colours and edges glide; the wing's edge cells now fade over 4–5 frames as it moves, as the clip's do (round 2's switched in one). One frame costs ~3 ms.
- **Sparkles** are mint dashes running out from the body along lanes at 200 px/s, lighting the scan's own cells. Against the clip on the same frames: the next cell lit is most often the next one out, but the clip's outward bias is stronger (6× against our ~2.8×) and ours are born and die more often (63% of lit cells newly lit, against 45%). Their share is set so ~92 are lit a frame, as in the clip; dash length, spacing and span are estimated.
- **The body stops a crossing wave:** far side starts at the body as a straight front at 0.8 strength (0.9 on the scan); the body flares to ~1.75× its own colours then drops to 0.77× and recovers. Measured body brightness over wave 1: ours 128 → 230 → ~112 → 145 (f300–330), the clip's 136 → 239 → 105 → 147.
- **Wave bands** re-coloured lavender-violet and widened; bloom cut to 0.04 (rendered) and 0.06 (scan); the scan's gaps light at 30% (was all of them). Lit cells, mean core and glow now sit within the clip's range on waves 1–3 (e.g. wave 2 at f405: ours 383 cells, (180, 163, 227), glow 81; the clip 441, (178, 154, 219), glow 78).
- `wing-mask.ts` (round 2's nearest-cell mask) is retired; `scripts/butterfly-mask.mjs` no longer feeds the piece.
- **Colours corrected to the browser's decode (2026-12-04, Main's urgent lesson).** The 60 fps frames were re-extracted with `frames:ref` (BT.709, tv range; `f60/frames.json` has `colour`), the old ones deleted, and every cell re-sampled. The config's other colours (measured or tuned on the old frames) were converted with the exact BT.601 → BT.709 mapping, checked on the cells sampled both ways (mean gap 5.8 levels before, 3.5 after; the rest is the old decode's clipping). Every colour this record lists as measured before this date is the old frames' reading. Re-checked on the new frames: wave bands on both halves and the sparkles' mint (ours (102, 182, 163), the clip (103, 185, 164)).

**Round 3 verdict log**
- Check 1 (2026-12-04): 4 must-fix.
  1. **Following the pointer still lurched** (6–10 px jumps every ~4 frames). Cause found: the flap's width curve was eased per 4-frame segment, stopping the fold at every measured point; round 2 had it too, and it's likely what the user felt as "skipping". Now one monotone cubic through the same points. The drift's strength was refitted on the way: a·d + b·d² (it grows with the pointer's distance), fitted to the clip's three resting positions; round 2's 0.13 × d went ~10 px too far toward a near pointer.
  2. **The band past the body was a flat straight wipe.** Its front is now a circle from the body squashed to 0.6 of its height, so it bows like the clip's (~3 cells behind at the top rows). Check 1 also said the clip's band is only 4–5 columns wide; measured row by row it is 8–9 cells (f326, f334), so the width was kept (a narrowing tried in between was undone).
  3. **The flap after the glide came ~15 frames early:** the body-crossing change had shortened the flaps' pause. The pause is measured from the full circle again; deepest folds now 38, 108, 182, 255, 683 (clip 37, 107, 180, 253, 685).
  4. **The scan ring lost its pink middle:** a pink-white line now runs just inside its front all the way.
  Also: the body's flare climbs over ~6 frames and adds light (its side columns light too); the gap rows between cells halved (they measured twice the clip's, a smear from averaging).
- Check 2 (2026-12-04): no must-fix. Check 1's items 2–4 fixed; item 1's lurch gone (no 4-frame cadence left in the readout), its remainder moved to "worth a look".
- **Still different (worth a look, no must-fix open):** the drift eases about twice as fast as the clip's and reaches ~15% less far (antennae: 63% of the travel in ~8 frames against ~16; f200 562 against 588), and the glide back starts faster (2.7–4.6 px a frame at f604–607 against ~2); wave 1's far band starts against the body and runs whiter at f312–322 (f316 mean (175, 162, 215) against (132, 133, 204)); the body flare's onset is abrupt (164 → 218 over f298–303, the clip 166 → 236 over f298–310); holes in wave 1's near ring on the scan (f296–311); wave 2's disc lingers (filled at f385–388, the clip's a ring by f388); the scan's ping rings square and brighter; slight haze in the gaps between rows. Frame-only: the flap's onset at f159, a 21 px quantised wingtip step at f47, the clip's ~8 px creep over f1–95, sparkle runs bunching at 5–6 frames, wave 3 reaching the scan 2–3 frames late.

### Round 2 (2026-12-04): published as it stands

Round 2 was built to the study above (the clip's frames at 60 fps, the blind table and the merged list), then checked by four side-by-side reviews. Each found differences, and each round of fixes was measured on the clip's frames before the next review. Then, per Main's note, it was published as it stands with no further checks.

**Verdict log**
- Review 1 (2026-12-03): not good enough. 12 differences: the fold stayed blue, the scan's waves were flat stripes, the cells were hazy (they sat half a pixel off the clip's grid), the right-wing pings were the wrong shape, and more.
- Review 2: not good enough. The waves popped on too big and blocky, there were no white highlights, the fold had no glints, and the scan was too sparse.
- Review 3: not good enough. The scan ring's pink was too weak, the rendered band was too pink, the clip's small flap when the pointer leaves was missing, the scan's lines ran on past their points, and the scan was too bright.
- Review 4: not good enough. Seven things visible at normal speed (below); fixed afterwards, not re-checked.
- Reviews 2–4 contradicted earlier ones three times (wave start size, scan brightness, fold whiteness, the upstroke's speed). Each was settled by measuring the clip's frames and set between the two.
- **User, round 2 (2026-12-04): not good enough** (handed over with 7 known issues). The user's words, exactly:
  > The butterfly does not feel as fluid as the reference. When I drag my mouse around it and the butterfly moves on the canvas, it is skipping and not smooth, as if the butterfly has a low frame rate. In the reference the movement of the butterfly when you move your mouse over it is fluid and smooth.
  >
  > The left wing of the butterfly: the resting animation of the bright green rectangles appearing is not the same as the reference. In the reference, these bright green rectangles appear and travel to the outer edge of the wings in a fluid pattern. Ours, the bright green rectangles appear randomly.
  >
  > The right wing, specifically the bottom part but also the top: the resting pattern does not match the reference. It is a good first attempt but this still needs some work for it to be slightly higher fidelity than the reference. It also feels a little bit lower resolution than the reference for whatever reason.
  >
  > Also when you click one of the wings and the pulse travels from the left wing to the right wing or vice versa, when the pulse hits the body of the butterfly, it affects the pulse in the reference. On ours it doesn't affect the pulse.

**Still different (known issues, 7):** the last review found these visible at normal speed. Each was adjusted afterwards (4630ce2 and the commit after it), but not re-checked:
1. the extra tracking lines on the scan half ended in the wrong places (now drawn from unmarked points at the wing's edge);
2. the fold lit up early and greyer, and the hindwing barely paled (now lags ~5 frames and pales both wings);
3. wave 1's ring on the scan was thinner and patchier (widened);
4. a faint dark wake behind the band on the rendered wing (shortened, dimmed less);
5. click flashes pinker and shorter than the clip's pink-white (now pink-white for ~0.25 s, building over ~6 frames);
6. wave 3 lost its magenta core entering the scan (pink window moved with the accelerating front);
7. the scan half a little bright at rest (dimmed).

Frame-only: flaps 2–4 a few frames off, the drift ~8–10 px short, the antennae sway slightly less.

**Measured and built in round 2** (beyond the Handover's list): cells pixel-aligned to the clip's grid (cores on pixels 7k + 3 and 7k + 4); every rendered cell's colour sampled from the rest frame (`npm run butterfly:mask` now writes `colour` too); the flap's width curve with irregular gaps (deepest folds f38, 108, 182, 254, 685) and the pause ~1.5 s after a wave's front leaves the wing; a shallow flap when the pointer leaves; the hindwings narrowing less than the forewings; the wave's front at 60 + 370t + 20t² px, pink only in its first ~0.4 s on the scan; the drift at 0.13 × with a 22-frame lag.

**Lessons to send**
- Reviewers contradicted each other three times; measuring the clip settled each one (lesson 8 held). The near-white counts on shrunk sheets and at full size pointed opposite ways, because the clip's glow spreads over whole cells.
- A cell grid drawn half a pixel off doubles the haze: check one cell's pixels against the clip before tuning colours.
- A capture script that starts the piece's clock on the clip's frame 1 (and replays its pointer path) made every comparison frame-exact; `frames:piece` runs 0.8 s before its first frame.

### Handover (Making, 2026-12-03)

> **2026-12-04: In review, round 3, waiting for the user.** Round 3 published (https://claude.ai/artifact/Rezog9u7f8VVNjbx1xvWp4), checked in the viewer by Main; check 2 found no must-fix (see "Round 3 verdict log"). Everything below is history.
>
> **2026-12-04: Making, round 3, built, not yet checked.** The user said round 2 is not good enough (their words in the verdict log): the drift skips instead of gliding, the scan's mint sparkles should travel outward to the wing's edge, the rendered wing's resting pattern (hindwing most) and its apparent resolution, and the wave should be changed by the body as it crosses. All four are measured and built (see "Round 3" above). Next: export round 3, film it with `tools/tracked-butterfly/capture.mjs`, reviewer check 1 (rest, drift and glide, sparkles, flap, waves 1–3 crossing the body), publish.
>
> **2026-12-04 (earlier): In review, round 2, waiting for the user.** Round 2 published as it stands (https://claude.ai/artifact/7MCrK9Z4eGyYuFoFnwCmUX), checked in the viewer by Main, 7 known issues (see "Round 2" above). Everything below is history.

> **Superseded 2026-12-03 (Main, rollout step 0).** The state is: round 2 is built and went through four review gates after this Handover was written (2a54705, a613713, d62c463, 4630ce2 "gate 4 fixes"); it has not been exported. The thread was paused there. The next step is NOTES step 18: publish round 2 **as it stands** as a new artifact for the user's review (round 1 stays as it is); no more gates. Steps 1–11 below are done or dropped. This line and the new brief (`docs/briefs/piece.md`, once rewritten) beat everything below it in this Handover.

**Where the code lives:**
- `app/tracked-butterfly/page.tsx`.
- `components/tracked-butterfly/`:
  - `butterfly-config.ts`: grid, body, pose, flap, points, colours, wave and HUD values;
  - `tracked-butterfly.tsx`: one Canvas 2D draw loop, plus a blurred copy for the glow;
  - `wing-mask.ts`: generated by `npm run butterfly:mask` from the clip's rest frame;
  - `butterfly-fonts.css`: Geist Mono as "Fly Mono";
  - `piece.json`: still round 1's text.
- It uses `hash` from `components/green-dot-terrain/noise.ts`.
- The page is laid out in the clip's own 1080 px and scaled to fit, so captures use `--viewport 1080x1080 --scale 1`.

**State: round 2, part built, not gated, not exported as an artifact.**
- **Round 1** (https://claude.ai/artifact/LGgRNM4gwnohYFzCH4QDev) was pulled back by the main thread. It wasn't rejected by the user.
- **Round 2's study is done and committed:** my table, the blind table and the merged list of 8 changes, all above (705e652, 63cc25b).
- **The draft code is committed** after them (adcad63, WIP). It builds, lints and exports, and the probe passes (no WebGL).

**What the draft already has** (each checked against the clip as noted):
- **Wing shape:** sampled from the clip's rest frame onto its cell grid, using the old row pitch (y = 405 + 9.5j). The body is at x ≈ 539, where round 1 had 595.
- **Rendered cells:** a 2 × 7 core in a dim 7 × 7.5 block, with glow. The palette runs blue → periwinkle → violet → magenta at the outer rim only. The wing's mean colour is within ~10 levels of the clip's.
- **Scan cells:** soft split green blocks, with mint readings.
- **Drift toward the pointer:** 0.15 × the offset in x (up to 55 px), 0.06 × in y (up to 20 px), following at 2.2/s.
- **The flap:** a 3D turn about the body (wings held at 35°, +34° at full fold), 0.5 s to fold and 0.45 s to open on cosine eases, lightening toward lavender. The wingtip's path is within ~2 frames of the clip's, and so is the brightness.
- **The wave:** linear, 28 px + 410 px/s, which matches the clip's pink-ring radius within ~1–2 frames. On the scan half: a cyan rim, a pink core, cyan behind, then a dimmed gap. On the rendered half: a lavender band.
- **HUD:** the 25 points, the 9 coordinate labels in screen px, the hindwing boxes (translated only), the corner label, and the LOCK/TARGET box.

**Update (piece thread local_577f87b4, 2026-12-03, cut off by the usage limit):** steps 1–9 are now coded and committed (WIP, not checked frame by frame):
- the mask was regenerated at y = 406.4 + 9.45j, and `butterfly:mask` now also writes each rendered cell's colour, sampled from the clip's rest frame (the draft's cores were too pale: #5277f1 against the clip's #4386ff), plus a scan green level per cell;
- the config and draw loop were rewritten: the measured flap width curve, lift, the navy cells lighting, the bob, the flap schedule with the pause after waves, the drift (0.11×, τ 22 frames, no turn: measured, the wingtips move with the body), the HUD (LOCK only with no pointer, no easing, tab offsets, greys by element), the hindwing boxes following the fold, pings on tracked points, the wave's profile (r0 50, 390 px/s at the front), and the arrow cursor.
- **Known bugs:** the two pings that start on frame 1 show on the wrong points (check `ping.start` indices against `points`); the antennae and the text sizes aren't compared yet.
- **Next:** fix those, then step 10 (piece.json) and step 11 (self-check, gate, export round 2 as a new artifact). The clip's frames at 60 fps are in `reference/x-navedux-2119808000768741439/f60/`. To export from a worktree, junction its `node_modules` to the main folder's first.

**What's left, in order** (the merged list above has the measurements):
1. **The grid:** regenerate the mask at the measured row pitch with `npm run butterfly:mask -- <rest frame>` (defaults y0 406.4, dy 9.45). Set `grid` in `butterfly-config.ts` to match.
2. **The HUD:**
   - LOCK only when there's no pointer, TARGET even over the body;
   - the box sits on the pointer with no easing, 53 × 35.5, with 7 px ticks;
   - the label box at +34.5 / −32.5 from the box's centre, with a black fill;
   - text greys by element: LOCK #ceceda, coordinates #b5b3bd, region labels #a9a7bb, the corner label #83818b;
   - the grid lines #0d0d0d;
   - the 25th point is (375, 628), not the draft's guess of (517, 516).
3. **The hindwing boxes** track each hindwing's bounding box every frame and squeeze with the fold.
4. **Pings on tracked points**, replacing the draft's random-cell pings:
   - the point's box turns teal and grows to ~22–26 px;
   - a rounded-square ring of cyan cells grows from ~15 to ~45 px and dims;
   - 25–30 frames each, 1–3 at a time.
5. **The wave:**
   - it starts on the press frame as a pink-white disc (r ≈ 30–40) with a cyan rim;
   - on the rendered half: a cyan front, a pink-white core, a violet back, then the cells dim to ~65% for ~10 frames;
   - it lights only cells inside the outline (the draft does).
6. **The flap's extras:**
   - the fold lifts the wing (tip ~28 px up, bottom ~19 px up);
   - the dark navy zone near the body lights blue in the fold;
   - the butterfly bobs ±5 px with the flap rhythm.
7. **The flap schedule:** every ~1.15 s, paused while a wave runs and for ~1.35 s after, replacing the draft's burst-and-rest.
8. **The drift:** ~0.10–0.13 ×, lag time constant ~22 frames (0.37 s), gliding back with a half-life of ~15 frames when the pointer leaves.
9. **The pointer:** the system arrow, not `cursor-crosshair`.
10. **The sheet:** update `piece.json`.
11. **Then check and ship:** self-check frame by frame, run the gate, export round 2.
   - Gate sheets: rest; the pointer entering and drifting; a flap; each of the three waves; pings; the pointer leaving.
   - Boost the scan half's dark cells for the reviewer.

**The clip, for checking:**
- A true 60 fps (no repeated frames): use `frames:ref … --fps 60`.
- Flaps deepest at f39, 109, 181, 253 and 685.
- Clicks at f284 (321, 631), f382 (526, 543) and f479 (790, 697).
- The pointer enters at f96 and leaves at f604. The blind table's event map above has the rest.

**The measuring scripts** were scratch files, not in the repo. Each is a few lines with `sharp`; rewrite them, or add them to `scripts/`:
- the wingtip's x and the wing's brightness on every frame: the rightmost pixel where blue − green > 45, across rows 300–860;
- the antenna tips: bright pale pixels in rows 340–420;
- the wave's radius: the median distance of pink pixels (r > 170, r − g > 70) from the click point;
- the grid's pitch: fit the cores' row profile over the whole wing.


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

<details><summary>The blind table (as written)</summary>

**Blind observation report: navedux butterfly clip (1080×1080, 60 fps, 720 frames).** Frame n is at (n−1)/60 s. All px values are at 1080 size. **M** = measured from pixels or frame counts. **E** = estimated by eye from zoomed crops.

**1. Event map**

| # | Event | Start → end frame | Notes |
|---|---|---|---|
| 0 | No pointer, LOCK mode | f1–f95 | Butterfly is idle. Box and lines sit on the body. **M** |
| F1 | Wing flap 1 | f12 → widest fold f36–38 → f64 | Folds over 25 frames, reopens over 26. **M** |
| F2 | Flap 2 | f84 → f107–113 → ~f137 | **M** |
| F3 | Flap 3 | f153 → f182–185 → ~f208 | **M** |
| F4 | Flap 4 | f215 → f251–257 → ~f277 | **M** |
| — | **No flaps** | f278–f656 | Covers the whole clicking period. **M** |
| F5 | Flap 5 | f657 → f684–688 → ~f714 | **M** |
| P1 | Pointer enters at the right edge | f96 at (1074,603); slows to rest at (951,587) by f114 | Box jumps from body to pointer in 1 frame (f95 LOCK, f96 TARGET). **M** |
| P2 | Pointer rest | f114–f121 | Creeps to (948,584). **M** |
| P3 | Move up-left | f122–f172, settles f172–f182 at (783,448) | **M** |
| P4 | Move left | f183–f243 to (350,455) | Ease in-out, peak about 11 px/frame. **M** |
| P5 | Move down | f244–f275 to (321,631) | **M** |
| C1 | Press 1 | down f284–f291 (8 frames, 133 ms), up f292 | At (321,631). **M** |
| W1 | Click wave 1 | f284 → ~f375 | Wave starts on the press frame. **M** |
| P6 | Move | f293–f349 to (519,558), then drifts to (526,543) by f373; rests f373–f391 | Pointer is over the body. The label stays TARGET, never LOCK. **M** |
| C2 | Press 2 | down f382–f390 (9 frames, 150 ms), up f391 | At (526,543). **M** |
| W2 | Click wave 2 | f382 → ~f437 | **M**/**E** |
| P7 | Move | f391–f448 to (783,690), drifts to (790,697) by f467; rests to f490 | **M** |
| C3 | Press 3 | down f479–f486 (8 frames), up f487 | At (790,697). **M** |
| W3 | Click wave 3 | f479 → ~f575 | **M** |
| P8 | Move | f487–f538 up to (856,513); pauses f539–f545; f546–f603 up-right and out | Last visible frame f603 at (1078,408). **M** |
| X | Pointer gone | f604–f720 | Box jumps back to the body as LOCK in 1 frame (f603 → f604). **M** |
| D | Butterfly drifts back to centre | f604 → ~f665 | Exponential, half-life ≈ 15 frames, no overshoot. **M** |
| Pings | Highlight and ring on one tracked point | Already running at f1 (points at 375,628 and 812,683); onsets about f2, ~f19, ~f25, ~f46, ~f97, ~f127, ~f139, ~f145, ~f199, ~f223, ~f236, ~f604, and more | Each lasts about 25–30 frames. Often 2–3 overlap. **E** for onsets |
| Bob | Vertical bob tied to the flaps | Antenna tips: low 388 at f20, high 379.4 at f52, low 390 at f88–92 | About ±5 px with the ~70-frame flap rhythm. **M** |

**2. Element table** (Rest · Pointer move · Pointer on body/wing · Press · Wave · Wake/after · Fold · Open · Ping · Exit)

| Element | Rest | Ptr move | Ptr on body/wing | Press | Wave | Wake/after | Fold | Open | Ping | Exit |
|---|---|---|---|---|---|---|---|---|---|---|
| Background | Flat black, #000000–#020202 **M** | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged |
| Grid | 1 px lines every 96 px at x,y = 0, 96 … 1056. #0d0d0d, crossings #141414. Static, under everything. **M** | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged |
| Corner label | "TRACKING 25 POINTS". Box 65→248 × 108→128 (183×20), border 1 px ≈#3a3a3e. Text #83818b peak, caps 113–122 (10 px), 9.4 px per character, thin monospace. Never changes. **M** | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged | unchanged |
| Cell lattice | Fixed screen grid, pitch 7.00 × 9.40 px. Bar centres x ≡ 3.5 (mod 7), y ≈ 3.2 + 9.4j. Each cell a vertical bar ~2 px core × 7 px tall, ~1–2 px glow, ~2 px dark gap. Phase fixed in every frame; wing edges jump in 7 px steps. **M** | The butterfly moves; cells never slide; the shape is re-rasterised. **M** | same | same | same | same | Silhouette re-rasterised; edges step 7 px. **M** | same | same | same |
| Right wing cells | Fully filled, no holes. Near the body #3f83f9 / #2e7cfd; middle #6e89f1 / #7281ec; outer third violet #9e70d0 → #c181dd; edges magenta-pink #db8bd8 / #ef7aed / #e377ed; outermost rim dim purple #281a36–#8b609b. Hindwing middle #5880d4, bottom edge #de70f8. Alternate columns differ slightly (b ff vs e0), probably video chroma. Colours drift slowly (≈1 unit per frame). **M** | unchanged | No hover glow under the box. **M** | unchanged | Leading edge 1–2 frames ice-cyan #93e7df / #b6b9fe; core ~4 frames pink-white #e7b8e3 / #f5aeee / #efc2f2 with white 2×2 centres; then violet #9c73ec ~2 frames. Band ≈60–70 px wide. **M** | Wake: cells dim to ~65% (#7281ec → #4d65c8 / #4c5dc5) for ~10 frames, recover over ~8. ~26 frames in all at any one cell. **M** | Narrows to ~45% (353 → 159 px) toward the body. Tip rises ~28 px (top 348 → 320), bottom ~19 px. Cells brighten to pale lavender-white (#7088ef → #cac9f5 / #dcc5f6), overall about +57% at full fold. **M** | Reverse of the fold. **M** | Interior cells of the pinged point go pink-white #f9c8f0 and cyan #86f1f7; a ring of pink/white cells (cyan just outside the edge) spreads from the point. **M**/**E** | Body drifts back to centre. **M** |
| Right wing dark inner zone | Cells near the body (x 560–680, y 545–600) are off, dark navy #0e1332 / #11132f, a few dim #1f2643. **M** | unchanged | unchanged | unchanged | Turns pink as the ring passes. **M** | dims and recovers | Lights up bright blue #5c69d0 / #6386d2. **M** | Goes dark again | — | — |
| Left wing dim cells | Dark green #1b3727 (#183829 – #233b2c), soft round dots rather than bars. ~15–25% of cells inside the outline missing. **M** | unchanged | unchanged | unchanged | Leading mint-cyan #89f6ef / #36e9e9, core pink #e791e2 / #f4c8f9, trailing teal #1bb8b4. Band ~60–70 px; the cyan reads wider, like a broad cyan wash (W3, f527–f557). **M** | Wake: nearly black #08080e for ~10 frames (f296–304 at r = 44), then back to #233c34. **M** | Narrows to ~43% (341 → 145 px). Stays green, slightly brighter. **M** | Reverse | Cyan ring cells. | — |
| Left wing sparkle cells | Random cells switch hard (no fade) to mint #6cb089, #7ba18a, #76f8a1 or #a5f3d4 for ~4–8 frames (one cell: exactly 7, f520–f526). Cells also switch fully off for a few frames. Bright patches appear to drift. **M** | unchanged | unchanged | unchanged | Overridden by wave colours | Continues | Continues | Continues | — | — |
| Body | Strip of cells x 528.5–549.5 (two bright centre columns 535.5 and 542.5), y ≈501–680. Pale lavender-blue #a1bbed / #b6c8f8 with white 2×2 centres; dimmer side columns #4e6cc9. **M** | Follows the pointer. **M** | same | unchanged | Takes the wave colour. **M** | — | Stays (centre moves ~+3 px). **M** | — | — | Returns to x ≈ 539 by ~f665. **M** |
| Antennae | Two thin (~1.5 px) curves #bcbcd6–#c9c9ee. Bases (536,501) and (545,501); rise almost vertically, then flare to tips (483,381) and (598,381) at f3. Tips filled ellipses ~7×10 px tilted along the stem, #c5c5e1–#d3cdf9. **M** | Move rigidly with the body. Tip spread 105–122 px. **M** | same | unchanged | Not coloured by the wave. **E** | — | Tips move inward (left +12, right −5) and up with the bob. **M** | Back out | — | Return to rest |
| Tracked points (25) | 1 px square outlines, 14 px outer. ≈#a8adb3–#b5b1d1 over cells, ≈#80969a over green cells. At f1: L (281,419) (318,441) (307,478) (373,503) (461,489) (435,532) (314,536) (375,628) (343,718) (437,707) (423,744) (412,766); R (639,441) (666,436) (706,396) (734,397) (785,364) (814,371) (866,358) (876,377) (685,594) (708,615) (762,625) (777,652) (812,683). Sub-pixel, not snapped to the grid. **M** | Move with the wing and body. **M** | same | unchanged | unchanged | unchanged | Squeeze toward the body. **M** | Reverse | Box turns teal (≈#6ae4c0), grows to ~22–26 px, back to 14 px grey over ~15 frames. **M**/**E** | — |
| Coordinate labels (9) | "X ### Y ###", the point's own screen coordinates. On (866,359) (734,398) (639,442) (307,478) (435,533) (708,615) (812,683) (343,719) (423,745). Text starts ~11.5 px right of the point centre; caps 20.5 to 12.5 px above it; ~8 px per character; #b3bbc2 to #b5b3bd. No fill. **M** | Update every frame (±1 at rest from the bob). **M** | same | unchanged | unchanged | unchanged | Change fast (307 → 328 over 7 frames); labels overlap (e.g. "HINDWING R" over "X 643 Y 608"). **M** | same | — | — |
| Link lines | 25 lines, 1 px, point to box centre. Grey, peak #646464–#737373 (white ~35–45% **E**); add up near the hub. Over cells, under label fills. **M** | Hub at the pointer tip (~2 px up-left of the arrow tip); retargets in 1 frame. **M** | same | unchanged | unchanged | unchanged | Follow the points | same | — | Hub back to the body in 1 frame. **M** |
| Hub box | Teal 53×35.5 px, 1–2 px edge, #6ae4c0 / #73d2b5, centred on the body at (541,545): x 514.5–567.5, y 527.5–563. A 7 px dimmer tick (#78a297) out of the middle of the left and right edges (x 507–513, 568–574). Transparent. **M** | Centred on the pointer tip; no easing. **M** | Same, even over the body. **M** | unchanged (no flash) **M** | unchanged | unchanged | Follows the body (LOCK). | same | — | Snaps to the body. **M** |
| Hub label | "LOCK" in a box 575.5–624.5 × 512.5–532.5: left = centre + 34.5, top = centre − 32.5, 20 px tall. Grey border, opaque black fill. Text #ceceda, the brightest. **M** | "TARGET", box 980.5–1049.5 × 547–567.5, same offsets; clipped at the frame edge (f96–f104). #d3d3dd. **M** | Still "TARGET" | unchanged | unchanged | unchanged | — | — | — | Back to "LOCK" |
| Region box L | "HINDWING L" in a box 292–398 × 582–602 (text 298–390, #a9a7bb, 9.2 px per char, black fill). Under it a 1 px #363636 rectangle x 291–500, y 608–789. **M** | Tracks the hindwing's bounding box every frame (f280: 288–484, top ≈596, bottom 775). **M** | same | unchanged | unchanged | unchanged | Shrinks with the wing (f38: x 410–521, ~53%). Label rides on the rectangle's top-left. **M** | Grows back | — | — |
| Region box R | "HINDWING R" in 582–690 × 582–602; rectangle x 581–789/790, y 608–789. **M** | Tracks the right hindwing (f475: left 602, bottom 805). **M** | same | unchanged | unchanged | unchanged | Shrinks toward the body. **M** | Grows back | — | — |
| Cursor | Not on screen | White arrow, no outline, ~12×20 px. **M** | Shown | Scales to ~0.8 while held, 8–9 frames. **M** | normal | normal | — | — | — | Leaves past x = 1080 |
| Click wave | — | — | — | Appears on the press frame: a filled disc of pink-white cells (r ≈ 30–40) with a cyan rim (r ≈ 50). **M** | A ring on the click point growing ~6.5–6.8 px/frame (≈400 px/s): W1 r ≈ 100 @ f290, 160 @ f300, 270 @ f320, 340 @ f330, 470 @ f350, far tip (592) @ f364–366. W3 r ≈ 100 @ f487, 290 @ f515, 400 @ f533, 510 @ f547. Lights only wing and body cells. Interior clear by ~f387–390. **M** | Ends when it leaves the furthest wing cell (W1 ~f375, W2 ~f437, W3 ~f575). Wake ~10–18 frames. **M** | — | — | — | — |
| Ping highlight | Always 1–3 at once on the points. **E** | unchanged | unchanged | unchanged | Not affected **E** | — | Rides with the point | — | Life ≈25–30 frames. f0–2: box teal, ~22–26 px; cells in and on it light (cyan left, pink-white/cyan right). f4–14: a rounded-square ring of cyan cells grows ~15 → 45 px. f14–25: dims (cyan → teal → dark teal); box back to 14 px grey. **M**/**E** | — |
| Butterfly position | Centre x ≈ 539–540. Bobs ±5 px with the flaps: lowest just before a fold, highest ~15 frames after full fold. **M** | Pulled toward the pointer ~0.1–0.13 × (pointer − centre) in x, lag time constant ≈22 frames. Pointer (951,587) → body x ≈591 by f140; (321,631) → ≈521; (790,697) → ≈558–563 and ~15–19 px lower. **M** | same | unchanged | unchanged | unchanged | — | — | — | Back to centre, half-life ≈15 frames, no overshoot. **M** |

Flap curve (**M**, flap 1, right wing width past the body): 347 (f12), 340 (f14), 312 (f18), 277 (f22), 228 (f26), 200 (f30), 172 (f34), 159 (f38), 179 (f42), 208 (f46), 250 (f50), 298 (f54), 333 (f58), 354 (f62), 360 (f64). Cosine-like, ~26 frames each way, ≈0.87 s. Starts 72, 69 and 62 frames apart (f12, f84, f153, f215), then a 442-frame gap during the clicks; flap 5 at f657, ~82 frames after wave 3 ends.

**3. What a copy must get right** (most important first): 1. the fixed screen lattice, re-rasterised every frame; 2. the click wave (disc, ring at ~6.5–6.8 px/frame, only wing cells, cyan → pink-white → violet/teal, then a dark wake, ~60–70 px wide); 3. the flap (to ~45%, 26 + 26 frames, ease-in-out, tips rising, the right wing turning pale lavender-white, the dark inner zone lighting blue); 4. two very different wings; 5. the HUD hub (LOCK only with no pointer, TARGET on the pointer, 1-frame switches, the 53×35.5 box with ticks, the label at +34.5 / −32.5 with a black fill, 25 grey lines); 6. the 9 coordinate labels, real screen coordinates, no fill; 7. the region boxes track and squeeze with the hindwings; 8. the pull toward the pointer (~10–13%, ~0.35 s) and the ±5 px bob; 9. press feedback only on the arrow; 10. pings on random points, 1–3 at a time; 11. the static corner label and the 96 px #0d0d0d grid.

**4. Surprising or easy to miss:** TARGET even with the pointer on the body; coordinates change by ±1 at rest (the bob); the wave darkens cells behind it; the fold brightens the wing; no flaps during the clicking; the cursor has no outline and is small; the hub lines meet ~2 px up-left of the arrow tip and the box has no easing; text brightness differs by element; TARGET gets clipped at the frame edge; ping rings can light cells just past the right wing's edge, the wave can't; left-wing sparkles switch with no fade, right-wing colour drifts smoothly; the antennae are vector curves on top; odd/even column differences are chroma subsampling; labels overlap during folds with no collision avoidance.

**Not measured:** ping onsets (±3 frames); wave 2's end; the vertical pull toward the pointer (mixed up with the bob); alpha values.

</details>
