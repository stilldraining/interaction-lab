---
name: Cult UI
use_it_for: Distorted and fluted glass, Paper-shader heroes (dithering, liquid metal, heatmap) and polished Vercel-style pieces
category: [Kits and sections, Glass and refraction]
tags: [plain ui, glass, blur, shader, gradient, dither, chrome, led, rolling digits, three.js]
tried: yes
made_with: []
link: "https://www.cult-ui.com"
price: Free; paid block packs
---

# Cult UI

## What it is

Polished UI pieces, shader heroes and glass by Nolly Studio (credited @nolansym), mostly on Motion, some on Base UI, in a Vercel-like style. About 7,800 stars, pushed October 2026.

Source: https://github.com/nolly-studio/cult-ui · MIT (free components); paid AI SDK Agents blocks

## How to recognise it

- **On screen** (seen for `shader-lens-blur`; the rest read): polished Vercel-style pieces, glass and shader heroes; its `shader-lens-blur` draws a gradient shape with a circle around the pointer that inverts its colours.
- **Our frames** (seen): the lens tile in `/lab/instrument-panel`.

## What it can do, and what it can't

**What we saw** (seen, `shader-lens-blur` in `/lab/instrument-panel`):
- **It isn't a depth-of-field blur.** It's a three.js shader that draws a gradient shape (a triangle, chosen by `variation`) with a circle around the pointer that inverts its colours, plus a fixed caption. Look elsewhere for a depth-of-field blur.
- **It's configured through a jotai atom** (`configAtom`: variation, four colours, hover, size), and it reads the theme from `next-themes`.
- **Hydration mismatch:** it picks its caption colour from the theme while rendering, so the server and client HTML differ. Load it with `next/dynamic` and `ssr: false`.

**From the registry pass** (read from its site, repo and registry index, 2 December 2026):
- **Registry:** 307 entries: 154 components plus demos. Ten items use `@paper-design/shaders-react`, which we already run.
- **Items by look:**
  - depth-of-field blur: `shader-lens-blur`, `edge-blur`;
  - glass: `distorted-glass`, `fluted-glass`;
  - shader fields: `hero-dithering`, `hero-liquid-metal`, `hero-heatmap`, `dither-image`;
  - LED dot matrix: `lightboard`, `canvas-fractal-grid`;
  - rolling digits: `rolling-number`.
- **No** contours, pulse rings or physics.
- **Worth trying first:** `shader-lens-blur`, `distorted-glass` and `lightboard`. Its glass, lens blur and shader heroes are built on [Paper shaders](paper-shaders.md), a lighter route than three or ogl.

## What we tried

### 2026-12-02: Instrument panel in the lab

- **Versions:** shadcn 4.21.4, in Next 16.4. It added `jotai` (pinned 3.1.0); we already had `three` and `next-themes`.
- **Install:** `npx shadcn@latest add @cult-ui/shader-lens-blur`.
- **Files:** one file into `components/ui/`, moved to `components/lab-vendor/cult-ui/`.
- **Route:** `app/lab/instrument-panel/`, at http://localhost:3010/lab/instrument-panel: an instrument panel built from registry batch 1 (Crucible, Doto UI, Tactile UI, Cult UI, Bevel, Soundza and the SmoothUI stepper). Sound is off until its switch is on.
- **The scene:** the lens shape is the third tile, in our violet and teal.
- **What we saw:** not a depth-of-field blur, but a gradient triangle with a colour-inverting circle around the pointer.
- **What bit us:** a hydration mismatch from its theme-based caption colour (fixed by loading it with `next/dynamic` and `ssr: false`), and the `immutability` and `exhaustive-deps` lint rules; a one-line disable.
