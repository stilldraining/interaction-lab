---
name: Delta Components
use_it_for: "Small refined set: double-bounce switch, waveform audio player, thinking-effort picker and motion tokens"
category: [Kits and sections, Controls and dials]
tags: []
tried: no
made_with: []
link: "https://deltacomponents.dev"
price: Free
---

# Delta Components

## What it is

Delta Components is a curated registry of refined UI parts by pprunty (12 stars, last push 2026-06-29). The registry description promises zoomable images, card decks and maps, but the index shows only 14 ui items.

Source: https://github.com/pprunty/deltacomponents.dev · MIT

## How to recognise it

- **On screen:** clean, neutral components built on an eight-level surface and shadow ladder; a pill-thumb switch, markdown that edits in place, waveform seek bar.
- **Gives it away:** a switch whose thumb bounces twice; a model picker with a draggable effort slider; a waveform seek bar.
- **Not visible in a clip:** item names switch, thinking-effort, and the surfaces and motion token items.
- **From its own demos** (read from its pages, not seen running): https://deltacomponents.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 23 registry items: 14 ui, 7 lib, 2 theme. The streaming chat, zoomable image, card deck and map items named in the registry description were not in the index.
- Tokens: `surfaces`, `tokens`, `motion` (three durations and one easing as CSS variables), `font-weight`.
- Components: `switch`, `mp3-player` (line or waveform of precomputed peaks), `editor` (CodeMirror live-preview markdown), `embed`, `thinking-effort`, `bottom-nav`, `code`, `product-card`, `tabs`, `tooltip`.
- Mostly @base-ui/react rather than radix; the editor pulls several CodeMirror packages.
- Free and MIT; no paid tier found.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@delta`).

## When to reach for it

Reach for it for a polished switch or audio-player detail. Try `switch` first.
