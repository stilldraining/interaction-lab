---
name: Creative UI
url: https://ui.krutikraut.com
repo: https://github.com/krutikkkkkkkkk/creative-ui
licence: MIT
cost: free
layers: [material, motion]
install: null
status: candidate
verdict: watch
good_for: [art-directed 3D carousels, tear and scratch reveals, halftone and duotone image effects and grain overlay, a model for shipping Claude skills next to a registry]
tried_on: null
example: null
---

# Creative UI

## What it is

Art-directed image effects and carousels by Krutik Raut (Infinity Linkage), plus Claude skills shipped alongside. 35 stars, pushed 30 November 2026.

## How to recognise it

- **On screen:** art-directed image pieces: a DNA-helix carousel, a rotunda carousel, tear-away and scratch-card reveals, halftone and duotone images, marbled paper, grain overlays.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip:** it also ships Claude skills alongside the components.
- **From its own demos** (read from its pages, not seen running): https://ui.krutikraut.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 19 components: `dna-carousel`, `rotunda-carousel`, `billow-gallery`, `tear-reveal`, `scratch-card`, `halftone-image`, `duotone-image`, `marbled-paper`, `grain-overlay`. Most have no dependencies; two use the UI SDK beta.
- **How it ships skills:** not through `shadcn add`. Skills live in `registry/skills/<name>/`, are listed in a registry-item-shaped `skills.json`, and install with `npx skills add krutikkkkkkkkk/creative-ui --skill <name>` into `.claude/skills/<name>/`.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@creative-ui`), passed on by the main thread.

## When to reach for it

As a model for kit step 4: a registry for components, a skills manifest for agent skills. Try `grain-overlay` and `halftone-image`.
