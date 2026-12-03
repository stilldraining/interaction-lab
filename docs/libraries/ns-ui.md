---
name: ns-ui
use_it_for: Monochrome ASCII, dither and halftone fields, charts and loaders for a text-mode or print-texture piece
category: [Glyph and ASCII fields, Dot and dither fields]
tags: [glyphs, dots, ascii, halftone, dither, noise field, particles, meter, loader, three.js]
tried: yes
made_with: []
link: "https://design.helpmarq.com"
price: Free
---

# ns-ui

## What it is

A personal registry by nikolas-sapa (the repo owner): 542 React components for Tailwind v4, with a CLI and an MCP server. The repo has 46 stars and was last pushed on 23 November 2026. MIT.

Source: https://github.com/nikolas-sapa/ns-ui · MIT

## How to recognise it

- **On screen** (seen): monochrome text-mode and print effects on black.
  - A caustic light pattern drawn in ASCII ramps (`.:-=+*#%@`).
  - Rain of short slashes and dashes.
  - A noise field that resolves into ASCII glyphs or halftone dots near the pointer.
  - Bar charts whose bars are filled with halftone patterns, denser for bigger values and solid at the peak.
  - A loader that fills a block of `@%` glyphs, and a meter made of white dots.
- **Gives it away** (seen, except where marked):
  - Strictly greyscale, with an accent only on charts.
  - A monospace sans for labels ("REQUESTS BY DAY", "VIEW TABLE").
  - (read) Very long craft-metaphor item names (background-ascii-caustics, loader-ascii-diffuse-fill, meter-matrix-scan). Items are tagged Core or Loud.
- **Our frames** (seen): `/lab/ns-ui`, seven items.

## What it can do, and what it can't

**The seven items we ran** (seen, in `/lab/ns-ui`; the browser pane was hidden, so motion was throttled):
- **background-ascii-caustics (`CausticVeil`):** a full ASCII field of bright caustic bands. Strong, and the best of the fields.
- **background-ascii-flow (`Slipstream`):** sparse slashes and dashes at angles, like rain or wind. Quieter.
- **background-ascii-dither (`AsciiDitherMedia`):** without `src` it animates its own noise field.
  - `mode="ascii"` draws it in `:-=+*#%@`; `mode="dot"` draws a halftone of white dots.
  - It resolves near the pointer (`cursorRadius`). It also takes an image URL; not tried.
- **chart-bar-halftone:** **renders nothing without `data`:** the default is `[]`, so you see only the title and "View table". Given `{ label, value }[]`, each bar is a halftone tile whose ink density tracks the value. Lovely, and the best piece here.
- **loader-ascii-diffuse-fill:** a large block of `@` and `%` glyphs filling in, with dotted columns. Big at its default size.
- **meter-matrix-scan:** a meter of white dots, five rows deep.
- **hero-particles-webgl (`ParticleHero`):** a soft three.js particle field behind a centred headline. Its default copy is ns-ui's own ("Interfaces with gravity."), so pass your own text.

**Install** (seen):
- **Self-contained.** Each item is one file (7 to 15 KB) with no registry dependencies. The ASCII and halftone pieces import only React. hero-particles-webgl adds `three` and `@react-three/fiber`, and one uses `motion`.
- **Tokens:** three items carry three colour tokens as `cssVars` (`--ns-muted`, `--ns-accent`, `--ns-accent-hover`, plus `@theme` entries for `text-ns-muted` and the like). The dark set has no accent.

**Where it fits** (read, our judgement from the trial):
- **A text-mode or print-texture field behind something:** background-ascii-caustics, or background-ascii-dither for a pointer-reveal. Compare with [textmode.js](textmode-js.md), which gives glyph-level control, and [Paper shaders](paper-shaders.md), which give GPU dither.
- **Data that should look printed:** chart-bar-halftone. Pass `data`.
- **Dot-matrix meters and ASCII loaders** for an instrument or terminal piece.

**From its index, not tried** (read): the other 535 items, including background-ascii-flow variants, scroll-particle-tunnel, gallery-coverflow-caustic, chart-bar-dither, chart-ridgeline-terrain, loader-spirograph-trace, empty-state-mezzotint, divider-teletext-mosaic and the mechanical controls (ratchets, escapements, drums). It's a single-author registry, so quality across 542 items is unchecked.

**Can't** (seen): `background-ascii-dither` draws only its ASCII ramp, in one colour per instance. See Not this.

## What we tried

### 2026-12-03: Seven items in the lab

- **Setup:** Next 16.4 and React 19.3.
- **Install:** registry JSON fetched from `https://design.helpmarq.com/r/<name>.json`, vendored into `components/lab-vendor/ns-ui/` (needs `three`, `@react-three/fiber` and `motion`, all already in the project).
- **Items:** background-ascii-caustics, background-ascii-flow, background-ascii-dither, chart-bar-halftone, loader-ascii-diffuse-fill, meter-matrix-scan and hero-particles-webgl.
- **Route:** `app/lab/ns-ui/`, at http://localhost:3010/lab/ns-ui: the seven items in a grid at their defaults, with seven days of sample data in the chart and the hero full width below.
- **Tokens:** put in `components/lab-vendor/ns-ui/ns-ui.css`, scoped to `.ns-scope`, imported only by the lab page.
- **What we saw:** caustics and the halftone chart were the strongest; no errors from the page.
- **What bit us:** chart-bar-halftone renders nothing without `data`. Three files needed rule-specific lint headers: `set-state-in-effect`, `purity`, `refs`, an unused variable and one `jsx-a11y` rule.

### 2026-12-03: Glyph-field comparison build

- **Route:** `app/lab/compare/glyph/ns-ui/`, three `AsciiDitherMedia` layers fed a per-cell mask, for the [glyph-field comparison](comparisons/glyph-fields.md).
- **What bit us:** only the ASCII ramp, one colour per instance; pink and teal came out dim and off-hue.

## Not this

- **For a glyph field of geometric marks** ([glyph-field comparison](comparisons/glyph-fields.md), 4th of 5, 3/10). `background-ascii-dither` draws only its ASCII ramp (`.:-=+*#%@`), in one colour per instance with alpha tied to brightness. There are no squares or brackets, and pink and teal come out dim and off-hue.
