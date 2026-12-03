---
name: PluginUI
use_it_for: Hardware-style instrument panels with tactile knobs, faders, scopes and dot-matrix displays that look like real gear
category: [Hardware and instrument panels, Controls and dials]
tags: [knob, fader, skeuomorphic, metal, waveform, led, seven-segment, sequencer, webgpu]
tried: no
made_with: []
link: "https://pluginui.com"
price: Free to install; no prices found
---

# PluginUI

## What it is

PluginUI by Maru (Maru Audio): design systems, controls, themes and full instrument interfaces for web or native DAWs. No public source repo for the registry found. Found in the shadcn registry directory pass (`@pluginui`).

Source: no public repo · not found; items depend on the maruaudio npm package, whose licence reads SEE LICENSE IN LICENSE (the Maru repo has no LICENSE file at its root)

## How to recognise it

All read from its pages; none of it seen running.

- **On screen** (read): Hardware-style instrument panels: porcelain, brass, chrome and jelly knobs, ridged faders, XY pads, step grids, piano keys, with live oscilloscope, spectrum and Lissajous scopes. Whole faces such as Sculpted Console, Graphite Compressor and Obsidian Rack.
- **Gives it away** (read): Items prefixed `core-` (parts), `gallery-` (many knob styles in families like machined, playful, graphic, pearl, saucer) and `example-` (complete silent instrument faces). Twelve named themes (Porcelain, Cobalt, Orchid, Moss, Terminal, Midnight, Bone and others).
- **From its own demos** (read from its pages, not seen running): https://pluginui.com

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. All points are read.

- 337 items: 217 ui, 67 lib, 17 hooks, 22 blocks, 12 themes, 2 components.
- Standouts: `core-knob`, `core-fader`, `core-xy-pad`, `core-oscilloscope`, `core-spectrogram`, `core-chladni-plate`, `core-lissajous-scope`, `core-dot-matrix-display`, `core-segment-display`, `core-piano-roll`, `core-step-grid`, `gallery-knob-gallery`, `example-sculpted-console`, `example-obsidian-rack`.
- Worth trying first: `gallery-knob-gallery` and `core-oscilloscope`.
- Dependencies: @base-ui/react, class-variance-authority, plus `maruaudio` (>=0.0.8 <0.1.0, npm at 0.0.11) and `maru-icons`; installs rely on those packages.
- Mostly silent visual controls; some include MIDI and audio-input hooks.
- Install paths are plain, for example `components/ui/knob.tsx`, but each part pulls several `core-` dependencies, so a single knob may bring many items.
- Licence terms for the registry source are not found; check before shipping beyond lab MP4s.
- **Too heavy to try in the shared project** (checked 3 December 2026, from the registry and npm, not installed). Five core items (core-knob, core-oscilloscope, core-chladni-plate, core-dot-matrix-display, core-xy-pad) pull in 15 registry items. Nearly every part imports from `maruaudio/ui/shared/*`: knob-core, theme, use-audio-source, webgpu-spectrogram and so on. `maruaudio` 0.0.11 is 62 MB unpacked, with 21 dependencies including vite, esbuild, typescript, svgo, @tailwindcss/node and @tailwindcss/oxide. That's a whole toolchain, and its own Tailwind engine could clash with ours. We tried [litt.md](litt.md) instead for hardware-style controls. Trying PluginUI needs its own sandbox project.

## What we tried
