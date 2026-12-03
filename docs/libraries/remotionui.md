---
name: RemotionUI
url: "https://remotionui.com"
repo: "https://github.com/riaz37/remotion-ui"
licence: MIT
cost: free; a separate Memfind product at $4.99 is advertised on the site
layers: [motion, field, material]
install: null
status: candidate
verdict: try
good_for: [generative backgrounds rendered to MP4, shader and displacement transitions, pen-plotter and IK rig motion, kinetic text and captions]
tried_on: null
example: null
---

# RemotionUI

## What it is

Made by RemotionUI (repo owner riaz37) as copy-paste components for Remotion video projects. The repo had 94 stars and was last pushed 2026-12-02.

## How to recognise it

- **On screen:** finished video-style scenes: kinetic captions, animated charts, wipes that pixelate or warp between shots, drifting gradient and noise backgrounds, and a mechanical arm that draws strokes with a pen.
- **Gives it away:** it plays as scrubbable video compositions with timeline-perfect easing, not as an interactive page. The browser demos are Remotion players you scrub across.
- **From its own demos** (read from its pages, not seen running): https://remotionui.com/showcase

## What it can do, and what it can't

From its site, repo and registry index, Coverage gaps (3 December 2026). **Not tried yet.**

- `/r/registry.json` returned 404; the real index is `/r/index.json` with 254 entries: 131 ui, 86 blocks, 36 libs and 1 hook. The site and README quote 206 to 217 components.
- Generative standouts: `dither-field-bg`, `caustics-bg`, `aurora-bg`, `topographic-lines-bg`, `light-tunnel-bg`, `warp-bands-bg`, `grain-gradient-bg`, `particle-field`, `animated-noise-grain`, `text-reveal-shader`, `effector-field`, `slit-scan`, `scanline-crt`, `liquid-text-morph`, `scramble-text`.
- Motion libs: `mograph` (Cinema 4D-style cloners and falloffs), `ae-motion` (After Effects easing, wiggle, loops), `pen-plot`, `rig` and `ik-rig`, `displacement-transition`, `paper-shader`.
- Transitions: `grid-pixelate-wipe`, `chromatic-aberration-wipe`, `transition-liquid-warp`, `transition-light-leak`, among many wipes.
- 3D blocks: `device-mockup-3d`, `product-turntable-3d`, `text-extrude-3d`, `globe-points-3d`.
- Dependencies: `remotion` plus `@remotion/*` packages; it does not run in a plain Next page without Remotion. It has its own CLI (`remotion-ui`) as well as shadcn install. Remotion itself carries a separate company licence; licences do not gate the lab.
- Free and MIT.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@remotionui`).

## When to reach for it

Reach for it when a piece should be a deterministic rendered video rather than a live page. Try `dither-field-bg`, `effector-field` and `ik-rig` with `pen-plot` first.

**Shortlist #14** (3 December 2026), for "Video (MP4 compositions)" in the [By need](README.md#by-need) table. The trial should answer: Run with remocn's trial: are its frame-exact backgrounds and motion maths worth adding on top?
