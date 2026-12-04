---
concept: Violet glyph web
post: dakshpixelup-2122713964056637514
author: "@dakshpixelup"
what_it_is: Pink, teal and violet square glyphs crowd along a slowly drifting web on a hatched indigo ground.
kind: Generative
drawn_with: [Glyphs, Pixels]
material: [Flat]
motion_feel: [Smooth, Stepped]
libraries: [textmode.js]
status: Documented
made: []
analysed: 2026-12-02
---

# Violet glyph web

> Pink, teal and violet square glyphs crowd along a slowly drifting web on a hatched indigo ground.

**What it's like to watch:** a circuit board seen through night-vision, or data flowing along the strands of a net. Little squares, outlines, corner brackets and slashes buzz in place, reshuffling constantly, while the web they sit on slowly bends and drifts.

**Frames:** `reference/x-dakshpixelup-2122713964056637514/media-2/` (local only)

**Scale:** 1080×1350 (4:5 portrait poster), shown at its own size. Sizes are canvas px at 1080 wide.

## What makes it good

**Order from noise, texture from chaos.** The web is smooth and slow, but every glyph on it flickers on its own, so the whole thing looks both designed and alive. The tiny glyph alphabet (filled, outlined, bracket, slash) makes it read as data rather than particles.

## What happens

| # | State or move | What you see | Time | How known |
|---|---|---|---|---|
| 1 | Continuous | Glyph cells fill thin bands that form a web of loops and junctions; the gaps are empty indigo | whole clip | measured (frames) |
| 2 | Drift | The web's strands bend and slide slowly | ~20–40 px a second | estimated |
| 3 | Flicker | Glyphs on the web change type and colour every frame or two | ~10–15 changes a second per area | estimated (10 fps frames) |

**Always moving or following the pointer.**

| What moves | How it moves | Speed, period or range | How known |
|---|---|---|---|
| The web | Smooth drift | slow | estimated |
| Glyphs | Re-rolled often, stepped | a few frames each | estimated |
| Stray marks | Faint violet hatched squares and short teal diagonal dashes scattered in the empty areas, also flickering | sparse | measured (frames) |

**Not shown in the clip.**

| Situation | What we'll make it do | Why that choice |
|---|---|---|
| Looping | Seamless 6 s loop (noise sampled on a circle in time) | Poster clip |

## Properties

### Content
No text.

### Source assets

| Asset | What it is | How it maps to what you see | How known |
|---|---|---|---|
| Web noise | A smooth 2D noise moving through time | Cells near the noise's zero line (ridged noise, \|n\| small) are on the web; the band is ~2–4 cells wide | estimated |
| Glyph set | 6 geometric glyphs | filled square; outlined square with a small square inside; corner bracket (L, any of 4 rotations); short diagonal slash; violet square with diagonal hatching; tiny dot | measured (frames) |

### Behaviour

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Web from noise | S | A smooth field decides where marks may appear | — | estimated |
| Random glyph per cell | S | Each lit cell picks a glyph and colour at random, re-rolled often | — | estimated |

### Layout

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Cell grid | S | Square cells on a fine grid | pitch ~21 px; glyphs ~16 px | measured (frames) |
| Web density | F | Thin, busy strands; lots of empty ground | ~25% of cells lit | estimated |

### Motion

- **What drives what:** time drives the web noise (smooth) and the glyph re-rolls (stepped).

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Web drift | F | Slow, smooth | — | estimated |
| Glyph flicker | F | Stepped, fast | a few frames per glyph | estimated |

### Material

- **Depth:** flat.

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Ground | F | Near-black indigo with fine diagonal hatching across the whole canvas | #06010d, hatch lines a touch lighter (~#140a24), ~6 px apart, at 45° | measured (ground), estimated (hatch) |
| Hot pink | F | Main accent | #ff15a1 | measured (sampled) |
| Teal | F | Second accent | #00b08e | measured (sampled) |
| Violet | F | Quiet filler | #3c128d | measured (sampled) |

### Drawn with

| Property | S/F | In plain words | Exact values | How known |
|---|---|---|---|---|
| Geometric glyphs | S | Hard-edged squares, outlines and strokes, no anti-aliased softness | 1.5–2 px strokes | estimated |

**How the marks move.**

| Phase | What the marks do | Values | How known |
|---|---|---|---|
| Appear | A cell entering the web gets a random glyph | instant | estimated |
| Re-roll | The glyph changes type or colour | every few frames | estimated |
| Disappear | A cell leaving the web goes blank | instant | estimated |

### Sound
No audio track.

## How it's built

| Part | Library or technique | How sure | What gave it away |
|---|---|---|---|
| Web and flicker | **textmode.js** material shader: per cell, n = noise(x, y, t); lit if \|n\| < band (ridged noise); glyph and colour from a hash of the cell and a stepped time (6–12 re-rolls a second) | strong | Built by Libraries in `/lab/glyph-web` (commit dd4e673): the drifting web and the flicker read like the reference |
| Glyph shapes | **Draw them in GLSL** inside the same shader (filled square, outlined square with an inner square, corner bracket, slash, hatched square, dot as cell-local shapes), or load a **bolder pixel font** as a TTF | guess | With Departure Mono (converted to TTF) the glyphs came out thinner and smaller in their cells than the reference's chunky ~16 px squares |
| Simpler alternative | **Custom: Canvas 2D**, the same rules, drawing each glyph as rects and lines | strong | Our ASCII Field already does noise-driven cells on a canvas; enough for a single poster-sized clip |
| Not this | Paper shaders `Voronoi` | — | Libraries tried it: it "reads as a cell-wall network", not scattered squares along strands |
| Semantics and focus | None: a video piece | | |
| Where state lives | A seed and the time | | |

**Sent to the Libraries thread:** nothing asked; Libraries tried textmode.js on it on its own (3 December 2026, `/lab/glyph-web`). Details in the textmode.js and Departure Mono entries.

## What a remix keeps and changes

- **Keeps (structure):** a cell grid lit only along the strands of a ridged noise web that drifts smoothly, with each lit cell showing a randomly re-rolled glyph from a small geometric alphabet.
- **Changes (feel):** the palette, the ground texture, the glyph alphabet, the band width, the drift speed and flicker rate.

## What we made from it

*(Empty until something is made.)*
