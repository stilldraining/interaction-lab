---
name: Componentry
use_it_for: Dither gradients, ASCII art, WebGL liquid and cursor-driven image trails in one free registry
category: ["Dot, pixel and dither fields", Glyph and ASCII fields]
tags: []
tried: yes
made_with: []
link: "https://componentry.fun"
price: Free
---

# Componentry

## What it is

Componentry is a set of interactive React and Tailwind components credited to harshjdhv on GitHub (676 stars, last push 2026-11-27), backed by the Vercel OSS Program.

Source: https://github.com/harshjdhv/componentry · MIT

## How to recognise it

- **On screen** (`dithered-logo`, seen in a comparison build on 3 December 2026): a mosaic of filled square tiles, each with a 1–2 px dark seam, so any image reads as a spreadsheet-like grid. Edges are hard stair-steps, not dithered dots.
- **Gives it away:**
  - Square tiles with visible seams.
  - One colour per layer.
  - Changes that arrive in pairs of frames, because each new image decodes before it shows.
- **Not seen yet:** its other items.
- **Our frames:** `app/lab/compare/terrain/componentry/` (comparison build).

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 56 registry items: 53 ui and 3 blocks (`gradient-hero-01`, `pricing-01`, `pricing-02`). The index lists no dependencies, so check each item.
- Fields and shaders: `webgl-liquid`, `liquid-chrome`, `animated-gradient`, `aurora-flow`, `silk-aurora`, `prism-gradient`, `spectral-ribbon`, `dither-gradient` (canvas with Bayer matrix dithering).
- Cursor and image: `image-trail` (gsap), `pixel-image-trail`, `image-ripple-effect`, `magnet-lines`, `text-repel`, `cursor-driven-particle-typography`, `fisheye-infinite-grid`, `liquid-glass-carousel` (gsap and three).
- Text and scroll: `text-morph`, `kinetic-text-reveal`, `letter-cascade`, `scroll-choreography`, `scroll-based-velocity`.
- Spotted dependencies: framer-motion (older name for motion), gsap, three, clsx and tailwind-merge. Several items use framer-motion rather than motion.
- Free and MIT; no paid tier found.

## What we tried

*Before the reshape:* tried on 2026-12-03.

A comparison build, 3 December 2026: `app/lab/compare/terrain/componentry/` (eight `DitheredLogo` layers fed per-cell masks).

## Not this

- **For a dot field** ([dot-field comparison](comparisons/dot-fields.md), 7th of 8, 3.5/10). `dithered-logo` draws only squares (`fillRect`), takes only an image, one colour per instance, and never redraws on its own. Every change is a new image, decoded asynchronously, so motion lags a frame and steps in pairs.

## When to reach for it

Reach for it for dither, ASCII and cursor-reactive pieces. Try `dither-gradient` or `ascii-effect` first.
