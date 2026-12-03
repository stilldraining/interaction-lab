---
name: uiset
url: https://uiset.dev
repo: https://github.com/superzero11/uiset
licence: MIT
cost: free
layers: [behaviour, sound, material]
install: null
status: candidate
verdict: idea bank
good_for: [styled UI SDK components in plain CSS, five skins each with its own look and sound and feel, number ticker that rolls or counts or steps, LED level meter and knob and fader and step sequencer]
tried_on: null
example: null
---

# uiset

## What it is

Components, kits, templates and themes for Vercel's UI SDK in plain CSS, by superzero11 (a community project, not Vercel's). 55 styled components plus a data grid, chat, charts and 12 page blocks; five skins give each component its own look, sound and feel. 9 stars, pushed 1 December 2026.

## How to recognise it

- **On screen:** UI SDK components in skins with their own look, sound and feel: an LED level meter, knobs, faders, a step sequencer, a patch bay.
- **Gives it away:** Studio-hardware styling: LED meters, knobs, faders and a patch bay. Some skins also make sound.
- **From its own demos** (read from its pages, not seen running): https://uiset.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 129 items, each depending on the `uiset` root item, which adds skins, sound and haptics.
  - `number-ticker`: each skin rolls, counts, steps, types or redraws digits;
  - `level-meter` (LED ladder), `knob`, `fader`, `step-sequencer`, `patch-bay`, `sortable-list`, `crossfade`, `text-reveal`, `thinking`.
- **Needs:** `@ui-sdk/core` and `@ui-sdk/react` pinned at `0.1.0-beta.20`; no animation library.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@uiset`), passed on by the main thread.

## When to reach for it

Sound-and-feel skins on controls, and the [UI SDK](ui-sdk.md) entry. Try `uiset` with `number-ticker` and `knob`.
