---
name: waves-cn
use_it_for: "11 wavesurfer.js players: recorder, regions, minimap, spectrogram, zoom, hover and volume envelope; for audio UI, not sound design"
category: [Sound and sound-reactive, Charts and data]
tags: []
tried: no
made_with: []
link: "https://waves-cn.vercel.app"
price: Free
---

# waves-cn

## What it is

Made by Ziane-Badreddine (with MouadSadik listed) as waveform components on wavesurfer.js and shadcn/ui. The repo has 23 stars and was last pushed 2026-09-16.

Source: https://github.com/Ziane-Badreddine/waves-cn · MIT

## How to recognise it

- **On screen:** A standard audio player card with a drawn waveform; click or drag to seek, with extra variants showing a spectrogram, region markers, a timeline ruler or a minimap.
- **Gives it away:** A drawn audio waveform that you click or drag to seek, with spectrogram and region-marker variants.
- **Not visible in a clip:** All items start with `wave-` and share the `wave-cn` hook; waveform, progress and cursor colours come from CSS variables.
- **From its own demos** (read from its pages, not seen running): https://waves-cn.vercel.app

## What it can do, and what it can't

From its site, repo and registry index, Registries 501–600. **Not tried yet.**

- Registry has 12 items: `wave-cn` (core hook and player defaults), `wave-player`, `wave-recorder`, `wave-speed`, `wave-zoom`, `wave-video`, `wave-timeline`, `wave-regions`, `wave-minimap`, `wave-spectrogram`, `wave-hover`, `wave-envelope`.
- Every item depends on wavesurfer.js; 11 also use lucide-react.
- It plays and visualises audio files; it does not synthesize or generate sound.
- MIT and free.

## What we tried

Nothing yet. Found in the shadcn registry directory pass (`@waves-cn`).

## When to reach for it

Reach for it only when a piece shows a real audio waveform or recorder. Try `@waves-cn/wave-player` first, or `wave-spectrogram` for a visual.
