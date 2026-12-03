---
name: Spark
use_it_for: Scanned or procedural Gaussian splat scenes with per-frame GPU effects, including pixel-art dioramas
category: [3D and splats]
tags: [splats, image, pixel art, dither, ripple, smooth, webgl2, three.js]
tried: yes
made_with: []
link: "https://sparkjs.dev"
price: Free
---

# Spark

## What it is

A three.js renderer for Gaussian splats (WebGL2) by World Labs. It handles procedural splats (`PackedSplats.pushSplat`) and a JS shader graph called "dyno" for changing splats on the GPU. It's the renderer the research brief recommends (docs/research/alive-ui-toolkit.md).

Source: https://github.com/sparkjsdev/spark · MIT

## How to recognise it

- **On screen** (seen): Gaussian splats: photographic 3D scenes made of soft, overlapping blobs, or procedural scenes built from splats (grass, terrain, clouds).
- **Gives it away** (seen): fuzzy, painterly edges up close, view-dependent shimmer as the camera moves, and no hard polygons.
- **Our frames** (seen): `/lab/spark` (a splat island) and the Last signal spike (`showcase/last-signal-spike.html`).

## What it can do, and what it can't

**In a standalone page** (seen, proved by the Generative Art thread on 2.4.0):

- **Loading:** it loads as one ESM file of about 3 MB from jsdelivr, with the WASM inlined. The importmap needs `three` and `three/addons/`, and three 0.180 works. It runs in a standalone page with no build step, so it can publish as a single artifact.
- **Speed:** a 500k-splat `.spz` loads in about 1–2.5 s. Drawing costs about 0.35 ms a frame at 320×240 on an RTX 5090.
- **Depth:** opaque three.js meshes and splats hide each other correctly with no setup.
- **Per-frame effects:** a dyno `objectModifier` (custom GLSL through `dyno.Dyno` with `globals` and `statements`) can crop, relight and run a ripple every frame. Set the uniforms, then call `mesh.updateVersion()` each frame.
- **Pixel art:** render into a small WebGLRenderTarget, then run a Bayer dither pass. The target is linear, so convert to sRGB in the post shader.
- **Limit:** `SplatEdit` with `MULTIPLY` blend and `SdfType.ALL` made the whole scan invisible. Relight in a dyno instead.
- **Limit:** `getBoundingBox()` is inflated by stray splats. Use percentiles of the splat centres from `forEachSplat` instead.

**In Next with React Three Fiber** (seen, proved by the Libraries thread on 2.4.0 with three 0.187.0 and React Three Fiber 9.8.2, in Next 16.4 with Turbopack):

- **It works in Next with Turbopack, from npm.** There was no WASM resolution error (the brief warned about webpack, not Turbopack). The only output was a three.js `Clock` deprecation warning from R3F and a shader compiler note (`signed/unsigned mismatch`).
- **R3F needs no wrapper library.**
  - Make one `new SparkRenderer({ renderer: gl })` from `useThree((s) => s.gl)`, and mount it and each `SplatMesh` with `<primitive object={…} />`.
  - R3F owns the camera and the loop; drive Spark from `useFrame`.
- **Load it client-only.** Put the canvas in a `"use client"` file loaded with `next/dynamic(…, { ssr: false })`, called from another client component.
- **Procedural splats.**
  - `new SplatMesh({ maxSplats, constructSplats: (packed) => packed.pushSplat(center, scales, quaternion, opacity, color) })` builds once.
  - 30,006 splats from an SDF sampler took about 190 ms in the browser, including sampling.
  - For the SDF to splats pipeline, write the sampler yourself (about 100 lines) and push the splats with `PackedSplats`.
- **Per-splat GPU effects through dyno.**
  - Write the effect as `dyno.dynoBlock({ gsplat: dyno.Gsplat }, { gsplat: dyno.Gsplat }, ({ gsplat }) => …)`, wrapping a `new dyno.Dyno({ inTypes, outTypes, statements })`.
  - `statements` returns GLSL lines from `dyno.unindentLines`, which already returns an array.
  - The GLSL edits the `Gsplat` struct: `center`, `scales`, `quaternion`, `rgba`, `index`, `flags`.
  - Drive it with `dyno.dynoFloat` uniforms: set `.value` each frame, then `mesh.updateVersion()`.
  - Pass the block as `objectModifier` in the constructor.
- **React lint.** Assigning `uniform.value` inside `useFrame` trips React's compiler rules (`react-hooks/immutability`), as does `performance.now()` in `useMemo` (`react-hooks/purity`). Build the mesh in a plain module that returns methods (`tick(time, pulse)`), and call those from the component.
- **Pixel art.** `<Canvas dpr={0.25} gl={{ antialias: false, alpha: false }}>` with `[image-rendering:pixelated]` renders at a quarter size (a 119 px canvas shown at 478 px) and gives clean blocks. Splat blending softens the baked toon bands, so add a quantise pass. Use our sRGB posterise on [postprocessing](postprocessing.md), not its stock `ColorDepthEffect`, which quantises in linear light.
- **Effect composers need an opaque canvas.** Rendered through postprocessing, Spark's splat blending leaves alpha below 1 in the buffer. A transparent canvas (R3F's default) then lets the page show through and darkens everything. Use `gl={{ alpha: false }}`.
- **troika text breaks splats.** A troika-three-text `<Text>` (via drei) in the same scene stopped Spark's splats rendering, with no error, and they didn't recover when it was removed. Use DOM labels projected over the canvas next to splats (see [troika-three-text](troika-three-text.md)).
- **Speed:** with the pane visible, the first splats appeared in under 4 s (including the dev-server compile), and the median frame was 8.3 ms at dpr 0.25 with a post pass. That's one reading, probably capped by the display's refresh rate. While the pane was hidden, frames were throttled (about 66 ms) and the first splats took 6–70 s. Run a chrome-devtools trace before relying on these numbers.

**From its docs and the brief** (read):

- **SparkRenderer has depth-of-field options:** `focalDistance`, `apertureAngle`, `blurAmount`. We haven't tried them.
- **Alternatives:** three's native `GaussianSplat` needs WebGPURenderer and is newer. Spark Radix is WebGPU-only and experimental.

**Assets and licences** (read):

- **SuperSplat:** downloads are CC BY 4.0 (they need a PlayCanvas login). Credit the author.
- **Quaternius animation library:** CC0. Usable for figures.
- **Spark's own demo scans:** no licence stated. Use them only for local tests, never in published work.

## What we tried

### 2026-12-01: Last signal spike (Generative Art thread)

- **Version:** 2.4.0, with three 0.180 from the importmap.
- **Install:** one ESM file from jsdelivr with an importmap for three and three/addons/.
- **Path:** `showcase/last-signal-spike.html` (plain three.js, Generative Art thread's worktree).
- **The piece:** "Last signal" (in progress): a pixel-art splat diorama of an overgrown rooftop with a satellite dish, whose pulse ripples through the weeds.
- **What we saw:** a 500k-splat `.spz` loaded in about 1–2.5 s and drew in about 0.35 ms a frame at 320×240.
- **What bit us:** `SplatEdit` with `MULTIPLY` made the whole scan invisible, and `getBoundingBox()` was inflated by stray splats.

### 2026-12-02: Splat island in the lab (Libraries thread)

- **Version:** 2.4.0, with three 0.187.0 and React Three Fiber 9.8.2, in Next 16.4 with Turbopack.
- **Install:** `npm i -E @sparkjsdev/spark@2.4.0 three@0.187.0` (in Next, with @react-three/fiber@9.8.2).
- **Route:** `app/lab/spark/` (R3F in Next). A floating island built from an SDF: a squashed body tapering to a root, a flat top and two boulders. Bounds after Inigo Quilez's distance functions.
  - **Sampling:** it's sampled into about 30k flat disc splats (normal from the SDF gradient, thin axis along it), with toon lighting and ambient occlusion baked into palette colours.
  - **Grass:** tufts are short stacks of thin upright splats.
  - **GPU effects:** one dyno modifier sways the grass and runs a pulse ring that lifts and lights the splats as it crosses the island.
  - **Controls:** `Send pulse` (or a click) triggers the pulse, `?px=0.25|0.5|1` sets the pixel ratio, and `?post=off|depth|srgb|dither` picks the colour pass (see [postprocessing](postprocessing.md)).
  - **Glass crystal and tuning panel:** a [drei](drei.md) `MeshTransmissionMaterial` crystal floats on the grass, and it refracts the splats; a [Leva](leva.md) panel tunes it and the orbit speed (`island-crystal.tsx`).
  - **Particles:** [three.quarks](three-quarks.md) throws a spark burst from the core on each pulse and keeps a few fireflies over the grass (`island-sparks.ts`).
  - **Label:** a HUD tag over the crystal is a DOM element projected from 3D each frame (`island-label.tsx`).
  - **Files:** `island-sdf.ts` (SDF and sampler), `pulse-modifier.ts` (dyno), `island-build.ts` (mesh plus `tick`), `island-scene.tsx` (R3F), `island-stage.tsx` (`next/dynamic` and controls).
- **What we saw:** the whole scene ran with a 2.0 ms median frame interval with the pane visible (RTX 5090).
- **What bit us:** a [troika](troika-three-text.md) `<Text>` stopped the splats rendering, and drei's `<Html>` rendered empty. React's compiler rules forced the mesh into a plain module, and a transparent canvas darkened everything under the post pass.
