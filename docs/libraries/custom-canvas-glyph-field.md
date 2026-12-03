---
name: Canvas 2D glyph field (custom technique)
use_it_for: Glyph fields of geometric marks; won the glyph-field comparison
category: [Glyph and ASCII fields]
tags: [glyphs, vector, noise field, flat, simulated, canvas 2d]
tried: yes
made_with: []
link: null
price: Free
---

# Canvas 2D glyph field (custom technique)

## What it is

Our own code, no library: a grid of geometric marks drawn as shapes with Canvas 2D (`fillRect`, `strokeRect`, paths, a clipped hatch). Each cell is lit when it sits on a band of drifting noise, and its mark and colour re-roll many times a second. A fresh agent wrote it in the [glyph-field comparison](comparisons/glyph-fields.md), where it **won**: 1st in the blind review and within a few points of the reference on every measure.

Source: no public repo · our own code

## How to recognise it

All seen, in our comparison builds.

- **On screen** (seen): a dark, finely hatched ground with strands of small hard-edged marks: solid squares, outlined squares with a dot inside, corner brackets in four turns, slashes, diagonally hatched squares and tiny dots. The strands follow slow noise and drift as a whole, while the marks inside them re-roll fast, about 26 times a second, so the web shimmers. Colours mix within one strand (mostly violet, with pink and teal). A few lone marks blink in the gaps.
- **Gives it away, against look-alikes** (seen):
  - **The marks are exact geometry, not font characters.** [textmode.js](textmode-js.md) with its bundled font draws brackets as the letters r, 7, L and J, and hatching as checker blocks. [ns-ui](ns-ui.md) draws only its ASCII ramp (`.:-=+*#%@`).
  - **Colour changes cell to cell within a strand.** In [dotgrain](dotgrain.md) a glyph and its colour follow the noise, so strands come out as one-colour runs of the same character, and they barely flicker.
  - **Lit cells follow a web,** not a uniform random scatter as in [Yi UI](yiui.md)'s glyph-field.
  - **The tell of the method:** strands are a little blotchy and grid-bound, not smooth loops, and the hatching is a clipped stroke at a fixed angle.
- **Our frames** (seen): `/lab/compare/glyph/ours` (the winning build, 1080 × 1350). The earlier textmode.js try is at `/lab/glyph-web`.
- **Not visible in a clip** (seen, in our code): a hashed value noise looped over 6 s, with marks chosen by a hash of cell and time step. It runs on the CPU: every lit cell is drawn every frame.

## What it can do, and what it can't

- **Can** (seen): any mark you can draw with a path, per-cell colour and mark logic, independent clocks for drift and re-roll, a frozen clock for frame-exact capture. A 52 × 65 grid at 1080 × 1350 draws comfortably.
- **Can't, as written** (seen): real text or ASCII (use [textmode.js](textmode-js.md)), GPU speed on much larger grids (textmode.js does it with zero JavaScript per frame), or smooth strand shapes (it fell short there; a smoother noise or a distance field would help).
- **Short of the reference in the comparison** (seen): strands were blotchier and more grid-bound than the clip's loops, pink and teal were sparser, and the hatching leaned the wrong way.
- **When to use it** (seen): for a glyph field whose marks are geometric shapes. For fields of real characters (ASCII, code rain), use [textmode.js](textmode-js.md). textmode.js would also win here given a font whose glyphs are exactly these shapes; that's a font to draw, not a library to add.

## What we tried

### 2026-12-03: Glyph-field comparison build

- **Install:** none (our own code, about 180 lines in one file).
- **Route:** `app/lab/compare/glyph/ours/`, with the code in `app/lab/compare/glyph/ours/_components/glyph-web-canvas.tsx`, for the [glyph-field comparison](comparisons/glyph-fields.md).
- **What we saw:** a shimmering web of geometric marks re-rolling about 26 times a second, 1st in the blind review.
- **What bit us:** strands came out blotchier and more grid-bound than the clip's loops, pink and teal were sparser, and the hatching leaned the wrong way.
- **Next:** no piece has shipped yet; the violet glyph web replica should start from it. ASCII Field (a piece) uses the same approach with simplex noise, drawing characters with `fillText`.
