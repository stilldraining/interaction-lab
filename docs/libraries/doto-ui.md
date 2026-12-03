---
name: Doto UI
use_it_for: Nothing OS-style dot-matrix text and icons, white dots on black with one red accent
category: [Dot-matrix displays and loaders]
tags: [dots, led, glow, icon, hold to confirm, swipe deck, svg]
tried: yes
made_with: []
link: "https://doto-ui.ahmadraza.cv"
price: Free
---

# Doto UI

## What it is

Dot-matrix React components in the style of Nothing OS, by Ahmad Raza (MrReal). The repo is new (0 stars, pushed 29 November 2026).

Source: https://github.com/MrRealORG/doto-ui · MIT

## How to recognise it

- **On screen** (seen): Nothing OS-style dot matrix: round white dots on black, with a single red accent dot or two, sometimes glowing.
- **Gives it away** (seen): monochrome plus exactly one red accent, and round dots (not square pixels).
- **Not to confuse with** (read): Soonish (square amber pixels in 5x5 grids), dotmatrix (tiny grey and white loaders), React Bits' DotGrid (a springy background grid).
- **Our frames** (seen): "EDGE · LONDON" in `/lab/instrument-panel`; its own site's hero shows the red-and-white dot field.

## What it can do, and what it can't

**`dots` and `dotfont`** (seen, in `/lab/instrument-panel`, 2 December 2026):
- **What they are:** `dotfont` is a 5x7 dot alphabet (A to Z, 0 to 9, space and `· - ! ? : . ♥`); `textCells(text)` returns the lit cells. `dots` is `DotIcon`, 15 hand-built dot icons (sun, bolt, heart, bell, wifi, battery, clock and more).
- **We drew the text ourselves:** an SVG of every cell, lit ones solid and unlit ones at 8%, so it reads as a Nothing OS-style matrix. It's crisp at any size.
- **The install brings its theme:** `doto-theme` added three font packages (Doto, Inter and JetBrains Mono from Fontsource, pinned 5.3.0), `@import`s of their CSS into `globals.css`, and `--doto-*` colours and `font-dot` utilities. None of our tokens changed, but every page loaded those font CSS files, which the dot font doesn't need. Its theme also carried a global `prefers-reduced-motion` rule that cut every animation on the site to near zero.
- **Its CSS now lives on its lab page, not in `globals.css`** (2 December 2026). `globals.css` is built into every published piece, so library styles stay scoped: copied as installed into `components/lab-vendor/doto-ui/doto-ui.css`, a small Tailwind entry (`@reference "../../../app/globals.css"`, then `@import "tailwindcss/utilities.css" layer(utilities) source(none)` and `@source` on its folder and lab route, with no preflight) so its own utilities still compile. Only its lab pages import it. `/lab/instrument-panel` imports it, so the fonts and the reduced-motion rule now apply on that page only; Making removed the originals (bf649e6).
- **No console errors.**

**`dot-canvas`** (seen, in the dot-field comparison build): a fixed 232 × 288 widget with a 10 px grid, its own "N" glyph and no props. See Not this.

**From the registry pass** (read; site, repo and registry index, 2 December 2026):

- **Registry:** 83 items.
  - dot matrix: `dots`, `dotfont`, `dot-canvas`, `dot-lens`, `interactive-dot-grid`, `glyph-progress`;
  - numbers and clocks: `count-up` (possibly a plain tween, not a roll), `flip-clock`;
  - confirm: `hold-confirm`, `long-press`;
  - other: `status-bar`, `morph-menu`, `volume-hud`, `swipe-deck`, `passcode-keypad`, and `sfx` (a sound lib).
- **Needs:** mostly nothing from npm (`lucide-react` for a few). Most items pull its `doto-theme` and `tokens` items, so expect its own styling.
- **Worth trying next:** `hold-confirm`.

## What we tried

### 2026-12-02: Instrument panel in the lab

- **Version:** not recorded; added through shadcn 4.21.4, in Next 16.4.
- **Install:** `npx shadcn@latest add @doto-ui/dots @doto-ui/dotfont`.
- **Route:** `app/lab/instrument-panel/`, at http://localhost:3010/lab/instrument-panel: an instrument panel built from registry batch 1 (Crucible, Doto UI, Tactile UI, Cult UI, Bevel, Soundza and the SmoothUI stepper). Sound is off until its switch is on.
- **What we saw:** `DotText` (our SVG renderer over `textCells`) spells "EDGE · LONDON" at the top. No console errors.
- **What bit us:** `doto-theme` came with the install. It put three font imports into `globals.css`, loaded on every page, and a global `prefers-reduced-motion` rule that cut every animation on the site to near zero. Its CSS now lives in `components/lab-vendor/doto-ui/doto-ui.css`, imported only by its lab pages; Making removed the originals (bf649e6).

### 2026-12-03: Dot-map comparison build

- **Route:** `app/lab/compare/terrain/doto/`, with a forked `dot-canvas` in `components/lab-vendor/doto-ui/compare/`, for the [dot-field comparison](comparisons/dot-fields.md).
- **Result:** 3rd of 8, 7/10.
- **What bit us:** `dot-canvas` is a fixed 232 × 288 widget with a 10 px grid, its own "N" glyph and no props. It had to be forked into plain canvas dots, so nothing of Doto UI shows in the result.

## Not this

- **For a large dot map** ([dot-field comparison](comparisons/dot-fields.md), 3rd of 8, 7/10). Its `dot-canvas` is a fixed 232 × 288 widget with a 10 px grid, its own "N" glyph and no props. It had to be forked into plain canvas dots, so nothing of Doto UI shows in the result.
