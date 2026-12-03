---
name: unlumen UI
url: "https://ui.unlumen.com"
repo: "https://github.com/leovvx/unlumen-ui-docs"
licence: MIT (public registry items); Pro components are in a private repo
cost: free public set; Pro $119 one-off (was $149) or $69 per year; Studio 5 seats $430
layers: [motion, field, behaviour]
install: null
status: candidate
verdict: idea bank
good_for: [pixel liquid and particle backgrounds, cursor image trails and magnetic effects, LED dot matrix display, rolling and morphing text]
tried_on: null
example: null
---

# unlumen UI

## What it is

Made by Léo (leovvx), an independent designer and developer, forked from Animate UI. The docs and registry repo has 84 stars and was last pushed 2026-09-13.

## How to recognise it

- **On screen:** Spring-driven Vercel and Notion-style interface pieces, magnifying docks, tilt cards, blurred per-digit counters, and a dot-matrix display with SVG pixels. Hover highlights follow animate-ui style.
- **Gives it away:** Magnifying docks, tilt cards, blurred per-digit counters and a dot-matrix display. Many kits share these, so a soft tell.
- **Not visible in a clip:** Items prefixed `primitives-` (effects, texts, buttons) built on a `slot` pattern, plus `demo-` examples in the registry.
- **From its own demos** (read from its pages, not seen running): https://ui.unlumen.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- Registry has 235 items (136 ui, 79 examples, 12 components, hooks, libs); many are `demo-*` examples. The listing tool marked it degraded, but the index loaded fine.
- Standouts: `pixel-liquid-bg` (full Navier-Stokes fluid with pixelated output), `gravity-stars`, `pixel`, `matrix`, `matrix-image`, `cursor-image-trail`, `clipped-circle`, `dock`, `magnetic-button`, `tilt-card`, `scramble-text`, `animate-digits`, `primitives-effects-particles`, `primitives-effects-click`, `pixel-scroll-transition`, `perspective-flow`.
- Dependencies: motion (111 items), lucide-react, with gsap (4), three (3), @react-three/fiber (2), lenis and next on a few.
- Pro ($119 one-off) adds premium components that are not in this public registry; the pricing page says 80 components in total.
- Docs site is MIT; the Pro repo is private.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@unlumen-ui`).

## When to reach for it

Reach for it for fluid or particle backgrounds and cursor effects. Try `@unlumen-ui/pixel-liquid-bg` or `@unlumen-ui/cursor-image-trail` first.
