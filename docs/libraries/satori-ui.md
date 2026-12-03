---
name: Satori UI
use_it_for: "15 motion pieces: keyboard, flip-clock, encoded-reveal, repelling-grid, kinetic-grid, fluid-shader, sphere-shader (Three.js bloom)"
category: [Kinetic type, Shaders and backgrounds]
tags: []
tried: no
made_with: []
link: "https://satoriui.site"
price: Free
---

# Satori UI

## What it is

Made by Satori UI (repo owner Harit007x); animated React components and complete design systems for shadcn/ui, with an MCP server. Repo has 0 stars, last pushed 2026-11-13.

Source: https://github.com/Harit007x/satoriui · MIT

## How to recognise it

- **On screen:** A full keyboard that lights up as you type and can type out text on a loop, a split-flap clock, text that scrambles then decrypts into place, a dot grid whose dots flee the cursor, a grid whose lines ripple on click, a glossy fluid background, a glowing 3D sphere with bloom.
- **Gives it away:** Pixel-arrow buttons and a neon cyberpunk button; shadcn re-skinned as Apple-like, monospaced workspace or editorial report looks.
- **Not visible in a clip:** Three "design systems" (cueit, skita, folio) that are scoped stylesheets.
- **From its own demos** (read from its pages, not seen running): https://satoriui.site

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 31 registry items: 15 components and 16 blocks. Components: keyboard, scroll-tracker, pro-button, typewriter-loop, cyberpunk-button, flip-clock, encoded-reveal, slide-up-reveal, blur-reveal, shimmer-text, kinetic-grid, repelling-grid, fluid-shader, sphere-shader, beacon-badge.
- Blocks are cueit, skita, folio (design systems) plus numbered page blocks (hero-01, dashboard-01, pricing-01 and so on).
- Dependencies: motion on 15 items; sphere-shader adds three, three-stdlib, @react-three/fiber and @react-three/drei.
- Free and MIT. Install is shadcn only; an early npm upload exists but is unmaintained.
- The repo owner mapping is based on the repo README naming satoriui.site.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@satoriui`).

## When to reach for it

Reach for it for a keyboard or grid hero and a bloom sphere. Try keyboard and repelling-grid first.
