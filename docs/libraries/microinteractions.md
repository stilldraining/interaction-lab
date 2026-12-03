---
name: microinteractions.dev
url: https://microinteractions.dev
repo: https://github.com/juandinella/microinteractions.dev
licence: MIT
cost: free
layers: [behaviour, motion]
install: null
status: candidate
verdict: idea bank
good_for: [interaction studies with demo and timing and easing and source, hold confirm, gooey radio group, tick rail]
tried_on: null
example: null
---

# microinteractions.dev

## What it is

Small UI behaviour studies by Juan Di Nella. Each has a live demo, timing notes (trigger, duration, easing, which properties animate), an inspector, a short article and its source; the React ports install through shadcn and theme from shadcn tokens. 57 stars, pushed 26 November 2026.

## How to recognise it

- **On screen:** small behaviour studies, each with a live demo, its timing and easing written out, and an inspector: hold confirm, gooey radio groups, worm dots, tick rails, plucked underlines.
- **Gives it away:** gooey radio groups, worm-like dot indicators and plucked underlines.
- **Not visible in a clip:** the timing notes and inspector beside each demo are on the page, not in the clip.
- **From its own demos** (read from its pages, not seen running): https://microinteractions.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 14 self-contained items, with no dependencies: `text-swap`, `hold-confirm` (1,200 ms hold, 180 ms out, linear), `chevron-morph`, `plucked-underline`, `tab-indicator`, `worm-dots`, `tick-rail`, `gooey-radio-group`, `aligned-select`, `edge-aware-tooltip`, `faq-panel`, `drag-select`, `resize-handle`, `drag-reorder`.
- **Each item's `docs` field links to its study page.**
- **Agent skill:** `npx skills@latest add https://microinteractions.dev`.
- **Method:** the closest public match to our own studies (demo, timing, component). Compare its format with our reference analyses ([references](../references/README.md)).

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@microinteractions`), passed on by the main thread.

## When to reach for it

As a model for how we write up a studied interaction, and for its parts. Try `hold-confirm` and `gooey-radio-group`.
