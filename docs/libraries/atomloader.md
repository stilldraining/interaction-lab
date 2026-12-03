---
name: AtomLoader
url: "https://atomloader.roothq.tech"
repo: "https://github.com/HimanshuTamoli24/loader"
licence: MIT (site metadata and repo reference; GitHub API reports no licence file)
cost: free
layers: [motion]
install: null
status: candidate
verdict: try
good_for: [dot-matrix loaders, tiny pure CSS animations, pixel-pattern loading states, a playground to tune dot size and gap]
tried_on: null
example: null
---

# AtomLoader

## What it is

Made by HimanshuTamoli24 (as credited in the repo link). Lightweight CSS-animated dot-matrix loaders for React, one component per pattern. Repo has 16 stars; last push 2026-08-23.

## How to recognise it

- **On screen:** small grids of round dots lighting up in patterns: a pulse, orbit, spiral, radar sweep, ripple, matrix rain, checker flip. Monochrome in currentColor with an optional glow.
- **Gives it away:** small round-dot grids lit in patterns, grouped by outline shape (dot, grid, square, circle, ring, hex, triangle, spiral, wave, orbit).
- **Not visible in a clip:** pattern names ending in -loader such as dot-pulse-loader, grid-matrix-rain-loader and diamond-orbit-smooth-loader; a site playground with Dot size, Gap, Delay and Color controls.
- **From its own demos** (read from its pages, not seen running): https://atomloader.roothq.tech

## What it can do, and what it can't

From its site, repo and registry index, Registries 601–631. **Not tried yet.**

- 591 registry items: one universal atom-loader (500+ patterns) plus about 590 single-pattern loaders. Largest families are circle (45), triangle (40), abstract (35), square (30), hex (25), space (25).
- Standout items: atom-loader, dot-pulse-loader, grid-matrix-rain-loader, grid-radar-sweep-loader, diamond-orbit-smooth-loader, grid-spiral-traverse-loader.
- Pure CSS keyframes, no dependencies listed on the items. Props: pattern, dot size, gap, delay, colour, solid or glow.
- Installs to components/ui/<name>.tsx. Very small, but loaders only: no interaction, no canvas.
- Items are tiny; installing hundreds would bloat a project, so pick a few.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@atomloader`).

## When to reach for it

When a piece needs a dot-matrix texture or a loading beat that reads as pixel-grid. Try grid-matrix-rain-loader or the universal atom-loader with a pattern prop.

**Shortlist #9** (3 December 2026), for "Dot-matrix display or loader" in the [By need](README.md#by-need) table. The trial should answer: Do its CSS loaders match our DOM dots (Halogen Timer) closely enough to save writing patterns?
