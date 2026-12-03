---
name: audio-ui
use_it_for: Accessible instrument-style controls (knobs, faders, meters, sequencers) and a step clock for timing
category: [Hardware and instrument panels, Controls and dials]
tags: [skeuomorphic, matte, knob, fader, drag, meter, led, waveform]
tried: no
made_with: []
link: "https://www.audio-ui.dev"
price: Free
---

# audio-ui

## What it is

Accessible audio-control UI for React, Vue, Svelte and the web by Cécé Lucien Loua (copyright Ouest Labs): knobs, faders, XY pads, meters, waveforms, sequencers, piano rolls and synth panels on headless primitives. It's controls, not sound effects. 221 stars, pushed 1 December 2026. Candidate from the shadcn registry index (`@audio-ui`), passed on by the main thread.

Source: https://github.com/ouestlabs/audio-ui · MIT

## How to recognise it

All read from its pages; none of it seen running. Its own demos are at https://www.audio-ui.dev.

- **On screen** (read): audio-hardware controls: knobs, faders, XY pads, LED meters, LCD readouts, sequencers, piano rolls, spectrum analysers, in hardware or soft-plastic skins.
- **Gives it away** (read): no on-screen signature known yet; it would need seeing running.
- **Not visible in a clip** (read): it is controls, not sound effects; item names knob, fader, xypad, meter, led, lcd, sequencer, piano-roll; skins skin-hardware and skin-neu.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry:** 602 items (with Vue and Svelte variants): `knob`, `fader`, `xypad`, `meter`, `led`, `lcd`, `sequencer`, `piano-roll`, `spectrum-analyzer`, `transport`, `use-master-bus`, `use-transport-clock`. Installs into `components/audio-ui/`.
- **Worth trying first:** `knob` and `meter`.
- **Skins:** `skin-hardware`, `skin-neu`.
- **Agent access:** an MCP server and a search API (`/api/v1/search`).
- **Needs:** React 19 and Tailwind v4; most items need no npm packages.

## What we tried
