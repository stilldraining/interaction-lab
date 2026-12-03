---
name: Hazeglow
use_it_for: Slow, heavily grained gradient backgrounds for a hero, CTA or card, coloured from the theme
category: [Shaders and backgrounds]
tags: [shader, gradient, grain, blur, dither, ascii, halftone, pixels, smooth, webgl2]
tried: no
made_with: []
link: "https://hazeglow.dev"
price: "Free; Pro planned at $7 a month"
---

# Hazeglow

## What it is

Animated grainy and mesh-gradient backgrounds for React by Hazeglow (Jakub Šalmík), shipped as the `hazeglow` npm package (0.6.1, WebGL2, zero dependencies, about 13 KB gzipped). 17 stars, pushed October 2026. Candidate from the shadcn registry index (`@hazeglow`), passed on by the main thread.

Source: https://github.com/hazeglow/hazeglow · MIT (Lite component, core and generator); Pro not released

## How to recognise it

- **On screen** (seen in its demos): soft, blurry gradient glows with very heavy film grain: warm creams, blues and oranges over black, slowly drifting.
- **Gives it away** (seen in its demos): the grain is much coarser than Paper's, like a photocopy or film stock, and the blobs have no hard edges. Not to confuse with Paper's GrainGradient, which has finer grain and cleaner colour.
- **From its own demos** (seen in the browser, 2 December 2026): https://hazeglow.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 3 blocks wrapping the package: `gradient-hero`, `gradient-cta`, `gradient-card`.
- **Theming:** the items add `--hazeglow-1` to `--hazeglow-5` (light and dark) to map the gradient to the theme.
- **Effects:** grain, dither, ASCII, halftone, pixel, glass. `onUnsupported` fires without WebGL2. A generator at hazeglow.dev/generator emits configs.
- **Worth trying first:** `gradient-hero` and the generator.
- **Open question:** do its grain and dither-on-gradient looks give anything Paper shaders don't?

## What we tried
