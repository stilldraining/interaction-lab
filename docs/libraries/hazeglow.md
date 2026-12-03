---
name: Hazeglow
use_it_for: Animated grainy and mesh gradients; dither and ASCII and halftone and pixel and glass looks on a gradient; theme-mapped gradient colours
category: [Shaders and backgrounds]
tags: []
tried: no
made_with: []
link: "https://hazeglow.dev"
price: "Free; Pro $7 a month (coming soon)"
---

# Hazeglow

## What it is

Animated grainy and mesh-gradient backgrounds for React by Hazeglow (Jakub Šalmík), shipped as the `hazeglow` npm package (0.6.1, WebGL2, zero dependencies, about 13 KB gzipped). 17 stars, pushed October 2026.

Source: https://github.com/hazeglow/hazeglow · MIT (Lite component, core and generator); Pro not released

## How to recognise it

- **On screen:** soft, blurry gradient glows with very heavy film grain: warm creams, blues and oranges over black, slowly drifting.
- **Gives it away:** the grain is much coarser than Paper's, like a photocopy or film stock, and the blobs have no hard edges. Not to confuse with Paper's GrainGradient, which has finer grain and cleaner colour.
- **From its own demos** (seen in the browser, 2 December 2026): https://hazeglow.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 3 blocks wrapping the package: `gradient-hero`, `gradient-cta`, `gradient-card`.
- **Theming:** the items add `--hazeglow-1` to `--hazeglow-5` (light and dark) to map the gradient to the theme.
- **Effects:** grain, dither, ASCII, halftone, pixel, glass. `onUnsupported` fires without WebGL2. A generator at hazeglow.dev/generator emits configs.

## What we tried

Nothing yet. Candidate from the shadcn registry index (`@hazeglow`), passed on by the main thread.

## When to reach for it

Grainy gradient backgrounds. Try `gradient-hero` and the generator.

**Shortlist #8** (3 December 2026), for "Shader background or fill" in the [By need](README.md#by-need) table. The trial should answer: Do its grain and dither-on-gradient looks give anything Paper shaders don't?
