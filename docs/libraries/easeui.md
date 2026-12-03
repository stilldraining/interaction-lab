---
name: easeUI
use_it_for: A clean iOS-style interaction such as a dynamic island, hold to confirm or pull to refresh
category: [Interface motion, Toasts and card stacks]
tags: [plain ui, springy, toast stack, dynamic island, hold to confirm, rolling digits, text scramble, morph]
tried: yes
made_with: []
link: "https://easeui.dev"
price: "Free (54 components); Pro $99/year or $159 lifetime; Studio from $750"
---

# easeUI

## What it is

Made by rjcuff (copyright Ryan Cuff, as in the LICENSE). React components with spring and easing animation installed as source through the shadcn CLI. Repo has 23 stars, last pushed 2026-10-22.

Source: https://github.com/rjcuff/easeui · MIT (LICENSE file credits Ryan Cuff with portions by Saurabh Chauhan; GitHub reports it as unrecognised)

## How to recognise it

- **On screen** (seen, notification-stack in a comparison build on 3 December 2026): a card with flat blank sheets peeking behind it. On dismiss, the card fades and shrinks slightly in place in about 0.15 s, and the next card springs up from well below the stack. On hover the stack opens into a flat vertical list.
- **Gives it away** (seen):
  - A fade-and-shrink exit.
  - The next card rising from below rather than coming forward from behind.
  - Sheets that never move.
- **Our frames** (seen): `app/lab/compare/toast/easeui/` (comparison build).

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200, unless marked seen.

- **Registry** (read): 54 free registry items, all components.
- **Standouts** (read): `dynamic-island`, `morphing-search`, `notification-stack`, `expandable-tabs`, `hold-to-confirm`, `pull-to-refresh`, `number-ticker`, `theme-toggle`, `text-animation` (scramble, blur reveal, shimmer), `flowchart`, `pixel-loader`, `streaming-text`, `agent-loading-states`.
- **Worth trying first** (read): `dynamic-island`.
- **Dependencies** (read): `motion` on about 20 items, `next-themes` for theme-toggle.
- **Pro** (read): a separate paid set on pro.easeui.dev (23 components, blocks, templates): $99 per year or $159 lifetime for one seat. A Studio service starts from $750.
- **Install** (read): through standard shadcn CLI as source files; no extra package.
- **Can't** (seen): change the notification-stack exit. It's an opacity fade plus scale 0.96, hard-coded at 0.15 s. See Not this.

## What we tried

### 2026-12-03: Toast-stack comparison build

- **Route:** `app/lab/compare/toast/easeui/`: notification-stack, restyled through slots we added, for the [toast-stack comparison](comparisons/toast-stacks.md).
- **What we saw:** the card fades and shrinks in place in about 0.15 s, and the next card springs up from well below the stack. 5th of 6, 3/10.
- **What bit us:** the exit is hard-coded. Only the top item is mounted while collapsed, so the next card is a fresh mount that rises from below, and the sheets are empty shapes.

## Not this

- **For a stack whose card falls and the next comes forward** ([toast-stack comparison](comparisons/toast-stacks.md), 5th of 6, 3/10). Its exit is an opacity fade plus scale 0.96, hard-coded at 0.15 s. Only the top item is mounted while collapsed, so the next card is a fresh mount that rises from below, and the sheets are empty shapes.
