---
name: Componentry
url: "https://componentry.fun"
repo: "https://github.com/harshjdhv/componentry"
licence: MIT
cost: free
layers: [motion, field, material]
install: null
status: candidate
verdict: try
good_for: [dither and ASCII image effects, WebGL liquid and glass backgrounds, cursor trails and magnetic fields, scroll choreography and text morphs]
tried_on: null
example: null
---

# Componentry

## What it is

Componentry is a set of interactive React and Tailwind components credited to harshjdhv on GitHub (676 stars, last push 2026-11-27), backed by the Vercel OSS Program.

## How to recognise it

- **On screen:** Dithered gradient fields, images rebuilt from ASCII characters, liquid WebGL hero backdrops, grids of lines turning to face the pointer, image trails behind the cursor.
- **Gives it away:** Items like `ascii-effect`, `dither-prism-hero`, `pixel-canvas`, `magnet-lines` and `spectral-ribbon` (a rainbow-fringed light ribbon on pure black).
- **From its own demos** (read from its pages, not seen running): https://componentry.fun

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 56 registry items: 53 ui and 3 blocks (`gradient-hero-01`, `pricing-01`, `pricing-02`). The index lists no dependencies, so check each item.
- Fields and shaders: `webgl-liquid`, `liquid-chrome`, `animated-gradient`, `aurora-flow`, `silk-aurora`, `prism-gradient`, `spectral-ribbon`, `dither-gradient` (canvas with Bayer matrix dithering).
- Cursor and image: `image-trail` (gsap), `pixel-image-trail`, `image-ripple-effect`, `magnet-lines`, `text-repel`, `cursor-driven-particle-typography`, `fisheye-infinite-grid`, `liquid-glass-carousel` (gsap and three).
- Text and scroll: `text-morph`, `kinetic-text-reveal`, `letter-cascade`, `scroll-choreography`, `scroll-based-velocity`.
- Spotted dependencies: framer-motion (older name for motion), gsap, three, clsx and tailwind-merge. Several items use framer-motion rather than motion.
- Free and MIT; no paid tier found.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@componentry`).

## When to reach for it

Reach for it for dither, ASCII and cursor-reactive pieces. Try `dither-gradient` or `ascii-effect` first.
