---
name: ui-feed.dev
url: https://ui-feed.dev
repo: null
licence: unstated; treat as reference only
cost: free
layers: [behaviour, motion, material]
install: "none: each demo's \"Copy prompt\" is a text file with the full source"
status: tried
verdict: idea bank
good_for: [ready-made specs for skeuomorphic controls, examples of UI SDK controllers driven by physics]
tried_on: 2026-12-02
example: app/lab/ui-sdk/
---

# ui-feed.dev

## What it is

Chris Tate's weekend project: about 90 skeuomorphic demos, all on `@ui-sdk/react`. Each has a "Copy prompt" file (a brief plus the full source in a `<design>` block).

## How to recognise it

- **On screen:** skeuomorphic controls, glossy and physical, from its specs.
- **Our frames:** the cradle switch in `/lab/ui-sdk` follows one of its specs.

## What it can do, and what it can't

Read the Newton's cradle prompt (`P-02-switch-newtons-cradle.txt`, 19 KB) on 2 December 2026:
- The brief asks for the design's look and feel only: "keep my product's content, structure and behaviour". Sizes, colours, easing and fonts are the spec; a reduced-motion fallback is required.
- The source is React and CSS notation: `index.tsx`, `loop.ts` (frame loop) and `sim.ts` (1D collision physics with the thumb in the row of balls, end stops and a notch).
- Shows the split: a hand-written fixed-step physics sim writes transforms, and calls `controller.setChecked(..., { reason: "imperative" })` so the accessible state stays true.
- Can't: be copied into our repo. Use the prompts as specs, credit the author, and build our own.

## What we made with it

The idea behind our cradle switch in `app/lab/ui-sdk/` (see [UI SDK](ui-sdk.md)). We used the prompt for the concept and the controller pattern only; the design, physics and code are our own. The prompt was kept in a scratch folder, not the repo.

## When to reach for it

As a reference and spec when building a physical control, usually alongside [UI SDK](ui-sdk.md).
