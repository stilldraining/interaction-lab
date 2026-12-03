---
name: three.js
use_it_for: Any 3D; TSL pixel and dither passes
category: [3D and splats]
tags: [3d mesh, pixels, dither, splats, three.js, webgl, webgpu]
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

- **On screen** (seen): anything 3D in WebGL. Its tell is polygons: crisp edges, shaded meshes, lights and shadows, a camera you can orbit.
- **Our frames** (seen): the scenes in `/lab/spark`.

## What it can do, and what it can't

**From the research brief** (read):
- TSL (node shaders) has `pixelationPass`, `bayerDither`, `posterize`.
- Native `GaussianSplat` since r186 (WebGPURenderer only).
- The existing Splat Garden uses plain r170 with its own splat approximation.

**From our trial** (seen):
- Use it under [React Three Fiber](react-three-fiber.md) for any 3D.
- R3F 9.8 on three 0.187 logs a `THREE.Clock` deprecation warning (R3F's clock); it's harmless.
- TSL and native `GaussianSplat` are still untried.

## What we tried

### 2026-12-02: Base for the Spark splat island

- **Version:** 0.187.0, with `@types/three@0.187.0` as a dev dependency.
- **Install:** `npm i -E three@0.187.0`.
- **Route:** `app/lab/spark/`, for the [Spark](spark.md) splat island, through [React Three Fiber](react-three-fiber.md).
- **What we used:** only the base for Spark: `Vector3`, `Quaternion` and `Color` for the sampler, and R3F's `WebGLRenderer`.
- **What bit us:** nothing beyond the harmless `THREE.Clock` deprecation warning from R3F.
