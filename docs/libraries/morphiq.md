---
name: Morphiq
url: https://morphiq.prathampatel.design
repo: null
licence: Morphiq Free Licence v1 (custom; use in any end product; no republishing as components or a kit or registry); Pro items paid
cost: 22 items free; Pro $74 lifetime or $45 a year
layers: [field, material, motion]
install: null
status: candidate
verdict: watch
good_for: [cursor-reactive ASCII field, CMYK halftone with a loupe, caustic surface, error-diffusion bitmap dither, CRT channel switch over live DOM, focus peaking and brushed metal]
tried_on: null
example: null
---

# Morphiq

## What it is

29 interactive React components driven by physical models (optics, raster, type, mechanics) by Pratham Patel. There's no public repo; read the source through the registry.

## How to recognise it

- **On screen:** not seen running. From reading the source of two items: `ascii-field` is a dim grid of one character with a bright scrambling disc that follows the cursor, and `bitmap-noise` is one-colour 1-bit dither islands.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip:** Item names, and the fact that some items need GSAP.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 29 items; 22 free.
  - free: `ascii-field` (glyphs scramble around the cursor), `halftone-screen` (CMYK halftone with a loupe, WebGL2), `caustic-surface`, `bitmap-image` (true error-diffusion dither), `bitmap-noise`, `magnetic-field`, `channel-switch` (a CRT channel change; the children stay live DOM), `focus-peaking`, `brushed-metal`;
  - Pro (needs a key; the user's call): `prism-glass`, `weight-grid`, `smear-cursor`, `sonar-list`, `depth-of-field`, `shatter-reveal`, `liquid-transition`.
- **Tech:** mixed. Some items use `gsap`, one uses R3F, one `framer-motion`; others are Canvas 2D or WebGL2 with no dependencies. Files are plain `.jsx` with `.css`.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@morphiq`), passed on by the main thread.

## Not this

- **For a glyph or dither field driven by data** ([glyph-field comparison](comparisons/glyph-fields.md), ruled out at screening, 3 December 2026). `ascii-field` and `bitmap-noise` need GSAP, which isn't in the project and which we rejected. Neither takes per-cell input: one draws one-colour ASCII that scrambles only under the cursor, the other one-colour 1-bit noise.

## When to reach for it

Optical and print-process looks. Try `ascii-field` and `halftone-screen`.
