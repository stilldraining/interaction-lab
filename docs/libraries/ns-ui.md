---
name: ns-ui
url: "https://design.helpmarq.com"
repo: "https://github.com/nikolas-sapa/ns-ui"
licence: MIT
cost: free
layers: [motion, material, field, 3d]
install: null
status: candidate
verdict: try
good_for: [ASCII and dither backgrounds, halftone and dither charts, WebGL particle heroes, odd physical-metaphor controls]
tried_on: null
example: null
---

# ns-ui

## What it is

A personal registry by nikolas-sapa (the repo owner): 542 React components for Tailwind v4 with a CLI and an MCP server. Repo has 46 stars, last pushed 2026-11-23.

## How to recognise it

- **On screen:** Canvas and text-mode effects: full-bleed ASCII plasma and torus, dithered and halftone charts, glass cards with caustic light, particle tunnels, and controls that behave like machines (ratchets, escapements, drums, telegraph boards).
- **Gives it away:** Very long, craft-metaphor item names (adhesive-squeeze-bead, decatron-step-ring, remontoire-rewind, riso-drum-pass, background-ascii-caustics, chart-bar-halftone, loader-ascii-diffuse-fill). Components are tagged Core (416) or Loud (126), and the site's cards run the live component.
- **From its own demos** (read from its pages, not seen running): https://design.helpmarq.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 542 items, all `registry:ui`, in 15 groups: Heroes 75, Buttons 33, Inputs and forms 94, Navigation 38, Charts and data 89, Feedback 137, Scroll stories 20, Text effects 42, Overlays 42, Media 21, Backgrounds 83, Cards 16, Sections 54.
- Standouts: `background-ascii-caustics`, `background-ascii-flow`, `background-ascii-dither`, `hero-particles-webgl`, `scroll-particle-tunnel`, `gallery-coverflow-caustic`, `chart-bar-halftone`, `chart-bar-dither`, `chart-ridgeline-terrain`, `loader-ascii-diffuse-fill`, `loader-spirograph-trace`, `meter-matrix-scan`, `empty-state-mezzotint`, `divider-teletext-mosaic`.
- Dependencies are per item: most use motion; the WebGL ones add three and @react-three/fiber.
- Install by direct URL: `npx shadcn add https://design.helpmarq.com/r/<name>.json`. The registry JSON is about 2.8 MB, so search it rather than listing it.
- Themed by your own CSS tokens, light and dark. Registry API, OpenAPI spec and an MCP server are documented on the site.
- Single-author registry; quality will vary across 542 items and was not checked.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@ns-ui`).

## When to reach for it

Reach for it when you need a distinctive ASCII, dither or halftone field and want it as source. Try `background-ascii-caustics` or `hero-particles-webgl` first.
