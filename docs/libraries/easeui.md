---
name: easeUI
url: "https://easeui.dev"
repo: "https://github.com/rjcuff/easeui"
licence: MIT (LICENSE file credits Ryan Cuff with portions by Saurabh Chauhan; GitHub reports it as unrecognised)
cost: free (54 components); Pro $99/year or $159 lifetime; Studio from $750
layers: [behaviour, motion]
install: null
status: candidate
verdict: try
good_for: [Dynamic island and morphing search layout animations, Hold-to-confirm and pull-to-refresh gestures, Notification stacks and expandable tabs, AI streaming and loading states]
tried_on: null
example: null
---

# easeUI

## What it is

Made by rjcuff (copyright Ryan Cuff, as in the LICENSE). React components with spring and easing animation installed as source through the shadcn CLI. Repo has 23 stars, last pushed 2026-10-22.

## How to recognise it

- **On screen:** A pill that reshapes between live-activity views, a circular search button that grows into a text field, a deck of notifications that fans out on hover, a theme switch that reveals the new theme as a growing circle, digits that roll one at a time.
- **Gives it away:** Registry descriptions are unusually specific about behaviour ("the same element reshaping via layout animation"), and a block of AI-interface parts: streaming-text, tool-approval, reasoning-disclosure, agent-loading-states.
- **From its own demos** (read from its pages, not seen running): https://easeui.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 54 free registry items, all components.
- Standouts: `dynamic-island`, `morphing-search`, `notification-stack`, `expandable-tabs`, `hold-to-confirm`, `pull-to-refresh`, `number-ticker`, `theme-toggle`, `text-animation` (scramble, blur reveal, shimmer), `flowchart`, `pixel-loader`, `streaming-text`, `agent-loading-states`.
- Dependencies: `motion` on about 20 items, `next-themes` for theme-toggle.
- Pro is a separate paid set on pro.easeui.dev (23 components, blocks, templates): $99 per year or $159 lifetime for one seat. A Studio service starts from $750.
- Install through standard shadcn CLI as source files; no extra package.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@easeui`).

## When to reach for it

When you want a clean version of an iOS-style interaction (island, hold-to-confirm, pull-to-refresh). Try `dynamic-island` first.
