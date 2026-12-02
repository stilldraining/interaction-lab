---
name: dotgrain
url: https://dotgrain.space
repo: https://github.com/SachPlayZ/dotgrain
licence: MIT
cost: free (a Pro registry is planned)
layers: [field, material]
install: null
status: candidate
verdict: try
good_for: [dither and ASCII rendering that keeps real DOM text, dithered backgrounds under live content, live dither or ASCII images and video, a full shadcn control set rendered as dither]
tried_on: null
example: null
---

# dotgrain

## What it is

A shadcn-style set of 74 items by SachPlayZ in which every visual is rendered as dither or ASCII by one shared WebGL2 engine, with the real DOM text kept in the page. 2 stars, pushed 21 November 2026; a month old.

## How to recognise it

- **On screen:** everything rendered as dither or ASCII: big pixelated headings, gradients built from ordered dither cells, images and video turned into dots or characters, all in strong palettes (synthwave pink and purple, gameboy green, amber, riso).
- **Gives it away:** real page text kept readable under a dithered treatment, and whole UI controls (buttons, sliders) drawn as dither.
- **Not to confuse with:** textmode.js (a glyph canvas, not page content), Paper's Dithering (one shader, smooth).
- **From its own demos** (seen in the browser, 2 December 2026): https://dotgrain.space

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 75 entries.
  - fields: `dither-field`, `backdrop`, `ascii-rain`;
  - media: `dither-image` (the real image stays for accessibility), `ascii-video` (video or webcam);
  - text: `dither-reveal`, `scramble-text`, `hero-terminal`;
  - plus a whole shadcn control set (button, slider, switch, dialog, data table) rebuilt as dither.
- **Engine:** one shared WebGL2 context per page. Ordered dither (Bayer, blue noise) runs on the GPU; Atkinson and Floyd-Steinberg run on the CPU for stills. It pauses offscreen.
- **Theming:** a `DitherProvider` sets mode, pattern, cell size, palette (ink, gameboy, amber, phosphor, cga, riso) and glyphs for a subtree.
- **Versus [textmode.js](textmode-js.md):** textmode is a creative-coding canvas for bespoke glyph art; dotgrain is ready-made React UI that dithers real content.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@dotgrain`), passed on by the main thread.

## When to reach for it

Dither and ASCII looks over live UI. Try `dither-reveal` and `dither-field`.
