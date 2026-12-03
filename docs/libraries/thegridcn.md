---
name: The Gridcn
url: "https://thegridcn.com"
repo: "https://github.com/educlopez/thegridcn-ui"
licence: MIT
cost: free
layers: [material, 3d, field]
install: null
status: candidate
verdict: idea bank
good_for: [Tron-style HUD and radar panels, CRT scanline and grid floor effects, sci-fi gauges and boot sequences, six colour schemes with glow levels]
tried_on: null
example: null
---

# The Gridcn

## What it is

By educlopez (repo thegridcn-ui). A Tron-inspired shadcn/ui theme system with Greek-god colour schemes, glow intensity levels and sci-fi components. Repo has 403 stars and was last pushed 2026-12-02.

## How to recognise it

- **On screen:** Neon cyan or orange on near-black, glowing borders, corner-bracket HUD frames, uppercase Orbitron and Rajdhani type, system-status labels, radar sweeps, scanline CRT overlays, a three-dimensional grid floor and tunnel of rings.
- **Gives it away:** Tron-style neon on near-black with corner-bracket HUD frames, a grid floor and uppercase Orbitron type. The home page reads like a classified console (TARGET ACQUIRED, SYS numbering) and offers a glow intensity setting from none to heavy.
- **Not visible in a clip:** Theme names tron, ares, clu, athena, aphrodite, poseidon, and fonts `font-orbitron`, `font-rajdhani` and `font-geist-mono` shipped as registry items.
- **From its own demos** (read from its pages, not seen running): https://thegridcn.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 144 items: 139 components, 3 fonts and 2 base bundles (`radix-vega`, `base-vega`) so it works on Radix or Base UI.
- Standouts: `hud`, `hud-corner-frame`, `crt-effect`, `circuit-background`, `grid-floor` and `tunnel` (both use `three` and `@react-three/fiber`), `grid-scan-overlay`, `radar`, `reticle`, `gauge`, `waveform`, `data-stream`, `boot-sequence`, `diagnostics-panel`, `derez-timer`, `glow-container`, `terminal`, `kanban-board`.
- Dependencies: Radix primitives, `lucide-react`, `three` and `@react-three/fiber` for two items; no motion or GSAP found in the item list.
- Free; MIT (README). The index mixes the standard shadcn primitives with the themed ones.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@thegridcn`).

## When to reach for it

When a piece wants a strong sci-fi interface identity in one install. Try the `radix-vega` or `base-vega` base, then `hud`, `crt-effect` and `grid-floor`.
