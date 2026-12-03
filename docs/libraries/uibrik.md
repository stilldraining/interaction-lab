---
name: uibrik
url: "https://uibrik.com"
repo: "https://github.com/Malay146/uibrik"
licence: MIT (free components only); Pro under a separate commercial licence
cost: free; Pro is a one-off lifetime payment (price not found)
layers: [motion, field, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [text effects and scramble transitions, shader and grain backgrounds, tactile toggles and sliders, animated charts]
tried_on: null
example: null
---

# uibrik

## What it is

Made by Malay146 as an MCP-installable kit for AI agents; the site says 378 components free and Pro together. The repo has 17 stars and was last pushed 2026-12-01.

## How to recognise it

- **On screen:** Motion-first pieces: letters that scramble, shatter into particles, spin like reels, or lean toward the cursor; backgrounds such as aurora, silk cloth, caustics and dot grids that move slowly. Also a split-flap word scramble, dither and halftone looks, and a toggle whose knob squishes under the finger.
- **Gives it away:** Letters that shatter into particles or lean toward the cursor, split-flap word scrambles, and dither or halftone gradients.
- **Not visible in a clip:** Names like `scatter-text`, `scramble-to-word`, `rust-text`, `hover-weight`, `dither-gradient`, `halftone`, `riso-flow`, `grain-gradient`, `tactile-toggle`.
- **From its own demos** (read from its pages, not seen running): https://uibrik.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- Registry lists 154 items (134 components, 19 blocks, one lib).
- Standouts: `halftone`, `dither-gradient`, `grain-gradient`, `riso-flow`, `silk-cloth`, `silk-vortex`, `caustics`, `topographic-lines`, `balloon-button` (WebGL shader), `particle-scatter`, `scatter-text`, `hover-weight`, `draggable-letters`, `tactile-toggles`, `elastic-slider`, `jiggle-grid`, `tear-off-tabs`, `liquid-progress`.
- Dependencies: motion ^13 (130 items), @tabler/icons-react, react-use-measure, @number-flow/react; single items bring in three (shader backgrounds), gsap, shiki, @chenglou/pretext and @squircle packages.
- The registry carries only free items; Pro (225 pieces per its site) needs a licence key and a separate licence. The Pro lifetime price was not shown on the pages read.
- Has an MCP server at uibrik.com/mcp and llms.txt.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@uibrik`).

## When to reach for it

Reach for it for text-effect and shader-background pieces. Try `@uibrik/halftone` or `@uibrik/scatter-text` first.
