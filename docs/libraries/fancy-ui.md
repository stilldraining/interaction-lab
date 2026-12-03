---
name: Fancy UI
url: "https://fancy-ui.rama.app"
repo: "https://github.com/RamaHerbin/fancy-ui"
licence: MIT
cost: free (GitHub sponsors link on the repo)
layers: [motion, field, sound]
install: null
status: candidate
verdict: try
good_for: [Fluid and HDR cursor simulations, Datamosh page transition, Pixel scenes and dithered theme switch, Opt-in synthesised interface sounds]
tried_on: null
example: null
---

# Fancy UI

## What it is

Made by RamaHerbin (as credited). 155 animated components for Svelte 5, React and Vue 3 on Tailwind v4; the registry serves the React edition. Repo has 25 stars, last pushed 2026-12-02.

## How to recognise it

- **On screen:** showy effects: a Navier-Stokes fluid that swirls colour under the cursor, a corrupted-video datamosh page wipe, a dot-grid pixel landscape lit by a pointer lens, 3D text with WebGL displacement, GPU fireworks, liquid text, a pixel sun theme switch that spreads a dithered wave.
- **Gives it away:** the datamosh wipe, the cursor-driven fluid and the pixel sun theme switch. An opt-in sound engine means some items make noise.
- **Not visible in a clip:** item descriptions are long and spell out the technique (WebGPU HDR path with WebGL2 fallback, pretext-based line layout); the Claude for Open Source badge in the README.
- **From its own demos** (read from its pages, not seen running): https://fancy-ui.rama.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 161 registry items: 155 ui and 6 lib; also published as npm packages for Svelte, React and Vue.
- Standouts: `fluid-cursor`, `datamosh-transition`, `pixel-scene`, `displacement-text` (three), `noise-reveal` (three), `liquid-text`, `liquid-glass`, `frosted-glass`, `fireworks-hdr`, `magnetic-field`, `mosaic-glow`, `image-trail-cursor` (gsap, 18 variants), `editorial-engine` and `line-reveal` (`@chenglou/pretext`), `sun-switch`, `status-morph`, `sound`.
- Dependencies: `three` 0.183, `gsap`, `canvas-confetti`, `@chenglou/pretext` 0.0.5 (an early version).
- Free and MIT; no paid tier found. React 18 and 19.
- Items depend on `internals-*` and `utils` libs that install with them. Check HDR and WebGPU paths in the target browser.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@fancy-ui`).

## When to reach for it

When a piece needs a cursor-driven fluid field, a transition effect or interface sounds. Try `fluid-cursor` and `datamosh-transition` first.

**Shortlist #2** (3 December 2026), for "Fluid, cursor and distortion effects" in the [By need](README.md#by-need) table. The trial should answer: Do `fluid-cursor` and `datamosh-transition` look as good running as in its demos? Probe them headless first (`npm run probe:gl`).
