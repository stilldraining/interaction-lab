---
name: Yi UI
use_it_for: A quiet technical-drawing look with character-field and dot-globe visuals
category: [Glyph and ASCII fields, Globes and maps]
tags: [glyphs, dots, globe, arcs, ripple, isometric, text scramble, marquee, dial, webgl]
tried: yes
made_with: []
link: "https://yiui.dev"
price: Free
---

# Yi UI

## What it is

Yi UI by Travins (as the repo owner), a Chinese-first line-grid React component library on Base UI, distributed as a shadcn registry. Repo has 128 stars, last pushed 2026-11-23.

Source: https://github.com/Travins/yi-ui · MIT

## How to recognise it

- **On screen** (glyph-field, seen in a comparison build on 3 December 2026): small, thin geometric font glyphs (■ □ ⌜ ╱ ·) scattered evenly at random across a non-square cell grid. Each glyph has its own random dimness, so the field reads as faint confetti or digital rain, with a few bright squares.
- **Gives it away** (seen):
  - A uniform random scatter with no strands or shapes.
  - Every mark at a different brightness.
  - Cells taller than they are wide.
- **Not seen yet** (read only): its globe, orbit, ripple and scramble-text items.
- **Our frames** (seen): `app/lab/compare/glyph/yiui/` (comparison build).

## What it can do, and what it can't

From its site, repo and registry index, Second look (3 December 2026). All points are read.

- (read) 64 items. Standouts: glyph-field (adaptive canvas of theme-coloured characters), globe (dot-matrix WebGL via cobe with markers and arcs), orbit, ripple, shuffle-grid, text-animate (word rotation, scramble decode, highlight sweep), isometric-mark (extruded isometric line 3D), flow-diagram (flowing light dots), card-stack, marquee, xy-pad, angle-dial, control-panel (copies params as JSX).
- (read) Worth trying first: glyph-field and globe.
- (read) The rest is business scaffolding: auth, settings, sidebar, checkout and data-table templates, an AI chat panel, Chinese-specific inputs.
- (read) Dependencies: motion, cobe, @base-ui/react, class-variance-authority, recharts, ai SDK, tanstack table.
- (read) Free, MIT. Descriptions are in Chinese; components pause when off-screen.

## What we tried

### 2026-12-03: Glyph-field comparison build

- **Route:** `app/lab/compare/glyph/yiui/`, built with `glyph-field` and `flow-tone`, for the [glyph-field comparison](comparisons/glyph-fields.md).
- **What we saw:** a uniform random scatter of thin geometric glyphs, each at its own random dimness, in cells taller than they are wide.
- **What bit us:** it picks lit cells at random with no mask or noise input, so the field has no structure. It came last of 5 (2/10).

## Not this

- **For a glyph field with structure** ([glyph-field comparison](comparisons/glyph-fields.md), last of 5, 2/10). Its `glyph-field` picks lit cells uniformly at random (a seeded LCG) with no mask or noise input. It gives each glyph a random 18–73% opacity, fixes cells at 1.2 × 1.65 of the font size, and runs on its own clock.
