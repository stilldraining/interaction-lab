---
name: usva
url: "https://usva.build"
repo: "https://github.com/matt-pasek/usva"
licence: "MIT + Commons Clause (components may be used in apps and products but not sold, sublicensed or redistributed as components; npm package lists 'SEE LICENSE IN LICENSE.md')"
cost: free
layers: [field, motion, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [WebGL atmosphere backgrounds, dark moody control panels, ogl shader rooms behind UI, a themed token system]
tried_on: null
example: null
---

# usva

## What it is

Built by Matt Pasek (matt-pasek). A React design language in three themes (kajo dark and atmospheric, sisu dense and quick, savi light) on one token vocabulary, with 79 components and 8 WebGL atmospheres. Repo has 4 stars; last push 2026-11-18; npm @usva-ui/react is at 1.0.4.

## How to recognise it

- **On screen:** Moody, editorial pages with a slow WebGL field behind the content (haze, glow, a glowing filament, frost, ripples, translucence), lowercase copy with a trailing full stop, and calm dense controls on sisu and savi.
- **Gives it away:** Lowercase headings with a trailing full stop (like 'usva.') over a slow, moody WebGL field.
- **Not visible in a clip:** Finnish names for the atmospheres (utu, kajastus, kynnos, hehku, loimu, routa, vare, kuulto), motion components named `sula-*`, and theme names kajo, sisu and savi.
- **From its own demos** (read from its pages, not seen running): https://usva.build

## What it can do, and what it can't

From its site, repo and registry index, Registries 601–631. **Not tried yet.**

- 83 registry items: about 37 primitives (button, knob, slider, switch, toast, terminal, spinner and so on), about 27 patterns (bento-grid, dashboard-grid, roadmap-timeline, stat-bento), the sula-* set (sula-field, sula-frame, sula-loader, sula-nav, sula-fab, sula-segmented) and 8 atmosphere items.
- Standout items: hehku (incandescent coil, a torus-knot filament), loimu (distant blaze), routa (frost heave), vare (surface ripple), kuulto (soft translucence), utu (morning haze), kajastus (horizon glow), kynnos (turned earth). All install atmospheres-core.
- Dependencies: motion and ogl for the atmospheres and sula-* items; @base-ui/react for most primitives; @dnd-kit/core for dashboard-grid; highlight.js for code-snippet. Atmospheres honour reduced motion.
- Licence is MIT + Commons Clause: fine to use in made work, not to resell or re-publish the components. GitHub API shows NOASSERTION.
- Items use https://usva.build/r/{name}.json URLs for their registry dependencies; installing one pulls in the core files with it.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@usva`).

## When to reach for it

When a piece needs a shader atmosphere behind real UI, or a coherent dark token set. Try hehku first, then loimu and routa.
