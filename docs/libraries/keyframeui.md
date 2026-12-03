---
name: KeyframeUI
url: "https://keyframeui.com"
repo: null
licence: none stated
cost: free (no pricing found)
layers: [motion, 3d]
install: null
status: candidate
verdict: idea bank
good_for: [scroll-driven hero and gallery sections, plucked-string and exploded-layer interactions, odometer counters and curtains, morphing search and spotlight tours]
tried_on: null
example: null
---

# KeyframeUI

## What it is

Made by KeyframeUI. Animated React components for shadcn/ui built with Tailwind 4 and Motion; the registry description also mentions GSAP. No source repo found.

## How to recognise it

- **On screen:** whole landing-page sections with a single memorable move: a hero that paints itself in, a counter curtain preloader, a string you pluck, an interface that explodes into layers, a gallery sliced into strips.
- **Gives it away:** one big signature move per section, such as the plucked string, the exploding layers and the sliced gallery.
- **Not visible in a clip:** each component ships with several `-demo` items (for example `pluck-string-changelog-demo`), which inflates the item count; a replay scrubber with a timeline on the homepage; installs land in `components/ui` with no stylesheet to import.
- **From its own demos** (read from its pages, not seen running): https://keyframeui.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. **Not tried yet.**

- 300 registry items: 62 `registry:ui` and 238 `registry:block` (mostly demos). The homepage says 62 components.
- Dependencies: `clsx`, `tailwind-merge`, and `motion` in 51 of 62 components; GSAP is named in the registry description but did not appear in the dependency counts.
- Standouts: `arc-scroll`, `pluck-string`, `exploded-ui`, `odometer`, `counter-curtain`, `expanding-hero`, `morph-search`, `slice-gallery`, `tilt-card`, `thought-trail`, `redline`.
- Respects `prefers-reduced-motion`.
- No licence or pricing page found (those routes returned 404).

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@keyframeui`).

## When to reach for it

Reach for it when a replica is a landing-page section with a set-piece animation. Try `pluck-string`, `exploded-ui` and `counter-curtain` first.
