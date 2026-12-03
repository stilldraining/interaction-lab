---
name: Silicon UI
url: "https://ui.teamofsilicons.com"
repo: "https://github.com/teamofsilicons/silicon-ui"
licence: MIT
cost: free
layers: [behaviour, motion]
install: null
status: candidate
verdict: try
good_for: [elastic and detent sliders, text morph and slot-reel text, hold and confirm gestures, calm spring-based controls]
tried_on: null
example: null
---

# Silicon UI

## What it is

Published by Team of Silicons. 139 registry items (115 components and about 20 blocks, plus a foundation item and shared motion tokens). The repo has 1 star and was last pushed 2026-11-30.

## How to recognise it

- **On screen:** Quiet, restrained controls whose motion feels weighted: sliders that stretch like rubber past their ends, labels that morph letter by letter, numbers that spin into place on slot reels, a destructive button that morphs into an inline confirmation. The docs call the motion calm and physical.
- **Gives it away:** Calm, weighted motion on quiet controls, with the rubber-band slider and the slot-reel numbers. Look-alikes with the same ideas exist, so this is a soft tell.
- **Not visible in a clip:** A shared `silicon-motion-tokens` preset file (durations, easings, springs, staggers) and per-component CSS modules.
- **From its own demos** (read from its pages, not seen running): https://ui.teamofsilicons.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. **Not tried yet.**

- 139 items. Standouts: `elastic-slider`, `text-morph`, `slot-text`, `animated-counter`, `hold-to-confirm`, `swipe-actions`, `confirm-morph`, `theme-switch-eclipse`, `theme-switch-split`, `theme-switch-rise`, `image-compare`, `morph-select`, `expanding-search`, `card-stack`, `toast-stack`, `streamgraph`, `ridgeline`, `waffle-chart`.
- Dependencies: `motion` in 128 of 139 items, `lucide-react` in 83, a few Radix parts. No three.js or shaders.
- Almost every item pulls `silicon-motion-tokens` from the registry; components ship CSS module files alongside the tsx, so installs write extra files.
- Free and MIT. Docs include Markdown pages and llms.txt for AI tools. Mostly a general component kit, so only part of it is lab-worthy.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@silicon-ui`).

## When to reach for it

Reach for it when a piece needs refined spring-driven controls or text transitions. Try `elastic-slider` and `confirm-morph` first.

**Shortlist #10** (3 December 2026), for "Hold to confirm" in the [By need](README.md#by-need) table. The trial should answer: Does its hold-to-confirm (and `confirm-morph`) feel right, against one written with Motion?
