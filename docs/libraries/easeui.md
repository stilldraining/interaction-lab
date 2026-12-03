---
name: easeUI
url: "https://easeui.dev"
repo: "https://github.com/rjcuff/easeui"
licence: MIT (LICENSE file credits Ryan Cuff with portions by Saurabh Chauhan; GitHub reports it as unrecognised)
cost: free (54 components); Pro $99/year or $159 lifetime; Studio from $750
layers: [behaviour, motion]
install: null
status: tried
verdict: idea bank
good_for: [Dynamic island and morphing search layout animations, Hold-to-confirm and pull-to-refresh gestures, Notification stacks and expandable tabs, AI streaming and loading states]
tried_on: 2026-12-03
example: null
---

# easeUI

## What it is

Made by rjcuff (copyright Ryan Cuff, as in the LICENSE). React components with spring and easing animation installed as source through the shadcn CLI. Repo has 23 stars, last pushed 2026-10-22.

## How to recognise it

- **On screen** (notification-stack, seen in a comparison build on 3 December 2026): a card with flat blank sheets peeking behind it. On dismiss, the card fades and shrinks slightly in place in about 0.15 s, and the next card springs up from well below the stack. On hover the stack opens into a flat vertical list.
- **Gives it away:**
  - A fade-and-shrink exit.
  - The next card rising from below rather than coming forward from behind.
  - Sheets that never move.
- **Our frames:** `app/lab/compare/toast/easeui/` (comparison build).

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 54 free registry items, all components.
- Standouts: `dynamic-island`, `morphing-search`, `notification-stack`, `expandable-tabs`, `hold-to-confirm`, `pull-to-refresh`, `number-ticker`, `theme-toggle`, `text-animation` (scramble, blur reveal, shimmer), `flowchart`, `pixel-loader`, `streaming-text`, `agent-loading-states`.
- Dependencies: `motion` on about 20 items, `next-themes` for theme-toggle.
- Pro is a separate paid set on pro.easeui.dev (23 components, blocks, templates): $99 per year or $159 lifetime for one seat. A Studio service starts from $750.
- Install through standard shadcn CLI as source files; no extra package.

## What we made with it

A comparison build, 3 December 2026: `app/lab/compare/toast/easeui/` (notification-stack, restyled through slots we added).

## Not this

- **For a stack whose card falls and the next comes forward** ([toast-stack comparison](comparisons/toast-stacks.md), 5th of 6, 3/10). Its exit is an opacity fade plus scale 0.96, hard-coded at 0.15 s. Only the top item is mounted while collapsed, so the next card is a fresh mount that rises from below, and the sheets are empty shapes.

## When to reach for it

When you want a clean version of an iOS-style interaction (island, hold-to-confirm, pull-to-refresh). Try `dynamic-island` first.
