---
name: Colorshot
url: "https://orshot.com/open-source/colorshot"
repo: "https://github.com/rishimohan/colorshot"
licence: MIT
cost: free
layers: [behaviour]
install: null
status: candidate
verdict: watch
good_for: [gradient picker with conic and radial modes, OKLCH colour selection, eyedropper and swatch groups]
tried_on: null
example: null
---

# Colorshot

## What it is

Colorshot is an open-source colour and gradient picker from Orshot, repo owner rishimohan (16 stars, last push 2026-11-01). The registry holds a single item that wraps an npm package.

## How to recognise it

- **On screen:** a popover picker with a colour area, hue strip, gradient stop bar and type switch (solid, linear, radial, conic), plus swatch groups.
- **Gives it away:** a gradient stop bar and a conic option in the type switch. Look-alikes are react-colorful style pickers, which lack gradient stops.
- **Not visible in a clip:** OKLCH support, themed from your shadcn tokens.
- **From its own demos** (read from its pages, not seen running): https://orshot.com/open-source/colorshot

## What it can do, and what it can't

From its site, repo and registry index, Registries 101–200. **Not tried yet.**

- 1 registry item: `color-picker` (registry:ui), which depends on the npm package @orshot/colorshot.
- Linear, radial and conic gradients, OKLCH, eyedropper and swatch groups, themed with shadcn/ui tokens.
- Free and MIT; no paid tier found.
- Thin on its own: it is one control, not an effects library.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@colorshot`).

## When to reach for it

Reach for it when a piece needs an in-page gradient or colour tuner. Try `color-picker`.
