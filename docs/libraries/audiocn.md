---
name: audiocn
use_it_for: Sound-reactive pieces that move without a microphone, with electric waveforms and studio-style readouts and controls
category: [Sound and sound-reactive, Hardware and instrument panels]
tags: [waveform, glow, flat, skeuomorphic, led, knob, fader, meter, svg]
tried: yes
made_with: []
link: "https://audiocn.dev"
price: Free
---

# audiocn

## What it is

Audio components for React in the shadcn way, built by fortysevenfx and orcdev. The repo has 318 stars and was last pushed on 2 November 2026. The registry lists 53 items. MIT.

Source: https://github.com/audiocn/ui · MIT (GitHub shows no detected licence; license.md in the repo is MIT, 2026 OrcDev)

## How to recognise it

- **On screen** (seen): white-hot "electric" lines on near-black. A waveform drawn as a single glowing filament with a soft bloom around it, jittering like a live wire. Bars are drawn the same way, as crackling vertical filaments. Beside them, studio hardware: a dark glass LCD with dot-matrix type and scanlines, a small SVG knob, and thin segmented level meters.
- **Gives it away** (seen):
  - The electric bloom: a hard white core with a wide grey glow, and small jitters along the line, even on a pure tone.
  - The LCD's dotted separator, wide-tracked uppercase pixel type, and label-left, value-right rows.
  - Everything is monochrome white on black until a meter reaches its warning zones.
- **Our frames** (seen): `/lab/audiocn`.

## What it can do, and what it can't

**How it's wired** (seen): every display reads a `FrameSource`.
- `useDemoSignal({ kind, channels, gainDb })` returns `meter` and `visual` sources from a synthetic signal: speech, music, tone, noise or silence. There's no microphone and no sound, so it's ideal for a recorded piece: any sound-reactive piece that will be recorded can move without a microphone.
- Pass `source={signal.visual}` to the visualizers and `source={signal.meter}` to the meters.
- (read) Hooks for a real microphone, system audio and a gain node also exist; not tried.

**What we saw** (seen; the browser pane was hidden, so motion was throttled):
- **electric-waveform:** the standout, and the one to try first. Music gives a wandering glowing line; tone gives a clean sine still carrying the electric jitter.
- **electric-bar-visualizer** (`mirrored`): a cluster of crackling filaments in the centre. On a tone, a couple of tall bolts stand over a row of short ticks.
- **lcd-display:** reads like real hardware, a strong match for the instrument-panel look. Compare it with [Doto UI](doto-ui.md)'s dot type. `LcdDisplayStatus` showed only a single glyph in the corner at our size; not looked into.
- **knob:** small by default, about 32 px. Dragging up raised the gain to +6 dB and the LCD followed.
- **level-meter:** **defaults to horizontal and collapses to zero width inside a grid.** Set `orientation` and a size explicitly: `orientation="vertical"` and a height, or a width when horizontal. With `variant="segmented"` it shows two thin channels; the levels were faint in our stills.
- **No console errors.**

**Its dependencies** (seen): only `@base-ui/react` and `class-variance-authority`. No CSS, no `cssVars` and no `globals.css` changes. It uses our shadcn tokens.

**From its index, not tried** (read): fader, lcd-meter, spectrum, live-waveform, sound-pad, soundboard, mixer, channel-strip and music-player. One sample sound in the repo is Warcraft III audio; it isn't part of the registry.

## What we tried

### 2026-12-03: Electric rack in the lab

- **Version:** registry items as served on the day, in Next 16.4 and React 19.3.
- **Install:** registry JSON from www.audiocn.dev/r/<name>.json, vendored into `components/lab-vendor/audiocn/` (needs @base-ui/react and class-variance-authority, both already in the project). We fetched five items from `https://www.audiocn.dev/r/<name>.json`: electric-waveform, electric-bar-visualizer, lcd-display, knob and level-meter, plus the use-demo-signal hook.
  - **The items pull in a tree:** 30 files in all (12 more items through `@audiocn/*` registry dependencies). That's `core`, which is 14 files of audio maths in `lib/audio/` (decibels, ballistics, tapers, bands, wave lines, a shared frame loop), plus `electric`, `db-scale`, `db-readout`, `clip-indicator` and seven hooks.
  - **We vendored rather than ran the CLI.** The files are in `components/lab-vendor/audiocn/` (`components/`, `hooks/`, `lib/`), with `@/components/ui/*`, `@/hooks/*`, `@/lib/audio/*` and `@/lib/electric` rewritten to that folder. That keeps it out of our `components/ui/`. Lint was clean with no headers needed.
- **Route:** `app/lab/audiocn/`, at http://localhost:3010/lab/audiocn: one rack driven by the demo signal.
  - The electric waveform and mirrored electric bars on top.
  - An LCD showing source and gain, a gain knob (−24 to +6 dB) and a stereo level meter below.
  - Speech, music, tone and noise toggles.
- **What we saw:** the glowing, jittering electric line and crackling bars; an LCD that reads like hardware; the knob driving the LCD.
- **What bit us:** the level meter collapsed to zero width inside a grid until we set its orientation and size. The browser pane was hidden, so motion was throttled.
