---
name: Componentry
use_it_for: Dither gradients, ASCII art, WebGL liquid and cursor-driven image trails in one free registry
category: [Dot and dither fields, Glyph and ASCII fields]
tags: [pixels, dither, ascii, liquid, chrome, gradient, trail, magnetic, text reveal, scroll, carousel, canvas 2d]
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
- **Gives it away** (seen):
  - Square tiles with visible seams.
  - One colour per layer.
  - Changes that arrive in pairs of frames, because each new image decodes before it shows.
- **Not seen yet:** its other items.
- **Our frames** (seen): `app/lab/compare/terrain/componentry/` (comparison build).

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200, unless marked seen.

- (read) 56 registry items: 53 ui and 3 blocks (`gradient-hero-01`, `pricing-01`, `pricing-02`). The index lists no dependencies, so check each item.
- (read) Fields and shaders: `webgl-liquid`, `liquid-chrome`, `animated-gradient`, `aurora-flow`, `silk-aurora`, `prism-gradient`, `spectral-ribbon`, `dither-gradient` (canvas with Bayer matrix dithering).
- (read) Cursor and image: `image-trail` (gsap), `pixel-image-trail`, `image-ripple-effect`, `magnet-lines`, `text-repel`, `cursor-driven-particle-typography`, `fisheye-infinite-grid`, `liquid-glass-carousel` (gsap and three).
- (read) Text and scroll: `text-morph`, `kinetic-text-reveal`, `letter-cascade`, `scroll-choreography`, `scroll-based-velocity`.
- (read) Worth trying first: `dither-gradient` or `ascii-effect`, for dither, ASCII and cursor-reactive pieces.
- (read) Spotted dependencies: framer-motion (older name for motion), gsap, three, clsx and tailwind-merge. Several items use framer-motion rather than motion.
- (read) Free and MIT; no paid tier found.
- (seen) `dithered-logo` can't draw anything but squares (`fillRect`), takes only an image, draws one colour per instance, and never redraws on its own. See Not this.

## What we tried

### 2026-12-03: Dot-map comparison build

- **Route:** `app/lab/compare/terrain/componentry/`, for the [dot-field comparison](comparisons/dot-fields.md): eight `DitheredLogo` layers fed per-cell masks.
- **What we saw:** a mosaic of filled square tiles with 1–2 px dark seams and hard stair-step edges, one colour per layer.
- **What bit us:** every change is a new image, decoded asynchronously, so motion lags a frame and steps in pairs.

## Not this

- **For a dot field** ([dot-field comparison](comparisons/dot-fields.md), 7th of 8, 3.5/10). `dithered-logo` draws only squares (`fillRect`), takes only an image, one colour per instance, and never redraws on its own. Every change is a new image, decoded asynchronously, so motion lags a frame and steps in pairs.
