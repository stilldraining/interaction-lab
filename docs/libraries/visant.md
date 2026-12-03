---
name: Visant UI
url: https://ui.visantlabs.com
repo: null
licence: none stated for the registry items
cost: free (one skill needs a Visant Labs account)
layers: [sound, behaviour, material]
install: null
status: candidate
verdict: idea bank
good_for: [synthesised analog click sounds with zero audio files, a built-in sound mute toggle, vintage rig controls (button and knob and meter and soundboard pad)]
tried_on: null
example: null
---

# Visant UI

## What it is

A brand-aware React kit by Visant Labs (pedrojaques99 on GitHub): components, blocks, shaders and agent skills, including a "vintage rig" of hardware-style controls and an analog sound bus. The site is in Portuguese; the registry's source repo wasn't found.

## How to recognise it

- **On screen:** a 'vintage rig' of hardware-style buttons, knobs, meters and soundboard pads, in Orbitron and Red Hat Mono type.
- **Gives it away:** Vintage hardware rig look in Orbitron and Red Hat Mono type, with analog click sounds that may be audible.
- **Not visible in a clip:** The clicks are synthesised with no audio files.
- **From its own demos** (read from its pages, not seen running): https://ui.visantlabs.com

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 228 items.
  - **sound:** `sfx-bus` synthesises analog-style clicks with Web Audio modal synthesis, in four timbres (camera key, turntable selector, panel lever). It uses no audio files and needs only React. `sfx-toggle` is its mute; its own notes say to play sound only where the person acts.
  - controls: `vintage-button`, `vintage-knob`, `vintage-meter`, `vintage-soundboard-pad`, `tempo-clock`, `fold-motion`.
- **Agent hints:** some items carry "use when" and "avoid when" fields (in Portuguese).
- **Theme:** `vintage-theme` sets fonts (Orbitron, Red Hat Mono) and `--vintage-*` colours.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@visant`), passed on by the main thread.

## When to reach for it

Zero-file synthesised clicks with a mute. Try `sfx-bus` with `sfx-toggle`, and compare with [Bevel](bevel.md)'s `feedback`.
