---
name: Fancy Components
url: https://fancycomponents.dev
repo: https://github.com/danielpetho/fancy
licence: MIT
cost: free
layers: [motion, behaviour]
install: null
status: candidate
verdict: try
good_for: [matter-js physics with draggable bodies, cursor-reactive variable-font text, pixel and image trails, scramble and 3D letter swaps, gooey and pixelate SVG filters]
tried_on: null
example: null
---

# Fancy Components

## What it is

A playful, experimental library of text, cursor, physics and SVG-path micro-interactions by Daniel Petho (danielpetho), on Motion and matter-js. About 3,300 stars, pushed November 2026.

## How to recognise it

- **On screen:** playful text and cursor toys: letters that fall and pile up with physics, text whose weight swells near the cursor, pixel and image trails behind the pointer, gooey and pixelate filters.
- **Gives it away:** typography that behaves like objects (bodies with gravity), and variable-font weight following the pointer.
- **From its own demos** (read from its pages, not seen running): https://fancycomponents.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 158 entries: 45 components, 11 hooks, 3 libs, the rest demos. Dependencies: `motion`, `matter-js` with `poly-decomp`, `lenis`, `svg-path-commander`.
- **Items:**
  - physics: `gravity`, `cursor-attractor-and-gravity`, `drag-elements`;
  - trails: `pixel-trail`, `image-trail`;
  - text: `variable-font-cursor-proximity`, `scramble-hover`, `scramble-in`, `vertical-cut-reveal`, `letter-3d-swap`, `text-along-path`;
  - filters: `pixelate-svg-filter`, `gooey-svg-filter`, `elastic-line`;
  - numbers: `basic-number-ticker`.
- **No** shaders, glass or dot matrix.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@fancy`), passed on by the main thread.

## When to reach for it

Physics and cursor-reactive type. Try `gravity`, `pixel-trail` and `variable-font-cursor-proximity` first.

**Shortlist #4** (3 December 2026), for "Physics" in the [By need](README.md#by-need) table. The trial should answer: Is its matter-js `gravity` item good enough for draggable bodies in a piece, against writing the physics ourselves?
