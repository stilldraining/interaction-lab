---
name: flubber
use_it_for: Morphs between unrelated SVG shapes, split and merge; drive with a Motion value. Motion alone jumps or warps
category: [Morphs and transitions]
tags: [vector, morph, icon, springy, svg]
tried: yes
made_with: []
link: "https://github.com/veltman/flubber"
price: Free
---

# flubber

## What it is

Noah Veltman's shape interpolation library. It resamples two SVG shapes to matching points so they tween cleanly, whatever their commands or point counts. It was last published in 2022 (0.4.2); old, but small and stable. It brings `d3-array` 1.x, `d3-polygon`, `earcut`, `svgpath`, `svg-path-properties` and `topojson-client`.

Source: https://github.com/veltman/flubber · MIT

## How to recognise it

- **On screen** (seen): one SVG shape turning smoothly into a completely different one (a play icon into a pause's two bars, a blob into a star), including splitting into several shapes and merging back.
- **Gives it away** (seen): no jumps or self-crossing midway, even between shapes with different numbers of points.
- **Our frames** (seen): `/lab/motion-extras`: the shape morph.

## What it can do, and what it can't

Tried on 2 December 2026 with 0.4.2, alongside Motion 14.

**API** (read from its docs; the parts our morph uses worked as described):
- `interpolate(a, b, { maxSegmentLength })` returns `t => pathString`.
- `separate(a, [b1, b2], { single: true })` splits one shape into several, and `combine([a1, a2], b, { single: true })` merges them back. With `single: true` you get one path string with several subpaths.
- `toCircle`, `toRect`, `fromCircle`, `fromRect` and `interpolateAll` cover the other cases.
- Inputs are path strings or point arrays; arcs (`A`) and `H`/`V` commands are handled.

**Speed and size** (seen, measured headlessly):
- Building an interpolator takes about 0.6 ms; each call about 0.05 ms.
- With `maxSegmentLength: 2` on a 100-unit viewBox, paths come out at 3,300–5,800 characters. Raise it for simpler shapes.

**Why Motion alone isn't enough,** from Motion's own `mixComplex`:
- (read) **Fewer numbers:** if the start path has fewer numbers than the end, Motion warns and **jumps** at the end.
- (read) **As many or more:** if it has as many or more, Motion **mixes the numbers by position** into the end path's template. With different commands that gives warped shapes in between. Square to circle pushes the arc's on/off flags to fractional values, so the path is invalid and disappears for that frame.
- (seen) **In the lab:** a blank frame, and a squashed rectangle between pause and stop.
- (seen) **The rule:** only tween `d` with Motion when both paths share the same commands; otherwise use flubber.

**Where it fits:**
- (seen) Icon states between shapes that weren't drawn to match: play, pause and stop morphed cleanly in the lab.
- (read) The same for menu/close, logo reveals and blob-to-shape transitions.
- (read) For particle morphs (dots to shape), use our canvas particle parts (Particle Toggle) instead.

**Can't** (read):
- Keep corners crisp: everything becomes polylines, so very sharp detail softens unless `maxSegmentLength` is small.
- Morph strokes or gradients; it only does geometry.

## What we tried

### 2026-12-02: Shape morph in the lab

- **Version:** 0.4.2, alongside Motion 14.
- **Install:** `npm i -E flubber@0.4.2 && npm i -E -D @types/flubber@0.4.0`.
- **Path:** `app/lab/motion-extras/_components/shape-morph.tsx`, in `/lab/motion-extras`: five shapes, play → pause (two bars) → stop → star → circle, morphed twice side by side.
- **Left:** flubber, picking `interpolate`, `separate` or `combine` for each pair. It's driven by a Motion value springing 0 to 1, and writes the path's `d` through a ref on each change, not React state.
- **Right:** Motion's `animate={{ d }}` with the same spring, to show the jumps and warps.
- **Controls:** the cycle runs on a timer, and Next shape and Pause cycle buttons take over. Reduced motion jumps straight to each shape.
- **What we saw:** flubber morphed cleanly; Motion's own `d` tween gave a blank frame and a squashed rectangle between pause and stop.
