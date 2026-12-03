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


### 2026-12-03: round 2 study (before any code)

Clip frames at a true 60 fps (360 frames, no duplicates) in `reference/x-dakshpixelup-2122713964056637514/frames60/`. Two blind studies (tables below, as written) and my own per-cell measurements. Every disagreement was settled on the frames: a per-cell timeline of all 360 frames (white, yellow or base, per cell per frame) and a median-of-76-quiet-frames sample of every cell.

**Merged list.** "Analysis" is what this file said before round 2.

| Element | Analysis | Blind A | Blind B | Settled (measured) |
|---|---|---|---|---|
| Grid | 80 × 100, pitch 13.5, first centre (7.5, 6) | centres at 6.75 + 13.5·i, both axes | same | **(i + ½) × 13.5** on both axes; round 1 was 0.75 px right and 0.75 px up |
| Dot sizes | full 11, small 4–10 | two sizes only: 11.0 and 5.2–5.4 | 11.0 and 5.3; nothing between | **11 and 5.3**, nothing else. Round 1's "tiny" 3.5 px dots don't exist |
| Small dots' colour | one "small" green, #336148 | the same five colours as the large dots (luma matches) | same, probably | **The same five colours.** Proof: our frames put through H.264 4:2:0 at the clip's bitrate turn the same grey (small dark #2f5842 against the clip's #2d5b43) |
| Counts (of 8000) | water 44%, mint 12%, small 20%, dark 15%, mid 7% | empty 3708; large dark 1227, mid 530, mint 914, white 45, yellow 32; small dark 825, mid 636, mint 45, white 23, yellow 15 | the same counts | **Exactly those counts**: my quiet-frame sample gives the same numbers for every kind |
| Mint shoreline | 2–3 cells, all shoreline | mostly 1–2 cells; 19% of coast stretches have none; often a fringe of small dots on the water side | typically 2 (1–3); 12% of mint is 3+ cells from water (inland strokes) | **A band about 2 thick, starting at or one cell in from the water.** Mint share by distance to water: 1 cell 46%, √2 91%, 2 78%, √5 51%, ~3 16%, further 3–5%. Round 1: 92 / 63 / 44 / 23%, one dot wide wherever the land rose steeply |
| Interior | dark, mid, small in patches | small dots cluster into patches; large dark ~50%, small ~37%, large mid ~15% | small dots in blobs of tens of cells | **Patches, as A and B say.** Round 1 had a small-dot belt inside the shore that the clip doesn't have |
| Holes in the land | — | — | 54 single empty cells | **54** |
| Strays on the water | rare | 7 specks | 6 isolated | **7** |
| Permanent accents | — (counted as twinkles) | 68 white, 47 yellow, static | 45 + 23 white, 32 + 15 yellow | **68 white (#eaf0e5), 46–47 yellow (#f9d65c), never change** |
| Twinkles | ~1.6% lit, ¾ white ¼ yellow, about 1 in 10 changing per 10 Hz step | 10 Hz on frames 7, 13, 19 …; ~16 dots on per tick; each lasts exactly one tick | the same | **One tick (6 frames) each, ~16 a tick, white only** (541 of the quiet-time white runs last exactly 6 frames). Round 1's "lit 1.6%" counted the permanent accents |
| The flash | a band from the left-centre, crossing diagonally, at 0.72 / 2.33 / 3.80 s | a ring from (487, 568) at 18 px/frame; each dot white 13 frames; breaks up beyond ~600 px; 4% of dots then go yellow for 5 frames (the same dots each wave) | a ring from (486, 567) at 17.3 px/frame; 13 frames; breakup from ~480 px; gone by ~900 px | **A ring.** Origin (486, 567) px, 17.4–17.6 px a frame, radius 0 at 0.572 / 2.193 / 3.664 s, 13-frame hold, 155 afterglow dots a wave, peak ~1960 dots lit. The analysis's times are when the ring first reaches land (0.70 / 2.32 / 3.80 s) |
| Flash white | ~#dff0e0 | #DFF4DF, a little greener than the accent white | #E0F4E0 | **#dff4df** for the ring and the twinkles; #eaf0e5 for the accent dots |
| Colours | mint #83dc90, mid #418e58, dark #24623f, yellow #fad44f | #83DF90, #419259, #23633F, #FAD65B | #83DE90, #429259, #23623F, #F9D65C | **#83de90, #419259, #23623f, #f9d65c** (medians of every large dot's centre) |
| The map | our own seed | — | — | **The clip's own map, sampled cell by cell.** The ring's look depends on the land under it: the best of 1500 seeds overlapped the clip's land only 42%, and lit 2340 dots a wave against 3620. The seeded generator, with the measured shoreline rules, stays for new posters |

<details><summary>Blind study A, as written</summary>

# Frame-by-frame study: media-1.mp4 (1080×1350, 6.000 s, 60 fps, 360 frames)

Coordinates: px are image pixels (x right, y down). Cells are grid cells (i = column 0–79, j = row 0–99). Frame fN is t = (N−1)/60 s.
Method: I fitted the grid by Fourier projection and checked it with dot centroids and FWHM profiles. Each of the 8,000 cells was sampled in all 360 frames: a 3×3 centre patch for colour, luma-weighted coverage for size. Colours are patch averages over many dots and frames (a r≤2.6 px disc for large dots). Scripts and helper images are in this folder (`base.png` is a rebuild of the static layer; `onsets.png` and `durs.png` map the ripple).

| # | Element | Size / shape | Colour | Behaviour over time (timings) | How known |
|---|---|---|---|---|---|
| 1 | **Background (sea)** | The full 1080×1350 frame. 3,708 of 8,000 cells (46.4 %) never hold a dot. The sea's 4-connected regions, in cells: 2,417 (the main body: the central and top-middle channel plus the bottom-left bay), then 518, 394, 208, 80 (an enclosed lake inside the right landmass at about cells 72–78, 24–33), 37, 14 and a few single cells. | #022512 (2, 37, 18), flat. Same value in every sea patch sampled (130k px). | Static for all 360 frames. The empty-cell count is exactly 3,708 in every frame. | measured |
| 2 | **Dot grid** | Square lattice of 80 columns × 100 rows. Pitch 13.50 px on both axes (fit 13.503 / 13.502), filling the frame exactly (80×13.5 = 1080, 100×13.5 = 1350). Dot centres are at x = 6.75 + 13.5·i and y = 6.75 + 13.5·j in continuous coordinates (pixel-index centre 6.25 + 13.5·i). Checked with FWHM centres to within ±0.15 px. No offset rows, no jitter. | n/a | Static. Nothing moves or scales over time. Size class counts never change (large 2,748, small 1,544 in every frame). | measured |
| 3 | **Large dot** | Circle Ø ≈ 11.0 px (area-equivalent median 11.10, p10–p90 10.9–11.3; FWHM 10.7–11.0). That is 0.82 of the pitch, leaving a gap of about 2.4 px between neighbours. 2,748 dots = 34.4 % of cells. | Comes in 5 base colours (rows 5–9). | The size never changes. Only the colour changes (rows 10–12). | measured |
| 4 | **Small dot** | Circle Ø ≈ 5.2 px (area-equivalent median 5.40, p10–p90 5.27–5.70; FWHM 4.9–5.2). That is 0.39 of the pitch. 1,544 dots = 19.3 % of cells. There are only two dot sizes: the size histogram is cleanly bimodal with nothing between 6.5 and 10.5 px. | Same 5 base colours as large dots. The measured centre chroma is greyer (for example dark small dots read #2E5C43) because of 4:2:0 chroma blur. Their luma matches the large-dot palette exactly (75 vs 76, 114 vs 115, 184 vs 186), so the true colours are the same. | The size never changes. | measured (size); colour inferred from luma match |
| 5 | **Dark-green dot** (land fill) | Large 1,227, small 825. | #23633F (35, 99, 63), luma 76 | Static, except for the twinkle (row 11) and ripple (row 10). | measured |
| 6 | **Mid-green dot** (land fill) | Large 530, small 636. | #419259 (65, 146, 89), luma 115 | Same as row 5. | measured |
| 7 | **Light-green dot** (coast outline and some inland lines) | Large 914, small 45. | #83DF90 (131, 223, 144), luma 186 | Same as row 5. | measured |
| 8 | **Static white dot** (scattered accents) | Large 45, small 23. Scattered singly across the land, both on the coast and inland (distance to sea of 1, 2, 3 and ≥4 cells is roughly 15/11/5/14 for large). | #EBF0E6 (235, 240, 230). Slightly warmer and greyer than the ripple and twinkle white. | White in 100 % of quiet frames. During a ripple it is indistinguishable from the ripple white. | measured |
| 9 | **Static yellow dot** (scattered accents) | Large 32, small 15. Scattered like row 8. | Large #FAD65B (250, 214, 91); small reads #ECD864 (chroma blur). | Static. Turns ripple-white when the ring passes (it takes part like any other dot). | measured |
| 10 | **Ripple ring (main event)** | A circular band expanding from an origin in the sea, just right of the tip of the upper-left landmass's peninsula: cell (35.6, 41.55), **px ≈ (487, 568)**, the same origin in all 3 waves to within 0.1 cell. The band covers only existing dots: sea stays empty. Band width = 13.3 frames × speed ≈ **17.7 cells ≈ 240 px** (inner and outer edges move at the same speed). The ring has no glow, halo or size change; it is a pure recolour of dots. | Dots go to mint white **≈ #DFF4DF** (large from dark #DFF3E2, from light #E1F3D6, from mid #DFF3DB; small ≈ #D3F6E0, blurred). Yellow dots go to #F9E3D9. | **3 waves**. The leading edge follows onset frame = t0 + 0.752·r (r in cells), with residual rms 2.2 frames and MAD 0.55 frames. That is a speed of **1.33 cells/frame = 18.0 px/frame ≈ 1,080 px/s**, constant (no easing visible from r = 10 to 70). t0 (the time radius 0 is reached): **wave 1 f36.0 = 0.584 s; wave 2 f133.5 = 2.209 s; wave 3 f221.6 = 3.676 s**. Gaps: 1.625 s and 1.467 s (not a fixed period). First white dots appear at f44 / f141 / f229 (0.717 / 2.333 / 3.800 s), because the nearest land is about 6 cells from the origin. Peak lit count is about 2,000 dots at f72 / f169 / f257. The last white dots end at about f96 / f193 / f281. Each wave is therefore about 52 frames (0.87 s) on screen, with a rise of about 28 frames and a fall of about 24. Each dot snaps to white in one frame, holds **13 frames (0.217 s)** (median, p10–p90 13–13 for r 12–44), then snaps back to its own base colour. Near the origin (r < 12) it holds only 10–11 frames, because onsets there lag the fit by about +2 frames. No 4th wave occurs in f282–f360 (1.3 s quiet to the end). | measured |
| 10a | **Ripple outer fade** | Beyond r ≈ 44 cells (≈ 600 px from the origin) the band breaks up: bottom area, top-right corner, far corners. | as row 10 | The onset stays on the front. Fewer dots take part and each lights for less time, so the band thins from behind. By radius (cells), share of dots lit and median frames lit: 44–48: 99 %, 12 fr; 48–52: 96 %, 10 fr; 52–56: 86 %, 8 fr; 56–60: 71 %, 7 fr; 60–64: 53 %, 5 fr; 64–68: 35 %, 4 fr. Which dots drop out differs from wave to wave (only 33 cells miss all 3 waves), so it is random per wave. The result is a scattered, dithered sparkle at the edges (as seen in f80–f88). About 3 % of lit dots flash twice. | measured |
| 10b | **Yellow afterglow** (subset of ripple dots) | About 4 % of lit dots (171 / 159 / 158 per wave), almost all within r < 45. Mostly large dots (dark 61, light 60, mid 28; small 21). | #F5DD6A ≈ the static yellow (#F8DD67 – #F3DF6C) | After its 13 white frames the dot shows yellow for **5 frames** (sometimes 4; 0.083 s), then snaps back to its base colour. The **same dots do this in every wave** (about 85–90 % overlap), so it is a fixed per-dot property. | measured |
| 10c | **Transition frames** | n/a | A blend between base and white: for example dark→white shows #699579 (luma 132) or #96BDA4 (luma 174). | About 6 % of on-switches and about 7 % of off-switches show one intermediate frame (for example dark → part-white → white). Everything else switches in a single frame. This could be a fade shorter than one frame or an H.264 artefact; it can't be told apart here. | measured (frequency); cause estimated |
| 11 | **Twinkle** (background sparkle) | Random single land dots of any base colour and either size: Ld, Ll, Lm, sd, sm (not sea, and not the static white or yellow dots). | Turns white ≈ #DCF5E0 (large), small ≈ #D1F8E2, the same white as the ripple. | Updates at **10 Hz**, only on frames f7, f13, f19, … (every 6th frame, = 1 + 6k), across the whole clip including during ripples. Each step changes 24–41 dots, about 16 turning on and 16 turning off. Each twinkle lasts **exactly one 6-frame step (0.1 s)** (210 of 210 complete runs in f283–f360), then the dot returns to its base colour. About 0.4 % of land dots are lit at any moment, so 8–23 extra white dots are on screen at any time. | measured |
| 12 | **Land masses** (dots as a whole) | 4,292 dot cells = 53.7 % of cells. Two 4-connected landmasses: **A, upper-left (940 cells)**: a hooked "C"/claw shape whose peninsula reaches the centre-left at about cells 26–34 × 37–49 (px 350–470, 500–670), wrapping a vertical sea inlet (cells 4–17 × 6–27). **B, right and bottom (3,345 cells)**: a large diagonal mass from the top-right corner (cells 63–79 × 1–20) sweeping down-left to the bottom edge, joined to a band across the lower-middle (rows 69–76) and to a lower-left mass. Plus 7 single-dot specks in the sea (6 with no other dot within 2 cells: cells (41,9), (32,10), (41,23), (46,33), (25,54), (27,79); px about (560,128), (439,142), (560,317), (628,452), (344,736), (371,1073)), small and large, dark and mid. Land share by quadrant: TL 47 %, TR 43 %, BL 47 %, BR 78 %. By 10-row band from the top: 46, 35, 35, 44, 65, 40, 56, 70, 69, 77 %. | n/a | Static. The shapes never change. | measured |
| 13 | **Coast outline** (light-green band) | Light-green dots line most coasts. Along 677 axis-aligned inward rays from the coast: the band starts on the coast cell in 49 % of rays, 1 cell in from it in 29 %, and 2 cells in for 4 %. **19 % of coast stretches have no light band** (they run straight into small/dark fill). Band thickness, counted in cells along the ray: 1 cell 38 %, 2 cells 35 %, 3 cells 14 %, 4+ cells 13 % (where the ray runs along the band). So it is **mostly 1–2 cells (13.5–27 px)**. Share of light-green by distance to sea (8-neighbour): 1 cell 48 %, 2 cells 31 %, 3 cells 6 %, 4–7 cells 1–2 %. Light-green lines also run inland as 1-cell contour-like strokes (for example vertical strokes in the lower-left at about cells 12–16 × 58–72, and around the lake in the top-right). Outside the band there is often a sparse fringe of small dark/mid dots on the sea side. | #83DF90 dots (large mostly; 45 small, 24 of them on the coast cell) | Static | measured |
| 14 | **Land interior fill** | Inside the outline (≥3 cells from sea): dark large about 45–54 %, small dark about 20–24 %, small mid 11–23 %, mid large 13–18 %, light 1–2 %. Small and large dots **cluster into patches** (blobs of large dots next to fields of small dots). Horizontal neighbour pairs mixing a small and a large dot: 382 observed vs about 1,012 if placement were random. This reads like a thresholded noise field. | Rows 5–6 colours | Static | measured |
| 15 | **Overall ink coverage** | Dot area ≈ 2,748 × 96.8 px² + 1,544 × 22.9 px² ≈ 301k px ≈ **20.6 % of image pixels** (outside ripples). | n/a | During ripple peaks, about 2,000 dots (47 % of all dots) are white at once. | measured (counts); area computed from fitted diameters |
| 16 | **Frame / UI chrome** | None: no text, cursor, border, vignette or gradient. The background is uniform edge to edge. | n/a | n/a | measured (sea patches uniform) |

## Couldn't settle

1. **Ripple timing rule.** I can't tell whether the three wave starts (0.584 s, 2.209 s, 3.676 s; gaps 1.625 s and 1.467 s) are random intervals, a beat of two timers, or triggered (for example by an unseen click at the origin). No 4th wave appears in the final 1.3 s, so the period and whether the clip loops are unknown.
2. **Why the origin sits in the sea.** The origin, px ≈ (487, 568), is a sea cell. It might be a pointer or click position, but no cursor is drawn.
3. **The ~2-frame lag near the origin.** The ripple's inner start (r < 12 cells lags about 2 frames, so dots there hold 10–11 frames instead of 13) could be an ease-in at birth or a minimum start radius. There are too few cells near the origin to separate the two.
4. **One-frame intermediate colours** at about 6 % of switches: possibly a fade shorter than one frame, possibly H.264 smoothing.
5. **White shades.** Static accent white (#EBF0E6) vs ripple/twinkle white (≈ #DFF4DF) differ by about 10 RGB units, which is near the chroma-subsampling error. They may be the same colour.
6. **Small-dot chroma.** The true RGB of small dots is inferred from luma (matching the large palette). Their measured centre colours are desaturated by chroma blur.
7. **What generates the static layout.** The patchy size and colour pattern and the coast band look like thresholds of a smooth noise or elevation field (land = above one level, light band = a contour just above it, large dots vs small dots = another level). This is an interpretation, not measured.
8. **How the outer-fade cells are chosen.** Whether dropout beyond r ≈ 44 cells comes from random per-dot thresholds against an intensity that falls with radius, or from a noise mask, can't be separated: it differs per wave, which points to a random draw each wave.

</details>

<details><summary>Blind study B, as written</summary>

# Frame-by-frame study: dot-grid terrain clip (1080×1350, 6.000 s, 60 fps, 360 frames)

Conventions: frame fN is at t = (N−1)/60 s. Pixel coordinates count from the image's top-left pixel (pixel indices). "Cell (i,j)" is grid column i (0–79) and row j (0–99). Colours are averages of 3×3 patches at fitted dot centres, or radial-profile cores of every dot in a class, taken from quiet frames. Background, large-dot and white values are reliable to about ±3. Small-dot colours are pulled toward the background by the H.264 4:2:0 chroma blur, so the true values are probably more saturated. M = measured, E = estimated or inferred.

| # | Element | Size / shape / position | Colour | Behaviour over time (timings) | How known |
|---|---|---|---|---|---|
| 1 | Background ("water") | Full frame, flat. 79.8% of the image's pixels are background. By grid cell: 3708 of 8000 cells (46.4%) hold no dot. 3654 of those make up 6 water bodies of 2417, 518, 394, 208, 80 and 37 cells. The other 54 are 40 small 1–few-cell gaps inside land. The largest body is a channel from the top edge (about x 380–850) down to the middle, with arms west and south-west. It separates a top-left landmass, a right-hand landmass and a bottom landmass. | rgb(2,37,18) **#022512**, identical at 10 sample points, so no vignette or gradient | Static. Water pixels change by 0.000 mean abs between frames, except 0.028 at f181 (codec). | M |
| 2 | Dot grid | 80 columns × 100 rows, square pitch **13.5 px** (DFT fit 13.502 / 13.503 on x / y). Dot centres at x = 6.25 + 13.5·i and y = 6.25 + 13.5·j (pixel-index coordinates, i.e. (i+0.5)·13.5 in continuous coordinates). The phase agrees within ±0.15 px in 6 separate regions. No offset rows, no jitter. | — | Static. The grid never moves, scales or scrolls. | M |
| 3 | Dot sizes (two only) | **Large: 11.0 px diameter** (half-max radius 5.49–5.50 in every large class), 0.815 of the pitch, leaving a 2.5 px gap between neighbours. **Small: 5.2–5.35 px diameter** (radius 2.61–2.67), about 0.39–0.40 of the pitch. Perfect circles, anti-aliased. No other sizes appear in any frame. Counts: 2748 large (34.4% of cells), 1544 small (19.3%). | — | Sizes never change. Flashes and the sweep recolour a dot but keep its size. | M |
| 4 | Large dark-green dot ("Ld") | 11 px. 1227 dots (15.3% of cells). The commonest interior fill, 35–57% of land cells 3 or more cells from water. | **#23623F** rgb(35,98,63), one unimodal shade (luma SD ≈ 2) | Static apart from flashes (#12) and the sweep (#13). Returns to the same colour afterwards. | M |
| 5 | Large mid-green dot ("Lm") | 11 px. 530 dots (6.6%). Scattered through the interior, 10–18% at every depth. | **#429259** rgb(66,146,89) | Same as #4 | M |
| 6 | Large light-green dot ("Ll"): the coast outline | 11 px. 914 dots (11.4%). It forms an irregular band along every shoreline. Share of light green among land cells at chessboard distance 1 / 2 / 3 / ≥4 from water: 65% / 48% / 8% / ≤5%. In 606 axis-aligned scans inward from the shore, the number of light-green dots among the first 3 cells was 0: 4%, 1: 37%, **2: 45%**, 3: 14%. **So the band is typically 2 dots thick (1–3)**, broken here and there by a dark, mid or small dot. Commonest 5-cell shore profiles: LL + small, small, small (43); LL + dark, dark, dark (35). 114 light-green dots (12%) sit 3 or more cells from open water. They form thin interior lines and isthmuses, e.g. a 2-dot-wide vertical strip at x ≈ 250–280 px, y ≈ 100–680 px, between two water bodies. | **#83DE90** rgb(131,222,144) | Same as #4 | M (thickness at 606 places) |
| 7 | Large white dot (permanent) | 11 px. 45 dots, scattered singly over the land. | **#EAF0E5** rgb(234,240,229) | White in at least 90% of quiet frames for the whole clip. | M |
| 8 | Large yellow dot (permanent) | 11 px. 32 dots, scattered singly, sometimes in vertical pairs. | **#F9D65C** rgb(249,214,92) | Static. Turns white during flashes and the sweep like any other dot. | M |
| 9 | Small dots (dark "Sd" and mid "Sm") | 5.3 px. 825 Sd (10.3%) and 636 Sm (8.0%). They fill patches inside the land, as blobs of tens of cells, and also reach the shore in places. Share by depth: about 17% at distance 1, 40–50% at distance 3 or more. | Sd **#2D5A42** rgb(45,90,66). Sm **#4C8766** rgb(76,135,102). Measured cores, chroma-blurred. They are probably the small versions of Ld / Lm (#23623F / #429259). | Same as #4 | M (colour), E (identity with the large palette) |
| 10 | Small light-green, white and yellow dots | 5.3 px. 45 light green (about #94D6A6), 23 white (#E2F7EA), 15 yellow (#EED95E). All scattered singly. | As listed. They look like the small versions of Ll / white / yellow. | Static apart from #12 and #13. | M (counts, colour), E (palette identity) |
| 11 | Isolated dots in the water | 6 single dots with no neighbour within 2 cells, at about px (560,128) Sm, (438,141) Sd, (560,317) Sd, (627,452) large Lm, (344,735) large Lm, (371,1073) Sm. | As their classes | Static. They take part in the sweep. | M |
| 12 | **Random white flashes ("twinkle")** | Single dots chosen at random anywhere on land, large or small in proportion to their numbers (351 large vs 185 small flashes, 12.8% vs 12.0% of each population). Flashes were seen on every class, including yellow. | Large flash white about #DCF6D8 (n = 11, chroma-blurred), small about #CBF6DF. Same pale white as #7 within codec error. | Runs on a **fixed 10 Hz clock**: changes land only on frames f7, f13, f19 … (7 + 6k), i.e. t = 0.1·k s, and this holds right through all three sweeps. Each tick, **about 16 dots turn white (range 8–23 across 33 quiet ticks)** and the previous tick's dots revert. **Every flash lasts exactly one tick: 6 frames = 100 ms** (190 of 190 runs fully inside a 13-tick window). Hard cut on and off, with no fade frames (only 0.7% of cell-frames in a sweep window were at intermediate levels, all codec or chroma). About 0.37% of dots are lit at any moment. | M |
| 13 | **Expanding white ring ("sweep / pulse")** | An annulus centred at **(486, 567) px** (cell ≈ 35.5, 41.5, in open water). The same centre fits all three pulses to ±1 px. Its outer edge moves at **17.28 px/frame = 1037 px/s ≈ 1.28 cells/frame**, linear in radius (onset-vs-radius RMS 0.64 frames; √r, r^1.5 and r² fits are all worse). **Each dot is held white for 13 frames (217 ms)**, so the white band is about **225 px ≈ 16.6 cells wide**: inner edge = outer edge − 225 px. It covers every dot it passes, of any colour or size, and keeps each dot's size. | Large ≈ **#E0F4E0**. Small ≈ #D3F6E1. Former yellow dots show a pinkish #F9E3E0 tint, which is chroma bleed. Slightly greener than the permanent white #EAF0E5. | Three pulses. The front's extrapolated r = 0 time is at **f35.29 / f132.58 / f220.78 (t = 0.571 / 2.193 / 3.663 s)**: gaps of **1.622 s, then 1.470 s, then none until the clip ends (≥ 2.34 s)**, so the pulses are not periodic. First white dots appear at **f43–44 / f140–141 / f229 (0.70 / 2.32 / 3.80 s)**, already at r ≈ 130–150 px. Everything inside that radius lights at once in about 2 frames, and after that the front follows the linear law. The trailing edge is linear from r ≈ 0 (cells at r = 50 go dark at f51 / f149 / f238). Last onsets at f87–89 / f184–185 / f272–273, at r ≈ 900 px. The last dots revert at f95 / f192 / f281 (1.58 / 3.18 / 4.67 s). **Each pulse is visible for about 0.87 s.** On and off are hard cuts per dot, and onset times are spread ±0.9 frame around the linear law. **Breakup with distance:** out to r ≈ 480 px, about 95–98% of dots hold the full 13 frames (12–14). Beyond that a growing share hold a random 1–12 frames, spread roughly evenly: full-length share 87% at 500–550 px, 74% at 550–600, 55% at 600–650, 42% at 650–700, 25% at 700–750, 12% at 750–800, 7% at 800–850, 0% beyond 850. About 15–20% of dots at 700–800 px and about 45% at 800–900 px are never lit at all. So the outer part of the ring breaks into a sparkly dither and dies out by about r ≈ 900 px, reaching the far corners (top-left, top-right, bottom) only as speckle. After each pulse every dot returns to its own original class (4254 of 4292 dots identical before and after; the remaining 38 differences are all flashes). | M |
| 14 | Dot-colour layout as a whole | Shore → interior order: light-green band (2 dots), then a mix of dark large, mid large and small-dot patches. White and yellow accents are sprinkled singly, about 1.1% and 0.7% of land dots. Land makes up about 54% of cells. | Palette: #022512 bg · #23623F · #429259 · #83DE90 · #EAF0E5 · #F9D65C (+ sweep white #E0F4E0) | Static base map. The only motion is #12 and #13. No pan, zoom, colour cycling or size animation. | M |
| 15 | Codec event at f181 (t = 3.000 s) | Whole frame | — | 3687 cells shift colour by more than 6 levels in one frame (mean abs pixel diff 18.5, against 3–5 on neighbouring frames). Static dots' shades also shift by about 6–9 levels between quiet windows. Probably an encoder I-frame or re-quantisation, not content. | M (that it happens), E (that it's the codec) |

## Not settled

- **Why the pulses fire when they do.** There are three pulses at 1.62 s then 1.47 s, and none in the last 2.34 s. A random interval, a user click at a fixed spot, or a longer loop than 6 s all fit. Nothing visible marks the centre (486, 567): it is plain water with no cursor or beacon.
- **How a pulse starts.** It first shows at r ≈ 130–150 px about 7.7 frames (0.13 s) after its extrapolated origin. It could be a hidden lead-in, a starting radius of about 140 px, or a fast ease-in over the first ~150 px. The data can't tell these apart, because the nearest land is 50 px from the centre and there are only about 25 dots inside r = 100.
- **The exact rule for the outer breakup.** The rule could be a random per-dot hold length with a probability that falls off with radius, or a per-dot random threshold against a decaying intensity. Both fit the measured histograms. The exact falloff curve between about 480 and 900 px is estimated from 50 px bins.
- **True colours of the small dots.** These are clearly the same 5 hues as the large dots, but chroma subsampling greys them. Their real sRGB values (likely the same hex as the large dots) are not measurable from this encode.
- **Sweep white vs permanent white.** Sweep white (#E0F4E0), flash white (#DCF6D8) and permanent white (#EAF0E5) differ by 5–10 levels. That could be a real second white or neighbour chroma bleed (a lone white dot among greens should look greener, not less green, so a slightly mint sweep white is somewhat more likely). Unresolved.
- **Small-dot patches.** These look like noise-based blobs. The rule that decides which land cells get small dots, and how mid vs dark shades are assigned, is not recoverable from one static layout (shares by depth are given above).
- **A faint large disc near (570,137) px.** At 4× contrast boost it sits beside an isolated small dot. It may be an encoding ghost; not confirmed.

</details>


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
