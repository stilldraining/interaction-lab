---
name: uiset
use_it_for: Studio-hardware controls on UI SDK, with skins that bring their own look, sound and feel
category: [Hardware and instrument panels, Sound and sound-reactive]
tags: [skeuomorphic, knob, fader, meter, led, sequencer, rolling digits, drag, ui sound, css]
tried: no
made_with: []
link: "https://uiset.dev"
price: Free
---

# uiset

## What it is

Components, kits, templates and themes for Vercel's UI SDK in plain CSS, by superzero11 (a community project, not Vercel's). 55 styled components plus a data grid, chat, charts and 12 page blocks; five skins give each component its own look, sound and feel. 9 stars, pushed 1 December 2026. Candidate from the shadcn registry index (`@uiset`), passed on by the main thread.

Source: https://github.com/superzero11/uiset · MIT

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): UI SDK components in skins with their own look, sound and feel: an LED level meter, knobs, faders, a step sequencer, a patch bay.
- **Gives it away** (read): Studio-hardware styling: LED meters, knobs, faders and a patch bay. Some skins also make sound.
- **From its own demos** (read from its pages, not seen running): https://uiset.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry** (read): 129 items, each depending on the `uiset` root item, which adds skins, sound and haptics.
  - `number-ticker`: each skin rolls, counts, steps, types or redraws digits;
  - `level-meter` (LED ladder), `knob`, `fader`, `step-sequencer`, `patch-bay`, `sortable-list`, `crossfade`, `text-reveal`, `thinking`.
- **Needs** (read): `@ui-sdk/core` and `@ui-sdk/react` pinned at `0.1.0-beta.20`; no animation library. See the [UI SDK](ui-sdk.md) entry.
- **Worth trying first** (read): the `uiset` root with `number-ticker` and `knob`, for sound-and-feel skins on controls.

## What we tried
