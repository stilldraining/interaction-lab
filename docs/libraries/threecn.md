---
name: threecn
url: https://threecn.dev
repo: https://github.com/ln-dev7/threecn
licence: MIT
cost: free
layers: [3D]
install: null
status: candidate
verdict: watch
good_for: [R3F scenes coloured by shadcn tokens, metaballs and Verlet cloth and refractive crystal, curl flow and strange attractor and warp tunnel and voronoi shatter]
tried_on: null
example: null
---

# threecn

## What it is

28 React Three Fiber scenes coloured at runtime from shadcn tokens (`--primary`, `--accent` and so on), by Leonel Ngoya (ln-dev7). 63 stars, pushed July 2026, so less active.

## How to recognise it

- **On screen:** 3D scenes in the page's own theme colours: metaballs, cloth, a refractive crystal, curl-noise flow, strange attractors, a warp tunnel, a dotted globe.
- **Gives it away:** classic three.js demo scenes recoloured with shadcn tokens.
- **From its own demos** (read from its pages, not seen running): https://threecn.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 28 items: `scene-container` (a theme-aware wrapper), `particle-field`, `metaballs`, `crystal` (refraction), `cloth` (Verlet), `aurora-ribbons`, `curl-flow`, `strange-attractor`, `warp-tunnel`, `voronoi-shatter`, `tesseract`, `globe`, `network-graph`, `boids`.
- **Needs:** `three`, `@react-three/fiber` and `@react-three/drei` (unpinned), which we already have.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@threecn`), passed on by the main thread.

## When to reach for it

A quick themed R3F scene. Try `scene-container` with `metaballs` or `cloth`.
