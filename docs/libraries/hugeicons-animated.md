---
name: Hugeicons Animated
url: "https://hugeicons-animated.com"
repo: "https://github.com/enesgules/hugeicons-animated"
licence: MIT (repo); icon shapes come from Hugeicons
cost: free
layers: [motion]
install: null
status: candidate
verdict: idea bank
good_for: [hover-animated icons in buttons and menus, small icon micro-interactions, a ready set of 227 animated glyphs]
tried_on: null
example: null
---

# Hugeicons Animated

## What it is

Made by enesgules (the repo owner; the page credits Hugeicons for the icon set and says the icons are animated by hand). A shadcn registry of animated React icons. Repo has 113 stars and was last pushed 2026-12-01.

## How to recognise it

- **On screen:** familiar thin-line Hugeicons glyphs (bell, arrows, clock, cloud, camera and so on) that animate on hover, for example a bell swinging or an arrow nudging.
- **Gives it away:** thin-line Hugeicons glyphs that move on hover. Hard to tell from other animated icon sets by eye.
- **Not visible in a clip:** item names follow Hugeicons naming with numeric suffixes (`notification-03`, `arrow-down-01`, `add-circle`); the install command is `npx shadcn add @hugeicons-animated/<icon>`; the site tagline is "Beautiful React icons. Now they move."
- **From its own demos** (read from its pages, not seen running): https://hugeicons-animated.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 201–300. **Not tried yet.**

- 227 items in the registry, all `registry:ui`, every one depends on `motion`. The homepage grid text says 187 icons, so the count differs between page and registry.
- Each icon installs as source code you own; there is no icon package.
- Free; repo is MIT. Hugeicons' own free set licence was not checked.
- Stand-outs by name: `notification-03` (the homepage example), `cloud-rain`, `cloud-lightning`, `battery-charging-01`, `credit-card`, `alarm-clock`.
- Icons only: no controls, backgrounds or scene pieces.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@hugeicons-animated`).

## When to reach for it

Reach for it when a replica needs icons that react to the pointer without hand-animating SVGs. Try `notification-03` and `battery-charging-01` first.
