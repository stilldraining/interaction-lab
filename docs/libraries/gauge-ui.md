---
name: Gauge UI
use_it_for: A dial, meter or gauge readout whose needle springs to its value over coloured zones and ticks
category: [Hardware and instrument panels, Charts and data]
tags: [gauge, meter, vector, springy, svg]
tried: no
made_with: []
link: "https://www.gauge-ui.dev"
price: Free
---

# Gauge UI

## What it is

Composable SVG gauge primitives with spring or tween animation, from thordursk on GitHub (the site footer credits "D Doddi"). 194 stars, pushed 23 November 2026. Candidate from the shadcn registry index (`@gauge-ui`), passed on by the main thread.

Source: https://github.com/thordursk/gauge-ui · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): SVG gauges: arcs with coloured zones, tick marks and a needle that springs to its value; linear gauges and nested gauges.
- **Gives it away** (read): a needle that springs to its value over coloured arc zones and tick marks.
- **From its own demos** (read from its pages, not seen running): https://www.gauge-ui.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 1 item, `gauge` (17 files), exporting `Gauge`, `LinearGauge` and `GaugeInset`. You build gauges from arcs, zones, ticks and needles.
- **No npm dependencies;** its spring physics are hand-rolled.
- **Pairs with:** [NumberFlow](number-flow.md) for the figure.

## What we tried
