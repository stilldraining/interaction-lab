---
name: Sora UI
use_it_for: Motion-first primitives plus shader backgrounds (silk, flow lines, liquid metal) and many text-reveal effects
category: [Shaders and backgrounds, Kinetic type]
tags: [shader, noise field, flow field, chrome, text reveal, text scramble, rolling digits, trail, blur, webgpu, webgl2]
tried: no
made_with: []
link: "https://ui.soralabs.studio"
price: Free
---

# Sora UI

## What it is

Made by SoraLabs (Alexsandr Senaviev credited in the licence). Motion-first React primitives for shadcn/ui, with Base UI and Radix variants. 76 registry items; the repo has 16 stars and was last pushed 2026-12-02. Found in the shadcn registry directory pass (`@soralabs`).

Source: https://github.com/SoraLabsOSS/ui · MIT for original code; portions derived from Animate UI remain MIT + Commons Clause

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): Flowing noise-driven line fields, liquid chrome surfaces, silk waves, text that materialises through turbulent fog or decodes from scrambled characters, particles that trail the cursor, images that sharpen from big pixels.
- **Gives it away** (read): Shader backgrounds (flowing line fields, liquid chrome, silk waves) and text that clears out of fog. Other shader kits look similar, so this is a soft tell.
- **Not visible in a clip** (read): `silk-background` and `flow-lines-background` use `vgpu` (WebGPU), `liquid-metal-background` is a hand-written WebGL2 shader, and standard controls come as `base-` and `radix-` twins. Shader items install under `registry/primitives/shaders/`.
- **From its own demos** (read from its pages, not seen running): https://ui.soralabs.studio

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. All points are read.

- 76 items. Standouts: `silk-background`, `flow-lines-background`, `liquid-metal-background`, `liquid-metal-button`, `fog-text-reveal`, `text-scramble`, `rolling-text`, `number-flow`, `particle-hover-button`, `cursor-trail-reveal`, `pixel-image-loader`, `progressive-blur`, `scroll-chapters`, `scroll-gallery`, `magnetic-cards`.
- Worth trying first: `liquid-metal-background` and `fog-text-reveal`, for a shader background or a distinctive text reveal without writing GLSL.
- Dependencies: `motion` (50 items), `gsap` with `@gsap/react` (8), `vgpu` and `@vgpu/wgsl` (WebGPU, 2), `lenis` (1), plus Base UI and Radix.
- The pricing page says free forever with no Pro plan and a commercial licence for unlimited projects. The two WebGPU items need a browser with WebGPU.
- Some parts derive from Animate UI and keep its MIT + Commons Clause terms. GitHub reports NOASSERTION.

## What we tried
