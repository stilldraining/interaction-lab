---
name: Dots Engine
url: "https://dotsengine.dev"
repo: null
licence: MIT with the Commons Clause (you can use it in any app but not sell the items themselves)
cost: free
layers: [field, motion]
install: null
status: candidate
verdict: try
good_for: [generative dot-matrix patterns, Game of Life and flocking dot grids, dot loaders and progress marks, dot text and morphs]
tried_on: null
example: null
---

# Dots Engine

## What it is

Made by the author linked on the site as dobroslav_dev. The homepage shows an Engine Playground, and no public GitHub repo was found.

## How to recognise it

- **On screen:** grids of small dots that animate into spinners, orbiting rings, scanning sweeps, rippling waves, equaliser bars, raining dots and flocks, in square, round, hex or ring layouts.
- **Gives it away:** everything is one uniform dot grid with brightness changes only, and it can morph between patterns and render dot text such as clocks and departure boards.
- **From its own demos** (read from its pages, not seen running): https://dotsengine.dev

## What it can do, and what it can't

From its site, repo and registry index, Coverage gaps (3 December 2026). **Not tried yet.**

- 242 index entries: `dot-matrix` (core, canvas), `dot-matrix-svg`, `dot-matrix-dom`, `dot-matrix-webgl`, then pattern items each in 7 layouts (square, circle, rounded, ring, capsule, bar, hex).
- Patterns: orbit, spinner, pulse, breathe, scan, radar, spiral, bounce, equalizer, typing, wave, rain, sparkle, plasma, metaballs, forms, ripple, snake, helix, heartbeat, fill, progress, progress-ring, voice, marquee, life, sand, flock, reaction, swell, confetti, spectrum, check, cross.
- Generative standouts: `life-*`, `flock-*`, `sand-*`, `reaction-*`, `plasma-*`, `metaballs-*`.
- Depends on `@ui-sdk/core` and `@ui-sdk/react` at a beta version (0.1.0-beta.23). Patterns are baked once in a worker; WebGL recommended for large fields.
- Export patterns as a preset JSON or React code from the Playground. React and shadcn only.
- Free; Commons Clause forbids selling the items themselves.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@dots-engine`).

## When to reach for it

Reach for it when a piece needs a living dot grid. Try the `life`, `flock` and `metaballs` families, and `dot-matrix-webgl` for a large field.
