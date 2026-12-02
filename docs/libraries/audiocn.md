---
name: audiocn
url: "https://audiocn.dev"
repo: "https://github.com/audiocn/ui"
licence: MIT (GitHub shows no detected licence; license.md in the repo is MIT, 2026 OrcDev)
cost: free
layers: [sound, behaviour, material]
install: null
status: candidate
verdict: try
good_for: [level meters and faders and knobs, electric crackling visualizers, LCD dot-matrix display, sound pads and a full mixer]
tried_on: null
example: null
---

# audiocn

## What it is

Built by fortysevenfx and orcdev, audio components for React in the shadcn way. The repo has 318 stars and was last pushed 2026-11-02. The registry lists 53 items.

## How to recognise it

- **On screen:** studio-style controls: stereo level meters with clip lights, a rotary knob in SVG, console faders with decibel scales, a dot-matrix LCD in a bezel that glows in the dark theme, bar and waveform visualizers, and a grid of sound pads.
- **Gives it away:** the electric-* visualizers that draw crackling white-hot filaments with forks and sparks, plus the lcd-meter and lcd-display pieces, and a complete mixer block.
- **From its own demos** (read from its pages, not seen running): https://audiocn.dev

## What it can do, and what it can't

From its site, repo and registry index, Registries 1–100. **Not tried yet.**

- 53 registry items: 26 ui, 19 hooks, 2 lib and 6 blocks.
- Standout items by exact name: electric-bar-visualizer, electric-waveform, lcd-display, lcd-meter, level-meter, knob, fader, bar-visualizer, spectrum, live-waveform, smooth-waveform, sound-pad, soundboard, mixer, channel-strip, audio-player, music-player, use-sound.
- Hooks wrap the Web Audio API (use-audio-analyser, use-microphone, use-system-audio, use-gain-node) and use-demo-signal provides a synthetic signal for demos without a mic.
- Dependencies are light: @base-ui/react (Base UI, not Radix) in 11 items, class-variance-authority, and @phosphor-icons/react in 6.
- Free and MIT. One sample sound in the repo is Warcraft III audio and is not part of the registry.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@audiocn`).

## When to reach for it

Reach for it when a piece is sound-reactive or needs real studio controls. Try electric-waveform and lcd-display with use-demo-signal.
