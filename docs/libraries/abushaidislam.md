---
name: Abu Shaid (Syed) UI
url: "https://syed.flinkeo.online"
repo: "https://github.com/abushaidislam/abushaidislam"
licence: MIT per the site; the GitHub repo shows no licence
cost: free; a Sponsors page exists
layers: [behaviour, motion, material, sound]
install: null
status: candidate
verdict: try
good_for: [tactile hardware-style widgets, cursor-reactive liquid and ASCII effects, spring sliders and wheel inputs, isometric card stacks]
tried_on: null
example: null
---

# Abu Shaid (Syed) UI

## What it is

Made by Syed (Abu Shaid), a developer in Dhaka, as a personal portfolio plus component registry. The site shows 73 components and 14 blocks and cites 21st.dev views; the GitHub repo for the portfolio had 1 star and was pushed 2026-12-02.

## How to recognise it

- **On screen:** hardware-like widgets with bezels, dials and dot-matrix readouts; a spotlight cone sweeping over an ASCII field; blobby gooey text that swells under the cursor; stacked isometric cards that lift on hover; a deck of cards flicked to the back.
- **Gives it away:** a dark Swiss-editorial and retro-hardware look with spring physics and small clicks, applied to unusual controls (number wheel, FM tuner, thermal receipt).
- **From its own demos** (read from its pages, not seen running): https://syed.flinkeo.online/components

## What it can do, and what it can't

From its site, repo and registry index, Coverage gaps (3 December 2026). **Not tried yet.**

- 102 index entries: about 73 components, 14 blocks, 3 lib or hook entries and 9 style entries. Many are generic (testimonials, blog, contribution graph, consent manager).
- Standouts: `number-wheel-switch`, `kinetic-numeral`, `fm-radio-tuner` (dot-matrix LCD, Web Audio clicks), `retro-hardware-handheld-clock` (dot-matrix bitmap engine, synthesised clicks, 3D rocker), `liquid-morph-text`, `isometric-brand-plinth` (ASCII fire simulation), `ascii-spotlight-error`, `radial-dissolve-brand-card` (procedural canvas shader), `thermal-receipt`, `card-shuffle-deck`, `elastic-slider`, `slide-to-unlock`, `wheel-picker`, `perspective-stack-gallery`, `spatial-card-carousel`, `reactive-gradient-character`, `aurora-search-bar`, `matrix-chevron-button`, `dot-grid-spotlight`, plus `haptic` and `use-sound` helpers.
- Dependencies: mostly `motion`; some use @base-ui/react, jotai, @ncdai packages, and the block `not-found-01` uses p5.
- Licence: the site states MIT but the portfolio repo has no licence file; licences do not gate the lab.
- Quality is uneven and many items are plain marketing sections. Free.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@abushaidislam`).

## When to reach for it

Reach for it when you want a tactile hardware-style control or a cursor-reactive text or ASCII effect. Try `liquid-morph-text`, `ascii-spotlight-error` and `fm-radio-tuner` first.
