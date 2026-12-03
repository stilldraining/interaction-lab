---
name: Cult UI
use_it_for: Lens blur and edge blur; distorted and fluted glass; Paper-shader heroes (dithering, liquid metal, heatmap)
category: [Glass and refraction, Shaders and backgrounds]
tags: []
tried: yes
made_with: []
link: "https://www.cult-ui.com"
price: Free; paid block packs (prices not found)
---

# Cult UI

## What it is

Polished UI pieces, shader heroes and glass by Nolly Studio (credited @nolansym), mostly on Motion, some on Base UI, in a Vercel-like style. About 7,800 stars, pushed October 2026.

Source: https://github.com/nolly-studio/cult-ui · MIT (free components); paid AI SDK Agents blocks

## How to recognise it

- **On screen:** polished Vercel-style pieces, glass and shader heroes; its `shader-lens-blur` draws a gradient shape with a circle around the pointer that inverts its colours.
- **Our frames:** the lens tile in `/lab/instrument-panel`.

## What it can do, and what it can't

**Tried on 2 December 2026** with `shader-lens-blur` through shadcn 4.21.4, in Next 16.4.
- **It isn't a depth-of-field blur.** It's a three.js shader that draws a gradient shape (a triangle, chosen by `variation`) with a circle around the pointer that inverts its colours, plus a fixed caption. Look elsewhere for a depth-of-field blur.
- **It's configured through a jotai atom** (`configAtom`: variation, four colours, hover, size), and it reads the theme from `next-themes`.
- **Install:** one file into `components/ui/`, moved to `components/lab-vendor/cult-ui/`. It added `jotai` (pinned 3.1.0); we already had `three` and `next-themes`.
- **Hydration mismatch:** it picks its caption colour from the theme while rendering, so the server and client HTML differ. Load it with `next/dynamic` and `ssr: false`.
- **Lint:** `immutability` and `exhaustive-deps`; one-line disable.

**From the registry pass** (site, repo and registry index, 2 December 2026):

- **Registry:** 307 entries: 154 components plus demos. Ten items use `@paper-design/shaders-react`, which we already run.
- **Items by look:**
  - depth-of-field blur: `shader-lens-blur`, `edge-blur`;
  - glass: `distorted-glass`, `fluted-glass`;
  - shader fields: `hero-dithering`, `hero-liquid-metal`, `hero-heatmap`, `dither-image`;
  - LED dot matrix: `lightboard`, `canvas-fractal-grid`;
  - rolling digits: `rolling-number`.
- **No** contours, pulse rings or physics.

## What we tried

*Before the reshape:* tried on 2026-12-02; install `npx shadcn@latest add @cult-ui/shader-lens-blur`; example `app/lab/instrument-panel/`.

`app/lab/instrument-panel/`, at http://localhost:3010/lab/instrument-panel: an instrument panel built from registry batch 1 (Crucible, Doto UI, Tactile UI, Cult UI, Bevel, Soundza and the SmoothUI stepper). Sound is off until its switch is on. The lens shape is the third tile, in our violet and teal.

## When to reach for it

Glass, lens blur and shader heroes built on [Paper shaders](paper-shaders.md), a lighter route than three or ogl. Try `shader-lens-blur`, `distorted-glass` and `lightboard` first.
