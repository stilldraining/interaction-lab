---
name: three.js
use_it_for: Any 3D; TSL pixel and dither passes
category: [3D and splats]
tags: []
tried: yes
made_with: []
link: "https://threejs.org"
price: Free
---

# three.js

## What it is

The WebGL/WebGPU 3D library by mrdoob and contributors (r187 at research time).

Source: https://github.com/mrdoob/three.js · MIT

## How to recognise it

- **On screen:** anything 3D in WebGL. Its tell is polygons: crisp edges, shaded meshes, lights and shadows, a camera you can orbit.
- **Our frames:** the scenes in `/lab/spark`.

## What it can do, and what it can't

From the brief:
- TSL (node shaders) has `pixelationPass`, `bayerDither`, `posterize`, verdict **try**.
- Native `GaussianSplat` since r186 (WebGPURenderer only), verdict **try**.
- The existing Splat Garden uses plain r170 with its own splat approximation.

## What we tried

*Before the reshape:* tried on 2026-12-02; install `npm i -E three@0.187.0`; example `app/lab/spark/`.

Installed at 0.187.0, with `@types/three@0.187.0` as a dev dependency, for the [Spark](spark.md) splat island in `app/lab/spark/`, through [React Three Fiber](react-three-fiber.md). We used it only as the base for Spark: `Vector3`, `Quaternion` and `Color` for the sampler, and R3F's `WebGLRenderer`. TSL and native `GaussianSplat` are still untried. R3F 9.8 on three 0.187 logs a `THREE.Clock` deprecation warning (R3F's clock); it's harmless.

## When to reach for it

Under [React Three Fiber](react-three-fiber.md) for any 3D.
