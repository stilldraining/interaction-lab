---
name: mewo
use_it_for: "Free WebGL 2 effects and scroll stages: venom text, picture clouds, spring dot grid, concave carousels. Reduced-motion safe"
category: [Shaders and backgrounds, Interface motion]
tags: []
tried: no
made_with: []
link: "https://www.mewo-ui.com"
price: Free
---

# mewo

## What it is

Animated React components and page sections for shadcn/ui, powered by Motion and GSAP, by xmustafa5 (repo 15 stars, last push 2026-11-02). 42 items; each installs only the dependency it needs.

Source: https://github.com/xmustafa5/mewo-ui · MIT

## How to recognise it

- **On screen:** thousands of small picture tiles forming rings and balls, a symbiote that crawls over your headline, a dotted field that scatters from the pointer, and image walls that curve around you in CSS 3D.
- **Gives it away:** picture tiles forming rings and balls, a symbiote crawling over a headline, and a cat whose hand chases the pointer.
- **Not visible in a clip:** many descriptions say raw WebGL 2, no dependencies, drawn in one call and idle when still; item names like venom, picture-cloud, picture-orbit, dream-cat, concave-carousel and scroll-portal.
- **From its own demos** (read from its pages, not seen running): https://www.mewo-ui.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 42 items (40 registry:ui and 2 registry:block). Dependencies are per item: ogl (pattern-waves, dream-cat), motion, @base-ui/react, and gsap with @gsap/react for scroll-stage. Several are raw WebGL 2 with no dependencies.
- Standouts: venom, pattern-waves, grainient, dot-grid, picture-cloud, picture-orbit, picture-wave, prism-carousel, concave-carousel, tilted-tiles, tile-reveal, scroll-portal, dream-cat.
- Every item respects prefers-reduced-motion per the registry description.
- Written for Tailwind CSS v4. Mostly picture-driven, so you supply the images.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@mewo`).

## When to reach for it

Reach for it when you want a WebGL gallery, scroll story or pointer field without pulling in three. Try `venom` and `picture-cloud` first.
