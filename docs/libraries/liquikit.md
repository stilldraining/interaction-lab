---
name: Liquikit
url: https://liquikit.dev
repo: https://github.com/aggarwal-h/liquikit
licence: MIT
cost: free
layers: [material, behaviour]
install: null
status: candidate
verdict: try
good_for: [physically based glass refraction (Snell's law displacement map), glass slider and switch and segmented control, claimed support in Chrome and Safari and Firefox]
tried_on: null
example: null
---

# Liquikit

## What it is

37 glass components on Base UI with physically based refraction by Himanshu Aggarwal (aggarwal-h). 11 stars, pushed October 2026.

## How to recognise it

- **On screen:** glassy outlined shapes and icons on near-black, with refracting rims that glow (a yellow-rimmed pill, a magnifier, a cursor), plus glass sliders, switches and a draggable segmented pill.
- **Gives it away:** refraction at the edges only, and glow on the rims.
- **From its own demos** (seen in the browser, 2 December 2026): https://liquikit.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 38 entries: `slider` (a glass knob that turns to liquid), `switch` (the knob lifts into a lens), `segmented-control` (a draggable glass pill), `toggle`, `button`, `glass` (the refraction engine), `all`. It installs into `components/liquikit/`.
- **Tech:** a displacement map traced with Snell's law, applied as an SVG filter (it credits Chris Feijoo's kube.io article). Wrap an area in `GlassScope` and pass its background as `backdrop`. No WebGL.
- **Browsers:** the README claims Chrome, Safari 27 and Firefox 157 (untested by us).
- **Needs:** `@base-ui/react`; `motion` for a few.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@liquikit`), passed on by the main thread.

## When to reach for it

Glass that should look the same in every browser. Try `slider` and `switch`.

**Shortlist #3** (3 December 2026), for "Glass" in the [By need](README.md#by-need) table. The trial should answer: Does its Snell's-law refraction beat our layered-CSS rims frame by frame, and does it really work in Chrome on Windows?
