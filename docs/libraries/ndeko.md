---
name: ndekoui
use_it_for: 1,216 items built on Base UI and motion where every state change animates; mostly app blocks. Check motion-presets and the agent-run pieces
category: [Controls and dials, Interface motion]
tags: []
tried: no
made_with: []
link: "https://ui.ndekocode.dev"
price: Free
---

# ndekoui

## What it is

React components by NdekoCode, built on Base UI, motion and Tailwind CSS 4, with an MCP server. Repo has 10 stars, last push 2026-11-26; the repo description counts 685 components, 66 blocks and 10 templates, while the site says 842 variants, 150 blocks and 21 templates.

Source: https://github.com/NdekoCode/ndekoui · MIT

## How to recognise it

- **On screen:** Standard app UI (buttons, inputs, selects, date pickers, tables, notifications) where entry, exit and layout changes are animated, plus agent chat and operations screens.
- **Gives it away:** Hatched and gradient-mesh placeholders.
- **Not visible in a clip:** Numbered variants such as button-58, input-43, notification-26 and card-07, and heavy Base UI plus motion use.
- **From its own demos** (read from its pages, not seen running): https://ui.ndekocode.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 1,216 registry items: 917 components, 171 blocks, 90 ui, 14 libs, 13 hooks, 10 themes. motion is used by 561 items, @base-ui/react by 132, plus date-fns, react-aria-components and dnd-kit for some.
- Shared helpers worth reading: motion-presets (easings and springs with reduced-motion fallbacks), seeded, speech-envelope, run-session and agent-run for scripted agent UIs.
- Items such as button-58 (hold two seconds to fill and confirm) and card-07 (rolling weekly figures) show the detail level; most variants are conventional UI.
- Large and mostly standard, so searching it with the MCP server beats browsing.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@ndeko`).

## When to reach for it

Reach for it when a scene needs a specific realistic app control or agent screen. Read `motion-presets` and try `button-58` first.
