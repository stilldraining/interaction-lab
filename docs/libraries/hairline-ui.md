---
name: Hairline UI
use_it_for: Hairline controls whose every state change morphs, each part one small dependency-free file
category: [Kits and sections, Morphs and transitions]
tags: [plain ui, morph, rolling digits, wheel picker, hold to confirm, toast stack, dither, css]
tried: no
made_with: []
link: "https://hairlineui.com/ui"
price: "Free; templates $39 each; All-Access $159; Mascots $49"
---

# Hairline UI

## What it is

Interaction-first React components where every state change morphs, one file each, with no animation library and hairline borders, by Hairline UI. There's no public component repo; read the source through the registry. Candidate from the shadcn registry index (`@hairline`), passed on by the main thread.

Source: no public repo · MIT (265 free components and blocks, including everything in the public registry); templates, Pro blocks and mascots under a paid licence

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): thin, hairline-bordered controls where every state change morphs: a Save button that becomes Saving then Saved, rolling digits, bars that spread under a lens, a camera key with seven aperture blades, a wheel picker, a card deck that fans.
- **Gives it away** (read): 1px hairline borders everywhere and a morph on every label change.
- **From its own demos** (read from its pages, not seen running): https://hairlineui.com/ui

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** about 280 components and blocks (1,472 entries with icons).
  - numbers: `number-roll` (odometer-style), `tick-tape`, `dot-meter`;
  - lens and depth: `lens-bars` (bars spread under the pointer), `camera-key` (seven aperture blades);
  - pickers and decks: `wheel-picker`, `card-deck` (fan, follow the hand, deal), `toast-stack`;
  - state morphs: `status-button` (Save, Saving, Saved), `hold-to-confirm`, `delete-undo`, `shatter-away`, `clear-to-dust`, `text-morph`, `icon-morph`, `liquid-tabs`;
  - effects: `afterglow`, `dither-veil`.
- **Needs:** only `lucide-react`; many items share `ui-interaction-motion.ts`.
- **Fit:** small, single-file, dependency-light parts: the closest fit to the lab's nested-parts idea. Worth trying first: `number-roll`, `status-button` and `camera-key`.
- **Open question:** do its single-file morphs hold up against Motion layout animations we'd write?
- **Paid:** templates, Pro blocks (a token) and WebGL2 mascots, which need the user's OK.

## What we tried
