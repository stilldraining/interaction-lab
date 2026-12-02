---
name: Chamaac UI
url: "https://chamaac.com"
repo: "https://github.com/amarnathdhumal/chamaacui"
licence: MIT
cost: free
layers: [field, motion, 3d]
install: null
status: candidate
verdict: try
good_for: [WebGL shader backgrounds, physics-driven text, animated icon set, interactive grid backgrounds]
tried_on: null
example: null
---

# Chamaac UI

## What it is

Chamaac UI is a copy-and-paste collection of animated React components credited to amarnathdhumal (49 stars, last push 2026-11-26). Built on Tailwind and Motion.

## How to recognise it

- **On screen:** Full-bleed glowing shader backdrops (lightning, waves, liquid metal, cosmic nebula, warp-speed streaks), plus small animated line icons.
- **Gives it away:** Space and cosmic palette names (nebula, astral-flow, synthesis); a long run of `-icon` items that each animate on hover; a `gif-text` item that fills type with a GIF.
- **From its own demos** (read from its pages, not seen running): https://chamaac.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 90 registry items, all registry:component.
- Shader fields: `electric-mist`, `waves`, `liquid-chrome`, `nebula`, `astral-flow`, `synthesis`, `light-speed` (the last also needs @react-three/postprocessing); each needs three and @react-three/fiber.
- Others: `interactive-grid-background`, `dancing-letters` (physics-based text), `gif-text`, `text-loop`, `gauge`, `carousel` (3D), `dock`, `ai-input`, button variants, and about 60 animated icons.
- Motion is in 74 items; three in 9.
- Free and MIT; no paid tier found. Some items are thin (many near-identical arrow and chevron icons).

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@chamaac`).

## When to reach for it

Reach for it when a piece needs a ready WebGL backdrop. Try `liquid-chrome` or `synthesis` first.
