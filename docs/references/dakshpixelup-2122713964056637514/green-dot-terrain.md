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
status: To replicate
made: []
analysed: 2026-12-02
---

# Green dot terrain

> A dark green dot-matrix map of noise "land", outlined in bright dots, with white flashes washing across it.

**What it's like to watch:** a still, mossy map on an old phosphor screen. Nothing moves except the odd yellow or white dot blinking, until a wash of white light floods one stretch of land like a searchlight or a scan, holds a beat, and drains away. Then another, somewhere else.

**Frames:** `reference/x-dakshpixelup-2122713964056637514/media-1/` (local only)

**Scale:** 1080×1350 (4:5 portrait poster), shown at its own size. It's art, not a control, so sizes are canvas px at 1080 wide.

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

*(Empty until something is made.)*
