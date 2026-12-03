---
name: Interior
url: https://www.interior.dev
repo: https://github.com/ddoemonn/interior
licence: MIT
cost: free
layers: [behaviour, motion]
install: null
status: candidate
verdict: idea bank
good_for: [micro-interactions as a headless hook plus a styled example in one file, hold to confirm, live activity, number stepper and value flash, quota rings and segment meters and slider detents, swipe deck]
tried_on: null
example: null
---

# Interior

## What it is

63 copy-paste React micro-interactions by ozzy (ddoemonn on GitHub). Each file exports a headless hook and a styled component together (for example `useHoldToConfirm` with `HoldToConfirm`). About 1,300 stars, pushed 26 November 2026.

## How to recognise it

- **On screen:** 63 compact micro-interactions in a calm, neutral style: hold to confirm, a live activity pill, number steppers, quota rings, segment meters, a swipe deck, icon morphs.
- **Gives it away:** small, single-purpose interactions in a neutral style.
- **Not visible in a clip:** each item is a headless hook plus a styled example.
- **From its own demos** (read from its pages, not seen running): https://www.interior.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 63 single-file items, all needing only `motion`.
  - confirm and press: `hold-to-confirm`, `long-press`, `press-depth`;
  - live status: `live-activity`, `status-tag`, `typing-indicator`;
  - numbers: `number-stepper`, `value-flash`;
  - meters: `quota-ring`, `segment-meter`, `slider-detents`;
  - also `swipe-deck`, `icon-morph`, `command-palette`, `drawer`, `streaming-text`, `wizard-steps` and more.
- **The hook and style split** is close to our behaviour and motion layers: take the hook, restyle the rest.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@interior`), passed on by the main thread.

## When to reach for it

The widest range of interaction parts in this group, with one dependency. Try `hold-to-confirm` and `live-activity` first.
