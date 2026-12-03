---
name: Sora UI
url: "https://ui.soralabs.studio"
repo: "https://github.com/SoraLabsOSS/ui"
licence: MIT for original code; portions derived from Animate UI remain MIT + Commons Clause
cost: free
layers: [motion, material, field]
install: null
status: candidate
verdict: idea bank
good_for: [WebGPU and WebGL shader backgrounds, liquid metal surfaces, text scramble and fog reveals, cursor trails and pixel loaders]
tried_on: null
example: null
---

# Sora UI

## What it is

Made by SoraLabs (Alexsandr Senaviev credited in the licence). Motion-first React primitives for shadcn/ui, with Base UI and Radix variants. 76 registry items; the repo has 16 stars and was last pushed 2026-12-02.

## How to recognise it

- **On screen:** Flowing noise-driven line fields, liquid chrome surfaces, silk waves, text that materialises through turbulent fog or decodes from scrambled characters, particles that trail the cursor, images that sharpen from big pixels.
- **Gives it away:** Shader backgrounds (flowing line fields, liquid chrome, silk waves) and text that clears out of fog. Other shader kits look similar, so this is a soft tell.
- **Not visible in a clip:** `silk-background` and `flow-lines-background` use `vgpu` (WebGPU), `liquid-metal-background` is a hand-written WebGL2 shader, and standard controls come as `base-` and `radix-` twins. Shader items install under `registry/primitives/shaders/`.
- **From its own demos** (read from its pages, not seen running): https://ui.soralabs.studio

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 76 items. Standouts: `silk-background`, `flow-lines-background`, `liquid-metal-background`, `liquid-metal-button`, `fog-text-reveal`, `text-scramble`, `rolling-text`, `number-flow`, `particle-hover-button`, `cursor-trail-reveal`, `pixel-image-loader`, `progressive-blur`, `scroll-chapters`, `scroll-gallery`, `magnetic-cards`.
- Dependencies: `motion` (50 items), `gsap` with `@gsap/react` (8), `vgpu` and `@vgpu/wgsl` (WebGPU, 2), `lenis` (1), plus Base UI and Radix.
- The pricing page says free forever with no Pro plan and a commercial licence for unlimited projects. The two WebGPU items need a browser with WebGPU.
- Some parts derive from Animate UI and keep its MIT + Commons Clause terms. GitHub reports NOASSERTION.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@soralabs`).

## When to reach for it

Reach for it when a piece needs a shader background or a distinctive text reveal without writing GLSL. Try `liquid-metal-background` and `fog-text-reveal` first.
