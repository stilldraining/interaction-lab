---
name: The Gridcn
use_it_for: A Tron-style sci-fi interface in one install, with neon HUD frames, radar, gauges, a CRT overlay and a 3D grid floor
category: [Kits and sections, Hardware and instrument panels]
tags: [hud, glow, crt, gauge, ripple, waveform, plain ui, three.js]
tried: no
made_with: []
link: "https://thegridcn.com"
price: Free
---

# The Gridcn

## What it is

By educlopez (repo thegridcn-ui). A Tron-inspired shadcn/ui theme system with Greek-god colour schemes, glow intensity levels and sci-fi components. Repo has 403 stars and was last pushed 2026-12-02. Found in the shadcn registry directory pass (`@thegridcn`).

Source: https://github.com/educlopez/thegridcn-ui · MIT

## How to recognise it

- **On screen** (read): Neon cyan or orange on near-black, glowing borders, corner-bracket HUD frames, uppercase Orbitron and Rajdhani type, system-status labels, radar sweeps, scanline CRT overlays, a three-dimensional grid floor and tunnel of rings.
- **Gives it away** (read): Tron-style neon on near-black with corner-bracket HUD frames, a grid floor and uppercase Orbitron type. The home page reads like a classified console (TARGET ACQUIRED, SYS numbering) and offers a glow intensity setting from none to heavy.
- **Not visible in a clip** (read): Theme names tron, ares, clu, athena, aphrodite, poseidon, and fonts `font-orbitron`, `font-rajdhani` and `font-geist-mono` shipped as registry items.
- **From its own demos** (read from its pages, not seen running): https://thegridcn.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. All points are read.

- 144 items: 139 components, 3 fonts and 2 base bundles (`radix-vega`, `base-vega`) so it works on Radix or Base UI.
- Standouts: `hud`, `hud-corner-frame`, `crt-effect`, `circuit-background`, `grid-floor` and `tunnel` (both use `three` and `@react-three/fiber`), `grid-scan-overlay`, `radar`, `reticle`, `gauge`, `waveform`, `data-stream`, `boot-sequence`, `diagnostics-panel`, `derez-timer`, `glow-container`, `terminal`, `kanban-board`.
- Worth trying first: the `radix-vega` or `base-vega` base, then `hud`, `crt-effect` and `grid-floor`.
- Dependencies: Radix primitives, `lucide-react`, `three` and `@react-three/fiber` for two items; no motion or GSAP found in the item list.
- Free; MIT (README). The index mixes the standard shadcn primitives with the themed ones.

## What we tried
