---
name: Yi UI
url: "https://yiui.dev"
repo: "https://github.com/Travins/yi-ui"
licence: MIT
cost: free
layers: [motion, field, 3d]
install: null
status: candidate
verdict: try
good_for: [character field backgrounds, dot-matrix WebGL globe, orbit and ripple graphics, scramble text decode]
tried_on: null
example: null
---

# Yi UI

## What it is

Yi UI by Travins (as the repo owner), a Chinese-first line-grid React component library on Base UI, distributed as a shadcn registry. Repo has 128 stars, last pushed 2026-11-23.

## How to recognise it

- **On screen:** Hairline borders, full-width grid lines, rulers and cross marks at intersections; square bar-style controls; concentric orbits and ripples; a dotted globe.
- **Gives it away:** The line-grid layout primitive with tick-ruler bands, the `bar-` control family, and Chinese-language item descriptions and number or region components.
- **From its own demos** (read from its pages, not seen running): https://yiui.dev

## What it can do, and what it can't

From its site, repo and registry index, Second look (3 December 2026). **Not tried yet.**

- 64 items. Standouts: glyph-field (adaptive canvas of theme-coloured characters), globe (dot-matrix WebGL via cobe with markers and arcs), orbit, ripple, shuffle-grid, text-animate (word rotation, scramble decode, highlight sweep), isometric-mark (extruded isometric line 3D), flow-diagram (flowing light dots), card-stack, marquee, xy-pad, angle-dial, control-panel (copies params as JSX).
- The rest is business scaffolding: auth, settings, sidebar, checkout and data-table templates, an AI chat panel, Chinese-specific inputs.
- Dependencies: motion, cobe, @base-ui/react, class-variance-authority, recharts, ai SDK, tanstack table.
- Free, MIT. Descriptions are in Chinese; components pause when off-screen.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@yiui`).

## When to reach for it

When a piece wants a quiet technical-drawing look with character-field or globe visuals. Try glyph-field and globe first.
