---
name: Liquikit
use_it_for: Glass sliders, switches and segmented controls that should look the same in every browser
category: [Glass and refraction, Controls and dials]
tags: [glass, refraction, glow, plain ui, slider, switch, drag, svg]
tried: no
made_with: []
link: "https://liquikit.dev"
price: Free
---

# Liquikit

## What it is

37 glass components on Base UI with physically based refraction by Himanshu Aggarwal (aggarwal-h). 11 stars, pushed October 2026. Candidate from the shadcn registry index (`@liquikit`), passed on by the main thread.

Source: https://github.com/aggarwal-h/liquikit · MIT

## How to recognise it

- **On screen** (seen in its demos): glassy outlined shapes and icons on near-black, with refracting rims that glow (a yellow-rimmed pill, a magnifier, a cursor), plus glass sliders, switches and a draggable segmented pill.
- **Gives it away** (seen in its demos): refraction at the edges only, and glow on the rims.
- **From its own demos** (seen in the browser, 2 December 2026): https://liquikit.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 38 entries: `slider` (a glass knob that turns to liquid), `switch` (the knob lifts into a lens), `segmented-control` (a draggable glass pill), `toggle`, `button`, `glass` (the refraction engine), `all`. It installs into `components/liquikit/`.
- **Worth trying first:** `slider` and `switch`.
- **Tech:** a displacement map traced with Snell's law, applied as an SVG filter (it credits Chris Feijoo's kube.io article). Wrap an area in `GlassScope` and pass its background as `backdrop`. No WebGL.
- **Browsers:** the README claims Chrome, Safari 27 and Firefox 157 (untested by us).
- **Needs:** `@base-ui/react`; `motion` for a few.
- **Open questions for a trial:** does its Snell's-law refraction beat our layered-CSS rims frame by frame, and does it really work in Chrome on Windows?

## What we tried
