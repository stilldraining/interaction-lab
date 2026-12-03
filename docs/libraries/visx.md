---
name: visx
use_it_for: "Charts styled entirely our way: areas, lines, axes, crosshairs as React SVG"
category: [Charts and data]
tags: [vector, gradient, flat, still, svg, chart]
tried: yes
made_with: []
link: "https://airbnb.io/visx"
price: Free
---

# visx

## What it is

Airbnb's low-level chart parts for React: scales, shapes, axes, gradients, curves and pointer helpers, rendered as plain SVG. There's no chart "theme"; every mark is yours to style. It's built on d3 maths (bundled through `@visx/vendor`). 4.0.0 (June 2026) supports React 18 and 19. Our eight modules added about 40 packages.

Source: https://github.com/airbnb/visx · MIT

## How to recognise it

- **On screen** (seen): charts that look hand-styled rather than "a chart library": gradient areas, thin lines, sparse axes in the page's own type.
- **Gives it away** (seen): nothing generic; it renders plain SVG, so the tell is custom styling with very clean scales and axes.
- **Our frames** (seen): `/lab/visx`: a violet area chart with a teal crosshair.

## What it can do, and what it can't

**What worked** (seen, in `/lab/visx`):
- **Scales:** `scaleTime` and `scaleLinear` (with `nice`).
- **Shapes:** `AreaClosed` with a `LinearGradient` fill, `LinePath` with `curveMonotoneX`, and `Line` for gridlines and the crosshair.
- **Axes:** `AxisLeft` and `AxisBottom` with `tickFormat` and `tickLabelProps`, which take our monospace font variable and muted colour.
- **Layout:** `Group` for margins.
- **Reading the pointer:** `localPoint(e)` returns the pointer in the SVG's own viewBox units, so a chart scaled by CSS still maps correctly.
- **Composes with other parts:** it worked with NumberFlow for the readout. Because it renders plain SVG, it also suits charts mixed with custom SVG (HUD overlays, annotations, our own marks).
- **No console errors.**

**Can't:**
- (read) Be responsive by itself (that's `@visx/responsive`, not installed; we used a fixed viewBox scaled by CSS).
- (read) Animate transitions between datasets (that's `@visx/react-spring`, not used; Motion could animate the paths).
- (seen) Make charts without effort: it's parts, not ready charts. For a quick standard dashboard chart, shadcn's chart (Recharts) is less work.
- (read) For maths alone, with no React shapes, use [d3 modules](d3.md) instead.

## What we tried

### 2026-12-02: Usage chart in the lab

- **Version:** 4.0.0, in Next 16.4 and React 19.3.
- **Install:** `npm i -E @visx/shape@4.0.0 @visx/scale@4.0.0 @visx/group@4.0.0 @visx/axis@4.0.0 @visx/curve@4.0.0 @visx/gradient@4.0.0 @visx/tooltip@4.0.0 @visx/event@4.0.0`.
- **Route:** `app/lab/visx/` (`app/lab/visx/_components/usage-chart.tsx`), at http://localhost:3010/lab/visx.
- **The chart:** 30 days of seeded daily spend.
  - **Marks:** a violet gradient area under a lighter line, faint gridlines, a £ axis and date ticks.
  - **Hover:** a teal dashed crosshair with a ringed point.
  - **Readout:** a [NumberFlow](number-flow.md) figure that rolls from the month's total to the hovered day's spend.
- **What we saw:** no console errors, and NumberFlow's digit roll caught mid-animation for the first time.
- **What bit us:** the first version rescaled `localPoint` by the rendered width a second time. That was only correct because the chart happened to render at its 720 px viewBox width. Fixed, and checked at 552 px: pointer positions at 2%, 50% and 98% across gave 2, 15 and 29 Nov.
