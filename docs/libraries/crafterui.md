---
name: Crafter UI
url: "https://crafterui.com"
repo: "https://github.com/SriSomanaath/crafterui"
licence: MIT
cost: free
layers: [motion, field, 3d, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [gooey liquid mercury menus and dials, shader and dither 3D carousels, cursor hit-testing hover, letter reveals with a tick sound]
tried_on: null
example: null
---

# Crafter UI

## What it is

Crafter UI is a set of motion and interaction components for React and Tailwind, credited to SriSomanaath (5 stars, last push 2026-08-19). Installed with the CLI and owned as source.

## How to recognise it

- **On screen:** liquid-metal blobs that pour out of buttons, carousels that melt cards together or bend them through a glass lens, a spiral of dithered cards, and a gallery you fly down.
- **Gives it away:** liquid-metal blobs pulled out with a finger drag; a carousel whose cards fuse into each other; a spiral of dithered cards.
- **Not visible in a clip:** item names starting mercury-, molten-ring-carousel and dither-helix-carousel.
- **From its own demos** (read from its pages, not seen running): https://crafterui.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 18 registry items, all registry:ui.
- Liquid: `mercury-surface` (headless gooey engine), `mercury-dial`, `mercury-menu`.
- Carousels: `glass-lens-carousel` (offscreen texture through an optical lens with colour fringing), `dither-helix-carousel`, `molten-ring-carousel`, `corridor-carousel` (pure CSS 3D), `hero-carousel`, `works-wheel`, `spine-accordion`.
- Behaviour: `super-hover` and `super-hover-list` (frame-by-frame cursor hit-testing), `dynamic-island`, `username-reel`, `countdown-timer` (NumberFlow), `letter-reveal` (synthesised tick), `handwritten-response`.
- Dependencies: motion in 8 items, plus @number-flow/react and radix tooltip; the shader items list none, so check each for raw WebGL.
- Free and MIT; no paid tier found. Small repo, so expect rough edges.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@crafterui`).

## When to reach for it

Reach for it for novel liquid, lens and dither carousel pieces. Try `mercury-menu` or `molten-ring-carousel` first.
