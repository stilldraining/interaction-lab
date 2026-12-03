---
name: MicroKit UI
url: "https://microkit.co"
repo: "https://github.com/henriquegpb/microkit"
licence: MIT (some interactions adapted from publicly shared designs)
cost: free
layers: [behaviour, motion]
install: null
status: candidate
verdict: idea bank
good_for: [button microinteractions like hold to delete, cursor-follow glow and fill buttons, count-up and rolling number steppers, sliding tab indicators]
tried_on: null
example: null
---

# MicroKit UI

## What it is

Copy-paste React microinteractions by henriquegpb, each one a single TypeScript and Tailwind file. Repo has 123 stars, last push 2026-11-14.

## How to recognise it

- **On screen:** small, polished buttons and inputs: a circle that fills on hover, a label that swaps letter by letter, a button that glows toward the cursor, tabs with a gliding pill.
- **Gives it away:** a label that swaps letter by letter and a button whose glow leans toward the cursor.
- **Not visible in a clip:** long descriptive item names (cursor-edge-glow-button, hold-to-delete-button, fuse-undo-button, staggered-letter-text-swap); the site previews each in a Click feedback or Hover category; React and plain CSS versions are offered.
- **From its own demos** (read from its pages, not seen running): https://microkit.co

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 57 registry:component items, each a single self-contained file. 26 use lucide-react, only 2 use motion; most animate with Tailwind and CSS.
- Standouts: hold-to-delete-button, fuse-undo-button, progress-ring-check, bounce-checkbox, count-up-number, rolling-number-stepper, scrub-number-field, glide-pill-tabs, magnetic-fill-button, staggered-letter-text-swap.
- Free and MIT; the page says some interactions are adapted from publicly shared designs. Components are small and mostly buttons, so not for scenes or fields.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@microkit`).

## When to reach for it

Reach for it when a piece needs one well-made button, tab or number interaction with no extra dependencies. Try `hold-to-delete-button` and `rolling-number-stepper` first.
