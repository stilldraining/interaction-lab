---
name: vip/ui
url: "https://vip-ui.dev"
repo: "https://github.com/thevipinmishra/vip-ui"
licence: MIT
cost: free
layers: [behaviour, motion]
install: null
status: candidate
verdict: watch
good_for: [accessible React Aria controls, TanStack charts, motion text effects, colour and theme swatches]
tried_on: null
example: null
---

# vip/ui

## What it is

Made by thevipinmishra: accessible React components on React Aria and Tailwind v4 with fluid motion, charts and themes. The repo has 2 stars and was last pushed 2026-11-25.

## How to recognise it

- **On screen:** A clean, conventional product UI (dashboards, forms, date pickers, command palette) with subtle motion; charts in a shared TanStack style. A motion-effects category adds a border beam, text scramble, layout morph and icon swap.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip:** Built on `react-aria-components` and `tailwind-variants`, Phosphor icons on most items, and a 14-item `motion-effects` category (`border-beam`, `text-scramble`, `layout-morph`, `icon-swap`).
- **From its own demos** (read from its pages, not seen running): https://vip-ui.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- Registry has 292 items: 122 ui, 124 blocks, 31 themes, 11 fonts and 2 libs. 73 are chart examples (area, bar, line, streamgraph).
- Standouts: `animated-number`, `border-beam`, `text-scramble`, `text-reveal`, `text-shimmer`, `highlighter`, `layout-morph`, `marquee`, `presence-list`, `spotlight-card`, `signature-pad`, `color-wheel`, `chart`, `lightbox`, `carousel`.
- Dependencies: react-aria-components and tailwindcss-react-aria-components, @tanstack/charts, motion ^14, @zag-js packages, d3-shape; no three or canvas libraries.
- Installs themes, fonts and a base style as registry items, so it can change a project's look.
- MIT and free.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@vip-ui`).

## When to reach for it

Reach for it when a piece needs accessible standard controls or a TanStack chart base. Try `@vip-ui/text-scramble` or `@vip-ui/border-beam` first.
