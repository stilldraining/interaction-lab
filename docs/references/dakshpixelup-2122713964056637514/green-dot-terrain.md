---
concept: Green dot terrain
post: dakshpixelup-2122713964056637514
author: "@dakshpixelup"
what_it_is: A dark green dot-matrix map of noise "land", outlined in bright dots, with white flashes washing across it.
kind: Generative
drawn_with: [Dots]
material: [Flat]
motion_feel: [Smooth]
libraries: []
status: In review
made: [https://claude.ai/artifact/BjGzSU3G7PmsaCHWzaQBkj]
analysed: 2026-12-02
---

# Green dot terrain

> A dark green dot-matrix map of noise "land", outlined in bright dots, with white flashes washing across it.

**What it's like to watch:** a still, mossy map on an old phosphor screen. Nothing moves except the odd yellow or white dot blinking, until a wash of white light floods one stretch of land like a searchlight or a scan, holds a beat, and drains away. Then another, somewhere else.

**Frames:** `reference/x-dakshpixelup-2122713964056637514/media-1/` (local only)

**Scale:** 1080×1350 (4:5 portrait poster), shown at its own size. It's art, not a control, so sizes are canvas px at 1080 wide.


> **Corrected after the replica (2026-12-02):** where these conflict with the body below, these win.
> - **Shoreline:** the mint is a 2–3-cell-thick shoreline (coasts, lakes, narrow channels), not a one-cell outline. The rule is: land within 2–3 cells of water.
> - **Flashes:** three per loop, at 0.72, 2.33 and 3.80 s, all identical. Each is a band that sweeps across the land and drains, not a patch growing in place.
> - **Twinkles:** they step at 10 Hz, with about one in ten changing per step.
> - **Grid:** 80 × 100 cells, pitch 13.5 px, offset (7.5, 6).
> - **Colours** (sampled at dot centres): mint #83dc90, mid #418e58, dark #24623f, small #336148.
> - **Shares of the cells:** water 44%, mint 12%, small 20%, dark 15%, mid 7%.

## What makes it good

**Stillness broken by light.** The map itself never moves, so each white flash reads as an event, as if the system were scanning or something were happening there. The bright outline row makes the noise shapes read as coastlines rather than blobs.

## What happens

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | The map | Land (dots) against empty dark green; outlines bright; interior dots mid-green in mixed sizes | holds the whole clip; the land shape doesn't change | measured (frames) |
| 2 | → flash | A white region grows over part of the land, its shape organic (another noise layer), only on land | grows over ~0.2 s | measured (5 fps frames) |
| 3 | → flash holds and drifts | The white patch slides a little across the land | ~0.3 s | estimated |
| 4 | → flash drains | White dots return to green | ~0.2 s | estimated |
| 5 | Repeats | A new flash somewhere else | about every 1.4 s; seen at ~1.2, ~2.6, ~4.0 s and ~5.6 s | measured (5 fps frames) |

**Always moving or following the pointer.**

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| Twinkle dots | A few dots across the land switch to yellow or white and back | a few dozen lit at any moment, each for a few frames | estimated |
| Nothing follows the pointer | It's a video piece | — | — |

**Not shown in the clip.**

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| Looping | Loops seamlessly at 6 s (flashes timed on a cycle, twinkles seeded) | It's a 6 s poster clip |
| A new seed | Each seed gives a new coastline | Lets one piece make many posters |

## Properties

### Content
No text.

### Source assets

| Asset | What it is | How it maps to what you see | How known |
|---|---|---|---|
| Land noise | A smooth 2D noise (fbm, a few octaves), static | Cell is land where noise > threshold; about half the canvas is land | estimated |
| Interior noise | A second, finer noise | Interior dot size and shade | estimated |
| Flash noise | A third noise, moving slowly | Cells where it's above a high threshold, and on land, turn white | estimated |

### Behaviour

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Static map, moving light | S | The shape never changes; only light moves over it | — | measured (frames) |
| Flash cadence | F | Regular, unhurried events | ~1 every 1.4 s, ~0.7 s each | measured (frames) |

### Layout

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Dot grid | S | A fine square grid of round dots over the whole canvas | pitch ~14 px (~77 columns × 96 rows) | measured (counted) |
| Coastline | S | One row of bright dots traces every edge between land and empty | 1 cell thick | measured (frames) |
| Empty ground | S | Large empty areas with only a rare stray dot | — | measured (frames) |

### Motion

- **What drives what:** time drives only the flash noise and the twinkles; the map is fixed.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Flash spread | F | Grows like a soft flood, not a hard wipe | ~0.2 s in, ~0.3 s hold, ~0.2 s out | estimated |
| Twinkle | F | Quick blinks | a few frames each | estimated |

### Material

- **Depth:** flat throughout.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Ground | F | Very dark green | #022512 | measured (sampled) |
| Coastline dots | F | Bright mint green | ~#8fe39a | estimated |
| Interior dots | F | Mid to dark greens, mixed | ~#498860 to ~#1f5a35 | measured (one sample), estimated (range) |
| Twinkle dots | F | Warm yellow and near-white | #fad44f, #dff0e0 | measured (sampled) |
| Flash | F | Near-white with a green cast, dense | ~#dff0e0 | estimated |

### Drawn with

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Round dots | S | Filled circles on the grid | coastline ~11 px across; interior 4–10 px, varying cell to cell | measured (frames) |
| Fine pattern patches | F | A few interior areas show small vertical dashes or tighter dots, like texture blocks | — | measured (frames) |

**How the marks move.**

| Phase | What the marks do | Values | How known |
|---|---|---|---|
| Twinkle | A dot changes colour, then back | a few frames | estimated |
| Flash | Dots under the moving flash mask swap to white | in ~0.2 s, out ~0.2 s | estimated |

### Sound
No audio track.

## How it's built

| Part | Library or technique | How sure | What gave it away |
|---|---|---|---|
| The dot map and flashes | **Custom: Canvas 2D** (or a fragment shader). For each grid cell: land = noise > threshold; coastline = land cell with an empty neighbour (drawn larger and brighter); interior size and shade from a second noise; flash = land cell where a slowly moving third noise is above a high threshold (white). Draw circles. | strong | Our ASCII Field and Vibe Select already draw noise on a grid on a canvas (catalogue: "Pixel or particle field on a canvas") |
| A shortcut for the base look | **Paper shaders** `Dithering` (`shape="simplex"`, `type="4x4"`) | guess | Libraries found it "close straight out of the box" in `/lab/paper-shaders`, but it has no coastline row, no size variation and no flashes |
| Semantics and focus | None: a video piece | | |
| Where state lives | A seed and the time | | |

**Sent to the Libraries thread:** nothing needed.

## What a remix keeps and changes

- **Keeps (structure):** a static noise map quantised to a dot grid, a bright one-cell coastline, interior dots varied by a second noise, and light that moves over the still map in occasional flashes.
- **Changes (feel):** the colours, the dot shape and sizes, the flash colour and cadence, the twinkles, the texture patches.

## What we made from it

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
