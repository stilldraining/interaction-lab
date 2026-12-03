---
name: shaderscn
url: https://www.shaderscn.com
repo: https://github.com/mnove/shaderscn
licence: MIT
cost: free
layers: [material, field]
install: null
status: candidate
verdict: skip
good_for: [ready shadcn sections built on Paper shaders, dithering and halftone heroes, grain gradient cards, liquid metal button and lens distortion and fluted glass]
tried_on: null
example: null
---

# shaderscn

## What it is

33 copy-paste shader sections and components for shadcn/ui by Marcello Novelli (mnove), built on [Paper shaders](paper-shaders.md), which we already use. 10 stars, pushed 16 November 2026.

## How to recognise it

- **On screen:** ready landing sections with Paper shader backgrounds: dithering heroes, halftone heroes, grain-gradient cards, liquid-metal buttons, fluted glass, water caustics, a dithered globe.
- **Gives it away:** the Paper shaders look (clean gradients, fine grain, two-tone dither) inside shadcn sections.
- **From its own demos** (read from its pages, not seen running): https://www.shaderscn.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 33 items (21 blocks, 12 components): `dithering-hero`, `halftone-hero`, `grain-gradient-card`, `mesh-gradient-background`, `dot-grid-background`, `pulsing-border-prompt`, `lens-distortion-card`, `liquid-metal-button`, `fluted-glass-app-download`, `image-dithering-team`, `smoke-ring-waitlist`, `water-caustics-hero`.
- **Paper shaders it wraps:** MeshGradient, GrainGradient, Dithering, ImageDithering, HalftoneDots, GodRays, Water, Heatmap, Warp, FlutedGlass, PulsingBorder, PaperTexture, SmokeRing, DotGrid, Waves, LiquidMetal, LensDistortion and more. Two globe heroes use `ShaderMount` with custom shaders.
- **Needs:** only `@paper-design/shaders-react`, plus shadcn button, input and label.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@shaderscn`), passed on by the main thread.

## When to reach for it

A finished section using a Paper shader, as a starting point. Try `grain-gradient-card` and `dithering-hero`; its two globe heroes show custom `ShaderMount` use.

**Verdict "skip"** (3 December 2026): Ready sections built on Paper shaders, which we use directly.
