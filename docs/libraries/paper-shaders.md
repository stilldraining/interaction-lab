---
name: Paper shaders
use_it_for: Animated shader backgrounds and fills behind DOM UI, and our own GLSL effects with no WebGL setup
category: [Shaders and backgrounds, Dot and dither fields]
tags: [shader, gradient, grain, dither, halftone, noise field, glow, chrome, iridescent, liquid, smooth, webgl2]
tried: yes
made_with: ["[Task Toast Stack](https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY)"]
link: "https://shaders.paper.design"
price: Free
---

# Paper shaders

## What it is

A library of zero-dependency WebGL2 shaders from Paper ([paper.design](https://paper.design)), shipped as React components (`@paper-design/shaders-react`) on a vanilla core (`@paper-design/shaders`). Each shader is a `<div>` holding a canvas. Props become uniforms. Apache-2.0. Version 0.0.83 was published on 1 December 2026; the README asks you to pin the version, because it's pre-1.0.

Source: https://github.com/paper-design/shaders · Apache-2.0

## How to recognise it

- **On screen** (read): smooth, high-quality WebGL2 backgrounds and fills: mesh gradients, grain gradients, dithering, halftone dots, smoke rings, liquid metal, god rays, water caustics, pulsing borders.
- **Gives it away** (read): extremely clean gradients with fine film grain, Bayer-style dither in two colours, and effects that sit exactly inside a rounded card with no seams. Many landing pages use its MeshGradient and GrainGradient presets.
- **Not to confuse with** (read): Hazeglow (much heavier grain, softer blobs), ShaderGradient (3D glossy blobs).
- **Our frames** (seen): `/lab/paper-shaders`: an iridescent soap-film ring that wipes a card open, and a SmokeRing variant.

## What it can do, and what it can't

**What's in the box: 30 shaders** (read).
- Gradients: mesh, static mesh, static radial, grain.
- Fields: dithering, dot grid, dot orbit, halftone dots, halftone CMYK, simplex noise, perlin noise, neuro noise, voronoi, warp, waves, swirl, spiral, metaballs.
- Light and material: god rays, smoke ring, pulsing border, liquid metal, fluted glass, gem smoke, water, paper texture.
- Image effects: image dithering, lens distortion, heatmap.

Each shader has presets (for example `smokeRingPresets`), and the sizing props are shared by all of them: `fit`, `scale`, `rotation`, `offsetX/Y`, `originX/Y`, `worldWidth/Height`.

**It runs your own GLSL** (seen). `ShaderMount` takes any `fragmentShader` plus a `uniforms` object. Paper provides:
- the canvas, the WebGL2 context, the resize and DPR handling, and the animation loop;
- `u_time`, `u_resolution` and `u_pixelRatio`.

Paper's vertex shader runs underneath, so its `v_objectUV` and `v_patternUV` are available too. It pauses when the canvas is off screen (an IntersectionObserver) and when the tab is hidden. This is the most useful part: a custom effect costs about 50 lines of GLSL and no WebGL setup.

**You can animate it from Motion without React re-renders** (seen).
- `ref.current.paperShaderMount.setUniforms({ u_radius: r })` merges new values and renders.
- Drive it from `useMotionValueEvent(value, "change", …)`.
- `speed` (0 stops the loop) and `frame` (a fixed time) are props, and also `setSpeed` / `setFrame` on the mount.

**Things that bit us** (seen):
- **Memoise the `uniforms` object.** The React `ShaderMount` re-sends every uniform when the object changes. An inline object resets whatever Motion is driving on each render.
- **The stock components are `memo`'d on their props.** Any prop change rebuilds all their uniforms, including one you set imperatively. Keep colour arrays at module level, and change props only between animations.
- **Precision must match.** Paper's vertex shader is `mediump`, so a `highp` fragment shader has to declare `uniform mediump vec2 u_resolution;`. Otherwise the program fails to link and the console shows an unhandled `getAttribLocation` error.
- **The mount is async.** `paperShaderMount` is undefined for the first tick, so guard with `?.`. **Mount it before you need it:** a `setUniforms` call made before the mount exists is simply lost, so an effect that mounts the shader at the moment it starts loses its first frames of uniforms.
- **It renders at 2× DPR or more by default** (`minPixelRatio`). A 352 px card got a 700 px canvas even at DPR 1. Lower `minPixelRatio` or `maxPixelCount` for big fields or pixel-art looks.
- **Under `mix-blend-screen`, output opaque colour:** `fragColor = vec4(c, 1.0)`. The browser un-premultiplies the canvas, so alpha set to the brightest channel pushes the top channel to 1 and the band comes out fully saturated. Opaque black under a screen blend changes nothing, so alpha 1 costs nothing.
- **Each component is its own WebGL context.** Our page has four. Browsers cap contexts at around 16, so a grid of many shaders needs one shared canvas instead.

**What it can't do:**
- (seen) **Lock a stock shader to DOM geometry.** The stock shaders work in their own object space and distort it with noise. SmokeRing's edge wanders around its `radius` uniform, so it can't line up with a CSS mask. For exact alignment, write the GLSL yourself on `ShaderMount`.
- (read) **Draw over or distort live DOM.** It only paints its own canvas. For effects on real DOM, see [canvas-ui](canvas-ui.md).
- (seen) **Some looks aren't stock.** Study 6's orange "lattice walkers" (random walkers on a grid) have no stock shader. The nearest is `NeuroNoise`, which is organic and not grid-based. It would need custom GLSL on `ShaderMount`.
- (read) **`DotGrid` is static** (it has no `speed`), so it can't be a live LED matrix on its own.
- (seen) **Per-cell input.** Stock `Dithering`, `DotGrid` and `HalftoneDots` take none, so they can't draw a coastline or a timed flash.

**Server Components work** (seen). `<Dithering>`, `<Voronoi>` and `<NeuroNoise>` rendered from a Server Component with no `"use client"` wrapper, because the package's `ShaderMount` carries its own directive. Pass only serialisable props.

**Choosing** (from our trials, seen):
- **A stock component** when the look is the point and nothing needs to line up with the DOM: gradients, grain, dither, glow rings, pulsing borders, liquid metal.
- **`ShaderMount` with your own GLSL** when the effect must line up with layout (wipes, reveals, rings around elements) or when no stock shader fits. Use it rather than hand-writing WebGL for any one-off fragment shader.
- **Not for** 3D scenes ([React Three Fiber](react-three-fiber.md)), or a small dot or LED grid that reacts per cell: our canvas 2D parts (Halogen Timer, Vibe Select) are simpler and need no GPU.
- **It covers what [ShaderGradient](shadergradient.md) does** (read), so there's no need for that.

## What we tried

### 2026-12-01: Iridescent wipe and Study 6 looks in the lab

- **Version:** 0.0.83, in Next 16.4, React 19.3 and Turbopack.
- **Install:** `npm i -E @paper-design/shaders-react@0.0.83`.
- **Route:** `app/lab/paper-shaders/`, at http://localhost:3010/lab/paper-shaders.
- **Iridescent wipe** (from a1x45h's toast study): `_components/done-card.tsx`, `wipe-ring.tsx`, `film-ring-shader.ts`.
  - **What happens:** a task card's "Mark done" button collapses into a dark orb with a turning conic sheen. The orb bursts into a thin-film ring, pink to green to blue with twinkling specks. The ring sweeps past the far corner, and the "Done · Just now" state is revealed just behind its wavefront.
  - **How:** one Motion value (`radius`, in CSS px) drives both the shader uniform (through `setUniforms`) and a CSS `radial-gradient` mask on the done layer (through `useMotionTemplate`). That keeps the two locked together. Reduced motion skips straight to done.
  - **Two variants, compared with `?ring=`:** `film` (the default) is our own GLSL on `ShaderMount`. Everything is in card pixels, so the ring sits exactly on the reveal edge. It's the one to use. `smoke` is the stock `SmokeRing` in a square box centred on the orb, with `radius = px / side × 1.3`. It looks good, more organic and smoky, but its noisy edge wanders off the mask.
  - `?slow=8` plays the wipe eight times slower, for tuning and screenshots.
  - **Not matched to the clip.** Making later measured the reference frame by frame: the real band is wide and soft and crosses the card in about 185 ms (unverified: see below), with its radius growing as √t. This lab version's thin stroke and 0.95 s sweep are well off. The matched shader is in the task-toast stack (below).
- **Study 6 looks with stock shaders only** (art direction by dakshpixelup): `_components/study-six.tsx`.
  - **Green threshold dot field:** `Dithering` with `shape="simplex"`, `type="4x4"` and `size={3}`. It's close straight out of the box.
  - **Violet scatter:** `Voronoi` with dark cells and a lit `colorGap` (pink edges, teal glow). It reads as a cell-wall network; the reference is closer to scattered squares along flow lines.
  - **Orange lattice walkers:** `NeuroNoise` in orange as the nearest match. Not a match; needs custom GLSL.
- **What bit us:**
  - The card had to be `overflow-clip`, not `overflow-hidden`: `hidden` still makes a scroll container, and the SmokeRing variant's oversized layer scrolled the card sideways.
  - Inline `uniforms` objects, prop changes on `memo`'d stock components, a `highp` precision mismatch and the default 2× DPR (all in "Things that bit us" above).
- **Not measured:** frame time. The browser pane was hidden, so `requestAnimationFrame` was throttled. Run a chrome-devtools trace before putting several of these on one page in production.

### 2026-12-02: Task Toast Stack's soap-film ring

- **Where:** Making, from a1x45h's clip: `components/task-toast-stack/film-ring-shader.ts` and `film-ring.tsx`. It ships in the [Task Toast Stack](https://claude.ai/artifact/PSsdj6epS8p8APQfmsBLaY).
- **What we saw:** our own GLSL on `ShaderMount`, measured from the clip: a magenta tail outside the wavefront, a lavender peak on it, and a cool glow inside, pinker at the top and tealer at the lower left. Specks twinkle inside the ring.
- **How:** the radius grows as √t and crosses the card in about 185 ms. One Motion value drives the shader, the two CSS masks and an SVG displacement filter that bends the text ahead of the band. It sits under `mix-blend-screen` with opaque output. **Use this one, not the lab wipe, as the reference iridescent ring.**
- **What bit us:**
  - The async mount (c57d01a to 14bcf66): uniforms sent before the mount existed were lost. Fixed by keeping the ring's `ShaderMount` mounted from the start of the press, not from when the ring appears (`components/task-toast-stack/task-card.tsx`).
  - Alpha set to the brightest channel came out fully saturated under `mix-blend-screen`; opaque output fixed it.
- **Timing unverified** (noted 3 December 2026): X's MP4s have a variable frame rate, so frames extracted without an `fps=` filter make timings about 2.2× too slow. Re-measure from frames made with `npm run frames:ref`, which resamples, before trusting the 185 ms.

### 2026-12-03: Dot-field comparison build

- **What we saw:** in the [dot-field comparison](comparisons/dot-fields.md) it came 6th of 8. Our own GLSL on `ShaderMount` drew round dots, but at equal budget the interiors came out dark and the flash blobby and early.
- **What bit us:** stock `Dithering`, `DotGrid` and `HalftoneDots` take no per-cell input.

## Not this

- **As the dither for a multi-tone dot map** ([dot-field comparison](comparisons/dot-fields.md), 6th of 8, 3 December 2026). Stock `Dithering`, `DotGrid` and `HalftoneDots` take no per-cell input, so they can't draw a coastline or a timed flash. With our own GLSL on `ShaderMount` it drew round dots, but at equal budget the interiors came out dark and the flash blobby and early. Use it as a canvas for our GLSL, and prefer Canvas 2D for cell maps.
