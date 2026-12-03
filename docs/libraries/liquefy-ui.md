---
name: Liquefy UI
url: https://liquefy-ui.com
repo: https://github.com/liquefy-ui/liquefy-ui
licence: MIT
cost: free
layers: [material, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [the most complete glass control set (40 items), springy liquid slider and switch and segmented control, glass dock and toast, a bare glass material with refraction and frost props]
tried_on: null
example: null
---

# Liquefy UI

## What it is

40 transparent glass React components on Base UI with a WebGL core and spring physics, by the liquefy-ui contributors (sponsored via yu5ag). 8 stars, pushed 29 November 2026; npm `@liquefy-ui/core` 1.2.1.

## How to recognise it

- **On screen:** frosted, transparent panels with thick, bright, rounded bezels floating over swirling, colourful paint blobs; springy sliders, switches, docks and toasts.
- **Gives it away:** the strong edge highlight and the colourful backdrop showing through, with a squash on moving thumbs. Full refraction only in Chromium.
- **From its own demos** (seen in the browser, 2 December 2026): https://liquefy-ui.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 40 items: `liquid-glass` (the bare material: refraction, frost, veil, bezel), `liquid-surface`, `liquid-slider`, `liquid-switch` (the thumb squashes as it travels), `liquid-segmented`, `glass-dock`, `liquid-toast`, `use-liquid-glass`.
- **Tech:** one hidden WebGL canvas is copied into each component's 2D canvas, which avoids the browser's limit of about 16 contexts.
- **Browsers:** refraction uses an SVG `feDisplacementMap` in `backdrop-filter`, so Chromium renders it fully (our pane and Brave); Safari and Firefox fall back to a blurred CSS material.
- **Needs:** `@liquefy-ui/core` and `@base-ui/react`.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@liquefy-ui`), passed on by the main thread.

## When to reach for it

Springy glass controls for a Chromium recording. Try `liquid-slider` and `liquid-switch`.
