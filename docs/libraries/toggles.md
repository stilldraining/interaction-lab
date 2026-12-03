---
name: Theme Toggles
url: "https://toggles.dev"
repo: "https://github.com/alfiejones/theme-toggles"
licence: MIT (per repo README)
cost: free
layers: [motion]
install: null
status: candidate
verdict: watch
good_for: [animated sun and moon switches, eclipse and light-switch themes, drop-in dark mode buttons]
tried_on: null
example: null
---

# Theme Toggles

## What it is

By alfiejones (repo theme-toggles; docs at toggles.dev). Animated theme toggles for React, Vue and Svelte, also shipped as `@theme-toggles/*` npm packages. Repo has 834 stars and was last pushed 2026-09-23.

## How to recognise it

- **On screen:** A single small icon button that turns a sun into a moon in different ways: sweeping, spinning, expanding, an eclipse, a lightbulb, a wall switch, a half sun, nested circles.
- **Gives it away:** A lone sun-to-moon icon button, with a different transition per item (sweep, spin, eclipse, lightbulb, wall switch).
- **Not visible in a clip:** Items are single `.tsx` files named by effect (`around`, `classic`, `dark-inner`, `dark-side`, `eclipse`, `expand`, `spin`, `half-sun`, `horizon`, `inner-moon`, `lightbulb`, `light-switch`, `simple`, `within`) installed to `components/ui/<name>.tsx`.
- **From its own demos** (read from its pages, not seen running): https://toggles.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- 14 `registry:block` items, no listed dependencies or registry dependencies.
- Free. The repo's GitHub licence field is empty but the README says MIT.
- One control only; no wider component set.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@toggles`).

## When to reach for it

When a piece needs a theme switch to animate between light and dark. Try `eclipse` or `light-switch` first.
