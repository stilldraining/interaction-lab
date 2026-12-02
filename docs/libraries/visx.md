---
name: visx
url: https://airbnb.io/visx
repo: https://github.com/airbnb/visx
licence: MIT
cost: free
layers: [field]
install: npm i -E @visx/shape@4.0.0 @visx/scale@4.0.0 @visx/group@4.0.0 @visx/axis@4.0.0 @visx/curve@4.0.0 @visx/gradient@4.0.0 @visx/tooltip@4.0.0 @visx/event@4.0.0
status: adopted
verdict: adopt
good_for: [real data charts styled entirely our way, areas, lines, bars and axes as React SVG, crosshairs and hover readouts]
tried_on: 2026-12-02
example: app/lab/visx/
---

# visx

## What it is

Airbnb's low-level chart parts for React: scales, shapes, axes, gradients, curves and pointer helpers, rendered as plain SVG. There's no chart "theme"; every mark is yours to style. It's built on d3 maths (bundled through `@visx/vendor`). 4.0.0 (June 2026) supports React 18 and 19. Our eight modules added about 40 packages.

## How to recognise it

- **On screen:** charts that look hand-styled rather than "a chart library": gradient areas, thin lines, sparse axes in the page's own type.
- **Gives it away:** nothing generic; it renders plain SVG, so the tell is custom styling with very clean scales and axes.
- **Our frames:** `/lab/visx`: a violet area chart with a teal crosshair.

## What it can do, and what it can't

Tried on 2 December 2026 with 4.0.0 in Next 16.4 and React 19.3.

**What worked:**
- **Scales:** `scaleTime` and `scaleLinear` (with `nice`).
- **Shapes:** `AreaClosed` with a `LinearGradient` fill, `LinePath` with `curveMonotoneX`, and `Line` for gridlines and the crosshair.
- **Axes:** `AxisLeft` and `AxisBottom` with `tickFormat` and `tickLabelProps`, which take our monospace font variable and muted colour.
- **Layout:** `Group` for margins.
- **Reading the pointer:** `localPoint(e)` returns the pointer in the SVG's own viewBox units, so a chart scaled by CSS still maps correctly. My first version rescaled it by the rendered width a second time; that was only correct because the chart happened to render at its 720 px viewBox width. Fixed, and checked at 552 px: pointer positions at 2%, 50% and 98% across gave 2, 15 and 29 Nov.
- **No console errors.** The pieces composed with NumberFlow for the readout, whose digit roll we finally caught mid-animation here.

**Can't:**
- Be responsive by itself (that's `@visx/responsive`, not installed; we used a fixed viewBox scaled by CSS).
- Animate transitions between datasets (that's `@visx/react-spring`, not used; Motion could animate the paths).
- Make charts without effort: it's parts, not ready charts. For a quick standard chart, shadcn's chart (Recharts) is less work.

## What we made with it

`app/lab/visx/_components/usage-chart.tsx`, at http://localhost:3010/lab/visx: 30 days of seeded daily spend.
- **Marks:** a violet gradient area under a lighter line, faint gridlines, a £ axis and date ticks.
- **Hover:** a teal dashed crosshair with a ringed point.
- **Readout:** a [NumberFlow](number-flow.md) figure that rolls from the month's total to the hovered day's spend.

## When to reach for it

- **Charts that must match our look exactly,** or that mix with custom SVG (HUD overlays, annotations, our own marks).
- **For a standard dashboard chart,** shadcn's chart components are quicker.
- **For maths alone,** with no React shapes, use [d3 modules](d3.md).
