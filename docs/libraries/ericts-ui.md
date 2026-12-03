---
name: Ericts UI
use_it_for: "Fluid micro-interactions on Motion: expandable controls, like-burst, ring-hud, text-morph, plus scene and deck transitions"
category: [Interface motion, Hardware and instrument panels]
tags: []
tried: no
made_with: []
link: "https://ui.ericts.com"
price: Free
---

# Ericts UI

## What it is

Made by EricTsai83 (as credited). A shadcn-compatible registry of fluid animated components, hooks and blocks. Repo has 7 stars, last pushed 2026-12-02, so it is active.

Source: https://github.com/EricTsai83/ericts-ui · MIT

## How to recognise it

- **On screen:** tactile controls that grow and morph: an arc menu fanning along an arc, a heads-up ring that fills around an icon, a heart that collapses to a ring with confetti dots, text that morphs matching characters, buttons that expand into toolbars and dialogs.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip:** item descriptions are detailed and mention reduced motion and interruptible changes; the set mixes Motion with Base UI; scene blocks are named ripple-scene, vertical-scene and deck-lift.
- **From its own demos** (read from its pages, not seen running): https://ui.ericts.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 64 registry items: about 48 ui, 8 blocks and 7 hooks.
- Standouts: `ring-hud`, `like-burst`, `arc-menu`, `text-morph`, `text-decode`, `stroke-trace`, `scan-reveal`, `expandable-dialog`, `context-cursor`, `smooth-height`, `projected-shadow`, `jitter`, `squeeze`, `heartbeat`, `playful-bounce`, `ripple-scene`, `deck-lift`, `scroll-expand`, and the hook `use-sequence-player`.
- Dependencies: `motion` on most; `@base-ui/react` on several; `mermaid` for one block.
- Free and MIT; no paid tier found.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@ericts`).

## When to reach for it

When you need small tactile micro-interactions or scene-to-scene transitions. Try `arc-menu` and `ring-hud` first.
