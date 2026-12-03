---
name: cobe
use_it_for: A dotted spinning globe for a hero, a network map or a where-we-are section, with markers, moving arcs and an unroll to a flat map
category: [Globes and maps]
tags: [dots, globe, world map, arcs, glow, morph, smooth, webgl]
tried: yes
made_with: []
link: "https://cobe.vercel.app"
price: Free
---

# cobe

## What it is

Shu Ding's small WebGL globe drawn as a dot matrix, with no dependencies. Version 2.1.0 was published on 2 December 2026, the day we tried it.

Source: https://github.com/shuding/cobe · MIT

## How to recognise it

- **On screen** (seen): a globe drawn as a grid of small dots for land, slowly spinning, with glowing markers and curved arcs between places.
- **Gives it away** (seen): the very even dot sampling of the continents, a soft glow on the rim, and the option to unroll into a flat dotted map.
- **Our frames** (seen): `/lab/globe`: a London hub with arcs to nine edge locations.

## What it can do, and what it can't

**The v2 API** (read from its docs; the parts our globe uses worked as described):
- `const globe = createGlobe(canvas, options)` returns `{ update, destroy }`. There's no `onRender` callback: you run the frame loop and call `globe.update({ phi, theta, arcs, flatten, … })` with what changed.
- **Options:**
  - `width` and `height` in device pixels, with `devicePixelRatio`;
  - `phi` and `theta` for rotation;
  - `dark`, `diffuse` and `mapSamples` (the number of dots);
  - `mapBrightness` (land dots) and `mapBaseBrightness` (sea dots, new in v2);
  - `baseColor`, `markerColor` and `glowColor`;
  - `markers` (`location`, `size`, optional `color` and `id`).
- **New in v2:**
  - `arcs` (`from`, `to`, `color` and `progress`; a `[start, end]` range draws a moving segment), with `arcColor`, `arcWidth` and `arcHeight`;
  - `markerElevation`;
  - `flatten`, from 0 (globe) to 1 (flat map).

**What we saw** (seen, in `/lab/globe`):
- **Cheap:** each frame's `update()` cost a median **0.10 ms** of JavaScript.
- **Arcs animate well:** a head and tail that chase along `progress` read as requests in flight.
- **`flatten` unrolls the globe into a scrolling equirectangular map,** and it springs nicely through Motion.
- **Brightness:** with `mapBrightness: 5` the continents were faint on our dark base, so we used 8 with `mapBaseBrightness: 0`.
- **No console errors.**

**Can't:**
- (read) Show labels or tooltips on markers; overlay DOM yourself, projecting positions.
- (read) Draw anything except the land dot map: no country borders, no custom shapes. For a real interactive map, use a map library. For a custom field of dots, use [textmode.js](textmode-js.md) or our canvas parts.
- (seen) Handle input: drag and inertia are yours to build. Our globe's drag and momentum are our own code.

## What we tried

### 2026-12-02: Edge globe in the lab

- **Version:** 2.1.0, in Next 16.4 and React 19.3.
- **Install:** `npm i -E cobe@2.1.0`.
- **Route:** `app/lab/globe/` (`app/lab/globe/_components/edge-globe.tsx`), at http://localhost:3010/lab/globe.
- **The scene:** a London hub (gold) and nine edge locations (teal), with violet arcs that draw out from the hub, hold, then let their tail chase the head away, staggered across the locations.
- **Motion:** it idles with a slow spin; dragging spins it, with a little momentum on release.
- **"Flatten to map"** springs `flatten` between 0 and 1 with Motion.
- **Reduced motion:** the globe holds still and the arcs are drawn complete.
- **Speed:** the update cost is shown live under it, a median of 0.10 ms per frame.
- **What bit us:** at `mapBrightness: 5` the continents were too faint on a dark base; 8 with `mapBaseBrightness: 0` fixed it.
