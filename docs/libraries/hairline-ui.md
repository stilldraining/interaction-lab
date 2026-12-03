---
name: Hairline UI
url: https://hairlineui.com/ui
repo: null
licence: MIT (265 free components and blocks, including everything in the public registry); templates, Pro blocks and mascots under a paid licence
cost: free registry; templates $39 each; All-Access $159; Mascots $49
layers: [motion, behaviour, material]
install: null
status: candidate
verdict: try
good_for: [every state change morphs in one dependency-free file, odometer number roll, lens bars, aperture camera key, wheel picker, card deck, status button and delete with undo and shatter away]
tried_on: null
example: null
---

# Hairline UI

## What it is

Interaction-first React components where every state change morphs, one file each, with no animation library and hairline borders, by Hairline UI. There's no public component repo; read the source through the registry.

## How to recognise it

- **On screen:** thin, hairline-bordered controls where every state change morphs: a Save button that becomes Saving then Saved, rolling digits, bars that spread under a lens, a camera key with seven aperture blades, a wheel picker, a card deck that fans.
- **Gives it away:** 1px hairline borders everywhere and a morph on every label change.
- **From its own demos** (read from its pages, not seen running): https://hairlineui.com/ui

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** about 280 components and blocks (1,472 entries with icons).
  - numbers: `number-roll` (odometer-style), `tick-tape`, `dot-meter`;
  - lens and depth: `lens-bars` (bars spread under the pointer), `camera-key` (seven aperture blades);
  - pickers and decks: `wheel-picker`, `card-deck` (fan, follow the hand, deal), `toast-stack`;
  - state morphs: `status-button` (Save, Saving, Saved), `hold-to-confirm`, `delete-undo`, `shatter-away`, `clear-to-dust`, `text-morph`, `icon-morph`, `liquid-tabs`;
  - effects: `afterglow`, `dither-veil`.
- **Needs:** only `lucide-react`; many items share `ui-interaction-motion.ts`.
- **Paid:** templates, Pro blocks (a token) and WebGL2 mascots, which need the user's OK.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@hairline`), passed on by the main thread.

## When to reach for it

Small, single-file, dependency-light parts: the closest fit to the lab's nested-parts idea. Try `number-roll`, `status-button` and `camera-key`.

**Shortlist #13** (3 December 2026), for "Morphing surface" in the [By need](README.md#by-need) table. The trial should answer: Do its single-file morphs hold up against Motion layout animations we'd write?
