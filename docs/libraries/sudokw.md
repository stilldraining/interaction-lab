---
name: GPUIxUI
url: "https://gpuixui.sudokw.com"
repo: "https://github.com/sudo-kw/GPUIXUI"
licence: MIT
cost: free
layers: [behaviour, material]
install: null
status: candidate
verdict: watch
good_for: [native desktop UI rendered on the GPU, fire and liquid metal shader layers, mac and Windows look-alike controls]
tried_on: null
example: null
---

# GPUIxUI

## What it is

By sudo-kw. A shadcn-style library of 175 items that renders through GPUix (GPUI via React) instead of the DOM or a webview, so one component looks like macOS, Windows or Linux. Repo has 1 star and was last pushed 2026-11-11.

## How to recognise it

- **On screen:** Desktop-app chrome: a fake macOS, Windows or Linux window with a chat list, system-settings style grouped rows, keycap shortcut sheets, dock and split panes. Effects are fire, liquid metal and glass shaders painted between components.
- **Gives it away:** Fake native-app windows with fire, liquid metal and glass shader effects painted between parts. Everything is drawn on a canvas, so it does not look like a normal web page.
- **Not visible in a clip:** Item names are prefixed (`primitives-`, `components-`, `fx-`, `data-`, `dock-`) and install into `@ui/gpuixui/...` under `src/components/ui/gpuixui/`, with `@gpuixui/*` runtime lib items pulled in automatically.
- **From its own demos** (read from its pages, not seen running): https://gpuixui.sudokw.com/effects/shader-layer

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 175 items (167 components, 9 runtime libs, counted from the index): primitives, data tables and trees, charts, editor and file pieces, dock layouts, media, and an `fx-` effects set.
- Standout effect items: `fx-shader-layer` (fire, liquid metal, glass, backdrop), `fx-particles`, `fx-fireworks`, `fx-gravity-stars`, `fx-bubbles`, `fx-hexagon`, `components-glyph` (a wall of generated characters), `components-knob`, `components-sliding-number`, `fx-liquid-button`, `fx-magnetic`.
- Needs the `@gpuix/native` renderer (prebuilt for Apple Silicon, Linux x64 and Windows) and Node 24.18; the shader effects need a patched binary built from `packages/native`. DirectX is not implemented yet. Not usable as ordinary web DOM components.
- Free, MIT. No paid tier found.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@sudokw`).

## When to reach for it

Only if the lab wants a native-GPU look or the fire and liquid-metal shaders and is willing to run the playground window. Try `fx-shader-layer` first; otherwise pick a DOM registry.
