---
name: Pipecat UI
url: "https://ui.pipecat.ai"
repo: "https://github.com/pipecat-ai/pipecat-ui"
licence: BSD-2-Clause
cost: free
layers: [behaviour, sound]
install: null
status: candidate
verdict: watch
good_for: [audio visualizers bar radial and wave, node graph for voice pipelines, voice call controls and transcript]
tried_on: null
example: null
---

# Pipecat UI

## What it is

Pipecat UI from the Pipecat team (pipecat-ai): components, hooks, visualizers and blocks for building voice AI apps. Repo has 22 stars, last pushed 2026-11-28; the older voice-ui-kit repo has 420.

## How to recognise it

- **On screen:** Call-style voice interface: connect button, mic and camera controls, live audio bars, a radial visualizer and a waveform, conversation transcript, a DTMF keypad, and a node graph of the voice pipeline.
- **Gives it away:** A call-style voice panel with a wired node graph of the voice pipeline.
- **Not visible in a clip:** Install handles are `@pipecat/...` and items are wired to the Pipecat client (use-pipecat-app, bot-audio, client-status). Graph parts are named graph-node, graph-node-wire, graph-node-connector.
- **From its own demos** (read from its pages, not seen running): https://ui.pipecat.ai

## What it can do, and what it can't

From its site, repo and registry index, Registries 301–400. **Not tried yet.**

- 28 items: 22 components, 3 hooks, 1 lib, 2 blocks.
- Standouts: `audio-visualizer-bar`, `audio-visualizer-radial`, `audio-visualizer-wave`, `duplex-timeline`, `graph`, `graph-node`, `metrics`, `console`, `conversation`, `transcript-overlay`.
- Dependencies: @pipecat-ai/client-js and client-react (most items), motion, zustand, @xyflow/react, recharts, @base-ui/react, lucide-react.
- Needs a Pipecat client connection for the live behaviour; the visualizers may run on any audio stream but that was not checked.

## What we made with it

Nothing yet. Found in the shadcn registry directory pass (`@pipecat`).

## When to reach for it

Reach for it only for a voice-agent themed piece. Try `audio-visualizer-radial` first.
