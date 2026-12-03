---
name: nuqs
use_it_for: URL state for variants and presets
category: [Tools and directories]
tags: []
tried: yes
made_with: ["[Particle Toggle](https://claude.ai/artifact/HzhJZry9tB1okrcBdzbcJR)"]
link: "https://nuqs.dev"
price: Free
---

# nuqs

## What it is

Type-safe URL search-param state for React, by François Best.

Source: https://github.com/47ng/nuqs · MIT

## How to recognise it

- **On screen:** nothing. It keeps state in the URL.
- **Gives it away:** only the address bar: `?variant=` or `?post=` changing as you switch options, and the choice surviving a reload.
- **Our frames:** variant switches in Segmented Nav, Jelly Control, Particle Toggle and the Spark island (`?post=`).

## What it can do, and what it can't

- Keeps state such as `?motion=original|refined` in the URL, so variants are linkable.
- Can't: anything visual.

## What we tried

*Before the reshape:* tried on 2026-10-11; install `npm i nuqs (have 2.x)`; example `components/segmented-nav/`.

Variant switches in Segmented Nav, Jelly Control, Action Split, Value Slider and Vibe Select.

## When to reach for it

Any state worth linking to: variants, presets, shader parameters on a lab page.
