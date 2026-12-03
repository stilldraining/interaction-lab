---
name: audiocn
url: "https://audiocn.dev"
repo: "https://github.com/audiocn/ui"
licence: MIT (GitHub shows no detected licence; license.md in the repo is MIT, 2026 OrcDev)
cost: free
layers: [sound, behaviour, material]
install: "registry JSON from www.audiocn.dev/r/<name>.json, vendored into components/lab-vendor/audiocn/ (needs @base-ui/react and class-variance-authority, both already in the project)"
status: tried
verdict: idea bank
good_for: [electric crackling waveform and bar visualizers, an LCD readout panel with dot-matrix type, knobs and level meters, sound-reactive pieces with no microphone via its demo signal]
tried_on: 2026-12-03
example: app/lab/audiocn/
---

# audiocn

## What it is

Audio components for React in the shadcn way, built by fortysevenfx and orcdev. The repo has 318 stars and was last pushed on 2 November 2026. The registry lists 53 items. MIT.

## How to recognise it

- **On screen:** white-hot "electric" lines on near-black. A waveform drawn as a single glowing filament with a soft bloom around it, jittering like a live wire. Bars are drawn the same way, as crackling vertical filaments. Beside them, studio hardware: a dark glass LCD with dot-matrix type and scanlines, a small SVG knob, and thin segmented level meters.
- **Gives it away:**
  - The electric bloom: a hard white core with a wide grey glow, and small jitters along the line, even on a pure tone.
  - The LCD's dotted separator, wide-tracked uppercase pixel type, and label-left, value-right rows.
  - Everything is monochrome white on black until a meter reaches its warning zones.
- **Our frames:** `/lab/audiocn`.

## What it can do, and what it can't

Tried on 3 December 2026 in Next 16.4 and React 19.3. We fetched five items from `https://www.audiocn.dev/r/<name>.json`: electric-waveform, electric-bar-visualizer, lcd-display, knob and level-meter, plus the use-demo-signal hook.

**Install:**
- **The items pull in a tree:** 30 files in all (12 more items through `@audiocn/*` registry dependencies). That's `core`, which is 14 files of audio maths in `lib/audio/` (decibels, ballistics, tapers, bands, wave lines, a shared frame loop), plus `electric`, `db-scale`, `db-readout`, `clip-indicator` and seven hooks.
- **npm dependencies:** only `@base-ui/react` and `class-variance-authority`, both already in the project. No CSS, no `cssVars` and no `globals.css` changes. It uses our shadcn tokens.
- **We vendored rather than ran the CLI.** The files are in `components/lab-vendor/audiocn/` (`components/`, `hooks/`, `lib/`), with `@/components/ui/*`, `@/hooks/*`, `@/lib/audio/*` and `@/lib/electric` rewritten to that folder. That keeps it out of our `components/ui/`. Lint was clean with no headers needed.

**How it's wired:** every display reads a `FrameSource`.
- `useDemoSignal({ kind, channels, gainDb })` returns `meter` and `visual` sources from a synthetic signal: speech, music, tone, noise or silence. There's no microphone and no sound, so it's ideal for a recorded piece.
- Pass `source={signal.visual}` to the visualizers and `source={signal.meter}` to the meters. Hooks for a real microphone, system audio and a gain node also exist; not tried.

**What we saw** (the browser pane was hidden, so motion was throttled):
- **electric-waveform:** the standout. Music gives a wandering glowing line; tone gives a clean sine still carrying the electric jitter.
- **electric-bar-visualizer** (`mirrored`): a cluster of crackling filaments in the centre. On a tone, a couple of tall bolts stand over a row of short ticks.
- **lcd-display:** reads like real hardware. `LcdDisplayStatus` showed only a single glyph in the corner at our size; not looked into.
- **knob:** small by default, about 32 px. Dragging up raised the gain to +6 dB and the LCD followed.
- **level-meter:** **defaults to horizontal and collapses to zero width inside a grid.** Give it `orientation="vertical"` and a height, or a width when horizontal. With `variant="segmented"` it shows two thin channels; the levels were faint in our stills.
- **No console errors.**

**From its index, not tried:** fader, lcd-meter, spectrum, live-waveform, sound-pad, soundboard, mixer, channel-strip and music-player. One sample sound in the repo is Warcraft III audio; it isn't part of the registry.

## What we made with it

`app/lab/audiocn/`, at http://localhost:3010/lab/audiocn: one rack driven by the demo signal.
- The electric waveform and mirrored electric bars on top.
- An LCD showing source and gain, a gain knob (−24 to +6 dB) and a stereo level meter below.
- Speech, music, tone and noise toggles.

## When to reach for it

- **Any sound-reactive piece that will be recorded:** use `useDemoSignal` so it moves without a microphone. Try electric-waveform first.
- **Hardware readouts:** lcd-display is a strong match for the instrument-panel look. Compare it with [Doto UI](doto-ui.md)'s dot type.
- **Watch the meter's defaults:** set `orientation` and a size explicitly.
