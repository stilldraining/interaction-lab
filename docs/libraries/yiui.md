---
name: Yi UI
url: "https://yiui.dev"
repo: "https://github.com/Travins/yi-ui"
licence: MIT
cost: free
layers: [motion, field, 3d]
install: null
status: tried
verdict: watch
good_for: [character field backgrounds, dot-matrix WebGL globe, orbit and ripple graphics, scramble text decode]
tried_on: 2026-12-03
example: null
---

# Yi UI

## What it is

Yi UI by Travins (as the repo owner), a Chinese-first line-grid React component library on Base UI, distributed as a shadcn registry. Repo has 128 stars, last pushed 2026-11-23.

## How to recognise it

- **On screen** (glyph-field, seen in a comparison build on 3 December 2026): small, thin geometric font glyphs (■ □ ⌜ ╱ ·) scattered evenly at random across a non-square cell grid. Each glyph has its own random dimness, so the field reads as faint confetti or digital rain, with a few bright squares.
- **Gives it away:**
  - A uniform random scatter with no strands or shapes.
  - Every mark at a different brightness.
  - Cells taller than they are wide.
- **Not seen yet:** its globe, orbit, ripple and scramble-text items.
- **Our frames:** `app/lab/compare/glyph/yiui/` (comparison build).

## What it can do, and what it can't

From its site, repo and registry index, Second look (3 December 2026). **Not tried yet.**

- 64 items. Standouts: glyph-field (adaptive canvas of theme-coloured characters), globe (dot-matrix WebGL via cobe with markers and arcs), orbit, ripple, shuffle-grid, text-animate (word rotation, scramble decode, highlight sweep), isometric-mark (extruded isometric line 3D), flow-diagram (flowing light dots), card-stack, marquee, xy-pad, angle-dial, control-panel (copies params as JSX).
- The rest is business scaffolding: auth, settings, sidebar, checkout and data-table templates, an AI chat panel, Chinese-specific inputs.
- Dependencies: motion, cobe, @base-ui/react, class-variance-authority, recharts, ai SDK, tanstack table.
- Free, MIT. Descriptions are in Chinese; components pause when off-screen.

## What we made with it

A comparison build, 3 December 2026: `app/lab/compare/glyph/yiui/` (`glyph-field` with `flow-tone`).

## Not this

- **For a glyph field with structure** ([glyph-field comparison](comparisons/glyph-fields.md), last of 5, 2/10). Its `glyph-field` picks lit cells uniformly at random (a seeded LCG) with no mask or noise input. It gives each glyph a random 18–73% opacity, fixes cells at 1.2 × 1.65 of the font size, and runs on its own clock.

## When to reach for it

When a piece wants a quiet technical-drawing look with character-field or globe visuals. Try glyph-field and globe first.
