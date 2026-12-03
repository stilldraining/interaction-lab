---
name: Motiq
use_it_for: A canvas background that builds slowly, a pointer light on a dark hero, or a split-flap board, in one navy-and-blue look
category: [Shaders and backgrounds, Fluid and cursor effects]
tags: [glow, contour, particles, trail, split-flap, image, smooth, plain ui]
tried: yes
made_with: []
link: "https://motiq.dev"
price: Free
---

# Motiq

## What it is

Animated React and Next.js components by RMahammad, installed as editable source. The repo has 46 stars and was last pushed on 16 November 2026. The registry has 100 items. MIT.

Source: https://github.com/RMahammad/motiq · MIT

## How to recognise it

- **On screen** (seen): dark navy scenes lit in one cool blue, with a warm coral used sparingly. Canvas pieces build slowly instead of looping: a loom lays glowing chevron rows of weft across vertical warp threads behind a bright shuttle, and contour lines drift across the card like a topographic map.
- **Gives it away** (seen):
  - Everything shares Motiq's navy-and-blue tokens (`#080c14` ground, `#4f7cff` accent, `#22c7d9` cyan, `#ff6b5e` coral), so pieces from it look like one set.
  - Glows are soft and slightly bloomed, not crisp. The cursor comet is a ring of blurred blue particles orbiting the pointer.
  - With no image, flow-warp-image draws its own dusk scene of layered blue hills.
- **Our frames** (seen): `/lab/motiq`, six items at their defaults.

## What it can do, and what it can't

**Install** (seen):
- **No npm packages.** These six items list no `dependencies`. Each one is a single file (11 to 23 KB) plus two shared items:
  - `utils`: `cn`, which our `@/lib/utils` already has.
  - `primitives`: `lib/motiq.ts`, 37 KB of shared hooks such as `useReducedMotion` and `useVisibilityPause`.
- **Every item carries Motiq's whole token set** as `cssVars` (light and dark, about 30 `--color-*` names such as `--color-bg`, `--color-fg` and `--color-accent`). The CLI would write these to `:root` in `globals.css`, where they would collide with any `--color-*` names of ours. We put the dark set in `components/lab-vendor/motiq/motiq.css`, scoped to `.motiq-scope`, imported only by the lab page.
- **The React Compiler lint flags it.** Each file breaks some of `set-state-in-effect`, `refs` and `immutability`, so each has a one-line, rule-specific `eslint-disable` header.

**What we saw** (seen; the browser pane was hidden, so motion was throttled; looks only):
- **loom-draft:** starts nearly black and fills in over several seconds as the shuttle crosses, leaving glowing cyan-to-violet chevron rows. A slow, satisfying build; good as a background behind text (it has a `safeArea` prop that dims part of it).
- **luminous-topography:** dozens of thin horizontal contour lines in blue, brighter in a band. It reacts to the pointer. A calm field behind a headline.
- **cursor-comet:** a blurred particle ring that orbits on its own when idle and trails the pointer.
- **flow-warp-image:** works without `src`, using its own procedural hills. A drag warps the mesh, but the warp was too subtle to see in a still.
- **torch-reveal:** a soft-edged circle of light shows the `reveal` layer under the `front` layer and follows the pointer. It patrols by itself when idle.
- **split-flap:** a dark board of flaps cycling through `messages` (we gave it a departures board). Pure DOM and CSS, with no font of its own, and no dependencies. Compare it with [Kokonut UI](kokonut-ui.md)'s departures board before choosing.
- **No console errors.**

**Re-skin before shipping** (seen): everything defaults to Motiq's navy and blue, which is recognisable. The colours come from the scoped tokens and from props such as `headColor` and `accent`.

**From its index, not tried** (read): 94 more items, including copperplate-hatch, riso-registration, core-strata, lens-card, holo-card, liquid-fill-headline, proximity-type, filmstrip-scrub, magnetic-dock and gooey-actions. Most of the rest are app-pattern blocks (AI interface, deployments, collaboration), less useful for the lab.

## What we tried

### 2026-12-03: Six items in the lab

- **Setup:** Next 16.4 and React 19.3.
- **Install:** registry JSON from `https://motiq.dev/r/<name>.json` for six items (loom-draft, luminous-topography, cursor-comet, flow-warp-image, torch-reveal and split-flap), vendored into `components/lab-vendor/motiq/` rather than run through the CLI, with `@/lib/motiq` rewritten to `./lib/motiq` and a credit line on each. No npm packages.
- **Route:** `app/lab/motiq/`, at http://localhost:3010/lab/motiq: the six items in a two-column grid at their defaults, so the page shows the library's own look.
- **What we saw:** loom-draft's slow build was the standout; no console errors.
- **What bit us:** its `cssVars` would collide with our `--color-*` names, so we scoped them to `.motiq-scope`. The React Compiler lint flagged every file. The hidden pane throttled motion, and flow-warp-image's warp was too subtle to see in a still.
