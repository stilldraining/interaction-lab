---
name: Visant UI
use_it_for: Synthesised analog click sounds with a mute, on a vintage hardware rig of buttons, knobs, meters and pads
category: [Hardware and instrument panels, Sound and sound-reactive]
tags: [plain ui, skeuomorphic, knob, meter, ui sound, web audio]
tried: no
made_with: []
link: "https://ui.visantlabs.com"
price: Free (one skill needs a Visant Labs account)
---

# Visant UI

## What it is

A brand-aware React kit by Visant Labs (pedrojaques99 on GitHub): components, blocks, shaders and agent skills, including a "vintage rig" of hardware-style controls and an analog sound bus. The site is in Portuguese; the registry's source repo wasn't found. Candidate from the shadcn registry index (`@visant`), passed on by the main thread.

Source: no public repo · none stated for the registry items

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): a 'vintage rig' of hardware-style buttons, knobs, meters and soundboard pads, in Orbitron and Red Hat Mono type.
- **Gives it away** (read): Vintage hardware rig look in Orbitron and Red Hat Mono type, with analog click sounds that may be audible.
- **Not visible in a clip** (read): The clicks are synthesised with no audio files.
- **From its own demos** (read from its pages, not seen running): https://ui.visantlabs.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. All points are read.

- **Registry** (read): 228 items.
  - **sound:** `sfx-bus` synthesises analog-style clicks with Web Audio modal synthesis, in four timbres (camera key, turntable selector, panel lever). It uses no audio files and needs only React. `sfx-toggle` is its mute; its own notes say to play sound only where the person acts.
  - controls: `vintage-button`, `vintage-knob`, `vintage-meter`, `vintage-soundboard-pad`, `tempo-clock`, `fold-motion`.
- **Worth trying first** (read): `sfx-bus` with `sfx-toggle`, for zero-file synthesised clicks with a mute. Compare with [Bevel](bevel.md)'s `feedback`.
- **Agent hints** (read): some items carry "use when" and "avoid when" fields (in Portuguese).
- **Theme** (read): `vintage-theme` sets fonts (Orbitron, Red Hat Mono) and `--vintage-*` colours.

## What we tried
