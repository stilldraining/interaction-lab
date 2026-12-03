---
name: Motion Lexicon
url: "https://motion-lexicon.pages.dev"
repo: "https://github.com/Ryan-yang125/motion-lexicon"
licence: MIT code; CC BY 4.0 for original editorial content
cost: free
layers: [motion, behaviour, 3d, field]
install: null
status: candidate
verdict: idea bank
good_for: [named motion primitives like spring and hold-to-confirm, scroll-driven hero and story blocks, image trail and distortion effects, 3D product viewer and globe]
tried_on: null
example: null
---

# Motion Lexicon

## What it is

A bilingual (English and Chinese) catalogue by Ryan-yang125 under the Motionboard name: 10 page blocks, 100 components and 44 motion primitives. Repo has 76 stars and was pushed 2026-12-02; the repo description is mostly about launch videos and a HyperFrames skill, with the registry as part of the site.

## How to recognise it

- **On screen:** Landing and dashboard blocks, plus components for image trails, pixelated and chromatic image transitions, a grid that bends around the cursor and a refractive glass surface.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip:** Items named primitive-spring, primitive-anticipation, primitive-easing and so on, with descriptions that read as rules ("Tune a physical spring response...") rather than looks.
- **From its own demos** (read from its pages, not seen running): https://motion-lexicon.pages.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 150 items (140 registry:ui and 10 registry:block). Dependencies: motion (147), gsap (2), three (2).
- Standouts: shader-hero, aurora-canvas, grid-distortion, fluid-glass-surface, dither-reveal-card, pixelated-image, chromatic-image, cursor-lens, image-trail, procedural-product-viewer and network-globe (both three), scroll-media-expansion, kinetic-heading, scroll-velocity.
- The primitive-* items teach a single behaviour each (spring, hold-to-confirm, drag-to-reorder, number-ticker).
- Descriptions are brief, so check source before relying on look. Ships an agent skill.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@motion-lexicon`).

## When to reach for it

Reach for it when you want a vocabulary of motion behaviours plus a few shader and 3D heroes. Try `primitive-spring` and `grid-distortion` first.
