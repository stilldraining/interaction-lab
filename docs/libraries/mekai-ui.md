---
name: Mekai UI
use_it_for: Free animated text effects, pointer-reactive backgrounds and game HUD pieces like XP and health bars
category: [Kinetic type, Shaders and backgrounds]
tags: []
tried: no
made_with: []
link: "https://ui.mekaigames.com"
price: Free for the 53 registry items; Pro (114 more components) EUR 31.20 once for one developer or EUR 159.20 for a team of up to 10
---

# Mekai UI

## What it is

Made by Mekai Games: 167 animated React components, of which the 53 free ones are in this registry. Repo has 3 stars, last push 2026-11-08.

Source: https://github.com/mekai-ui/mekai-ui · MIT (free components)

## How to recognise it

- **On screen:** text that decodes from glyphs or sharpens from blur, soft colour-blob and dot-grid backgrounds that react to the cursor, and chunky 8-bit game bars.
- **Gives it away:** chunky 8-bit XP and health bars next to text-decode and blur-in effects.
- **Not visible in a clip:** item names like scramble-text, blur-text, true-focus, plasma, grainient, magnet-lines, xp-bar and health-bar; the same effect names as ReactBits-style libraries but as small Motion components.
- **From its own demos** (read from its pages, not seen running): https://ui.mekaigames.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 53 free registry:ui items; 47 depend on motion, the rest need nothing.
- Standouts: scramble-text, blur-text, split-text, shiny-text, click-spark, glare-hover, aurora, plasma, orb, constellation, dot-grid, magnet-lines, folder, rolling-counter, xp-bar, health-bar, pixel-button.
- The backgrounds (plasma, orb, grainient) are listed as motion-only dependencies, so expect canvas or CSS rather than three or ogl; not verified in source.
- Pro tier is paid and not in this registry; the rest of the 167 are not installable here.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@mekai-ui`).

## When to reach for it

Reach for it when you want quick pointer-reactive text and backgrounds or game HUD pieces with no heavy dependencies. Try `plasma` and `health-bar` first.
