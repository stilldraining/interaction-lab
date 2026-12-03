---
name: dotgrain
use_it_for: Dithered or ASCII backgrounds, images and video over live UI, with the real text kept in the page
category: [Dot and dither fields, Glyph and ASCII fields]
tags: [dots, glyphs, dither, ascii, noise field, text scramble, text reveal, image, smooth, webgl2]
tried: yes
made_with: []
link: "https://dotgrain.space"
price: Free
---

# dotgrain

## What it is

A shadcn-style set of 74 items by SachPlayZ in which every visual is rendered as dither or ASCII by one shared WebGL2 engine, with the real DOM text kept in the page. 2 stars, pushed 21 November 2026; a month old. Found in the shadcn registry index (`@dotgrain`), passed on by the main thread.

Source: https://github.com/SachPlayZ/dotgrain · MIT

## How to recognise it

- **On screen** (seen in two comparison builds, 3 December 2026):
  - **As a dot field:** one dithered mark per grid cell. The edges of soft areas break into a regular stipple from its blue-noise pattern, a fine, even grain.
  - **As a glyph field:** characters from its own glyph atlas laid along noise strands. Each strand is one glyph and one colour repeated in a run (`/ / / /`, `■ ■ ■`), so it looks banded rather than sprinkled.
- **Gives it away** (seen):
  - Runs of identical characters along a strand.
  - Colour that follows the field's value, so separate pink, teal and violet strands.
  - A smooth, slow change instead of per-cell flicker.
  - In dither mode, marks are square unless masked.
- **Our frames** (seen): `app/lab/compare/terrain/dotgrain/` and `app/lab/compare/glyph/dotgrain/` (comparison builds).

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026, unless marked seen.

- **Registry** (read): 75 entries.
  - fields: `dither-field`, `backdrop`, `ascii-rain`;
  - media: `dither-image` (the real image stays for accessibility), `ascii-video` (video or webcam);
  - text: `dither-reveal`, `scramble-text`, `hero-terminal`;
  - plus a whole shadcn control set (button, slider, switch, dialog, data table) rebuilt as dither.
- **Engine** (read): one shared WebGL2 context per page. Ordered dither (Bayer, blue noise) runs on the GPU; Atkinson and Floyd-Steinberg run on the CPU for stills. It pauses offscreen.
- **Theming** (read): a `DitherProvider` sets mode, pattern, cell size, palette (ink, gameboy, amber, phosphor, cga, riso) and glyphs for a subtree.
- **Worth trying first** (read): `dither-reveal` and `dither-field`.
- **Pro** (read): a Pro registry is planned.
- **Versus [textmode.js](textmode-js.md)** (read): textmode is a creative-coding canvas for bespoke glyph art; dotgrain is ready-made React UI that dithers real content.
- **Can't** (seen): vary mark size per cell, or draw more than ground plus one colour per layer. See Not this.

## What we tried

### 2026-12-03: Dot-map and glyph-field comparison builds

- **Dot map:** `app/lab/compare/terrain/dotgrain/`, built with `dither-image` and the engine, for the [dot-field comparison](comparisons/dot-fields.md).
- **Glyph field:** `app/lab/compare/glyph/dotgrain/`, built with `dither-field` in ASCII mode, for the [glyph-field comparison](comparisons/glyph-fields.md).
- **What we saw:** a fine, even blue-noise stipple in the dot map, and banded strands of repeated glyphs in the glyph field.
- **What bit us:** marks are square, so the green terrain took about 12 stacked layers and a CSS mask for round dots. The glyph field barely flickers (22% against the reference's 78%), and more flicker means a faster-moving web.

## Not this

- **For a glyph field that flickers cell by cell** ([glyph-field comparison](comparisons/glyph-fields.md), 3rd of 5). A glyph and its colour are a pure function of the smooth noise value, so strands come out one colour each as runs of the same character, and they barely flicker (22% against the reference's 78%). Speed and flicker are tied: more flicker means a faster-moving web.
- **As the only renderer for a multi-tone dot map** ([dot-field comparison](comparisons/dot-fields.md)). It draws square marks, at most ground plus one colour per layer, with no size per cell. The green terrain took about 12 stacked layers and a CSS mask for round dots.
