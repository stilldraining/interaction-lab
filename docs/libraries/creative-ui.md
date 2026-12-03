---
name: Creative UI
use_it_for: Art-directed 3D carousels; tear and scratch reveals; halftone and duotone image effects and grain overlay
category: [Retro and print styles]
tags: [image, halftone, grain, paper, carousel]
tried: no
made_with: []
link: "https://ui.krutikraut.com"
price: Free
---

# Creative UI

## What it is

Art-directed image effects and carousels by Krutik Raut (Infinity Linkage), plus Claude skills shipped alongside. 35 stars, pushed 30 November 2026. Candidate from the shadcn registry index (`@creative-ui`), passed on by the main thread.

Source: https://github.com/krutikkkkkkkkk/creative-ui · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): art-directed image pieces: a DNA-helix carousel, a rotunda carousel, tear-away and scratch-card reveals, halftone and duotone images, marbled paper, grain overlays.
- **Gives it away** (read): no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip** (read): it also ships Claude skills alongside the components.
- **From its own demos** (read from its pages, not seen running): https://ui.krutikraut.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 19 components: `dna-carousel`, `rotunda-carousel`, `billow-gallery`, `tear-reveal`, `scratch-card`, `halftone-image`, `duotone-image`, `marbled-paper`, `grain-overlay`. Most have no dependencies; two use the UI SDK beta.
- **Worth trying first:** `grain-overlay` and `halftone-image`.
- **How it ships skills:** not through `shadcn add`. Skills live in `registry/skills/<name>/`, are listed in a registry-item-shaped `skills.json`, and install with `npx skills add krutikkkkkkkkk/creative-ui --skill <name>` into `.claude/skills/<name>/`. That makes it a model for kit step 4: a registry for components, a skills manifest for agent skills.

## What we tried
