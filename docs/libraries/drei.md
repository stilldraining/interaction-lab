---
name: drei
url: https://drei.docs.pmnd.rs
repo: https://github.com/pmndrs/drei
licence: MIT
cost: free
layers: [3D, material]
install: npm i -E @react-three/drei@10.7.9
status: adopted
verdict: adopt
good_for: [refractive glass (MeshTransmissionMaterial) that sees Spark splats, procedural environment lighting without HDR files, floating and idle motion (Float), R3F helpers before writing our own]
tried_on: 2026-12-02
example: app/lab/spark/_components/island-crystal.tsx
---

# drei

## What it is

pmndrs' helper library for React Three Fiber. It has hundreds of ready components: materials, controls, environment and lighting, text, loaders, staging. 10.7.9 needs R3F 9 and three 0.159 or newer; drei 11 was an alpha that conflicted with React 19.3.

## How to recognise it

- **On screen:** in a 3D scene, refractive glass objects with chromatic fringes, studio-like reflections without an HDR photo, and objects bobbing gently on their own.
- **Gives it away:** `MeshTransmissionMaterial` glass that bends whatever sits behind it (even splats), and softbox-shaped highlights from `Lightformer` panels.
- **Our frames:** `/lab/spark`: the floating glass crystal over the splat island.

## What it can do, and what it can't

Tried on 2 December 2026 with 10.7.9, R3F 9.8.2, three 0.187.0 and Spark 2.4.0.

**Install weight:** it added about 65 packages, including camera-controls, three-stdlib, three-mesh-bvh, troika-three-text, meshline, maath, hls.js and mediapipe. Bundlers only include what you import. One dependency, `stats-gl`, brings its own nested three 0.170; it only loads if you import `stats-gl` (drei's perf helpers).

**What worked:**
- **`MeshTransmissionMaterial`** on a floating octahedron gave real refraction (`samples={6}`, `resolution={256}`, `backside`).
  - **It sees Spark's splats.** Its own render of the scene into a buffer includes the SparkRenderer, so the grass splats show through the glass, refracted.
  - It also works under our postprocessing sRGB posterise pass: the glass gets quantised with the rest of the frame.
- **`<Environment>` with `<Lightformer>` panels** made procedural reflections with no HDR download (`resolution={64}`, `background={false}`). Without an environment the glass rendered solid black.
- **`<Float>`** bobs and turns a group with no code (`speed`, `rotationIntensity`, `floatIntensity`, `floatingRange`).
- **Props pass straight through,** so the crystal's `ior`, `thickness`, `chromaticAberration`, `roughness` and `distortion` came from a [Leva](leva.md) panel without any glue.

**Watch out:**
- **`<Html>`:** in the Spark island scene, its wrapper div appeared next to the canvas but its content never rendered (React 19.3). We project a DOM label ourselves instead.
- **`<Text>` (troika):** it stopped Spark's splats rendering (see [troika-three-text](troika-three-text.md)).
- **Glass over a dark background looks black.** Transmission shows what's behind it; place it in front of something.
- **The transmission render is a second full-scene render** at `resolution` px. Fine for one hero object; costly for many.

**Not measured:** frame cost (the pane was hidden and throttled), and the other drei components.

## What we made with it

`app/lab/spark/_components/island-crystal.tsx`: a glass crystal floating on the [Spark](spark.md) splat island, lit by three Lightformers (a white top strip, a green side panel, a pink ring). Toggle and tune it from the Leva panel; it works with every `?post=` mode.

## When to reach for it

- **With R3F, before writing a helper:** check drei first.
- **One hero glass object** (`MeshTransmissionMaterial`), and studio-like reflections without HDRs (`Environment` with `Lightformer`).
- **Lighter options:** for glass over DOM, use [canvas-ui](canvas-ui.md); for 2D glass looks, [Paper shaders](paper-shaders.md).
