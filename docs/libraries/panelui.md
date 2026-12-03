---
name: PanelUI
url: "https://panelui.dev/docs/web"
repo: "https://github.com/panel-ui/PanelUI"
licence: MIT
cost: free (the site also lists Sponsors and Studio pages; no paid tier was found for the components)
layers: [behaviour, motion]
install: null
status: candidate
verdict: idea bank
good_for: [animated charts and KPI tiles, interactive globe, rolling number and XY pad, thinking orbs and soundwave]
tried_on: null
example: null
---

# PanelUI

## What it is

PanelUI is a design system for Expo and the web styled with Tailwind; the web collection is built on shadcn and Base UI. Repo has 1026 stars, last pushed 2026-11-30.

## How to recognise it

- **On screen:** A wall of polished dashboard parts that all react to one theme switch (Panel, Moon, Grass, Light): KPI tiles with deltas, contribution heatmap, upload progress rows, an OTP entry, pricing choice cards.
- **Gives it away:** One theme switch restyles every component at once, corners included. Unusual widgets: thinking orbs, a planet, a soundwave, an XY pad, a hex chart and a bump chart.
- **Not visible in a clip:** Item names; it uses tailwind-variants rather than class-variance-authority; the homepage invites you to press things.
- **From its own demos** (read from its pages, not seen running): https://panelui.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 90 web items, all `registry:component`; registry URL is non-standard: `https://panelui.dev/r/web/{name}.json`.
- Standouts: `rolling-number`, `xy-pad`, `planet` (interactive globe), `thinking-orbs`, `soundwave`, `tilt-card`, `command-dock`, `lane-board`, `flow`, `kpi`, `range-meter`, `scroll-header`, `tap-menu`, `emoji-picker`.
- Many chart items (area, bar, line, live-line, sankey, treemap, candlestick, heatmap, hex, bump, waterfall and more), built on `@tanstack/charts` (20 items) and d3-shape.
- Dependencies: tailwind-variants and @base-ui/react on almost every item. It also has a React Native track for Expo, which this registry does not cover.
- Items marked Updated or Alpha (flow, plot) are still moving.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@panelui`).

## When to reach for it

Reach for it for dashboard-style pieces with live charts and a few showpiece parts. Try `planet` and `xy-pad` first.
