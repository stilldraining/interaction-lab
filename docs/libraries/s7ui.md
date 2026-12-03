---
name: s7ui
url: "https://s7ui.nijland.cc"
repo: "https://github.com/NiekNijland/s7ui"
licence: MIT (the NOTICE says no Apple artwork, fonts or sounds are included)
cost: free
layers: [behaviour, material, sound]
install: null
status: candidate
verdict: idea bank
good_for: [retro 1-bit desktop interactions, window zoom-rect animation, dithered images and pixel charts, screensaver and system error scenes]
tried_on: null
example: null
---

# s7ui

## What it is

Made by Niek Nijland (repo NiekNijland/s7ui), a System 7-style shadcn registry with original pixel art and bitmap fonts. The repo had 1 star and was last pushed 2026-12-02.

## How to recognise it

- **On screen:** black-and-white pixel windows with striped title bars, menu bars with an inverting highlight, desktop icons on a dithered pattern, and a rolling thin outline that steps from an icon into a window.
- **Gives it away:** strictly 1-bit, 1px-grid drawing, with patterned fills instead of colour and a bitmap chrome typeface; the whole page is laid out as a file browser.
- **From its own demos** (read from its pages, not seen running): https://s7ui.nijland.cc

## What it can do, and what it can't

From its site, repo and registry index, Coverage gaps (3 December 2026). **Not tried yet.**

- 122 index entries: theme, fonts, many shadcn controls redrawn in 1-bit, the `window` and `window-manager` set, desktop and file-view components, and control panels.
- Visual standouts: `zoom-rects` (about 12 stepped XOR outlines in roughly 180 ms), `screensaver`, `dither` and `dither-image`, `one-bit`, `pixel-snap`, `pixel-glyphs`, `chart` (pixel bar, line, area, pie), `card-stack`, `system-error` (the bomb), `startup-screen`, `puzzle`, `sound` and `sound-panel`, `cursors`, `desktop-patterns`.
- Dependencies: mostly Radix; no animation library required. Works with Next, Vite and Inertia; supports reduced motion.
- Narrow style: it is a pastiche of one operating system, so it only suits retro-desktop pieces. Free and MIT.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@s7ui`).

## When to reach for it

Reach for it when a piece should look like a classic Mac desktop. Try `window`, `zoom-rects`, `screensaver` and `dither-image` first.
