---
name: lucide-animated
url: "https://lucide-animated.com"
repo: "https://github.com/pqoqubbw/icons"
licence: MIT
cost: free; optional sponsorship
layers: [motion]
install: null
status: candidate
verdict: idea bank
good_for: [icons that animate on hover, small live details in a UI scene, swapping static icons for alive ones]
tried_on: null
example: null
---

# lucide-animated

## What it is

Open-source set of animated React icons based on Lucide, powered by Motion, from the pqoqubbw/icons repo (8,333 stars, last push 2026-11-15). The registry lists 469 items, one per icon; Svelte, Vue and Angular ports exist by other authors.

## How to recognise it

- **On screen:** plain Lucide line icons (same stroke weight and shapes) that play a short hand-tuned motion when hovered: a bell swings, an arrow nudges, a check draws itself.
- **Gives it away:** the motion is per-part (the bell body and clapper move separately) rather than a generic scale or fade on the whole icon.
- **Not visible in a clip:** component names like ActivityIcon and BellIcon; imports from components/icons/<name>.
- **From its own demos** (read from its pages, not seen running): https://lucide-animated.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 469 registry items, all registry:ui, one icon each (for example activity, arrow-right, bell, circle-check, heart, settings, sun).
- Single dependency: motion. Install with `npx shadcn@latest add "https://lucide-animated.com/r/activity.json"` or the @lucide-animated namespace.
- Animates on hover; all standard SVG props are forwarded. Has an MCP endpoint at /mcp with search_icons, list_icons and get_icon.
- Free and MIT for personal and commercial use. Icons only: no layout, effects or fields.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@lucide-animated`).

## When to reach for it

Reach for it when a scene needs small icons that react to the pointer without hand-animating SVG paths. Try `activity` or `bell` first to see how the per-part motion is built.
