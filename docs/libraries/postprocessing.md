---
name: postprocessing
use_it_for: Full-screen effects on R3F scenes; our sRGB posterise and dither for pixel art. Needs an opaque canvas with splats
category: [3D and splats, "Dot, pixel and dither fields"]
tags: []
tried: yes
made_with: []
link: "https://github.com/pmndrs/postprocessing"
price: Free
---

# postprocessing

## What it is

pmndrs' effect composer for three.js WebGL. An `EffectComposer` runs passes; an `EffectPass` merges any number of `Effect`s into one shader. 6.39.6 supports three from 0.168 up to (not including) 0.188.

Source: https://github.com/pmndrs/postprocessing · Zlib

## How to recognise it

- **On screen:** full-screen effects over a 3D scene: bloom halos on bright parts, colour posterised into a few bands, dithered pixel art, vignettes.
- **Gives it away:** the whole frame shares one treatment, edges included; posterising in sRGB keeps mid-tones from crushing.
- **Our frames:** `/lab/spark` with `?post=` modes (pixel art and dither).

## What it can do, and what it can't

Tried on 2 December 2026 with three 0.187.0, React Three Fiber 9.8.2 and [Spark](spark.md) 2.4.0, on the splat island.

**How to use it without `@react-three/postprocessing`:**
- Make `new EffectComposer(gl, { frameBufferType: HalfFloatType })`, then add `new RenderPass(scene, camera)` and `new EffectPass(camera, effect)`.
- In R3F, take over rendering with `useFrame((_, delta) => composer.render(delta), 1)`. Any priority above 0 stops R3F's own render.
- Call `composer.setSize(width, height, false)` when R3F's `size` or `dpr` changes. Pass `false` so it doesn't restyle R3F's canvas.

**Custom effects are short.** Extend `Effect` with a GLSL `mainImage(inputColor, uv, out outputColor)` and a `Map` of uniforms. Our sRGB posterise with an optional 4×4 Bayer dither is about 30 lines.

**Two traps we hit:**
- **The output went dark with Spark in the scene,** even with a near no-op effect. The cause is alpha: Spark's splat blending leaves alpha below 1 in the composer's buffer. R3F's canvas is transparent by default, so the dark page showed through.
  - **Fix:** `<Canvas gl={{ alpha: false }}>` (an opaque canvas).
  - **Ruled out:** forcing alpha to 1 in the effect also fixed it. Switching to 8-bit buffers didn't. Skipping the final sRGB encode made the image wash out, which proved the composer already encodes.
- **`ColorDepthEffect` quantises in linear light,** before the final sRGB encode, so dark colours collapse. Our soil's linear values are 0.02–0.07, which round to 0 at 8 levels. For pixel art, quantise in sRGB instead: convert, quantise, convert back.
  - Use the exact piecewise sRGB curves. A plain 2.2 power lifted the near-black background up a whole level, so it showed grey.

**What we saw:**
- **sRGB posterise, 8 levels per channel:** flat bands of colour on the grass; correct greys and browns. The dark soil palette lands on only one or two levels, which is a palette choice, not a bug.
- **Posterise plus dither, 5 levels:** a clear retro Bayer texture. It also dithers the near-black background into a visible dot grid. Scale the dither down near black if that's unwanted.

**Speed:** with the pane visible, the island with a post pass at dpr 0.25 reported a median frame of 8.3 ms. That's a single reading on a fast GPU, probably capped by the display's refresh rate. Run a trace before relying on it.

**Not tried:** `PixelationEffect` (a low dpr does that job for free), LUT palettes, bloom.

## What we tried

*Before the reshape:* tried on 2026-12-02; install `npm i -E postprocessing@6.39.6`; example `app/lab/spark/_components/pixel-post.ts`.

`app/lab/spark/_components/pixel-post.ts`: the colour pass for the [Spark](spark.md) splat island. Pick it with `?post=` or the buttons under the island:
- `off`: R3F renders directly.
- `depth`: stock `ColorDepthEffect`, 12 bits (8 levels per channel), in linear light.
- `srgb`: our posterise at 8 levels in sRGB. This is the default.
- `dither`: our posterise at 5 levels with a 4×4 Bayer dither.

The mode list lives in `post-modes.ts`, which has no imports, so the server-rendered controls don't pull in three.js.

## When to reach for it

- **Any full-screen effect on an R3F or three.js scene:** palette quantise, dither, bloom, LUT grading, outlines.
- **Write a small custom `Effect`** rather than chaining stock ones when colour space matters.
- **Always use an opaque canvas** when splats or other premultiplied content go through it.
- **Not for plain pixelation:** a low `dpr` with CSS `image-rendering: pixelated` is cheaper.
- **Not for DOM effects:** for those, see [Paper shaders](paper-shaders.md) or [canvas-ui](canvas-ui.md).
