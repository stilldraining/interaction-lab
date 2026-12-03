---
name: Abu Shaid (Syed) UI
use_it_for: Tactile spring widgets, cursor-reactive ASCII and liquid effects, retro hardware widgets with click sounds
category: [Hardware and instrument panels, Glyph and ASCII fields]
tags: [skeuomorphic, springy, led, ascii, ui sound, slider, hold to confirm, wheel picker, toast stack, stationery, web audio]
tried: yes
made_with: []
link: "https://syed.flinkeo.online"
price: Free
---

# Abu Shaid (Syed) UI

## What it is

Made by Syed (Abu Shaid), a developer in Dhaka, as a personal portfolio plus component registry. The site shows 73 components and 14 blocks and cites 21st.dev views; the GitHub repo for the portfolio had 1 star and was pushed 2026-12-02.

Source: https://github.com/abushaidislam/abushaidislam · MIT per the site; the GitHub repo shows no licence

## How to recognise it

- **On screen** (task-notification-stack, seen in a comparison build on 3 December 2026): a compact card about 150 px tall with a double bezel (a charcoal outer ring around a darker panel). It has round "…" and "×" buttons on its top edge, a bell-icon Skip and a glossy green Done pill with a scalloped check. Its sheets stack below it about 18 px apart. Skip sinks and fades the card while the next one springs up, overlapping it for a few frames.
- **Gives it away** (seen):
  - The double bezel.
  - The "…" and "×" buttons.
  - The green Done pill.
  - Sheets below rather than above.
- **Our frames** (seen): `app/lab/compare/toast/abushaidislam/` (comparison build).

## What it can do, and what it can't

From its site, repo and registry index, Coverage gaps (3 December 2026), unless marked seen.

- (read) 102 index entries: about 73 components, 14 blocks, 3 lib or hook entries and 9 style entries. Many are generic (testimonials, blog, contribution graph, consent manager).
- (read) Standouts: `number-wheel-switch`, `kinetic-numeral`, `fm-radio-tuner` (dot-matrix LCD, Web Audio clicks), `retro-hardware-handheld-clock` (dot-matrix bitmap engine, synthesised clicks, 3D rocker), `liquid-morph-text`, `isometric-brand-plinth` (ASCII fire simulation), `ascii-spotlight-error`, `radial-dissolve-brand-card` (procedural canvas shader), `thermal-receipt`, `card-shuffle-deck`, `elastic-slider`, `slide-to-unlock`, `wheel-picker`, `perspective-stack-gallery`, `spatial-card-carousel`, `reactive-gradient-character`, `aurora-search-bar`, `matrix-chevron-button`, `dot-grid-spotlight`, plus `haptic` and `use-sound` helpers.
- (read) Worth trying first, for a tactile hardware-style control or a cursor-reactive text or ASCII effect: `liquid-morph-text`, `ascii-spotlight-error` and `fm-radio-tuner`.
- (read) Dependencies: mostly `motion`; some use @base-ui/react, jotai, @ncdai packages, and the block `not-found-01` uses p5.
- (read) Licence: the site states MIT but the portfolio repo has no licence file; licences do not gate the lab.
- (read) Quality is uneven and many items are plain marketing sections. Free; the site has a Sponsors page.
- (seen) `task-notification-stack` can't flip its stack: sheets go downward from a bottom origin, and the card's size and layout are fixed.

## What we tried

### 2026-12-03: Toast-stack comparison build

- **Route:** `app/lab/compare/toast/abushaidislam/`, with `task-notification-stack` used verbatim.
- **What we saw:** the double-bezel card with sheets about 18 px apart below it; Skip sinks and fades the card while the next springs up.
- **What bit us:** sheets stack downward with no prop to flip that, the card's size and layout are fixed, and Skip is a snooze that slides 26 px and fades, with no tilt or blur. It came last of 6 in the [toast-stack comparison](comparisons/toast-stacks.md).

## Not this

- **For a task-card stack like a1x45h's** ([toast-stack comparison](comparisons/toast-stacks.md), last of 6, 1.5/10). Its sheets stack downward from a bottom origin, with no prop to flip that. The card's size and layout are fixed, and Skip is a snooze that slides 26 px and fades, with no tilt or blur.
