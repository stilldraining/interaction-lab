---
name: Soundza SoundKit
use_it_for: UI ticks and chimes timed to land on a visual change, in the page or in a Remotion video
category: [Sound and sound-reactive, Video and MP4]
tags: [ui sound, snappy, stepped, plain ui, remotion]
tried: yes
made_with: []
link: "https://soundza.com/soundkit"
price: Free
---

# Soundza SoundKit

## What it is

A shadcn registry of CC0 sound effects and music beds by Soundza. Each sound is a base64 MP3 in a TS module that records where its main hit lands. It also ships a Remotion component and four "UI feel" style packs. 21 stars, pushed 26 November 2026; the sounds are stated to be non-AI.

Source: https://github.com/soundza/soundkit · MIT code; CC0 1.0 audio

## How to recognise it

- **Sound, not sight** (seen, in our lab): crisp UI sounds (ticks, clicks, chimes, whooshes), each with a marked hit point so it can land exactly on a visual change.
- **Our frames** (seen): the deploy ticks and the done chime in `/lab/instrument-panel`.

## What it can do, and what it can't

**From our trial** (seen):
- **Install:** the style pack wrote 12 sounds into a root `sounds/` folder, plus `lib/soundza.ts` and `lib/ui-sound.ts` (`uiSound()` for click, hover, toggle, open, close, send, notify, success, error, delete and typing).
- **Names:** the exports are `tick1` and `confirmUiChime` (no `Sound` suffix, unlike soundcn).
- **Timing to motion works:** `tick1` is 22 ms with its hit at 5 ms; `confirmUiChime` is 1.6 s with its hit at 0. Our `hitAt` helper starts the sound, waits its `syncMs`, then makes the visual change, so the hit and the step land together. A deploy played three ticks (one per step) and then the chime.
- **The chime needs a beat:** fired straight after the last tick, it landed 6 ms later and blurred into it. A 420 ms pause before it reads as "done".
- **Playback:** `playSound()` reuses one `HTMLAudioElement` per sound, with volume only. For overlapping or pitched playback, soundcn's Web Audio hook is better.
- **No console errors.**

**From the registry pass** (read, from its site, repo and registry index, 2 December 2026):

- **Registry:** 306 items: 304 sounds, `ui-sounds` (about 200 UI sounds), `remotion`.
  - standouts: `tick-1` (22 ms), `ui-click` (48 ms), `confirmation-1`, `confirm-ui-chime`, `success-beep`, `glass-ding` (550 ms), `air-whoosh`;
  - style packs: `ui-feel-soft`, `ui-feel-crisp`, `ui-feel-playful`, `ui-feel-retro`, each installing `lib/ui-sound.ts` with a `uiSound()` helper (click, hover, toggle, open, close, send, notify, success, error, delete, typing). Installing another style overwrites it.
- **Sync metadata:** each item has `meta.durationMs` and `meta.syncMs` (where the hit lands, in ms). For example `air-whoosh` is 757 ms with its hit at 71 ms; `tick-1` is 22 ms with its hit at 5 ms. The Remotion `<SoundzaSound at={frame}>` starts the file early by `syncMs` so the hit lands on the frame. In the browser, `playSound()` ignores it, so schedule `play()` at `t - syncMs` yourself.
- **Sizes:** `tick-1` about 2.9 KB, `glass-ding` about 14.6 KB; WAVs linked from `meta.download`.
- **Versus [soundcn](soundcn.md):** the same embedded-MP3 idea, plus sync data, Remotion and style packs; soundcn has the better `useSound` hook.
- **Worth trying first:** `ui-feel-crisp`, then `tick-1` with `confirm-ui-chime`, for "a tick per step, a confirm on done, timed to the motion".

## What we tried

### 2026-12-02: Deploy ticks in the instrument panel

- **Version:** through shadcn 4.21.4, in Next 16.4, with `ui-feel-crisp`, `tick-1` and `confirm-ui-chime`.
- **Install:** `npx shadcn@latest add @soundza/ui-feel-crisp @soundza/tick-1 @soundza/confirm-ui-chime`.
- **Route:** `app/lab/instrument-panel/`, at http://localhost:3010/lab/instrument-panel: an instrument panel built from registry batch 1 (Crucible, Doto UI, Tactile UI, Cult UI, Bevel, Soundza and the SmoothUI stepper).
- **What we saw:** sound is off until its switch is on. Each deploy step ticks with `tick1`, timed by its `syncMs`, and the chime confirms the end.
- **Where it lives now:** we moved the sounds and both lib files to `components/lab-vendor/soundza/`.
- **What bit us:** the chime fired straight after the last tick blurred into it, so it now waits 420 ms.
