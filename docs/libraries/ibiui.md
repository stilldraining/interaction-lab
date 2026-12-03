---
name: ibiUI
url: "https://ui.ibidi.dev"
repo: null
licence: none stated; free items open, Pro items gated
cost: 20 free items; Pro $19/mo (yearly option 35% off)
layers: [motion, behaviour]
install: null
status: candidate
verdict: watch
good_for: [spring dock and magnetic button, AI chat and tool-approval widgets, toast stacks and drag-to-confirm]
tried_on: null
example: null
---

# ibiUI

## What it is

Made by ibidi (site is ui.ibidi.dev, titled ibiUI). Motion-first React, Tailwind and Motion components with MCP connectors. No source repo found. The directory marks its status as degraded.

## How to recognise it

- **On screen:** polished product widgets: a macOS-style dock that magnifies by pointer distance, a pill indicator gliding between tabs, collapsing notification stacks, a hold-to-approve gate, a receipt printer, an airport-style matrix clock.
- **Gives it away:** a Dynamic-Island-style widget, a receipt printer and a hold-to-approve gate.
- **Not visible in a clip:** every item depends on `motion` and most on `lucide-react`; the demo page labels each item free or pro, with a "Code & CLI" row; item names like `ai-tool-approval`, `mcp-connectors`, `dynamic-island`.
- **From its own demos** (read from its pages, not seen running): https://ui.ibidi.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. **Not tried yet.**

- 41 items, all `registry:ui`: 20 free and 21 Pro by the registry's `tier` field.
- Free: `magnetic-button`, `animated-tabs`, `notification-stack`, `file-uploader`, `drag-to-confirm`, `liquid-toggle`, `undo-toast`, `animated-number`, `macos-folder-cards`, `donut-chart`.
- Pro: `macos-dock`, `dynamic-island`, `particle-delete`, `payment-receipt-printer`, `airport-matrix-clock`, `command-palette`. A Pro item request returned an error asking for a login and bearer token.
- Pro Access listed at $19/mo, with a yearly option at 35% off; it also advertises lifetime updates and commercial use. A separate React Native registry is mentioned.
- The directory flags status as degraded; item downloads for free items worked when tested (one free file returned 200).
- No licence text found for the free items.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@ibiui`).

## When to reach for it

Reach for it for the free `liquid-toggle`, `drag-to-confirm` or `notification-stack` as references for spring behaviour. The best pieces (`macos-dock`, `particle-delete`) are Pro.
