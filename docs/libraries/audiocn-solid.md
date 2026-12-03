---
name: audiocn Solid
url: "https://audiocn-solid.jhonra121.workers.dev"
repo: "https://github.com/jhomra21/audiocn-solid"
licence: MIT (license.md, copyright OrcDev; GitHub reports NOASSERTION)
cost: free
layers: [behaviour, material, sound]
install: null
status: candidate
verdict: watch
good_for: [audio meters and faders, knobs and level displays, LCD dot-matrix screen, waveform and spectrum visuals]
tried_on: null
example: null
---

# audiocn Solid

## What it is

A Solid port by jhomra21 of AudioCN (original by fortysevenfx and orcdev), distributed as source through shadcn. The GitHub repo shows 0 stars and was last pushed 2026-11-24.

## How to recognise it

- **On screen:** studio hardware in a browser: level meters, decibel faders, rotary knobs, a mixer console, sound pads, and a dot-matrix LCD screen in a bezel. Visualisers include bars, a smooth waveform and a spectrum analyser, plus an electric variant drawn as crackling filaments.
- **Gives it away:** a dot-matrix LCD in a bezel (backlit in light themes, glowing in dark) with LCD-segment meters and spectrum; an electric visualiser of crackling filaments; six colour themes (Stone, Ocean, Rose, Forest, Violet, Mono).
- **Not visible in a clip:** it is a Solid port, so it does not install into a React project as is.
- **From its own demos** (read from its pages, not seen running): https://audiocn-solid.jhonra121.workers.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 1–100. **Not tried yet.**

- 72 items: 23 headline components, hooks (use-audio-analyser, use-microphone, use-sound, use-web-audio-mixer), blocks (music-player, soundboard, mic-setup, system-audio-mixer).
- Standouts: `lcd-display`, `lcd-vumeter`, `lcd-spectrum`, `knob`, `fader`, `mixer`, `electric-waveform`, `electric-bar-visualizer`, `sound-pad`.
- Depends on solid-js (70 items) and a Kobalte fork pulled from a GitHub URL, so it does not install into a React or Next project as is.
- Free, MIT. The visuals and the Web Audio logic could be ported by hand to React.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@audiocn-solid`).

## When to reach for it

Reach for it when you want to copy the look of audio gear or the LCD segment idea into a React piece. Read `lcd-display` and `knob` first.
