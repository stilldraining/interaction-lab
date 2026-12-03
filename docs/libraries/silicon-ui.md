---
name: Silicon UI
use_it_for: Calm, weighted spring controls and text transitions, such as a rubber-band slider, slot-reel numbers and hold to confirm
category: [Controls and dials, Numbers and split-flap]
tags: [plain ui, springy, slider, rolling digits, text reveal, morph, hold to confirm, toast stack, css]
tried: no
made_with: []
link: "https://ui.teamofsilicons.com"
price: Free
---

# Silicon UI

## What it is

Published by Team of Silicons. 139 registry items (115 components and about 20 blocks, plus a foundation item and shared motion tokens). The repo has 1 star and was last pushed 2026-11-30. Found in the shadcn registry directory pass (`@silicon-ui`).

Source: https://github.com/teamofsilicons/silicon-ui · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): Quiet, restrained controls whose motion feels weighted: sliders that stretch like rubber past their ends, labels that morph letter by letter, numbers that spin into place on slot reels, a destructive button that morphs into an inline confirmation. The docs call the motion calm and physical.
- **Gives it away** (read): Calm, weighted motion on quiet controls, with the rubber-band slider and the slot-reel numbers. Look-alikes with the same ideas exist, so this is a soft tell.
- **Not visible in a clip** (read): A shared `silicon-motion-tokens` preset file (durations, easings, springs, staggers) and per-component CSS modules.
- **From its own demos** (read from its pages, not seen running): https://ui.teamofsilicons.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 401–500. All points are read.

- 139 items. Standouts: `elastic-slider`, `text-morph`, `slot-text`, `animated-counter`, `hold-to-confirm`, `swipe-actions`, `confirm-morph`, `theme-switch-eclipse`, `theme-switch-split`, `theme-switch-rise`, `image-compare`, `morph-select`, `expanding-search`, `card-stack`, `toast-stack`, `streamgraph`, `ridgeline`, `waffle-chart`.
- Worth trying first: `elastic-slider` and `confirm-morph`.
- Not known yet: whether its `hold-to-confirm` and `confirm-morph` feel right against one written with Motion.
- Dependencies: `motion` in 128 of 139 items, `lucide-react` in 83, a few Radix parts. No three.js or shaders.
- Almost every item pulls `silicon-motion-tokens` from the registry; components ship CSS module files alongside the tsx, so installs write extra files.
- Free and MIT. Docs include Markdown pages and llms.txt for AI tools. Mostly a general component kit, so only part of it is lab-worthy.

## What we tried
