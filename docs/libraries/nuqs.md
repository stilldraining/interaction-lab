---
name: nuqs
url: https://nuqs.dev
repo: https://github.com/47ng/nuqs
licence: MIT
cost: free
layers: [behaviour]
install: npm i nuqs (have 2.x)
status: adopted
verdict: adopt
good_for: [URL state, variant switches on showcases]
tried_on: 2026-10-11
example: components/segmented-nav/
---

# nuqs

## What it is

Type-safe URL search-param state for React, by François Best.

## How to recognise it

- **On screen:** nothing. It keeps state in the URL.
- **Gives it away:** only the address bar: `?variant=` or `?post=` changing as you switch options, and the choice surviving a reload.
- **Our frames:** variant switches in Segmented Nav, Jelly Control, Particle Toggle and the Spark island (`?post=`).

## What it can do, and what it can't

- Keeps state such as `?motion=original|refined` in the URL, so variants are linkable.
- Can't: anything visual.

## What we made with it

Variant switches in Segmented Nav, Jelly Control, Action Split, Value Slider and Vibe Select.

## When to reach for it

Any state worth linking to: variants, presets, shader parameters on a lab page.
