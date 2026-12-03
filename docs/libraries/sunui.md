---
name: SunUI
url: "https://sunui.synvize.com"
repo: "https://github.com/SunZhi-Will/sunui-design"
licence: MIT (free blocks)
cost: free blocks; Pro scenes $20/mo or $79 one-off founding price (until Jan 11)
layers: [motion, behaviour, 3d]
install: null
status: candidate
verdict: idea bank
good_for: [spring-driven press and hover pieces, WebGL cloth and point cloud blocks, scroll and scene transition libraries, anime-style smear controls]
tried_on: null
example: null
---

# SunUI

## What it is

By Sun (SunZhi-Will on GitHub). A registry of animated React and Tailwind blocks where everything has a pressed state and quiet layered shadows. Repo has 7 stars and was last pushed 2026-11-26.

## How to recognise it

- **On screen:** Raised, softly shadowed surfaces that dip when pressed, rolling-label buttons, odometer numbers, fanned coupon stacks, a readable 3D book, curtains and spheres in CSS 3D. Anime-series controls smear and squash on a spring.
- **Gives it away:** Raised soft-shadow surfaces that dip when pressed, and anime-style controls that smear and squash on a spring.
- **Not visible in a clip:** Items carry `meta.tier` (all `free` in the free index) and a `--sunui-` token prefix. Series names are `motion`, `product`, `story`, `showcase`, `craft`, `anime`. Install is `npx shadcn@latest add https://sunui.synvize.com/r/<name>.json`.
- **From its own demos** (read from its pages, not seen running): https://sunui.synvize.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 130 free items (126 blocks and 4 ui, counted from the index); 102 depend on `framer-motion`, no other animation dependency.
- Motion libraries as single items: `animate-presets` (62 named animations), `button-effects` (16), `card-effects` (14), `cursor-effects` (7), `image-effects` (11), `text-effects` (21), `loading-effects` (26), `micro-interactions` (27), `scene-transitions` (21), `camera-moves` (21), `photo-looks` (24), `motion-principles` (18), `background-effects` (13), `svg-effects` (10).
- Standouts: `cloth-curtain` (WebGL Verlet cloth), `point-cloud`, `dot-globe`, `pixel-fx`, `raster-image` (halftone), `spring-rig`, `plush-portrait`, `brush-reveal`, `book-3d`, `orbit-gallery`, `dial-scrubber`, `infinite-canvas`, and the `anime-*` set.
- Free blocks are MIT. About 120 Pro whole-page scenes are paid: $20 a month, or $79 once at the founding price until Jan 11 (read from the site; Pro scenes are not in the free index). Repo is small and young (added dates in Oct and Nov 2026).

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@sunui`).

## When to reach for it

When you want tactile spring and press behaviour or a ready-made effect library to remix. Try `micro-interactions`, `cloth-curtain` and `anime-toggle` first.
