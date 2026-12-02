---
name: Cult UI
url: https://www.cult-ui.com
repo: https://github.com/nolly-studio/cult-ui
licence: MIT (free components); paid AI SDK Agents blocks
cost: free; paid block packs (prices not found)
layers: [material, field, motion]
install: null
status: candidate
verdict: try
good_for: [lens blur and edge blur, distorted and fluted glass, Paper-shader heroes (dithering, liquid metal, heatmap), lightboard dot display, rolling number]
matches: [depth-of-field blur, LED dot matrix, rolling digits, generative shader fields]
tried_on: null
example: null
---

# Cult UI

## What it is

Polished UI pieces, shader heroes and glass by Nolly Studio (credited @nolansym), mostly on Motion, some on Base UI, in a Vercel-like style. About 7,800 stars, pushed October 2026.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 307 entries: 154 components plus demos. Ten items use `@paper-design/shaders-react`, which we already run.
- **Items that match the Atlas:**
  - depth-of-field blur: `shader-lens-blur`, `edge-blur`;
  - glass: `distorted-glass`, `fluted-glass`;
  - shader fields: `hero-dithering`, `hero-liquid-metal`, `hero-heatmap`, `dither-image`;
  - LED dot matrix: `lightboard`, `canvas-fractal-grid`;
  - rolling digits: `rolling-number`.
- **No** contours, pulse rings or physics.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@cult-ui`), passed on by the main thread.

## When to reach for it

Glass, lens blur and shader heroes built on [Paper shaders](paper-shaders.md), a lighter route than three or ogl. Try `shader-lens-blur`, `distorted-glass` and `lightboard` first.
