---
name: Corr UI
url: "https://ui.corr.sh"
repo: null
licence: none stated
cost: free
layers: [motion, behaviour]
install: null
status: candidate
verdict: watch
good_for: [restrained Motion-wrapped primitives, NumberFlow animated numbers, drag-and-drop kanban and timeline blocks, EvilCharts chart wrappers]
tried_on: null
example: null
---

# Corr UI

## What it is

Corr UI is a registry of shadcn-based components and blocks built up over time; author and source repo not found. The site is a client-rendered page with little readable text.

## How to recognise it

- **On screen:** subdued, product-style components: animated buttons, disclosure panels, progress bars, shimmer skeletons and dashboard blocks.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip:** item names prefixed animated- (animated-number, animated-toggle-card, animated-disclosure) and chart items described as styled EvilCharts charts.
- **From its own demos** (read from its pages, not seen running): https://ui.corr.sh

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 60 registry items: 52 components and 8 blocks.
- Motion in 33 items: `animated-buttons`, `animated-list`, `animated-toggle-card`, `profile-avatar` (morphs into an overlay), `scroll-blur`, `typography-effects` (shimmer text and lyric-style word emphasis).
- `animated-number` uses @number-flow/react.
- Blocks and drag: `kanban`, `timeline`, `form-builder`, `availability`, `file-manager`, `mailbox` using @dnd-kit.
- 9 recharts-based chart items (area, bar, radar, sankey and more).
- Licence and cost not stated anywhere found.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@corr`).

## When to reach for it

Reach for it when you need a tidy Motion wrapper or a NumberFlow counter. Try `animated-number` or `profile-avatar`.
