---
name: Space UI
url: "https://www.spaceui.one"
repo: "https://github.com/usespaceui/ui"
licence: MIT (repo); Pro components are gated by licence
cost: free for 1,077 items; Pro $129 once (individual) or $499 once (10 seats)
layers: [motion, material, field, 3d]
install: null
status: candidate
verdict: idea bank
good_for: [shader and WebGPU surfaces, gooey and liquid controls, 3D orb loaders, morphing text and dither carousels]
tried_on: null
example: null
---

# Space UI

## What it is

Space UI, published under the usespaceui GitHub organisation (no individual credited on the pages I read). Motion-powered React, TypeScript and Tailwind components. 1,149 registry items; the repo has 68 stars and was last pushed 2026-10-11.

## How to recognise it

- **On screen:** Showpiece parts: volumetric shader cloud surfaces, mesh gradients, draggable blobs that merge into one gooey shape, elastic switches that stretch with velocity, particle orbs with nine 'cognitive' states, a WebGL cylindrical dither carousel, liquid-metal borders. Corners are squircles.
- **Gives it away:** Squircle corners on showpiece parts, and the merging gooey blobs and stretching switches.
- **Not visible in a clip:** Squircle package `@usespaceui/squircle`, registry names starting `components-spaceui-` or `block-`, an `isPro` flag on locked items. Its site also hosts side tools for sounds, 3D avatars, plush 3D cushions and a motion-template video studio.
- **From its own demos** (read from its pages, not seen running): https://www.spaceui.one

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 1,149 items, of which 72 are Pro and 1,077 are free; the many extras are primitives, 164 hooks, 25 libs and `demo-` items.
- Free standouts: `components-shader-cloud`, `components-shader-mesh-gradient`, `components-shader-paper-shader`, `components-orb-thinking`, `components-orb-bloop`, `components-spaceui-gooey-blobs`, `components-spaceui-liquid-switch`, `components-spaceui-liquid-metal-border`, `block-dither-carousel`, `components-spaceui-morphing-text`.
- Pro (served as `pro_component_locked` without a token): the fluid and silk shaders (`components-shader-fluid-distortion-image`, `components-shader-silk-gradient`), `components-spaceui-slosh-slider`, `components-spaceui-pixel-fill-button`, `components-spaceui-scatter-text`, `block-liquid-gooey-carousel`.
- Dependencies: `motion`, `vgpu` (WebGPU, with a `lib-gpu-runtime` item), `@paper-design/shaders-react`, Base UI, and `@usespaceui/*` packages for avatars and squircles. Installs pull in many small lib items.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@spaceui`).

## When to reach for it

Reach for it when you want shader surfaces, orbs and gooey controls ready-made. Try `components-shader-cloud` and `components-orb-thinking` first.
