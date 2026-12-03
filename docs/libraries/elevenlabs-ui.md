---
name: ElevenLabs UI
url: "https://ui.elevenlabs.io"
repo: "https://github.com/elevenlabs/ui"
licence: MIT
cost: free
layers: [3d, sound, motion]
install: null
status: candidate
verdict: try
good_for: [audio-reactive visuals, a glowing 3D agent orb, dot-matrix displays with VU mode, live waveforms]
tried_on: null
example: null
---

# ElevenLabs UI

## What it is

Made by ElevenLabs (Eleven Labs Inc.) as a shadcn registry for audio and agent interfaces. The GitHub repo had about 2,500 stars and was last pushed 2026-11-16.

## How to recognise it

- **On screen:** a soft glowing sphere that changes state as an agent thinks, listens or talks; scrolling or mirrored audio waveforms and frequency bars; a grid of dots that lights up as frames of a tiny display or as a level meter.
- **Gives it away:** the sphere and waveforms move with microphone or playback audio, and the dot grid works as a small screen showing digits and arrows. The chat and player chrome around them is mostly neutral shadcn.
- **From its own demos** (read from its pages, not seen running): https://ui.elevenlabs.io

## What it can do, and what it can't

From its site, repo and registry index, Coverage gaps (3 December 2026). **Not tried yet.**

- **Reachability:** the site (ui.elevenlabs.io) answered HTTP 429 with a Vercel security checkpoint page on both the homepage and /r/registry.json, so the live index could not be read. The registry index was read from the GitHub copy of public/r/registry.json instead. Homepage text was not read.
- 50 index entries, about 19 ui components, 10 blocks, 3 hooks and 16 demo examples (the rest are style entries).
- Visual standouts: `orb` (react-three-fiber, three, drei; states null, thinking, listening, talking), `matrix` (dot-matrix display with frames, a `vu` mode, and built-in digit and chevron frames), `bar-visualizer`, `waveform`, `live-waveform`, `shimmering-text` (motion), `audio-player`, `scrub-bar`, `speech-input`, and the block `pong-01` (retro Pong on the Matrix display; needs @upstash/redis).
- Mostly agent plumbing: `conversation`, `message`, `response`, `conversation-bar`, `voice-picker`, `transcript-viewer`, `voice-chat-01` to `03` need @elevenlabs/react, elevenlabs-js or ai and an API key to work live. Not needed for the visual items.
- Free and MIT. Install via shadcn or `@elevenlabs/cli`.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@elevenlabs-ui`).

## When to reach for it

Reach for it when a piece needs audio-reactive visuals or a dot-matrix readout. Try `orb` and `matrix` first, with `bar-visualizer` fed by a looping audio file.

**Shortlist #6** (3 December 2026), for "Sound-reactive visual" in the [By need](README.md#by-need) table. The trial should answer: Do `orb` and `bar-visualizer` react well to a looping audio file with no microphone, against audiocn's waveform?
