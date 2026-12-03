---
name: audio-ui
url: https://www.audio-ui.dev
repo: https://github.com/ouestlabs/audio-ui
licence: MIT
cost: free
layers: [behaviour, material]
install: null
status: candidate
verdict: watch
good_for: [accessible audio controls (knobs and faders and XY pads and meters and LEDs and LCDs), sequencers and piano rolls and spectrum analysers, a transport clock tied to steps]
tried_on: null
example: null
---

# audio-ui

## What it is

Accessible audio-control UI for React, Vue, Svelte and the web by Cécé Lucien Loua (copyright Ouest Labs): knobs, faders, XY pads, meters, waveforms, sequencers, piano rolls and synth panels on headless primitives. It's controls, not sound effects. 221 stars, pushed 1 December 2026.

## How to recognise it

- **On screen:** audio-hardware controls: knobs, faders, XY pads, LED meters, LCD readouts, sequencers, piano rolls, spectrum analysers, in hardware or soft-plastic skins.
- **Gives it away:** no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip:** it is controls, not sound effects; item names knob, fader, xypad, meter, led, lcd, sequencer, piano-roll; skins skin-hardware and skin-neu.
- **From its own demos** (read from its pages, not seen running): https://www.audio-ui.dev

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 602 items (with Vue and Svelte variants): `knob`, `fader`, `xypad`, `meter`, `led`, `lcd`, `sequencer`, `piano-roll`, `spectrum-analyzer`, `transport`, `use-master-bus`, `use-transport-clock`. Installs into `components/audio-ui/`.
- **Skins:** `skin-hardware`, `skin-neu`.
- **Agent access:** an MCP server and a search API (`/api/v1/search`).
- **Needs:** React 19 and Tailwind v4; most items need no npm packages.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@audio-ui`), passed on by the main thread.

## When to reach for it

Instrument-style controls, or a step clock for timing. Try `knob` and `meter`.
