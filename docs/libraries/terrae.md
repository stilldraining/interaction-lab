---
name: Terrae
url: "https://www.terrae.dev"
repo: "https://github.com/alamenai/terrae"
licence: MIT
cost: free
layers: [field, motion]
install: null
status: candidate
verdict: try
good_for: [animated map arcs and routes, weather and disaster overlays on maps, radar sweeps and targeting reticles]
tried_on: null
example: null
---

# Terrae

## What it is

By alamenai. Composable animated map components for React in shadcn style. Repo has 254 stars and was last pushed 2026-04-06.

## How to recognise it

- **On screen:** A real map with glowing animated arcs and routes, pulsing markers, a radar sweep, targeting brackets locking on, plus particle weather and effects drawn over it: rain, snow, sandstorm, steam, fire, explosion, lightning, a cyclone funnel, a tsunami wave, a spinning music disc.
- **Gives it away:** Map tiles and labels under glowing arcs, pulsing markers and weather effects. Other map kits share the base map, so the effects over it are the tell.
- **Not visible in a clip:** 39 of 40 items depend on `mapbox-gl`, and names are map terms (`marker-animated`, `line-animated`, `arc-animated`, `camera-follow`, `choropleth`).
- **From its own demos** (read from its pages, not seen running): https://www.terrae.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 40 `registry:ui` items.
- Standouts: `arc-animated`, `camera-follow` (fly-through along a path), `marker-animated`, `line-animated`, `radar`, `targeting-reticle`, `animated-polygon`, `choropleth`, `rain`, `snow`, `fire`, `explosion`, `cyclone`, `tsunami`, `sandstorm`, `lightning`, `meteor`, `steam`, `music-disc`.
- Dependencies: `mapbox-gl`, `lucide-react`, `next-themes`; the description says MapLibre GL is also supported. Mapbox GL may need an access token (not checked here).
- Free; MIT. Last push was April 2026, older than the rest of this batch.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@terrae`).

## When to reach for it

For globe-style or route pieces with weather or blast effects over real geography. Try `arc-animated` and `camera-follow` first.

**Shortlist #11** (3 December 2026), for "Dot globe or map" in the [By need](README.md#by-need) table. The trial should answer: Do its arc and weather effects over MapLibre (no token) work for a map piece next to cobe?
