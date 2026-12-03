---
name: Interior
use_it_for: Small single-purpose micro-interactions where you keep the hook and restyle the look
category: [Controls and dials]
tags: [plain ui, hold to confirm, dynamic island, swipe deck, meter, gauge, slider, morph, loader]
tried: no
made_with: []
link: "https://www.interior.dev"
price: Free
---

# Interior

## What it is

63 copy-paste React micro-interactions by ozzy (ddoemonn on GitHub). Each file exports a headless hook and a styled component together (for example `useHoldToConfirm` with `HoldToConfirm`). About 1,300 stars, pushed 26 November 2026. Candidate from the shadcn registry index (`@interior`), passed on by the main thread.

Source: https://github.com/ddoemonn/interior · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): 63 compact micro-interactions in a calm, neutral style: hold to confirm, a live activity pill, number steppers, quota rings, segment meters, a swipe deck, icon morphs.
- **Gives it away** (read): small, single-purpose interactions in a neutral style.
- **Not visible in a clip** (read): each item is a headless hook plus a styled example.
- **From its own demos** (read from its pages, not seen running): https://www.interior.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 63 single-file items, all needing only `motion`. The widest range of interaction parts in this group, with one dependency.
  - confirm and press: `hold-to-confirm`, `long-press`, `press-depth`;
  - live status: `live-activity`, `status-tag`, `typing-indicator`;
  - numbers: `number-stepper`, `value-flash`;
  - meters: `quota-ring`, `segment-meter`, `slider-detents`;
  - also `swipe-deck`, `icon-morph`, `command-palette`, `drawer`, `streaming-text`, `wizard-steps` and more.
- **The hook and style split** is close to our behaviour and motion layers: take the hook, restyle the rest.
- **Worth trying first:** `hold-to-confirm` and `live-activity`.

## What we tried
