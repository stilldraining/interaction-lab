---
name: scrollfx
url: "https://scrollfx-ui.vercel.app"
repo: "https://github.com/DhruvilChauahan0210/scrollfx"
licence: MIT
cost: free
layers: [motion, field]
install: null
status: candidate
verdict: try
good_for: [pen-plotter line art that draws itself on scroll, seeded flow fields and contours and globes, hatched charts and harmonographs, generative stamps seeded from names]
tried_on: null
example: null
---

# scrollfx

## What it is

Made by DhruvilChauahan0210; a folio of generative sections for React, Vue and Svelte, built on his own svg-scroll-draw package. Repo has 2 stars, last pushed 2026-11-19.

## How to recognise it

- **On screen:** Thin dark strokes on a paper-coloured sheet that a pen inks in as you scroll: a round flow field of several hundred strokes with a live stroke count, topographic maps, a wireframe globe, a tunnel of turning squares, moire rings, Lissajous knots, hatching under charts, spirals and fingerprints stamped from a name, and handwriting in a single-stroke script.
- **Gives it away:** Vermilion accent, plate numbers ("Pl. I"), printmaking language, and Hershey single-stroke handwriting.
- **Not visible in a clip:** Every item depends on svg-scroll-draw and the shared plotter lib.
- **From its own demos** (read from its pages, not seen running): https://scrollfx-ui.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 33 registry items: 3 libs (plotter, chart, ink), 16 blocks, 14 ui.
- Plotter lib: seeded generators for flow fields, contours, globes, tunnels, rosettes, harmonographs, spirals, Lissajous knots, ridgelines, routes and hatching. Blocks: hero-flow-field, feature-plates, bento-plotted, steps-route, cta-harmonograph, team-plotted, newsletter-plotted. Ink set: ink, ink-highlight, ink-divider, ink-frame, ink-progress, ink-stamp, ink-signature, ink-arrow. Chart set: line, area, bar, pie, radar, scatter, sparkline.
- Dependency: svg-scroll-draw ^2.29.0 on 32 items; no motion or three.
- Vue and Svelte versions exist too (shadcn-vue and shadcn-svelte CLIs); items are scroll-triggered, so a recording needs scripted scrolling.
- Free and MIT; the text says nothing about attribution beyond the licence.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@scrollfx`).

## When to reach for it

Reach for it when a generative piece should look like pen-plotter art drawing itself. Try hero-flow-field first, then the plotter lib directly.

**Shortlist #5** (3 December 2026), for "Self-drawing line art" in the [By need](README.md#by-need) table. The trial should answer: Do its plotter-style drawings (flow fields, harmonographs, contours) make a generative piece on their own?
