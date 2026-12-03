---
name: Bricked UI
url: "https://bricked-ui.vercel.app"
repo: null
licence: none stated for code (the GitHub link in the registry returns 404); bundled icon set is CC BY 4.0, credit Streamline
cost: free (no prices found)
layers: [material, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [chunky pixel-art controls, brick-cut buttons and inputs, pixel icons and loaders, small playful widgets]
tried_on: null
example: null
---

# Bricked UI

## What it is

Bricked UI, a pixel-art component registry for React and Svelte. Author not credited on the pages read; the repo named in the registry (bricked-ui/bricked-ui) was not found. Site status was reported as degraded.

## How to recognise it

- **On screen:** chunky blocky controls with notched pixel corners: orange and dark brick buttons, sunken 28px checkboxes, octagon radios, segmented HP-style bars, orange table headers.
- **Gives it away:** notched pixel corners and a peach and orange palette; toys such as dice, a coin flip and a wall builder.
- **Not visible in a clip:** the bk-cut and bk-bricks corner utilities, and item names fortune and launch-pad.
- **From its own demos** (read from its pages, not seen running): https://bricked-ui.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 1–100. **Not tried yet.**

- 93 items (site says 91 pieces): full control set plus `pixel-icon` (930 icons: 7x7 grids, 16x16 brand marks, 42x42 Streamline Pixel set under CC BY 4.0).
- Standouts: `ring-loader`, `stacking-loader`, `like-button`, `health-meter`, `typewriter`, `wall-builder`, `dice`.
- Dependencies: class-variance-authority only; very light.
- Odd install: `bricked-css` writes a full `bk-*` stylesheet to `app/bricked.css`, and `bricked-globals` targets `app/globals.css`, so it overwrites the global theme. Licence for the code not found.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@bricked`).

## When to reach for it

Reach for it when a piece wants a pixel-art or retro-game feel. Try `like-button` and `ring-loader` first, installed in a scratch project because of the globals.css target.
