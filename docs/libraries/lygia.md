---
name: lygia
url: https://lygia.xyz
repo: https://github.com/patriciogonzalezvivo/lygia
licence: Prosperity Public License 3.0.0 (non-commercial; 30-day commercial trial) or paid Patron licence
cost: free for non-commercial use; commercial use needs a Patron licence
layers: [material, field]
install: npm i -E lygia@1.4.1
status: tried
verdict: idea bank
good_for: [noise and fbm and voronoi for lab shader prototypes, SDFs and palettes and dither as GLSL building blocks, generative shader fields on Paper's ShaderMount]
tried_on: 2026-12-02
example: app/lab/lygia/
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

## How to recognise it

- **On screen:** nothing on its own: it's GLSL functions. Its tell is the classic shader looks it makes easy: fbm noise, domain warping, Voronoi cells, Bayer dither.
- **Our frames:** `/lab/lygia`: a violet domain-warped field with teal Voronoi nodes and a pointer lens.

## What it can do, and what it can't

Tried on 2 December 2026 with 1.4.1 in Next 16.4, on Paper shaders' `ShaderMount` (WebGL2, GLSL 300 es).

**There's no GLSL import path in npm.** The package's `exports` only cover the WESL bundles. For GLSL you resolve the `#include` lines yourself. Ours is `app/lab/lygia/_lib/resolve-lygia.ts`, about 30 lines:
- A **server component** reads the installed `.glsl` files with `fs`.
- It inlines each include once, in order, and passes the finished source to the client as a prop.
- So nothing from lygia is copied into our repo, and lygia's licence header stays in each inlined file.
- Our four includes pulled in 18 files.

**What worked, unchanged, in GLSL 300 es:**
- `generative/fbm` (simplex, `FBM_OCTAVES` set by `#define` before the include);
- `generative/voronoi` (returns the cell point and distance; animated by a time argument);
- `color/palette` (Inigo Quilez's cosine palette);
- `color/dither/bayer`.

The program linked first time; no edits to lygia were needed.

**Watch out:**
- `ditherBayer(color, xy, levels)` quantises with lygia's `decimate`, so "levels 4" gives five values per channel (0, 64, 127, 191, 255) and "levels 2" gives three. We checked by reading pixels back.
- Cosine palettes drift in hue unless the phases (`d`) are close to equal. Our first try came out brown.
- Domain-warped fbm gets busy fast. Scale about 1.5 across the card and warp amounts near 1 read calmly; 2.6 and 3.5 looked like marble.

**Can't:** do anything on its own; it's functions only: no renderer, no uniforms, no React. Pair it with Paper's ShaderMount or three.js.

**Not measured:** GPU cost per frame (Paper's render call returned at once, so a timer query would be needed).

## What we made with it

`app/lab/lygia/`, at http://localhost:3010/lab/lygia: a "signal field" card (`_components/signal-field.tsx`, shader in `signal-field-shader.ts`).
- **The field:** violet domain-warped fbm, with a drifting voronoi lattice of teal nodes that ride the warp.
- **Pointer lens:** the pointer magnifies the field under it, calms the warp and brightens the nodes, with a faint rim. Motion springs feed `u_pointer` and `u_pull` through `setUniforms`.
- **Dither:** a Smooth / Bayer dither toggle with a levels slider (2–8).
- **Reduced motion:** the field holds still (`speed` 0).

## When to reach for it

- **Prototyping a shader field or material in the lab:** take the noise, SDF, palette or dither functions instead of writing them, through the server-side include resolver.
- **Stock looks without writing GLSL:** [Paper shaders](paper-shaders.md).
