---
name: Morphiq
use_it_for: Optical and print-process looks, such as a CMYK halftone with a loupe, a caustic surface or ASCII that scrambles under the cursor
category: [Dot and dither fields, Glyph and ASCII fields]
tags: [glyphs, ascii, text scramble, halftone, dither, liquid, crt, metal, gsap, webgl2]
tried: no
made_with: []
link: "https://morphiq.prathampatel.design"
price: "22 items free; Pro $74 lifetime or $45 a year"
---

# Morphiq

## What it is

29 interactive React components driven by physical models (optics, raster, type, mechanics) by Pratham Patel. There's no public repo; read the source through the registry. Candidate from the shadcn registry index (`@morphiq`), passed on by the main thread.

Source: no public repo · Morphiq Free Licence v1 (custom; use in any end product; no republishing as components or a kit or registry); Pro items paid

## How to recognise it

- **On screen** (read): not seen running. From reading the source of two items: `ascii-field` is a dim grid of one character with a bright scrambling disc that follows the cursor, and `bitmap-noise` is one-colour 1-bit dither islands.
- **Gives it away** (read): no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip** (read): Item names, and the fact that some items need GSAP.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 29 items; 22 free.
  - free: `ascii-field` (glyphs scramble around the cursor), `halftone-screen` (CMYK halftone with a loupe, WebGL2), `caustic-surface`, `bitmap-image` (true error-diffusion dither), `bitmap-noise`, `magnetic-field`, `channel-switch` (a CRT channel change; the children stay live DOM), `focus-peaking`, `brushed-metal`;
  - Pro (needs a key; the user's call): `prism-glass`, `weight-grid`, `smear-cursor`, `sonar-list`, `depth-of-field`, `shatter-reveal`, `liquid-transition`.
- **Worth trying first:** `ascii-field` and `halftone-screen`.
- **Tech:** mixed. Some items use `gsap`, one uses R3F, one `framer-motion`; others are Canvas 2D or WebGL2 with no dependencies. Files are plain `.jsx` with `.css`.

## What we tried

## Not this

- **For a glyph or dither field driven by data** ([glyph-field comparison](comparisons/glyph-fields.md), ruled out at screening, 3 December 2026). `ascii-field` and `bitmap-noise` need GSAP, which isn't in the project and which we rejected. Neither takes per-cell input: one draws one-colour ASCII that scrambles only under the cursor, the other one-colour 1-bit noise.
