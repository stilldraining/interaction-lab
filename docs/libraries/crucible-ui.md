---
name: Crucible UI
use_it_for: Marching-squares contours; sonar sweep with rings; Bayer dither stipple field
category: [Globes and maps, Shaders and backgrounds]
tags: [contour, ripple, hud, dither, noise field, glow, smooth, canvas 2d, webgl]
tried: yes
made_with: []
link: "https://crucibleui.com"
price: "Free; Pro $79 lifetime"
---

# Crucible UI

## What it is

Animated React components for dark interfaces (original shaders, physical motion, reduced-motion fallbacks) by Crucible; no person is credited and there's no public repo.

Source: no public repo · MIT (free registry components); Pro is a single-seat personal licence

## How to recognise it

- **On screen** (seen): dark-interface instrument effects: a live topographic contour map, a phosphor radar sweep with rings and blips, and Bayer-dithered stipple fields in two inks.
- **Gives it away** (seen): contour lines with a brighter index line every fifth one; a sonar with labelled range rings and a fading afterglow; chunky 8x8 dither cells.
- **Not to confuse with** (seen): d3 contours (static vector lines unless we animate them), textmode contours (made of glyphs).
- **Our frames** (seen): `/lab/instrument-panel`.

## What it can do, and what it can't

**What we saw** (seen, in `/lab/instrument-panel`):
- **Contour:** a live topographic map drawn with marching squares on Canvas 2D: thin lines, a brighter index line, slowly morphing terrain. It took our two colours through `colors`, and `lineGap` set the density.
- **Sonar:** a phosphor sweep with labelled range rings, decaying blips and a crosshair (`hud`).
- **Stipple:** an 8x8 Bayer dither field in two inks on OGL that bends around the pointer and drifts by itself when idle.
- **Can't** (seen): `stipple` takes no map, so it draws no shorelines, round dots or sizes. See Not this.

**From the registry pass** (read from its site, repo and registry index, 2 December 2026):
- **Registry:** 118 free items.
  - `contour`: marching-squares topographic contours (Canvas 2D);
  - `sonar`: a radar sweep with decaying blips and rings;
  - `stipple`: an 8x8 Bayer dither field in riso duotone (OGL);
  - backgrounds: `plasma`, `warp`, `corona`, `eclipse`, `ember`, `cathode`, `coalesce` (OGL);
  - also `bitmap` (an 8-bit loader), `haze` (a CSS progressive blur edge), `ripple`.
- **Tech:** OGL items run through an `ogl-canvas` harness, with shared hooks that cap DPR, respect reduced motion and pause when hidden. Most items need nothing, or only `ogl` or `motion`.
- **Pro:** 124 more components, $79 lifetime early-bird (the user's call).
- **Worth trying first:** `contour`, `sonar` and `stipple`, for contours and pulse rings.

## What we tried

### 2026-12-02: Instrument panel in the lab

- **Versions:** shadcn 4.21.4, in Next 16.4 and React 19.3. `stipple` added `ogl` (pinned 1.0.11).
- **Install:** `npx shadcn@latest add @crucible/contour @crucible/sonar @crucible/stipple`.
- **Files:** each item wrote its component to `components/crucible/`, and they share three hooks (`use-visibility-pause`, `use-reduced-motion`, `use-dpr-cap`) and `lib/ogl-canvas.tsx`. We moved them all to `components/lab-vendor/crucible/`.
- **Route:** `app/lab/instrument-panel/`, at http://localhost:3010/lab/instrument-panel: an instrument panel built from registry batch 1 (Crucible, Doto UI, Tactile UI, Cult UI, Bevel, Soundza and the SmoothUI stepper). Sound is off until its switch is on.
- **The scene:** Contour is the panel's backdrop behind the odometer; Sonar and Stipple are two of its three tiles.
- **What we saw:** all three ran as described above, with no console errors.
- **What bit us:** `sonar` and `stipple` position themselves `absolute inset-0 -z-10`. Give the parent `relative isolate`, or they fill the whole page behind its background. Our first sonar did, and looked blank. Four files break our React Compiler rules (`refs`, `set-state-in-effect`); each carries a one-line disable.

## Not this

- **For a dot map with coastlines** ([dot-field comparison](comparisons/dot-fields.md), last of 8, 1.5/10). `stipple` draws square Bayer blocks (`pixelSize` 2–16, whole pixels) over its own drifting fbm noise. It takes no map, so there are no shorelines or held-still land, and no round dots, sizes or twinkles.
