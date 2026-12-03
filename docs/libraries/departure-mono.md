---
name: Departure Mono
use_it_for: "Pixel monospace font (OFL) for HUD, ASCII and block-character pieces; crisp at multiples of 11px; no ● ○"
category: [Fonts]
tags: []
tried: yes
made_with: []
link: "https://departuremono.com"
price: Free
---

# Departure Mono

## What it is

A monospaced pixel font with a lo-fi, techy look, by Helena Zhang. The site and repo are by Helena Zhang and Tobias Fried.
- **Licence:** the font is under the SIL Open Font License 1.1; the site's code is MIT.
- **Release:** v1.500 (May 2025), with OTF, WOFF and WOFF2.
- **It isn't on npm.**

Source: https://github.com/rektdeckard/departure-mono · SIL Open Font License 1.1 (font); MIT (site code)

## How to recognise it

- **On screen:** a pixel monospace typeface with a lo-fi, terminal feel: square-cornered letters built from visible pixels.
- **Gives it away:** stair-stepped curves on letters like S and O, a 7-pixel-wide cell, and crispness only at multiples of 11px.
- **Our frames:** `/lab/departure-mono` (a pixel HUD) and the split-flap board in `/lab/kokonut`.

## What it can do, and what it can't

Tried on 2 December 2026 with v1.500 in Next 16.4.

**Setup:**
- **OTF and TTF** (3 December 2026): `DepartureMono-Regular.otf` (84 KB) from the same folder of the repo, and `DepartureMono-Regular.ttf` (109 KB) converted from it for textmode.js.
- We copied `DepartureMono-Regular.woff2` (22 KB) and its `LICENSE` (as `OFL.txt`) from the repo's `public/assets/` into `public/lab/fonts/departure-mono/`. The fonts README credits it.
- It loads through `next/font/local` (`variable: "--font-departure"`) and is used as `font-[family-name:var(--font-departure)]`.
- Next adds its usual size-matched fallback face (`departure Fallback`).

**What we saw:**
- **Grid:** each glyph is 7 px wide per 11 px of size (14 px at 22 px). The README says it's pixel-perfect at multiples of 11 px; 11, 22 and 33 px looked crisp. Our 16 px row is off the grid; it looked fine in the screenshot, which is too small to judge.
- **Coverage:** we checked 39 symbols, plus a set of accented Latin, punctuation and pictographs. To check, we measured each character with two different fallback fonts behind it: a missing glyph changes width.
  - **Present:** box drawing (┌─┬┐├┼┤└┴┘), shade blocks (░▒▓█), triangles (▲▼◀▶), arrows, £€¥, ✓✗, accented Latin, “” « », …, °, ±, ×, ÷.
  - **Missing:** ● and ○ (they fall back to another font).
- **No console errors.**

## What we tried

*Before the reshape:* tried on 2026-12-02; install `public/lab/fonts/departure-mono/DepartureMono-Regular.woff2 (from the repo's public/assets) with next/font/local`; example `app/lab/departure-mono/`.

`app/lab/departure-mono/`, at http://localhost:3010/lab/departure-mono.
- **A HUD panel:** "NODE-07 · 99.9%", a ticking uptime readout, "EDGE · LONDON" at 33 px, req/s, p99 and error stats at 22 px, and a block-character progress bar.
- **A size ladder** (11, 22, 33 and 16 px), an ASCII ramp and a symbol row.

## When to reach for it

- **Pixel, ASCII and HUD pieces:** set it at multiples of 11 px.
- **Bullets:** use ■ or █ instead of ● or ○.
- **For 3D text with troika,** use the OTF or WOFF build: troika can't read WOFF2.
- **For [textmode.js](textmode-js.md),** use `public/lab/fonts/departure-mono/DepartureMono-Regular.ttf`. textmode reads only TrueType outlines, and Departure Mono's OTF is CFF, so we converted it with fonteditor-core (3 December 2026). It has ■ □ ┌ ┐ └ ┘ ╱ · ▒ (not ▣). At `fontSize: 11` its cells are about 7 × 14 px. Used in `/lab/glyph-web`.
- **Next to try it on:** the splat island's DOM label, and a [textmode.js](textmode-js.md) field.
