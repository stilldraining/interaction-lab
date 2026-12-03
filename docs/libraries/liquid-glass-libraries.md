---
name: Liquid-glass React libraries
url: null
repo: null
licence: MIT (mixed)
cost: free
layers: [material]
install: varies
status: candidate
verdict: watch
good_for: [Apple-style liquid glass]
tried_on: null
example: null
---

# Liquid-glass React libraries

## What it is

Several small React libraries that fake liquid glass with SVG displacement and `backdrop-filter`.

## How to recognise it

- **On screen:** Apple-style liquid glass: rounded pills and panels with refracting edges and a chromatic fringe.
- **Gives it away:** refracting edges with a coloured fringe in Chromium; in Safari and Firefox the effect falls back to a plain blur.
- **Not visible in a clip:** SVG displacement filters plus `backdrop-filter`.
- **From its own demos** (read from its pages, not seen running): the libraries listed in the entry

## What it can do, and what it can't

The full effect is Chromium-only.

## What we made with it

Nothing yet. This entry is seeded from the [research brief](../research/alive-ui-toolkit.md) and hasn't been tried.

## When to reach for it

Wait. Try [canvas-ui](canvas-ui.md) or Paper shaders first.
