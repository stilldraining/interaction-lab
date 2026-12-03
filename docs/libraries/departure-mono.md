---
name: Departure Mono
use_it_for: "Pixel monospace font (OFL) for HUD, ASCII and block-character pieces; crisp at multiples of 11px; no ● ○"
category: [Fonts]
tags: [pixels, pixel art, glyphs, ascii, hud, still]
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

- **On screen** (seen): a pixel monospace typeface with a lo-fi, terminal feel: square-cornered letters built from visible pixels.
- **Gives it away** (seen): stair-stepped curves on letters like S and O, a 7-pixel-wide cell, and crispness only at multiples of 11px.
- **Our frames** (seen): `/lab/departure-mono` (a pixel HUD) and the split-flap board in `/lab/kokonut`.

## What it can do, and what it can't

**What we saw** (seen, in `/lab/departure-mono`):
- **Grid:** each glyph is 7 px wide per 11 px of size (14 px at 22 px). (read) The README says it's pixel-perfect at multiples of 11 px; (seen) 11, 22 and 33 px looked crisp. Our 16 px row is off the grid; it looked fine in the screenshot, which is too small to judge.
- **Coverage:** we checked 39 symbols, plus a set of accented Latin, punctuation and pictographs. To check, we measured each character with two different fallback fonts behind it: a missing glyph changes width.
  - **Present:** box drawing (┌─┬┐├┼┤└┴┘), shade blocks (░▒▓█), triangles (▲▼◀▶), arrows, £€¥, ✓✗, accented Latin, “” « », …, °, ±, ×, ÷.
  - **Missing:** ● and ○ (they fall back to another font).
- **Next adds its usual size-matched fallback face** (`departure Fallback`).

**How to use it:**
- (seen) **Pixel, ASCII and HUD pieces:** set it at multiples of 11 px.
- (seen) **Bullets:** use ■ or █ instead of ● or ○.
- (read) **For 3D text with troika,** use the OTF or WOFF build: troika can't read WOFF2.
- (seen) **For [textmode.js](textmode-js.md),** use `public/lab/fonts/departure-mono/DepartureMono-Regular.ttf`. textmode reads only TrueType outlines, and Departure Mono's OTF is CFF, so we converted it. It has ■ □ ┌ ┐ └ ┘ ╱ · ▒ (not ▣). At `fontSize: 11` its cells are about 7 × 14 px.

## What we tried

### 2026-12-02: Pixel HUD in the lab

- **Version:** v1.500, in Next 16.4.
- **Install:** `public/lab/fonts/departure-mono/DepartureMono-Regular.woff2` (from the repo's `public/assets`) with `next/font/local`. We copied `DepartureMono-Regular.woff2` (22 KB) and its `LICENSE` (as `OFL.txt`) from the repo's `public/assets/` into `public/lab/fonts/departure-mono/`. The fonts README credits it.
- **Loading:** through `next/font/local` (`variable: "--font-departure"`), used as `font-[family-name:var(--font-departure)]`.
- **Route:** `app/lab/departure-mono/`, at http://localhost:3010/lab/departure-mono.
  - **A HUD panel:** "NODE-07 · 99.9%", a ticking uptime readout, "EDGE · LONDON" at 33 px, req/s, p99 and error stats at 22 px, and a block-character progress bar.
  - **A size ladder** (11, 22, 33 and 16 px), an ASCII ramp and a symbol row.
- **What we saw:** crisp at 11, 22 and 33 px; no console errors.
- **What bit us:** ● and ○ are missing and fall back to another font.

### 2026-12-03: OTF and TTF for textmode.js

- **Files:** `DepartureMono-Regular.otf` (84 KB) from the same folder of the repo, and `DepartureMono-Regular.ttf` (109 KB) converted from it with fonteditor-core.
- **Path:** used in `/lab/glyph-web`.
- **What bit us:** textmode reads only TrueType outlines and the OTF is CFF, so it needed the conversion. It has no ▣.
- **Next to try it on:** the splat island's DOM label, and a [textmode.js](textmode-js.md) field.
