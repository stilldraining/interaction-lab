---
name: Fancy UI
use_it_for: A cursor-driven fluid field, a datamosh page transition or interface sounds for a showy piece
category: [Fluid and cursor effects, Shaders and backgrounds]
tags: [liquid, simulated, shader, pixels, dither, glass, confetti, trail, magnetic, ui sound, webgl2, glitch]
tried: no
made_with: []
link: "https://fancy-ui.rama.app"
price: Free
---

# Fancy UI

## What it is

Made by RamaHerbin (as credited). 155 animated components for Svelte 5, React and Vue 3 on Tailwind v4; the registry serves the React edition. Repo has 25 stars, last pushed 2026-12-02. Found in the shadcn registry directory pass (`@fancy-ui`).

Source: https://github.com/RamaHerbin/fancy-ui · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): showy effects: a Navier-Stokes fluid that swirls colour under the cursor, a corrupted-video datamosh page wipe, a dot-grid pixel landscape lit by a pointer lens, 3D text with WebGL displacement, GPU fireworks, liquid text, a pixel sun theme switch that spreads a dithered wave.
- **Gives it away** (read): the datamosh wipe, the cursor-driven fluid and the pixel sun theme switch. An opt-in sound engine means some items make noise.
- **Not visible in a clip** (read): item descriptions are long and spell out the technique (WebGPU HDR path with WebGL2 fallback, pretext-based line layout); the Claude for Open Source badge in the README.
- **From its own demos** (read from its pages, not seen running): https://fancy-ui.rama.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. All points are read.

- 161 registry items: 155 ui and 6 lib; also published as npm packages for Svelte, React and Vue.
- Standouts: `fluid-cursor`, `datamosh-transition`, `pixel-scene`, `displacement-text` (three), `noise-reveal` (three), `liquid-text`, `liquid-glass`, `frosted-glass`, `fireworks-hdr`, `magnetic-field`, `mosaic-glow`, `image-trail-cursor` (gsap, 18 variants), `editorial-engine` and `line-reveal` (`@chenglou/pretext`), `sun-switch`, `status-morph`, `sound`.
- Worth trying first: `fluid-cursor` and `datamosh-transition`. The open question is whether they look as good running as in its demos; probe them headless first (`npm run probe:gl`).
- Dependencies: `three` 0.183, `gsap`, `canvas-confetti`, `@chenglou/pretext` 0.0.5 (an early version).
- Free and MIT; no paid tier found; the repo has a GitHub sponsors link. React 18 and 19.
- Items depend on `internals-*` and `utils` libs that install with them. Check HDR and WebGPU paths in the target browser.

## What we tried
