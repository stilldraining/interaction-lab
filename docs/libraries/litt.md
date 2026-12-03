---
name: litt.md
url: "https://littmd.vercel.app"
repo: null
licence: none stated
cost: free (no pricing found)
layers: [behaviour, motion, material]
install: null
status: candidate
verdict: try
good_for: [tactile instrument controls, knobs and faders and meters, spring and curve editors, rolling and seven-segment digits]
tried_on: null
example: null
---

# litt.md

## What it is

litt.md, credited on its site as a design system of controls, overlays, data and agent components on warm stone neutrals, with glass only on floating parts. No source repo found. 295 registry items.

## How to recognise it

- **On screen:** Warm stone neutrals lit from above, raised keys and carved slots; parts come in skins (Flat white paper with ink fills, Rack colour-coded audio gear, Device with LCD glass and tape reels, Heat hazard stripes, Press trays).
- **Gives it away:** Every token and class is prefixed `litt-` (litt-glass, litt-raised, litt-lit, litt-grain); controls say their value in words, and there are three motion tiers (instant, responsive, expressive).
- **From its own demos** (read from its pages, not seen running): https://littmd.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, Second look (3 December 2026). **Not tried yet.**

- 295 items. Standouts by name: knob, fader, vu-meter, step-sequencer, seven-segment, tape-progress, device-rack, clip-launcher, spring-editor, curve-editor, pad, rolling-number, magnetic-button, dither-card, spotlight-card, slide-confirm, hold-confirm, ticker, working-loader, press-loader, gradient-keys, lap-timer.
- Also a large agent UI set (agent-run, agent-timeline, tool-call, composer) and a business set (shopify, cart, dashboard) that the lab would skip.
- Dependencies: motion (the shared `motion` lib item), Radix primitives, sugar-high, Geist fonts via the optional base-styles item.
- Install paths are non-standard: files land under `components/litt/` with per-skin `bodies/*.flat.tsx` files, and the `litt` style item brings CSS variables.
- No licence text or repo found; free to install via the registry.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@litt`).

## When to reach for it

When a piece wants tactile, instrument-like controls or a spring or curve editor for tuning. Try fader, knob, step-sequencer and spring-editor first.
