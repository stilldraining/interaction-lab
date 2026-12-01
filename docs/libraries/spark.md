---
name: Spark
url: https://sparkjs.dev
repo: https://github.com/sparkjsdev/spark
licence: MIT
cost: free
layers: [3D, field]
install: "npm i @sparkjsdev/spark (pin the version); or one ESM file from jsdelivr with an importmap for three and three/addons/"
status: tried
verdict: adopt
good_for: [gaussian splat scenes, procedural splats, pixel-art splat dioramas, per-frame splat effects via dyno shaders]
matches: [eddietree pixel splat dioramas, Splat Garden, "Last signal" (generative art)]
tried_on: 2026-12-01
example: showcase/last-signal-spike.html (Generative Art thread's worktree)
---

# Spark

## What it is

A three.js renderer for Gaussian splats (WebGL2) by World Labs. It handles procedural splats (`PackedSplats.pushSplat`) and a JS shader graph called "dyno" for changing splats on the GPU. It's the renderer the research brief recommends (docs/research/alive-ui-toolkit.md).

## What it can do, and what it can't

Proved by the Generative Art thread on version 2.4.0, 1 December 2026:

- **Loading:** it loads as one ESM file of about 3 MB from jsdelivr, with the WASM inlined. The importmap needs `three` and `three/addons/`, and three 0.180 works. It runs in a standalone page with no build step, so it can publish as a single artifact.
- **Speed:** a 500k-splat `.spz` loads in about 1–2.5 s. Drawing costs about 0.35 ms a frame at 320×240 on an RTX 5090.
- **Depth:** opaque three.js meshes and splats hide each other correctly with no setup.
- **Per-frame effects:** a dyno `objectModifier` (custom GLSL through `dyno.Dyno` with `globals` and `statements`) can crop, relight and run a ripple every frame. Set the uniforms, then call `mesh.updateVersion()` each frame.
- **Pixel art:** render into a small WebGLRenderTarget, then run a Bayer dither pass. The target is linear, so convert to sRGB in the post shader.
- **Limit:** `SplatEdit` with `MULTIPLY` blend and `SdfType.ALL` made the whole scan invisible. Relight in a dyno instead.
- **Limit:** `getBoundingBox()` is inflated by stray splats. Use percentiles of the splat centres from `forEachSplat` instead.

## What we made with it

- **"Last signal"** (in progress, Generative Art thread): a pixel-art splat diorama of an overgrown rooftop with a satellite dish, whose pulse ripples through the weeds.

## Assets and licences

- **SuperSplat:** downloads are CC BY 4.0 (they need a PlayCanvas login). Credit the author.
- **Quaternius animation library:** CC0. Usable for figures.
- **Spark's own demo scans:** no licence stated. Use them only for local tests, never in published work.

## When to reach for it

- **Use it for** any splat scene: scanned or procedural, with per-frame effects, or pixel-art post-processing.
- **For the SDF → splats pipeline,** write the sampler yourself (about 100 lines) and push the splats with `PackedSplats`.
- **Alternatives:** three's native `GaussianSplat` needs WebGPURenderer and is newer. Spark Radix is WebGPU-only and experimental.
