---
name: Liquefy UI
use_it_for: Springy glass sliders, switches, docks and toasts for a Chromium recording
category: [Glass and refraction, Controls and dials]
tags: [glass, refraction, plain ui, springy, slider, switch, dock, webgl]
tried: no
made_with: []
link: "https://liquefy-ui.com"
price: Free
---

# Liquefy UI

## What it is

40 transparent glass React components on Base UI with a WebGL core and spring physics, by the liquefy-ui contributors (sponsored via yu5ag). 8 stars, pushed 29 November 2026; npm `@liquefy-ui/core` 1.2.1. Candidate from the shadcn registry index (`@liquefy-ui`), passed on by the main thread.

Source: https://github.com/liquefy-ui/liquefy-ui · MIT

## How to recognise it

- **On screen** (seen in its demos): frosted, transparent panels with thick, bright, rounded bezels floating over swirling, colourful paint blobs; springy sliders, switches, docks and toasts.
- **Gives it away** (seen in its demos): the strong edge highlight and the colourful backdrop showing through, with a squash on moving thumbs. Full refraction only in Chromium (read).
- **From its own demos** (seen in the browser, 2 December 2026): https://liquefy-ui.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 40 items: `liquid-glass` (the bare material: refraction, frost, veil, bezel), `liquid-surface`, `liquid-slider`, `liquid-switch` (the thumb squashes as it travels), `liquid-segmented`, `glass-dock`, `liquid-toast`, `use-liquid-glass`.
- **Worth trying first:** `liquid-slider` and `liquid-switch`.
- **Tech:** one hidden WebGL canvas is copied into each component's 2D canvas, which avoids the browser's limit of about 16 contexts.
- **Browsers:** refraction uses an SVG `feDisplacementMap` in `backdrop-filter`, so Chromium renders it fully (our pane and Brave); Safari and Firefox fall back to a blurred CSS material.
- **Needs:** `@liquefy-ui/core` and `@base-ui/react`.

## What we tried
