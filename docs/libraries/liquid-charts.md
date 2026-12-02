---
name: Liquid Charts
url: "https://liquid.ojieame.design"
repo: null
licence: "free tier: any use with a small credit, except Flat Bar, Line and Rings which are MIT; Pro is a purchased licence"
cost: free with credit; Pro EUR 79 a year
layers: [material, field, sound]
install: null
status: candidate
verdict: try
good_for: [raymarched glass bars and rings, liquid areas that pour and ripple, chart cursor with sound and haptics, dashboard sparklines and KPI tiles]
tried_on: null
example: null
---

# Liquid Charts

## What it is

Made by ojieame (ojieame.design). React charts in glass, liquid and light, installed as source you own. No GitHub repo found.

## How to recognise it

- **On screen:** Bars and donut rings that look like glass tubes holding liquid, areas that pour in and ripple under the pointer, lines drawn as light with a scrub glow, an optical glass cursor over the chart.
- **Gives it away:** A single shared WebGL2 context paints exact chart geometry (`liquid-optical`). The credit "Liquid" shown beside free charts. Install uses a full URL, `npx shadcn@latest add https://liquid.ojieame.design/r/liquid-starter.json`.
- **From its own demos** (read from its pages, not seen running): https://liquid.ojieame.design

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. **Not tried yet.**

- 45 registry items: 43 components, 1 ui, 1 file. The site says 17 families and 58 charts.
- Standouts: `liquid-starter` (glass materials plus `<LiquidProvider>`), `liquid-glass`, `liquid-pour`, `liquid-senses` (glass cursor, sounds, haptics), `liquid-bar-chart`, `liquid-ring-charts`, `liquid-area-chart`, `liquid-hierarchy`, `liquid-request-spectrum`.
- Dependencies include `recharts@3.8.0`, `@visx/*`, `d3-sankey`, `d3-geo` and `motion@12.23.26`. Adapters exist for Recharts and shadcn's chart component.
- Free: all 17 families in glass, no key, with a small credit; flat Bar, Line and Rings are MIT with no credit. Pro EUR 79 a year removes the credit, for your own products only (no client work). A refund within 14 days ends the licence. A Canva app is separate.
- Includes a `liquid-skill` for Claude Code.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@liquid-charts`).

## When to reach for it

Reach for it when a piece needs charts that feel physical. Install `liquid-starter` first, then `liquid-bar-chart` or `liquid-ring-charts`.
