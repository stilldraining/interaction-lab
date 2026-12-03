---
name: SF Fleet HUD
use_it_for: "Dark sci-fi HUD kit: radar sweep, interactive dot globe, ring gauges and telemetry bars in one themed look"
category: [Hardware and instrument panels, Charts and data]
tags: [hud, ripple, globe, dots, gauge, meter, crt, glow, flat, canvas 2d]
tried: no
made_with: []
link: "https://sf-fleet-hud.vercel.app"
price: Free
---

# SF Fleet HUD

## What it is

A dark sci-fi fleet-ops UI kit for shadcn/ui, published by m-nagasaka-singleorigin (credited on the GitHub repo that links to the demo site). 47 registry items; the repo has 0 stars and was last pushed 2026-07-19. Found in the shadcn registry directory pass (`@sf-fleet-hud`).

Source: https://github.com/m-nagasaka-singleorigin/sf-fleet-hud · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): Black panels with a monochrome palette and a single orange accent, sharp square corners (radius 0), thin 3px telemetry bars with mono labels, a rotating radar sweep and a dotted earth that you drag to spin. Optional scanline and blue-glow overlays and a cyan accent theme.
- **Gives it away** (read): Saira Condensed headings with Share Tech Mono readouts, uppercase military-style labels (callsigns, "AUTH A-1", timestamps) and square corners everywhere, unlike most shadcn themes.
- **Not visible in a clip** (read): Every standard control restyled under the `hud-` prefix.
- **From its own demos** (read from its pages, not seen running): https://sf-fleet-hud.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. All points are read.

- 47 items: 2 themes (`theme-hud`, `theme-hud-cyan`) and 45 UI parts. About 30 are restyled primitives (`hud-button`, `hud-dialog`, `hud-select`, `hud-command` and so on); the rest are the standouts.
- Standouts: `radar` (rotating sweep, accepts polar blips), `dot-globe` (canvas globe, drag to rotate and wheel to zoom, markers with incident state, land dots from Natural Earth), `hud-gauge` (conic-gradient ring), `telemetry-bar`, `segment-bar`, `hud-heatmap`, `hud-sparkline`, `hud-line-chart`, `hud-bar-chart`, `crew-card`.
- Worth trying first: `dot-globe` and `radar`.
- Dependencies are light: class-variance-authority and Radix parts, no animation library. The globe and radar are plain canvas and CSS.
- Dark only. Fonts come from the theme item. `crew-card` ships no images.
- Free and MIT. Tiny repo with no stars, so expect rough edges.

## What we tried
