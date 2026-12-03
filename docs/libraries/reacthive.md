---
name: ReactHive
url: "https://reacthive.dev/components"
repo: null
licence: MIT (each item ships a LICENSE.md)
cost: free components; templates $49 each
layers: [motion, material, field]
install: null
status: candidate
verdict: idea bank
good_for: [raw WebGL2 galleries and warped grids, scroll-driven fly-throughs and reels, pointer trails and sticker collages, playful typography pieces (split-flap and liquid mercury)]
tried_on: null
example: null
---

# ReactHive

## What it is

Made by ReactHive, a template studio; it credits other sites where they sparked an idea (for example warp-grid is "Inspired by Lusion"). No public repo found, so stars and last push are not found.

## How to recognise it

- **On screen:** Craft-heavy single-screen pieces: a headline swum by sardines printed as a cyanotype, a clock cast in liquid mercury, a photo on satin floating onto a table, a split-flap departures board, a film reel that arcs and twists, stickers slapped down on click, a kaleidoscope tunnel of square frames.
- **Gives it away:** Whimsical, handcrafted single-screen scenes with tactile materials (print, mercury, satin, foil).
- **Not visible in a clip:** Whimsical one-line descriptions ("A foil pack of cards to open", "A paragraph that arrives on the wind"); sources import only react and the WebGL ones use hand-written WebGL2 rather than three or ogl; each item has a preview MP4 on its cdn.
- **From its own demos** (read from its pages, not seen running): https://reacthive.dev/components

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 25 registry items, all registry:component: shoal, mercury-clock, satin, card-pack, whirlwind, card-deal, step-stack, arc-gallery, fluid-type, flap-board, cursor-reel, lens-slider, colour-wash, iris-scroll, zoom-through, word-drum, sticker-trail, sticker-bomb, kaleido-tunnel, warp-grid, reel-reveal, morph-gallery, lean-strip, focus-grid, film-reel.
- No dependencies listed; arc-gallery, warp-grid, satin and mercury-clock import only react (warp-grid calls getContext webgl2 and createShader directly). Source files are large (about 19k to 24k characters each).
- Free and MIT; paid products are separate Next.js templates ($49 each on the site) and a done-for-you Studio service. Has an MCP server and a CLI.
- Interaction tags on the site: follows the pointer (14), click (8), drag (10), scroll (12), plays on its own (8).
- Install path is the standard /r/{name}.json.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@reacthive`).

## When to reach for it

Reach for it when a piece should feel like a crafted single-screen toy with raw WebGL. Try warp-grid and mercury-clock first.
