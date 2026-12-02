---
name: Crucible UI
url: https://crucibleui.com
repo: null
licence: MIT (free registry components); Pro is a single-seat personal licence
cost: 118 items free; Pro $79 lifetime early-bird
layers: [field, motion]
install: null
status: candidate
verdict: try
good_for: [marching-squares contours, sonar sweep with rings, Bayer dither stipple field, OGL shader backgrounds (plasma and warp and corona and eclipse and ember), progressive blur edge in CSS]
matches: [contours and pulse rings, generative shader fields, depth-of-field blur]
tried_on: null
example: null
---

# Crucible UI

## What it is

Animated React components for dark interfaces (original shaders, physical motion, reduced-motion fallbacks) by Crucible; no person is credited and there's no public repo.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 118 free items.
  - `contour`: marching-squares topographic contours (Canvas 2D);
  - `sonar`: a radar sweep with decaying blips and rings;
  - `stipple`: an 8x8 Bayer dither field in riso duotone (OGL);
  - backgrounds: `plasma`, `warp`, `corona`, `eclipse`, `ember`, `cathode`, `coalesce` (OGL);
  - also `bitmap` (an 8-bit loader), `haze` (a CSS progressive blur edge), `ripple`.
- **Tech:** OGL items run through an `ogl-canvas` harness, with shared hooks that cap DPR, respect reduced motion and pause when hidden. Most items need nothing, or only `ogl` or `motion`.
- **Pro:** 124 more components, $79 lifetime early-bird (the user's call).

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@crucible`), passed on by the main thread.

## When to reach for it

Contours and pulse rings, the Atlas field parts. Try `contour`, `sonar` and `stipple`.
