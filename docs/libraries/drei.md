---
name: drei
use_it_for: R3F helpers; refractive glass that sees Spark splats, procedural environment lighting
category: [3D and splats, Glass and refraction]
tags: [3d mesh, glass, refraction, smooth, three.js]
tried: yes
made_with: []
link: "https://drei.docs.pmnd.rs"
price: Free
---

# drei

## What it is

pmndrs' helper library for React Three Fiber. It has hundreds of ready components: materials, controls, environment and lighting, text, loaders, staging. 10.7.9 needs R3F 9 and three 0.159 or newer; drei 11 was an alpha that conflicted with React 19.3.

Source: https://github.com/pmndrs/drei · MIT

## How to recognise it

- **On screen** (seen): in a 3D scene, refractive glass objects with chromatic fringes, studio-like reflections without an HDR photo, and objects bobbing gently on their own.
- **Gives it away** (seen): `MeshTransmissionMaterial` glass that bends whatever sits behind it (even splats), and softbox-shaped highlights from `Lightformer` panels.
- **Our frames** (seen): `/lab/spark`: the floating glass crystal over the splat island.

## What it can do, and what it can't

Seen on 2 December 2026 with 10.7.9, R3F 9.8.2, three 0.187.0 and Spark 2.4.0, unless marked read.

**Install weight** (seen): it added about 65 packages, including camera-controls, three-stdlib, three-mesh-bvh, troika-three-text, meshline, maath, hls.js and mediapipe. Bundlers only include what you import. One dependency, `stats-gl`, brings its own nested three 0.170; it only loads if you import `stats-gl` (drei's perf helpers).

**What worked** (seen):
- **`MeshTransmissionMaterial`** on a floating octahedron gave real refraction (`samples={6}`, `resolution={256}`, `backside`).
  - **It sees Spark's splats.** Its own render of the scene into a buffer includes the SparkRenderer, so the grass splats show through the glass, refracted.
  - It also works under our postprocessing sRGB posterise pass: the glass gets quantised with the rest of the frame.
- **`<Environment>` with `<Lightformer>` panels** made procedural reflections with no HDR download (`resolution={64}`, `background={false}`). Without an environment the glass rendered solid black.
- **`<Float>`** bobs and turns a group with no code (`speed`, `rotationIntensity`, `floatIntensity`, `floatingRange`).
- **Props pass straight through,** so the crystal's `ior`, `thickness`, `chromaticAberration`, `roughness` and `distortion` came from a [Leva](leva.md) panel without any glue.

**Watch out** (seen):
- **`<Html>`:** in the Spark island scene, its wrapper div appeared next to the canvas but its content never rendered (React 19.3). We project a DOM label ourselves instead.
- **`<Text>` (troika):** it stopped Spark's splats rendering (see [troika-three-text](troika-three-text.md)).
- **Glass over a dark background looks black.** Transmission shows what's behind it; place it in front of something.
- **The transmission render is a second full-scene render** at `resolution` px. Fine for one hero object; costly for many.

**Not measured:** frame cost (the pane was hidden and throttled), and the other drei components.

**When to use it:**
- (read) With R3F, check drei before writing a helper.
- (seen) One hero glass object (`MeshTransmissionMaterial`), and studio-like reflections without HDRs (`Environment` with `Lightformer`).
- (read) Lighter options: for glass over DOM, use [canvas-ui](canvas-ui.md); for 2D glass looks, [Paper shaders](paper-shaders.md).

## What we tried

### 2026-12-02: Glass crystal on the Spark island

- **Version:** 10.7.9, with R3F 9.8.2, three 0.187.0 and Spark 2.4.0.
- **Install:** `npm i -E @react-three/drei@10.7.9`.
- **Path:** `app/lab/spark/_components/island-crystal.tsx`, in `/lab/spark`.
- **The scene:** a glass crystal floating on the [Spark](spark.md) splat island, lit by three Lightformers (a white top strip, a green side panel, a pink ring). Toggle and tune it from the Leva panel; it works with every `?post=` mode.
- **What we saw:** real refraction that includes Spark's splats, and procedural reflections with no HDR download.
- **What bit us:** without an environment the glass rendered solid black. `<Html>` content never rendered (React 19.3), and troika `<Text>` stopped the splats rendering. Frame cost wasn't measured, as the pane was hidden and throttled.
