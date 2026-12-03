---
name: PrequelUI Animate
url: "https://prequeluianimate.terravidhal.me"
repo: "https://github.com/prequelui/prequelui-animate"
licence: MIT
cost: free
layers: [behaviour, motion, field]
install: null
status: candidate
verdict: idea bank
good_for: [tactile physical micro-moments (dials and rocker switches), animated text and rolling numbers, pointer-reactive dot and star fields, Base UI primitives with reduced-motion fallbacks]
tried_on: null
example: null
---

# PrequelUI Animate

## What it is

Made by the PrequelUI team (terravidhal host); animated primitives for React, Vue, Svelte, Solid and plain JavaScript, with a CLI, an MCP server and agent skills. Repo has 1 star, last pushed 2026-11-27.

## How to recognise it

- **On screen:** Small, soft, physical-feeling controls: a rotary dial that clicks between eight notches, a jelly pad that ripples when pressed, a bead on an elastic string that vibrates back, a rocker switch that tips in 3D. Alongside them sit the usual animated buttons, morphing and rolling text, counting numbers, and pointer fields of stars, dots and contour lines.
- **Gives it away:** The notched rotary dial, jelly pad, elastic-string bead and 3D rocker switch.
- **Not visible in a clip:** The "moments" family (36 items, with names like detent-dial, jelly-pad, elastic-string, scrub-wave, magnet-grid, rubber-search, flip-coin), the bulk icon sets named prequel-* in Solid, Duotone, Color and Emoji variants, and the Base UI primitives offered in five frameworks. A big "linear-*" family (about 190 items) is a separate set of component illustrations (for example linear-card-3d and linear-signature-pad are described as scenes of cards and a stylus).
- **From its own demos** (read from its pages, not seen running): https://prequeluianimate.terravidhal.me

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 1748 registry items in the index, all type registry:ui. About 720 are the prequel-* icon variants and about 190 are linear-*; the rest are components and moments. 144 item names are framework variants (vue, svelte, solid, js).
- Standout items: detent-dial, jelly-pad, elastic-string, rocker-switch, scrub-wave, magnet-grid, gravity-stars, topography, glyph, fireworks, liquid-button, morphing-text, rolling-text, sliding-number, scrolling-number, spring, page-transition.
- Dependencies: motion on about 1555 items, lucide-react on 79. Each moment also writes a shared helper and a use-reduced-motion hook.
- Free and MIT. The homepage install command uses a React path (/r/react/dialog.json), not the flat /r/{name}.json template in the input; the flat path served items too, but check the path when installing.
- Moments and icons are React-first; other frameworks cover the 31 Base UI primitives.
- Not seen running; descriptions are one line each.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@prequelui-animate`).

## When to reach for it

Reach for it when a piece needs a physical-feeling control or a pointer-reactive dot field and you want it as small Motion source. Try detent-dial first, then jelly-pad and magnet-grid.
