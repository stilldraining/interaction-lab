---
name: Taut UI
url: "https://taut-ui.com"
repo: "https://github.com/Williamlp-dev/taut-ui"
licence: MIT
cost: free
layers: [behaviour, motion, material]
install: null
status: candidate
verdict: idea bank
good_for: [corner-morphing buttons with spring press, tactile Base UI switches and sliders, anchored toasts with swipe dismissal]
tried_on: null
example: null
---

# Taut UI

## What it is

By Williamlp-dev. A Base UI component set (not Radix) with tactile spring motion, written to be read by AI agents (it offers /llms.txt). Repo has 0 stars and was last pushed 2026-12-02.

## How to recognise it

- **On screen:** Buttons that change corner radius on press (round to square), switches whose handle grows when pressed, pill tab indicators, sliders whose thumb swells, toasts that enter with a spring and swipe away. The home page shows a Material-3-expressive style shape language.
- **Gives it away:** Buttons that change corner radius on press, switches whose handle grows, sliders whose thumb swells. Material-3-expressive feel.
- **Not visible in a clip:** Springs are CSS `linear(...)` curves in a `--taut-spring` variable with size tokens `--r-full`, `--r-pressed`, `--r-square`; no motion library in dependencies. Install is `npx shadcn add @taut-ui/button`.
- **From its own demos** (read from its pages, not seen running): https://taut-ui.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 239 index items: 39 `registry:ui` components, 7 libs (incl. `morph`, `ripple`, `utils`, and Base UI helpers), 1 hook, and 192 `registry:example` variants named `p-<component>-<n>` (for example `p-button-10` Morph and Selected, `p-tooltip-4` Morphing Toolbar, `p-number-field-2` Scrub Area).
- Dependencies: `@base-ui/react` (39 items), `lucide-react`, `class-variance-authority`. No motion, GSAP or three.
- Free; MIT. Nothing odd about install paths found.
- Standard control set only; no field, particle or 3D layers.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@taut-ui`).

## When to reach for it

When the lab wants a base set of shadcn-style controls that already feel pressed and springy, built on Base UI. Try `button` with `p-button-10`, then `switch` and `slider`.
