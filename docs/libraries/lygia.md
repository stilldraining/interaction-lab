---
name: lygia
use_it_for: Noise, Voronoi, palette and dither functions for a hand-written shader field, inlined on the server
category: [Shaders and backgrounds]
tags: [shader, noise field, dither, gradient, simulated, webgl2]
tried: yes
made_with: []
link: "https://lygia.xyz"
price: Free for non-commercial use; commercial use needs a Patron licence
---

# lygia

## What it is

Patricio Gonzalez Vivo's shader library: hundreds of small functions in GLSL, HLSL, Metal, WGSL and WESL, covering:
- noise and generative patterns;
- SDFs;
- colour spaces, palettes and dither;
- blending, filters, lighting and sampling.

Each function is its own file that `#include`s what it needs, with include guards. 1.4.1 is 4.1 MB on npm.

**Licence:** the Prosperity Public License 3.0.0, read from the repo's `LICENSE.md`:
- Use is free for non-commercial work.
- Commercial use is limited to **one 30-day trial per company**.
- Anyone given a copy must also get the licence text.
- Commercial use after the trial needs the paid Patron licence.

We publish recordings, not code, so the licence doesn't limit the lab; it stays here as a fact.

Source: https://github.com/patriciogonzalezvivo/lygia · Prosperity Public License 3.0.0 (non-commercial; 30-day commercial trial) or paid Patron licence

## How to recognise it

- **On screen** (read): nothing on its own: it's GLSL functions. Its tell is the classic shader looks it makes easy: fbm noise, domain warping, Voronoi cells, Bayer dither.
- **Our frames** (seen): `/lab/lygia`: a violet domain-warped field with teal Voronoi nodes and a pointer lens.

## What it can do, and what it can't

**There's no GLSL import path in npm** (seen). The package's `exports` only cover the WESL bundles. For GLSL you resolve the `#include` lines yourself. Ours is `app/lab/lygia/_lib/resolve-lygia.ts`, about 30 lines:
- A **server component** reads the installed `.glsl` files with `fs`.
- It inlines each include once, in order, and passes the finished source to the client as a prop.
- So nothing from lygia is copied into our repo, and lygia's licence header stays in each inlined file.
- Our four includes pulled in 18 files.

**What worked, unchanged, in GLSL 300 es** (seen):
- `generative/fbm` (simplex, `FBM_OCTAVES` set by `#define` before the include);
- `generative/voronoi` (returns the cell point and distance; animated by a time argument);
- `color/palette` (Inigo Quilez's cosine palette);
- `color/dither/bayer`.

The program linked first time; no edits to lygia were needed.

**Watch out** (seen):
- `ditherBayer(color, xy, levels)` quantises with lygia's `decimate`, so "levels 4" gives five values per channel (0, 64, 127, 191, 255) and "levels 2" gives three. We checked by reading pixels back.
- Cosine palettes drift in hue unless the phases (`d`) are close to equal. Our first try came out brown.
- Domain-warped fbm gets busy fast. Scale about 1.5 across the card and warp amounts near 1 read calmly; 2.6 and 3.5 looked like marble.

**Can't** (seen): do anything on its own; it's functions only: no renderer, no uniforms, no React. Pair it with Paper's ShaderMount or three.js. For stock looks without writing GLSL, use [Paper shaders](paper-shaders.md).

**Not measured:** GPU cost per frame (Paper's render call returned at once, so a timer query would be needed).

## What we tried

### 2026-12-02: Signal field in the lab

- **Version:** 1.4.1, in Next 16.4, on Paper shaders' `ShaderMount` (WebGL2, GLSL 300 es).
- **Install:** `npm i -E lygia@1.4.1`, with includes inlined on the server by `app/lab/lygia/_lib/resolve-lygia.ts`.
- **Route:** `app/lab/lygia/`, at http://localhost:3010/lab/lygia: a "signal field" card (`_components/signal-field.tsx`, shader in `signal-field-shader.ts`).
  - **The field:** violet domain-warped fbm, with a drifting voronoi lattice of teal nodes that ride the warp.
  - **Pointer lens:** the pointer magnifies the field under it, calms the warp and brightens the nodes, with a faint rim. Motion springs feed `u_pointer` and `u_pull` through `setUniforms`.
  - **Dither:** a Smooth / Bayer dither toggle with a levels slider (2–8).
  - **Reduced motion:** the field holds still (`speed` 0).
- **What we saw:** fbm, voronoi, palette and Bayer dither worked unchanged; the program linked first time.
- **What bit us:** no GLSL import path in npm, so we wrote the include resolver. The Bayer levels count is off by one, our first palette came out brown, and strong warps looked like marble.
