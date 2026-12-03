---
concept: Green dot terrain
post: dakshpixelup-2122713964056637514
author: "@dakshpixelup"
what_it_is: A dark green dot-matrix map of noise "land" edged by thick mint shorelines, with a band of white light sweeping across it now and then.
kind: Generative
drawn_with: [Dots]
material: [Flat]
motion_feel: [Smooth]
libraries: []
status: Making
thread: local_d8f1f06a-bc8d-468b-9ea9-d1d9dcbc1a72
slot: piece-slot-3
made: [https://claude.ai/artifact/BjGzSU3G7PmsaCHWzaQBkj]
analysed: 2026-12-02
---

# Green dot terrain

> A dark green dot-matrix map of noise "land" edged by thick mint shorelines, with a band of white light sweeping across it now and then.

**What it's like to watch:** a still, mossy map on an old phosphor screen. Nothing moves except dots blinking white or yellow in quick steps, until a band of white light sweeps across the land like a scan, swelling as it crosses the middle, and drains away. A moment later the same sweep comes again.

**Frames:** `reference/x-dakshpixelup-2122713964056637514/media-1/` (local only)

**Scale:** 1080×1350 (4:5 portrait poster), shown at its own size. It's art, not a control, so sizes are canvas px at 1080 wide.


## What makes it good

**Stillness broken by light.** The map itself never moves, so each white flash reads as an event, as if the system were scanning or something were happening there. The thick mint shoreline round every coast, lake and channel makes the noise shapes read as land and water rather than blobs.

## What happens

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | The map | Land (dots) against empty dark green; a 2–3-cell mint shoreline round every coast, lake and channel; interior dots dark, mid and small in patches | holds the whole clip; the land shape doesn't change | measured (frames) |
| 2 | → flash sweeps in | A band of white enters from the left-centre, on land only: solid patches with dithered edges | starts at 0.72 s | measured (white coverage per frame) |
| 3 | → flash peaks | The band swells as it crosses the middle diagonally, at ~5.5% of the canvas white | ~0.4 s after it starts | measured (white coverage per frame) |
| 4 | → flash drains | The band shrinks and ends low on the canvas; dots return to their greens | ends ~0.75 s after it starts | measured (white coverage per frame) |
| 5 | Repeats | The same flash, replayed identically | at 0.72, 2.33 and 3.80 s (every ~1.5 s), then none to the end of the 6 s clip | measured (white coverage per frame) |

**Always moving or following the pointer.**

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| Twinkle dots | Land dots switch to white (about three-quarters) or yellow (a quarter) and back, in steps | steps at 10 Hz; about one in ten lit dots changes per step; ~1.6% of cells lit | measured (by Making, frame by frame) |
| Nothing follows the pointer | It's a video piece | — | — |

**Not shown in the clip.**

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| Looping | Loops seamlessly at 6 s: the three flashes at the clip's times, twinkles seeded | It's a 6 s poster clip |
| A new seed | Each seed gives a new coastline | Lets one piece make many posters |

## Properties

### Content
No text.

### Source assets

| Asset | What it is | How it maps to what you see | How known |
|---|---|---|---|
| Land noise | A smooth 2D noise (fbm, a few octaves), static | Cell is land where noise > threshold; water is 44% of the cells | estimated (noise), measured (share) |
| Interior noise | A second, finer noise | Splits land into patches of dark, mid and small dots | estimated |
| Flash path | One flash shape that travels: a band entering left-centre, crossing the middle diagonally, ending low | Land cells under the band turn white; replayed three times | measured (frames and white coverage) |

### Behaviour

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Static map, moving light | S | The shape never changes; only light moves over it | — | measured (frames) |
| Flash cadence | F | Regular, unhurried events, all the same | 3 per clip, every ~1.5 s, ~0.75 s each | measured (white coverage per frame) |
| Twinkles step | F | Blinks change on a clock, not smoothly | 10 Hz | measured (by Making) |

### Layout

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Dot grid | S | A fine square grid of round dots over the whole canvas | 80 columns × 100 rows, pitch 13.5 px, first centre at (7.5, 6) | measured (fitted to dot centres) |
| Shoreline | S | A band of bright mint dots on the land side of every edge between land and water: coasts, lakes, narrow channels | 2–3 cells thick (land within 2–3 cells of water); 12% of the cells | measured (frames, cell classification) |
| Empty ground | S | Large empty areas with only a rare stray dot | 44% of the cells | measured |
| Interior mix | F | The rest of the land in patches | small dots 20%, dark 15%, mid 7% of the cells | measured (cell classification) |

### Motion

- **What drives what:** time drives only the flash noise and the twinkles; the map is fixed.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Flash sweep | S | A band that travels across the land, swelling in the middle and shrinking at the end, with dithered edges; not a patch growing in place | ~0.4 s to peak, ~0.35 s to drain | measured (white coverage per frame) |
| Twinkle | F | Stepped blinks | 10 Hz steps | measured (by Making) |

### Material

- **Depth:** flat throughout.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Ground | F | Very dark green | #022512 | measured (sampled) |
| Shoreline dots | F | Bright mint green | #83dc90 | measured (average of dot centres) |
| Interior dots | F | Mid, dark and small greens | mid #418e58, dark #24623f, small #336148 | measured (average of dot centres) |
| Twinkle dots | F | Warm yellow and near-white | #fad44f, #dff0e0 | measured (sampled) |
| Flash | F | Near-white with a green cast, dense | ~#dff0e0 | estimated |

### Drawn with

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Round dots | S | Filled circles on the grid | shoreline ~11 px across; interior 4–10 px, varying by patch | measured (frames) |
| Fine pattern patches | F | A few interior areas show small vertical dashes or tighter dots, like texture blocks | — | measured (frames) |

**How the marks move.**

| Phase | What the marks do | Values | How known |
|---|---|---|---|
| Twinkle | A dot changes to white or yellow, then back, on a 10 Hz clock | about one in ten lit dots per step | measured (by Making) |
| Flash | Land dots under the travelling band swap to white | band crosses in ~0.75 s | measured (white coverage per frame) |

### Sound
No audio track.

## How it's built

| Part | Library or technique | How sure | What gave it away |
|---|---|---|---|
| The dot map and flashes | **Custom: Canvas 2D** (or a fragment shader). For each grid cell: land = noise > threshold; shoreline = land cell within 2–3 cells of water (drawn larger and mint); interior patches of dark, mid and small dots from a second noise; twinkles re-rolled on a 10 Hz clock; flash = land cells under one travelling band (a wave from the left, roughened by noise), replayed at 0.72, 2.33 and 3.80 s. Draw circles. | confirmed | Made this way and matched (see "What we made from it") |
| A shortcut for the base look | **Paper shaders** `Dithering` (`shape="simplex"`, `type="4x4"`) | guess | Libraries found it "close straight out of the box" in `/lab/paper-shaders`, but it has no shoreline, no size variation and no flashes |
| Semantics and focus | None: a video piece | | |
| Where state lives | A seed and the time | | |

**Sent to the Libraries thread:** nothing needed.

## What a remix keeps and changes

- **Keeps (structure):** a static noise map quantised to a dot grid, a bright shoreline 2–3 cells thick round every coast, lake and channel, interior dots in patches from a second noise, and a band of light that sweeps across the still map from time to time.
- **Changes (feel):** the colours, the dot shape and sizes, the flash colour, path and cadence, the twinkles and their step rate, the texture patches.

## What we made from it
### Handover (Making, 2026-12-03)

**Where the code lives:**
- `app/green-dot-terrain/page.tsx`.
- `components/green-dot-terrain/`. Its `noise.ts` (`hash` and value noise) is also used by the Sonar remix and the butterfly, so don't change its signatures.
- Colours, sizes and the schedule: `components/green-dot-terrain/terrain-config.ts`; the land is `terrain-map.ts`; `--terrain-ground` in `app/globals.css`. Canvas 2D, no libraries.

**State:**
- **Round 1** (https://claude.ai/artifact/BjGzSU3G7PmsaCHWzaQBkj) is **In review** with the user.
- It was built before the blind-table and review-gate method existed, so it has had neither.
- Libraries' dot-field comparison picked this build (tied with dotgrain), so Canvas 2D stays. See `docs/libraries/comparisons/dot-fields.md`.

**Still different from the clip:**
- "Fell short" above: the coastline is our own seed, not the clip's map; the flash's path is approximated; the fine interior pattern blocks aren't drawn.
- **Libraries' blind reviewer:** the mint shoreline often reads one dot wide, where the clip's is 2–3 cells. The share of mint is right (9.8% against 10.1%); only its thickness in places is off.
- **Never checked:** the rest state against the clip for long stretches, phones, reduced motion.

**Next step:** wait for the user's verdict. If it comes back, or before any new round:
1. Run the full method from step 2: blind tables, merged list, self-check, gate.
2. Fix the shoreline's thickness first.
3. Ask whether a traced map (the clip's own land shapes, sampled like the butterfly's wing) is wanted. It would close the biggest gap.

### Handover, round 2 (piece thread, 2026-12-03, stopped at the usage limit)

**Where it stopped:** the measuring is done; there's no code change yet. Status is Making, slot piece-slot-3. Two blind studies were started. Their tables, if they finished, are in `C:\Users\Jack\AppData\Local\Temp\claude\s\049343877986\scratchpad\blind-a\table.md` and `...\blind-b\table.md`, which are temporary. If they're gone, run them again (piece.md step 2). The clip's frames at a true 60 fps are in `reference/x-dakshpixelup-2122713964056637514/frames60/` (360 frames; the clip has no duplicate frames).

**Shoreline, measured.** The same classifier was run on the clip's f020 and on round 1's render. It reads dot size from lit area and tone from the brightest 5 px. Water means empty regions of 20 cells or more; the clip also has about 0.7% single empty cells inside the land.

| Euclidean distance to water (cells) | 1 | √2 | 2 | √5 | 2.8–3.2 | further |
|---|---|---|---|---|---|---|
| Clip: share that's mint | 46% | 91% | 78% | 51% | 16% | 3–5% |
| Round 1: share that's mint | 92% | 63% | 44% | 23% | 6–15% | 2–7% |

- **Round 1's mint is a quantile band of elevation.** So it's one cell wide where the slope is steep (diagonal coasts become single diagonal chains of dots) and blobby where it's flat: 19% of coast edges have 4 or more mint cells, against the clip's 8%.
- **The clip's band sits one cell further inland and is about two cells thick,** a staircase on diagonals.
- **The cells touching the water are a ragged fringe** in about half the places: mint 46%, small 26%, tiny 15%, mid or dark 13%. The more water around a cell, the likelier it's small or tiny: with 5 of its 8 neighbours water, 83% are small or tiny. It reads like anti-aliasing: the lowest land at the edge gets smaller dots.
- **Round 1's "small-dot belt" just inside the shore doesn't exist in the clip.** There, the 1.5–3 cells inland are mint and full-size mid or dark.

**Interior, measured.** More than 3 cells from water: clip small 40–50%, dark 30–44%, mid 12–15%. Round 1: small 33%, dark 36–41%, mid 20–23%. The texture is a little finer in the clip: 72% of neighbouring interior cells share a tone, against 77%.

**Shares overall.** Clip, then round 1: water 45.3 / 43.9%, small 18.8 / 16.8%, dark 15.3 / 15.3%, mint 11.6 / 11.7%, mid 6.6 / 9.2%, tiny 1.1 / 1.5%.

**Dots, measured.**
- **Small dots:** about 5 px across in the clip (ours 5.8) and lighter. Their peak is #497a5e against our #336148. Full dots' peaks read about 7% above their centre colour, so the fill is estimated at about #44725a.
- **Tiny dots:** about 2.3 px, very dim (peak #164424). They sit mostly on the fringe.

**Next step (the plan):**
1. In `terrain-map.ts`, make mint by Euclidean distance to water: mint when distance ≤ W, where W is about 2.25 ± 0.6 from a smooth noise. Keep a low-elevation mint band as well, for the inland stubs (about 4%).
2. Coast-touching cells: the lowest-elevation half become fringe. The lowest third of those get tiny dots, the rest small. The rest of the coast cells are mint.
3. Drop the small belt. Interior tones by quantile toward the targets above, about 0.7% holes in the land, and small dots 5 px at about #44725a.
4. Optionally, search elevation seeds for the best water/land overlap with the clip's map.
5. Then the merged table, self-check, gate, export round 2 as a new artifact.
6. Fix `piece.json`: its shares and "contours" wording are stale from before round 1's corrections.

**Measuring scripts:** they're in the scratchpad `me\` folder (`cls2.mjs`, `profile.mjs`, `shore.mjs`, `fringe.mjs`, `capture.mjs`, `ourmap.mjs`). They're temporary; ask the main thread to adopt them into `scripts/`. `capture.mjs` captures the export's canvas at 1080 × 1350 on a frozen clock (a 540 × 900 viewport at ×2).

**Worktree:** the export needs `node_modules`; a junction to the main folder's works (git ignores it).

**StrictMode trap:** the land is drawn once to an offscreen canvas. Check the offscreen canvas's size, not the visible one's, or StrictMode's second run never draws.


### 2026-12-02: replica, https://claude.ai/artifact/BjGzSU3G7PmsaCHWzaQBkj

Built at `app/green-dot-terrain/` and `components/green-dot-terrain/`, Canvas 2D, no libraries. Checked against the clip at its own size (1080 × 1350), with every grid cell classified by the same script in both, and the flash measured as white coverage over time.

- **Matched:**
  - **The grid:** 80 × 100 dots on a 13.5 px pitch, fitted to the clip's dot centres.
  - **The bands:** each takes the clip's share of the cells to within about two points (clip, then ours): water 44 / 44%, mint 12.1 / 11.7%, small 20 / 18%, dark 15 / 15%, mid 7.3 / 9%, lit 1.6 / 1.7%.
  - **Colours:** each tone is the average of its dot centres in the clip.
  - **Twinkles:** they step at 10 Hz, as in the clip, with about one in ten changing per step. About three-quarters are white and a quarter yellow.
  - **The flash:** at the clip's times (0.72, 2.33, 3.80 s, and none after). It's white on land only, as solid patches with dithered edges, crossing the middle as a diagonal band. Its white coverage follows the clip's curve: the rise and the peak within about 5%, the drain within about 0.05 s.
- **Corrected from the analysis:**
  - **The mint isn't contour lines.** It's all shoreline, 2–3 cells thick, around the coast and around lakes and narrow channels. Drawing contour loops made it read as a topographic map, which the clip isn't.
  - **The flash schedule:** three flashes, at 0.72, 2.33 and 3.80 s, not ~1.2, 2.6, 4.0 and 5.6 s. The three are identical: one flash replayed, a band swelling and shrinking as it crosses the land. It isn't a patch growing in one place.
  - **Twinkles are stepped at 10 Hz,** not smooth.
  - **Shares and colours:** the shares are lower for mint and higher for small dots than a first, misaligned count suggested. The colours are a little dimmer than the frames' brightest pixels, which are compression ringing.
- **Fell short, still different:**
  - **The coastline is our own seed,** not the clip's map. I didn't trace their exact land shapes from the video. The procedure is replicated, not the particular image. Say if a traced map is wanted.
  - **The flash's path:** it's approximated by a wave from a point on the left, roughened by noise. Its centre follows the clip's path loosely: it starts left-centre, peaks in the middle, ends low. Its edge shapes are ours.
  - **Interior texture:** dark, mid and small dots mix in patches, but the clip's occasional fine pattern blocks (little vertical dashes) aren't drawn.
- **Fixed by:** the measurements above. Two of them fixed real misreads: tracking white coverage frame by frame found the schedule and the replayed flash, and refitting the grid found the true colours.
- **Learned about libraries:** none used. One React note for anything drawn once to an offscreen canvas: StrictMode runs the effect twice, so check the offscreen canvas's size, not the visible one's, or the second run never draws. The export hides this, because the artifact doesn't run StrictMode.
