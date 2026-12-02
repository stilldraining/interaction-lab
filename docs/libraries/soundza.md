---
name: Soundza SoundKit
url: https://soundza.com/soundkit
repo: https://github.com/soundza/soundkit
licence: MIT code; CC0 1.0 audio
cost: free
layers: [sound]
install: null
status: candidate
verdict: try
good_for: [CC0 UI sounds with hit-point (syncMs) metadata, sound timed to motion, four swappable UI sound styles (soft and crisp and playful and retro), a Remotion component for video]
matches: [feedback sounds]
tried_on: null
example: null
---

# Soundza SoundKit

## What it is

A shadcn registry of CC0 sound effects and music beds by Soundza. Each sound is a base64 MP3 in a TS module that records where its main hit lands. It also ships a Remotion component and four "UI feel" style packs. 21 stars, pushed 26 November 2026; the sounds are stated to be non-AI.

## What it can do, and what it can't

From its site, repo and registry index, 2 December 2026. **Not tried yet.**

- **Registry:** 306 items: 304 sounds, `ui-sounds` (about 200 UI sounds), `remotion`.
  - standouts: `tick-1` (22 ms), `ui-click` (48 ms), `confirmation-1`, `confirm-ui-chime`, `success-beep`, `glass-ding` (550 ms), `air-whoosh`;
  - style packs: `ui-feel-soft`, `ui-feel-crisp`, `ui-feel-playful`, `ui-feel-retro`, each installing `lib/ui-sound.ts` with a `uiSound()` helper (click, hover, toggle, open, close, send, notify, success, error, delete, typing). Installing another style overwrites it.
- **Sync metadata:** each item has `meta.durationMs` and `meta.syncMs` (where the hit lands, in ms). For example `air-whoosh` is 757 ms with its hit at 71 ms; `tick-1` is 22 ms with its hit at 5 ms. The Remotion `<SoundzaSound at={frame}>` starts the file early by `syncMs` so the hit lands on the frame. In the browser, `playSound()` ignores it, so schedule `play()` at `t - syncMs` yourself.
- **Sizes:** `tick-1` about 2.9 KB, `glass-ding` about 14.6 KB; WAVs linked from `meta.download`.
- **Versus [soundcn](soundcn.md):** the same embedded-MP3 idea, plus sync data, Remotion and style packs; soundcn has the better `useSound` hook.

## What we made with it

Nothing yet. Candidate from the shadcn registry index (`@soundza`), passed on by the main thread.

## When to reach for it

"A tick per step, a confirm on done, timed to the motion", and for sound in our MP4s through Remotion. Try `ui-feel-crisp`, then `tick-1` with `confirm-ui-chime`.
