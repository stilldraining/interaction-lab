---
name: Taut UI
use_it_for: Buttons, switches and sliders that squash and change shape when pressed, sprung with CSS alone
category: [Controls and dials, Morphs and transitions]
tags: [plain ui, springy, morph, switch, slider, ripple, css]
tried: no
made_with: []
link: "https://taut-ui.com"
price: Free
---

# Taut UI

## What it is

By Williamlp-dev. A Base UI component set (not Radix) with tactile spring motion, written to be read by AI agents (it offers /llms.txt). Repo has 0 stars and was last pushed 2026-12-02. Found in the shadcn registry directory pass (`@taut-ui`).

Source: https://github.com/Williamlp-dev/taut-ui · MIT

## How to recognise it

- **On screen** (read): Buttons that change corner radius on press (round to square), switches whose handle grows when pressed, pill tab indicators, sliders whose thumb swells, toasts that enter with a spring and swipe away. The home page shows a Material-3-expressive style shape language.
- **Gives it away** (read): Buttons that change corner radius on press, switches whose handle grows, sliders whose thumb swells. Material-3-expressive feel.
- **Not visible in a clip** (read): Springs are CSS `linear(...)` curves in a `--taut-spring` variable with size tokens `--r-full`, `--r-pressed`, `--r-square`; no motion library in dependencies. Install is `npx shadcn add @taut-ui/button`.
- **From its own demos** (read from its pages, not seen running): https://taut-ui.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. All points are read.

- 239 index items: 39 `registry:ui` components, 7 libs (incl. `morph`, `ripple`, `utils`, and Base UI helpers), 1 hook, and 192 `registry:example` variants named `p-<component>-<n>` (for example `p-button-10` Morph and Selected, `p-tooltip-4` Morphing Toolbar, `p-number-field-2` Scrub Area).
- Worth trying first: `button` with `p-button-10`, then `switch` and `slider`, as a base set of shadcn-style controls that already feel pressed and springy.
- Dependencies: `@base-ui/react` (39 items), `lucide-react`, `class-variance-authority`. No motion, GSAP or three.
- Free; MIT. Nothing odd about install paths found.
- Standard control set only; no field, particle or 3D layers.

## What we tried
