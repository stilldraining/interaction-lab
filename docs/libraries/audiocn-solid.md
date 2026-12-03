---
name: audiocn Solid
use_it_for: Studio-style audio controls and visualisers, but written for Solid not React; use as a design reference
category: [Hardware and instrument panels, Sound and sound-reactive]
tags: [skeuomorphic, glow, led, meter, knob, fader, waveform, web audio]
tried: no
made_with: []
link: "https://audiocn-solid.jhonra121.workers.dev"
price: Free
---

# audiocn Solid

## What it is

A Solid port by jhomra21 of AudioCN (original by fortysevenfx and orcdev), distributed as source through shadcn. The GitHub repo shows 0 stars and was last pushed 2026-11-24. Found in the shadcn registry directory pass (`@audiocn-solid`).

Source: https://github.com/jhomra21/audiocn-solid · MIT (license.md, copyright OrcDev; GitHub reports NOASSERTION)

## How to recognise it

All read from its pages; none of it seen running. Its own demos are at https://audiocn-solid.jhonra121.workers.dev.

- **On screen** (read): studio hardware in a browser: level meters, decibel faders, rotary knobs, a mixer console, sound pads, and a dot-matrix LCD screen in a bezel. Visualisers include bars, a smooth waveform and a spectrum analyser, plus an electric variant drawn as crackling filaments.
- **Gives it away** (read): a dot-matrix LCD in a bezel (backlit in light themes, glowing in dark) with LCD-segment meters and spectrum; an electric visualiser of crackling filaments; six colour themes (Stone, Ocean, Rose, Forest, Violet, Mono).
- **Not visible in a clip** (read): it is a Solid port, so it does not install into a React project as is.

## What it can do, and what it can't

From its site, repo and registry index, Registries 1–100. All points are read.

- 72 items: 23 headline components, hooks (use-audio-analyser, use-microphone, use-sound, use-web-audio-mixer), blocks (music-player, soundboard, mic-setup, system-audio-mixer).
- Standouts: `lcd-display`, `lcd-vumeter`, `lcd-spectrum`, `knob`, `fader`, `mixer`, `electric-waveform`, `electric-bar-visualizer`, `sound-pad`.
- Worth reading first: `lcd-display` and `knob`, to copy the look of audio gear or the LCD segment idea into a React piece.
- Depends on solid-js (70 items) and a Kobalte fork pulled from a GitHub URL, so it does not install into a React or Next project as is.
- Free, MIT. The visuals and the Web Audio logic could be ported by hand to React.

## What we tried
