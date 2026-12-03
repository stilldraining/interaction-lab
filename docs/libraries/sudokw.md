---
name: GPUIxUI
use_it_for: Native desktop app windows with fire, liquid-metal and glass shader effects painted between the parts
category: [Kits and sections, Shaders and backgrounds]
tags: [plain ui, shader, smoke, chrome, glass, particles, confetti, glyphs, knob, rolling digits, magnetic]
tried: no
made_with: []
link: "https://gpuixui.sudokw.com"
price: Free
---

# GPUIxUI

## What it is

By sudo-kw. A shadcn-style library of 175 items that renders through GPUix (GPUI via React) instead of the DOM or a webview, so one component looks like macOS, Windows or Linux. Repo has 1 star and was last pushed 2026-11-11. Found in the shadcn registry directory pass (`@sudokw`).

Source: https://github.com/sudo-kw/GPUIXUI · MIT

## How to recognise it

- **On screen** (read): Desktop-app chrome: a fake macOS, Windows or Linux window with a chat list, system-settings style grouped rows, keycap shortcut sheets, dock and split panes. Effects are fire, liquid metal and glass shaders painted between components.
- **Gives it away** (read): Fake native-app windows with fire, liquid metal and glass shader effects painted between parts. Everything is drawn on a canvas, so it does not look like a normal web page.
- **Not visible in a clip** (read): Item names are prefixed (`primitives-`, `components-`, `fx-`, `data-`, `dock-`) and install into `@ui/gpuixui/...` under `src/components/ui/gpuixui/`, with `@gpuixui/*` runtime lib items pulled in automatically.
- **From its own demos** (read from its pages, not seen running): https://gpuixui.sudokw.com/effects/shader-layer

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. All points are read.

- 175 items (167 components, 9 runtime libs, counted from the index): primitives, data tables and trees, charts, editor and file pieces, dock layouts, media, and an `fx-` effects set.
- Standout effect items: `fx-shader-layer` (fire, liquid metal, glass, backdrop), `fx-particles`, `fx-fireworks`, `fx-gravity-stars`, `fx-bubbles`, `fx-hexagon`, `components-glyph` (a wall of generated characters), `components-knob`, `components-sliding-number`, `fx-liquid-button`, `fx-magnetic`.
- Needs the `@gpuix/native` renderer (prebuilt for Apple Silicon, Linux x64 and Windows) and Node 24.18; the shader effects need a patched binary built from `packages/native`. DirectX is not implemented yet. Not usable as ordinary web DOM components.
- Its shader-layer effects are the only draw for the lab. Worth it only for a native-GPU look, or the fire and liquid-metal shaders, and only if we're willing to run the playground window. Try `fx-shader-layer` first; otherwise pick a DOM registry.
- Free, MIT. No paid tier found.

## What we tried
