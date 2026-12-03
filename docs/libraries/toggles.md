---
name: Theme Toggles
use_it_for: "14 animated dark and light mode toggles: sun and moon, eclipse, lightbulb, wall switch, horizon"
category: [Interface motion, Controls and dials]
tags: []
tried: no
made_with: []
link: "https://toggles.dev"
price: Free
---

# Theme Toggles

## What it is

By alfiejones (repo theme-toggles; docs at toggles.dev). Animated theme toggles for React, Vue and Svelte, also shipped as `@theme-toggles/*` npm packages. Repo has 834 stars and was last pushed 2026-09-23.

Source: https://github.com/alfiejones/theme-toggles · MIT (per repo README)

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

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@toggles`).

## When to reach for it

When a piece needs a theme switch to animate between light and dark. Try `eclipse` or `light-switch` first.
