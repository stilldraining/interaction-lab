---
name: Opaline
use_it_for: Apple-style liquid glass that really refracts the backdrop, for docks, control centres, sheets and widgets
category: [Glass and refraction, Controls and dials]
tags: [glass, refraction, plain ui, dock, knob, morph, svg]
tried: no
made_with: []
link: "https://opaline.buildlab.in"
price: Free
---

# Opaline

## What it is

Opaline by deepraj21 (buildlab): a liquid glass component library for React installable with the shadcn CLI. Repo has 19 stars, last pushed 2026-10-13. Found in the shadcn registry directory pass (`@opaline`).

Source: https://github.com/deepraj21/opaline · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): Translucent glass surfaces that bend what is behind them through a displacement map, with light-catching rims; controls melt into lens shapes when touched. Looks like Apple's liquid glass: a macOS-style dock, iOS control center, weather and calendar widgets.
- **Gives it away** (read): Real refraction of the backdrop rather than a plain blur, shown on wallpaper-style backgrounds.
- **Not visible in a clip** (read): Every item is named `glass-*`, and the homepage lists each install path.
- **From its own demos** (read from its pages, not seen running): https://opaline.buildlab.in

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. All points are read.

- 52 items (homepage says 49 components), including a `theme`, a `use-active-indicator` hook and an `all` bundle item (`npx shadcn@latest add @opaline/all`).
- Standouts: `liquid-glass` (the core effect), `glass-dock`, `glass-control-center`, `glass-lens`, `glass-knob`, `glass-stepper`, `glass-segmented`, `glass-scroll-stack`, `glass-text`, `glass-widget-weather`, `glass-command`, `glass-player`, `glass-sheet`, `glass-toast`, `glass-credit-card`.
- Dependencies: radix-ui, cmdk, class-variance-authority, @hugeicons/react with free core icons; extras like shiki, react-tweet and uqr for specific items.
- Refraction by displacement map is a browser-specific technique (SVG filter style); how it renders in each browser was not checked.
- Good for a piece that needs convincing liquid glass. Worth trying first: `glass-dock`, then `glass-knob`.

## What we tried
